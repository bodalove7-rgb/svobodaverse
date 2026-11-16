/* Shared reflection form. Clock coordinates describe calendar context, not spiritual attainment. */
(() => {
 'use strict';
 const trajectories=[['unspecified','Not selected'],['ascending','Ascending / opening'],['plateau','Plateau / resting with the lesson'],['descending','Descending / difficult passage'],['turning','Turning / changing direction'],['integrating','Integrating / bringing learning into life'],['unknown','Not sure yet']];
 const text=(v,n)=>typeof v==='string'?v.replace(/\u0000/g,'').trim().slice(0,n):'';
 const make=(tag,value)=>{const n=document.createElement(tag);if(value!==undefined)n.textContent=value;return n;};
 let clockReady;
 function script(path){return new Promise((resolve,reject)=>{const s=document.createElement('script');s.src=path;s.onload=resolve;s.onerror=()=>{s.remove();reject(Error('Clock context could not load. You can turn off its snapshot and save your own reflection.'));};document.head.append(s);});}
 async function ensureClock(){
  if(window.SVO_COSMIC_TIME_LAYERS)return;
  if(!clockReady)clockReady=(async()=>{
   if(!window.SVO_COSMIC_CLOCK_DATA)await script('/cosmic_clock_data.js');
   if(!window.SVO_COSMIC_TIME_DATA)await script('/cosmic_time_layers_data.js');
   if(!window.SVO_COSMIC_TIME_LAYERS)await script('/cosmic_time_layers.js');
  })().catch(e=>{clockReady=null;throw e;});
  return clockReady;
 }
 function capture(at=new Date()){
  const clock=window.SVO_COSMIC_TIME_LAYERS;
  if(!clock)throw Error('Clock context is still loading. Wait briefly, or turn off the clock snapshot before saving.');
  const s=clock.snapshot(at),quality=line=>line===null?'Outside first 120-year diagram':clock.quality(line);
  return {schema:'svobodaverse-ascension-clock-snapshot/1',recordedAt:new Date(s.at).toISOString(),sourceVersion:'cosmic-time-layers/'+clock.data.version,timezone:'America/Phoenix',
   annual:{line:s.annual.line,quality:quality(s.annual.line)},decade:{line:s.decade.line,quality:quality(s.decade.line)},
   birthdayMonth:{line:s.month.line,quality:quality(s.month.line),month:s.month.index+1,quadrant:s.quarter.index},
   personalDay:{line:s.daily.line,quality:quality(s.daily.line),periodHours:s.daily.hours,slot:s.daily.index+1}};
 }
 function project(value){
  if(!value||value.schema!=='svobodaverse-ascension-reflection/1')return null;
  return {schema:value.schema,trajectory:trajectories.some(x=>x[0]===value.trajectory)?value.trajectory:'unspecified',focus:text(value.focus,400),practice:text(value.practice,700),noticedChange:text(value.noticedChange,1000),nextStep:text(value.nextStep,700),clockSnapshot:value.clockSnapshot||null};
 }
 function read(form){
  const field=name=>form.querySelector('[name="'+name+'"]');
  const trajectory=field('spiralPosition')?.value||'unspecified';
  return {spiralPosition:trajectory,ascensionSpiralNote:text(field('ascensionSpiralNote')?.value,4000),ascensionReflection:project({schema:'svobodaverse-ascension-reflection/1',trajectory,focus:field('ascensionFocus')?.value,practice:field('ascensionPractice')?.value,noticedChange:field('ascensionNoticedChange')?.value,nextStep:field('ascensionNextStep')?.value,clockSnapshot:field('ascensionCaptureClock')?.checked?capture():null})};
 }
 class AscensionFields extends HTMLElement{
  connectedCallback(){
   if(this.dataset.ready)return;this.dataset.ready='true';
   const details=make('details');details.className='daily-advanced ascension-journal-fields';details.open=true;
   details.append(make('summary','Ascension Spiral · my path, practice & return'));
   details.append(make('p','Your record of the path back to God and ascension in the Light, in your own words. Calendar layers give study context; neither a clock position nor Terra measures your spiritual attainment.'));
   const fields=[['spiralPosition','How does this passage feel to me?','select',0],['ascensionFocus','My focus, quality or lesson','input',400],['ascensionPractice','Practice, prayer or action I chose','textarea',700],['ascensionNoticedChange','What I noticed changing or returning','textarea',1000],['ascensionNextStep','My next complete breath','textarea',700],['ascensionSpiralNote','Ascension Spiral note · my own meaning','textarea',4000]];
   for(const [name,label,type,max]of fields){const l=make('label',label),input=make(type);input.name=name;if(type==='select')for(const[value,caption]of trajectories){const o=make('option',caption);o.value=value;input.append(o);}else{input.maxLength=max;if(type==='textarea')input.rows=3;else input.type='text';}l.append(input);details.append(l);}
   const l=make('label'),check=make('input');check.type='checkbox';check.name='ascensionCaptureClock';check.checked=true;l.append(check,' Include the four calendar layers at save time');details.append(l);
   const status=make('p','Loading the current four-layer clock…');status.setAttribute('role','status');details.append(status);
   const retry=make('button','Refresh clock preview');retry.type='button';details.append(retry);
   const preview=async()=>{retry.disabled=true;try{await ensureClock();if(!this.isConnected)return;const s=capture();status.textContent='Calendar preview · annual '+s.annual.line+' '+s.annual.quality+' · decade '+(s.decade.line??'outside diagram')+' · birthday month '+s.birthdayMonth.month+' / line '+s.birthdayMonth.line+' · personal day line '+s.personalDay.line+' ('+s.personalDay.periodHours+' hours). Snapshot is refreshed when you save. This is separate from your chosen passage.';}catch(e){status.textContent=e.message;}finally{retry.disabled=false;}};
   retry.addEventListener('click',preview);check.addEventListener('change',()=>{if(check.checked)void preview();else status.textContent='Clock snapshot off. Your own reflection can still be saved.';});
   const link=make('a','Study the four-layer Cosmic Clock');link.href='/#cosmic-clock';link.target='_blank';link.rel='noopener';details.append(link);
   this.append(details);void preview();
  }
 }
 if(!customElements.get('ascension-journal-fields'))customElements.define('ascension-journal-fields',AscensionFields);
 window.SVO_ASCENSION_JOURNAL=Object.freeze({read,project,capture,ensureClock,trajectories});
})();
