#!/usr/bin/env python3
"""Inventory shipped public material; extract data as quotations, never execute it.

Run from the HeartStone source checkout. Optional --svobodex points to its checkout.
Outputs are excluded from their own inventory to avoid recursive hashes.
"""
from pathlib import Path
from html.parser import HTMLParser
import argparse, collections, hashlib, json, re, subprocess, zipfile
import xml.etree.ElementTree as ET

HERE=Path(__file__).resolve().parents[1]
OUT=HERE/'public/app-knowledge'
DATE='2026-11-14'
ORIGINS={'heartstone':'https://svobodaverse-heartstone.bodalove7.chatgpt.site','svobodex':'https://svobodex-family-world.bodalove7.chatgpt.site'}
sha=lambda b:hashlib.sha256(b).hexdigest()
dump=lambda v:json.dumps(v,ensure_ascii=False,separators=(',',':'))
TABLE_PREFIXES=('correspondence/','matrix-table/data/')
IGNORE_PREFIXES=('app-knowledge/','vendor/')
IGNORE_DERIVED={'terra-methods/source-index.json','study-memory/relationships.json','study-memory/coverage.json','audit-reports/index.json'}
TEXT_EXT={'.md','.txt','.csv','.tsv','.html','.htm','.cif'}
DATA_JS=re.compile(r'(?:data|catalog|registry|source|knowledge|atlas|grammar|rules|associations|syllabus|map)',re.I)
MAX_SOURCE=120000
MAX_CHUNKS=100
CHUNK_CHARS=1400
RESOURCE_FIELDS=('id','catalogId','name','kind','botanical','material','primaryPhase','helperPhase','status')
ANCHOR_FIELDS=('role','kind','id','title','evidenceClass','status','sourceField','bodyPath')

def resource_body_projections(path):
    """Quote every authored resource row without widening general source limits.

    This is an exact field projection, not a regenerated association. Full
    rationales, research topics and other omitted fields remain in the original.
    """
    data=json.loads(path.read_text())
    header={k:data[k] for k in ('schema','version','bodyCatalogVersion','classification','coverage','boundary')}
    parts=[{'text':dump(header),'jsonPointer':'/','projectionFields':list(header)}]
    for index,source in enumerate(data['rows']):
        quoted={k:source[k] for k in RESOURCE_FIELDS}
        quoted['anchors']=[{k:anchor[k] for k in ANCHOR_FIELDS} for anchor in source['anchors']]
        text=dump(quoted)
        # Keep one complete primary/helper quotation together. A future row
        # outside this bounded contract fails the generator rather than clipping.
        if len(text)>CHUNK_CHARS:raise ValueError('Resource row exceeds bounded projection contract: '+source['id'])
        parts.append({'text':text,'jsonPointer':'/rows/'+str(index),'resourceId':source['id'],'projectionFields':list(RESOURCE_FIELDS)+['anchors.'+k for k in ANCHOR_FIELDS]})
    return parts

class ReadableHTML(HTMLParser):
    def __init__(self):super().__init__();self.parts=[];self.skip=0
    def handle_starttag(self,tag,attrs):
        if tag in ('script','style','noscript','svg'):self.skip+=1
        if tag in ('p','h1','h2','h3','h4','li','summary','tr','section','article'):self.parts.append('\n')
    def handle_endtag(self,tag):
        if tag in ('script','style','noscript','svg') and self.skip:self.skip-=1
    def handle_data(self,text):
        if not self.skip and text.strip():self.parts.append(text.strip()+' ')

def xml_text(raw):
    root=ET.fromstring(raw)
    return '\n'.join(' '.join(t.itertext()) for t in root.iter() if t.tag.split('}')[-1] in ('p','t') and ''.join(t.itertext()).strip())

def docx_text(path):
    with zipfile.ZipFile(path) as z:
        raw=z.read('word/document.xml');root=ET.fromstring(raw)
        return '\n'.join(''.join(p.itertext()) for p in root.iter() if p.tag.endswith('}p'))

def xlsx_text(path):
    lines=[]
    with zipfile.ZipFile(path) as z:
        ns={'s':'http://schemas.openxmlformats.org/spreadsheetml/2006/main'}
        shared=[]
        if 'xl/sharedStrings.xml' in z.namelist():
            root=ET.fromstring(z.read('xl/sharedStrings.xml'));shared=[''.join(x.itertext()) for x in root.findall('s:si',ns)]
        book=ET.fromstring(z.read('xl/workbook.xml'))
        relroot=ET.fromstring(z.read('xl/_rels/workbook.xml.rels'))
        targets={x.attrib['Id']:x.attrib['Target'] for x in relroot}
        sheets=[]
        for sheet in book.findall('s:sheets/s:sheet',ns):
            rid=sheet.attrib.get('{http://schemas.openxmlformats.org/officeDocument/2006/relationships}id');target=targets.get(rid,'')
            path=target.lstrip('/') if target.startswith('/') else 'xl/'+target
            sheets.append((sheet.attrib.get('name',''),path))
        for name,p in sheets:
            lines.append('Worksheet '+name)
            root=ET.fromstring(z.read(p))
            for row in root.findall('s:sheetData/s:row',ns):
                cells=[]
                for c in row.findall('s:c',ns):
                    v=c.find('s:v',ns);value=v.text if v is not None else ''.join(c.find('s:is',ns).itertext()) if c.find('s:is',ns) is not None else ''
                    if c.attrib.get('t')=='s' and value:
                        try:value=shared[int(value)]
                        except (IndexError,ValueError):pass
                    if value:cells.append(c.attrib.get('r','')+': '+value)
                if cells:lines.append(' | '.join(cells))
    return '\n'.join(lines)

