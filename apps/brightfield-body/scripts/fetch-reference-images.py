"""Collect openly licensed Commons reference photos and preserve their attribution.
Input: JSON list of {id,name,imageQuery,scientificName?}. No app data is inferred from photos.
Run from checkout. Output manifest is incremental so interrupted work can resume.
"""
import concurrent.futures, html, io, json, pathlib, re, subprocess, sys, threading, time, urllib.parse
from PIL import Image, ImageOps
ROOT=pathlib.Path(__file__).resolve().parents[1]
OUT=ROOT/'public'/'reference-photos'; OUT.mkdir(exist_ok=True)
MANIFEST=ROOT/'public'/'reference-images.json'
manifest=json.loads(MANIFEST.read_text()) if MANIFEST.exists() else {}
lock=threading.Lock()
request_lock=threading.Lock()
last_request=0
UA='BrightfieldStudyAtlas/2.6 private educational reference image collection'
def get(url,attempts=2):
 global last_request
 for n in range(attempts):
  try:
   with request_lock:
    time.sleep(max(0,1.1-(time.monotonic()-last_request)))
    last_request=time.monotonic()
   return subprocess.run(['curl','--fail','--silent','--show-error','--location','--connect-timeout','8','--max-time','20','--user-agent',UA,url],check=True,capture_output=True,timeout=25).stdout
  except Exception:
   if n==attempts-1:raise
   time.sleep(12+n*12)
def plain(s):return html.unescape(re.sub('<[^>]+>',' ',s or '')).strip()
def candidates(query):
 params={'action':'query','format':'json','generator':'search','gsrsearch':query+' filetype:bitmap','gsrnamespace':6,'gsrlimit':6,'prop':'imageinfo','iiprop':'url|extmetadata','iiurlwidth':640}
 if query.startswith('File:'):
  params={'action':'query','format':'json','titles':query,'prop':'imageinfo','iiprop':'url|extmetadata','iiurlwidth':640}
 j=json.loads(get('https://commons.wikimedia.org/w/api.php?'+urllib.parse.urlencode(params)))
 return list(j.get('query',{}).get('pages',{}).values())
def rank(page,entry):
 title=page['title'].lower(); words=re.findall(r'[a-z]{3,}',(entry.get('scientificName') or entry.get('imageQuery') or entry['name']).lower())
 return sum(4 for w in words if w in title)-sum(8 for w in ['map','distribution','icon','logo','heraldry','stamp','coin','painting','museum building','butterfly','vanessa','apis ','bee ','caterpillar','screenshot','chemical structure'] if w in title)+ (2 if '.jpg' in title else 0)
def process(entry):
 eid=entry['id']
 with lock:
  if eid in manifest and (ROOT/'public'/manifest[eid]['src']).exists():return eid,'cached'
 try:
  queries=[entry.get('imageQuery') or entry.get('scientificName') or entry['name']]
  if entry.get('scientificName') and entry['scientificName'] not in queries:queries.append('"'+entry['scientificName']+'"')
  for query in queries:
   pages=sorted(candidates(query),key=lambda p:rank(p,entry),reverse=True)
   for p in pages:
    infos=p.get('imageinfo') or []
    if not infos:continue
    info=infos[0]; meta=info.get('extmetadata',{}); value=lambda key:plain(meta.get(key,{}).get('value',''))
    license=value('LicenseShortName'); lic=license.lower()
    if not any(t in lic for t in ['cc by','cc0','public domain','pd','cc-zero','gfdl','attribution']):continue
    if 'gfdl' in lic and 'cc' not in lic:continue
    url=info.get('thumburl') or info.get('url')
    if not url:continue
    try:
     im=Image.open(io.BytesIO(get(url))).convert('RGB');im=ImageOps.exif_transpose(im);im.thumbnail((640,640));im.save(OUT/(eid+'.webp'),'WEBP',quality=77,method=6)
    except Exception:continue
    row={'src':'reference-photos/'+eid+'.webp','width':im.width,'height':im.height,'caption':(value('ImageDescription') or p['title'].removeprefix('File:'))[:380],'author':value('Artist')[:500] or 'See original file attribution','license':license,'licenseUrl':value('LicenseUrl'),'source':info.get('descriptionurl') or 'https://commons.wikimedia.org/wiki/'+urllib.parse.quote(p['title'].replace(' ','_')),'originalFile':p['title'],'query':query,'identityReview':'Source-described representative image; not independently taxonomically or mineralogically authenticated.'}
    with lock:
     manifest[eid]=row;MANIFEST.write_text(json.dumps(manifest,ensure_ascii=False,indent=2)+'\n')
    return eid,'saved'
  return eid,'NO SUITABLE PHOTO'
 except Exception as e:return eid,'ERROR '+str(e)[:120]
entries=json.loads(pathlib.Path(sys.argv[1]).read_text())
with concurrent.futures.ThreadPoolExecutor(max_workers=2) as pool:
 for i,(eid,status) in enumerate(pool.map(process,entries),1):print(i,'/',len(entries),eid,status,flush=True)
print('Manifest entries',len(manifest),'image bytes',sum(p.stat().st_size for p in OUT.glob('*.webp')),flush=True)
