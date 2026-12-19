import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
const read=p=>readFileSync(new URL('../'+p,import.meta.url),'utf8');
const source=read('src/engine/core/02-content-items.js'),enemy=read('src/engine/core/05-materials-enemies.js'),combat=read('src/engine/core/06-combat-world-ui.js');
const world=new Function(source.slice(source.indexOf('const zones='),source.indexOf('const npcArt='))+enemy.slice(enemy.indexOf('const enemyImages='))+'return {zones,DUNGEON_ORIGINAL_BOSSES,DUNGEON_EXTENSION_ROSTERS,DUNGEON_ORIGINAL_LEVELS,DUNGEON_PREVIOUS_COUNTS,DUNGEON_STORY_COUNTS,DUNGEON_ELITE_ROSTERS,dungeonEliteRank,storyDungeonEncounter,storyBossLevel,dungeonUnlocked,dungeonKeyEligible,dungeonKeyRequiredBosses,dungeonBossFlavor,KW_ANIMAL26_START,KW_ANIMAL26_FOES,KW_HORROR26_START,KW_HORROR26_FOES,KW_SCHROT_START,KW_SCHROT_FOES,kwSchrotFoe,kwSchrotFaction,foes:foeTypes.map((f,i)=>[f[0],enemyArt(i)])}')();
const {zones,DUNGEON_ORIGINAL_BOSSES:old,DUNGEON_EXTENSION_ROSTERS:extra,DUNGEON_ORIGINAL_LEVELS:levels,DUNGEON_PREVIOUS_COUNTS:previous,storyBossLevel:level,dungeonUnlocked:unlocked,dungeonKeyEligible:eligible,foes}=world;
assert.equal(zones.length,14);
for(let i=0;i<zones.length;i++){const z=zones[i];assert.ok(z[2].length===previous[i]+15);assert.deepEqual(z[2].slice(0,old[i].length),old[i]);assert.equal(new Set(z[2].map(b=>b[1])).size,z[2].length);
 for(const [type,name] of z[2].slice(previous[i],previous[i]+5)){assert.equal(foes[type][0],name);assert.ok(foes[type][1]?.includes("kw_animal26_enemy_"))}
 const art=new Set();for(const [type,name] of extra[i]){assert.equal(foes[type][0],name);assert.ok(foes[type][1]?.startsWith('@@LOCAL:'));assert.ok(!art.has(foes[type][1]));art.add(foes[type][1])}
 for(let k=0;k<z[2].length;k++){assert.ok(Number.isInteger(level(i,k)));if(k<levels[i].length)assert.equal(level(i,k),levels[i][k]);if(k>0)assert.ok(level(i,k)>=level(i,k-1))}
 if(i+1<zones.length)assert.ok(level(i,z[2].length-1)>=zones[i+1][1]);
}
// Elite stages do not postpone previously established story key thresholds.
for(let i=0;i<zones.length;i++){
 const state={level:zones[i][1],d:zones.map(()=>0),keys:zones.map(()=>false)};
 const threshold=i===0?0:Math.ceil(world.DUNGEON_STORY_COUNTS[i-1]*0.75);
 assert.equal(world.dungeonKeyRequiredBosses(i),threshold);
 if(i>0){
  state.d[i-1]=threshold-1;assert.equal(eligible(state,i),false,'Early key: '+i);
  state.d[i-1]=threshold;
 }
 assert.equal(eligible(state,i),true,'Key at 75%: '+i);
 state.level=zones[i][1]-1;assert.equal(eligible(state,i),false,'Level requirement: '+i);
 state.level=zones[i][1];state.keys[i]=true;
 assert.equal(eligible(state,i),false,'Duplicate key: '+i);
 if(i>0)state.d[i-1]=0;
 assert.equal(unlocked(state,i),true,'Previously earned key remains valid: '+i);
}
assert.equal(world.dungeonKeyRequiredBosses(1),15);
for(let i=0;i<14;i++){const start=world.DUNGEON_STORY_COUNTS[i],z=zones[i];assert.equal(world.DUNGEON_ELITE_ROSTERS[i].length,10);for(let j=0;j<10;j++){const k=start+j,o=world.storyDungeonEncounter(i,k);assert.equal(o.eliteRank,j+1);assert.equal(o.type,z[2][k][0]);assert.equal(foes[o.type][0],o.enemy);assert(o.l>level(i,k-1));assert(o.g>0&&o.x>0)}}
assert.match(combat,/function nextKey\(\)\{return zones\.findIndex\(\(z,i\)=>dungeonKeyEligible\(s,i\)&&!hasDungeonKey\(i\)\)\}/);
console.log('OK dungeon keys: 75% thresholds, level gates and existing unlocks');
assert.match(combat,/DUNGEON_ORIGINAL_BOSSES\.slice\(ENDGAME_START\)/);
assert.match(combat,/b\.activityReward&&!b\.activityLoot\?\.qty&&!b\.activityLoot\?\.crystals\?/);
console.log('OK expanded dungeon content:',zones.map(z=>z[2].length).join(', '));

 // Test the production portrait resolver against the entire actual roster.
