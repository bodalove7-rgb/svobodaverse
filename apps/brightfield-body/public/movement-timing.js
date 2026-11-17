export const speedPresets=[.025,.05,.1,.25,.5,1,2];
export const cleanSpeed=value=>{const n=Number(value);return Number.isFinite(n)?Math.max(.025,Math.min(2,n)):.25;};
export const speedLabel=value=>{const n=cleanSpeed(value),seconds=12/n;return n.toFixed(3).replace(/0+$/,'').replace(/\.$/,'')+'× · '+(seconds>=60?(seconds/60).toFixed(1)+' min':seconds.toFixed(0)+' s')+' target cycle';};
export const speedOptions=()=>speedPresets.map(n=>`<option value="${n}">${speedLabel(n)}</option>`).join('')+'<option value="custom">Fine setting · use slider</option>';
// Keep consecutive displayed poses close even when a laptop misses its target
// frame rate. Slow devices extend the cycle instead of jumping ahead.
export const nextPhase=(phase,speed,seconds)=>(phase+Math.min(.004,Math.max(0,seconds)*cleanSpeed(speed)/12))%1;
