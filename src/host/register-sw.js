// The existing offline cache is the startup gate.
function kwCacheStage(done,total){if(total>0)window.kwBoot?.stage('Spieldateien und Texturen '+done+'/'+total+' bereit …',35+Math.floor(53*done/total))}
// Check the deployed release before accepting a warm-cache startup. A failed
// network check must not destroy or invalidate a complete offline release.
async function kwCheckStartupUpdate(sw,registration,requestUpdate){
 if(navigator.onLine===false)return;
 let worker=registration.installing||registration.waiting;
 if(!worker){
  let deadline;
  try{
   window.kwBoot?.stage('Release wird geprüft …',35);
   // Limit discovery only. Once a new install is known, the full cache gate stays closed.
   await Promise.race([requestUpdate(registration),new Promise(resolve=>{deadline=setTimeout(resolve,12000)})]);
  }catch(error){console.warn('Release check deferred:',error)}
  finally{clearTimeout(deadline)}
  worker=registration.installing||registration.waiting;
 }
 if(!worker||worker===sw.controller)return;
 await new Promise(resolve=>{
  function check(){
   if(worker.state!=='redundant'&&worker.state!=='activated'&&sw.controller!==worker)return;
   worker.removeEventListener('statechange',check);sw.removeEventListener('controllerchange',check);resolve();
  }
  worker.addEventListener('statechange',check);sw.addEventListener('controllerchange',check);check();
 });
}
function kwWaitForCache(sw,registration,requestUpdate=reg=>reg.update()){
 return new Promise((resolve,reject)=>{
  const startupController=sw.controller;
  let checking=!!startupController,settled=false,port,controller,timer;
  const finish=(error,result)=>{if(settled)return;settled=true;clearTimeout(timer);port?.close();sw.removeEventListener('controllerchange',check);sw.removeEventListener('message',progress);error?reject(error):resolve(result)};
  const arm=()=>{clearTimeout(timer);timer=setTimeout(()=>finish(Error('Offline-Cache konnte nicht vollständig vorbereitet werden.')),120000)};
  const progress=e=>{if(e.data?.type==='KW_CACHE_PROGRESS'){kwCacheStage(e.data.done,e.data.total);arm()}};
  function check(){if(checking||settled)return;const next=sw.controller;if(!next||next===controller)return;
   // The existing controllerchange handler reloads a document fetched from an older release.
   if(startupController&&next!==startupController&&!window.kwBoot?.finished)return;
   controller=next;port?.close();const channel=new MessageChannel();port=channel.port1;port.onmessage=e=>{if(next!==controller||settled)return;const m=e.data;if(m?.type==='ready'&&m.total>0&&m.done===m.total){
   if(m.protocol!==2){kwCacheStage(m.done,m.total);registration.then(r=>r.update()).catch(()=>{});return}
   if(m.repairedShell?.some(p=>p!=='generated/engine-template.js')){location.reload();return}
   kwCacheStage(m.done,m.total);finish(null,m)
  }else if(m?.type==='error')finish(Error('Offline-Cache: '+m.message))};next.postMessage({type:'KW_CACHE_READY'},[channel.port2]);}
  sw.addEventListener('controllerchange',check);sw.addEventListener('message',progress);arm();check();
  registration.then(reg=>startupController?kwCheckStartupUpdate(sw,reg,requestUpdate):undefined).then(()=>{
   checking=false;check();
  },error=>{checking=false;if(!sw.controller)finish(error);else check()});
 });
}
// Apply a new service worker without interrupting a fight, modal, or text entry.
if(window.isSecureContext && 'serviceWorker' in navigator){
 let controlled=!!navigator.serviceWorker.controller,pending=false,reloading=false,lastUpdate=0,updateJob=null;
 function updateRelease(reg){
  if(updateJob)return updateJob;
  lastUpdate=Date.now();
  updateJob=Promise.resolve().then(()=>reg.update()).finally(()=>{updateJob=null});
  return updateJob;
 }
 function applyUpdate(){
  if(!pending||reloading||document.hidden)return;
  if(!window.kwBoot?.finished&&(!window.kwEngineBootComplete||window.kwBoot?.failed)){reloading=true;location.reload();return}
  const active=document.activeElement;
  if(active?.matches('input,textarea,select,[contenteditable="true"]'))return;
  try{
   const w=window;
   if(typeof w.__canReloadForUpdate!=='function'||!w.__canReloadForUpdate())return;
   const editor=document.getElementById('kwUI55')?.querySelector('.kw55Editor:not([hidden])');
   if(editor)return;
   if(typeof w.__save48!=='function'||w.__save48()!==true)return;
   reloading=true;location.reload();
  }catch(e){console.warn('Update postponed:',e)}
 }
 navigator.serviceWorker.addEventListener('controllerchange',()=>{
  if(!controlled){controlled=true;return}
  pending=true;applyUpdate();
 });
 const registration=navigator.serviceWorker.register('./sw.js',{updateViaCache:'none'});
 window.kwOfflineReady=kwWaitForCache(navigator.serviceWorker,registration,updateRelease);
 window.kwRetryStart=async()=>{const reg=await registration;try{if(navigator.onLine)await updateRelease(reg)}catch{}};
 window.kwOfflineReady.catch(()=>{});
 registration.then(reg=>{
  const check=()=>{if(window.kwBoot?.finished&&!document.hidden&&navigator.onLine&&Date.now()-lastUpdate>=15000)updateRelease(reg).catch(()=>{});applyUpdate()};
  window.kwCheckUpdate=check;
  check();document.addEventListener('visibilitychange',check);window.addEventListener('online',check);
  setInterval(check,5*60*1000);setInterval(applyUpdate,2000);
 }).catch(e=>console.warn('Offline cache:',e));
}else{
 window.kwOfflineReady=Promise.reject(Error('Offline-Start benötigt HTTPS und Service-Worker-Unterstützung.'));window.kwOfflineReady.catch(()=>{});
}
