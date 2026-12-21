import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {runInNewContext} from 'node:vm';
const read=p=>readFileSync(new URL('../'+p,import.meta.url),'utf8');
let now=1800000000000,write=true,serial=0;
const ctx={s:null,page:'Kristallmine',battle:null,BAG_CAP:24,GEAR_SLOTS:8,GEM_FAMILIES:[],zones:[],
 Date:class extends Date{static now(){return now}},uid:()=>String(++serial),gemData:()=>null,
 hqState:()=>ctx.s.hq,warehouseCap:()=>20,hubLabel:(...x)=>x[0],
 kwActivityAccess:()=>ctx.page==='Kristallmine'&&ctx.s.level>=50,kwFeatureAllowed:()=>ctx.s.level>=50,
 kwMineBusy:()=>!!ctx.battle?.running,save:()=>write};
runInNewContext(read('src/engine/core/05-materials-enemies.js').split('function materialSlot(')[0]+'\n'+read('src/engine/core/05-mine-materials.js')+'\n'+read('src/engine/core/05-forge-materials.js')+'\n'+read('src/engine/core/08-inventory-loot.js').split('function inventoryReceiveGear(')[0]+'\n'+read('src/engine/features/activities/forge-model.js')+'\nthis.recipes=KW_FORGE_RECIPES;this.materials=MATERIALS;this.supplies=KW_FORGE_SUPPLIES;',ctx);
const json=x=>JSON.parse(JSON.stringify(x));
function fresh(){ctx.s={level:50,gold:100000,bag:[],hq:{warehouse:[]}};ctx.page='Kristallmine';ctx.battle=null;write=true;ctx.kwForgeState()}
function add(id,qty,store=false,locked=false){(store?ctx.s.hq.warehouse:ctx.s.bag).push({id:String(++serial),material:id,qty,locked})}
function finish(){const job=ctx.kwForgeState().job;assert(job);now=job.end;assert(ctx.kwForgeClaim());assert.equal(ctx.kwForgeClaim(),false,'Finished batches can only pay once')}
fresh();
const names=new Set(ctx.materials.map(m=>m.id));assert.equal(names.size,ctx.materials.length);
for(const r of ctx.recipes){assert(names.has(r.out));for(const id of Object.keys(r.req))assert(names.has(id));assert(r.ms>0&&r.gold>0&&r.qty>0)}
for(const id of ['scrap','bolts','rubber','tape','wire','oil','electronics','precision'])assert(ctx.recipes.some(r=>r.out===id),'Existing component is craftable: '+id);
for(const id of ['iron_ore','coal','bauxite','copper_ore','iron_ingot','steel_ingot'])assert(!Object.hasOwn(ctx.supplies,id),'Mining and refining cannot be bypassed by supplies');
assert(ctx.materialPool(2000).every(m=>!['mine','forge'].includes(m.source)),'New raw inputs and ingots stay out of ordinary loot');
function dependencies(id,seen=new Set()){
 assert(!seen.has(id),'Production dependency cycle: '+id);const next=new Set([...seen,id]),r=ctx.recipes.find(r=>r.out===id);
 return r?Object.keys(r.req).flatMap(k=>dependencies(k,next)):[id];
}
assert(dependencies('bolts').includes('iron_ore'));assert(dependencies('bolts').includes('coal'));assert(dependencies('wire').includes('copper_ore'));for(const id of names)dependencies(id);
// Ore -> coke -> iron -> steel -> the existing nuts-and-bolts inventory key.
add('coal',6);add('iron_ore',4,true);const startGold=ctx.s.gold;
assert.equal(ctx.kwForgeStart('bolts'),false);assert(ctx.kwForgeStart('coke',3));assert.equal(ctx.materialCount('coal'),0);assert.equal(ctx.materialCount('coke'),0);assert.equal(ctx.kwForgeClaim(),false);assert.equal(ctx.kwForgeStart('iron_ingot'),false,'Only one workbench job at a time');
const savedJob=json(ctx.s.forge.job);ctx.s=json(ctx.s);assert.deepEqual(json(ctx.kwForgeState().job),savedJob,'Reload preserves exact paid job and timer');finish();
assert.equal(ctx.materialCount('coke'),3);assert(ctx.kwForgeStart('iron_ingot',2));finish();assert.equal(ctx.materialCount('iron_ore'),0);assert.equal(ctx.materialCount('iron_ingot'),2);
assert(ctx.kwForgeStart('steel_ingot'));finish();assert(ctx.kwForgeStart('bolts'));finish();assert.equal(ctx.materialCount('bolts'),6);assert.equal(ctx.materialCount('steel_ingot'),1);assert.equal(ctx.materialCount('coke'),0);assert.equal(ctx.s.gold,startGold-24-20-18-18);
// Every recipe runs with the actual inventory insertion/consumption adapters.
for(const r of ctx.recipes){fresh();for(const [id,n] of Object.entries(r.req))add(id,n,true);assert(ctx.kwForgeStart(r.id),r.id);finish();assert.equal(ctx.materialCount(r.out),r.qty);for(const id of Object.keys(r.req))assert.equal(ctx.materialCount(id),0)}
// Locked stock is never consumed; warehouse stock is otherwise valid input.
fresh();add('coal',2,true,true);assert.equal(ctx.kwForgeStart('coke'),false);ctx.s.hq.warehouse[0].locked=false;assert(ctx.kwForgeStart('coke'));finish();
// Strict IDs, quantities, access and currency checks are mutation-free.
fresh();add('coal',500);for(const n of [0,-1,1.5,NaN,Infinity,'1',100]){const before=json(ctx.s);assert.equal(ctx.kwForgeStart('coke',n),false);assert.equal(ctx.kwForgeBuy('latex',n),false);assert.deepEqual(json(ctx.s),before)}
for(const id of ['__proto__','toString','missing',null]){assert.equal(ctx.kwForgeStart(id),false);assert.equal(ctx.kwForgeBuy(id),false)}
for(const block of ['level','battle','page','gold']){fresh();add('coal',2);if(block==='level')ctx.s.level=49;if(block==='battle')ctx.battle={running:true};if(block==='page')ctx.page='Held';if(block==='gold')ctx.s.gold=0;const before=json(ctx.s);assert.equal(ctx.kwForgeStart('coke'),false);assert.deepEqual(json(ctx.s),before)}
// Full storage and partially insertable output retain the entire finished job.
fresh();add('steel_ingot',1);assert(ctx.kwForgeStart('bolts'));now=ctx.s.forge.job.end;add('bolts',997);while(ctx.s.bag.length<24)ctx.s.bag.push({id:String(++serial),slot:0});const blocked=json(ctx.s);assert.equal(ctx.kwForgeClaim(),false);assert.deepEqual(json(ctx.s),blocked);ctx.s.bag.pop();assert(ctx.kwForgeClaim());assert.equal(ctx.materialCount('bolts'),1003);assert(ctx.s.bag.filter(i=>i.material).every(i=>i.qty<=999));
// Save failures roll back ingredients, money, complete output and supply purchases.
fresh();add('coal',2);let before=json(ctx.s);write=false;assert.equal(ctx.kwForgeStart('coke'),false);assert.deepEqual(json(ctx.s),before);write=true;assert(ctx.kwForgeStart('coke'));now=ctx.s.forge.job.end;before=json(ctx.s);write=false;assert.equal(ctx.kwForgeClaim(),false);assert.deepEqual(json(ctx.s),before);write=true;assert(ctx.kwForgeClaim());
before=json(ctx.s);write=false;assert.equal(ctx.kwForgeBuy('latex',5),false);assert.deepEqual(json(ctx.s),before);write=true;const gold=ctx.s.gold;assert(ctx.kwForgeBuy('latex',5));assert.equal(ctx.materialCount('latex'),5);assert.equal(ctx.s.gold,gold-60);
// Offline time makes work ready, without changing duration or granting twice.
fresh();add('coal',198);assert(ctx.kwForgeStart('coke',99));const end=ctx.s.forge.job.end;now=end-1;assert.equal(ctx.kwForgeClaim(),false);ctx.s=json(ctx.s);now=end+86400000;assert(ctx.kwForgeClaim());assert.equal(ctx.materialCount('coke'),99);assert.equal(ctx.kwForgeClaim(),false);
console.log('OK: 25 acyclic production recipes, all 8 existing components, ore-to-bolts chain, real bag/warehouse adapters, locked inputs, one paid job, offline/reload, strict quantities, partial/full-storage rollback and save-failure rollback');

// UI snapshots count unlocked material stacks once and expire after each frame.
fresh();add('coal',2,true);const inventory=ctx.kwForgeInventoryCounts();assert.equal(inventory.get('coal'),2);ctx.s.hq.warehouse[0].locked=true;assert.equal(ctx.kwForgeInventoryCounts().get('coal'),undefined);assert.equal(ctx.kwForgeStart('coke'),false,'A stale UI snapshot can never authorize consuming locked stock');ctx.s.hq.warehouse[0].locked=false;assert(ctx.kwForgeCanStart('coke'));ctx.s.hq.warehouse[0].qty=0;assert.equal(ctx.kwForgeCanStart('coke'),false,'Inventory updates are reflected without explicit cache invalidation');
console.log('OK: fresh inventory snapshots respect warehouse changes and locked/consumed stock');
