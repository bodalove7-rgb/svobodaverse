/* Current shipped-source doorways. No private records, model calls or viewer jobs. */
(()=>{'use strict';
 const link=(parent,href,label)=>{if(!parent||parent.querySelector('a[href="'+href+'"]'))return;const p=document.createElement('p'),a=document.createElement('a');a.href=href;a.textContent=label;p.className='knowledge-study-door';p.append(a);parent.append(p);};
 function mount(){
  link(document.querySelector('#terra-conversation-door'),'/app-knowledge/','App Knowledge Library · files, documents, tables and updateable source package');
  link(document.querySelector('#body .heartstone-body-hero'),'/resource-body/','Oils & plants · primary and helper Body study map');
  link(document.querySelector('#oils .holy-oil-hero>div'),'/resource-body/?kind=oil','Oils · primary and helper Body study anchors');
  const plants=document.getElementById('plants');if(plants&&!plants.querySelector('.knowledge-study-door')){const p=document.createElement('p');p.className='knowledge-study-door';const a=document.createElement('a');a.href='/resource-body/?kind=plant';a.textContent='Plants · primary and helper Body study anchors';p.append(a);plants.prepend(p);}
  const p=document.getElementById('source-catalogue-live');if(p)fetch('/study-memory/coverage.json',{cache:'no-store'}).then(r=>{if(!r.ok)throw Error();return r.json();}).then(c=>{const n=c.existingRegistry,r=c.publishedRetrievalIndex; p.textContent=n?'Current registry: '+n.total.toLocaleString()+' records, including '+n.quotedTableRows.toLocaleString()+' quoted table rows. Published table search and app documents are separately indexed in the App Knowledge Library; these counts do not measure accepted facts.':'Open the evidence desk and App Knowledge Library for current source coverage.';}).catch(()=>{p.textContent='Open the evidence desk for current source coverage; this summary could not refresh.';});
 }
 if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',mount,{once:true});else mount();
})();
