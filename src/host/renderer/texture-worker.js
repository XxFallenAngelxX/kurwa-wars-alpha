import createBasis from '../../../assets/gpu-runtime/basis.js';
const formats={bc7:[0,145],astc:[1,157],etc2:[2,151],rgba:[3,37]};
let modulePromise;
function module(){
 return modulePromise??=(async()=>{
  const response=await fetch(new URL('../../../assets/gpu-runtime/basis.wasm',import.meta.url));
  if(!response.ok)throw Error('Offline WASM missing');
  return createBasis({wasmBinary:await response.arrayBuffer()});
 })();
}
async function transcode(buffer,format){
 if(!(buffer instanceof ArrayBuffer)||buffer.byteLength<104||buffer.byteLength>16*1024*1024||!Object.hasOwn(formats,format))throw Error('Invalid transcode request');
 const v=new DataView(buffer),magic=[171,75,84,88,32,50,48,187,13,10,26,10];
 if(magic.some((b,i)=>v.getUint8(i)!==b)||v.getUint32(12,true)!==0||v.getUint32(16,true)!==1||v.getUint32(28,true)!==0||v.getUint32(32,true)!==0||v.getUint32(36,true)!==1||v.getUint32(40,true)!==1||![0,2].includes(v.getUint32(44,true)))throw Error('Unsupported UASTC KTX2');
 const width=v.getUint32(20,true),height=v.getUint32(24,true);
 if(!width||!height||width>2048||height>2048)throw Error('Texture dimensions exceed pilot limits');
 const [target,vk]=formats[format],bytes=format==='rgba'?width*height*4:Math.ceil(width/4)*Math.ceil(height/4)*16;
 const m=await module();let input=0,output=0;
 try{
  input=m._malloc(buffer.byteLength);output=m._malloc(bytes);if(!input||!output)throw Error('WASM allocation failed');
  m.HEAPU8.set(new Uint8Array(buffer),input);
  if(m._kw_transcode(input,buffer.byteLength,output,bytes,width,height,target)!==bytes)throw Error('Basis transcode failed');
  const data=m.HEAPU8.slice(output,output+bytes);
  return {format:vk,width,height,data,byteLength:bytes};
 }finally{if(input)m._free(input);if(output)m._free(output)}
}
let busy=false;
self.onmessage=async e=>{
 const {id,buffer,format}=e.data||{};
 if(busy){self.postMessage({id,error:'Transcoder busy'});return}
 busy=true;
 try{const result=await transcode(buffer,format);self.postMessage({id,result},[result.data.buffer])}
 catch(error){self.postMessage({id,error:String(error.message||error)})}
 finally{busy=false}
};