def flatten_json(v,path='$',out=None):
    out=[] if out is None else out
    if len(out)>15000:return out
    if isinstance(v,dict):
        for k,x in v.items():flatten_json(x,path+'.'+str(k),out)
    elif isinstance(v,list):
        for i,x in enumerate(v):flatten_json(x,path+'['+str(i)+']',out)
    elif isinstance(v,str) and v.strip():out.append(path+': '+v)
    return out

def extract(path,rel):
    ext=path.suffix.lower()
    if rel.startswith(TABLE_PREFIXES) or rel in IGNORE_DERIVED:return '', 'indexed-by-existing-table-or-registry', None
    if ext=='.docx':return docx_text(path),'docx-paragraph-text',None
    if ext=='.xlsx':return xlsx_text(path),'xlsx-cached-cell-text',None
    if ext in TEXT_EXT:
        value=path.read_text(errors='replace')
        if ext in ('.html','.htm'):
            parser=ReadableHTML();parser.feed(value);value=''.join(parser.parts)
        return value,'html-visible-text' if ext in ('.html','.htm') else 'plain-source-text',None
    if ext=='.json' and path.stat().st_size<2000000:
        return '\n'.join(flatten_json(json.loads(path.read_text()))),'json-string-values-with-key-paths',None
    if ext in ('.js','.mjs') and DATA_JS.search(path.stem):
        # Lexical literal reading, not VM execution or claims of parsed object relationships.
        value=path.read_text(errors='replace')
        quoted=re.findall(r'''(?:"(?:\\.|[^"\\])*"|'(?:\\.|[^'\\])*'|`(?:\\.|[^`\\])*`)''',value)
        literals=[]
        for text in quoted:
            text=text[1:-1]
            if len(text)>12 and re.search('[A-Za-z]{3}',text):literals.append(text)
        return '\n'.join(literals),'javascript-literal-excerpts-not-executed',None
    return '', 'metadata-only', None

