// Read existing saves even when storage is full. Never substitute an empty volatile store.
window.kwLocalStore={
 getItem(k){return localStorage.getItem(k)},
 setItem(k,v){localStorage.setItem(k,String(v))},
 removeItem(k){localStorage.removeItem(k)}
};
// A persistent save warning is independent of the transient request-error UI.
window.kwSaveWarning=function(message){
 let el=document.getElementById('kwSaveWarning');
 if(!message){if(el)el.hidden=true;return}
 if(!el){el=document.createElement('div');el.id='kwSaveWarning';el.setAttribute('role','alert');el.style.cssText='position:fixed;top:0;left:0;right:0;z-index:99999;background:#54251d;color:#fff1d4;padding:7px 12px;text-align:center;font:700 12px system-ui;pointer-events:none';document.body.appendChild(el)}
 el.textContent=message;el.hidden=false;
};
// Local development server supports an optional real LLM. Static Pages stays fully offline.
if(['localhost','127.0.0.1','[::1]'].includes(location.hostname)){
 window.kwVipDialogueProvider=async context=>{const controller=new AbortController(),timer=setTimeout(()=>controller.abort(),8000);try{const response=await fetch('/api/dialogue',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(context),signal:controller.signal,cache:'no-store'});if(!response.ok)return null;return await response.json()}catch{return null}finally{clearTimeout(timer)}};
}
// Native engine script is loaded once, after the complete cache is available.
window.localAudioStatus=()=>AudioGame.status();
window.kwAudioControls={unlock:()=>AudioGame.unlock(),set:(k,v)=>AudioGame.set(k,v),toggle:()=>AudioGame.toggle()};
async function kwStartEngine(){
 const started=performance.now();kwTrace('engine.start');
 await window.kwOfflineReady;
 await window.kwGMAuthReady;
 await window.kwItemArtReady;
 window.kwBoot?.stage('Spielkern initialisieren …',92);
 await new Promise((resolve,reject)=>{
  const script=document.createElement('script');script.src='./generated/engine-template.js';
  let firstError='';
  function capture(e){if(e.message&&!firstError)firstError=e.message}
  window.addEventListener('error',capture);
  function finish(error){window.removeEventListener('error',capture);error?reject(Error(error)):resolve()}
  script.onload=()=>{
   if(firstError)return finish(firstError);
   if(window.kwEngineBootComplete===true&&typeof window.__save48==='function'&&document.querySelector('#mount #screen')?.children.length)return finish();
   finish('Spielkern-Datei ist nicht zur aktuellen Oberfläche kompatibel. Bitte erneut versuchen.');
  };
  script.onerror=()=>finish('Spielkern konnte nicht geladen werden');document.head.append(script);
 });
 kwTrace('engine.ready',{durationMs:Math.round(performance.now()-started)});
}
const kwReady=kwStartEngine();kwReady.catch(()=>{});
// A profile change is a clean document restart from the same local cache.
window.kwSwitchProfile=()=>{if(typeof window.__save48==='function')location.reload()};
