// Local dev profiles. NOT authentication; public build cannot select GM profiles.
const KW_DEV_BUILD=parent.KW_DEV_BUILD55===true;
const PROFILE_STORE='kwars_profiles_v1', PROFILE_ACTIVE=parent.KW_GM_REMOTE55?'kwars_profile_active_gm_v1':'kwars_profile_active_v1';
const NPC_AVATARS=["@@LOCAL:54051924223efdcca483.webp@@", "@@LOCAL:c50a791d0fb6c11ad2b5.webp@@", "@@LOCAL:fdd1a0fc63fe476dbd42.webp@@", "@@LOCAL:c095f5afa56b44080e80.webp@@", "@@LOCAL:f4c9565976401fd3ce16.webp@@", "@@LOCAL:3dc76cf77ae112e8099b.webp@@", "@@LOCAL:7a8a40e6c2822f2fef47.webp@@", "@@LOCAL:a180983489731204fa6a.webp@@", "@@LOCAL:87f799069357c7f5e0b5.webp@@", "@@LOCAL:7bc681944d9880486bd0.webp@@"];
function profileRead(k){try{return JSON.parse(localStorage.getItem(k)||'null')}catch{return null}}
function profileWrite(k,v){try{localStorage.setItem(k,JSON.stringify(v));return true}catch{return false}}
const guestProfile={id:'guest',name:'Gast',avatar:0,role:'player'};
function kwReadProfileMeta(k){const raw=localStorage.getItem(k);if(raw===null)return null;try{const v=JSON.parse(raw);if(v===null)throw Error('null');return v}catch{throw Error('Profildaten beschädigt: '+k+'. Keine Daten wurden ersetzt.')}}
const storedProfile52=kwReadProfileMeta(PROFILE_ACTIVE), hasGuestSave=localStorage.getItem('kwars5')!==null;
let profiles=kwReadProfileMeta(PROFILE_STORE);
if(profiles===null)profiles=[];
if(!Array.isArray(profiles)||profiles.some(p=>!p||!/^[a-z0-9_-]+$/.test(p.id)||typeof p.name!=='string'||!['gm','player'].includes(p.role))||new Set(profiles.map(p=>p.id)).size!==profiles.length)throw Error('Profildaten ungültig. Keine Daten wurden ersetzt.');
if(storedProfile52!==null&&(typeof storedProfile52!=='string'||(!profiles.some(p=>p.id===storedProfile52&&(p.role==='player'||KW_DEV_BUILD))&&storedProfile52!=='guest'&&!(KW_DEV_BUILD&&parent.KW_GM_REMOTE55&&storedProfile52==='gm_dev'))))throw Error('Aktives Profil fehlt oder ist ungültig. Keine Daten wurden ersetzt.');
if(!profiles.some(p=>p.id==='guest'))profiles.unshift(guestProfile);
let activeProfile=profiles.find(p=>p.id===storedProfile52&&(p.role==='player'||KW_DEV_BUILD))||profiles.find(p=>p.id==='guest')||guestProfile;
function profileKey(p){return p.id==='guest'?'kwars5':'kwars5:'+p.id}
const serverBoot=window.KW_SERVER_BOOT||null;let onboard52=!serverBoot&&!profiles.some(p=>p.id===storedProfile52&&(p.role==='player'||KW_DEV_BUILD));
if(serverBoot){activeProfile=serverBoot.profile;profiles=[activeProfile];}
if(!serverBoot&&parent.KW_GM_REMOTE55&&storedProfile52==='gm_dev'){activeProfile=localGMProfile()||activeProfile;onboard52=false;}
key=profileKey(activeProfile);
function profileName(){return activeProfile.name}
function profileEscape(x){return String(x).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]))}
function profileNameHtml(){return profileEscape(profileName())}
function profileArt(p=activeProfile){if(p.simulated===true||/^npc_\d+$/.test(p.id||''))return NPC_AVATARS[p.avatar]||NPC_AVATARS[0];return p.role==='gm'&&KW_DEV_BUILD&&p.avatar===-1?portrait:kwPlayerPortrait(p).art}
function profileNormalize(x){return String(x).normalize('NFKC').trim().replace(/\s+/g,' ').toLocaleLowerCase('de-DE')}
function profileReserved(x){return ['el gato blanko','el gato blanco','el blanko','el blanco','admin','gm','gamemaster','gast'].includes(profileNormalize(x))}
function profileCreate(name,avatar){if(serverBoot)return null;name=String(name).normalize('NFKC').trim().replace(/\s+/g,' ');if(!/^[\p{L}\p{N} _-]{3,20}$/u.test(name)||profileReserved(name)||profiles.some(p=>profileNormalize(p.name)===profileNormalize(name))||!Number.isInteger(avatar)||avatar<0||avatar>=PROFILE_AVATARS.length)return null;let p={id:uid(),name,avatar,portraitId:KW_PLAYER_PORTRAITS[avatar].id,role:'player'};let next=[...profiles,p];if(!profileWrite(PROFILE_STORE,next))return null;profiles=next;return p}
function localGMProfile(){if(serverBoot)return null;if(!KW_DEV_BUILD)return null;let p=profiles.find(p=>p.id==='gm_dev');if(p)return p;p={id:'gm_dev',name:'El Gato Blanko',avatar:-1,role:'gm'};let next=[...profiles,p];if(!profileWrite(PROFILE_STORE,next))return null;profiles=next;return p}
function profileSelect(id){if(serverBoot)return false;if(battle?.running)return false;let p=profiles.find(p=>p.id===id);if(!p||(p.role==='gm'&&!KW_DEV_BUILD))return false;if(!save()||!profileWrite(PROFILE_STORE,profiles)||!profileWrite(PROFILE_ACTIVE,p.id))return false;reloadProfile();return true}
function reloadProfile(){parent.kwSwitchProfile()}
function gmAllowed(){return KW_DEV_BUILD&&activeProfile.role==='gm'}
function gmState(){if(!gmAllowed())return null;return s.gm??={enabled:false,xp:10,cash:5,drop:3,travel:.1}}
// Duration multipliers: 0 = instant, 1 = ordinary duration. No effect on player profiles.
const GM_TIME_KEYS=['travel','garage','hq','fleet','salvage','fusion','shift','arena','vip','energy','shop','production','combat','memory'];
function gmTimeFactor(k){let g=gmState();if(!g?.enabled||!GM_TIME_KEYS.includes(k))return 1;let n=Number(g[k]??1);return Number.isFinite(n)?clamp(n,0,1):1}
function gmTime(k,ms){return Math.round(ms*gmTimeFactor(k))}
const KW_MERCHANT_INTERVAL=15*60*1000;
// Shared currency quote for any remaining construction, travel or stock duration in milliseconds.
function kwTimeSkipCost(remainingMs){if(!Number.isFinite(remainingMs))return Infinity;return remainingMs<=0?0:Math.ceil(3*Math.sqrt(remainingMs/(15*60*1000)))}
function gmShopInterval(){return gmTimeFactor('shop')===0?Infinity:gmTime('shop',KW_MERCHANT_INTERVAL)}
function gmBattleInterval(ms){return Math.max(1,gmTime('combat',ms))}
function gmFactor(k){if(k==='travel')return gmTimeFactor(k);let g=gmState();if(!g?.enabled)return 1;let n=Number(g[k]);return Number.isFinite(n)?clamp(n,k==='travel'?.01:1,k==='travel'?1:100):1}
function gmRoll(p){return Math.random()<Math.min(1,Math.max(0,p*gmFactor('drop')))}

