import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {runInNewContext} from 'node:vm';
const read=p=>readFileSync(new URL('../'+p,import.meta.url),'utf8'),H=3600000;
let now=1800000000000,write=true;
const ctx={MATERIALS:[{id:'scrap'}],MATERIAL_GATES:{scrap:1},Date:class extends Date{static now(){return now}},
 s:{level:50,gold:100000,energy:100,mats:{scrap:1000,bolts:1000}},battle:null,page:'Kristallmine',setInterval:()=>0,
 hubLabel:(...x)=>x[0],kwActivityAccess:()=>true,kwFeatureAllowed:()=>true,regen:()=>{},kwActivityTick:()=>{},render:()=>{},save:()=>write,
 kwActivityState:()=>ctx.s.activities62??={tool:0,excavations:0},materialName:String,
 consumeMaterials:req=>{if(!Object.entries(req).every(([k,n])=>(ctx.s.mats[k]||0)>=n))return false;for(const [k,n] of Object.entries(req))ctx.s.mats[k]-=n;return true},
 addMaterial:(k,n)=>{ctx.s.mats[k]=(ctx.s.mats[k]||0)+n;return n}
};
runInNewContext(read('src/engine/core/05-mine-materials.js')+'\n'+read('src/engine/features/activities/mine-model.js')+'\n'+read('src/engine/features/activities/mine-production.js')+'\n'+read('src/engine/features/activities/mine-routes.js')+'\n'+read('src/engine/features/activities/mine-background.js')+'\n'+read('src/engine/features/activities/mine-runtime.js')+'\n'+read('src/engine/core/05-materials-enemies.js').split('\n').find(l=>l.startsWith('function materialPool(')),ctx);
const json=x=>JSON.parse(JSON.stringify(x)),close=(a,b)=>assert(Math.abs(a-b)<1e-8,`${a} != ${b}`);
const make=(depth=1,miners=1,processing=1,defence=1)=>{
 const state={},m=ctx.kwMineEnsure(state,now),id=depth+':0';m.seed=1234;m.nodes[id]={visited:true,cleared:true};m.position=id;m.selected=id;
 m.camps[id]={miners,processing,defence,status:'safe',stock:{},productionLast:now,nextRaid:now+1000*H,raidEnd:0};return {m,id,c:m.camps[id]};
};
let {m,id,c}=make();assert.deepEqual(json(ctx.materialPool(2000)),[{id:'scrap'}]);
assert.deepEqual(json(ctx.kwMineDeposits(m,id)).map(x=>x.id),['stone','iron_ore']);
const rate=ctx.kwMineProductionRates(m,id);close(rate.stone,8.4);close(rate.iron_ore,4.2);
ctx.kwMineAccrue(m,now+H);close(c.stock.stone,8.4);close(c.stock.iron_ore,4.2);
const once=json(c.stock);ctx.kwMineAccrue(m,now+H);assert.deepEqual(json(c.stock),once);ctx.kwMineAccrue(m,now);assert.deepEqual(json(c.stock),once);
let portions=make();for(let i=1;i<=360;i++)ctx.kwMineAccrue(portions.m,now+10000*i);close(portions.c.stock.stone,c.stock.stone);
// Old output is settled before changing rates; increasing the buffer gives no free fill.
ctx.kwMineAccrue(m,now+2*H);const oldStock=c.stock.stone;c.miners=5;const raised=ctx.kwMineProductionRates(m,id).stone;ctx.kwMineAccrue(m,now+3*H);close(c.stock.stone,oldStock+raised);
ctx.kwMineAccrue(m,now+200*H);close(c.stock.stone,raised*12);const capped=c.stock.stone;c.processing=10;ctx.kwMineAccrue(m,now+200*H);close(c.stock.stone,capped);assert.equal(ctx.kwMineStorageHours(c),30);
// Offline accrual is cut at the occupation deadline, not at next login.
const raid=make();raid.c.nextRaid=now+H;ctx.kwMineAccrue(raid.m,now+100*H);assert.equal(raid.c.status,'occupied');close(raid.c.stock.stone,8.4*1.5);
ctx.kwMineAccrue(raid.m,now+200*H);close(raid.c.stock.stone,8.4*1.5);
let called=false;assert.equal(ctx.kwMineCollectStock(raid.m,[raid.id],()=>{called=true;return 0}),0);assert.equal(called,false);
raid.c.status='safe';raid.c.nextRaid=now+1000*H;ctx.kwMineAccrue(raid.m,now+201*H);close(raid.c.stock.stone,8.4*2.5);
// Delivery is partial and integer-only, retaining fractions and every unplaced unit.
const delivery=make();delivery.c.stock={stone:10.75,iron_ore:4.2};const got=ctx.kwMineCollectStock(delivery.m,[delivery.id],(key,n)=>key==='stone'?3:0);assert.equal(got,3);close(delivery.c.stock.stone,7.75);close(delivery.c.stock.iron_ore,4.2);
ctx.kwMineCollectStock(delivery.m,[delivery.id],(key,n)=>n);close(delivery.c.stock.stone,.75);close(delivery.c.stock.iron_ore,.2);
// Every later raw input is discoverable, and advanced veins require trained miners.
const found=new Set();for(let lane=-40;lane<=40;lane++)for(const r of ctx.kwMineDeposits(m,'40:'+lane))found.add(r.id);assert.equal(found.size,8);
const shallow=make(4);assert(ctx.kwMineDeposits(shallow.m,shallow.id).some(r=>r.id==='copper_ore'));assert(!ctx.kwMineProductionRates(shallow.m,shallow.id).copper_ore);shallow.c.miners=2;assert(ctx.kwMineProductionRates(shallow.m,shallow.id).copper_ore>0);
ctx.kwMineAccrue(shallow.m,now+1);const savedGeology=json(shallow.c.deposits);shallow.m.seed=98765;assert.deepEqual(json(ctx.kwMineDeposits(shallow.m,shallow.id)).map(r=>r.id),savedGeology);
// Legacy camps start now: no retroactive production for time before the update.
const legacy=make();delete legacy.c.stock;delete legacy.c.productionLast;const migrated=ctx.kwMineEnsure({mine:json(legacy.m)},now+500*H);assert.equal(migrated.camps[legacy.id].productionLast,now+500*H);assert.deepEqual(json(migrated.camps[legacy.id].stock),{});
// Same random draws yield no worse tier after upgrades; all families/tier outcomes vary.
const gems=make(40),gemId=Array.from({length:81},(_,i)=>'40:'+(i-40)).find(k=>ctx.kwMineTerrain(gems.m,k).kind==='gem'),families=new Set(),tiers=new Set();let sumBase=0,sumUpgraded=0;
for(let i=0;i<10000;i++){
 const draw=(i+.5)/10000,family=(i%5+.5)/5,roll=tool=>{let step=0;return ctx.kwMineReward(gems.m,gemId,2000,tool,()=>step++?draw:family).key.split(':')};
 const before=roll(0),after=roll(10);families.add(after[1]);tiers.add(Number(after[2]));assert(Number(after[2])>=Number(before[2]));sumBase+=Number(before[2]);sumUpgraded+=Number(after[2]);
}
assert.equal(families.size,5);assert(tiers.size>5);assert(sumUpgraded>sumBase*1.5);assert.equal(ctx.kwMineGemProfile(gems.m,'800:0',2000,10).maxTier,100);
const qualityBefore=ctx.kwMineGemProfile(gems.m,gemId,2000,0);gems.c.miners=10;gems.c.processing=10;const qualityAfter=ctx.kwMineGemProfile(gems.m,gemId,2000,0);assert(qualityAfter.maxTier>qualityBefore.maxTier&&qualityAfter.exponent<qualityBefore.exponent);
const rawId=Array.from({length:81},(_,i)=>'40:'+(i-40)).find(k=>!['gem','crystal','empty','outpost','entrance'].includes(ctx.kwMineTerrain(gems.m,k).kind));
const ordinary=ctx.kwMineReward(gems.m,rawId,2000,0,()=>.99);assert.equal(ordinary.kind,'material');assert.equal(ordinary.gem,undefined);assert.equal(ordinary.key,ctx.kwMineTerrain(gems.m,rawId).kind);
const bonus=ctx.kwMineReward(gems.m,rawId,2000,10,()=>0);assert.equal(bonus.kind,'material');assert.match(bonus.gem,/^gem:/);assert(ctx.kwMineValidReward(bonus));
const distribution={gem:0,crystal:0,raw:0};for(let depth=1;depth<=100;depth++)for(let lane=-depth;lane<=depth;lane++){const kind=ctx.kwMineTerrain(gems.m,depth+':'+lane).kind;distribution[kind==='gem'?'gem':kind==='crystal'?'crystal':'raw']++}assert(distribution.raw>distribution.gem*10&&distribution.crystal>0&&distribution.gem>0);
// NPC production uses the same elapsed-time core and retains unplaced units.
runInNewContext(read('src/engine/features/activities/gathering.js').split('\n').find(l=>l.startsWith('function kwMinePrice(')),ctx);
Object.assign(ctx,{KW_ACTIVITY_FOES:{Kristallmine:[5,14,15]},kwSimModel:p=>p.sim,kwSimCount:()=>{},kwSimSpend:()=>false,kwSimMat:(p,key,n)=>{const added=Math.min(n,5);p.state.mats[key]=(p.state.mats[key]||0)+added;return added}});
const sim=make();sim.c.productionLast=now-H;const npc={state:{level:50,gold:0,energy:0,mats:{},mine:sim.m},sim:{tool:0}},activeBefore=JSON.stringify(ctx.s);
ctx.kwSimMineAction(npc,now);assert.equal(npc.state.mats.stone,5);close(sim.c.stock.stone,3.4);assert.equal(npc.state.mats.iron_ore,4);assert.equal(JSON.stringify(ctx.s),activeBefore);
// Real transactional collector rolls back inventory, stock and time on save failure.
const live=make();ctx.s.mine=live.m;live.c.stock={stone:10.5,iron_ore:6.25};const snapshot=json(ctx.s);write=false;assert.equal(ctx.kwMineCollect(),false);assert.deepEqual(json(ctx.s),snapshot);write=true;assert(ctx.kwMineCollect());assert.equal(ctx.s.mats.stone,10);assert.equal(ctx.s.mats.iron_ore,6);close(ctx.s.mine.camps[live.id].stock.stone,.5);assert.equal(ctx.kwMineCollect(),false);
console.log('OK: 8 mine-only materials, deterministic geology, elapsed-time/partition equivalence, old-rate settlement, 12–30h capacity, offline occupation boundaries, recapture, partial delivery, legacy migration, five random gem families, tier progression to 100 and transactional collection');