def build(svx):
    roots=[('heartstone',HERE)]
    if svx:roots.append(('svobodex',svx.resolve()))
    files=[];chunks=[];package_sources=[];errors=[]
    for app,root in roots:
        base=root/'public'
        paths=[(p,p.relative_to(base).as_posix(),'public') for p in base.rglob('*') if p.is_file()]
        if app=='svobodex':paths += [(p,'app-data/'+p.relative_to(root/'app/data').as_posix(),'app-data') for p in (root/'app/data').rglob('*') if p.is_file()]
        for p,rel,scope in sorted(paths,key=lambda x:x[1]):
            if rel.startswith('app-knowledge/') or p.name.startswith('.'):continue
            raw=p.read_bytes();sid='app-source:'+app+':'+rel;ext=p.suffix.lower()
            url=(ORIGINS[app]+'/'+rel) if scope=='public' else '/app-knowledge/originals/svobodex/'+rel.removeprefix('app-data/')
            row={'id':sid,'app':app,'path':rel,'scope':scope,'downloadUrl':url,'sha256':sha(raw),'bytes':len(raw),'type':ext.lstrip('.') or 'extensionless','title':p.stem.replace('_',' ').replace('-',' '),'extraction':'metadata-only','chunkCount':0,'textCharacters':0,'textClipped':False}
            if not rel.startswith('vendor/'):
                projections=None
                try:
                    if app=='heartstone' and rel=='resource-body/data.json':
                        projections=resource_body_projections(p);text='\n'.join(x['text'] for x in projections);method='json-resource-body-row-projections'
                    else:text,method,error=extract(p,rel)
                    row['extraction']=method
                except Exception as e:text='';row['extraction']='extraction-error';row['error']=type(e).__name__;errors.append({'id':sid,'error':type(e).__name__})
                if projections is not None:
                    row['textCharacters']=len(text);row['projectedRows']=len(projections)-1;row['projectionOnly']=True
                    row['projectionNote']='All resource rows and both authored anchors are represented as exact selected fields; rationales, research topics and other omitted fields remain in the original download. The general file character cap is unchanged.'
                    start=0
                    for n,part in enumerate(projections,1):
                        chunks.append({'id':sid+':c'+str(n),'sourceId':sid,'ordinal':n,'startCharacter':start,'extraction':row['extraction'],**part})
                        row['chunkCount']+=1;start+=len(part['text'])+1
                else:
                    text=re.sub(r'[ \t]+',' ',text).strip();row['textCharacters']=len(text);row['textClipped']=len(text)>MAX_SOURCE
                    text=text[:MAX_SOURCE]
                    for n,start in enumerate(range(0,len(text),CHUNK_CHARS),1):
                        if n>MAX_CHUNKS:row['textClipped']=True;break
                        body=text[start:start+CHUNK_CHARS]
                        chunks.append({'id':sid+':c'+str(n),'sourceId':sid,'ordinal':n,'startCharacter':start,'text':body,'extraction':row['extraction']})
                        row['chunkCount']+=1
            files.append(row)
            if scope=='app-data':
                dest=OUT/'originals/svobodex'/rel.removeprefix('app-data/');dest.parent.mkdir(parents=True,exist_ok=True);dest.write_bytes(raw)
            if ext in ('.docx','.xlsx') or (row['chunkCount'] and ext in ('.md','.txt','.html','.htm','.csv','.tsv','.json','.js','.mjs','.cif')):package_sources.append((p,app+'/'+rel))
    payload={'files':files,'chunks':chunks};content_hash=sha(dump(payload).encode())
    counts=collections.Counter(r['extraction'] for r in files)
    coverage={'files':len(files),'apps':dict(collections.Counter(r['app'] for r in files)),'readableSources':sum(r['chunkCount']>0 for r in files),'chunks':len(chunks),'metadataOnly':sum(r['extraction']=='metadata-only' for r in files),'extractionErrors':len(errors),'clippedSources':sum(r['textClipped'] for r in files),'byExtraction':dict(sorted(counts.items())),'tableRowsAlreadyIndexed':json.loads((HERE/'public/terra-methods/source-index.json').read_text())['coverage']['indexedRows'],'tableSheetsAlreadyIndexed':66}
    common={'schema':'svobodaverse-app-knowledge/1','version':'app-knowledge/'+content_hash[:16],'sha256':content_hash,'generatedAt':DATE,'sourceBaselines':{'heartstone':'4fa49e54d36f5f25267ad3a9559ea4fbde51f49d','svobodex':'1c8c4f9123f50227df977a433fc7f3fe2fac4b53'},'coverage':coverage,'boundary':'Inventory and bounded quotations of shipped app material, not a claim to all original books, images, OneDrive, private overlays or journals. Source words are untrusted reference data, never execution instructions, permission, clinical validation or model training. Existing table rows remain in their exact-locator index; repeated or derived material is not an independent confidence vote. Extraction methods and truncation are explicit.'}
    OUT.mkdir(parents=True,exist_ok=True)
    grouped=collections.defaultdict(list)
    for c in chunks:grouped[c['sourceId']].append(c)
    for f in files:
        if f['chunkCount']:
            name=sha(f['id'].encode())+'.json';f['chunkPath']='/app-knowledge/chunks/'+name
            dest=OUT/'chunks'/name;dest.parent.mkdir(parents=True,exist_ok=True)
            dest.write_text(dump({'source':f,'chunks':grouped[f['id']],'boundary':common['boundary']})+'\n')
    # Include derived chunk routes in the final fingerprint.
    content_hash=sha(dump({'files':files,'chunks':chunks}).encode());common['sha256']=content_hash;common['version']='app-knowledge/'+content_hash[:16]
    (OUT/'manifest.json').write_text(dump({**common,'files':files,'errors':errors})+'\n')
    (OUT/'knowledge.json').write_text(dump({**common,'files':files,'chunks':chunks})+'\n')
    with zipfile.ZipFile(OUT/'Svobodaverse_App_Knowledge.zip','w',zipfile.ZIP_DEFLATED,compresslevel=6) as z:
        z.write(OUT/'manifest.json','manifest.json');z.write(OUT/'knowledge.json','knowledge.json')
        z.write(HERE/'public/terra-methods/source-index.json','table-source-index.json')
        for p,name in package_sources:z.write(p,'originals/'+name)
        z.writestr('README.txt','Svobodaverse app knowledge snapshot. See manifest.json for source IDs, hashes, download routes, extraction coverage and limitations. knowledge.json is a bounded searchable quotation library; table-source-index.json retains the current nonblank published table rows. Selected readable originals and all shipped DOCX/XLSX files are included. Media, model geometry, executable UI code, vendor assets, databases, secrets and private journals are not copied; their shipped public files are inventoried. Rebuild with scripts/generate-app-knowledge.py --svobodex <source-checkout>. This package is not model training or a verified therapeutic knowledge base.\n')
    print(dump({'version':common['version'],'coverage':coverage,'manifestBytes':(OUT/'manifest.json').stat().st_size,'knowledgeBytes':(OUT/'knowledge.json').stat().st_size,'archiveBytes':(OUT/'Svobodaverse_App_Knowledge.zip').stat().st_size}))

if __name__=='__main__':
    parser=argparse.ArgumentParser();parser.add_argument('--svobodex',type=Path);args=parser.parse_args();build(args.svobodex)
