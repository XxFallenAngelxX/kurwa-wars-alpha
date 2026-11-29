// A release is usable offline only after every runtime file has been cached.
importScripts('./generated/sw-version.js');
importScripts('./src/host/audio-bank.js');
const root=new URL(self.registration.scope);
const CACHE='kwars-offline-shell-v2-'+self.KW_RELEASE+'-'+root.href;
const ASSETS='kwars-offline-art-v2-'+root.href;
const AUDIO='kwars-offline-audio-v4-'+self.KW_AUDIO_RELEASE+'-'+root.href;
const audioFiles=KW_AUDIO_BANK.files;
const files=new Map(self.KW_OFFLINE_FILES||[]);
const artwork=path=>path.startsWith('assets/')&&path!=='assets/registry.js';
const urlFor=(path,version)=>{const u=new URL(path,root);if(version)u.searchParams.set('v',version);return u.href};
const keyFor=(path,version)=>urlFor(path,artwork(path)?version:null);
async function precache(cache,key,url){
 if(await cache.match(key))return;
 const response=await fetch(url,{cache:'reload'});
 if(!response.ok||response.status!==200)throw Error('Offline HTTP '+response.status+' '+url);
 await cache.put(key,response);
}
// One inventory for installation, startup verification and repair.
let releaseCheck;
async function ensureRelease(progress){
 if(!files.has('index.html')||!files.has('generated/engine-template.js'))throw Error('Offline release manifest missing');
 const shell=await caches.open(CACHE),art=await caches.open(ASSETS),audio=await caches.open(AUDIO);
 const groups=[[shell,Array.from(files).filter(([p])=>!artwork(p)).map(([p,v])=>[keyFor(p,v),urlFor(p,v)])],
  [art,Array.from(files).filter(([p])=>artwork(p)).map(([p,v])=>[keyFor(p,v),urlFor(p,v)])],
  [audio,audioFiles.map(p=>[urlFor(p),urlFor(p)])]];
 const total=files.size+audioFiles.length,jobs=[];
 let done=0;
 for(const [cache,entries] of groups){
  const existing=new Set((await cache.keys()).map(r=>r.url));
  for(const [key,url] of entries){if(existing.has(key))done++;else jobs.push(()=>precache(cache,key,url))}
 }
 progress(done,total);
 for(let i=0;i<jobs.length;i+=8){
  const results=await Promise.allSettled(jobs.slice(i,i+8).map(job=>job()));
  const failure=results.find(r=>r.status==='rejected');if(failure)throw failure.reason;
  done+=results.length;progress(done,total);
 }
 return {done,total,release:self.KW_RELEASE};
}
function installProgress(done,total){
 if(self.clients.matchAll)self.clients.matchAll({type:'window',includeUncontrolled:true}).then(clients=>{for(const client of clients)client.postMessage({type:'KW_CACHE_PROGRESS',done,total})}).catch(()=>{});
}
self.addEventListener('install',e=>e.waitUntil((async()=>{
 await ensureRelease(installProgress);
 await self.skipWaiting();
})()));
self.addEventListener('message',e=>{
 if(e.data?.type!=='KW_CACHE_READY'||!e.ports?.[0])return;
 const port=e.ports[0];
 e.waitUntil((async()=>{
  try{
   if(!releaseCheck)releaseCheck=ensureRelease(installProgress).finally(()=>{releaseCheck=null});
   const result=await releaseCheck;
   port.postMessage({type:'ready',...result});
  }catch(error){port.postMessage({type:'error',message:String(error.message||error)})}
 })());
});
self.addEventListener('activate',e=>e.waitUntil((async()=>{
 // The old release remains intact until installation has succeeded.
 for(const name of await caches.keys()){
  if(name.endsWith(root.href)&&name!==CACHE&&name!==AUDIO&&name!==ASSETS&&
   /^(kwars-offline-shell-|kwars-offline-audio-|kwars-offline-art-|kwars-web-modular-|kwars-immutable-packs-)/.test(name)){
   try{await caches.delete(name)}catch{}
  }
 }
 const art=await caches.open(ASSETS);
 const current=new Set(Array.from(files,([path,version])=>artwork(path)?keyFor(path,version):null).filter(Boolean));
 // Remove obsolete artwork versions only after the new release is complete.
 try{for(const key of await art.keys())if(!current.has(key.url))await art.delete(key)}catch{}
 await self.clients.claim();
})()));
self.addEventListener('fetch',e=>{
 const req=e.request,u=new URL(req.url);
 if(req.method!=='GET'||u.origin!==root.origin||!u.href.startsWith(root.href)||!u.pathname.slice(root.pathname.length).startsWith('assets/audio/'))return;
 e.respondWith((async()=>{
  const cache=await caches.open(AUDIO),key=new URL(u.pathname,u.origin);
  let response=await cache.match(key.href);
  if(!response){
   try{response=await fetch(key.href);if(response.ok&&response.status===200)try{await cache.put(key.href,response.clone())}catch{}}catch{return Response.error()}
  }
  const range=req.headers.get('range');if(!range||!response.ok)return response;
  const match=/^bytes=(\d*)-(\d*)$/i.exec(range);if(!match||(!match[1]&&!match[2]))return new Response(null,{status:416});
  const bytes=await response.arrayBuffer(),size=bytes.byteLength;
  let start=match[1]?Number(match[1]):Math.max(0,size-Number(match[2]));
  let end=match[1]&&match[2]?Number(match[2]):size-1;
  if(!Number.isSafeInteger(start)||!Number.isSafeInteger(end)||start>=size||end<start)return new Response(null,{status:416,headers:{'Content-Range':`bytes */${size}`}});
  end=Math.min(end,size-1);
  const headers=new Headers(response.headers);headers.set('Content-Range',`bytes ${start}-${end}/${size}`);headers.set('Content-Length',String(end-start+1));headers.set('Accept-Ranges','bytes');
  return new Response(bytes.slice(start,end+1),{status:206,statusText:'Partial Content',headers});
 })());
});

self.addEventListener('fetch',e=>{
 const req=e.request,u=new URL(req.url);
 if(req.method!=='GET'||u.origin!==root.origin||!u.pathname.startsWith(root.pathname))return;
 let path=u.pathname.slice(root.pathname.length);
 if(path.startsWith('assets/audio/')||req.headers.has('range'))return;
 if(path==='')path='index.html';
 // Never serve index.html for an unrelated URL or optional API request.
 if(!files.has(path))return;
 const version=files.get(path),key=keyFor(path,version);
 e.respondWith((async()=>{
  const cache=await caches.open(artwork(path)?ASSETS:CACHE);
  const cached=await cache.match(key);
  // Serve one consistent release, including on reload. Updates are handled by the worker.
  if(cached)return cached;
  try{
   const response=await fetch(urlFor(path,version),{cache:'reload'});
   if(response.ok&&response.status===200)try{await cache.put(key,response.clone())}catch{}
   return response;
  }catch{return Response.error()}
 })());
});