const portraitPersistence=read('src/engine/core/03-profiles-saves-gm.js'),portraitProgression=read('src/engine/core/04-progression.js');
const portraitKeys=portraitPersistence.slice(portraitPersistence.indexOf('function kwBossKey('),portraitPersistence.indexOf('function kwRecordDungeonVictory('));
const portraitFoeKey=portraitProgression.split('\n').find(l=>l.startsWith('function foeKey('));
const portraitCode=combat.slice(combat.indexOf('const foeIdentityArt='),combat.indexOf('function initCodex(){'));
const portraitAudit=new Function("let itemArt=()=>'',itemIdentityArt={};"+source.slice(source.indexOf('const zones='),source.indexOf('const npcArt='))+enemy.slice(enemy.indexOf('const enemyImages='))+portraitKeys+portraitFoeKey+'\n'+portraitCode+`
 const owners=new Map(),errors=[],palette=new Set();let variants=0,bosses=0;
 for(const e of foeCatalog){
  const art=codexPortrait(e);if(!art){errors.push('missing '+e.key);continue;}
  if(owners.has(art)&&owners.get(art)!==e.name)errors.push('portrait collision '+e.key);
  owners.set(art,e.name);
  const marker=art.match(/#kw-foe-v(\\d+)$/);if(marker){variants++;palette.add(Number(marker[1]));}
  if(e.key.startsWith('mob:')&&(enemyArt(e.type)!==art||battlePortrait({type:e.type})!==art))errors.push('mob mismatch '+e.key);
  if(e.key.startsWith('boss:')){
   bosses++;const d=Number(e.key.split(':')[1]),k=zones[d][2].findIndex((b,i)=>kwBossKey(zones,d,i)===e.key);
   if(k<0||bossPortrait(zones[d][2][k])!==art||battlePortrait({d,bossIndex:k,type:e.type,enemy:e.name})!==art)errors.push('boss mismatch '+e.key);
  }
  if(e.key.startsWith('tower:')&&battlePortrait({tower:true,floor:Number(e.key.split(':')[1])+1,type:e.type})!==art)errors.push('legacy tower mismatch '+e.key);
 }
 return {errors,variants,bosses,entries:foeCatalog.length,keys:new Set(foeCatalog.map(e=>e.key)).size,palette:[...palette]};
`)();
assert.deepEqual(portraitAudit.errors,[]);assert.equal(portraitAudit.entries,portraitAudit.keys);assert(portraitAudit.variants>0&&portraitAudit.bosses>0);
const portraitCSS=read('src/styles/engine/05-combat-inventory.css');
for(const n of portraitAudit.palette)assert(portraitCSS.includes('#kw-foe-v'+n+'"'),'Missing palette CSS '+n);
console.log('OK codex portrait identities:',portraitAudit.entries,'entries,',portraitAudit.variants,'variant references');


