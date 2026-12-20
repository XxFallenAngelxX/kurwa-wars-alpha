import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {runInNewContext} from 'node:vm';
const read=p=>readFileSync(new URL('../'+p,import.meta.url),'utf8');
let now=1800000000000,write=true;
const c={MATERIALS:[],s:{level:50,gold:1000000,premium:0,energy:100,mats:{scrap:10000,bolts:10000,precision:10000},activities62:{tool:0,excavations:0}},page:'Kristallmine',battle:null,
 Date:class extends Date{static now(){return now}},setInterval:()=>0,confirm:()=>true,hubLabel:(...x)=>x[0],foeTypes:Array.from({length:40},(_,i)=>['Foe '+i]),KW_ACTIVITY_FOES:{Kristallmine:[5,14,15,21,30,33]},
 kwActivityAccess:id=>c.page===id&&c.s.level>=50&&!c.battle?.running,kwFeatureAllowed:()=>c.s.level>=50,
 kwActivityState:()=>c.s.activities62,kwActivityTick:()=>{},regen:()=>{},save:()=>write,render:()=>{},
 spendEnergy:n=>{if(c.s.energy<n)return false;c.s.energy-=n;return true},
 materialName:k=>k,consumeMaterials:req=>{if(!Object.entries(req).every(([k,n])=>(c.s.mats[k]||0)>=n))return false;for(const [k,n] of Object.entries(req))c.s.mats[k]-=n;return true},
 addMaterial:(k,n)=>{c.s.mats[k]=(c.s.mats[k]||0)+n;return n},kwCodexLocalName:o=>o.name,
 kwSimModel:p=>p.sim,kwSimSpend:(p,n)=>{if(p.state.energy<n)return false;p.state.energy-=n;return true},kwSimMat:(p,k,n)=>{p.state.mats[k]=(p.state.mats[k]||0)+n;return n},kwSimCount:()=>{}
};
runInNewContext(read('src/engine/core/05-mine-materials.js')+'\n'+read('src/engine/features/activities/mine-model.js')+'\n'+read('src/engine/features/activities/mine-production.js')+'\n'+read('src/engine/features/activities/gathering.js').split('\n').find(l=>l.startsWith('function kwMinePrice('))+'\n'+read('src/engine/features/activities/mine-runtime.js'),c);
const json=x=>JSON.parse(JSON.stringify(x));
let m=c.kwMineState();m.seed=1234;
assert.deepEqual(json(c.kwMineNeighbours(m)),['1:-1','1:0','1:1']);
for(const bad of ['__proto__','toString','1:99','-1:0','1:01','999999999999:0',null])assert.equal(c.kwMineCoords(bad),null);
const terrain=json(c.kwMineTerrain(m,'55:-19'));assert.deepEqual(json(c.kwMineTerrain(JSON.parse(JSON.stringify(m)),'55:-19')),terrain);
assert.equal(c.kwMineMove('2:0'),false,'No teleport to undiscovered depths');
assert(c.kwMineMove('1:0'));assert.equal(c.s.energy,98);assert.equal(c.kwMineMove('2:0'),false,'Must secure the vein before descending');
assert(c.kwMineStart());assert.equal(c.s.energy,88);assert.equal(c.s.activities62.excavations,1);
assert.equal(c.kwMineStart(),false);assert.equal(c.kwMineMove('0:0'),false);assert.equal(c.kwMineClaim(),false);
const job=json(c.s.mine.job);assert.equal(job.end-job.start,180000);
c.s=JSON.parse(JSON.stringify(c.s));assert.deepEqual(json(c.kwMineState().job),job,'Reload preserves exact job/reward/encounters');
now=job.end+100000;const beforeReward=c.s.premium;
for(let guard=0;c.s.mine.job.wave<3&&guard<5;guard++){
 c.kwMineSettle(now);const e=c.s.activities62.encounter;
 if(e){assert.equal(c.kwMineClaim(),false,'Offline time cannot bypass enemies');c.s.activities62.encounter.status='fighting';assert(c.kwMineCompleteBattle({o:json(e.enemy),win:true}));}
}
assert.equal(c.s.mine.job.wave,3);assert.equal(c.s.premium,beforeReward);
const before=json(c.s);write=false;assert.equal(c.kwMineClaim(),false);assert.deepEqual(json(c.s),before,'Failed save rolls back every reward and job flag');write=true;
assert(c.kwMineClaim());const claimed=json(c.s);assert.equal(c.kwMineClaim(),false);assert.deepEqual(json(c.s),claimed,'A haul pays exactly once');
assert(c.s.mine.nodes['1:0'].cleared);assert(c.kwMineBuildCamp());m=c.kwMineState();let camp=m.camps['1:0'];
assert.equal(c.kwMineCampLevel(camp),3);assert.equal(c.kwMineEfficiency(m),.05);
for(const part of ['miners','defence','processing']){while(camp[part]<10){assert(c.kwMineUpgradeCamp(part));camp=c.kwMineState().camps['1:0']}}
assert.equal(c.kwMineEfficiency(c.kwMineState()),.5);assert.equal(c.kwMineUpgradeCamp('miners'),false);
assert.equal(c.kwMineDuration(c.kwMineState(),0),120000);
now=camp.nextRaid+1;assert(c.kwMineSettle(now));assert.equal(c.kwMineState().camps['1:0'].status,'raid');assert.equal(c.kwMineEfficiency(c.kwMineState()),0);
now=c.kwMineState().camps['1:0'].raidEnd+1;assert(c.kwMineSettle(now));assert.equal(c.kwMineState().camps['1:0'].status,'occupied');
assert(c.kwMineDefend());c.s.activities62.encounter.status='fighting';assert(c.kwMineCompleteBattle({o:json(c.s.activities62.encounter.enemy),win:true}));assert.equal(c.kwMineEfficiency(c.kwMineState()),.5,'Recapture preserves all upgrades');
// Revisit a camp and the entrance using graph edges; camps must not block traversal.
assert(c.kwMineMove('0:0'));assert(c.kwMineMove('1:0'));
// Force a real generated wall into the frontier, then verify spend-once opening.
m=c.kwMineState();let wall;
for(let d=2;d<100&&!wall;d++)for(let lane=-d;lane<=d;lane++){const id=c.kwMineId(d,lane);if(c.kwMineTerrain(m,id).wall){wall=id;break}}
const pos=c.kwMineCoords(wall);m.position=c.kwMineId(pos.depth-1,Math.max(1-pos.depth,Math.min(pos.depth-1,pos.lane)));m.nodes[m.position]={visited:true,cleared:true};c.kwMineReveal(m);m.selected=wall;
const charges=m.charges;assert(c.kwMineBlast());assert.equal(c.kwMineState().charges,charges-1);assert.equal(c.kwMineBlast(),false);assert(c.kwMineMove(wall));
assert(c.kwMineStart());m=c.kwMineState();m.job.waves[0].flees=false;now=m.job.waves[0].at;c.kwMineSettle(now);let enemy=c.s.activities62.encounter;enemy.status='fighting';assert(c.kwMineCompleteBattle({o:json(enemy.enemy),win:false}));assert.equal(c.s.mine.job,null,'Defeat loses only current haul');assert(c.s.mine.camps['1:0']);
const primary=json(c.s.mine);c.s={level:49,energy:100,gold:0,mats:{},activities62:{}};assert.equal(c.kwMineStart(),false);c.s.level=50;const fresh=c.kwMineState();assert.equal(fresh.position,'0:0');assert.equal(Object.keys(fresh.camps).length,0);assert.notDeepEqual(json(fresh),primary,'Mine is profile scoped');
// Map render work depends on the visible section, not the explored graph size.
const large=c.kwMineState();for(let i=1;i<=20000;i++)large.nodes[c.kwMineId(i,0)]={visited:true,cleared:true};
const slice=c.kwMineMapSlice(large,'19000:0');assert(slice.nodes.length<=25);assert(slice.nodes.some(n=>n.depth===19000));
// NPC gathering follows the same three-minute job; no immediate legacy loot roll.
const npc={state:{level:50,energy:100,gold:0,premium:0,mats:{}},sim:{tool:0}};c.kwSimMineAction(npc,now);assert.equal(npc.state.mine.position.split(':')[0],'1');c.kwSimMineAction(npc,now);assert(npc.state.mine.job);assert.equal(npc.state.mine.job.end-now,180000);assert.equal(npc.state.premium,0);
assert.match(read('src/engine/core/04-progression.js'),/Edelsteinwerkbank:50/);assert.match(read('src/engine/core/04-progression.js'),/Kristallmine:50/);
assert.doesNotMatch(read('src/engine/core/13-virtual-players.js'),/gemId\(pick\(GEM_FAMILIES\)/);
console.log('OK: deterministic expanding graph, route rules, saved jobs, offline encounters, single payout, save rollback, camps/50% cap, raids/recapture, walls, defeat, profile isolation, 20k-node viewport and NPC timing');
