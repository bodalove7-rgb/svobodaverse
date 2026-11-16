(() => {
 const $=s=>document.querySelector(s), sheet=$('#sheet'), search=$('#find'), dialog=$('dialog');
 let data, edits, revision, edition, page=0, active, generation=0;
 const pageSize=25;
 const recordId=()=> 'matrix-20261107-'+edition;
 const key=(row,col)=>row+':'+col;
 function draw(){
   const total=data.rows.length+edits.added,indices=[], q=search.value.trim().toLowerCase();
   const value=(row,col)=>edits.cells[key(row,col)]??data.rows[row]?.[col]??'';
   for(let i=0;i<total;i++)if(!q||data.headers.some((_,j)=>String(value(i,j)).toLowerCase().includes(q)))indices.push(i);
   page=Math.max(0,Math.min(page,Math.ceil(indices.length/pageSize)-1));const start=page*pageSize;
   const head=document.createElement('tr');
   for(const col of ['Row',...data.headers]){const th=document.createElement('th');th.textContent=col;head.append(th);}
   $('thead').replaceChildren(head);$('tbody').replaceChildren();
   for(const row of indices.slice(start,start+pageSize)){
     const tr=document.createElement('tr');tr.insertCell().textContent=row+1;
     data.headers.forEach((h,col)=>{const cell=tr.insertCell(),b=document.createElement('button');b.type='button';b.textContent=value(row,col);b.setAttribute('aria-label',h+', row '+(row+1)+': '+b.textContent);b.onclick=()=>openCell(row,col);cell.append(b);});$('tbody').append(tr);
   }
   $('#status').textContent=indices.length+' matching rows · page '+(page+1)+' of '+Math.max(1,Math.ceil(indices.length/pageSize));
   $('#export').disabled=false;$('#prev').disabled=page===0;$('#next').disabled=start+pageSize>=indices.length;$('#add').disabled=false;
 }
 async function load(){
   const token=++generation;edition=sheet.value;data=null;$('#add').disabled=$('#export').disabled=$('#prev').disabled=$('#next').disabled=true;
   $('tbody').replaceChildren();$('thead').replaceChildren();$('#note').textContent='';$('#status').textContent='Loading sheet…';
   try {
     const [a,b]=await Promise.all([fetch('data/'+edition+'.json'),fetch('/api/linked/record?kind=matrix-sheet&id='+recordId(),{cache:'no-store'})]);
     if(!a.ok||!b.ok)throw Error('Could not load this sheet and your saved edits. Reload to retry.');
     const [source,{record}]=await Promise.all([a.json(),b.json()]);if(token!==generation)return;
     data=source;edits=record?.payload??{cells:{},added:0};revision=record?.revision??0;page=0;$('#note').textContent=data.note||'';draw();
   } catch(e){if(token===generation)$('#status').textContent=e.message;}
 }
 function openCell(row,col){active={row,col};$('#label').textContent=data.headers[col]+' · row '+(row+1);$('#cell').value=edits.cells[key(row,col)]??data.rows[row]?.[col]??'';$('#error').textContent='';dialog.showModal();}
 $('#save').onclick=async()=>{
   const {row,col}=active, draft={cells:{...edits.cells,[key(row,col)]:$('#cell').value},added:Math.max(edits.added,row+1-data.rows.length)};
   const buttons=dialog.querySelectorAll('button');buttons.forEach(b=>b.disabled=true);
   dialog.oncancel=e=>e.preventDefault();
   try{
     const resp=await fetch('/api/linked/record',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({kind:'matrix-sheet',id:recordId(),baseRevision:revision,payload:draft})});
     if(!resp.ok)throw Error(resp.status===409?'Another tab saved changes. Copy your text, cancel, and reload before editing.':resp.status===400?'This sheet may have reached its save limit. Your text is still here; export or copy it before closing.':'Could not save this edit. Your text is still here.');
     const {record}=await resp.json();edits=record.payload;revision=record.revision;if(row>=data.rows.length){search.value='';page=Math.floor(row/pageSize);}dialog.close();draw();
   }catch(e){$('#error').textContent=e.message;}finally{buttons.forEach(b=>b.disabled=false);dialog.oncancel=null;}
 };
 $('#export').onclick=()=>{
   if(!data)return;
   const escapeCell=value=>{
     let text=String(value??'');
     if(/^[=+@-]/.test(text))text="'"+text;
     return '"'+text.replaceAll('"','""')+'"';
   };
   const rows=[data.headers];
   for(let i=0;i<data.rows.length+edits.added;i++)rows.push(data.headers.map((_,j)=>edits.cells[key(i,j)]??data.rows[i]?.[j]??''));
   const csv=rows.map(row=>row.map(escapeCell).join(',')).join('\r\n');
   const url=URL.createObjectURL(new Blob(['\ufeff',csv],{type:'text/csv;charset=utf-8'}));
   const anchor=document.createElement('a');anchor.href=url;anchor.download=edition+'.csv';anchor.click();
   setTimeout(()=>URL.revokeObjectURL(url),1000);
 };
 $('#add').onclick=()=>openCell(data.rows.length+edits.added,0);
 search.oninput=()=>{page=0;if(data)draw();};sheet.onchange=()=>{search.value='';void load();};
 $('#prev').onclick=()=>{page--;draw();};$('#next').onclick=()=>{page++;draw();};
 fetch('data/sheets.json').then(r=>r.json()).then(list=>{for(const s of list)sheet.add(new Option(s.name,s.id));const requested=new URLSearchParams(location.search).get('sheet');if(list.some(s=>s.id===requested))sheet.value=requested;else if(list.some(s=>s.id==='23-live-projects'))sheet.value='23-live-projects';return load();}).catch(()=>$('#status').textContent='Sheet list unavailable. Reload to retry.');
})();