// A real generated city region applies all stated bonuses, including elapsed
// camp production. Control changes visuals/ownership, not the saved economy.
const cityState=make(40),cityMine=cityState.m;let cityNode;
for(let depth=4;depth<80&&!cityNode;depth++)for(let lane=-depth;lane<=depth;lane++){
 const t=ctx.kwMineTerrain(cityMine,depth+':'+lane);if(t.influence&&t.kind==='iron_ore'){cityNode=t;break}
}
assert(cityNode);const cityId=cityNode.id;cityMine.nodes[cityId]={visited:true,cleared:true,opened:true};cityMine.camps={[cityId]:{miners:2,processing:2,defence:2,status:'safe',stock:{},productionLast:now,nextRaid:now+100*H,raidEnd:0}};
ctx.kwMineProductionNormalize(cityMine.camps[cityId],now,cityMine,cityId);
const outside=json(cityMine);outside.nodes[cityId].legacy=true;
const boosted=ctx.kwMineProductionRates(cityMine,cityId),normal=ctx.kwMineProductionRates(outside,cityId);
for(const key of Object.keys(normal))close(boosted[key]/normal[key],1.35);
const haul=ctx.kwMineReward(cityMine,cityId,100,0,()=>.5),plain=ctx.kwMineReward(outside,cityId,100,0,()=>.5);assert.equal(haul.qty,plain.qty*2);
close(ctx.kwMineCombatProfile(cityMine,cityId,100).difficulty-ctx.kwMineCombatProfile(outside,cityId,100).difficulty,.25);
ctx.kwMineAccrue(cityMine,now+H);ctx.kwMineAccrue(outside,now+H);for(const key of Object.keys(normal))close(cityMine.camps[cityId].stock[key]/outside.camps[cityId].stock[key],1.35);
assert.equal(ctx.kwMineRegionControl(cityMine,cityNode.influence).state,'player');cityMine.camps[cityId].status='occupied';assert.equal(ctx.kwMineRegionControl(cityMine,cityNode.influence).state,'enemy');cityMine.camps[cityId].status='raid';assert.equal(ctx.kwMineRegionControl(cityMine,cityNode.influence).state,'contested');
console.log('OK: generated city region grants exactly 2x raw haul, 1.35x rates and elapsed stock, stronger combat, and derived player/enemy/contested control');
