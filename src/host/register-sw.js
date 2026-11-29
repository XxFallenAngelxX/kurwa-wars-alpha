// The existing offline cache is the startup gate.
function kwCacheStage(done,total){if(total>0)window.kwBoot?.stage('Spieldateien und Texturen '+done+'/'+total+' bereit …',35+Math.floor(53*done/total))}
function kwWaitForCache(sw,registration){
 return new Promise((resolve,reject)=>{
  let settled=false,port,controller,timer;
  const finish=(error,result)=>{if(settled)return;settled=true;clearTimeout(timer);port?.close();sw.removeEventListener('controllerchange',check);sw.removeEventListener('message',progress);error?reject(error):resolve(result)};
  const arm=()=>{clearTimeout(timer);timer=setTimeout(()=>finish(Error('Offline-Cache konnte nicht vollständig vorbereitet werden.')),120000)};
  const progress=e=>{if(e.data?.type==='KW_CACHE_PROGRESS'){kwCacheStage(e.data.done,e.data.total);arm()}};
  function check(){const next=sw.controller;if(!next||next===controller)return;controller=next;port?.close();const channel=new MessageChannel();port=channel.port1;port.onmessage=e=>{if(next!==controller||settled)return;const m=e.data;if(m?.type==='ready'&&m.total>0&&m.done===m.total){
   if(m.protocol!==2){kwCacheStage(m.done,m.total);registration.then(r=>r.update()).catch(()=>{});return}
   if(m.repairedShell?.some(p=>p!=='generated/engine-template.js')){location.reload();return}
   kwCacheStage(m.done,m.total);finish(null,m)
  }else if(m?.type==='error')finish(Error('Offline-Cache: '+m.message))};next.postMessage({type:'KW_CACHE_READY'},[channel.port2]);}
  sw.addEventListener('controllerchange',check);sw.addEventListener('message',progress);arm();check();registration.catch(error=>{if(!sw.controller)finish(error)});
 });
}
// Apply a new service worker without interrupting a fight, modal, or text entry.
if(window.isSecureContext && 'serviceWorker' in navigator){
 let controlled=!!navigator.serviceWorker.controller,pending=false,reloading=false;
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
 window.kwOfflineReady=kwWaitForCache(navigator.serviceWorker,registration);
 window.kwRetryStart=async()=>{const reg=await registration;try{if(navigator.onLine)await reg.update()}catch{}};
 window.kwOfflineReady.catch(()=>{});
 registration.then(reg=>{
  const check=()=>{if(window.kwBoot?.finished&&!document.hidden&&navigator.onLine)reg.update().catch(()=>{});applyUpdate()};
  window.kwCheckUpdate=check;
  check();document.addEventListener('visibilitychange',check);window.addEventListener('online',check);
  setInterval(check,5*60*1000);setInterval(applyUpdate,2000);
 }).catch(e=>console.warn('Offline cache:',e));
}else{
 window.kwOfflineReady=Promise.reject(Error('Offline-Start benötigt HTTPS und Service-Worker-Unterstützung.'));window.kwOfflineReady.catch(()=>{});
}
