import {unzipSync,strFromU8} from './governance-library/vendor/fflate-0.8.2.mjs';
import {ROW_MARKER,workbookSheetNames,applySheetEdits} from './spreadsheet-export.mjs';

const MAX_FILE=12*1024*1024,MAX_EXPANDED=64*1024*1024,MAX_XML=20*1024*1024;
const local=(node,name)=>Array.from(node.getElementsByTagNameNS('*',name));
const string=value=>String(value??'');
function parseXml(bytes,Parser){
 if(!bytes)throw Error('The Excel package is missing a required XML part.');
 const text=strFromU8(bytes);if(/<!DOCTYPE|<!ENTITY/i.test(text))throw Error('XML declarations with entities are not supported.');
 const doc=new Parser().parseFromString(text,'application/xml');if(local(doc,'parsererror').length)throw Error('The Excel file contains invalid XML.');return doc;
}
function column(ref){const match=/^([A-Z]{1,3})([1-9]\d{0,5})$/.exec(ref||'');if(!match)throw Error('Invalid worksheet cell address.');let col=0;for(const c of match[1])col=col*26+c.charCodeAt(0)-64;if(col>1000||Number(match[2])>200000)throw Error('Worksheet dimensions exceed the import limits.');return {col:col-1,row:Number(match[2])-1};}

export function readWorkingWorkbook(bytes,{Parser=globalThis.DOMParser}={}){
 if(!(bytes instanceof Uint8Array)||!bytes.length||bytes.length>MAX_FILE)throw Error('Choose an .xlsx working export no larger than 12 MB.');
 if(!Parser)throw Error('This browser cannot read Excel XML.');
 let expanded=0,entries=0;
 const files=unzipSync(bytes,{filter:item=>{
  entries++;expanded+=item.originalSize;
  if(entries>256||!Number.isSafeInteger(item.originalSize)||item.originalSize<0||expanded>MAX_EXPANDED||item.originalSize>MAX_XML)throw Error('The decompressed workbook exceeds import limits.');
  if(item.name.includes('..')||item.name.startsWith('/'))throw Error('Unsafe Excel package path.');
  return item.name==='xl/workbook.xml'||item.name==='xl/_rels/workbook.xml.rels'||item.name==='xl/sharedStrings.xml'||/^xl\/worksheets\/[^/]+\.xml$/.test(item.name);
 }});
 const book=parseXml(files['xl/workbook.xml'],Parser),relationships=parseXml(files['xl/_rels/workbook.xml.rels'],Parser),rels=new Map();
 for(const r of local(relationships,'Relationship')){
  if(r.getAttribute('TargetMode')==='External')throw Error('External workbook links are not accepted.');
  let target=r.getAttribute('Target')||'';if(target.startsWith('/xl/'))target=target.slice(1);else target='xl/'+target;
  rels.set(r.getAttribute('Id'),target);
 }
 const shared=files['xl/sharedStrings.xml']?local(parseXml(files['xl/sharedStrings.xml'],Parser),'si').map(n=>local(n,'t').map(t=>t.textContent).join('')):[];
 const sheets=[],names=new Set();let formulaCount=0,cellCount=0;
 for(const s of local(book,'sheet')){
  const name=s.getAttribute('name');if(!name||names.has(name))throw Error('Duplicate or missing worksheet name.');names.add(name);
  const rid=s.getAttributeNS('http://schemas.openxmlformats.org/officeDocument/2006/relationships','id')||s.getAttribute('r:id'),path=rels.get(rid);
  if(!/^xl\/worksheets\/[^/]+\.xml$/.test(path||''))throw Error('Unsupported worksheet relationship.');
  const doc=parseXml(files[path],Parser),rows=[],seen=new Set();
  for(const c of local(doc,'c')){
   if(++cellCount>1500000)throw Error('The workbook has too many cells.');
   const ref=c.getAttribute('r'),address=column(ref);if(seen.has(ref))throw Error('Duplicate worksheet cell.');seen.add(ref);
   const type=c.getAttribute('t'),v=local(c,'v')[0],formula=local(c,'f')[0];let value='';
   if(formula){formulaCount++;if(!v||v.textContent==='')throw Error('A formula has no cached value. Recalculate and save it in Excel, or replace it with a value before importing.');}
   if(type==='e')throw Error('An Excel cell contains an error. Correct it before importing.');
   if(type==='s'){if(!v||!/^\d+$/.test(v.textContent)||Number(v.textContent)>=shared.length)throw Error('Invalid shared-string cell.');value=shared[Number(v.textContent)];}
   else if(type==='inlineStr')value=local(c,'t').map(t=>t.textContent).join('');
   else if(type==='b')value=v?.textContent==='1'?'true':'false';
   else value=v?.textContent??'';
   if(!rows[address.row])rows[address.row]=[];rows[address.row][address.col]=value;
  }
  while(rows.length&&(!rows.at(-1)||rows.at(-1).every(v=>string(v)==='')))rows.pop();
  sheets.push({name,rows});
 }
 return {sheets,formulaCount};
}