// Boss identity is already persisted in the Codex on victory. Restore the cleared prefix
// if an older build shortened the positional counter; never infer wins from ordinary mobs.
// Stable content IDs: existing item/enemy type indices are append-only.
// Boss identity includes zone, enemy type and same-type occurrence (not its display title or position).
function kwRestoreDungeonProgress(state,roster=zones){
 const old=Array.isArray(state.d)?state.d:[],keys=Array.isArray(state.keys)?state.keys:[];
 const found=state.codex?.foes||{};
 const aliases=state.codex?.schema===2?{}:{"B-800 – TÜV-Endoskelett":["T-800 – TÜV-Endoskelett"],"B-800 – Rückkehr zur Kasse":["T-800 – Ich komme wieder zur Kasse"],"B-1000 – Flüssigmetall auf Bewährung":["T-1000 – Flüssigmetall auf Bewährung"],"Red Raymond – Der Concierge":["Raymond Reddington – Der Concierge","Raymond Reddington – Pfandlisten-Pate"],"Demba Zuno – Der Stoiker":["Dembe – Der Stoiker","Dembe – Meister der Geduld"],"John Slick – Der Exkommunizierte":["John Wick – Der Exkommunizierte","Der Hotelgast ohne Check-out"],"Ron Ramlow – Herr der Schrebergärten":["Rambo – Herr der Schrebergärten"],"Rocco Balbon – Treppenhaus-Champion":["Rocky – Treppenhaus-Champion"],"Marius Cobran – Cobra vom Ordnungsamt":["Cobra – Cobretti vom Ordnungsamt"],"Jackie Klapp – König der Klappstühle":["Jackie Chan – König der Klappstühle"],"Charles Nuss – Endgegner der Physik":["Chuck Norris – Endgegner der Endgegner"],"Jean-Claude van Dehn – Spagat der Nebenkosten":["Van Damme – Spagat der Nebenkosten"],"Bruce Lenz – Philosoph des Hinterhofs":["Bruce Lee – Philosoph des Hinterhofs"],"Herr Bohne – Minister der Missgeschicke":["Mr. Bean – Minister der Missgeschicke"],"Khanbert – Tiger der Hausordnung":["Shere Khan – Tiger der Hausordnung"],"Panther Baghira – Herr der Nachtschicht":["Bagheera – Panther der Nachtschicht"],"Balduin – Tarifbär im Feierabend":["Baloo – Tarifbär im Feierabend"],"Kassio – Hypnose der Mahnungen":["Kaa – Hypnose der Mahnungen"],"König Lutz – Herr der Obstabteilung":["King Louie – König der Obstabteilung"],"Fremdbrut – Drohne":["Xenomorph – Drohne"],"Fremdbrut – Königin":["Xenomorph – Königin"],"Fremdbrut – Larve":["Xenomorph – Larve"],"Gesichtspächter – Parasit":["Facehugger – Parasit"],"Fremdbrut – Krieger":["Xenomorph – Krieger"],"Fremdbrut – Säurebrut":["Xenomorph – Säurebrut"],"Kodexjäger – Kundschafter":["Yautja – Kundschafter"],"Kodexjäger – Ältester":["Yautja – Ältester"],"Kodexjäger – Berserker":["Yautja – Berserker"],"Kodexjäger – Schattenjäger":["Yautja – Schattenjäger"],"Kodexjäger – Jagdbestie":["Yautja – Jagdbestie"],"Kodexjäger – Ehrenwache":["Yautja – Ehrenwache"],"Dunkelphasenwesen – Mimic-Schwarm":["Typhon – Mimic-Schwarm"],"Dunkelphasenwesen – Phantom":["Typhon – Phantom"],"Dunkelphasenwesen – Kristallphantom":["Typhon – Kristallphantom"],"Dunkelphasenwesen – Weber":["Typhon – Weber"],"Dunkelphasenwesen – Telepath":["Typhon – Telepath"],"Dunkelphasenwesen – Alptraum":["Typhon – Alptraum"],"Isaac Klempke – Der verlorene Ingenieur":["Ishimura – Verlorener Ingenieur"],"Restkörper – Slasher":["Nekromorph – Slasher"],"Restkörper – Leaper":["Nekromorph – Leaper"],"Restkörper – Divider":["Nekromorph – Divider"],"Kesslerstation – Quarantänewache":["Ishimura – Quarantänewache"],"Restkörper – Infektor":["Nekromorph – Infektor"],"Restkörper – Koloss":["Nekromorph – Koloss"],"Kesslerstation – Letzte Wache":["Ishimura – Letzte Wache"],"Nullsignal – Tiefenbrut":["Marker-Hybrid – Tiefenbrut"],"Restkörper – Kryostase":["Nekromorph – Kryostase"],"Restkörper – Regenerator":["Nekromorph – Regenerator"],"Nullsignal – Das Erwachen":["Marker – Das Erwachen"],"Vollbert der Kurzschluss-Hamster":["Blitznager der ungeplanten Konsequenz"],"Käpt’n Jack Schlammbart":["Käpt'n Jack Schlammsparrow"],"Bobo Pfand":["Boba Pfand"],"Sternenrekrut der Buchhaltung":["Stormtrooper der Buchhaltung"],"Pilzmagier Sporenfried":["Pilzgandalf der Sporen"],"Miet-Max der Ödnis":["Mad Max Mietvertrag"],"Lord Parkschein":["Darth Parkschein"],"Neon-Zinsimplantat":["Cyberpunk Zinsimplantat"],"Gopnik von Los Pfandos":["Gopnik von Los Santos"],"Kuh Sternenwanderer":["Kuh Skywalker"],"Sir Wackelstab":["Sir Darth Wackelstab"],"Abakus Dummdorf":["Abakus Dumbledorf"],"C-30 Poststelle":["C-3POststelle"],"Indigo Pfand":["Indiana Pfand"],"Artur Wischkönig":["Arthas Wischkönig"],"Harald Pfuscher":["Harry Pfuscher"],"Megaschrott Gabelstapler":["Megatron Gabelstapler"],"Lord Saugus":["Darth Saugus"],"Schrottimus Primär":["Schrottimus Prime"],"Rattenprophet vom Gleis 9⅞":["Rattenprophet vom Gleis 9¾"],"Mondmechaniker Nils Schraubstrong":["Mondmechaniker Neil Schraubstrong"],"Reliktprinz Goldi Jansen":["Reliktprinz Goldi Jones"],"Lord Dispozins":["Darth Dispozins"],"Raymond Reddington – Der Concierge":["Raymond Reddington – Pfandlisten-Pate"],"Dembe – Der Stoiker":["Dembe – Meister der Geduld"],"John Wick – Der Exkommunizierte":["Der Hotelgast ohne Check-out"]};
 state.d=roster.map((z,i)=>{
  if(state.codex?.schema!==2)for(let k=0;k<z[2].length;k++){
   const title=z[2][k][1],legacy=[title,...(aliases[title]||[])];
   if(legacy.some(n=>found['boss:'+z[0]+':'+n]===true))found[kwBossKey(roster,i,k)]=true;
  }
  let cleared=Math.min(z[2].length,Math.max(0,Math.floor(Number(old[i])||0)));
  while(cleared<z[2].length&&found[kwBossKey(roster,i,cleared)]===true)cleared++;
  return cleared;
 });
 state.keys=roster.map((z,i)=>!!keys[i]||state.d[i]>0);
 return state;
}
function kwBossKey(roster,zone,k){
 const row=roster[zone]?.[2],b=row?.[k];if(!b)return null;
 let occurrence=0;for(let i=0;i<k;i++)if(row[i][0]===b[0])occurrence++;
 return 'boss:'+zone+':'+b[0]+':'+occurrence;
}
function kwBossIndex(o,roster=zones){
 const row=roster[o.d]?.[2];if(!row)return -1;
 if(Number.isInteger(o.bossIndex)&&row[o.bossIndex]&&(o.type===undefined||row[o.bossIndex][0]===o.type))return o.bossIndex;
 // Legacy encounter payloads before bossIndex was recorded.
 return row.findIndex(b=>b[1]===o.enemy&&(o.type===undefined||b[0]===o.type));
}
function kwRecordDungeonVictory(state,o,roster=zones){
 const k=kwBossIndex(o,roster);if(k<0)return;
 const current=state.d[o.d]||0;
 if(k===current)state.d[o.d]=k+1;
 kwRestoreDungeonProgress(state,roster);
}
function fresh(){let a=make(0,1,0),b=make(3,1,0);return {version:9,balanceVersion:13,contentVersion:14,progressionRevision:KW_PROGRESSION_REVISION,tutorial55:0,level:1,xp:0,gold:500,energy:100,stats:[10,10,10,10,10],bag:[],gearRevision:2,eq:[a,null,b,null,null,null,null,null],wins:0,gang:0,d:Array(zones.length).fill(0),keys:Array(zones.length).fill(false),keyPity:0,tower:0,premium:12,shop:[],shopAt:0,last:Date.now(),restAt:0,rooms:Array(13).fill(0)}}
// The strict loader detects corrupt/unsupported saves; local startup archives them before recovery.
let s,loaded='',kwSavedRaw=null,kwSaveWritable=false;
function kwReclassifyStoredItems(root){
 const pending=[root],seen=new WeakSet();
 while(pending.length){const value=pending.pop();if(!value||typeof value!=='object'||seen.has(value))continue;seen.add(value);
  if(!Array.isArray(value)&&!value.material&&Number.isInteger(value.a)&&catalog[value.a]&&Number.isInteger(value.slot)&&Array.isArray(value.v))value.slot=catalog[value.a][1];
  for(const child of Object.values(value))if(child&&typeof child==='object')pending.push(child);
 }
}
function kwMigrateEquipment(state){
 if(!state||!Array.isArray(state.eq))return state;
 if(state.gearRevision===2&&state.eq.length===GEAR_SLOTS)return state;
 kwReclassifyStoredItems(state);
 const next=Array(GEAR_SLOTS).fill(null);state.bag??=[];
 for(let old=0;old<state.eq.length;old++){const it=state.eq[old];if(!it)continue;const k=Number.isInteger(it.slot)&&it.slot>=0&&it.slot<GEAR_SLOTS?it.slot:old;
  if(k<GEAR_SLOTS&&!next[k])next[k]=it;else state.bag.push(it);
 }
 state.eq=next;state.gearRevision=2;
 return state;
}
function kwValidateCurrentState(state){
 if(!state||typeof state!=='object'||Array.isArray(state)||state.version!==9||state.balanceVersion!==13||state.contentVersion!==14||
  !Number.isSafeInteger(state.level)||state.level<1||!['xp','gold','energy'].every(k=>Number.isFinite(state[k]))||
  !Array.isArray(state.stats)||state.stats.length!==5||!state.stats.every(Number.isFinite)||
  !Array.isArray(state.eq)||![6,GEAR_SLOTS].includes(state.eq.length)||!Array.isArray(state.bag)||
  !Array.isArray(state.d)||!Array.isArray(state.keys)||!Array.isArray(state.rooms)||state.rooms.length!==13)
  throw Error('Spielstand beschädigt oder nicht unterstützte Version. Gespeicherte Daten bleiben unverändert.');
 return kwMigrateProgressCurves(kwMigrateEquipment(state));
}
function kwLoadCurrentState(raw){
 if(raw===null)return fresh();
 let state;try{state=JSON.parse(raw)}catch{throw Error('Spielstand beschädigt. Gespeicherte Daten bleiben unverändert.')}
 return kwValidateCurrentState(state);
}
function kwRecoverLocalState(raw,storage,storageKey){
 try{return {state:kwLoadCurrentState(raw),writable:true,recovered:false}}catch(error){
  if(raw===null)throw error;
  const backupKey=storageKey+':recovery:'+Date.now();
  // Never overwrite another profile or an existing backup.
  try{
   if(storage.getItem(backupKey)!==null)throw Error('Recovery backup exists');
   storage.setItem(backupKey,raw);
   if(storage.getItem(backupKey)!==raw)throw Error('Recovery backup could not be verified');
   return {state:fresh(),writable:true,recovered:true,backupKey};
  }catch{return {state:fresh(),writable:false,recovered:true}}
 }
}
kwSavedRaw=serverBoot?null:localStorage.getItem(key);
if(serverBoot){s=kwValidateCurrentState(serverBoot.state);kwSaveWritable=true}
else{const recovery=kwRecoverLocalState(kwSavedRaw,localStorage,key);s=recovery.state;kwSaveWritable=recovery.writable;if(recovery.recovered){loaded=recovery.writable?'Beschädigter Spielstand gesichert. Neues Spiel gestartet.':'Spielstand beschädigt. Neues Spiel ohne Speicherung gestartet.';parent.kwTrace?.('save.recovered',{archived:recovery.writable});if(!recovery.writable)parent.kwSaveWarning?.(loaded)}}
// Dungeon counters are reconciled after the full roster is populated.
msg=loaded;
