// A release is usable offline only after every runtime file has been cached.
importScripts('./generated/sw-version.js');
importScripts('./src/host/audio-bank.js');
const root=new URL(self.registration.scope);
const CACHE='kwars-offline-shell-v2-'+self.KW_RELEASE+'-'+root.href;
const ASSETS='kwars-offline-art-v2-'+root.href;
const AUDIO='kwars-offline-audio-v4-'+self.KW_AUDIO_RELEASE+'-'+root.href;
const OPTIONAL='kwars-offline-optional-v1-'+root.href;
const ATLAS_RELEASES='kwars-offline-atlas-receipt-v1-'+root.href;
const audioFiles=KW_AUDIO_BANK.files;
const files=new Map(self.KW_OFFLINE_FILES||[]);
const core=new Set((self.KW_CORE_FILES||[]).map(([path])=>path));
const optional=new Map(self.KW_OPTIONAL_FILES||[]);
const texture=path=>/^assets\/gpu-runtime\/items-\d+-\d{3}\.ktx2$/.test(path);
const artwork=path=>path.startsWith('assets/')&&path!=='assets/registry.js';
const urlFor=(path,version)=>{const u=new URL(path,root);if(version)u.searchParams.set('v',version);return u.href};
const keyFor=(path,version)=>urlFor(path,artwork(path)?version:null);
// Verify content, not merely the existence of a cached path. Git blob IDs are
// version identifiers; a stale CDN response must never enter a newer release.
async function matchesBlob(response,version){
 if(!response||!response.ok||response.status!==200)return false;
 const bytes=new Uint8Array(await response.arrayBuffer());
 const header=new TextEncoder().encode('blob '+bytes.length+'\0');
 const data=new Uint8Array(header.length+bytes.length);data.set(header);data.set(bytes,header.length);
 const hash=new Uint8Array(await crypto.subtle.digest('SHA-1',data));
 return Array.from(hash,b=>b.toString(16).padStart(2,'0')).join('')===version;
}
// Bound network inactivity, not total download time: slow transfers may finish.
async function fetchComplete(url,cacheMode,activity){
 const controller=new AbortController();let timer;
 const arm=()=>{clearTimeout(timer);timer=setTimeout(()=>controller.abort(),30000)};
 arm();
 try{
  const response=await fetch(url,{cache:cacheMode,signal:controller.signal});
  if(!response.ok||response.status!==200)throw Error('HTTP '+response.status);
  const copy=response.clone(),reader=response.body?.getReader();
  if(reader){for(;;){const part=await reader.read();if(part.done)break;arm();activity()}}
  else await response.arrayBuffer();
  return copy;
 }catch(error){if(controller.signal.aborted)throw Error('30 Sekunden ohne Datenempfang');throw error}
 finally{clearTimeout(timer)}
}
async function precache(cache,key,url,version,previous=[],activity=()=>{}){
 const existing=await cache.match(key);
 if(existing&&(!version||await matchesBlob(existing,version)))return;
 // A new release has a new shell cache. Reuse unchanged verified files from
 // the preceding shell instead of downloading them again.
 for(const prior of previous){
  const candidate=await prior.match(key);
  if(version&&candidate&&await matchesBlob(candidate.clone(),version)){
   await cache.put(key,candidate);return;
  }
 }
 // The URL contains a content version (or audio release), so reuse HTTP cache
 // entries when available. Never accept a stale response for a Git blob.
 let response,lastError;
 for(let attempt=0;attempt<3;attempt++){
  try{
   const candidate=await fetchComplete(url,attempt?'reload':'force-cache',activity);
   if(version&&!await matchesBlob(candidate.clone(),version))throw Error('Dateiversion stimmt nicht');
   response=candidate;break;
  }catch(error){lastError=error;if(self.navigator?.onLine===false)break;}
 }
 if(!response)throw Error(decodeURIComponent(new URL(url).pathname)+': '+String(lastError?.message||lastError));
 // Commit only complete, verified files. Successful downloads survive interruption.
 await cache.put(key,response);
}
const downloads=new Map();
function ensureCached(cache,key,url,version,previous,activity){
 let job=downloads.get(key);
 if(!job){
  job=precache(cache,key,url,version,previous,activity).finally(()=>downloads.delete(key));
  downloads.set(key,job);
 }
 return job;
}
// One inventory for installation, startup verification and repair.
let releaseCheck;
async function ensureRelease(progress){
 if(!files.has('index.html')||!files.has('generated/engine-template.js'))throw Error('Offline release manifest missing');
 const shell=await caches.open(CACHE),art=await caches.open(ASSETS),audio=await caches.open(AUDIO);
 const groups=[[shell,Array.from(files).filter(([p])=>!artwork(p)).map(([p,v])=>[keyFor(p,v),urlFor(p,v),v,p])],
  [art,Array.from(files).filter(([p])=>artwork(p)).map(([p,v])=>[keyFor(p,v),urlFor(p,v),v,p])],
  [audio,audioFiles.map(p=>[urlFor(p),urlFor(p,self.KW_AUDIO_RELEASE),null,p])]];
 const total=files.size+audioFiles.length,jobs=[],repairedShell=[];
 const previousShells=await Promise.all((await caches.keys()).filter(name=>name!==CACHE&&name.startsWith('kwars-offline-shell-v2-')&&name.endsWith(root.href)).map(name=>caches.open(name)));
 let done=0,lastActivity=0;
 const activity=()=>{const now=Date.now();if(now-lastActivity>=4000){lastActivity=now;progress(done,total)}};
 for(const [cache,entries] of groups){
  const existing=new Set((await cache.keys()).map(r=>r.url));
  for(const [key,url,version,path] of entries){
   // Existing content-addressed artwork does not need to be read or decoded again.
   const present=existing.has(key);
   if(present&&(cache!==shell||await matchesBlob(await cache.match(key),version))){done++;continue}
   if(cache===shell)repairedShell.push(path);
   jobs.push({priority:core.has(path)?0:1,run:()=>ensureCached(cache,key,url,version,cache===shell?previousShells:[],activity)});
  }
 }
 progress(done,total);
 // Refill each lane immediately; one slow file no longer blocks the next batch.
 // Stop assigning work on failure, but let in-flight writes finish before rejecting.
 const concurrency=6;
 jobs.sort((a,b)=>a.priority-b.priority);
 let nextJob=0,failed=false,failure,lastReported=done;
 async function lane(){
  while(!failed&&nextJob<jobs.length){
   const job=jobs[nextJob++];
   try{await job.run()}catch(error){if(!failed){failed=true;failure=error}return}
   done++;
   if(done>lastReported){lastReported=done;progress(done,total)}
  }
 }
 await Promise.all(Array.from({length:Math.min(concurrency,jobs.length)},()=>lane()));
 if(failed)throw failure;
 return {done,total,release:self.KW_RELEASE,protocol:2,repairedShell};
}
function notifyClients(message){
 if(self.clients.matchAll)return self.clients.matchAll({type:'window',includeUncontrolled:true}).then(clients=>{for(const client of clients)client.postMessage(message)}).catch(()=>{});
}
function installProgress(done,total){notifyClients({type:'KW_CACHE_PROGRESS',done,total})}
self.addEventListener('install',e=>e.waitUntil((async()=>{
 try{await ensureRelease(installProgress);await self.skipWaiting()}
 catch(error){await notifyClients({type:'KW_CACHE_ERROR',message:String(error.message||error)});throw error}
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
 // An open game may defer reload during combat. Keep its exact KTX2 pages
 // through one completed transition, using content-versioned texture URLs.
 const receipt=urlFor('__kw_atlas_release__');
 try{
  const history=await caches.open(ATLAS_RELEASES),last=await history.match(receipt);
  if(last){
   for(const [path,version] of await last.json())if(texture(path)&&/^[a-f0-9]{40}$/.test(version))current.add(keyFor(path,version));
  }
  await history.put(receipt,new Response(JSON.stringify([...files].filter(([path])=>texture(path)))));
 }catch{}
 // Remove obsolete artwork versions only after the new release is complete.
 try{for(const key of await art.keys())if(!current.has(key.url))await art.delete(key)}catch{}
 if((await caches.keys()).includes(OPTIONAL)){
  const cache=await caches.open(OPTIONAL),keys=new Set(Array.from(optional,([path,version])=>urlFor(path,version)));
  try{for(const key of await cache.keys())if(!keys.has(key.url))await cache.delete(key)}catch{}
 }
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
 const versionHint=u.searchParams.get('v');
 if(texture(path)&&/^[a-f0-9]{40}$/.test(versionHint)&&versionHint!==files.get(path)){
  e.respondWith((async()=>await (await caches.open(ASSETS)).match(keyFor(path,versionHint))||Response.error())());
  return;
 }
 // Never serve index.html for an unrelated URL or optional API request.
 const isOptional=!files.has(path)&&optional.has(path);
 if(!files.has(path)&&!isOptional)return;
 const version=isOptional?optional.get(path):files.get(path);
 const key=isOptional?urlFor(path,version):keyFor(path,version);
 e.respondWith((async()=>{
  const cache=await caches.open(isOptional?OPTIONAL:artwork(path)?ASSETS:CACHE);
  const cached=await cache.match(key);
  // Serve one consistent release, including on reload. Updates are handled by the worker.
  const repair=texture(path)&&req.cache==='reload';
  if(cached&&!repair)return cached;
  try{
   await ensureCached(cache,key,urlFor(path,version),version);
   return await cache.match(key)||Response.error();
  }catch{return Response.error()}
 })());
});
