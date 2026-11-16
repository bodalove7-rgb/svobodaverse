import {zipSync,strToU8} from './governance-library/vendor/fflate-0.8.2.mjs';

const xml=value=>String(value??'').replace(/[\u0000-\u0008\u000b\u000c\u000e-\u001f]/g,'').replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;').replaceAll("'",'&apos;');
const col=i=>{let out='';for(i++;i;i=Math.floor((i-1)/26))out=String.fromCharCode(65+(i-1)%26)+out;return out;};
const declaration='<?xml version="1.0" encoding="UTF-8" standalone="yes"?>';
export const ROW_MARKER='_svoboda_row_v1';
export function workbookSheetNames(sheets){const names=new Set();return sheets.map((sheet,i)=>{const stem=String(sheet.name||'Sheet '+(i+1)).replace(/[\\/*?:\[\]]/g,' ').replace(/^'+|'+$/g,'').slice(0,31)||'Sheet';let name=stem,n=1;while(names.has(name.toLowerCase())){const tail=' '+(++n);name=stem.slice(0,31-tail.length)+tail;}names.add(name.toLowerCase());return name;});}

export function applySheetEdits(data,edits={cells:{},added:0}){
 const cells=edits?.cells||{},added=Number.isSafeInteger(edits?.added)?Math.min(5000,Math.max(0,edits.added)):0;
 return {headers:data.headers,rows:Array.from({length:data.rows.length+added},(_,i)=>data.headers.map((_,j)=>Object.hasOwn(cells,i+':'+j)?cells[i+':'+j]:(data.rows[i]?.[j]??'')))};
}

// Deliberately export cell values. A user-entered '=...' stays text rather than
// becoming an executable formula, link or external workbook reference.
export function makeWorkbook(sheets){
 if(!Array.isArray(sheets)||!sheets.length)throw Error('No sheets to export.');
 const files={},names=workbookSheetNames(sheets),put=(name,value)=>files[name]=strToU8(declaration+value);
 const types=[],rels=[],book=[];
 sheets.forEach((sheet,i)=>{
  const name=names[i],rows=[[...sheet.headers,ROW_MARKER],...sheet.rows.map((row,r)=>[...sheet.headers.map((_,c)=>row[c]??''),r])];
  const body=rows.map((row,r)=>'<row r="'+(r+1)+'">'+row.map((value,c)=>{
   const ref=col(c)+(r+1),style=r===0?' s="1"':'';
   if(typeof value==='number'&&Number.isFinite(value))return '<c r="'+ref+'"'+style+'><v>'+value+'</v></c>';
   if(typeof value==='boolean')return '<c r="'+ref+'" t="b"'+style+'><v>'+(value?1:0)+'</v></c>';
   return '<c r="'+ref+'" t="inlineStr"'+style+'><is><t xml:space="preserve">'+xml(value)+'</t></is></c>';
  }).join('')+'</row>').join('');
  const columns=Array.from({length:sheet.headers.length},(_,j)=>'<col min="'+(j+1)+'" max="'+(j+1)+'" width="'+(j===0?24:38)+'" customWidth="1"/>').join('')+'<col min="'+(sheet.headers.length+1)+'" max="'+(sheet.headers.length+1)+'" hidden="1" width="2" customWidth="1"/>';
  put('xl/worksheets/sheet'+(i+1)+'.xml','<worksheet xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main"><sheetViews><sheetView workbookViewId="0"><pane ySplit="1" topLeftCell="A2" activePane="bottomLeft" state="frozen"/></sheetView></sheetViews><cols>'+columns+'</cols><sheetData>'+body+'</sheetData></worksheet>');
  types.push('<Override PartName="/xl/worksheets/sheet'+(i+1)+'.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.worksheet+xml"/>');
  rels.push('<Relationship Id="rId'+(i+1)+'" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/worksheet" Target="worksheets/sheet'+(i+1)+'.xml"/>');
  book.push('<sheet name="'+xml(name)+'" sheetId="'+(i+1)+'" r:id="rId'+(i+1)+'"/>');
 });
 put('[Content_Types].xml','<Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types"><Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/><Default Extension="xml" ContentType="application/xml"/><Override PartName="/xl/workbook.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.sheet.main+xml"/><Override PartName="/xl/styles.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.styles+xml"/>'+types.join('')+'</Types>');
 put('_rels/.rels','<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships"><Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/officeDocument" Target="xl/workbook.xml"/></Relationships>');
 put('xl/workbook.xml','<workbook xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main" xmlns:r="http://schemas.openxmlformats.org/officeDocument/2006/relationships"><bookViews><workbookView/></bookViews><sheets>'+book.join('')+'</sheets></workbook>');
 put('xl/_rels/workbook.xml.rels','<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships">'+rels.join('')+'<Relationship Id="styles" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/styles" Target="styles.xml"/></Relationships>');
 put('xl/styles.xml','<styleSheet xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main"><fonts count="2"><font><sz val="11"/><name val="Calibri"/></font><font><b/><color rgb="FFFFFFFF"/><sz val="11"/><name val="Calibri"/></font></fonts><fills count="3"><fill><patternFill patternType="none"/></fill><fill><patternFill patternType="gray125"/></fill><fill><patternFill patternType="solid"><fgColor rgb="FF193659"/><bgColor indexed="64"/></patternFill></fill></fills><borders count="1"><border/></borders><cellStyleXfs count="1"><xf numFmtId="0" fontId="0" fillId="0" borderId="0"/></cellStyleXfs><cellXfs count="2"><xf numFmtId="0" fontId="0" fillId="0" borderId="0" xfId="0" applyAlignment="1"><alignment vertical="top" wrapText="1"/></xf><xf numFmtId="0" fontId="1" fillId="2" borderId="0" xfId="0" applyFont="1" applyFill="1" applyAlignment="1"><alignment vertical="top" wrapText="1"/></xf></cellXfs><cellStyles count="1"><cellStyle name="Normal" xfId="0" builtinId="0"/></cellStyles></styleSheet>');
 return zipSync(files,{level:6});
}

export async function collectWorkbook({base,kind,prefix,fetcher=fetch,onProgress=()=>{}}){
 const listResp=await fetcher(base+'sheets.json');if(!listResp.ok)throw Error('Could not load the workbook sheet list.');
 const list=await listResp.json(),result=[];
 for(const [i,sheet]of list.entries()){
  onProgress('Reading saved sheet '+(i+1)+' of '+list.length+'…');
  const [sourceResp,editResp]=await Promise.all([fetcher(base+sheet.id+'.json'),fetcher('/api/linked/record?kind='+encodeURIComponent(kind)+'&id='+encodeURIComponent(prefix+sheet.id),{cache:'no-store'})]);
  if(!sourceResp.ok||!editResp.ok)throw Error('Export stopped: could not read '+sheet.name+' and its saved edits. Retry after signing in.');
  const [source,{record}]=await Promise.all([sourceResp.json(),editResp.json()]);
  result.push({name:sheet.name,...applySheetEdits(source,record?.payload)});
 }
 return result;
}

export function wireWorkbookDownload(selector,options){
 const button=typeof selector==='string'?document.querySelector(selector):selector;if(!button)return;
 const output=document.createElement('p');output.setAttribute('role','status');button.after(output);
 button.addEventListener('click',async()=>{
  const label=button.textContent;button.disabled=true;
  try{const sheets=await collectWorkbook({...options,onProgress:text=>output.textContent=text});output.textContent='Preparing Excel download…';const bytes=makeWorkbook(sheets),url=URL.createObjectURL(new Blob([bytes],{type:'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet'}));const a=document.createElement('a');a.href=url;a.download=options.filename;a.click();setTimeout(()=>URL.revokeObjectURL(url),1500);output.textContent='Downloaded a values-only working snapshot of all '+sheets.length+' sheets and their saved edits. Open it in Excel; keep sheet names, headers and the hidden row identifiers. Use Preview Excel import to bring saved edits back.';}catch(e){output.textContent=e.message;}finally{button.disabled=false;button.textContent=label;}
 });
}
