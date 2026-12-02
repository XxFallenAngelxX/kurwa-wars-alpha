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
     p.width%4||p.height%4||!positiveInt(p.sprites,16)||!positiveInt(p.bytes,16*1024*1024)||p.bytes<104||
     !/^[a-f0-9]{64}$/.test(p.sha256)||!/^[a-f0-9]{40}$/.test(p.blobHash))throw Error('Invalid GPU atlas page');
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
 const url=new URL(m.file,atlasRoot);
 url.searchParams.set('v',m.blobHash);
 async function read(cache){
  const controller=new AbortController(),timeout=setTimeout(()=>controller.abort(),30000);
  try{
   const response=await fetch(url,{cache,signal:controller.signal});
   if(!response.ok)throw Error('GPU texture missing');
   return await response.arrayBuffer();
  }finally{clearTimeout(timeout)}
 }
 async function valid(buffer){
  if(buffer.byteLength!==m.bytes)return false;
  const digest=new Uint8Array(await crypto.subtle.digest('SHA-256',buffer));
  return Array.from(digest,x=>x.toString(16).padStart(2,'0')).join('')===m.sha256;
 }
 const initial=await read('default');
 if(await valid(initial))return initial;
 if(navigator.onLine!==false){
  const repaired=await read('reload');
  if(await valid(repaired))return repaired;
 }
 throw Error('GPU texture integrity mismatch');
}
export function createTextureTranscoder(){
 let worker,pending,id=0,idle;
 function close(){
  clearTimeout(idle);
  worker?.terminate();worker=undefined;
 }
 function finish(error,result){
  if(!pending)return;
  const {resolve,reject,timer}=pending;
  pending=undefined;clearTimeout(timer);
  if(error){close();reject(error)}
  else{idle=setTimeout(close,3000);resolve(result)}
 }
 function transcode(buffer,format){
  if(pending)return Promise.reject(Error('WASM transcoder already has a request'));
  clearTimeout(idle);
  return new Promise((resolve,reject)=>{
   if(!worker){
    worker=new Worker(new URL('./texture-worker.js',import.meta.url),{type:'module'});
    worker.onmessage=e=>{
     if(!pending||e.data?.id!==pending.id)return;
     finish(e.data.error?Error(e.data.error):null,e.data.result);
    };
    worker.onerror=e=>{e.preventDefault();finish(Error(e.message||'WASM worker failed'))};
    worker.onmessageerror=()=>finish(Error('WASM worker response unreadable'));
   }
   const message={id:++id,buffer,format};
   pending={id,resolve,reject,timer:setTimeout(()=>finish(Error('WASM transcode timeout')),20000)};
   try{worker.postMessage(message,[buffer])}catch(e){finish(e)}
  });
 }
 return {transcode,dispose(){finish(Error('WASM transcoder disposed'));close()}};
}
export async function transcodeUniversal(buffer,format){
 const transcoder=createTextureTranscoder();
 try{return await transcoder.transcode(buffer,format)}finally{transcoder.dispose()}
}
