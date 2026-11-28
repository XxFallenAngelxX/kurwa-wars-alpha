const AudioGame = (()=>{
 const defaults={music:35,sfx:65,voice:55,muted:false,voiceMode:"cartoon"};let cfg={...defaults};
 try{let x=JSON.parse(localStorage.getItem('kwars_audio_v1')||'{}');for(let k of ['music','sfx','voice'])if(Number.isFinite(x[k]))cfg[k]=Math.max(0,Math.min(100,x[k]));cfg.muted=x.muted===true;cfg.voiceMode=x.voiceMode==="text"?"text":"cartoon"}catch(e){}
 let ctx=null,master=null,musicGain=null,fxGain=null,voiceGain=null,noise=null,current=null,desired='garage',serial=0,voiceSerial=0,voiceSource=null,status='Tippe auf einen Button, um Audio zu aktivieren.';
 const cache=new Map();let talking=false,voiceTimer=null,subtitleTimer=null,activeKey=null;const lastLine={};
 function persist(){try{localStorage.setItem('kwars_audio_v1',JSON.stringify(cfg))}catch(e){}}
 function statusUI(){let el=document.getElementById('audioStatus');if(el)el.textContent=status;let b=document.getElementById('audioMute');if(b)b.textContent=cfg.muted?'Ton einschalten':'Alles stumm';}
 function init(){if(ctx)return true;try{const AC=window.AudioContext||window.webkitAudioContext;if(!AC)throw Error('Web Audio nicht unterstützt');ctx=new AC();master=ctx.createGain();musicGain=ctx.createGain();fxGain=ctx.createGain();voiceGain=ctx.createGain();let lim=ctx.createDynamicsCompressor();lim.threshold.value=-12;lim.knee.value=10;lim.ratio.value=6;for(let g of [musicGain,fxGain,voiceGain])g.connect(master);master.connect(lim);lim.connect(ctx.destination);noise=ctx.createBuffer(1,Math.floor(ctx.sampleRate*.35),ctx.sampleRate);let d=noise.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=Math.random()*2-1;apply();return true}catch(e){console.error('WebAudio init',e);ctx=null;status='Effekt-Engine: '+e.message;statusUI();return false}}
 function apply(){if(levelClip)levelClip.volume=cfg.muted?0:cfg.voice/100;if(media)media.volume=cfg.muted?0:cfg.music/100*.525*(talking?.52:1);if(!ctx)return;let t=ctx.currentTime;for(let [g,v] of [[master,cfg.muted?0:.9],[musicGain,cfg.music/100*.525*(talking?.52:1)],[fxGain,cfg.sfx/100*.7*(talking?.75:1)],[voiceGain,cfg.voice/100*.95]])g.gain.setTargetAtTime(v,t,.025);syncAmbient();}
 function unlock(){window.kwForgeAssets?.load().then(()=>forgeWarm());loadShoutManifest();try{speech?.getVoices?.()}catch(e){}sync(true);if(!init())return;const r=ctx.state==='running'?Promise.resolve():ctx.resume();r.then(()=>{syncAmbient();warmMechanical();window.kwForgeAssets?.load().then(()=>forgeWarm())}).catch(e=>{console.warn('SFX resume',e)});}
 function buffer(id){if(!cache.has(id)){let p=Promise.resolve().then(async()=>{await window.kwLoadHostAudio();let src=id.startsWith('m:')?(AUDIO_ASSETS.tracks[id.slice(2)]||AUDIO_ASSETS.tracks.garage):AUDIO_ASSETS.voices[id.slice(2)];let raw=atob(src.split(',')[1]),bytes=new Uint8Array(raw.length);for(let i=0;i<raw.length;i++)bytes[i]=raw.charCodeAt(i);return ctx.decodeAudioData(bytes.buffer)}).catch(e=>{cache.delete(id);throw e});cache.set(id,p)}return cache.get(id)}
 const playlist=["Kurwa Wars - Rise of the Underground.mp3","Kurwa Wars - Unnamed song.mp3"];
 let media=null,mediaNode=null,trackIndex=0,pending=null;
 function stopMusic(){if(media)media.pause();pending=null;}
 function sync(gesture=false){
  if(document.hidden||cfg.muted||!cfg.music){stopMusic();return}
  if(!media){
   media=new Audio();media.preload='none';
   media.volume=cfg.music/100*.525;
   media.addEventListener('ended',()=>{trackIndex=(trackIndex+1)%playlist.length;media.src='./assets/audio/music/'+encodeURIComponent(playlist[trackIndex]);sync()});
   media.addEventListener('error',()=>{status='Musikfehler '+(media.error?.code||'unbekannt');statusUI()});
   media.src='./assets/audio/music/'+encodeURIComponent(playlist[trackIndex]);
  }
  media.volume=cfg.music/100*.525*(talking?.52:1);if(!media.paused||pending)return;
  const attempt=media.play();pending=attempt;
  Promise.resolve(attempt).then(()=>{status='Musik: '+playlist[trackIndex].replace('.mp3','');statusUI()},()=>{status='Musik wartet auf Aktivierung.';statusUI()}).finally(()=>{if(pending===attempt)pending=null});
 }
 function scene(id){const next=Object.hasOwn(ambientProfiles,id)?id:'quiet';if(next==='fight'&&desired!=='fight'){lastCue.clear();cueWindow=-10;cueCount=0;passiveAt=-10;magicAt=-10}desired=next;sync();syncAmbient()}
 function enabled(k){return ctx&&ctx.state==='running'&&!document.hidden&&!cfg.muted&&cfg[k]>0}
 function tone(f,d,v=.18,type='sine',delay=0,end=f){if(!enabled('sfx'))return;let t=ctx.currentTime+delay,o=ctx.createOscillator(),g=ctx.createGain();o.type=type;o.frequency.setValueAtTime(f,t);o.frequency.exponentialRampToValueAtTime(Math.max(20,end),t+d);g.gain.setValueAtTime(.001,t);g.gain.linearRampToValueAtTime(v,t+.007);g.gain.exponentialRampToValueAtTime(.001,t+d);o.connect(g);g.connect(fxGain);o.start(t);o.stop(t+d+.01)}
 function hiss(d,v,filter=1200,delay=0){if(!enabled('sfx'))return;let t=ctx.currentTime+delay,n=ctx.createBufferSource(),g=ctx.createGain(),f=ctx.createBiquadFilter();n.buffer=noise;f.type='lowpass';f.frequency.value=filter;g.gain.setValueAtTime(v,t);g.gain.exponentialRampToValueAtTime(.001,t+d);n.connect(f);f.connect(g);g.connect(fxGain);n.start(t);n.stop(t+d)}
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
 const lastCue=new Map();let cueWindow=-10,cueCount=0,passiveAt=-10,magicAt=-10;
 function combatSample(key,delay,fast,scale=1){
  const p=combatMix[key];if(!p)return false;
  const [gain,cutoff,rate,duration]=p;
  return forgePlay(key,delay,gain*scale*(fast?.72:1),{duration:duration*(fast?.72:1),cutoff:cutoff*(fast?.9:1),rate,dark:true});
 }
 function combatAttack({sound,travel,crit,dodge,finisher,fast}){
  if(!enabled('sfx'))return;
  const delay=Math.max(0,Math.min(.25,(Number(travel)||0)/1000)),now=ctx.currentTime;
  if(dodge){combatSample('swing',0,fast);return}
  if(sound==='arcane'||sound==='energy'){
   // Basic cast uses a short, quiet slice, not the full proc sound every attack.
   if(now-magicAt>=(fast?.62:.38)){magicAt=now;combatSample(sound,0,fast)}
   return
  }
  const impact=sound==='metal'?'metal':sound==='projectile'?'projectile':sound==='rubber'?'rubber':crit||finisher?'heavyImpact':'blunt';
  const played=combatSample(impact,delay,fast,crit||finisher?1.10:1);
  // Use existing physical material samples while optional high-quality samples load.
  if(!played)mechanicalSample(sound==='metal'?'metal':sound==='rubber'?'soft':'stone',delay,(crit||finisher)?.22:.13,fast?.98:.86);
 }
 // Original recordings only, with separate repeat control for passive and rare effects.
 function magicProfile(kind,element){
  if(kind==='epic')return ({epicEcho:'time',epicReactor:'reactor',epicFate:'arcane',epicMirror:'glass',epicPhase:'phase',epicRewind:'time',epicSoul:'leech',epicDebt:'curse',epicEntropy:'cleanse',epicChain:'lightning',epicFreeze:'ice',epicStun:'stun',epicSlow:'time',epicSilence:'silence',epicCurse:'curse',epicPrayer:'holy',epicSanctuary:'heal',epicCleanse:'cleanse'})[element]||'arcane';
  if(kind==='proc'||kind==='dot')return ({fire:'fire',poison:'poison',frost:'ice',lightning:'lightning',holy:'holy',shadow:'curse',arcane:'arcane',bleed:'bleed'})[element]||'arcane';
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

 function melody(notes,step=.10,vol=.14,type='triangle'){notes.forEach((n,i)=>tone(440*2**((n-69)/12),step*1.6,vol,type,i*step));}
 const samplePools={"click":["click1.ogg","click2.ogg","mouseclick1.ogg"],"nav":["switch1.ogg","switch2.ogg","switch3.ogg"],"toggle":["switch_001.ogg","switch_002.ogg","switch_003.ogg"],"confirm":["switch4.ogg","switch5.ogg"],"cancel":["back_001.ogg","back_002.ogg"],"open":["open_001.ogg","open_002.ogg"],"close":["close_001.ogg","close_002.ogg"],"drop":["drop_001.ogg","drop_002.ogg"],"hit":["impactPunch_medium_001.ogg","impactPunch_medium_003.ogg"],"enemyHit":["impactSoft_heavy_001.ogg","impactSoft_heavy_003.ogg"],"crit":["impactPunch_heavy_001.ogg","impactPunch_heavy_003.ogg"],"equip":["impactMetal_light_001.ogg","impactMetal_light_003.ogg"],"build":["impactWood_heavy_001.ogg","impactWood_heavy_003.ogg"],"key":["switch6.ogg","switch7.ogg"],"counter":["impactGeneric_light_001.ogg","impactGeneric_light_003.ogg"]};
 const sampleCache=new Map(),lastSample=new Map(),lastFx=new Map();let activeSamples=0;
 function sampleBuffer(file){if(!sampleCache.has(file)){const p=fetch('./assets/audio/sfx/'+encodeURIComponent(file)).then(r=>{if(!r.ok)throw Error('SFX '+r.status);return r.arrayBuffer()}).then(b=>ctx.decodeAudioData(b)).catch(e=>{sampleCache.delete(file);throw e});sampleCache.set(file,p)}return sampleCache.get(file)}
 function sampleFx(k){if(tactileSound(k))return true;if(['heal','counter','hit','enemyHit','crit'].includes(k))return true;const pool=samplePools[k];if(!pool?.length)return false;const now=performance.now();if(now-(lastFx.get(k)||-1000)<45||activeSamples>=12)return true;lastFx.set(k,now);const options=pool.filter(f=>f!==lastSample.get(k));const file=(options.length?options:pool)[Math.floor(Math.random()*(options.length||pool.length))];lastSample.set(k,file);activeSamples++;sampleBuffer(file).then(buf=>{if(!enabled('sfx')||performance.now()-now>400){activeSamples--;return}const src=ctx.createBufferSource(),g=ctx.createGain();src.buffer=buf;src.playbackRate.value=.96+Math.random()*.08;g.gain.value=['click','nav','toggle','confirm','cancel'].includes(k)?.16:.38;const filter=ctx.createBiquadFilter();filter.type='lowpass';filter.frequency.value=['click','nav','toggle','confirm','cancel'].includes(k)?3200:8000;src.connect(filter);filter.connect(g);g.connect(fxGain);src.onended=()=>{activeSamples--;src.disconnect();filter.disconnect();g.disconnect()};src.start()}).catch(()=>{activeSamples--;if(enabled('sfx')&&performance.now()-now<400)syntheticFx(k)});return true}
 function shrineSound(k){
  const pitch=.97+Math.random()*.06;
  const n=(a,b,d,v=.08,type='sine',t=0)=>tone(a*pitch,d,v,type,t,b*pitch);
  switch(k){
   case'shrineOpen':n(240,115,.12,.09,'triangle');hiss(.07,.08,3600,.05);n(570,410,.12,.045,'sine',.06);break;
   case'shrineReturn':n(390,210,.15,.07,'triangle');hiss(.06,.05,2200);break;
   case'shrineLocked':n(130,75,.16,.11,'triangle');hiss(.045,.04,850);break;
   case'shrineOffer':n(190,65,.17,.14,'triangle');hiss(.12,.13,850,.035);for(let i=0;i<4;i++)n(100+i*46,260+i*40,.11,.045,'sine',.075+i*.058);break;
   case'shrineFlush':n(160,55,.28,.15,'triangle');hiss(.09,.10,3200);for(let i=0;i<4;i++){hiss(.28,.10-i*.013,1200-i*210,.10+i*.16);n(180+i*25,90+i*15,.16,.045,'sine',.12+i*.13)}[262,392,523,784].forEach((a,i)=>n(a,a*1.03,.24,.06,'sine',.48+i*.05));break;
   case'shrineCollect':n(270,95,.10,.09,'triangle');n(820,660,.15,.06,'triangle',.05);n(1150,1040,.16,.05,'sine',.12);break;
   case'shrineMagic':n(180,490,.23,.075);n(410,830,.20,.05,'triangle',.055);hiss(.14,.05,2400);break;
   case'shrineEnchant':case'shrineEpic':{
    const epic=k==='shrineEpic';n(100,240,.30,.11,'triangle');hiss(.19,.07,4400,.04);
    (epic?[262,392,523,659,784,1047]:[330,494,659]).forEach((a,i)=>n(a,a*.99,epic?.32:.20,epic?.075:.06,'sine',.09+i*.045));
    if(epic){n(92,47,.32,.10,'sine',.26);n(1568,1047,.34,.045,'triangle',.25)}break;
   }
  }
 }
 const forgeDecoded=new Map(),forgePending=new Map(),forgeLast=new Map(),forgeFailed=new Map(),forgeTimes=new Map();let forgeActive=0,forgeWarmJob=null;
 function forgeDecode(path){
  if(forgePending.has(path))return forgePending.get(path);if(!ctx||forgeDecoded.has(path)||forgePending.size>=8||Date.now()-(forgeFailed.get(path)||0)<30000)return Promise.resolve();
  const job=fetch('./'+path).then(r=>{if(!r.ok)throw Error('Optional sound '+r.status);return r.arrayBuffer()}).then(b=>ctx.decodeAudioData(b)).then(b=>{if(forgeDecoded.size>=96)forgeDecoded.delete(forgeDecoded.keys().next().value);forgeDecoded.set(path,b)}).catch(()=>forgeFailed.set(path,Date.now())).finally(()=>forgePending.delete(path));forgePending.set(path,job);return job;
 }
 function forgeWarm(){if(!ctx||forgeWarmJob)return forgeWarmJob;const keys=['blunt','heavyImpact','metal','rubber','projectile','counter','stun','glass','double','bleed','arcane','heal','regen','ice','lightning','fire','ward','revive','curse','leech','holy','phase','time','cleanse','silence','recoup','poison','reactor','energy','flush','shrineMagic','shrineEnchant','shrineEpic','fusionStart','fusionCollect','portalOpen','portalClose','engineScooter','engineMoped','engineLada','engineBenz','engineHeli','walk','scooterRattle','magicHum','loot3','loot4','loot5','gem'];const paths=[...new Set(keys.flatMap(k=>(window.kwForgeAssets?.audioFiles(k)||[]).slice(0,2)))];let index=0;forgeWarmJob=Promise.all(Array.from({length:2},async()=>{while(index<paths.length){await forgeDecode(paths[index++]);await new Promise(resolve=>setTimeout(resolve,0))}})).finally(()=>{forgeWarmJob=null;syncAmbient()});return forgeWarmJob}
 function forgePlay(key,delay=0,volume=.22,options={}){
  if(!enabled('sfx')||forgeActive>=8)return false;
  const paths=window.kwForgeAssets?.audioFiles(key)||[];if(!paths.length)return false;
  const allReady=paths.filter(p=>forgeDecoded.has(p)),preferred=allReady.filter(p=>p.startsWith('assets/audio/production/')),extended=allReady.filter(p=>p.startsWith('assets/audio/extended/')),ready=preferred.length?preferred:extended.length?extended:allReady,choices=ready.filter(p=>p!==forgeLast.get(key));
  const pool=choices.length?choices:ready;const next=paths.find(p=>!forgeDecoded.has(p)&&!forgePending.has(p));if(next&&forgePending.size<8)forgeDecode(next);
  if(!pool.length)return false;
  const now=ctx.currentTime+Math.max(0,delay),last=forgeTimes.get(key)??-10;if(Math.abs(now-last)<.045)return true;forgeTimes.set(key,now);
  const path=pool[Math.floor(Math.random()*pool.length)],buffer=forgeDecoded.get(path),src=ctx.createBufferSource(),g=ctx.createGain(),filter=ctx.createBiquadFilter();forgeLast.set(key,path);
  src.buffer=buffer;src.playbackRate.value=(options.rate||1)*(.96+Math.random()*.08);filter.type='lowpass';filter.frequency.value=options.cutoff||4200;filter.Q.value=.55;const duration=Math.min(buffer.duration/src.playbackRate.value,options.duration||(volume<=.13?.55:1.65));g.gain.setValueAtTime(volume,now);g.gain.setValueAtTime(volume,now+Math.max(0,duration-.055));g.gain.linearRampToValueAtTime(0,now+duration);src.connect(filter);let shelf=null;if(options.dark){shelf=ctx.createBiquadFilter();shelf.type='highshelf';shelf.frequency.value=1000;shelf.gain.value=-9;filter.connect(shelf);shelf.connect(g)}else filter.connect(g);g.connect(fxGain);forgeActive++;src.onended=()=>{forgeActive--;src.disconnect();filter.disconnect();shelf?.disconnect();g.disconnect()};src.start(now);src.stop(now+duration+.005);return true;
 }
 // Quiet, procedural location ambience; one loop and two low-level tones, crossfaded on location changes.
 const ambientProfiles={
 garage:[240,.12,50,.018,.21,.018],workshop:[420,.12,80,.022,.62,.025],factory:[300,.13,62,.022,.85,.025],
 warehouse:[180,.065,49,.009,.16,.012],mine:[480,.105,46,.018,.13,.026],scrap:[720,.095,57,.008,.38,.018],
 shrine:[370,.085,86,.014,.29,.023],magic:[900,.06,130,.012,.31,.012],motor:[210,.13,76,.028,1.1,.021],
 travel:[850,.095,44,.007,.18,.025],night:[1100,.06,47,.007,.12,.012],dungeon:[245,.105,38,.014,.095,.026],
 arena:[650,.055,61,.008,.39,.013],fight:[155,.025,43,.006,.24,.006],victory:[0,0,0,0,0,0],
 travelFoot:[850,.075,44,.004,.18,.02],travelScooter:[0,0,0,0,0,0],travelMoped:[0,0,0,0,0,0],travelLada:[0,0,0,0,0,0],travelBenz:[0,0,0,0,0,0],travelHeli:[0,0,0,0,0,0],market:[620,.055,64,.008,.32,.012],kiosk:[330,.075,52,.013,.25,.013],quiet:[0,0,0,0,0,0]
 };
 let ambientVoice=null,ambientBuffer=null;
 function stopAmbient(){
  if(!ambientVoice||!ctx)return;const old=ambientVoice;ambientVoice=null;const t=ctx.currentTime;
  old.mix.gain.cancelScheduledValues(t);old.mix.gain.setTargetAtTime(0,t,.055);
  for(const src of old.sources)try{src.stop(t+.35)}catch{}
 }
 function syncVehicleAmbient(){
  if(ambientVoice?.id===desired)return;stopAmbient();
  const i=['travelScooter','travelMoped','travelLada','travelBenz','travelHeli'].indexOf(desired),key=vehicleKeys[i],paths=window.kwForgeAssets?.audioFiles(key)||[],path=paths.find(p=>forgeDecoded.has(p));
  if(!path){if(paths[0])forgeDecode(paths[0]);return}
  const src=ctx.createBufferSource(),filter=ctx.createBiquadFilter(),mix=ctx.createGain(),t=ctx.currentTime,[rate,cutoff]=vehicleTuning[i];
  src.buffer=forgeDecoded.get(path);src.loop=true;src.loopStart=Math.min(.18,src.buffer.duration*.12);src.loopEnd=src.buffer.duration-Math.min(.18,src.buffer.duration*.12);src.playbackRate.value=rate;
  filter.type='lowpass';filter.frequency.value=cutoff;filter.Q.value=.55;src.connect(filter);filter.connect(mix);mix.connect(fxGain);mix.gain.setValueAtTime(0,t);mix.gain.linearRampToValueAtTime(.13,t+.45);
  src.onended=()=>{src.disconnect();filter.disconnect();mix.disconnect()};src.start(t);ambientVoice={id:desired,mix,sources:[src]};
 }
 function syncAmbient(){
  if(!ctx)return;const p=ambientProfiles[desired]||ambientProfiles.quiet;
  if(enabled('sfx')&&/^travel(Scooter|Moped|Lada|Benz|Heli)$/.test(desired)){syncVehicleAmbient();return}
  if(!enabled('sfx')||!p[0]){stopAmbient();return}
  if(ambientVoice?.id===desired)return;stopAmbient();
  if(!ambientBuffer){ambientBuffer=ctx.createBuffer(1,Math.floor(ctx.sampleRate*4),ctx.sampleRate);const data=ambientBuffer.getChannelData(0);let prev=0;for(let i=0;i<data.length;i++){prev=.72*prev+.28*(Math.random()*2-1);data[i]=prev*Math.min(1,i/128,(data.length-1-i)/128)}}
  const t=ctx.currentTime,mix=ctx.createGain(),src=ctx.createBufferSource(),filter=ctx.createBiquadFilter(),bed=ctx.createGain(),hum=ctx.createOscillator(),humGain=ctx.createGain(),lfo=ctx.createOscillator(),mod=ctx.createGain();
  src.buffer=ambientBuffer;src.loop=true;filter.type='lowpass';filter.frequency.value=p[0];filter.Q.value=.65;
  bed.gain.value=p[1];hum.type='sine';hum.frequency.value=p[2];humGain.gain.value=p[3];lfo.frequency.value=p[4];mod.gain.value=p[5];
  src.connect(filter);filter.connect(bed);bed.connect(mix);hum.connect(humGain);humGain.connect(mix);lfo.connect(mod);mod.connect(bed.gain);mix.connect(fxGain);
  mix.gain.setValueAtTime(0,t);mix.gain.linearRampToValueAtTime(.65,t+.35);
  const sources=[src,hum,lfo];src.onended=()=>{for(const n of [src,filter,bed,hum,humGain,lfo,mod,mix])try{n.disconnect()}catch{}};
  src.start(t);hum.start(t);lfo.start(t);ambientVoice={id:desired,mix,sources};
 }
 // Actual bundled material samples, predecoded once per audio session.
 const mechanicalFiles={metal:['impactMetal_heavy_001.ogg','impactMetal_heavy_003.ogg','impactPlate_heavy_002.ogg'],wood:['impactWood_heavy_001.ogg','impactWood_heavy_003.ogg'],stone:['impactMining_001.ogg','impactMining_003.ogg'],latch:['impactTin_medium_001.ogg','impactMetal_medium_002.ogg'],soft:['impactSoft_medium_001.ogg','impactPunch_medium_003.ogg']};
 const mechanicalBuffers=new Map(),mechanicalLast=new Map(),mechanicalAt=new Map();let mechanicalWarmed=false,mechanicalActive=0;
 function warmMechanical(){
  if(mechanicalWarmed||!ctx)return;mechanicalWarmed=true;
  for(const file of Object.values(mechanicalFiles).flat())sampleBuffer(file).then(buf=>mechanicalBuffers.set(file,buf)).catch(()=>{});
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
 function hammer(kind,at=0,strength=1){
  const pitch=.94+Math.random()*.12,sampled=mechanicalSample(kind,at,.37*strength);
  tone(125*pitch,.115,.19*strength*(sampled?.42:1),'triangle',at,54*pitch);
  hiss(.042,.14*strength*(sampled?.40:1),kind==='wood'?900:1900,at);
  if(!sampled&&kind==='metal'){tone(280*pitch,.12,.07*strength,'triangle',at+.004,245*pitch);tone(463*pitch,.075,.035*strength,'sine',at+.005,428*pitch)}
 }
 function mechanicalSound(k){
  if(!['upgrade','training','build','constructionDone','productionStart','productionCollect','buildingOpen','refill','snackRefill','mining','scrapSearch'].includes(k))return false;
  if(!enabled('sfx'))return true;
  const now=ctx.currentTime,last=mechanicalAt.get(k)??-10;if(now-last<(k==='training'?.14:.36))return true;mechanicalAt.set(k,now);
  const n=(f,end,d,v,type='triangle',delay=0)=>tone(f,d,v,type,delay,end);
  switch(k){
   case'upgrade':case'training':hammer('metal',0,.83);hammer('metal',.125,.62);break;
   case'build':hammer('wood',0,.85);hammer('metal',.16,.96);hammer('metal',.33,.83);break;
   case'constructionDone':hammer('metal',0,.75);hammer('metal',.14,1);hammer('latch',.32,.64);break;
   case'productionStart':hammer('latch',0,.66);n(78,132,.32,.11,'triangle',.065);hiss(.18,.085,780,.095);hammer('metal',.27,.72);break;
   case'productionCollect':hammer('wood',0,.62);hammer('latch',.11,.56);break;
   case'buildingOpen':hammer('latch',0,.64);hiss(.18,.065,580,.035);hammer('metal',.20,.46);break;
   case'mining':hammer('stone',0,.9);hammer('stone',.19,.65);break;
   case'scrapSearch':hammer('latch',0,.64);hiss(.19,.095,1400,.035);hammer('metal',.17,.58);break;
   case'refill':case'snackRefill':{
    // Bottle/can opening, pressure release, irregular liquid gurgle, and a closing click; no musical chime.
    const full=k==='refill',count=full?5:3;
    hammer('latch',0,.45);hiss(.24,.16,1650,.035);n(160,62,.20,.11,'triangle',.045);
    for(let i=0;i<count;i++){const at=.13+i*.09+(Math.random()-.5)*.024,p=120+Math.random()*85;n(p,p*.52,.09,.085,'sine',at);hiss(.065,.055,700,at)}
    hammer('soft',.15+count*.09,.52);break;
   }
  }return true;
 }
 function interactionSound(k){
  if(mechanicalSound(k))return true;
  const n=(f,end,d,v=.07,type='sine',delay=0)=>tone(f,d,v,type,delay,end);
  switch(k){
   case'fusionStart':n(140,680,.30,.07,'sine');n(440,1120,.22,.045,'triangle',.06);hiss(.12,.05,4300);break;
   case'fusionCollect':chimeInteraction();break;
   case'expeditionStart':n(110,280,.24,.09,'triangle');hiss(.20,.05,1000,.06);n(310,470,.15,.04,'sine',.14);break;
   default:return false;
  }return true;
 }
 function chimeInteraction(){[440,660,880].forEach((n,i)=>tone(n,.18,.06,'sine',i*.045,n*1.02))}
 // Everyday UI feedback is deliberately dry and low-pitched, separate from magical rewards.
 const tactileProfiles={
  click:[105,58,.035,.048,650],select:[148,78,.048,.07,850],nav:[120,65,.065,.07,800],
  toggle:[145,80,.045,.065,850],confirm:[150,83,.065,.085,950],cancel:[110,53,.06,.065,650],
  open:[130,62,.10,.085,850],close:[115,50,.075,.08,700],equip:[160,72,.09,.10,1100],
  drop:[125,56,.085,.09,700],cash:[155,76,.075,.075,1000],key:[160,80,.095,.09,1100],
  loot0:[115,54,.055,.07,650],loot1:[130,65,.07,.08,750],loot2:[150,70,.085,.09,900],
  reroll:[125,65,.10,.075,900],badge:[150,75,.075,.085,850],
  shrineOpen:[135,60,.10,.085,900],shrineReturn:[110,55,.08,.07,750],shrineLocked:[85,40,.09,.085,600],
  shrineCollect:[130,65,.08,.08,850],npc:[105,66,.04,.035,600],safe:[105,50,.12,.09,850]
 };
 let lastTactile=-10;
 function tactileSound(k){
  if(!Object.hasOwn(tactileProfiles,k))return false;if(!enabled('sfx'))return true;
  const now=ctx.currentTime;if(now-lastTactile<.065)return true;lastTactile=now;
  const [start,end,d,gain,cutoff]=tactileProfiles[k],pitch=.94+Math.random()*.12;
  tone(start*pitch,d,gain,'triangle',0,end*pitch);hiss(Math.min(.055,d),gain*.68,cutoff);
  if(['equip','key','safe','open','shrineOpen'].includes(k)){tone(88,.06,gain*.44,'sine',.065,42);hiss(.025,gain*.36,700,.065)}
  if(k==='cash'||k==='reroll'){hiss(.035,gain*.45,cutoff,.055);tone(105,.045,gain*.50,'triangle',.055,55)}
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
  if(phase==='Open'){hammer(p.hits[0][0],0,.43);hiss(.10,.052,p.noise[2],.035);return true}
  if(phase==='Collect'){hammer(p.hits[0][0],0,.52);hammer(p.hits.at(-1)[0],.13,.42);return true}
  const scale=phase==='Done'?.78:1;
  for(const [kind,at,v] of p.hits)hammer(kind,at,v*scale);
  const [d,g,cut,t]=p.noise;hiss(d,g*scale,cut,t);
  const [start,end,dur,vol,delay]=p.motor;tone(start,dur,vol*scale,'triangle',delay,end);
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
  const played=forgePlay(vehicleKeys[i],0,phase==='travelRide'?.23:.25,{duration:phase==='ridePreview'?.65:1.35,cutoff,rate});
  if(!played&&i===0)forgePlay('scooterRattle',0,.20,{duration:.3,cutoff:1100,rate:.8});return true;
 }
 function fx(k){if(!enabled('sfx'))return;if(k==='win'){victorySound();return;}if(hqSound(k))return;if(mechanicalSound(k))return;if(tactileSound(k))return;if(vehicleSound(k))return;if(k==='heal'||k==='counter'){combatCue({kind:k});return}if(['hit','enemyHit','crit'].includes(k)){combatSample(k==='crit'?'heavyImpact':'blunt',0,false);return}if(['shrineMagic','shrineEnchant','shrineEpic','fusionStart','fusionCollect','portalOpen','portalClose','gem','loot3','loot4','loot5'].includes(k)){forgePlay(k,0,.30,{duration:2.6,cutoff:4400,rate:.94});return}if(k==='shrineFlush')forgePlay('shrineBubbles',.16,.20);const sampled=forgePlay(k,0,/^(click|nav|toggle|confirm|cancel|open|close)$/.test(k)?.16:.23);if(sampled&&!k.startsWith('shrine'))return;if(interactionSound(k))return;if(sampled&&['shrineOpen','shrineReturn','shrineLocked','shrineMagic','shrineEnchant','shrineEpic'].includes(k))return;if(k==='npc'){tone(340,.09,.025,'sine',0,460);return}if(k==='portalOpen'||k==='portalClose'){tone(k==='portalOpen'?220:680,.25,.08,'sine',0,k==='portalOpen'?680:220);return}if(k==='safe'){tone(145,.14,.11,'triangle',0,70);hiss(.08,.09,1900,.10);tone(490,.18,.06,'sine',.14,740);return}if(/^shrine(?:Open|Return|Locked|Offer|Flush|Collect|Magic|Enchant|Epic)$/.test(k)){shrineSound(k);return}if(!sampleFx(k))syntheticFx(k)}
 function victorySound(){if(!forgePlay('metal',0,.085,{duration:.34,cutoff:850,rate:.76,dark:true}))hiss(.09,.035,450);tone(90,.22,.075,'sine',0,48);melody([43,48,52],.115,.065,'sine');}
 function syntheticFx(k){if(!enabled('sfx'))return;if(tactileSound(k))return;if(['heal','counter','hit','enemyHit','crit'].includes(k))return;switch(k){case'open':case'close':tone(k==='open'?230:400,.1,.06,'triangle',0,k==='open'?400:230);break;case'click':tone(190,.045,.055,'triangle',0,110);hiss(.025,.025,1800);break;case'nav':tone(150,.075,.07,'sine',0,240);tone(300,.045,.025,'triangle',.025,180);break;case'toggle':tone(220,.06,.065,'triangle',0,330);break;case'confirm':melody([48,55,60],.055,.08,'triangle');break;case'cancel':tone(240,.09,.07,'triangle',0,100);break;case'hit':hiss(.075,.12,1700);tone(175,.11,.15,'triangle',0,65);tone(510,.045,.04,'sine',.015,200);break;case'enemyHit':hiss(.13,.14,650);tone(95,.12,.18,'sine',0,42);break;case'crit':hiss(.15,.17,4200);tone(65,.23,.13,'sine',0,34);tone(230,.20,.18,'sawtooth',0,75);tone(800,.12,.09,'triangle',.02,460);break;case'heal':melody([72,76,79],.045,.045,'sine');break;case'counter':tone(390,.075,.09,'triangle',0,160);break;case'fight':melody([45,45,52,57],.12,.16,'triangle');break;case'win':victorySound();break;case'lose':melody([57,53,48,43],.16,.15);break;case'cash':hiss(.045,.045,4800);melody([48,55,60],.055,.065,'triangle');break;case'equip':tone(270,.12,.14,'triangle',0,420);tone(640,.12,.08,'sine',.05);break;case'upgrade':case'training':case'constructionDone':mechanicalSound(k);break;case'build':hiss(.1,.13,900);tone(105,.12,.13,'triangle');tone(150,.12,.1,'triangle',.14);break;case'key':melody([72,76,79,84],.075,.13);break;case'gem':melody([81,85,88],.08,.10,'sine');break;case'loot0':case'loot1':melody([69,74],.075,.10);break;case'loot2':melody([67,71,74],.09,.12);break;case'loot3':melody([65,69,72,77],.12,.14);break;case'loot5':melody([48,55,60,64,67,72,79],.105,.13,'triangle');melody([60,64,67,72,76,84],.13,.08,'sine');break;case'loot4':for(let i=0;i<3;i++)melody([[60,64,67,72,76],[67,71,74,79,84],[72,76,79,84,88]][i],.12,.08,'sine');break;case'level':tone(85,.17,.12,'sine',0,45);hiss(.065,.035,1600);tone(330,.12,.045,'triangle',.07,220);break;case'badge':melody([72,76,79,83],.11,.10);break;case'travel':tone(170,.25,.13,'triangle',0,250);hiss(.15,.08,1800,.12);break;case'refill':case'snackRefill':mechanicalSound(k);break;case'shrine':tone(180,.4,.12,'sine',0,45);hiss(.38,.10,600);melody([48,55,60,67],.12,.07);break;case'reroll':hiss(.2,.11,3600);melody([60,65,71],.07,.12);break;}}
 function subtitle(line){let el=document.getElementById('npcSubtitle');if(!el){el=document.createElement('div');el.id='npcSubtitle';el.setAttribute('role','status');document.body.appendChild(el)}el.hidden=!line;if(line){el.textContent=line.speaker+' · '+line.text;}}
 function stopVoice(){voiceSerial++;if(levelClip){levelClip.onended=null;levelClip.onerror=null;levelClip.pause();levelClip=null;}if(levelSpeech){levelSpeech.onend=null;levelSpeech.onerror=null;levelSpeech=null;try{speech?.cancel()}catch(e){}}clearTimeout(voiceTimer);clearTimeout(subtitleTimer);if(voiceSource){let old=voiceSource;voiceSource=null;try{old.onended=null;old.stop()}catch(e){}}activeKey=null;talking=false;subtitle(null);apply()}
 function voiceMode(mode){cfg.voiceMode=mode==='text'?'text':'cartoon';persist();stopVoice();}
 let textTimer=null;
 function npcText(k){if(activeKey==='level')return;let count=NPC_GROUPS[k];if(!count||document.hidden)return;let i=Math.floor(Math.random()*count);if(i===lastLine[k])i=(i+1)%count;lastLine[k]=i;let line=NPC_LINES[k+i];clearTimeout(textTimer);subtitle(line);textTimer=setTimeout(()=>subtitle(null),Math.min(6500,Math.max(2500,1000+line.text.length*45)));}
 const levelLines=[["Опа! Новый уровень! Даже Лада завелась с первого раза.","Opa! Neues Level! Sogar der Lada ist beim ersten Versuch angesprungen."],["Опа! Плюс уровень! Бабушка, прячь компот!","Opa! Ein Level mehr! Babuschka, versteck das Kompott!"],["Опа, брат! Теперь ты официально профессор гаражных наук.","Opa, Bruder! Jetzt bist du offiziell Professor der Garagenwissenschaften."],["Опа! Уровень вырос, а зарплата опять заблудилась.","Opa! Das Level steigt, das Gehalt hat sich wieder verlaufen."],["Опа! Новый уровень! Борщ сам себя не сварит.","Opa! Neues Level! Der Borschtsch kocht sich nicht von allein."],["Опа, красавчик! Даже кот требует автограф.","Opa, du Legende! Sogar die Katze will ein Autogramm."],["Опа! Плюс уровень! Чайник в шоке, холодильник аплодирует.","Opa! Ein Level mehr! Der Wasserkocher ist geschockt, der Kühlschrank applaudiert."],["Опа! Новый уровень! Ковёр на стене тобой гордится.","Opa! Neues Level! Der Teppich an der Wand ist stolz auf dich."],["Опа, братан! Космос подождёт, сначала починим табуретку.","Opa, Bruder! Der Weltraum kann warten, erst reparieren wir den Hocker."],["Опа! Новый уровень! Голуби во дворе уже в курсе.","Opa! Neues Level! Die Tauben im Hinterhof wissen schon Bescheid."],["Опа! Прокачался! Теперь даже домофон говорит с уважением.","Opa! Aufgestiegen! Jetzt spricht sogar die Gegensprechanlage respektvoll mit dir."],["Опа! Новый уровень! Дед достал праздничные тапочки.","Opa! Neues Level! Opa hat die Festtagslatschen ausgepackt."],["Опа, брат! Ещё чуть-чуть, и тебя пустят к главному самовару.","Opa, Bruder! Noch ein bisschen und du darfst an den großen Samowar."],["Опа! Плюс уровень! Три банки огурцов в твою честь.","Opa! Ein Level mehr! Drei Gläser Gurken zu deinen Ehren."],["Опа! Новый уровень! Даже лифт сегодня работает.","Opa! Neues Level! Heute funktioniert sogar der Aufzug."],["Опа! Вот это поворот! Уровень новый, носки старые.","Opa! Was für eine Wendung! Neues Level, alte Socken."],["Опа! Новый уровень! Гаражный совет одобряет.","Opa! Neues Level! Der Garagenrat hat zugestimmt."],["Опа, брат! Теперь ты начальник по чрезвычайным пельменям.","Opa, Bruder! Jetzt bist du Chef für Pelmeni-Notfälle."],["Опа! Новый уровень! Магнит на холодильнике повысили в звании.","Opa! Neues Level! Der Kühlschrankmagnet wurde befördert."],["Опа! Плюс уровень! Вселенная держится на изоленте.","Opa! Ein Level mehr! Das Universum hält mit Isolierband zusammen."]];
 const levelShouts=["Опа!","О-па!","Чики-брики!","Опа! Чики-брики!","Чики-брики, брат!","Хопа!","Красавчик!","Заебись!","Чётко!","Охуенно!","Кайф!","Ништяк!","Во, братан!","От души!"];
 let levelBag=[],lastLevel=-1,levelSpeech=null,levelClip=null,voiceManifest=null,lastShout=-1;
 function loadShoutManifest(){if(!voiceManifest)voiceManifest=fetch('./assets/audio/voice/shouts-v3/manifest.json',{cache:'no-cache'}).then(r=>{if(!r.ok)throw Error('manifest');return r.json()}).catch(()=>{voiceManifest=null;return null});return voiceManifest;}
 const speech=window.speechSynthesis;
 function russianVoice(){const voices=speech?.getVoices?.()||[];return voices.filter(v=>/^ru(?:[-_]|$)/i.test(v.lang)).sort((a,b)=>voiceScore(b)-voiceScore(a))[0]}
 function voiceScore(v){return (v.localService?5:0)+(/dmitry|dmitri|pavel|male|максим|дмитрий|павел|maxim/i.test(v.name)&&!/female/i.test(v.name)?10:0)+(/natural|neural|enhanced/i.test(v.name)?4:0)}
 function nextLevelLine(){if(!levelBag.length){levelBag=levelLines.map((_,i)=>i);for(let i=levelBag.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[levelBag[i],levelBag[j]]=[levelBag[j],levelBag[i]]}if(levelBag[levelBag.length-1]===lastLevel){[levelBag[0],levelBag[levelBag.length-1]]=[levelBag[levelBag.length-1],levelBag[0]]}}lastLevel=levelBag.pop();return levelLines[lastLevel]}
 async function levelVoice(){if(document.hidden)return;stopVoice();clearTimeout(textTimer);const [ru,de]=nextLevelLine();const seq=voiceSerial;activeKey='level';subtitle({speaker:'Гараж FM',text:document.documentElement.lang==='de'?de:ru});const duration=Math.max(4000,ru.length*75);const finish=()=>{if(seq!==voiceSerial)return;talking=false;levelSpeech=null;levelClip=null;apply();clearTimeout(voiceTimer)};subtitleTimer=setTimeout(()=>{if(seq===voiceSerial){subtitle(null);if(!levelSpeech)activeKey=null}},duration+1500);
 if(cfg.voiceMode==='text'||cfg.muted||!cfg.voice)return;
 const choices=levelShouts.map((_,i)=>i).filter(i=>i!==lastShout);const index=choices[Math.floor(Math.random()*choices.length)];lastShout=index;const shout=levelShouts[index];
 try{const manifest=await loadShoutManifest();if(seq!==voiceSerial)return;if(manifest?.lines?.[index]===shout){const clip=new Audio('./assets/audio/voice/shouts-v3/'+String(index).padStart(2,'0')+'.mp3');levelClip=clip;clip.volume=cfg.voice/100;clip.onended=finish;await clip.play();if(seq!==voiceSerial){clip.pause();return}talking=true;apply();clip.onerror=finish;voiceTimer=setTimeout(()=>{clip.pause();finish()},3500);return}}catch(e){if(seq!==voiceSerial)return;if(levelClip){levelClip.pause();levelClip=null;}}
 const v=russianVoice();if(!speech||!window.SpeechSynthesisUtterance||!v){console.warn('Level-up: no Russian speech voice available');return}
 try{const u=new SpeechSynthesisUtterance(shout);levelSpeech=u;u.voice=v;u.lang=v.lang;u.rate=/чики-брики/i.test(shout)?1.3:1.12;u.pitch=.94;u.volume=cfg.voice/100;u.onstart=()=>{if(seq===voiceSerial){talking=true;apply()}};u.onend=finish;u.onerror=finish;voiceTimer=setTimeout(()=>{if(seq===voiceSerial){speech.cancel();finish()}},3500);speech.speak(u)}catch(e){finish();console.warn('Level-up speech',e)}
 }
 function voice(k){if(k==='level'){levelVoice();return}if(NPC_GROUPS[k])npcText(k);}

 function set(k,v){if(!['music','sfx','voice'].includes(k))return;cfg[k]=Math.max(0,Math.min(100,Number(v)||0));persist();if(k==='voice'&&cfg.voice===0)stopVoice();apply();if(k==='music'){if(cfg.music===0){stopMusic();pending=null}else sync()}let out=document.getElementById('audioVal_'+k);if(out)out.textContent=cfg[k]+' %';}
 function toggle(){cfg.muted=!cfg.muted;persist();apply();if(cfg.muted){stopMusic();pending=null;stopVoice()}else unlock();statusUI()}
 document.addEventListener('click',e=>{let b=e.target.closest?.('button');if(!b||b.disabled)return;unlock();if(!b.closest('.audioPage')&&!b.closest('#nav')&&!b.closest('[data-control]'))fx(b.matches('.slot,.kwLootCard')?'select':b.matches('[aria-pressed],[role=switch]')?'toggle':b.matches('[type=submit]')?'confirm':'click');},true);
 document.addEventListener('visibilitychange',()=>{if(document.hidden){stopMusic();pending=null;stopVoice();stopAmbient()}else{sync();syncAmbient()}});
 return {cfg,unlock,scene,fx,combatAttack,combatCue,magicProfile,voice,voiceMode,set,toggle,clearNpc:()=>{if(activeKey==='level')return;clearTimeout(textTimer);const el=document.getElementById("npcSubtitle");if(el)el.hidden=true;},status:()=>status,debug:()=>({state:ctx?.state,track:media?playlist[trackIndex]:null,desired,ambient:ambientVoice?.id||null,decoded:cache.size})};
})();
