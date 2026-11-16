/* Observations reported by the paired worker, never renderer instructions. */
const keys=['width','height','steps','cfg','sampler','scheduler','seed','negativePromptProvided'];
const numeric={width:[128,8192,true],height:[128,8192,true],steps:[1,100,true],cfg:[0,30,false],seed:[-1,2147483647,true]};
export function workerSettingsReceipt(input,receivedAt){
 if(!input||typeof input!=='object'||Array.isArray(input))return null;
 const fields={},invalid=[];
 for(const [key,[min,max,integer]]of Object.entries(numeric))if(Object.hasOwn(input,key)){
  const value=input[key];if(typeof value==='number'&&Number.isFinite(value)&&value>=min&&value<=max&&(!integer||Number.isInteger(value))&&(!['width','height'].includes(key)||value%64===0))fields[key]=value;else invalid.push(key);
 }
 for(const key of ['sampler','scheduler'])if(Object.hasOwn(input,key)){
  if(typeof input[key]==='string'&&/^[a-z0-9_+.-]{1,40}$/i.test(input[key]))fields[key]=input[key];else invalid.push(key);
 }
 if(Object.hasOwn(input,'negative_prompt')){if(typeof input.negative_prompt==='string'&&input.negative_prompt.length<=4000)fields.negativePromptProvided=Boolean(input.negative_prompt.trim());else invalid.push('negativePromptProvided');}
 else if(Object.hasOwn(input,'negativePromptProvided')){if(typeof input.negativePromptProvided==='boolean')fields.negativePromptProvided=input.negativePromptProvided;else invalid.push('negativePromptProvided');}
 return {schema:'svobodaverse-worker-settings-receipt/1',classification:'paired-worker-reported-request-settings',fields,unreported:keys.filter(key=>!Object.hasOwn(fields,key)),invalid,receivedAt,rendererVerified:false,boundary:'The paired worker reported these request settings. This is not a native applied-settings receipt, checkpoint inventory, Qwen result or proof that a Guide recommendation was applied.'};
}
export function pngDimensionObservation(bytes,receivedAt){
 if(!(bytes instanceof Uint8Array)||bytes.byteLength<24||![137,80,78,71,13,10,26,10].every((v,i)=>bytes[i]===v)||String.fromCharCode(...bytes.slice(12,16))!=='IHDR')return null;
 const view=new DataView(bytes.buffer,bytes.byteOffset,bytes.byteLength),width=view.getUint32(16),height=view.getUint32(20);
 if(!width||!height||width>16384||height>16384)return null;
 return {schema:'svobodaverse-image-output-observation/1',classification:'delivered-png-header-observation',width,height,receivedAt,boundary:'Dimensions read from the delivered PNG IHDR header, not sampling, seed, guidance, negative-prompt or optical-accuracy verification.'};
}