export function planSheetImport(imported,source,record){
 const old=record?.payload??{cells:{},added:0},current=applySheetEdits(source,old),width=source.headers.length,rows=imported.rows;
 if(!rows.length||rows[0]?.length!==width+1||rows[0][width]!==ROW_MARKER||source.headers.some((h,i)=>string(h)!==string(rows[0][i])))throw Error(imported.name+': headers or working-export identifier differ. Download a new current working workbook; original source workbooks cannot be imported here.');
 const incoming=rows.slice(1);if(incoming.length<current.rows.length)throw Error(imported.name+': existing rows were removed. Keep all current rows and their hidden identifiers.');
 const added=incoming.length-source.rows.length;if(added>5000)throw Error(imported.name+': too many added rows (5,000 maximum).');
 const cells={...old.cells};let changes=0;
 for(let row=0;row<incoming.length;row++){
  const values=incoming[row]||[],marker=values[width];
  if(row<current.rows.length&&string(marker)!==String(row))throw Error(imported.name+': row identities changed or rows were reordered. Restore the hidden identifiers and original order.');
  if(row>=current.rows.length&&string(marker)!==''&&string(marker)!==String(row))throw Error(imported.name+': added row has another row’s identifier. Clear its hidden identifier.');
  if(values.slice(width+1).some(v=>string(v)!==''))throw Error(imported.name+': columns were added. Preserve the existing column layout.');
  for(let col=0;col<width;col++){
   const value=string(values[col]);if(value.length>8000)throw Error(imported.name+': one cell exceeds 8,000 characters.');
   if(value!==string(current.rows[row]?.[col]))changes++;
   const key=row+':'+col;if(value===string(source.rows[row]?.[col]))delete cells[key];else cells[key]=value;
  }
 }
 const payload={cells,added};if(new TextEncoder().encode(JSON.stringify(payload)).length>65536)throw Error(imported.name+': edits exceed the private 64 KB sheet limit. Nothing has been applied.');
 return {payload,baseRevision:record?.revision??0,changes,addedRows:incoming.length-current.rows.length};
}

export async function prepareWorkbookImport(bytes,{base,kind,prefix,fetcher=fetch,Parser,onProgress=()=>{}}){
 const parsed=readWorkingWorkbook(bytes,{Parser}),response=await fetcher(base+'sheets.json');if(!response.ok)throw Error('Could not load the sheet list.');const list=await response.json(),names=workbookSheetNames(list);
 if(parsed.sheets.length!==list.length||parsed.sheets.some(s=>!names.includes(s.name)))throw Error('Sheet names differ. Use a current working export, keep every sheet, and preserve its name.');
 const plans=[];
 for(const [i,s]of list.entries()){
  onProgress('Checking '+s.name+' ('+(i+1)+' of '+list.length+')…');
  const [a,b]=await Promise.all([fetcher(base+s.id+'.json'),fetcher('/api/linked/record?kind='+encodeURIComponent(kind)+'&id='+encodeURIComponent(prefix+s.id),{cache:'no-store'})]);
  if(!a.ok||!b.ok)throw Error('Could not read '+s.name+' and its saved edits. Nothing has been applied.');
  const [source,{record}]=await Promise.all([a.json(),b.json()]),plan=planSheetImport(parsed.sheets.find(x=>x.name===names[i]),source,record);
  if(plan.changes||plan.addedRows)plans.push({...plan,name:s.name,id:prefix+s.id,kind});
 }
 return {plans,formulaCount:parsed.formulaCount,changedCells:plans.reduce((n,p)=>n+p.changes,0),addedRows:plans.reduce((n,p)=>n+p.addedRows,0)};
}

