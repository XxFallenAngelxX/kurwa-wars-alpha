// One bounded worker per pilot request; termination releases its WASM heap.
export async function fetchPilotManifest(){
 const response=await fetch(new URL('../../../assets/gpu-runtime/manifest.json',import.meta.url));
 if(!response.ok)throw Error('GPU pilot is not installed');
 const m=await response.json();
 if(m.schema!==1||m.file!=='items-uastc.ktx2'||m.width!==1024||m.height!==1024||!m.sprites||!Number.isInteger(m.bytes)||m.bytes<104||m.bytes>16*1024*1024||!/^[a-f0-9]{64}$/.test(m.sha256))throw Error('Invalid GPU manifest');
 return m;
}
export async function fetchUniversal(m){
 const response=await fetch(new URL('../../../assets/gpu-runtime/items-uastc.ktx2',import.meta.url));
 if(!response.ok)throw Error('GPU texture missing');
 const buffer=await response.arrayBuffer(),digest=[...new Uint8Array(await crypto.subtle.digest('SHA-256',buffer))].map(x=>x.toString(16).padStart(2,'0')).join('');
 if(buffer.byteLength!==m.bytes||digest!==m.sha256)throw Error('GPU texture integrity mismatch');
 return buffer;
}
export function transcodeUniversal(buffer,format){
 return new Promise((resolve,reject)=>{
  const worker=new Worker(new URL('./texture-worker.js',import.meta.url),{type:'module'});
  let done=false;
  const timer=setTimeout(()=>finish(Error('WASM transcode timeout')),20000);
  function finish(error,value){if(done)return;done=true;clearTimeout(timer);worker.terminate();error?reject(error):resolve(value)}
  worker.onmessage=e=>{if(e.data?.id!==1)return;const {error,result}=e.data;error?finish(Error(error)):finish(null,result)};
  worker.onerror=e=>{e.preventDefault();finish(Error(e.message||'WASM worker failed'))};
  worker.postMessage({id:1,buffer,format},[buffer]);
 });
}
