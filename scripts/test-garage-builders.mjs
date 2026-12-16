import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {runInNewContext} from 'node:vm';
const read=p=>readFileSync(new URL('../'+p,import.meta.url),'utf8');
const garage=read('src/engine/core/06-combat-world-ui.js');
const progression=read('src/engine/core/04-progression.js');
const helpers=garage.slice(garage.indexOf('function kwGarageJobs('),garage.indexOf('function canUpgradeRoom('));
const regen=progression.slice(progression.indexOf('function regenAt('),progression.indexOf('function kwGmFreeEnergy('));
assert.ok(helpers.includes('function kwGarageCapacity(')&&helpers.includes('function kwGarageSettle('));
const setup=`
let s={level:40,energy:50,last:0,rooms:Array(13).fill(0),roomJob:null,roomJobs:[],reputation:{coins:0,total:0,lastDay:null}};
let msg='',completedTicks=0,saves=0;
const rooms=Array.from({length:13},(_,i)=>['Room '+i]);
const AudioGame={fx(){}};
function kwReputationState(state=s){return state.reputation||{total:0,coins:0}}
const thresholds=[0,25,75,150,300,550,900,1400,2100,3000,4200,5800,7800,10300,13400,17200,21800,27400,34200,42500];
function kwReputationRank(r=kwReputationState()){return thresholds.filter(n=>r.total>=n).length||1}
function gmTimeFactor(){return 1}
function regenStep(){return 100}
function regenAt(now){s.last=Math.max(s.last,now)}
function kwActivityTick(){completedTicks++}
function save(){saves++;return true}
`;
const tests=`
const expect=(name,ok)=>{if(!ok)throw Error(name)};
expect('base capacity',kwGarageCapacity()===1);
expect('VIP 6 unlocks third overall builder',(()=>{s.reputation.total=550;return kwGarageCapacity()===2})());
expect('VIP 14 unlocks fourth overall builder',(()=>{s.reputation.total=10300;return kwGarageCapacity()===3})());
expect('VIP 20 unlocks fifth overall builder',(()=>{s.reputation.total=42500;return kwGarageCapacity()===4})());
s.reputation.total=550;
expect('HQ job is independent',(()=>{s.hq={job:{i:0,end:99}};return kwGarageCapacity()===2})());
expect('first garage job accepted',kwGarageAddJob({i:0,start:0,end:10}));
expect('second garage job accepted at VIP 6',kwGarageAddJob({i:1,start:0,end:20}));
expect('garage cap rejects third job',!kwGarageAddJob({i:2,start:0,end:30}));
expect('same room cannot be queued twice',!kwGarageAddJob({i:1,start:0,end:30}));
expect('two active garage jobs persisted separately',s.roomJob.i===0&&s.roomJobs.length===1&&kwGarageJobs().length===2);
expect('first job settles and promotes queued job',kwGarageSettle(15)===1&&s.rooms[0]===1&&s.roomJob.i===1&&s.roomJobs.length===0);
expect('remaining job settles independently',kwGarageSettle(25)===1&&s.rooms[1]===1&&!s.roomJob&&kwGarageJobs().length===0);
expect('completion records both rewards and saves',completedTicks===2&&saves===2);
`;
runInNewContext(setup+helpers+regen+tests);
console.log('PASS garage VIP capacity, HQ independence, parallel queue, duplicate guard, offline completion and save');

// HQ state must recover malformed nested save fields without losing valid progress
// or legacy single-job migration.
{
 const hqSource=read('src/engine/core/10-headquarters.js');
 const hqStateCode=hqSource.slice(hqSource.indexOf('function hqState()'),hqSource.indexOf('function hqJobs('));
 const context={s:{hq:{lv:[3,-1,7.5,2,4,5,99],last:'invalid',stock:{scrap:12,bolts:-2,wire:'bad'},warehouse:null,jobs:{},job:{i:2,start:10,end:20}}},Date};
 runInNewContext(hqStateCode+';const q=hqState();if(q.lv.length!==6||q.lv.join(",")!=="3,0,0,2,4,5")throw Error("HQ levels were not normalized safely");if(!Number.isFinite(q.last)||q.last<0)throw Error("HQ timestamp was not repaired");if(q.stock.scrap!==12||Object.hasOwn(q.stock,"bolts")||Object.hasOwn(q.stock,"wire"))throw Error("HQ stock validation failed");if(!Array.isArray(q.warehouse)||!Array.isArray(q.jobs)||q.jobs.length!==1||q.jobs[0].i!==2||q.job!==null)throw Error("HQ collections or legacy job migration failed");',context);
 const empty={s:{hq:'invalid'},Date};
 runInNewContext(hqStateCode+';const q=hqState();if(!Array.isArray(q.lv)||q.lv.length!==6||!Array.isArray(q.warehouse)||!Array.isArray(q.jobs))throw Error("Invalid HQ root was not recovered");',empty);
}
console.log('PASS HQ malformed nested state recovery and legacy job preservation');

{
 const hqSource=read('src/engine/core/10-headquarters.js');
 const jobsCode=hqSource.slice(hqSource.indexOf('function hqJobs('),hqSource.indexOf('function hqCapacity('));
 const state={jobs:[
  {i:0,start:10,end:20},
  {i:-1,start:10,end:20},
  {i:6,start:10,end:20},
  {i:2,start:20,end:10},
  {i:3,end:30},
  {i:4,start:-1,end:30},
  null,[],{i:1,start:0,end:0}
 ]};
 const context={q:state};
 runInNewContext(jobsCode+';const valid=hqJobs(q);if(valid.length!==2||valid[0].i!==0||valid[1].i!==1)throw Error("HQ accepted malformed or out-of-range jobs");',context);
}
console.log('PASS HQ job bounds, timestamps and malformed-entry filtering');
