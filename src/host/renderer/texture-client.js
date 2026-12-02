const atlasRoot=new URL('../../../assets/gpu-runtime/',import.meta.url);
export async function fetchAtlasManifest(){
 const response=await fetch(new URL('manifest.json',atlasRoot));
 if(!response.ok)throw Error('GPU atlas is not installed');
 const m=await response.json();
 const positiveInt=(n,max)=>Number.isInteger(n)&&n>0&&n<=max;
 if(m.schema!==2||!Array.isArray(m.pages)||!m.pages.length||m.pages.length>128||!m.sprites||typeof m.sprites!=='object')throw Error('Invalid GPU atlas manifest');
 const pages=new Map();
 for(const p of m.pages){
  if(!/^items-\d+-\d{3}\.ktx2$/.test(p.file)||pages.has(p.file)||!positiveInt(p.width,2048)||!positiveInt(p.height,2048)||
     p.width%4||p.height%4||!positiveInt(p.sprites,16)||!positiveInt(p.bytes,16*1024*1024)||p.bytes<104||!/^[a-f0-9]{64}$/.test(p.sha256))throw Error('Invalid GPU atlas page');
  pages.set(p.file,p);
 }
 const sources=new Set(),counts=new Map();
 for(const r of Object.values(m.sprites)){
  const p=pages.get(r.page);
  if(!p||!/^assets\/raw\/images\/items\/[a-z0-9-]+\.webp$/.test(r.source)||sources.has(r.source)||
     !positiveInt(r.width,p.width)||!positiveInt(r.height,p.height)||!Number.isInteger(r.x)||!Number.isInteger(r.y)||
     r.x<0||r.y<0||r.x+r.width>p.width||r.y+r.height>p.height)throw Error('Invalid GPU atlas sprite');
  sources.add(r.source);counts.set(r.page,(counts.get(r.page)??0)+1);
 }
 for(const p of pages.values())if(counts.get(p.file)!==p.sprites)throw Error('Incomplete GPU atlas page');
 return m;
}
export async function fetchUniversal(m){
 const response=await fetch(new URL(m.file,atlasRoot),{signal:AbortSignal.timeout(30000)});
 if(!response.ok)throw Error('GPU texture missing');
 const buffer=await response.arrayBuffer(),digest=[...new Uint8Array(await crypto.subtle.digest('SHA-256',buffer))].map(x=>x.toString(16).padStart(2,'0')).join('');
 if(buffer.byteLength!==m.bytes||digest!==m.sha256)throw Error('GPU texture integrity mismatch');
 return buffer;
}
// Termination releases the WASM heap after each bounded request.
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