// Fog of war is checked across every progression state, including the final fight.
const ui=read('src/engine/core/12-milestones-profiles.js');
const fog=new Function('zones','storyBossLevel','bossPortrait','logEscape',ui.slice(ui.indexOf('const DUNGEON_UNKNOWN_ART='),ui.indexOf('function render(){'))+'return {DUNGEON_UNKNOWN_ART,dungeonVisibleMaxLevel,dungeonBossStepState,dungeonBossStepArt,dungeonBossStepTitle,dungeonBossSteps,dungeonLocationSprite}')(zones,level,b=>'portrait:'+b[1],x=>String(x).replaceAll('"','&quot;'));
for(let i=0;i<zones.length;i++){let z=zones[i];for(let k=0;k<=z[2].length;k++){let state={d:[]};state.d[i]=k;assert.equal(fog.dungeonVisibleMaxLevel(i,state),k===z[2].length?level(i,k-1):'???');for(let j=0;j<z[2].length;j++){let expected=j<k?'done':j===k?'current':j===k+1?'next':'unknown';assert.equal(fog.dungeonBossStepState(i,j,state),expected);assert.equal(fog.dungeonBossStepArt(i,j,state),expected==='unknown'?fog.DUNGEON_UNKNOWN_ART:'portrait:'+z[2][j][1]);assert.equal(fog.dungeonBossStepTitle(i,j,state),expected==='unknown'?'???':z[2][j][1]);}let markup=fog.dungeonBossSteps(i,state);assert.equal((markup.match(/class="dungeonStep /g)||[]).length,z[2].length)}}
assert.match(ui,/dungeonVisibleMaxLevel\(i\)/);assert.match(ui,/dungeonBossSteps\(dp\)/);
console.log('OK dungeon fog of war: all progression states');

// Reusable mystery sprite is a real local WebP, not the former SVG placeholder.
assert.equal(fog.DUNGEON_UNKNOWN_ART.split('?')[0],'./assets/ui/unknown-enemy.webp');
const unknownArt=readFileSync(new URL('../assets/ui/unknown-enemy.webp',import.meta.url));
assert.equal(unknownArt.toString('ascii',0,4),'RIFF');
assert.equal(unknownArt.toString('ascii',8,12),'WEBP');

const atlas=readFileSync(new URL('../assets/ui/dungeon-locations.webp',import.meta.url));
assert.equal(atlas.toString('ascii',0,4),'RIFF');
assert.equal(atlas.toString('ascii',8,12),'WEBP');
assert.equal(atlas.readUInt16LE(26)&0x3fff,256);
assert.equal(atlas.readUInt16LE(28)&0x3fff,256);
const locationSprites=zones.map((_,i)=>fog.dungeonLocationSprite(i));
assert.equal(new Set(locationSprites).size,14);
for(let i=0;i<zones.length;i++)assert.ok(locationSprites[i].includes('background-position:'+(i%4*100/3)+'% '+(Math.floor(i/4)*100/3)+'%'));
assert.match(ui,/dungeonLocationSprite\(i\)/);
const listMarkup=ui.slice(ui.indexOf('else if(dungeonList)'),ui.indexOf('}else{let z=zones[dp]'));
assert.ok(!listMarkup.includes('bossPortrait('));
console.log('OK 14 distinct story dungeon locations');

// Boss descriptions must stay localized, stable and available throughout story progression.
for(const z of zones)for(const [type] of z[2])for(const lang of ['de','en','ru']){const desc=world.dungeonBossFlavor(type,lang);assert.ok(typeof desc==='string'&&desc.trim());assert.equal(desc,world.dungeonBossFlavor(type,lang));}
for(const [i,row] of world.KW_ANIMAL26_FOES.entries())for(const [l,lang] of ['de','en','ru'].entries())assert.equal(world.dungeonBossFlavor(world.KW_ANIMAL26_START+i,lang),row[3+l]);
assert.ok(ui.includes('dungeonBossFlavor(b[0],s.lang)'));assert.ok(ui.includes('Schlüssel in Abenteuern finden'));assert.ok(!ui.includes("ready?'Schlüssel vorhanden'"));
console.log('OK localized story boss flavor and locked key hint');

for(let i=0;i<14;i++){const end=world.DUNGEON_STORY_COUNTS[i]-1;assert.equal(world.storyDungeonEncounter(i,end).storyFinal,true);assert.equal(world.storyDungeonEncounter(i,end+1).storyFinal,false)}

// The current opponent and stage are presented once; flavor is localized.
const previews=new Function('hubLabel','s','num','logEscape','dungeonBossFlavor','FAIRY_FLOORS',combat.slice(combat.indexOf('function kwDungeonPreviewName('),combat.indexOf('function fairyView('))+'return {kwDungeonPreview,kwDungeonActions}')((...v)=>v[0],{lang:'de',eventBest:9},String,String,()=> 'Individuelle Beschreibung',100);
for(const [mode,enemy,label,flags] of [['tower','Lift-Lich · Abschnitt 48','Abschnitt 48',{tower:true}],['event','Parkbischof · Abschnitt 48','Welle 48',{tower:true,event:true}],['fairy','Parkbischof','Runde 48/100',{tower:true,fairy:true}]]){const markup=previews.kwDungeonPreview({enemy,floor:48,l:73,type:7,g:2305,x:539,...flags},mode);assert.equal(markup.split(label).length,2);assert.match(markup,/Lv 73/);assert.match(markup,/2305 \$ · 539 XP/);assert.match(markup,/kwEncounterFlavor/);assert.doesNotMatch(markup,/47 Siege|Seltenheitsbonus|Gegner folgen|Survival/);if(mode!=='tower')assert.match(markup,/Individuelle Beschreibung/)}
assert.doesNotMatch(previews.kwDungeonActions('tower','Kampf starten'),/kwDungeonChatToggle/);assert.match(previews.kwDungeonActions('fairy','Abgeschlossen',true),/disabled/);console.log('OK compact dungeon previews');

// Recover previously cleared bosses from the profile-scoped Codex after loading an older roster.
const persistenceSource=read('src/engine/core/03-profiles-saves-gm.js');
const persist=new Function('zones',persistenceSource.slice(persistenceSource.indexOf('function kwRestoreDungeonProgress('),persistenceSource.indexOf('function fresh()'))+'return {kwRestoreDungeonProgress,kwRecordDungeonVictory,kwBossKey}') (zones);
const z=zones[0],known=Object.fromEntries(z[2].slice(0,8).map(b=>['boss:'+z[0]+':'+b[1],true]));
const loaded={d:[3],keys:[true],codex:{foes:known}};
persist.kwRestoreDungeonProgress(loaded);assert.equal(loaded.d[0],8);assert.equal(loaded.keys[0],true);
persist.kwRestoreDungeonProgress(loaded);assert.equal(loaded.d[0],8);
const roundtrip=JSON.parse(JSON.stringify(loaded));persist.kwRestoreDungeonProgress(roundtrip);assert.equal(roundtrip.d[0],8);
persist.kwRecordDungeonVictory(roundtrip,{d:0,enemy:z[2][2][1]});assert.equal(roundtrip.d[0],8,'stale result must not advance another boss');
roundtrip.codex.foes['boss:'+z[0]+':'+z[2][8][1]]=true;persist.kwRecordDungeonVictory(roundtrip,{d:0,enemy:z[2][8][1]});assert.equal(roundtrip.d[0],9);
const reset={d:[0],keys:[false],codex:{foes:{['mob:'+z[2][0][1]]:true}}};persist.kwRestoreDungeonProgress(reset);assert.equal(reset.d[0],0);
const oldRoster=[[z[0],z[1],z[2].slice(0,4)]];persist.kwRestoreDungeonProgress(roundtrip,oldRoster);assert.equal(roundtrip.d[0],4);persist.kwRestoreDungeonProgress(roundtrip,zones);assert.equal(roundtrip.d[0],9);
console.log('OK dungeon save roundtrip, older roster recovery, stale victory and explicit reset');

 // Regression: reproduce the real startup order, not merely a helper call with the final roster.
const manifest=JSON.parse(read('src/engine/manifest.json'));
const core=manifest['@@KW_BLOCK_02@@'];
assert(core.indexOf('src/engine/core/03-profiles-saves-gm.js')<core.indexOf('src/engine/core/05-materials-enemies.js'));
assert(core.indexOf('src/engine/core/05-materials-enemies.js')<core.indexOf('src/engine/core/06-combat-world-ui.js'));
const bootLoad=persistenceSource.slice(persistenceSource.indexOf("let s,loaded=''"));
const bootHelpers=persistenceSource.slice(persistenceSource.indexOf('function kwRestoreDungeonProgress('),persistenceSource.indexOf('function fresh()'));
const bootCodex=combat.slice(combat.indexOf('function initCodex(){'),combat.indexOf("initCodex();let codexTab"));
const boot=new Function('zones','fullRoster','saved',read('src/engine/core/02-progression-curves.js')+bootHelpers+`
 const localStorage={getItem:k=>k==='kwars5'?JSON.stringify(saved):null};
 const key='kwars5',serverBoot=null,towerNames=[],GEAR_SLOTS=8,catalog=[],foeTypes=[];let msg='';
 function fresh(){throw Error('Unexpected fresh save')}
 function rememberItem(){}
 `+bootLoad+`
 const before=s.d.slice();
 zones.forEach((z,i)=>z[2].push(...fullRoster[i][2].slice(z[2].length)));
 `+bootCodex+`
 initCodex();
 return {before,state:s};
 `);
function bootFixture(d,foes={}){
 const saved={version:9,balanceVersion:13,contentVersion:14,level:1,xp:0,gold:500,energy:100,rooms:Array(13).fill(0),d,keys:d.map(k=>k>0),eq:Array(6).fill(null),bag:[],stats:[10,10,10,10,10],codex:{items:{},foes}};
 const partial=zones.map((z,i)=>[z[0],z[1],z[2].slice(0,previous[i])]);
 return boot(partial,zones,saved);
}
let bootCases=0;
for(let i=0;i<zones.length;i++)for(let k=0;k<=zones[i][2].length;k++){
 const d=zones.map(()=>0);d[i]=k;
 const result=bootFixture(d);
 assert.deepEqual(result.before,d,'Profile load must not truncate raw saved counters');
 assert.deepEqual(result.state.d,d,'Full startup must preserve each exact saved stage');
 assert.equal(result.state.keys[i],k>0);
 const reload=bootFixture(result.state.d,result.state.codex.foes);
 assert.deepEqual(reload.state.d,d,'Second reload must not change stage');
 bootCases++;
}
const allCleared=zones.map(z=>z[2].length);
const stableIds=zones.flatMap((z,i)=>z[2].map((b,k)=>persist.kwBossKey(zones,i,k)));assert.equal(new Set(stableIds).size,stableIds.length);const renamed=zones.map(z=>[z[0]+' renamed',z[1],z[2].map(b=>[b[0],b[1]+' renamed'])]);assert.deepEqual(renamed.flatMap((z,i)=>z[2].map((b,k)=>persist.kwBossKey(renamed,i,k))),stableIds);const numericKnown=Object.fromEntries(stableIds.map(id=>[id,true]));assert.deepEqual(bootFixture(previous,numericKnown).state.d,allCleared);assert.equal(bootFixture(previous,numericKnown).state.codex.schema,2);
const duplicate= [["zone",1,[[4,"first"],[4,"second"]]]];assert.notEqual(persist.kwBossKey(duplicate,0,0),persist.kwBossKey(duplicate,0,1));const inserted=[["renamed",1,[[99,"new"],...duplicate[0][2]]]];assert.equal(persist.kwBossKey(inserted,0,2),persist.kwBossKey(duplicate,0,1));
const allKnown=Object.fromEntries(zones.flatMap(z=>z[2].map(b=>['boss:'+z[0]+':'+b[1],true])));
assert.deepEqual(bootFixture(previous,allKnown).state.d,allCleared,'Recover all previously cleared extensions immediately, without fighting');
assert.deepEqual(bootFixture(allCleared).state.d,allCleared,'Even counters without a Codex survive startup');
assert.deepEqual(bootFixture(zones.map(()=>0)).state.d,zones.map(()=>0),'Fresh save stays fresh');
console.log('OK actual startup order: '+bootCases+' exact progression states, repeat reloads, full roster recovery and fresh saves');

// Cosmetic aliases preserve a cleared boss even when only the old Codex title survived.
for(const [oldTitle,newTitle] of [['Raymond Reddington – Pfandlisten-Pate','Raymond Reddington – Der Concierge'],['Dembe – Meister der Geduld','Dembe – Der Stoiker'],['Der Hotelgast ohne Check-out','John Wick – Der Exkommunizierte'],['Der Hotelgast ohne Check-out','John Slick – Der Exkommunizierte'],['Dembe – Meister der Geduld','Demba Zuno – Der Stoiker'],['Raymond Reddington – Pfandlisten-Pate','Red Raymond – Der Concierge']]){const state={d:[0],keys:[false],codex:{foes:{['boss:Alias:'+oldTitle]:true}}};persist.kwRestoreDungeonProgress(state,[['Alias',1,[[42,newTitle]]]]);assert.equal(state.d[0],1);assert.equal(state.codex.foes['boss:0:42:0'],true);}

// Entire enemy pool cycles without repeats; cooldown and rank persist across JSON round-trips.
const extraModes=new Function('foeTypes','KW47_FOE_START','KW_ACTION26_START','setInterval','KW_HORROR26_START','hubLabel',combat.slice(combat.indexOf('const FAIRY_TITLE='),combat.indexOf('// Shared encounter preview:'))+'return {FAIRY_FLOORS,kwCycleFoe,fairyProgress,fairyLevel,kwFairyEncounter,kwVipEncounter,kwVipBegin,kwVipFinish,kwVipLeft}')(Array.from({length:400},(_,i)=>['foe '+i]),200,0,()=>{},300,(...v)=>v[0]);assert.equal(extraModes.FAIRY_FLOORS,1000);for(const count of [37,50,100,333,400]){const ids=Array.from({length:count},(_,n)=>extraModes.kwCycleFoe(n,count));assert.equal(new Set(ids).size,count);assert.notEqual(ids.at(-1),extraModes.kwCycleFoe(count,count));}assert.equal(extraModes.fairyProgress({fairyTower:100}),100);assert.equal(extraModes.kwFairyEncounter({fairyTower:999}).floor,1000);assert.equal(extraModes.kwFairyEncounter({fairyTower:1000}),null);assert.equal(extraModes.fairyLevel(100),950);const unlockedVip=()=>Object.fromEntries([200,4,0,8,10,118,2,6,7,12,107,117,128,5].map(id=>[id,{wins:3,ready:0}]));const state={level:50,vipLounge:unlockedVip()},vip=extraModes.kwVipEncounter(3,state);assert(extraModes.kwVipBegin(vip,state,1000));assert(!extraModes.kwVipBegin(vip,state,1001));extraModes.kwVipFinish(vip,true,state,2000);const restored=JSON.parse(JSON.stringify(state));assert.equal(extraModes.kwVipLeft(3,restored,2000),600000);assert.equal(extraModes.kwVipLeft(5,restored,2000),0);assert(extraModes.kwVipEncounter(3,restored).l>vip.l);assert.equal(extraModes.kwVipEncounter(3,restored).floor,2);

assert.equal(world.KW_HORROR26_FOES.length,30);assert.equal(world.KW_HORROR26_START,world.KW_ANIMAL26_START+world.KW_ANIMAL26_FOES.length);for(const [i,r] of world.KW_HORROR26_FOES.entries()){assert.equal(r.length,8);assert.equal(world.foes[world.KW_HORROR26_START+i][1],r[6]);assert.equal(world.dungeonBossFlavor(world.KW_HORROR26_START+i,'en'),r[4])}console.log('OK 30 appended horror enemy IDs and dedicated portraits');

const isaac=extraModes.kwVipEncounter(118,{level:50});assert.equal(isaac.type,318);assert.match(isaac.enemy,/Isaac Klempke/);assert.equal(extraModes.kwVipEncounter(128,{level:50}).type,328);assert.equal(extraModes.kwVipEncounter(3,restored).floor,2);

const vipChat=read('src/engine/features/02-chat-dialogue.js');const vipData=new Function(vipChat.slice(vipChat.indexOf('const KW_UNDERWORLD_SPEECH='),vipChat.indexOf('function kwUnderworldSpeech('))+'return {kwVipDraw,KW_UNDERWORLD_SPEECH,KW_VIP_SPEECH}')();for(const rows of [...vipData.KW_UNDERWORLD_SPEECH,...Object.values(vipData.KW_VIP_SPEECH)])for(const pool of rows)assert(pool.length>=3&&pool.every(line=>line.length===3));const pool=['a','b','c','d'];let prev=null;for(let round=0;round<5;round++){const picked=Array.from({length:4},()=>vipData.kwVipDraw('test',pool,()=>.3));assert.equal(new Set(picked).size,4);assert.notEqual(picked[0],prev);prev=picked.at(-1)}

assert.equal(extraModes.kwVipEncounter(3,{level:50}).variance,1.80);assert.equal(extraModes.kwVipEncounter(3,{level:50,vipLounge:{3:{wins:1000,ready:0}}}).variance,3.1);assert.match(combat,/class="fightPortraitRow"/);

const brain=new Function('hubLabel','kwVipRecord',vipChat.slice(vipChat.indexOf('const KW_UNDERWORLD_SPEECH='),vipChat.indexOf('const chat46OldBoss='))+'return {kwVipContext,kwVipBrain,kwVipObserve,kwVipEvent,kwVipChooseEvent,kwVipLine,kwVipDuet,KW_VIP_REACTIONS,KW_VIP_EXCHANGE_BANK,kwVipPairedLine}')((...a)=>a[0],()=>({attempts:2,wins:1}));assert.equal(Object.keys(brain.KW_VIP_REACTIONS).length,15);const fight={o:{vip:true,vipId:3,floor:2},running:true,turn:1,e:800,eh:1000,h:900,p:{hp:1000},phase:0};brain.kwVipObserve(fight,true,100,true,false);fight.turn=3;brain.kwVipObserve(fight,true,100,true,false);assert.equal(brain.kwVipChooseEvent(fight),'critical');const criticalReply=brain.kwVipLine(fight,'critical',0);assert(brain.KW_VIP_EXCHANGE_BANK[3].critical.some(row=>row[0]===criticalReply));assert(brain.kwVipBrain(fight).pendingPrompt);brain.kwVipBrain(fight).used.critical=3;fight.turn=10;fight.h=200;assert.equal(brain.kwVipChooseEvent(fight),'advantage');assert.equal(brain.kwVipContext(fight,{wins:1,attempts:3,lastOutcome:'loss'}).attempts,3);assert.equal(brain.kwVipDuet(fight).length,2);const mem={level:50,vipLounge:unlockedVip()},enc=extraModes.kwVipEncounter(3,mem);assert(extraModes.kwVipBegin(enc,mem,1000));extraModes.kwVipFinish(enc,false,mem,2000);assert.equal(mem.vipLounge[3].attempts,1);assert.equal(mem.vipLounge[3].losses,1);assert.equal(mem.vipLounge[3].lastOutcome,'loss');console.log('OK: context-aware VIP dialogue, duets and persistent encounter memory');

assert.match(combat,/!vip&&!g.left&&g.turn<b.turn-1/);assert.match(combat,/class="kwDembeArt"/);assert.match(read('src/styles/engine/04-arena.css'),/\.kwRedCompanion \{[^}]*grid-template-rows:minmax\(0,1fr\) auto 4px/);assert.equal(brain.kwVipDuet(fight,'rescue').length,2);

// VIP GM time factor only applies to the active profile, reset never changes rank or history.
const gmVipState={level:50,vipLounge:{...unlockedVip(),3:{wins:4,ready:600000,attempts:9,losses:5,lastOutcome:'loss'},5:{wins:2,ready:600000}}};let gmVipFactor=0;
const gmVip=new Function('foeTypes','KW47_FOE_START','KW_ACTION26_START','setInterval','KW_HORROR26_START','hubLabel','s','gmTimeFactor',combat.slice(combat.indexOf('const FAIRY_TITLE='),combat.indexOf('// Shared encounter preview:'))+'return {kwVipEncounter,kwVipBegin,kwVipFinish,kwVipLeft,kwVipDuration,kwVipResetTimers}')(Array.from({length:400},(_,i)=>['foe '+i]),200,0,()=>{},300,(...v)=>v[0],gmVipState,k=>k==='vip'?gmVipFactor:1);
gmVip.kwVipResetTimers(gmVipState);assert.equal(gmVip.kwVipLeft(3,gmVipState,1000),0);assert.equal(gmVip.kwVipLeft(5,gmVipState,1000),0);assert.equal(gmVipState.vipLounge[3].wins,4);assert.equal(gmVipState.vipLounge[3].attempts,9);assert.equal(gmVipState.vipLounge[3].losses,5);gmVipState.vipLounge[5].wins=3;const gmBoss=gmVip.kwVipEncounter(3,gmVipState);assert(gmVip.kwVipBegin(gmBoss,gmVipState,1000));gmVip.kwVipFinish(gmBoss,false,gmVipState,2000);assert.equal(gmVip.kwVipLeft(3,gmVipState,2000),0);gmVipFactor=.1;assert(gmVip.kwVipBegin(gmBoss,gmVipState,3000));gmVip.kwVipFinish(gmBoss,false,gmVipState,4000);assert.equal(gmVip.kwVipLeft(3,gmVipState,4000),60000);assert.equal(gmVip.kwVipDuration({level:50}),600000);gmVipFactor=1;assert.equal(gmVip.kwVipDuration(gmVipState),600000);assert.match(read('src/engine/core/03-profiles-saves-gm.js'),/GM_TIME_KEYS=\[[^\]]*'vip'/);assert.match(read('src/engine/core/12-milestones-profiles.js'),/if\(k==='vip'\)kwVipResetTimers\(s\)/);console.log('OK GM VIP cooldown factor and cooldown-only reset');

// Schrotformers are ordinary appended foes; legacy IDs and story rosters remain stable.
assert.equal(world.KW_SCHROT_START,world.KW_HORROR26_START+world.KW_HORROR26_FOES.length);
assert.equal(world.KW_SCHROT_FOES.length,18);
const schrotIds=world.foes.map((_,i)=>i).filter(i=>world.kwSchrotFaction(i));
assert.equal(schrotIds.length,20);
assert.equal(schrotIds.filter(i=>world.kwSchrotFaction(i)==='schrottbot').length,10);
assert.equal(schrotIds.filter(i=>world.kwSchrotFaction(i)==='defekticon').length,10);
for(const [i,r] of world.KW_SCHROT_FOES.entries()){const id=world.KW_SCHROT_START+i;assert.equal(world.foes[id][0],r[0]);assert.equal(world.foes[id][1],r[6]);assert.equal(r.length,11);for(const [l,lang] of ['de','en','ru'].entries())assert.equal(world.dungeonBossFlavor(id,lang),r[3+l]);}
assert.ok(world.kwSchrotFoe(world.foes.findIndex(r=>r[0]==='Optimus Schrott'))[3].includes('Megaschrott'));
assert.equal(new Set(schrotIds.map(i=>world.foes[i][1])).size,20);
console.log('OK: 20 Schrotformers, 18 new portraits, stable IDs and localized lore');

// Verify all authored VIP exchanges and first repeat recognition.
assert.equal(Object.keys(brain.KW_VIP_EXCHANGE_BANK).length,14);
for(const [id,contexts] of Object.entries(brain.KW_VIP_EXCHANGE_BANK)){
 const rows=Object.values(contexts).flat();assert.equal(rows.length,20);assert.equal(new Set(rows.map(r=>r[0])).size,20);
 for(const row of rows)assert(row.length===3&&row.every(x=>typeof x==='string'&&x.trim()));
 for(const [event,pool] of Object.entries(contexts)){const b={o:{vip:true,vipId:Number(id)},turn:0};let spoken=new Set();for(let i=0;i<pool.length;i++){const reply=brain.kwVipPairedLine(b,event);assert(reply&&brain.kwVipBrain(b).pendingPrompt);spoken.add(reply)}assert.equal(spoken.size,pool.length);assert.equal(brain.kwVipPairedLine(b,event),null)}
}
const redRepeat={o:{vip:true,vipId:3},turn:0};assert(brain.kwVipPairedLine(redRepeat,'rematch'));assert.match(brain.kwVipBrain(redRepeat).pendingPrompt,/Blacklister/);
console.log('OK: 280 localized paired VIP variants, repeat recognition and no in-fight reply repetition');

// Actual encounter routing: first visit, next four visits and phase transitions.
const routeSource=vipChat.slice(vipChat.indexOf('const KW_UNDERWORLD_SPEECH='),vipChat.indexOf('const chat46OldBoss='));
let routeRecord={attempts:1,wins:0};const route=new Function('hubLabel','kwVipRecord',routeSource+'return {kwUnderworldSpeech,kwVipBrain,KW_VIP_EXCHANGE_BANK,kwVipDuet}')((...a)=>a[0],()=>routeRecord);
const firstVisit={o:{vip:true,vipId:3},turn:0};assert.equal(route.kwUnderworldSpeech(firstVisit,0),route.KW_VIP_EXCHANGE_BANK[3].intro[0][0]);
const rematches=new Set();for(let attempt=2;attempt<=5;attempt++){routeRecord={attempts:attempt,wins:0,lastOutcome:'loss'};const next={o:{vip:true,vipId:3},turn:0};const line=route.kwUnderworldSpeech(next,0);rematches.add(line);if(attempt===2)assert.match(route.kwVipBrain(next).pendingPrompt,/Blacklister/);next.turn=4;const phaseLine=route.kwUnderworldSpeech(next,1);assert(route.KW_VIP_EXCHANGE_BANK[3].armor.some(r=>r[0]===phaseLine));}
assert.equal(rematches.size,4);assert(!/\bDembe\b|Дембе/.test(routeSource));console.log('OK actual VIP encounter routing and Demba display name');

// New chain: no skipped ranks, stable saved wins and final Red after John.
const chain={level:50};const order=[200,8,6,7,128,0,107,10,2,12,117,118,4,5,3];assert(!extraModes.kwVipBegin(extraModes.kwVipEncounter(8,chain),chain,0));
for(let i=0;i<order.length;i++){const id=order[i],now=(i+1)*1200000,o=extraModes.kwVipEncounter(id,chain);assert.equal(o.floor,1);if(i+1<order.length)assert(!extraModes.kwVipBegin(extraModes.kwVipEncounter(order[i+1],chain),chain,now));assert(extraModes.kwVipBegin(o,chain,now));extraModes.kwVipFinish(o,true,chain,now+1);assert.equal(extraModes.kwVipEncounter(id,chain).floor,2);}
const lost={level:50},momoLoss=extraModes.kwVipEncounter(200,lost);assert(extraModes.kwVipBegin(momoLoss,lost,0));extraModes.kwVipFinish(momoLoss,false,lost,1);assert(!extraModes.kwVipBegin(extraModes.kwVipEncounter(8,lost),lost,1200000));
const oldSave={level:50,vipLounge:{200:{wins:3,ready:123},4:{wins:3,ready:456}}};assert(extraModes.kwVipBegin(extraModes.kwVipEncounter(0,oldSave),oldSave,1000));assert(extraModes.kwVipBegin(extraModes.kwVipEncounter(4,oldSave),oldSave,1000));assert.equal(oldSave.vipLounge[200].ready,123);assert.equal(oldSave.vipLounge[4].wins,3);const roundTrip=JSON.parse(JSON.stringify(oldSave));assert.equal(roundTrip.vipLounge[0].unlocked,true);assert(!extraModes.kwVipBegin(extraModes.kwVipEncounter(3,roundTrip),roundTrip,1200000));console.log('OK first-win VIP progression, loss gating, stable ID migration, saved access and final Red after John');