export async function applyWorkbookImport(preview,{fetcher=fetch,onProgress=()=>{}}={}){
 const completed=[];
 for(const [i,plan]of preview.plans.entries()){
  onProgress('Saving '+plan.name+' ('+(i+1)+' of '+preview.plans.length+')…');
  try{
   const r=await fetcher('/api/linked/record',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({kind:plan.kind,id:plan.id,baseRevision:plan.baseRevision,payload:plan.payload})});
   if(!r.ok)return {completed,remaining:preview.plans.slice(i).map(p=>p.name),error:r.status===409?'Another tab changed '+plan.name+'. Import stopped before overwriting it.':'Could not save '+plan.name+'. Import stopped; check the connection and size limit.'};
   completed.push(plan.name);
  }catch{return {completed,remaining:preview.plans.slice(i).map(p=>p.name),error:'Connection interrupted while saving '+plan.name+'. Its result is uncertain; reload and preview again before retrying.'};}
 }
 return {completed,remaining:[],error:null};
}

export function wireWorkbookImport(selector,options){
 const host=typeof selector==='string'?document.querySelector(selector):selector;if(!host)return;
 const label=document.createElement('label');label.textContent='Working Excel file ';const file=document.createElement('input');file.type='file';file.accept='.xlsx';label.append(file);
 const previewButton=document.createElement('button');previewButton.type='button';previewButton.textContent='Preview Excel import';previewButton.disabled=true;
 const apply=document.createElement('button');apply.type='button';apply.textContent='Apply reviewed changes';apply.disabled=true;
 const message=document.createElement('p');message.setAttribute('role','status');message.textContent='Download a current working workbook, edit values in Excel, save it, then preview it here. Keep sheet names, column headers and existing row order. The file is read in your browser; only approved changed cells are saved.';
 const reload=document.createElement('button');reload.type='button';reload.textContent='Reload table after import';reload.hidden=true;reload.onclick=()=>location.reload();host.append(label,previewButton,apply,message,reload);
 let preview=null,busy=false,generation=0;
 file.onchange=()=>{generation++;preview=null;apply.disabled=true;previewButton.disabled=!file.files?.length;};
 const status=text=>message.textContent=text;
 previewButton.onclick=async()=>{
  if(busy||!file.files?.length)return;const chosen=file.files[0],token=++generation;busy=true;file.disabled=previewButton.disabled=apply.disabled=true;
  try{if(chosen.size>MAX_FILE)throw Error('Choose a working .xlsx no larger than 12 MB.');const result=await prepareWorkbookImport(new Uint8Array(await chosen.arrayBuffer()),{...options,onProgress:status});if(token!==generation)return;preview=result;status(result.plans.length?result.plans.length+' changed sheets, '+result.changedCells+' changed cells, '+result.addedRows+' appended rows. Review these sheets: '+result.plans.map(p=>p.name).join(', ')+'.'+(result.formulaCount?' Warning: '+result.formulaCount+' formulas will be imported as their saved cached values; formulas will not run in the table.':'')+' Apply saves sheets one at a time and stops on any conflict.':'No changes found. Nothing will be saved.');apply.disabled=!result.plans.length;}catch(e){preview=null;status(e.message);}finally{busy=false;file.disabled=false;previewButton.disabled=!file.files?.length;}
 };
 apply.onclick=async()=>{
  if(busy||!preview)return;busy=true;file.disabled=previewButton.disabled=apply.disabled=true;const current=preview;preview=null;
  try{const result=await applyWorkbookImport(current,{...options,onProgress:status});status(result.error?result.error+' Saved sheets: '+(result.completed.join(', ')||'none')+'. Unfinished sheets: '+result.remaining.join(', ')+'. Reload and preview again before retrying.':'Import saved '+result.completed.length+' sheets. Reload this table to see the saved values. Keep the downloaded workbook as your external copy.');reload.hidden=false;}finally{busy=false;file.disabled=false;previewButton.disabled=!file.files?.length;}
 };
}
