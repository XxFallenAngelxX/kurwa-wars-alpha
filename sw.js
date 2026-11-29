// Loot probability balancing; existing update handling unchanged.
// Mutable code is network-first. Immutable graphics keep their cache across releases.
importScripts('./generated/sw-version.js');
const root=new URL(self.registration.scope);
const CACHE='kwars-web-modular-v0619-art-'+root.href;
const ASSETS='kwars-immutable-packs-'+root.href;
const AUDIO='kwars-offline-audio-v3-'+root.href;
const audioFiles=[
 "assets/audio/music/Kurwa Wars - Rise of the Underground.mp3",
 "assets/audio/music/Kurwa Wars - Unnamed song.mp3",
 "assets/audio/production/magic/dark-magic-curse.ogg",
 "assets/audio/production/magic/healing-spell.ogg",
 "assets/audio/production/magic/holy-light-spell.ogg",
 "assets/audio/production/magic/ice-spell-freeze.ogg",
 "assets/audio/production/magic/magic-portal-hum.ogg",
 "assets/audio/production/magic/magic-portal-open.ogg",
 "assets/audio/production/magic/magic-shield.ogg",
 "assets/audio/production/magic/magic-shimmer-swell.ogg",
 "assets/audio/production/magic/magic-spell-cast.ogg",
 "assets/audio/production/magic/magic-vanish-disappear.ogg",
 "assets/audio/production/magic/magic-vortex-swirl.ogg",
 "assets/audio/production/magic/summoning-spell.ogg",
 "assets/audio/production/magic/teleport-in-arrival.ogg",
 "assets/audio/production/magic/teleport-out.ogg",
 "assets/audio/production/sci/engineCircular_000.ogg",
 "assets/audio/production/sci/engineCircular_002.ogg",
 "assets/audio/production/sci/engineCircular_004.ogg",
 "assets/audio/production/sci/explosionCrunch_000.ogg",
 "assets/audio/production/sci/explosionCrunch_002.ogg",
 "assets/audio/production/sci/laserLarge_000.ogg",
 "assets/audio/production/sci/laserLarge_002.ogg",
 "assets/audio/production/sci/laserSmall_000.ogg",
 "assets/audio/production/sci/laserSmall_002.ogg",
 "assets/audio/production/sci/laserSmall_004.ogg",
 "assets/audio/production/sci/lowFrequency_explosion_000.ogg",
 "assets/audio/production/sci/lowFrequency_explosion_001.ogg",
 "assets/audio/production/sci/slime_000.ogg",
 "assets/audio/production/sci/slime_001.ogg",
 "assets/audio/production/sci/spaceEngineLow_000.ogg",
 "assets/audio/production/sci/spaceEngineLow_003.ogg",
 "assets/audio/sfx/click1.ogg",
 "assets/audio/sfx/drop_001.ogg",
 "assets/audio/sfx/drop_002.ogg",
 "assets/audio/sfx/drop_003.ogg",
 "assets/audio/sfx/footstep_concrete_001.ogg",
 "assets/audio/sfx/footstep_concrete_003.ogg",
 "assets/audio/sfx/footstep_grass_002.ogg",
 "assets/audio/sfx/glitch_001.ogg",
 "assets/audio/sfx/glitch_003.ogg",
 "assets/audio/sfx/impactBell_heavy_000.ogg",
 "assets/audio/sfx/impactBell_heavy_002.ogg",
 "assets/audio/sfx/impactGeneric_light_001.ogg",
 "assets/audio/sfx/impactGeneric_light_003.ogg",
 "assets/audio/sfx/impactGlass_medium_001.ogg",
 "assets/audio/sfx/impactGlass_medium_003.ogg",
 "assets/audio/sfx/impactMetal_heavy_000.ogg",
 "assets/audio/sfx/impactMetal_heavy_001.ogg",
 "assets/audio/sfx/impactMetal_heavy_002.ogg",
 "assets/audio/sfx/impactMetal_heavy_003.ogg",
 "assets/audio/sfx/impactMetal_medium_001.ogg",
 "assets/audio/sfx/impactMetal_medium_002.ogg",
 "assets/audio/sfx/impactMetal_medium_003.ogg",
 "assets/audio/sfx/impactMining_001.ogg",
 "assets/audio/sfx/impactMining_003.ogg",
 "assets/audio/sfx/impactPlate_heavy_002.ogg",
 "assets/audio/sfx/impactPunch_heavy_000.ogg",
 "assets/audio/sfx/impactPunch_heavy_001.ogg",
 "assets/audio/sfx/impactPunch_heavy_002.ogg",
 "assets/audio/sfx/impactPunch_heavy_003.ogg",
 "assets/audio/sfx/impactPunch_heavy_004.ogg",
 "assets/audio/sfx/impactPunch_medium_000.ogg",
 "assets/audio/sfx/impactPunch_medium_001.ogg",
 "assets/audio/sfx/impactPunch_medium_003.ogg",
 "assets/audio/sfx/impactSoft_heavy_001.ogg",
 "assets/audio/sfx/impactSoft_heavy_002.ogg",
 "assets/audio/sfx/impactSoft_heavy_003.ogg",
 "assets/audio/sfx/impactSoft_heavy_004.ogg",
 "assets/audio/sfx/impactSoft_medium_000.ogg",
 "assets/audio/sfx/impactSoft_medium_001.ogg",
 "assets/audio/sfx/impactSoft_medium_002.ogg",
 "assets/audio/sfx/impactSoft_medium_003.ogg",
 "assets/audio/sfx/impactSoft_medium_004.ogg",
 "assets/audio/sfx/impactTin_medium_001.ogg",
 "assets/audio/sfx/impactTin_medium_003.ogg",
 "assets/audio/sfx/impactWood_heavy_001.ogg",
 "assets/audio/sfx/impactWood_heavy_002.ogg",
 "assets/audio/sfx/impactWood_heavy_003.ogg",
 "assets/audio/sfx/impactWood_light_000.ogg",
 "assets/audio/sfx/impactWood_light_001.ogg",
 "assets/audio/sfx/impactWood_light_002.ogg",
 "assets/audio/sfx/impactWood_light_003.ogg",
 "assets/audio/sfx/impactWood_light_004.ogg",
 "assets/audio/sfx/impactWood_medium_001.ogg",
 "assets/audio/sfx/impactWood_medium_002.ogg",
 "assets/audio/sfx/impactWood_medium_003.ogg"
];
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
