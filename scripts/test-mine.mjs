import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {runInNewContext} from 'node:vm';
const read=p=>readFileSync(new URL('../'+p,import.meta.url),'utf8');
let now=1800000000000,write=true;
const c={MATERIALS:[],s:{level:50,gold:1000000,premium:0,energy:100,mats:{scrap:10000,bolts:10000,precision:10000,stone:10000,iron_ore:10000,copper_ore:10000},activities62:{tool:0,excavations:0}},page:'Kristallmine',battle:null,
 Date:class extends Date{static now(){return now}},setInterval:()=>0,confirm:()=>true,hubLabel:(...x)=>x[0],foeTypes:Array.from({length:40},(_,i)=>['Foe '+i]),KW_ACTIVITY_FOES:{Kristallmine:[5,14,15,21,30,33]},
 kwActivityAccess:id=>c.page===id&&c.s.level>=50&&!c.battle?.running,kwFeatureAllowed:()=>c.s.level>=50,
 kwActivityState:()=>c.s.activities62,kwActivityTick:()=>{},regen:()=>{},save:()=>write,render:()=>{},
 spendEnergy:n=>{if(c.s.energy<n)return false;c.s.energy-=n;return true},
 materialName:k=>k,consumeMaterials:req=>{if(!Object.entries(req).every(([k,n])=>(c.s.mats[k]||0)>=n))return false;for(const [k,n] of Object.entries(req))c.s.mats[k]-=n;return true},
 addMaterial:(k,n)=>{c.s.mats[k]=(c.s.mats[k]||0)+n;return n},kwCodexLocalName:o=>o.name,
 kwSimBattle:()=>({won:true}),kwSimModel:p=>p.sim,kwSimSpend:(p,n)=>{if(p.state.energy<n)return false;p.state.energy-=n;return true},kwSimMat:(p,k,n)=>{p.state.mats[k]=(p.state.mats[k]||0)+n;return n},kwSimCount:()=>{}
};
runInNewContext(read('src/engine/core/05-mine-materials.js')+'\n'+read('src/engine/features/activities/mine-model.js')+'\n'+read('src/engine/features/activities/mine-production.js')+'\n'+read('src/engine/features/activities/gathering.js').split('\n').find(l=>l.startsWith('function kwMinePrice('))+'\n'+read('src/engine/features/activities/mine-routes.js')+'\n'+read('src/engine/features/activities/mine-background.js')+'\n'+read('src/engine/features/activities/mine-runtime.js'),c);
const json=x=>JSON.parse(JSON.stringify(x));
let m=c.kwMineState();m.seed=1234;
assert.deepEqual(json(c.kwMineNeighbours(m)),['1:0']);
for(const bad of ['__proto__','toString','1:99','-1:0','1:01','999999999999:0',null])assert.equal(c.kwMineCoords(bad),null);
const terrain=json(c.kwMineTerrain(m,'55:-19'));assert.deepEqual(json(c.kwMineTerrain(JSON.parse(JSON.stringify(m)),'55:-19')),terrain);
assert.equal(c.kwMineMove('2:0'),false,'No teleport to undiscovered depths');
assert(c.kwMineMove('1:0'));assert.equal(c.s.energy,98);assert.equal(c.kwMineMove('2:0'),false,'Must secure the vein before descending');
assert(c.kwMineStart());assert.equal(c.s.energy,88);assert.equal(c.s.activities62.excavations,1);
assert.equal(c.kwMineStart(),false);assert.equal(c.kwMineMove('0:0'),false);assert.equal(c.kwMineClaim(),false);
const job=json(c.s.mine.job);assert.equal(job.end-job.start,180000);
c.s=JSON.parse(JSON.stringify(c.s));assert.deepEqual(json(c.kwMineState().job),job,'Reload preserves exact job/reward/encounters');
now=job.waves[2].at+1;const beforeReward=c.s.premium;
for(let guard=0;c.s.mine.job.wave<3&&guard<5;guard++){
 c.kwMineSettle(now);const e=c.s.activities62.encounter;
 if(e){assert.equal(c.kwMineClaim(),false,'Offline time cannot bypass enemies');c.s.activities62.encounter.status='fighting';assert(c.kwMineCompleteBattle({o:json(e.enemy),win:true}));}
}
assert.equal(c.s.mine.job.wave,3);assert.equal(c.s.premium,beforeReward);
now=job.end+1;const before=json(c.s);write=false;assert.equal(c.kwMineClaim(),false);assert.deepEqual(json(c.s),before,'Failed save rolls back every reward and job flag');write=true;
assert(c.kwMineSettle(now));const claimed=json(c.s);assert.equal(c.kwMineClaim(),false);assert.deepEqual(json(c.s),claimed,'A haul pays exactly once');
assert(c.s.mine.nodes['1:0'].cleared);assert(c.kwMineBuildCamp());m=c.kwMineState();let camp=m.camps['1:0'];
assert.equal(c.kwMineCampLevel(camp),3);assert.equal(c.kwMineEfficiency(m),.05);
for(const part of ['miners','defence','processing']){while(camp[part]<10){assert(c.kwMineUpgradeCamp(part));camp=c.kwMineState().camps['1:0']}}
assert.equal(c.kwMineEfficiency(c.kwMineState()),.5);assert.equal(c.kwMineUpgradeCamp('miners'),false);
assert.equal(c.kwMineDuration(c.kwMineState(),0),120000);
now=camp.nextRaid+1;assert(c.kwMineSettle(now));assert.equal(c.kwMineState().camps['1:0'].status,'raid');assert.equal(c.kwMineEfficiency(c.kwMineState()),0);
c.kwSimBattle=()=>({won:false});now=c.kwMineState().camps['1:0'].raidEnd+1;assert(c.kwMineSettle(now));assert.equal(c.kwMineState().camps['1:0'].status,'occupied');
assert(c.kwMineDefend());c.s.activities62.encounter.status='fighting';assert(c.kwMineCompleteBattle({o:json(c.s.activities62.encounter.enemy),win:true}));assert.equal(c.kwMineEfficiency(c.kwMineState()),.5,'Recapture preserves all upgrades');
// Revisit a camp and the entrance using graph edges; camps must not block traversal.
assert(c.kwMineMove('0:0'));assert(c.kwMineMove('1:0'));
// Force a real generated wall into the frontier, then verify spend-once opening.
m=c.kwMineState();let wall;
for(let d=2;d<100&&!wall;d++)for(let lane=1-d;lane<d;lane++){const id=c.kwMineId(d,lane);if(c.kwMineTerrain(m,id).wall&&!['empty','outpost'].includes(c.kwMineTerrain(m,id).kind)&&c.kwMineLinked(m,id,(d-1)+':'+lane)){wall=id;break}}
const pos=c.kwMineCoords(wall);m.position=c.kwMineId(pos.depth-1,Math.max(1-pos.depth,Math.min(pos.depth-1,pos.lane)));m.nodes[m.position]={visited:true,cleared:true};c.kwMineReveal(m);m.selected=wall;
const charges=m.charges;assert(c.kwMineBlast());assert.equal(c.kwMineState().charges,charges-1);assert.equal(c.kwMineBlast(),false);assert(c.kwMineMove(wall));
assert(c.kwMineStart());m=c.kwMineState();m.job.waves[0].flees=false;now=m.job.waves[0].at;runInNewContext('kwMineServiceAt=Date.now();kwMineServicePage="Kristallmine";kwMineServiceState=s.mine',c);c.kwMineSettle(now);let enemy=c.s.activities62.encounter;enemy.status='fighting';assert(c.kwMineCompleteBattle({o:json(enemy.enemy),win:false}));assert.equal(c.s.mine.job,null,'Defeat loses only current haul');assert(c.s.mine.camps['1:0']);
const primary=json(c.s.mine);c.s={level:49,energy:100,gold:0,mats:{},activities62:{}};assert.equal(c.kwMineStart(),false);c.s.level=50;const fresh=c.kwMineState();assert.equal(fresh.position,'0:0');assert.equal(Object.keys(fresh.camps).length,0);assert.notDeepEqual(json(fresh),primary,'Mine is profile scoped');
// Map render work depends on the visible section, not the explored graph size.
const large=c.kwMineState();for(let i=1;i<=20000;i++)large.nodes[c.kwMineId(i,0)]={visited:true,cleared:true};
const slice=c.kwMineMapSlice(large,'19000:0');assert(slice.nodes.length<=25);assert(slice.nodes.some(n=>n.depth===19000));
// NPC gathering follows the same three-minute job; no immediate legacy loot roll.
const npc={state:{level:50,energy:100,gold:0,premium:0,mats:{}},sim:{tool:0}};c.kwSimMineAction(npc,now);assert.equal(npc.state.mine.position.split(':')[0],'1');c.kwSimMineAction(npc,now);assert(npc.state.mine.job);assert.equal(npc.state.mine.job.end-now,180000);assert.equal(npc.state.premium,0);
assert.match(read('src/engine/core/04-progression.js'),/Edelsteinwerkbank:50/);assert.match(read('src/engine/core/04-progression.js'),/Kristallmine:50/);
assert.doesNotMatch(read('src/engine/core/13-virtual-players.js'),/gemId\(pick\(GEM_FAMILIES\)/);
console.log('OK: deterministic expanding graph, route rules, saved jobs, offline encounters, single payout, save rollback, camps/50% cap, raids/recapture, walls, defeat, profile isolation, 20k-node viewport and NPC timing');

// Background settlement stays independent of navigation and unrelated fights.
const freshMine=()=>{c.s={level:50,gold:10000,premium:0,energy:100,mats:{},activities62:{tool:0}};c.page='Held';c.battle=null;const m=c.kwMineState();m.seed=1234;m.nodes['1:0']={visited:true,cleared:false};m.position='1:0';m.selected='1:0';return m};
let bg=freshMine();const started=now;bg.job=c.kwMineCreateJob(bg,'1:0',50,0,now,c.KW_ACTIVITY_FOES.Kristallmine);for(const w of bg.job.waves)w.flees=false;bg.job.reward={kind:'material',key:'iron_ore',qty:5,gem:'gem:ruby:2'};
const other={area:'Schrottplatz',status:'ready',enemy:{type:1},find:{key:'scrap',qty:3}};c.s.activities62.encounter=json(other);c.battle={running:true,o:{activity:'Schrottplatz'}};
c.kwSimBattle=()=>({won:true});now+=200000;const unpaid=json(c.s);write=false;assert.equal(c.kwMineSettle(now),false);assert.deepEqual(json(c.s),unpaid,'Save failure rolls back background fights, reports and delivery');write=true;
assert(c.kwMineSettle(now));assert.equal(c.page,'Held');assert(c.battle.running);assert.equal(c.s.mine.job,null);assert.equal(c.s.mats.iron_ore,5);assert.equal(c.s.mats['gem:ruby:2'],1);assert.deepEqual(json(c.s.activities62.encounter),other);assert.equal(c.s.mine.reports.filter(r=>r.kind==='wave').length,3);assert.equal(c.s.mine.reports.filter(r=>r.kind==='haul').length,1);
const paid=json(c.s);c.kwMineSettle(now);assert.deepEqual(json(c.s),paid,'Same elapsed time cannot pay or report twice');c.s=json(c.s);c.kwMineSettle(now);assert.deepEqual(json(c.s),paid,'Reload cannot repeat paid fights or hauls');
// Partial delivery of a two-part reward must restore the first part, too.
bg=freshMine();bg.job=c.kwMineCreateJob(bg,'1:0',50,0,now,c.KW_ACTIVITY_FOES.Kristallmine);bg.job.wave=3;bg.job.reward={kind:'material',key:'stone',qty:4,gem:'gem:topaz:1'};now=bg.job.end+1;
const deliver=c.addMaterial;c.addMaterial=(key,n)=>key.startsWith('gem:')?0:deliver(key,n);c.kwMineSettle(now);assert(c.s.mine.job);assert.equal(c.s.mats.stone,undefined);assert.equal(c.s.mine.nodes['1:0'].cleared,false);c.addMaterial=deliver;c.kwMineSettle(now);assert.equal(c.s.mats.stone,undefined,'Blocked auto-delivery backs off instead of cloning the world every second');now+=30001;c.kwMineSettle(now);assert.equal(c.s.mats.stone,4);assert.equal(c.s.mats['gem:topaz:1'],1);assert.equal(c.s.mine.job,null);
// A weak build loses its paid job without affecting camps or other activities.
bg=freshMine();bg.job=c.kwMineCreateJob(bg,'1:0',50,0,now,c.KW_ACTIVITY_FOES.Kristallmine);bg.job.waves[0].flees=false;c.kwSimBattle=()=>({won:false});now=bg.job.end+1;c.kwMineSettle(now);assert.equal(c.s.mine.job,null);assert.equal(c.s.mine.nodes['1:0'].cleared,false);assert.equal(c.s.mine.reports[0].won,false);assert.equal(Object.keys(c.s.mats).length,0);
// Offline raid timelines match partitioned updates, including capped storage.
const raidRun=split=>{const m=freshMine();m.nodes['1:0'].cleared=true;const c1=m.camps['1:0']={miners:2,processing:2,defence:2,status:'safe',stock:{},productionLast:now,nextRaid:now+1000,raidEnd:0};const start=now;let wins=0;const resolve=()=>++wins<4;if(split)for(let t=start+60000;t<start+100*3600000;t+=60000)c.kwMineAccrue(m,t,resolve);c.kwMineAccrue(m,start+100*3600000,resolve);return {camp:json(c1),wins}};
const whole=raidRun(false),parts=raidRun(true);assert.equal(whole.wins,parts.wins);assert.equal(whole.camp.status,'occupied');for(const key of Object.keys(whole.camp.stock))assert(Math.abs(whole.camp.stock[key]-parts.camp.stock[key])<1e-8);
// The production cutoff is the failed raid's deadline, with a saved report.
bg=freshMine();bg.nodes['1:0'].cleared=true;bg.camps['1:0']={miners:1,processing:1,defence:1,status:'safe',stock:{},productionLast:now,nextRaid:now+1000,raidEnd:0};const deadline=now+1000+1800000;c.kwSimBattle=()=>({won:false});now+=24*3600000;c.kwMineSettle(now);assert.equal(c.s.mine.camps['1:0'].status,'occupied');assert.equal(c.s.mine.reports[0].at,deadline);assert.equal(c.s.mine.reports[0].gold,0);const stopped=json(c.s.mine.camps['1:0'].stock);now+=3600000;c.kwMineSettle(now);assert.deepEqual(json(c.s.mine.camps['1:0'].stock),stopped);
// Strong camps survive recurring raids and receive only the small stated cash reward.
bg=freshMine();bg.nodes['1:0'].cleared=true;bg.camps['1:0']={miners:1,processing:1,defence:10,status:'safe',stock:{},productionLast:now,nextRaid:now+1000,raidEnd:0};c.kwSimBattle=()=>({won:true});const cash=c.s.gold;now+=48*3600000;c.kwMineSettle(now);assert.equal(c.s.mine.camps['1:0'].status,'safe');const rewards=c.s.mine.reports.reduce((n,r)=>n+r.gold,0);assert(rewards>0);assert.equal(c.s.gold-cash,rewards);assert.equal(c.s.premium,0);
console.log('OK: background combat and automatic hauls, offline partition equivalence, loss cutoffs, recurring defence rewards, unrelated battle isolation, full inventory rollback, reload idempotency and save rollback');

// Catch-up is bounded per service tick; ordinary actions must not turn deferred
// raids into automatic losses. Repeated ticks then finish the same timeline.
bg=freshMine();bg.nodes['1:0'].cleared=true;bg.camps['1:0']={miners:1,processing:1,defence:1,status:'safe',stock:{},productionLast:now,nextRaid:now+1000,raidEnd:0};let runs=0;c.kwSimBattle=()=>{runs++;return {won:true}};now+=40*24*3600000;c.kwMineSettle(now);assert.equal(runs,32);assert.equal(c.s.mine.camps['1:0'].status,'raid');c.page='Kristallmine';assert(c.kwMineCommit(()=>true,false));assert.equal(c.s.mine.camps['1:0'].status,'raid');for(let i=0;i<10&&c.s.mine.camps['1:0'].status==='raid';i++)c.kwMineSettle(now);assert.equal(c.s.mine.camps['1:0'].status,'safe');assert(c.s.mine.reports.length<=40);
// An already offered mining encounter also resolves outside the map.
bg=freshMine();bg.job=c.kwMineCreateJob(bg,'1:0',50,0,now,c.KW_ACTIVITY_FOES.Kristallmine);for(const w of bg.job.waves)w.flees=false;const first=bg.job.waves[0];c.s.activities62.encounter={area:'Kristallmine',status:'ready',enemy:c.kwMineEnemy(bg,'1:0',first.type,{mineStart:bg.job.start,mineWave:0})};c.page='Held';now=bg.job.end+1;c.kwMineSettle(now);assert.equal(c.s.activities62.encounter,undefined);assert.equal(c.s.mine.job,null);assert.equal(c.s.mine.reports.filter(r=>r.kind==='wave').length,3);
console.log('OK: bounded multi-week catch-up, safe deferred actions, bounded reports and pre-existing encounters');

// Expanded geology keeps old saves stable while adding empty/hostile passages.
const migrationState={mine:{version:1,seed:1234,position:'1:0',selected:'1:0',nodes:{'0:0':{visited:true,cleared:true},'1:0':{visited:true,cleared:true},'4:0':{visited:false,cleared:false}},camps:{},charges:2,log:[],job:null}};
const oldKinds=Object.fromEntries(Object.keys(migrationState.mine.nodes).map(id=>[id,c.kwMineTerrain(migrationState.mine,id).kind]));const migrated=c.kwMineEnsure(migrationState);for(const [id,kind] of Object.entries(oldKinds)){assert.equal(c.kwMineTerrain(migrated,id).kind,kind);assert.equal(c.kwMineInfluence(migrated,id),null)}
let geology=freshMine(),types={};for(let depth=4;depth<60;depth++)for(let lane=-depth;lane<=depth;lane++){const id=depth+':'+lane,t=c.kwMineTerrain(geology,id);if(!types[t.kind]&&!t.wall&&Math.abs(lane)<depth&&c.kwMineLinked(geology,id,(depth-1)+':'+lane)&&c.kwMinePassageCandidates(id).some(to=>c.kwMineCoords(to).depth===depth+1&&c.kwMineLinked(geology,id,to)&&!c.kwMineTerrain(geology,to).wall))types[t.kind]=id}assert(types.empty&&types.outpost&&types.iron_ore&&types.crystal&&types.gem);
for(const kind of ['empty','outpost'])assert.equal(c.kwMineReward(geology,types[kind],100,20),null,'No ore or gems from non-deposit nodes');
// Multi-node travel pays for every step and cannot skip a blocking vein or post.
geology=freshMine();for(let d=1;d<=4;d++)geology.nodes[d+':0']={visited:true,cleared:true,opened:true};geology.deepest=4;c.page='Kristallmine';geology.position='4:0';geology.selected='0:0';const path=json(c.kwMineRoute(geology,'0:0'));assert.equal(path.length,4);const energy=c.s.energy;assert(c.kwMineTravel('0:0'));assert.equal(c.s.energy,energy-8);assert.equal(c.s.mine.position,'0:0');
const travelState=json(c.s);write=false;assert.equal(c.kwMineTravel('4:0'),false);assert.deepEqual(json(c.s),travelState);write=true;
c.s.energy=1;assert.equal(c.kwMineTravel('4:0'),false);assert.equal(c.s.mine.position,'0:0');c.s.energy=100;
for(const kind of ['empty','outpost','iron_ore']){const m=freshMine();c.page='Kristallmine';const target=types[kind],p=c.kwMineCoords(target),from=(p.depth-1)+':'+Math.min(p.depth-1,Math.max(1-p.depth,p.lane));m.position=from;m.nodes[from]={visited:true,cleared:true};m.nodes[target]={visited:false,cleared:false,opened:true};c.kwMineReveal(m);assert(c.kwMineMove(target));assert.equal(c.s.mine.nodes[target].cleared,kind==='empty');const next=c.kwMineNeighbours(c.s.mine).find(id=>c.kwMineCoords(id).depth===p.depth+1&&!c.kwMineTerrain(c.s.mine,id).wall);assert(next);assert.equal(c.kwMineCanMove(c.s.mine,next),kind==='empty');if(kind==='empty'){assert.equal(c.kwMineStart(),false);assert.equal(c.kwMineBuildCamp(),false)}}
// An outpost assault uses ordinary combat rules, costs energy and pays once.
let post=freshMine();post.position=types.outpost;post.selected=types.outpost;post.nodes[types.outpost]={visited:true,cleared:false};post.deepest=c.kwMineCoords(types.outpost).depth;c.page='Kristallmine';const assaultEnergy=c.s.energy;assert(c.kwMineAssault());assert.equal(c.s.energy,assaultEnergy-8);assert(c.s.activities62.encounter.enemy.mineOutpost);c.s.activities62.encounter.status='fighting';const assault=json(c.s.activities62.encounter.enemy),cashBefore=c.s.gold;assert(c.kwMineCompleteBattle({o:assault,win:true}));assert(c.s.mine.nodes[types.outpost].cleared);assert(c.s.gold>cashBefore);assert.equal(c.s.premium,0);const cashPaid=c.s.gold;assert.equal(c.kwMineAssault(),false);assert.equal(c.s.gold,cashPaid);assert(c.s.mine.reports.some(r=>r.kind==='outpost'&&r.won));
// Influence is regional and deterministic, and doubles only raw extraction.
let influenced;for(let depth=4;depth<80&&!influenced;depth++)for(let lane=-depth;lane<=depth;lane++){const t=c.kwMineTerrain(post,depth+':'+lane);if(t.influence&&t.kind==='iron_ore'){influenced=t;break}}assert(influenced);assert.equal(c.kwMineInfluence(post,influenced.id).id,c.kwMineInfluence(json(post),influenced.id).id);const zoneReward=c.kwMineReward(post,influenced.id,100,0,()=>.5);assert.equal(zoneReward.qty,8);const control=json(post);control.nodes[influenced.id]={legacy:true};assert.equal(c.kwMineReward(control,influenced.id,100,0,()=>.5).qty,4);assert.equal(c.kwMineNodeDuration(post,influenced.id,0),216000);
// Timed tools require real mine progression and raw materials, not just cash.
runInNewContext(read('src/engine/features/activities/mine-view.js').split('function kwMineBoardUpgradeTool(){')[1].split('function kwMineTravelButton')[0].replace(/^/,'function kwMineBoardUpgradeTool(){'),c);
c.kwMineAffordable=p=>c.s.gold>=p.gold&&Object.entries(p.req).every(([k,n])=>(c.s.mats[k]||0)>=n);
let tools=freshMine();c.page='Kristallmine';c.s.gold=1000000000;for(const k of ['scrap','precision','stone','iron_ore','coal','copper_ore','tin_ore','quartz','zinc_ore','bauxite'])c.s.mats[k]=100000;const toolBefore=json(c.s);write=false;assert.equal(c.kwMineBoardUpgradeTool(),false);assert.deepEqual(json(c.s),toolBefore);write=true;assert(c.kwMineBoardUpgradeTool());assert.equal(c.s.activities62.tool,0);assert.equal(c.s.mine.toolUpgrade.target,1);const paidTool=json(c.s);assert.equal(c.kwMineBoardUpgradeTool(),false);assert.deepEqual(json(c.s),paidTool);c.s=json(c.s);now=c.s.mine.toolUpgrade.end-1;c.kwMineSettle(now);assert.equal(c.s.activities62.tool,0);now++;c.kwMineSettle(now);assert.equal(c.s.activities62.tool,1);assert(!c.s.mine.toolUpgrade);assert.equal(c.kwMineBoardUpgradeTool(),false,'Cash cannot skip depth and completed-haul requirements');assert.equal(c.s.activities62.tool,1);assert(c.kwMinePrice(19).gold>c.kwMinePrice(9).gold*100);
console.log('OK: legacy geology preservation, empty routes, hostile gates, paid shortest routes, regional yield, single outpost rewards and timed twenty-tier tool progression');

// Growing the graph does not grow the geometry cache or repeat path searches.
let perf=freshMine();for(let d=1;d<=10;d++)perf.nodes[d+':0']={visited:true,cleared:true,opened:true};perf.position='0:0';perf.selected='8:0';for(let i=1000;i<51000;i++)perf.nodes[i+':0']={visited:true,cleared:true};perf.deepest=50999;
c.kwMineRoute(perf,'8:0');const searches=c.kwMineCache(perf).stats.routeSearches;for(let i=0;i<100;i++)c.kwMineRoute(perf,'8:0');assert.equal(c.kwMineCache(perf).stats.routeSearches,searches);c.kwMineGraphChanged(perf);c.kwMineRoute(perf,'8:0');assert.equal(c.kwMineCache(perf).stats.routeSearches,searches+1);
for(let i=1;i<10000;i++)c.kwMineTerrain(perf,i+':0');assert(c.kwMineCache(perf).terrain.size<=2048);assert(c.kwMineCache(perf).regions.size<=128);for(let i=19000;i<19025;i++)c.kwMineTerrain(perf,i+':0');const misses=c.kwMineCache(perf).stats.terrainMisses;for(let repeat=0;repeat<50;repeat++)for(let i=19000;i<19025;i++)c.kwMineTerrain(perf,i+':0');assert.equal(c.kwMineCache(perf).stats.terrainMisses,misses);perf.seed++;c.kwMineTerrain(perf,'19000:0');assert.equal(c.kwMineCache(perf).stats.terrainMisses,1,'A seed change invalidates cached geology');
// Outpost prices grow faster than linearly, and depth affects building/upgrades.
let economy=freshMine();const firstCampCost=c.kwMineCampPrice(economy,'1:0').gold;for(let i=1;i<=9;i++)economy.camps[i+':0']={miners:1,processing:1,defence:1,status:'safe'};const tenth=c.kwMineCampPrice(economy,'1:0').gold;assert(tenth>firstCampCost*20);assert(c.kwMineCampPrice(economy,'120:0').gold>tenth);assert(c.kwMineCampPrice(economy,'1:0').req.iron_ore>0);economy.camps['120:0']={miners:1,processing:1,defence:1,status:'safe'};assert(c.kwMineCampPrice(economy,'120:0','miners').gold>c.kwMineCampPrice(economy,'1:0','miners').gold);
for(const kind of ['wave','camp','outpost']){const shallow=c.kwMineCombatProfile(economy,'1:0',50,kind,1),deep=c.kwMineCombatProfile(economy,'120:0',50,kind,1),deeper=c.kwMineCombatProfile(economy,'360:0',50,kind,1);assert(deep.l>shallow.l&&deeper.l>deep.l);assert(deep.difficulty>shallow.difficulty&&deeper.difficulty>deep.difficulty);assert(Number.isFinite(deeper.difficulty))}
const guard={defence:1};assert(c.kwMineRaidInterval(guard,120)<c.kwMineRaidInterval(guard,1));assert(c.kwMineRaidInterval({defence:10},120)>c.kwMineRaidInterval(guard,120));assert(Number.isSafeInteger(c.kwMineRaidInterval(guard,120)));
// Passive-only settlement does not clone the world graph, still rolls back.
let passive=freshMine();passive.nodes['1:0'].cleared=true;passive.camps['1:0']={miners:1,processing:1,defence:1,status:'safe',stock:{},productionLast:now,nextRaid:now+1000,raidEnd:0};c.kwSimBattle=()=>({won:true});const passiveBefore=json(c.s),graph=passive.nodes;now+=3600000;write=false;assert.equal(c.kwMineSettle(now),false);assert.equal(c.s.mine.nodes,graph);assert.deepEqual(json(c.s),passiveBefore);write=true;c.kwMineSettle(now);assert(c.s.mine.reports.some(r=>r.kind==='camp'&&r.won));
console.log('OK: 50k-node bounded caches and route reuse, safe passive snapshots, progressive empire/depth prices, uncapped combat depth and defence-aware raid pressure');

// The new maze has orthogonal, symmetric passages, dead ends, branches and
// loops. Every generated node has a finite route back to the entrance.
const sparse=freshMine();let horizontal=0,junctions=0,deadEnds=0,empty=0,total=0;
for(let depth=2;depth<60;depth++)for(let lane=-depth;lane<=depth;lane++){
 const id=depth+':'+lane,edges=c.kwMinePassageCandidates(id).filter(to=>c.kwMineLinked(sparse,id,to));
 assert(edges.length>=1&&edges.length<=4);if(edges.length===1)deadEnds++;if(edges.length>=3)junctions++;
 for(const to of edges){const p=c.kwMineCoords(to);assert.equal(Math.abs(p.depth-depth)+Math.abs(p.lane-lane),1);assert(c.kwMineLinked(sparse,to,id));if(p.depth===depth)horizontal++}
 let node=id;for(let steps=0;node!=='0:0';steps++){assert(steps<depth*2+1);const parent=c.kwMineMazeParent(sparse,node);assert(c.kwMineLinked(sparse,node,parent));node=parent}
 if(c.kwMineTerrain(sparse,id).kind==='empty')empty++;total++;
}
assert(horizontal>100&&junctions>100&&deadEnds>100);assert(empty/total>.55&&empty/total<.65);
// Sideways passage costs are the same as vertical travel and cannot bypass a vein.
const side=freshMine();c.page='Kristallmine';side.position='1:0';side.nodes['1:0']={visited:true,cleared:true,opened:true};c.kwMineReveal(side);assert(c.kwMineNeighbours(side).includes('1:1'));const sideEnergy=c.s.energy;assert(c.kwMineMove('1:1'));assert.equal(c.s.energy,sideEnergy-2);assert(c.kwMineCanMove(c.s.mine,'1:0'),'An uncleared side vein always allows retreat along its parent passage');assert.equal(c.kwMineRoute(c.s.mine,'1:0').length,1);assert(c.kwMineMove('1:0'));assert.equal(c.s.energy,sideEnergy-4);
// Legacy explored networks become a tree, retaining all original reachable sites.
const oldGraph={version:1,terrainVersion:2,seed:1234,position:'9:0',selected:'9:0',nodes:{},camps:{},log:[],job:null,charges:2};for(let depth=0;depth<10;depth++)for(let lane=-depth;lane<=depth;lane++)oldGraph.nodes[depth+':'+lane]={visited:true,cleared:true,opened:true};const oldState={mine:oldGraph},converted=c.kwMineEnsure(oldState),frontier=['0:0'],reachable=new Set(frontier);for(let i=0;i<frontier.length;i++)for(const id of c.kwMineNeighbours(converted,frontier[i]))if(converted.nodes[id]?.visited&&!reachable.has(id)){reachable.add(id);frontier.push(id)}assert.equal(reachable.size,100);let legacyEdges=0;for(const id of reachable)legacyEdges+=c.kwMineNeighbours(converted,id).filter(n=>reachable.has(n)).length;assert.equal(legacyEdges/2,99);const linksBefore=json(converted.nodes);c.kwMineEnsure({mine:json(converted)});assert.deepEqual(json(converted.nodes),linksBefore);
console.log('OK: orthogonal connected maze, sideways travel, dead ends and branches, 60% empty passages and legacy migration preserving all 100 visited nodes');

// The current pre-redesign save format keeps every discovered terrain and edge,
// including unvisited frontier nodes, camps and a sealed extraction in progress.
const previous={version:1,terrainVersion:2,graphVersion:2,seed:1234,position:'7:0',selected:'7:0',nodes:{},camps:{},log:[],reports:[],job:null,charges:5};
for(let depth=0;depth<=12;depth++)for(let lane=-depth;lane<=depth;lane++)previous.nodes[depth+':'+lane]={visited:depth<12,cleared:depth<12,opened:true};
const depositsBefore=Object.fromEntries(Object.keys(previous.nodes).map(id=>[id,json(c.kwMineTerrain(previous,id))]));
const extraction=Object.keys(previous.nodes).find(id=>previous.nodes[id].visited&&!['empty','outpost','entrance'].includes(depositsBefore[id].kind));
previous.nodes[extraction].cleared=false;previous.position=extraction;previous.selected=extraction;
previous.job=c.kwMineCreateJob(previous,extraction,80,2,now,c.KW_ACTIVITY_FOES.Kristallmine);
const sealed=json(previous.job);previous.camps['7:0']={miners:3,processing:2,defence:4,status:'safe',stock:{stone:12.5,iron_ore:6.25},productionLast:now,nextRaid:now+100000,raidEnd:0};
const oldEdges=Object.fromEntries(Object.keys(previous.nodes).map(id=>[id,json(c.kwMineNeighbours(previous,id))]));
const current=c.kwMineEnsure({mine:previous});
for(const [id,t] of Object.entries(depositsBefore))assert.deepEqual(json(c.kwMineTerrain(current,id)),t,'Existing terrain must never reroll: '+id);
for(const [id,edges] of Object.entries(oldEdges))assert.deepEqual(json(c.kwMineNeighbours(current,id).filter(to=>Object.hasOwn(depositsBefore,to))),edges.filter(to=>Object.hasOwn(depositsBefore,to)),'Previously discovered passages stay connected: '+id);
assert.equal(current.position,extraction);assert.deepEqual(json(current.job),sealed);assert.equal(current.charges,5);assert.equal(current.camps['7:0'].miners,3);assert.equal(current.camps['7:0'].stock.stone,12.5);
const reloaded=c.kwMineEnsure({mine:json(current)});assert.deepEqual(json(reloaded),json(current),'New metadata is stable across reload');
console.log('OK: current-save migration retains all 169 discovered sites, passage edges, sealed job, camp upgrades, fractional stock, position and charges');
