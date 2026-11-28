const AudioGame = (()=>{
 const defaults={music:35,sfx:65,voice:55,muted:false,voiceMode:"cartoon"};let cfg={...defaults};
 try{let x=JSON.parse(localStorage.getItem('kwars_audio_v1')||'{}');for(let k of ['music','sfx','voice'])if(Number.isFinite(x[k]))cfg[k]=Math.max(0,Math.min(100,x[k]));cfg.muted=x.muted===true;cfg.voiceMode=x.voiceMode==="text"?"text":"cartoon"}catch(e){}
 let ctx=null,master=null,musicGain=null,fxGain=null,voiceGain=null,noise=null,current=null,desired='garage',serial=0,voiceSerial=0,voiceSource=null,status='Tippe auf einen Button, um Audio zu aktivieren.';
 const cache=new Map();let talking=false,voiceTimer=null,subtitleTimer=null,activeKey=null;const lastLine={};
 function persist(){try{localStorage.setItem('kwars_audio_v1',JSON.stringify(cfg))}catch(e){}}
 function statusUI(){let el=document.getElementById('audioStatus');if(el)el.textContent=status;let b=document.getElementById('audioMute');if(b)b.textContent=cfg.muted?'Ton einschalten':'Alles stumm';}
 function init(){if(ctx)return true;try{const AC=window.AudioContext||window.webkitAudioContext;if(!AC)throw Error('Web Audio nicht unterstützt');ctx=new AC();master=ctx.createGain();musicGain=ctx.createGain();fxGain=ctx.createGain();voiceGain=ctx.createGain();let lim=ctx.createDynamicsCompressor();lim.threshold.value=-12;lim.knee.value=10;lim.ratio.value=6;for(let g of [musicGain,fxGain,voiceGain])g.connect(master);master.connect(lim);lim.connect(ctx.destination);noise=ctx.createBuffer(1,Math.floor(ctx.sampleRate*.35),ctx.sampleRate);let d=noise.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=Math.random()*2-1;apply();return true}catch(e){console.error('WebAudio init',e);ctx=null;status='Effekt-Engine: '+e.message;statusUI();return false}}
 function apply(){if(levelClip)levelClip.volume=cfg.muted?0:cfg.voice/100;if(media)media.volume=cfg.muted?0:cfg.music/100*.525*(talking?.52:1);if(!ctx)return;let t=ctx.currentTime;for(let [g,v] of [[master,cfg.muted?0:.9],[musicGain,cfg.music/100*.525*(talking?.52:1)],[fxGain,cfg.sfx/100*.7*(talking?.75:1)],[voiceGain,cfg.voice/100*.95]])g.gain.setTargetAtTime(v,t,.025);}
 function unlock(){loadShoutManifest();try{speech?.getVoices?.()}catch(e){}sync(true);if(!init())return;const r=ctx.state==='running'?Promise.resolve():ctx.resume();r.catch(e=>{console.warn('SFX resume',e)});}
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
 function scene(id){if(!['garage','travel','fight','night'].includes(id))id='garage';desired=id;sync()}
 function enabled(k){return ctx&&ctx.state==='running'&&!document.hidden&&!cfg.muted&&cfg[k]>0}
 function tone(f,d,v=.18,type='sine',delay=0,end=f){if(!enabled('sfx'))return;let t=ctx.currentTime+delay,o=ctx.createOscillator(),g=ctx.createGain();o.type=type;o.frequency.setValueAtTime(f,t);o.frequency.exponentialRampToValueAtTime(Math.max(20,end),t+d);g.gain.setValueAtTime(.001,t);g.gain.linearRampToValueAtTime(v,t+.007);g.gain.exponentialRampToValueAtTime(.001,t+d);o.connect(g);g.connect(fxGain);o.start(t);o.stop(t+d+.01)}
 function hiss(d,v,filter=1200,delay=0){if(!enabled('sfx'))return;let t=ctx.currentTime+delay,n=ctx.createBufferSource(),g=ctx.createGain(),f=ctx.createBiquadFilter();n.buffer=noise;f.type='lowpass';f.frequency.value=filter;g.gain.setValueAtTime(v,t);g.gain.exponentialRampToValueAtTime(.001,t+d);n.connect(f);f.connect(g);g.connect(fxGain);n.start(t);n.stop(t+d)}
 function combatAttack({sound,travel,crit,dodge,finisher,fast}){
  if(!enabled('sfx'))return;
  const delay=travel/1000;
  const wind=ctx.createBufferSource(),band=ctx.createBiquadFilter(),sweep=ctx.createGain();
  const t=ctx.currentTime,end=t+Math.max(.02,delay);
  wind.buffer=noise;
  band.type='bandpass';
  band.Q.value=sound==='arcane'?2.8:1.2;
  band.frequency.setValueAtTime(sound==='projectile'?3600:450,t);
  band.frequency.exponentialRampToValueAtTime(sound==='projectile'?550:2400,end);
  sweep.gain.setValueAtTime(.001,t);
  sweep.gain.linearRampToValueAtTime(.28,t+(end-t)*.42);
  sweep.gain.exponentialRampToValueAtTime(.001,end);
  wind.connect(band).connect(sweep).connect(fxGain);
  wind.start(t);
  wind.stop(end);
  if(sound==='arcane'){
   tone(300,Math.max(.04,delay),.105,'sine',0,930);
   tone(630,Math.max(.03,delay*.8),.045,'triangle',delay*.2,1580);
  }else if(sound==='energy'){
   tone(1120,.085,.07,'triangle',0,240);
   tone(580,.06,.045,'sine',.018,110);
  }else if(sound==='projectile')tone(460,.055,.065,'triangle',0,125);
  else if(sound==='rubber')tone(330,.052,.055,'sine',0,520);
  if(dodge){hiss(.06,.095,4400,delay);return}

  // A short transient and a lower thump make the impact audible over the music.
  hiss(crit ? .11 : .065,crit ? .32 : .22,sound==='metal'?4500:2200,delay);
  const variation=.94+Math.random()*.12; // Presentation-only timbre variation.
  tone((crit?155:185)*variation,crit ? .19 : .12,crit ? .38 : .26,'triangle',delay,crit?41:65);
  if(crit||finisher){tone(92*variation,fast?.08:.16,.17,'sine',delay,35);hiss(.045,.14,5600,delay+.012)}
  if(sound==='metal'){
   tone(980,.16,.15,'triangle',delay,730);
   tone(1720,.095,.065,'sine',delay+.004,1110);
  }
  else if(sound==='rubber'){
   tone(520,.10,.14,'sine',delay,155);
   tone(190,.05,.08,'sine',delay+.052,390);
  }else if(sound==='arcane')tone(960,.15,.095,'sine',delay,410);
  else if(sound==='energy')tone(760,.10,.09,'triangle',delay,195);
  else if(sound==='projectile')tone(270,.064,.10,'triangle',delay,95);
  if(crit)tone(830,.09,.095,'triangle',delay,275);
 }
 function combatCue({kind,delay=0,fast=false}){
  if(!enabled('sfx'))return;const t=Math.max(0,Math.min(.25,delay/1000));
  if(kind==='counter'){tone(1150,.085,.12,'triangle',t,510);hiss(.055,.10,5800,t);tone(185,.10,.15,'triangle',t+.06,65)}
  else if(kind==='leech'){tone(280,.15,.055,'sine',t,680);tone(540,.12,.04,'triangle',t+.07,830)}
  else if(kind==='double'||kind==='flush'){hiss(.055,.12,3800,t);tone(210,.10,.13,'triangle',t+.03,70);if(kind==='flush')tone(120,.15,.055,'sine',t,260)}
  else if(kind==='revive'||kind==='ward'){tone(160,fast?.12:.27,.075,'sine',t,420);tone(440,.12,.055,'triangle',t+.06,660);tone(660,.12,.04,'sine',t+.13,880)}
 }
 function melody(notes,step=.10,vol=.14,type='triangle'){notes.forEach((n,i)=>tone(440*2**((n-69)/12),step*1.6,vol,type,i*step));}
 const samplePools={"click":["click1.ogg","click2.ogg","mouseclick1.ogg"],"nav":["switch1.ogg","switch2.ogg","switch3.ogg"],"toggle":["switch_001.ogg","switch_002.ogg","switch_003.ogg"],"confirm":["switch4.ogg","switch5.ogg"],"cancel":["back_001.ogg","back_002.ogg"],"open":["open_001.ogg","open_002.ogg"],"close":["close_001.ogg","close_002.ogg"],"drop":["drop_001.ogg","drop_002.ogg"],"hit":["impactPunch_medium_001.ogg","impactPunch_medium_003.ogg"],"enemyHit":["impactSoft_heavy_001.ogg","impactSoft_heavy_003.ogg"],"crit":["impactPunch_heavy_001.ogg","impactPunch_heavy_003.ogg"],"equip":["impactMetal_light_001.ogg","impactMetal_light_003.ogg"],"build":["impactWood_heavy_001.ogg","impactWood_heavy_003.ogg"],"key":["switch6.ogg","switch7.ogg"],"counter":["impactGeneric_light_001.ogg","impactGeneric_light_003.ogg"]};
 const sampleCache=new Map(),lastSample=new Map(),lastFx=new Map();let activeSamples=0;
 function sampleBuffer(file){if(!sampleCache.has(file)){const p=fetch('./assets/audio/sfx/'+encodeURIComponent(file)).then(r=>{if(!r.ok)throw Error('SFX '+r.status);return r.arrayBuffer()}).then(b=>ctx.decodeAudioData(b)).catch(e=>{sampleCache.delete(file);throw e});sampleCache.set(file,p)}return sampleCache.get(file)}
 function sampleFx(k){const pool=samplePools[k];if(!pool?.length)return false;const now=performance.now();if(now-(lastFx.get(k)||-1000)<45||activeSamples>=12)return true;lastFx.set(k,now);const options=pool.filter(f=>f!==lastSample.get(k));const file=(options.length?options:pool)[Math.floor(Math.random()*(options.length||pool.length))];lastSample.set(k,file);activeSamples++;sampleBuffer(file).then(buf=>{if(!enabled('sfx')||performance.now()-now>400){activeSamples--;return}const src=ctx.createBufferSource(),g=ctx.createGain();src.buffer=buf;src.playbackRate.value=.96+Math.random()*.08;g.gain.value=['click','nav','toggle','confirm','cancel'].includes(k)?.16:.38;const filter=ctx.createBiquadFilter();filter.type='lowpass';filter.frequency.value=['click','nav','toggle','confirm','cancel'].includes(k)?3200:8000;src.connect(filter);filter.connect(g);g.connect(fxGain);src.onended=()=>{activeSamples--;src.disconnect();filter.disconnect();g.disconnect()};src.start()}).catch(()=>{activeSamples--;if(enabled('sfx')&&performance.now()-now<400)syntheticFx(k)});return true}
 function fx(k){if(!enabled('sfx'))return;if(!sampleFx(k))syntheticFx(k)}
 function syntheticFx(k){if(!enabled('sfx'))return;switch(k){case'click':tone(190,.045,.055,'triangle',0,110);hiss(.025,.025,1800);break;case'nav':tone(150,.075,.07,'sine',0,240);tone(300,.045,.025,'triangle',.025,180);break;case'toggle':tone(220,.06,.065,'triangle',0,330);break;case'confirm':melody([48,55,60],.055,.08,'triangle');break;case'cancel':tone(240,.09,.07,'triangle',0,100);break;case'hit':hiss(.075,.12,1700);tone(175,.11,.15,'triangle',0,65);tone(510,.045,.04,'sine',.015,200);break;case'enemyHit':hiss(.13,.14,650);tone(95,.12,.18,'sine',0,42);break;case'crit':hiss(.15,.17,4200);tone(65,.23,.13,'sine',0,34);tone(230,.20,.18,'sawtooth',0,75);tone(800,.12,.09,'triangle',.02,460);break;case'heal':melody([72,76,79],.045,.045,'sine');break;case'counter':tone(390,.075,.09,'triangle',0,160);break;case'fight':melody([45,45,52,57],.12,.16,'triangle');break;case'win':melody([60,64,67,72],.105,.15);break;case'lose':melody([57,53,48,43],.16,.15);break;case'cash':hiss(.045,.045,4800);melody([48,55,60],.055,.065,'triangle');break;case'equip':tone(270,.12,.14,'triangle',0,420);tone(640,.12,.08,'sine',.05);break;case'upgrade':melody([60,67,72],.085);break;case'build':hiss(.1,.13,900);tone(105,.12,.13,'triangle');tone(150,.12,.1,'triangle',.14);break;case'key':melody([72,76,79,84],.075,.13);break;case'gem':melody([81,85,88],.08,.10,'sine');break;case'loot0':case'loot1':melody([69,74],.075,.10);break;case'loot2':melody([67,71,74],.09,.12);break;case'loot3':melody([65,69,72,77],.12,.14);break;case'loot5':melody([48,55,60,64,67,72,79],.105,.13,'triangle');melody([60,64,67,72,76,84],.13,.08,'sine');break;case'loot4':for(let i=0;i<3;i++)melody([[60,64,67,72,76],[67,71,74,79,84],[72,76,79,84,88]][i],.12,.08,'sine');break;case'level':tone(85,.17,.12,'sine',0,45);hiss(.065,.035,1600);tone(330,.12,.045,'triangle',.07,220);break;case'badge':melody([72,76,79,83],.11,.10);break;case'travel':tone(170,.25,.13,'triangle',0,250);hiss(.15,.08,1800,.12);break;case'refill':tone(300,.2,.12,'sine',0,680);break;case'shrine':tone(180,.4,.12,'sine',0,45);hiss(.38,.10,600);melody([48,55,60,67],.12,.07);break;case'reroll':hiss(.2,.11,3600);melody([60,65,71],.07,.12);break;}}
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
 document.addEventListener('click',e=>{let b=e.target.closest?.('button');if(!b||b.disabled)return;unlock();if(!b.closest('.audioPage')&&!b.closest('#nav'))fx(b.matches('[aria-pressed],[role=switch]')?'toggle':b.matches('[type=submit]')?'confirm':'click');},true);
 document.addEventListener('visibilitychange',()=>{if(document.hidden){stopMusic();pending=null;stopVoice()}else sync()});
 return {cfg,unlock,scene,fx,combatAttack,combatCue,voice,voiceMode,set,toggle,clearNpc:()=>{if(activeKey==='level')return;clearTimeout(textTimer);const el=document.getElementById("npcSubtitle");if(el)el.hidden=true;},status:()=>status,debug:()=>({state:ctx?.state,track:media?playlist[trackIndex]:null,desired,decoded:cache.size})};
})();
