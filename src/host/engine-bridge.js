
const kwMemory={};let kwStorageOK=true;try{localStorage.setItem('__kw_probe','1');localStorage.removeItem('__kw_probe')}catch(e){kwStorageOK=false}
window.kwLocalStore={getItem(k){try{return kwStorageOK?localStorage.getItem(k):kwMemory[k]??null}catch{return null}},setItem(k,v){if(!kwStorageOK)throw Error('Persistent browser storage unavailable');localStorage.setItem(k,String(v))},removeItem(k){if(kwStorageOK)localStorage.removeItem(k);else delete kwMemory[k]}};
// A persistent save warning is independent of the transient request-error UI.
window.kwSaveWarning=function(message){
 let el=document.getElementById('kwSaveWarning');
 if(!message){if(el)el.hidden=true;return}
 if(!el){el=document.createElement('div');el.id='kwSaveWarning';el.setAttribute('role','alert');el.style.cssText='position:fixed;top:0;left:0;right:0;z-index:99999;background:#54251d;color:#fff1d4;padding:7px 12px;text-align:center;font:700 12px system-ui;pointer-events:none';document.body.appendChild(el)}
 el.textContent=message;el.hidden=false;
};
const kwFrame=document.createElement('iframe');kwFrame.setAttribute('aria-hidden','true');kwFrame.tabIndex=-1;kwFrame.style.cssText='position:fixed;left:-10000px;top:0;width:390px;height:760px;visibility:hidden;border:0;pointer-events:none';
let kwBootGeneration=0;
const kwYield=()=>new Promise(resolve=>setTimeout(resolve,0));
function kwAssets(t){
 if(typeof t!=='string'||typeof KW_ASSETS==='undefined')throw Error('Spieldaten fehlen: Engine oder Asset-Registry.');
 return t.replace(/@@LOCAL:([^@]+)@@/g,(_,key)=>kwAssetPlaceholder(key));
}
async function kwStartEngine(){
 const generation=++kwBootGeneration;const started=performance.now();kwTrace('engine.start',{generation});
 window.kwBoot?.stage('Spielkern vorbereiten …',75);await kwYield();
 const html=kwAssets(KW_TEMPLATE);
 if(generation!==kwBootGeneration)throw Error('Start durch Profilwechsel ersetzt.');
 window.kwBoot?.stage('Spielkern wird initialisiert …',70);
 const engine=new Promise((resolve,reject)=>{
  let done=false;
  const finish=(error)=>{if(done)return;done=true;clearTimeout(timer);if(error)reject(Error(error));else resolve()};
  const timer=setTimeout(()=>finish('Spielkern antwortet nicht. Bitte erneut versuchen.'),45000);
  window.kwFrameBoot=(id,phase,message)=>{if(id!==generation||id!==kwBootGeneration)return;if(phase==='error'){finish('Spielkern: '+message);return}if(phase==='ready')finish()};
  const pre='<script>window.addEventListener("error",function(e){if(e.message)parent.kwFrameBoot('+generation+',"error",e.message)});window.addEventListener("unhandledrejection",function(e){parent.kwFrameBoot('+generation+',"error",String(e.reason&&e.reason.message||e.reason))});<\/script>';
  const post='<script>if(typeof window.__snapshot==="function"&&typeof window.__act==="function"&&typeof window.__checkpoint==="function"&&document.querySelector("#screen")?.children.length){parent.kwFrameBoot('+generation+',"ready")}else{parent.kwFrameBoot('+generation+',"error","Startsequenz unvollständig")}<\/script>';
  kwFrame.onload=()=>{if(done||generation!==kwBootGeneration)return;try{const w=kwFrame.contentWindow;if(typeof w.__snapshot==='function'&&typeof w.__checkpoint==='function'&&w.document.querySelector('#screen')?.children.length)finish()}catch(e){finish(e.message)}};
  try{kwFrame.srcdoc=html.replace('<head>','<head>'+pre).replace('</body>',()=>post+'</body>');if(!kwFrame.isConnected)document.body.appendChild(kwFrame)}catch(e){finish(e.message)}
 });
 try{await engine;kwTrace('engine.ready',{generation,durationMs:Math.round(performance.now()-started)});}catch(e){kwTrace('engine.failed',{generation,durationMs:Math.round(performance.now()-started)});throw e;}
}
let kwReady=kwStartEngine();kwReady.catch(()=>{});
window.localAudioStatus=()=>AudioGame.status();
let kwStyles=false,kwMarkup='',kwEtag=0;window.kwRefreshAssets=()=>{kwStyles=false;};window.kwSwitchProfile=()=>setTimeout(()=>{kwStyles=false;kwMarkup='';kwReady=kwStartEngine();kwReady.then(()=>send('/api/game/view')).catch(e=>{err(e.message);window.kwBoot?.fail(e.message)})},0);
async function localApi(path,data){
 const ready=kwReady;await ready;if(ready!==kwReady)throw Error('Profil wurde gewechselt.');
 const w=kwFrame.contentWindow;
 if(path==='/api/me')return {account:true,csrf:'local'};
 let result={};if(path==='/api/game/action')result=w.__act(data.token,data.value,data.confirmed);
 const x=w.__snapshot(),rawStyles=!kwStyles?Array.from(w.document.querySelectorAll('style'),e=>e.textContent).join('\n'):undefined;
 const prepared=await kwPrepareAssets(x.markup,rawStyles);
 const eventAssets=x.events?.length?await kwPrepareAssets(JSON.stringify(x.events)):null;
 if(ready!==kwReady)throw Error('Profil wurde gewechselt.');
 x.markup=prepared.markup;
 if(eventAssets)x.events=JSON.parse(eventAssets.markup);
 if(x.markup!==kwMarkup){kwMarkup=x.markup;kwEtag++}else if(data?.etag===String(kwEtag))delete x.markup;
 x.etag=String(kwEtag);
 if(rawStyles!==undefined){x.styles=prepared.styles;kwStyles=true;}
 x.result=result;return x;
}
