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
self.addEventListener('install',e=>e.waitUntil((async()=>{
 if(!files.has('index.html')||!files.has('generated/engine-template.js'))throw Error('Offline release manifest missing');
 const shell=await caches.open(CACHE),art=await caches.open(ASSETS),audio=await caches.open(AUDIO);
 const jobs=[...Array.from(files,([path,version])=>()=>precache(artwork(path)?art:shell,keyFor(path,version),urlFor(path,version))),
  ...audioFiles.map(path=>()=>precache(audio,urlFor(path),urlFor(path)))];
 // Limit parallel downloads on mobile. A failed download must not activate a partial release.
 for(let i=0;i<jobs.length;i+=8){
  const results=await Promise.allSettled(jobs.slice(i,i+8).map(job=>job()));
  const failure=results.find(r=>r.status==='rejected');if(failure)throw failure.reason;
 }
 await self.skipWaiting();
})()));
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
