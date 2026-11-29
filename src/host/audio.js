const AudioGame = (() => {
 const {cues,music} = KW_AUDIO_BANK;
 const profiles = Object.values(cues);
 const warmPaths = [...new Set([...profiles.map(c => c.files[0]),...profiles.flatMap(c => c.files)])];
 const settingsKey = 'kwars_audio_v1';
 const volume = value => Math.max(0,Math.min(100,Number(value)||0));
 const cfg = {music:0,sfx:65,muted:false};
 try {
  const saved = JSON.parse(localStorage.getItem(settingsKey)||'{}');
  for (const key of ['music','sfx']) if (Number.isFinite(saved?.[key])) cfg[key] = volume(saved[key]);
  cfg.muted = saved?.muted === true;
 } catch {}

 const buffers = new Map(), failed = new Map(), pending = new Map();
 const voices = new Set(), lastTake = new Map(), lastCue = new Map();
 let ctx, effects, activation, warmup, media, musicRequest, track = 0;
 let sceneId = '', encounter = '', playbackCycle = 0, combatCycle = 0;
 let status = 'Tippe auf einen Button, um Audio zu aktivieren.';

 function setStatus(text) {
  status = text;
  const label = document.getElementById('audioStatus');
  if (label) label.textContent = text;
  const mute = document.getElementById('audioMute');
  if (mute) mute.textContent = cfg.muted ? 'Ton einschalten' : 'Alles stumm';
 }

 function applyVolume() {
  if (media) media.volume = cfg.music/100*(sceneId==='fight' ? .12 : .23);
  if (effects) effects.gain.setTargetAtTime(cfg.muted ? 0 : cfg.sfx/100*.8,ctx.currentTime,.02);
 }

 function syncMusic() {
  if (document.hidden || cfg.muted || !cfg.music) {
   media?.pause();
   musicRequest = null;
   return;
  }
  if (!media) {
   media = new Audio();
   media.preload = 'none';
   media.src = encodeURI(music[track]);
   media.addEventListener('ended',() => {
    track = (track+1)%music.length;
    media.src = encodeURI(music[track]);
    syncMusic();
   });
  }
  applyVolume();
  if (!media.paused || musicRequest) return;
  const attempt = Promise.resolve(media.play()).catch(() => {});
  musicRequest = attempt;
  attempt.finally(() => { if (musicRequest===attempt) musicRequest = null; });
 }

 function load(file) {
  if (buffers.has(file)) return Promise.resolve(buffers.get(file));
  if (pending.has(file)) return pending.get(file);
  if (Date.now() < (failed.get(file)??0)) return Promise.resolve();
  const job = fetch('./'+file,{signal:AbortSignal.timeout?.(8000)})
   .then(response => {
    if (!response.ok) throw Error('SFX '+response.status);
    return response.arrayBuffer();
   })
   .then(bytes => ctx.decodeAudioData(bytes))
   .then(buffer => {
    failed.delete(file);
    buffers.set(file,buffer);
    return buffer;
   })
   .catch(() => { failed.set(file,Date.now()+30000); })
   .finally(() => pending.delete(file));
  pending.set(file,job);
  return job;
 }

 function warm() {
  if (warmup || buffers.size===warmPaths.length || cfg.muted || !cfg.sfx) return;
  let index = 0;
  const worker = async () => {
   while (index < warmPaths.length && !document.hidden && !cfg.muted && cfg.sfx) await load(warmPaths[index++]);
  };
  warmup = Promise.all([worker(),worker(),worker()]).finally(() => { warmup = null; });
 }

 function unlock() {
  syncMusic();
  if (cfg.muted || !cfg.sfx || document.hidden) return;
  if (!ctx) {
   try {
    const Context = window.AudioContext || window.webkitAudioContext;
    ctx = new Context();
    effects = ctx.createGain();
    const limiter = ctx.createDynamicsCompressor();
    limiter.threshold.value = -15;
    limiter.ratio.value = 5;
    effects.connect(limiter);
    limiter.connect(ctx.destination);
    applyVolume();
    ctx.addEventListener('statechange',() => {
     if (ctx.state !== 'running') stopVoices();
    });
   } catch {
    ctx = undefined;
    effects = undefined;
    setStatus('Effekte sind in diesem Browser nicht verfügbar.');
    return;
   }
  }
  if (ctx.state === 'running') {
   setStatus('Audio aktiv');
   warm();
  } else if (!activation) {
   activation = ctx.resume()
    .then(() => { setStatus('Audio aktiv'); warm(); })
    .catch(() => setStatus('Tippe auf einen Button, um Audio zu aktivieren.'))
    .finally(() => { activation = null; });
  }
 }

 function ready() {
  return !!ctx && ctx.state === 'running' && !document.hidden && !cfg.muted && cfg.sfx > 0;
 }

 function stopVoices(combatOnly = false) {
  combatCycle++;
  if (!combatOnly) playbackCycle++;
  for (const voice of voices) if ((!combatOnly || voice.combat) && !voice.stopping) {
   voice.stopping = true;
   const now = ctx.currentTime;
   voice.gain.gain.cancelScheduledValues(now);
   voice.gain.gain.setTargetAtTime(0,now,.008);
   voice.source.stop(now+.035);
  }
 }

 function scene(id,nextEncounter = '') {
  if (encounter !== nextEncounter) {
   stopVoices(true);
   encounter = nextEncounter;
   for (const key of lastCue.keys()) if (key.startsWith('combat:')) lastCue.delete(key);
  }
  if (id === sceneId) return;
  sceneId = id;
  syncMusic();
 }

 function sample(key,{delay=0,fast=false,strength=1,combat=false} = {}) {
  const cue = Object.hasOwn(cues,key) ? cues[key] : null;
  if (!cue || !ctx || (!ready() && !activation) || document.hidden || cfg.muted || !cfg.sfx) return;
  const now = ctx.currentTime;
  const when = now+Math.max(0,Math.min(.5,Number(delay)||0));
  const group = (combat ? 'combat:' : 'world:')+key;
  if (when-(lastCue.get(group)??-1) < cue.cooldown*(fast ? 1.35 : 1) || voices.size >= 6) return;
  lastCue.set(group,when);
  const available = cue.files.filter(file => buffers.has(file));
  const alternatives = available.filter(file => file !== lastTake.get(key));
  const pool = alternatives.length ? alternatives : available;
  const file = pool.length ? pool[Math.floor(Math.random()*pool.length)] : cue.files[0];
  const requested = performance.now(), cycle = playbackCycle, fight = combatCycle;
  const play = buffer => {
   if (!buffer || !ready() || playbackCycle !== cycle || combat && combatCycle !== fight || voices.size >= 6) return;
   // A cold cache may catch the current cue, but late audio must never replay past rounds.
   if (performance.now()-requested > (when-now)*1000+115) return;
   lastTake.set(key,file);
   const source = ctx.createBufferSource(), filter = ctx.createBiquadFilter(), gain = ctx.createGain();
   const start = Math.max(ctx.currentTime,when);
   source.buffer = buffer;
   source.playbackRate.value = .97+Math.random()*.06;
   filter.type = 'lowpass';
   filter.frequency.value = cue.cutoff;
   filter.Q.value = .55;
   const end = start+Math.min(cue.duration,buffer.duration/source.playbackRate.value);
   const peak = cue.gain*strength*(fast ? .72 : 1);
   gain.gain.setValueAtTime(peak,start);
   gain.gain.setValueAtTime(peak,Math.max(start,end-.06));
   gain.gain.linearRampToValueAtTime(0,end);
   source.connect(filter);
   filter.connect(gain);
   gain.connect(effects);
   const voice = {source,gain,combat,stopping:false};
   voices.add(voice);
   source.onended = () => {
    voices.delete(voice);
    source.disconnect();
    filter.disconnect();
    gain.disconnect();
   };
   source.start(start);
   source.stop(end+.005);
  };
  if (ready() && buffers.has(file)) play(buffers.get(file));
  else Promise.resolve(activation).then(() => load(file)).then(play);
 }

 const impacts = {blunt:'blunt',metal:'metal',projectile:'latch',rubber:'soft'};
 function combatAttack({sound,travel,crit,dodge,finisher,fast}) {
  const key = dodge ? 'step' : sound==='blunt' && (crit || finisher) ? 'heavy' : impacts[sound];
  sample(key,{delay:travel/1000,fast,strength:crit||finisher ? 1.12 : 1,combat:true});
 }

 const vipCards = {
  'last-bell':'bell','mimetic-alloy':'block','oath':'block','continental':'block',
  'stasis-overload':'glass','formless-flow':'step'
 };
 function combatCue({kind,element='',sound='',delay=0,fast=false}) {
  const key = sound.startsWith('vip-card:') ? vipCards[sound.slice(9)]
   : kind==='counter' || kind==='ward' || kind==='phase' && element==='armor' ? 'block'
   : kind==='proc' && element==='frost' || kind==='epic' && ['epicFreeze','epicMirror'].includes(element) ? 'glass'
   : undefined;
  sample(key,{delay:delay/1000,fast,combat:true});
 }

 const actions = {
  fight:'fight',win:'win',lose:'lose',equip:'equip',safe:'safe',
  build:'wood',constructionDone:'tool',productionStart:'latch',productionCollect:'wood',
  upgrade:'tool',training:'tool',mining:'stone',scrapSearch:'latch',
  shrineOpen:'latch',shrineReturn:'latch',shrineFlush:'latch',fleetEnter:'latch',
  travelFoot:'step'
 };
 const hqMaterials = ['tool','wood','wood','latch','wood','stone'];
 function fx(event,delay = 0) {
  const hq = /^hq(Start|Done|Collect)([0-5])$/.exec(event);
  const maintenance = /^ride(Upgrade|Done)[0-4]$/.test(event);
  const key = hq ? hqMaterials[Number(hq[2])] : maintenance ? 'tool' : actions[event];
  sample(key,{delay,combat:key==='fight'||key==='win'||key==='lose'});
 }

 function save() {
  try { localStorage.setItem(settingsKey,JSON.stringify(cfg)); } catch {}
  applyVolume();
 }
 function set(key,value) {
  if (key!=='music' && key!=='sfx') return;
  cfg[key] = volume(value);
  save();
  if (key==='music') syncMusic();
  else if (!cfg.sfx) stopVoices();
  else unlock();
  const label = document.getElementById('audioVal_'+key);
  if (label) label.textContent = cfg[key]+' %';
 }
 function toggle() {
  cfg.muted = !cfg.muted;
  save();
  if (cfg.muted) { stopVoices(); syncMusic(); }
  else unlock();
  setStatus(status);
 }

 document.addEventListener('click',event => {
  const button = event.target.closest?.('button');
  if (button && !button.disabled) unlock();
 },true);
 document.addEventListener('visibilitychange',() => {
  if (document.hidden) stopVoices();
  else if (ready()) warm();
  syncMusic();
 });

 return {cfg,unlock,scene,fx,combatAttack,combatCue,set,toggle,status:() => status};
})();
