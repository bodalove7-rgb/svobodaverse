// Observe actual rendering failures without treating them as anatomy errors.
export class RenderRecovery {
 constructor(viewer){
  this.viewer=viewer;this.state='ready';this.losses=0;this.failures=0;
  this.panel=document.createElement('div');this.panel.className='viewer-render-alert';this.panel.hidden=true;this.panel.setAttribute('role','status');
  this.message=document.createElement('p');this.button=document.createElement('button');this.button.textContent='Redraw this view';this.button.onclick=()=>viewer.redraw();this.panel.append(this.message,this.button);viewer.container.append(this.panel);
  this.onLost=event=>{event.preventDefault();this.losses++;this.interrupt('lost','The browser interrupted 3D rendering. Playback is paused. Waiting for the graphics connection to return.');};
  this.onRestored=()=>{if(viewer.disposed)return;this.state='restoring';this.message.textContent='Graphics connection restored. Redrawing your current view…';this.button.disabled=false;this.frame=requestAnimationFrame(()=>{this.frame=null;if(!viewer.disposed)viewer.redraw();});this.publish();};
  viewer.renderer.domElement.addEventListener('webglcontextlost',this.onLost);viewer.renderer.domElement.addEventListener('webglcontextrestored',this.onRestored);this.publish();
 }
 interrupt(state,message){const changed=this.state!==state;this.state=state;this.reason=message;this.panel.hidden=false;this.message.textContent=message;this.button.disabled=state==='lost';this.viewer.container.classList.add('render-interrupted');this.viewer.hideHover?.();this.publish();if(changed)document.dispatchEvent(new CustomEvent('atlas-render-interrupted',{detail:{kind:this.viewer.kind,reason:state}}));}
 failed(error){this.failures++;this.interrupt('error','3D rendering could not finish. Playback is paused. You can redraw this view; your study notes stay in place.');this.error=String(error?.message||error).slice(0,240);this.publish();}
 complete(ms){this.state='ready';this.reason='';this.error='';this.lastDrawMS=Math.round(ms*10)/10;this.lastDrawAt=performance.now();this.panel.hidden=true;this.viewer.container.classList.remove('render-interrupted');this.publish();}
 publish(){const canvas=this.viewer.renderer.domElement;for(const [key,value]of Object.entries({renderState:this.state,contextLosses:String(this.losses),renderFailures:String(this.failures)}))if(canvas.dataset[key]!==value)canvas.dataset[key]=value;}
 snapshot(){return {state:this.state,contextLosses:this.losses,renderFailures:this.failures,lastDrawSubmissionMS:this.lastDrawMS??null,lastDrawAgeMS:this.lastDrawAt===undefined?null:Math.round(performance.now()-this.lastDrawAt),lastError:this.error||null};}
 dispose(){if(this.frame)cancelAnimationFrame(this.frame);this.viewer.renderer.domElement.removeEventListener('webglcontextlost',this.onLost);this.viewer.renderer.domElement.removeEventListener('webglcontextrestored',this.onRestored);this.panel.remove();this.viewer.container.classList.remove('render-interrupted');}
}
