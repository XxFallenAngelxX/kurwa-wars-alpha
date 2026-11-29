const AudioGame = (()=>{
 const defaults={music:0,sfx:65,voice:0,muted:false,voiceMode:"text"};let cfg={...defaults};
 try{let x=JSON.parse(localStorage.getItem('kwars_audio_v1')||'{}');for(let k of ['music','sfx','voice'])if(Number.isFinite(x[k]))cfg[k]=Math.max(0,Math.min(100,x[k]));cfg.muted=x.muted===true;cfg.voiceMode=x.voiceMode==="text"?"text":"cartoon"}catch(e){}
 let ctx=null,master=null,musicGain=null,fxGain=null,voiceGain=null,current=null,desired='garage',serial=0,voiceSerial=0,voiceSource=null,status='Tippe auf einen Button, um Audio zu aktivieren.';
 const cache=new Map();let talking=false,voiceTimer=null,subtitleTimer=null,activeKey=null;const lastLine={};
 function persist(){try{localStorage.setItem('kwars_audio_v1',JSON.stringify(cfg))}catch(e){}}
 function statusUI(){let el=document.getElementById('audioStatus');if(el)el.textContent=status;let b=document.getElementById('audioMute');if(b)b.textContent=cfg.muted?'Ton einschalten':'Alles stumm';}
 function init(){if(ctx)return true;try{const AC=window.AudioContext||window.webkitAudioContext;if(!AC)throw Error('Web Audio nicht unterstützt');ctx=new AC();master=ctx.createGain();musicGain=ctx.createGain();fxGain=ctx.createGain();voiceGain=ctx.createGain();let lim=ctx.createDynamicsCompressor();lim.threshold.value=-12;lim.knee.value=10;lim.ratio.value=6;for(let g of [musicGain,fxGain,voiceGain])g.connect(master);master.connect(lim);lim.connect(ctx.destination);apply();return true}catch(e){console.error('WebAudio init',e);ctx=null;status='Effekt-Engine: '+e.message;statusUI();return false}}
 function apply(){if(media)media.volume=cfg.muted?0:cfg.music/100*(desired==='fight'?.12:.23);if(!ctx)return;let t=ctx.currentTime;for(let [g,v] of [[master,cfg.muted?0:.9],[musicGain,cfg.music/100*(desired==='fight'?.12:.23)],[fxGain,cfg.sfx/100*.85],[voiceGain,cfg.voice/100*.95]])g.gain.setTargetAtTime(v,t,.025);syncAmbient();}
 function unlock(){sync(true);if(!init())return;const r=ctx.state==='running'?Promise.resolve():ctx.resume();r.then(()=>{syncAmbient();warmMechanical();forgeWarm()}).catch(e=>{console.warn('SFX resume',e)});}
 function buffer(id){if(!cache.has(id)){let p=Promise.resolve().then(async()=>{await window.kwLoadHostAudio();let src=id.startsWith('m:')?(AUDIO_ASSETS.tracks[id.slice(2)]||AUDIO_ASSETS.tracks.garage):AUDIO_ASSETS.voices[id.slice(2)];let raw=atob(src.split(',')[1]),bytes=new Uint8Array(raw.length);for(let i=0;i<raw.length;i++)bytes[i]=raw.charCodeAt(i);return ctx.decodeAudioData(bytes.buffer)}).catch(e=>{cache.delete(id);throw e});cache.set(id,p)}return cache.get(id)}
 const playlist=["Kurwa Wars - Rise of the Underground.mp3","Kurwa Wars - Unnamed song.mp3"];
 let media=null,mediaNode=null,trackIndex=0,pending=null;
 function stopMusic(){if(media)media.pause();pending=null;}
 function sync(gesture=false){
  if(document.hidden||cfg.muted||!cfg.music){stopMusic();return}
  if(!media){
   media=new Audio();media.preload='none';
   media.volume=cfg.music/100*(desired==='fight'?.12:.23);
   media.addEventListener('ended',()=>{trackIndex=(trackIndex+1)%playlist.length;media.src='./assets/audio/music/'+encodeURIComponent(playlist[trackIndex]);sync()});
   media.addEventListener('error',()=>{status='Musikfehler '+(media.error?.code||'unbekannt');statusUI()});
   media.src='./assets/audio/music/'+encodeURIComponent(playlist[trackIndex]);
  }
  media.volume=cfg.music/100*(desired==='fight'?.12:.23);if(!media.paused||pending)return;
  const attempt=media.play();pending=attempt;
  Promise.resolve(attempt).then(()=>{status='Musik: '+playlist[trackIndex].replace('.mp3','');statusUI()},()=>{status='Musik wartet auf Aktivierung.';statusUI()}).finally(()=>{if(pending===attempt)pending=null});
 }
 function scene(id){const next=Object.hasOwn(ambientProfiles,id)?id:'quiet';if(next==='fight'&&desired!=='fight'){lastCue.clear();cueWindow=-10;cueCount=0;passiveAt=-10;magicAt=-10}desired=next;sync();syncAmbient()}
 function enabled(k){return ctx&&ctx.state==='running'&&!document.hidden&&!cfg.muted&&cfg[k]>0}
 // Sound effects use decoded recordings only; no oscillator or generated noise.
 // Combat-specific dark mix: gain, low-pass Hz, pitch, duration, minimum repeat interval.
 const combatMix={
  blunt:[.20,1250,.83,.24,.09],heavyImpact:[.26,1350,.75,.34,.10],metal:[.19,1300,.76,.27,.10],
  projectile:[.17,1150,.79,.22,.10],rubber:[.16,1100,.82,.21,.10],swing:[.07,1000,.80,.16,.30],
  arcane:[.12,1250,.76,.34,.38],energy:[.10,1050,.72,.25,.38],
  heal:[.085,1050,.79,.40,1.65],regen:[.065,950,.80,.32,2.40],recoup:[.065,900,.77,.28,1.85],
  leech:[.085,1100,.76,.40,1.55],holy:[.12,1550,.82,.62,1.25],ward:[.10,1250,.78,.38,1.10],
  ice:[.15,1650,.80,.62,1.05],lightning:[.12,1250,.74,.36,1.0],fire:[.14,1550,.83,.48,.90],
  poison:[.09,950,.79,.32,1.50],bleed:[.08,1000,.80,.22,1.40],counter:[.17,1300,.75,.30,.60],
  double:[.15,1200,.80,.28,.65],flush:[.13,1000,.82,.42,.85],glass:[.13,1400,.76,.45,.95],
  stun:[.14,1300,.73,.45,1.1],time:[.15,1500,.79,.65,1.20],silence:[.14,1400,.80,.60,1.20],
  cleanse:[.15,1700,.84,.70,1.30],reactor:[.19,1600,.81,.65,.90],curse:[.18,1650,.83,.95,1.10],
  phase:[.18,1700,.82,.90,1.15],revive:[.23,2000,.85,1.75,2.0]
 };
 // Curated physical recordings replace bright optional laser, bell and sparkle cues.
 const combatRecordings={"blunt":["impactPunch_medium_000","impactPunch_medium_001","impactPunch_medium_003","impactSoft_heavy_001"],"heavyImpact":["impactPunch_heavy_000","impactPunch_heavy_001","impactPunch_heavy_003","impactPunch_heavy_004"],"metal":["impactMetal_heavy_001","impactMetal_heavy_003","impactPlate_heavy_002"],"projectile":["impactTin_medium_001","impactTin_medium_003"],"rubber":["impactSoft_medium_001","impactSoft_medium_003"],"swing":["impactSoft_medium_002","impactSoft_medium_004"],"arcane":["production/magic/magic-spell-cast"],"energy":["production/sci/laserSmall_002"],"heal":["production/magic/healing-spell"],"regen":["production/magic/healing-spell"],"recoup":["production/magic/magic-shimmer-swell"],"leech":["production/magic/magic-vortex-swirl"],"holy":["production/magic/holy-light-spell"],"ward":["production/magic/magic-shield"],"ice":["production/magic/ice-spell-freeze"],"lightning":["production/sci/laserLarge_002"],"fire":["production/sci/explosionCrunch_000","production/sci/explosionCrunch_002"],"poison":["production/sci/slime_000","production/sci/slime_001"],"bleed":["impactSoft_medium_002"],"counter":["impactPlate_heavy_002","impactPunch_heavy_002"],"double":["impactPunch_heavy_002","impactPunch_medium_003"],"flush":["production/sci/slime_000"],"glass":["impactGlass_medium_001","impactGlass_medium_003"],"stun":["impactSoft_heavy_001","impactPunch_heavy_003"],"time":["production/magic/magic-vortex-swirl"],"silence":["production/magic/magic-vanish-disappear"],"cleanse":["production/magic/holy-light-spell"],"reactor":["production/sci/lowFrequency_explosion_000","production/sci/lowFrequency_explosion_001"],"curse":["production/magic/dark-magic-curse"],"phase":["production/sci/lowFrequency_explosion_001"],"revive":["production/magic/summoning-spell"]};
 const eventRecordings={"fight":["impactMetal_heavy_000","impactMetal_heavy_002"],"shrineOpen":["impactMetal_medium_001"],"shrineReturn":["impactMetal_medium_003"],"shrineLocked":["impactTin_medium_001"],"shrineOffer":["production/sci/slime_001"],"shrineFlush":["production/sci/slime_000"],"shrineCollect":["drop_002"],"shrineMagic":["production/magic/magic-spell-cast"],"shrineEnchant":["production/magic/magic-shield"],"shrineEpic":["production/magic/summoning-spell"],"refill":["production/sci/slime_001"],"fusionStart":["production/magic/magic-vortex-swirl"],"fusionCollect":["production/magic/magic-shield"],"portalOpen":["production/magic/magic-portal-open"],"walk":["footstep_concrete_001","footstep_concrete_003","footstep_grass_002"],"engineScooter":["production/sci/engineCircular_000"],"engineMoped":["production/sci/engineCircular_002"],"engineLada":["production/sci/spaceEngineLow_000"],"engineBenz":["production/sci/spaceEngineLow_003"],"engineHeli":["production/sci/engineCircular_004"],"magicHum":["production/magic/magic-portal-hum"]};
 const recordingPath=f=>'assets/audio/'+(f.startsWith('production/')?f:'sfx/'+f)+'.ogg';
 const combatPaths=k=>(combatRecordings[k]||[]).map(recordingPath);
 const recordedPaths=k=>(eventRecordings[k]||[]).map(recordingPath);
 const lastCue=new Map();let cueWindow=-10,cueCount=0,passiveAt=-10,magicAt=-10;
 function combatSample(key,delay,fast,scale=1){
  const p=combatMix[key];if(!p)return false;
  const [gain,cutoff,rate,duration]=p;
  return forgePlay(key,delay,gain*scale*(fast?.72:1),{duration:duration*(fast?.72:1),cutoff:cutoff*(fast?.9:1),rate,dark:true,paths:combatPaths(key)});
 }
 function combatAttack({sound,travel,crit,dodge,finisher,fast}){
  if(!enabled('sfx'))return;
  const delay=Math.max(0,Math.min(.25,(Number(travel)||0)/1000)),now=ctx.currentTime;
  if(dodge){combatSample('swing',0,fast);return}
  if(sound==='arcane'||sound==='energy'){
   // Basic cast uses a short, quiet slice, not the full proc sound every attack.
   if(now-magicAt>=(fast?.62:.38)){magicAt=now;combatSample(sound,delay,fast)}
   return
  }
  const impact=sound==='metal'?'metal':sound==='projectile'?'projectile':sound==='rubber'?'rubber':crit||finisher?'heavyImpact':'blunt';
  combatSample(impact,delay,fast,crit||finisher?1.10:1);
 }
 // Original recordings only, with separate repeat control for passive and rare effects.
 function magicProfile(kind,element){
  if(kind==='epic')return ({epicEcho:'time',epicReactor:'reactor',epicFate:'arcane',epicMirror:'glass',epicPhase:'phase',epicRewind:'time',epicSoul:'leech',epicDebt:'curse',epicEntropy:'cleanse',epicChain:'lightning',epicFreeze:'ice',epicStun:'stun',epicSlow:'time',epicSilence:'silence',epicCurse:'curse',epicPrayer:'holy',epicSanctuary:'heal',epicCleanse:'cleanse',wickRage:'heavyImpact',wickOverdrive:'heavyImpact',redArrival:'metal',dembeRescue:'ward',dembeLast:'ward',isaacStasis:'ice',headHunter:'heavyImpact',vipSignatureReflect:'counter',vipSignaturePredict:'ward',vipSignatureHeal:'heal',vipSignatureEcho:'reactor',vipSignatureStrike:'heavyImpact'})[element]||null;
  if(kind==='proc'||kind==='dot')return ({fire:'fire',poison:'poison',frost:'ice',lightning:'lightning',holy:'holy',shadow:'curse',arcane:'arcane',bleed:'bleed',weaken:'curse',wound:'curse',fury:'heavyImpact'})[element]||null;
  return kind;
 }
 function combatCue({kind,element='',delay=0,fast=false}){
  if(!enabled('sfx'))return;
  const key=magicProfile(kind,element),p=combatMix[key];if(!p)return;
  const now=ctx.currentTime,t=Math.max(0,Math.min(.25,delay/1000)),major=['revive','curse','phase'].includes(key);
  const passive=['heal','regen','recoup','leech'].includes(key),dot=kind==='dot';
  // DoT ticks are already visible; never replay their full spell every round.
  if(dot)return;
  if(now-cueWindow>.30){cueWindow=now;cueCount=0}
  if(now-(lastCue.get(key)??-10)<p[4]*(fast?1.3:1))return;
  if(passive&&now-passiveAt<(fast?1.8:1.1))return;
  if(!major&&cueCount>=(fast?1:2))return;
  if(combatSample(key,t,fast)){
   lastCue.set(key,now);cueCount++;if(passive)passiveAt=now;
  }
 }

 // Recorded sample pools.
 const samplePools={"click":["impactWood_light_000.ogg","impactWood_light_004.ogg"],"nav":["impactWood_light_001.ogg","impactWood_light_003.ogg"],"toggle":["impactSoft_medium_000.ogg","impactSoft_medium_004.ogg"],"confirm":["impactWood_light_002.ogg","impactSoft_medium_001.ogg"],"cancel":["impactSoft_medium_002.ogg"],"open":["impactWood_medium_001.ogg","impactWood_medium_003.ogg"],"close":["impactWood_light_002.ogg","impactWood_light_004.ogg"],"drop":["drop_001.ogg","drop_003.ogg"],"hit":["impactPunch_medium_001.ogg","impactPunch_medium_003.ogg"],"enemyHit":["impactSoft_heavy_001.ogg","impactSoft_heavy_003.ogg"],"crit":["impactPunch_heavy_001.ogg","impactPunch_heavy_003.ogg"],"equip":["impactMetal_heavy_001.ogg","impactMetal_heavy_003.ogg"],"build":["impactWood_heavy_001.ogg","impactWood_heavy_003.ogg"],"key":["impactWood_medium_002.ogg"],"counter":["impactGeneric_light_001.ogg","impactGeneric_light_003.ogg"],"cash":["impactWood_light_003.ogg"],"lose":["impactSoft_heavy_002.ogg","impactSoft_heavy_004.ogg"],"win":["impactWood_heavy_002.ogg"],"loot3":["impactWood_medium_002.ogg"],"loot4":["impactWood_heavy_001.ogg"],"loot5":["impactWood_heavy_003.ogg"],"gem":["impactWood_light_004.ogg"]};
 const sampleCache=new Map(),lastSample=new Map(),lastFx=new Map();let activeSamples=0;
 function sampleBuffer(file){if(!sampleCache.has(file)){const p=fetch('./assets/audio/sfx/'+encodeURIComponent(file)).then(r=>{if(!r.ok)throw Error('SFX '+r.status);return r.arrayBuffer()}).then(b=>ctx.decodeAudioData(b)).catch(e=>{sampleCache.delete(file);throw e});sampleCache.set(file,p)}return sampleCache.get(file)}
 function sampleFx(k){if(['heal','counter','hit','enemyHit','crit'].includes(k))return true;const pool=samplePools[k];if(!pool?.length)return false;const now=performance.now();if(now-(lastFx.get(k)||-1000)<(k==='lose'||k==='win'?700:100)||activeSamples>=6)return true;lastFx.set(k,now);const options=pool.filter(f=>f!==lastSample.get(k));const file=(options.length?options:pool)[Math.floor(Math.random()*(options.length||pool.length))];lastSample.set(k,file);activeSamples++;sampleBuffer(file).then(buf=>{if(!enabled('sfx')||performance.now()-now>400){activeSamples--;return}const src=ctx.createBufferSource(),g=ctx.createGain();src.buffer=buf;src.playbackRate.value=.78+Math.random()*.10;g.gain.value=['click','nav','toggle','confirm','cancel','cash','key','open','close'].includes(k)?.065:k==='lose'?.12:k==='win'?.15:.16;const filter=ctx.createBiquadFilter();filter.type='lowpass';filter.frequency.value=['click','nav','toggle','confirm','cancel','open','close'].includes(k)?1100:1800;src.connect(filter);filter.connect(g);g.connect(fxGain);src.onended=()=>{activeSamples--;src.disconnect();filter.disconnect();g.disconnect()};src.start()}).catch(()=>{activeSamples--;/* A missing sample is silent, never synthesized. */});return true}
 function shrineSound(k){
  const key={shrineOpen:'open',shrineReturn:'close',shrineLocked:'cancel',shrineOffer:'drop',shrineFlush:'flush',shrineCollect:'drop',shrineMagic:'shrineMagic',shrineEnchant:'shrineEnchant',shrineEpic:'shrineEpic'}[k];if(!key)return false;
  forgePlay(k,0,.18,{duration:.85,cutoff:1550,rate:.82,dark:true});
  return true;
 }
 const forgeDecoded=new Map(),forgePending=new Map(),forgeLast=new Map(),forgeFailed=new Map(),forgeTimes=new Map();let forgeActive=0,forgeWarmJob=null;
 function forgeDecode(path){
  if(forgePending.has(path))return forgePending.get(path);if(!ctx||forgeDecoded.has(path)||forgePending.size>=8||Date.now()-(forgeFailed.get(path)||0)<30000)return Promise.resolve();
  const job=fetch('./'+path).then(r=>{if(!r.ok)throw Error('Optional sound '+r.status);return r.arrayBuffer()}).then(b=>ctx.decodeAudioData(b)).then(b=>{if(forgeDecoded.size>=128)forgeDecoded.delete(forgeDecoded.keys().next().value);forgeDecoded.set(path,b)}).catch(()=>forgeFailed.set(path,Date.now())).finally(()=>forgePending.delete(path));forgePending.set(path,job);return job;
 }
 function forgeWarm(){if(!ctx||forgeWarmJob)return forgeWarmJob;const paths=[...new Set([...Object.keys(combatRecordings).flatMap(combatPaths),...Object.keys(eventRecordings).flatMap(recordedPaths)])];let index=0;forgeWarmJob=Promise.all(Array.from({length:2},async()=>{while(index<paths.length){await forgeDecode(paths[index++]);await new Promise(resolve=>setTimeout(resolve,0))}})).finally(()=>{forgeWarmJob=null;syncAmbient()});return forgeWarmJob}
 function forgePlay(key,delay=0,volume=.22,options={}){
  if(!enabled('sfx')||forgeActive>=8)return false;
  const paths=options.paths??recordedPaths(key);if(!paths.length)return false;
  const ready=paths.filter(p=>forgeDecoded.has(p)),choices=ready.filter(p=>p!==forgeLast.get(key));
  const pool=choices.length?choices:ready;const next=paths.find(p=>!forgeDecoded.has(p)&&!forgePending.has(p));if(next&&forgePending.size<8)forgeDecode(next);
  if(!pool.length)return false;
  const now=ctx.currentTime+Math.max(0,delay),last=forgeTimes.get(key)??-10;if(Math.abs(now-last)<.045)return true;forgeTimes.set(key,now);
  const path=pool[Math.floor(Math.random()*pool.length)],buffer=forgeDecoded.get(path),src=ctx.createBufferSource(),g=ctx.createGain(),filter=ctx.createBiquadFilter();forgeLast.set(key,path);
  src.buffer=buffer;src.playbackRate.value=(options.rate||1)*(.96+Math.random()*.08);filter.type='lowpass';filter.frequency.value=options.cutoff||4200;filter.Q.value=.55;const duration=Math.min(buffer.duration/src.playbackRate.value,options.duration||(volume<=.13?.55:1.65));g.gain.setValueAtTime(volume,now);g.gain.setValueAtTime(volume,now+Math.max(0,duration-.055));g.gain.linearRampToValueAtTime(0,now+duration);src.connect(filter);let shelf=null;if(options.dark){shelf=ctx.createBiquadFilter();shelf.type='highshelf';shelf.frequency.value=1000;shelf.gain.value=-9;filter.connect(shelf);shelf.connect(g)}else filter.connect(g);g.connect(fxGain);forgeActive++;src.onended=()=>{forgeActive--;src.disconnect();filter.disconnect();shelf?.disconnect();g.disconnect()};src.start(now);src.stop(now+duration+.005);return true;
 }
 // Recorded ambient loops only. If the repository has no suitable loop, music remains unaccompanied.
 const ambientProfiles={garage:null,workshop:null,factory:null,warehouse:null,mine:null,scrap:null,shrine:'magicHum',magic:'magicHum',motor:null,travel:null,night:null,dungeon:null,arena:null,fight:null,victory:null,travelFoot:null,travelScooter:'engineScooter',travelMoped:'engineMoped',travelLada:'engineLada',travelBenz:'engineBenz',travelHeli:'engineHeli',market:null,kiosk:null,quiet:null};
 let ambientVoice=null;
 function stopAmbient(){
  if(!ambientVoice||!ctx)return;const old=ambientVoice;ambientVoice=null;const t=ctx.currentTime;
  old.mix.gain.cancelScheduledValues(t);old.mix.gain.setTargetAtTime(0,t,.055);
  for(const src of old.sources)try{src.stop(t+.35)}catch{}
 }
 function syncVehicleAmbient(){syncRecordedAmbient(ambientProfiles[desired]);}
 function syncRecordedAmbient(key){
  if(ambientVoice?.id===desired)return;stopAmbient();if(!key)return;
  const paths=recordedPaths(key),path=paths.find(p=>forgeDecoded.has(p));
  if(!path){if(paths[0]){const scene=desired;forgeDecode(paths[0]).then(()=>{if(scene===desired&&forgeDecoded.has(paths[0]))syncAmbient()})}return}
  const src=ctx.createBufferSource(),filter=ctx.createBiquadFilter(),mix=ctx.createGain(),t=ctx.currentTime;
  const i=vehicleKeys.indexOf(key),[rate,cutoff]=i>=0?vehicleTuning[i]:[.94,1600];
  src.buffer=forgeDecoded.get(path);src.loop=true;const trim=Math.min(.10,src.buffer.duration*.08);src.loopStart=trim;src.loopEnd=src.buffer.duration-trim;src.playbackRate.value=rate;
  filter.type='lowpass';filter.frequency.value=cutoff;filter.Q.value=.55;src.connect(filter);filter.connect(mix);mix.connect(fxGain);mix.gain.setValueAtTime(0,t);mix.gain.linearRampToValueAtTime(i>=0?.13:.055,t+.45);
  src.onended=()=>{src.disconnect();filter.disconnect();mix.disconnect()};src.start(t);ambientVoice={id:desired,mix,sources:[src]};
 }
 function syncAmbient(){if(!ctx)return;if(!enabled('sfx')){stopAmbient();return}if(/^travel(Scooter|Moped|Lada|Benz|Heli)$/.test(desired)){syncVehicleAmbient();return}syncRecordedAmbient(ambientProfiles[desired]);}

 // Actual bundled material samples, predecoded once per audio session.
 const mechanicalFiles={metal:['impactMetal_heavy_001.ogg','impactMetal_heavy_003.ogg','impactPlate_heavy_002.ogg'],wood:['impactWood_heavy_001.ogg','impactWood_heavy_003.ogg'],stone:['impactMining_001.ogg','impactMining_003.ogg'],latch:['impactTin_medium_001.ogg','impactMetal_medium_002.ogg'],soft:['impactSoft_medium_001.ogg','impactPunch_medium_003.ogg']};
 const mechanicalBuffers=new Map(),mechanicalLast=new Map(),mechanicalAt=new Map();let mechanicalWarmed=false,mechanicalActive=0;
 function warmMechanical(){
  if(mechanicalWarmed||!ctx)return;mechanicalWarmed=true;
  for(const file of Object.values(mechanicalFiles).flat())sampleBuffer(file).then(buf=>mechanicalBuffers.set(file,buf)).catch(()=>{});
  for(const files of Object.values(samplePools))if(files[0])sampleBuffer(files[0]).catch(()=>{});
 }
 function mechanicalSample(kind,delay,volume,rate=.84){
  if(!enabled('sfx')||mechanicalActive>=8)return false;
  const ready=(mechanicalFiles[kind]||[]).filter(p=>mechanicalBuffers.has(p)),other=ready.filter(p=>p!==mechanicalLast.get(kind)),pool=other.length?other:ready;
  if(!pool.length)return false;
  const file=pool[Math.floor(Math.random()*pool.length)],src=ctx.createBufferSource(),filter=ctx.createBiquadFilter(),g=ctx.createGain(),t=ctx.currentTime+delay;
  mechanicalLast.set(kind,file);src.buffer=mechanicalBuffers.get(file);src.playbackRate.value=rate*(.95+Math.random()*.10);filter.type='lowpass';filter.frequency.value=kind==='metal'?2100:1450;filter.Q.value=.55;
  const d=Math.min(.44,src.buffer.duration/src.playbackRate.value);g.gain.setValueAtTime(volume,t);g.gain.setValueAtTime(volume,t+Math.max(0,d-.065));g.gain.linearRampToValueAtTime(0,t+d);
  src.connect(filter);filter.connect(g);g.connect(fxGain);mechanicalActive++;src.onended=()=>{mechanicalActive--;src.disconnect();filter.disconnect();g.disconnect()};src.start(t);src.stop(t+d+.005);return true;
 }
 function hammer(kind,at=0,strength=1){mechanicalSample(kind,at,.30*strength)}
 function mechanicalSound(k){
  if(!['upgrade','training','build','constructionDone','productionStart','productionCollect','buildingOpen','refill','snackRefill','mining','scrapSearch'].includes(k))return false;
  if(!enabled('sfx'))return true;
  const now=ctx.currentTime,last=mechanicalAt.get(k)??-10;if(now-last<(k==='training'?.14:.36))return true;mechanicalAt.set(k,now);
  switch(k){
   case'upgrade':case'training':hammer('metal',0,.83);hammer('metal',.125,.62);break;
   case'build':hammer('wood',0,.85);hammer('metal',.16,.96);hammer('metal',.33,.83);break;
   case'constructionDone':hammer('metal',0,.75);hammer('metal',.14,1);hammer('latch',.32,.64);break;
   case'productionStart':hammer('latch',0,.66);hammer('metal',.27,.72);break;
   case'productionCollect':hammer('wood',0,.62);hammer('latch',.11,.56);break;
   case'buildingOpen':hammer('latch',0,.64);hammer('metal',.20,.46);break;
   case'mining':hammer('stone',0,.9);hammer('stone',.19,.65);break;
   case'scrapSearch':hammer('latch',0,.64);hammer('metal',.17,.58);break;
   case'refill':case'snackRefill':forgePlay('refill',0,.16,{duration:.55,cutoff:1450,rate:.82,dark:true});break;
  }return true;
 }
 function interactionSound(k){
  if(mechanicalSound(k))return true;
  const key={fusionStart:'fusionStart',fusionCollect:'fusionCollect',expeditionStart:'portalOpen'}[k];if(!key)return false;
  forgePlay(key,0,.17,{duration:.85,cutoff:1500,rate:.82,dark:true});return true;
 }

 // Everyday UI feedback is deliberately dry and low-pitched, separate from magical rewards.
 const tactileProfiles={click:'click',select:'click',nav:'nav',toggle:'toggle',confirm:'confirm',cancel:'cancel',open:'open',close:'close',equip:'equip',drop:'drop',cash:'cash',key:'key',loot0:'drop',loot1:'drop',loot2:'key',reroll:'nav',badge:'confirm',shrineOpen:'open',shrineReturn:'close',shrineLocked:'cancel',shrineCollect:'drop',npc:'click',safe:'open'};
 let lastTactile=-10;
 function tactileSound(k){
  if(!Object.hasOwn(tactileProfiles,k))return false;if(!enabled('sfx'))return true;
  const now=ctx.currentTime;if(now-lastTactile<.065)return true;lastTactile=now;
  const key=tactileProfiles[k];sampleFx(key);
  return true;
 }

 // HQ building identities: distinct material and machine signatures, no reward jingles.
 const hqSoundPlans=[
  {name:'scrapyard',hits:[['metal',0,.86],['latch',.13,.65],['metal',.29,.80]],noise:[.19,.09,1100,.06],motor:[90,58,.20,.07,.12]},
  {name:'accounting',hits:[['wood',0,.58],['latch',.095,.43],['soft',.21,.46]],noise:[.12,.055,750,.08],motor:[135,75,.105,.045,.16]},
  {name:'university',hits:[['wood',0,.65],['soft',.17,.50],['wood',.31,.44]],noise:[.16,.075,950,.055],motor:[108,52,.12,.045,.20]},
  {name:'lab',hits:[['latch',0,.63],['metal',.27,.64]],noise:[.22,.09,1450,.075],motor:[92,175,.31,.10,.07]},
  {name:'warehouse',hits:[['wood',0,.86],['wood',.22,.70],['latch',.39,.63]],noise:[.20,.08,580,.08],motor:[72,45,.24,.09,.12]},
  {name:'construction',hits:[['stone',0,.86],['metal',.13,1],['metal',.27,.9],['wood',.45,.74]],noise:[.22,.10,1350,.12],motor:[105,60,.25,.075,.16]}
 ];
 const hqSoundAt=new Map();
 function hqSound(k){
  const m=/^hq(Open|Start|Done|Collect)([0-5])$/.exec(k);if(!m)return false;if(!enabled('sfx'))return true;
  const phase=m[1],p=hqSoundPlans[Number(m[2])],now=ctx.currentTime;
  if(now-(hqSoundAt.get(k)??-10)<.28)return true;hqSoundAt.set(k,now);
  if(phase==='Open'){hammer(p.hits[0][0],0,.43);return true}
  if(phase==='Collect'){hammer(p.hits[0][0],0,.52);hammer(p.hits.at(-1)[0],.13,.42);return true}
  const scale=phase==='Done'?.78:1;
  for(const [kind,at,v] of p.hits)hammer(kind,at,v*scale);
  if(phase==='Done')hammer('latch',p.hits.at(-1)[1]+.15,.46);
  return true;
 }
 const vehicleKeys=['engineScooter','engineMoped','engineLada','engineBenz','engineHeli'];
 const vehicleTuning=[[.92,1200],[1.08,1500],[.74,900],[.83,680],[.72,1500]];
 let vehicleLast=-10;
 function vehicleSound(k){
  const m=/^(ridePreview|rideStart|rideUpgrade|rideDone|travelRide)([0-4])$/.exec(k);if(k!=='missionEnter'&&k!=='fleetEnter'&&k!=='travelFoot'&&!m)return false;
  if(!enabled('sfx'))return true;
  const now=ctx.currentTime;if(now-vehicleLast<.18)return true;vehicleLast=now;
  if(k==='missionEnter'||k==='travelFoot'){forgePlay('walk',0,.20,{duration:.35,cutoff:1300});if(k==='missionEnter')forgePlay('walk',.24,.15,{duration:.30,cutoff:1300});return true}
  if(k==='fleetEnter'){hammer('latch',0,.44);return true}
  const i=Number(m[2]),phase=m[1],[rate,cutoff]=vehicleTuning[i];
  if(phase==='rideUpgrade'||phase==='rideDone'){hammer(i===0?'latch':'metal',0,.74);hammer(i===4?'latch':'metal',.19,.81);if(phase==='rideDone')hammer('latch',.37,.45);return true}
  forgePlay(vehicleKeys[i],0,phase==='travelRide'?.18:.20,{duration:phase==='ridePreview'?.65:1.05,cutoff,rate});return true;
 }
 function fx(k){
  if(!enabled('sfx'))return;
  if(k==='fight'){forgePlay('fight',0,.24,{duration:.32,cutoff:1150,rate:.76,dark:true});return;}
  if(k==='win'){victorySound();return;}if(['lose','loot3','loot4','loot5','gem','level'].includes(k)){sampleFx(k==='level'?'confirm':k);return;}
  if(hqSound(k)||mechanicalSound(k)||tactileSound(k)||vehicleSound(k))return;
  if(k==='heal'||k==='counter'){combatCue({kind:k});return}
  if(['hit','enemyHit','crit'].includes(k)){combatSample(k==='crit'?'heavyImpact':'blunt',0,false);return}
  if(interactionSound(k)||shrineSound(k))return;
  // Unknown events deliberately remain silent; no generic sample or alias fallback.
 }
 function victorySound(){sampleFx('win')}

 function subtitle(line){let el=document.getElementById('npcSubtitle');if(!el){el=document.createElement('div');el.id='npcSubtitle';el.setAttribute('role','status');document.body.appendChild(el)}el.hidden=!line;if(line){el.textContent=line.speaker+' · '+line.text;}}
 function stopVoice(){voiceSerial++;clearTimeout(voiceTimer);clearTimeout(subtitleTimer);activeKey=null;talking=false;subtitle(null);apply()}
 function voiceMode(mode){cfg.voiceMode=mode==='text'?'text':'cartoon';persist();stopVoice();}
 let textTimer=null;
 function npcText(k){if(activeKey==='level')return;let count=NPC_GROUPS[k];if(!count||document.hidden)return;let i=Math.floor(Math.random()*count);if(i===lastLine[k])i=(i+1)%count;lastLine[k]=i;let line=NPC_LINES[k+i];clearTimeout(textTimer);subtitle(line);textTimer=setTimeout(()=>subtitle(null),Math.min(6500,Math.max(2500,1000+line.text.length*45)));}
 function voice(k){if(NPC_GROUPS[k])npcText(k);}

 function set(k,v){if(!['music','sfx','voice'].includes(k))return;cfg[k]=Math.max(0,Math.min(100,Number(v)||0));persist();if(k==='voice'&&cfg.voice===0)stopVoice();apply();if(k==='music'){if(cfg.music===0){stopMusic();pending=null}else sync()}let out=document.getElementById('audioVal_'+k);if(out)out.textContent=cfg[k]+' %';}
 function toggle(){cfg.muted=!cfg.muted;persist();apply();if(cfg.muted){stopMusic();pending=null;stopVoice()}else unlock();statusUI()}
 document.addEventListener('click',e=>{let b=e.target.closest?.('button');if(!b||b.disabled)return;unlock();if(!b.closest('.audioPage')&&!b.closest('#nav')&&!b.closest('[data-control]')){if(b.matches('.slot,.kwLootCard'))fx('select');else if(b.matches('[aria-pressed],[role=switch]'))fx('toggle');else if(b.matches('[type=submit]'))fx('confirm');}},true);
 document.addEventListener('visibilitychange',()=>{if(document.hidden){stopMusic();pending=null;stopVoice();stopAmbient()}else{sync();syncAmbient()}});
 return {cfg,unlock,scene,fx,combatAttack,combatCue,magicProfile,voice,voiceMode,set,toggle,clearNpc:()=>{if(activeKey==='level')return;clearTimeout(textTimer);const el=document.getElementById("npcSubtitle");if(el)el.hidden=true;},status:()=>status,debug:()=>({state:ctx?.state,track:media?playlist[trackIndex]:null,desired,ambient:ambientVoice?.id||null,decoded:cache.size,sampleOnly:true,decodedSfx:forgeDecoded.size+mechanicalBuffers.size})};
})();
