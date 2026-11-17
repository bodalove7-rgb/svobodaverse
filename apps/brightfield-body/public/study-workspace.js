// Reparent the existing UI: the canvases, notes, forms and their state stay intact.
export class StudyWorkspace {
 constructor(root,{onResize=()=>{},onAnnounce=()=>{}}={}) {
  this.root=root;this.onResize=onResize;this.onAnnounce=onAnnounce;
  this.dock=root.querySelector('#focus-workspace');this.active=false;this.pane='notes';
  this.button=root.querySelector('#fullscreen-study');
  this.button.addEventListener('click',()=>this.enter());
  root.querySelector('#exit-fullscreen').addEventListener('click',()=>this.exit());
  root.querySelectorAll('[data-focus-pane]').forEach(b=>b.addEventListener('click',()=>this.setPane(b.dataset.focusPane)));
  document.addEventListener('fullscreenchange',()=>{if(this.native&&!document.fullscreenElement)this.exit()});
  document.addEventListener('keydown',e=>{
   if(!this.active)return;
   if(e.key==='Escape'){e.preventDefault();this.exit();return;}
   if(e.key==='Tab'){
    const nodes=[...root.querySelectorAll('button,a[href],input,select,textarea,[tabindex="0"]')].filter(n=>!n.disabled&&!n.closest('[hidden]')&&n.getClientRects().length);
    const first=nodes[0],last=nodes.at(-1);if(!first)return;
    if(e.shiftKey&&(document.activeElement===first||!root.contains(document.activeElement))){e.preventDefault();last.focus()}
    else if(!e.shiftKey&&(document.activeElement===last||!root.contains(document.activeElement))){e.preventDefault();first.focus()}
   }
  });
 }
 enter() {
  if(this.active)return;this.active=true;this.returnFocus=document.activeElement;this.overflow=document.body.style.overflow;
  this.moved=[];
  for(const selector of ['#study','.inspector','.rail']){
   const node=document.querySelector(selector),home=document.createComment('study workspace return');node.before(home);this.moved.push({node,home});this.dock.querySelector('.focus-content').append(node);
  }
  this.inert=[];let node=this.root;
  while(node.parentElement&&node!==document.body){for(const sibling of node.parentElement.children)if(sibling!==node){this.inert.push([sibling,sibling.inert]);sibling.inert=true}node=node.parentElement}
  this.root.classList.add('is-fullscreen');this.root.setAttribute('role','dialog');this.root.setAttribute('aria-modal','true');
  this.dock.hidden=false;this.button.setAttribute('aria-expanded','true');document.body.style.overflow='hidden';
  this.showCard('');this.setPane('notes');this.root.querySelector('#exit-fullscreen').focus();this.onResize();
  if(this.root.requestFullscreen){try{Promise.resolve(this.root.requestFullscreen()).then(()=>{this.native=document.fullscreenElement===this.root;if(!this.active&&this.native)document.exitFullscreen?.();this.onResize()}).catch(()=>{/* The full-viewport workspace remains usable. */})}catch{}}
  this.onAnnounce('Full-screen study. The body stays visible while notes scroll separately. Escape exits.');
 }
 setPane(pane) {
  if(!['notes','library','controls','channels'].includes(pane))return;this.pane=pane;
  this.dock.dataset.pane=pane;
  this.root.querySelectorAll('[data-focus-pane]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.focusPane===pane)));
  if(this.active){for(const {node}of this.moved)node.hidden=node.id==='study'?!['notes','library'].includes(pane):node.matches('.inspector')?pane!=='controls':pane!=='channels';this.dock.querySelector('.focus-content').scrollTop=0;this.onResize()}
 }
 showCard(html) {
  if(!this.active)return;const card=this.dock.querySelector('#focus-context');card.innerHTML=html;card.hidden=!html;this.dock.classList.toggle('has-context',!!html);this.setPane('notes');
 }
 showPoint() {if(this.active){this.showCard('');this.setPane('notes')}}
 exit() {
  if(!this.active)return;this.active=false;
  if(document.fullscreenElement===this.root)document.exitFullscreen?.().catch(()=>{});this.native=false;
  for(const {node,home}of this.moved){node.hidden=false;home.replaceWith(node)}this.moved=[];
  for(const [node,value]of this.inert)node.inert=value;
  this.root.classList.remove('is-fullscreen');this.root.removeAttribute('role');this.root.removeAttribute('aria-modal');this.dock.hidden=true;this.button.setAttribute('aria-expanded','false');
  document.body.style.overflow=this.overflow;this.onResize();this.returnFocus?.focus({preventScroll:true});this.onAnnounce('Returned to page view.');
 }
}
