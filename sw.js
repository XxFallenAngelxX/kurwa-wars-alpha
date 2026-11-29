// Loot probability balancing; existing update handling unchanged.
// Mutable code is network-first. Immutable graphics keep their cache across releases.
importScripts('./generated/sw-version.js');
const root=new URL(self.registration.scope);
const CACHE='kwars-web-modular-v0619-art-'+root.href;
const ASSETS='kwars-immutable-packs-'+root.href;
importScripts('./src/host/audio-bank.js');
const AUDIO='kwars-offline-audio-v4-'+self.KW_AUDIO_RELEASE+'-'+root.href;
const audioFiles=KW_AUDIO_BANK.files;
self.addEventListener('install',e=>e.waitUntil((async()=>{
 const cache=await caches.open(AUDIO);
 await Promise.allSettled(audioFiles.map(async path=>{
  const url=new URL(path,root).href;
  if(await cache.match(url))return;
  const response=await fetch(url);
  if(!response.ok)throw Error('Audio HTTP '+response.status);
  await cache.put(url,response);
 }));
 await self.skipWaiting();
})()));
self.addEventListener('activate',e=>e.waitUntil((async()=>{for(const name of await caches.keys())if(name.startsWith('kwars-offline-audio-')&&name.endsWith(root.href)&&name!==AUDIO)await caches.delete(name);await self.clients.claim()})()));
self.addEventListener('fetch',e=>{
 const req=e.request,u=new URL(req.url);
 if(req.method!=='GET'||u.origin!==root.origin||!u.href.startsWith(root.href)||!u.pathname.slice(root.pathname.length).startsWith('assets/audio/'))return;
 e.respondWith((async()=>{
  const cache=await caches.open(AUDIO),key=new URL(u.href);key.hash='';
  let response=await cache.match(key.href);
  if(!response){
   try{response=await fetch(key.href);if(response.ok&&response.status===200)await cache.put(key.href,response.clone())}catch{return Response.error()}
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
 if(req.method!=='GET'||u.origin!==root.origin||!u.href.startsWith(root.href))return;
 const path=u.pathname.slice(root.pathname.length);
 if(path.startsWith('assets/audio/')||req.headers.has('range'))return;
 const navigation=req.mode==='navigate'||path===''||path==='index.html'||path==='gm.html';
 const immutable=(/^assets\/portraits\/[A-Za-z0-9_.-]+\.webp$/i.test(path)||/^assets\/packs\/assets-[1-5]\.js$/.test(path)||(/^assets\/ui\/guide-effects\.webp$/.test(path)||/^assets\/activities\/[a-z]+\.webp$/.test(path)||/^assets\/vip\/(?:signature\/)?[a-z-]+\.webp$/.test(path)||/^assets\/raw\/images\/[A-Za-z0-9_.-]+\.(?:webp|png|jpe?g|gif|svg)$/i.test(path)))&&!!u.searchParams.get('v');
 const force=req.cache==='reload'||req.cache==='no-store';
 const key=navigation?new URL(path==='gm.html'?'gm.html':'index.html',root).href:req.url;
 e.respondWith((async()=>{
  const cache=await caches.open(immutable?ASSETS:CACHE);
  let cached=await cache.match(key);
  if(immutable&&!force){
   if(!cached){
    const names=await caches.keys();
    for(const name of names.filter(n=>n.startsWith('kwars-web-modular-')&&n.endsWith(root.href))){
     const old=await caches.open(name);cached=await old.match(key);
     if(cached){try{await cache.put(key,cached.clone())}catch{}break}
    }
   }
   if(cached)return cached;
  }
  try{
   const response=await fetch(req,{cache:force?'reload':immutable?'default':'no-cache'});
   if(response.ok){try{const write=cache.put(key,response.clone()).catch(()=>{});e.waitUntil(write)}catch{}return response}
   return !force&&cached?cached:response;
  }catch{return !force&&cached?cached:Response.error()}
 })());
});
