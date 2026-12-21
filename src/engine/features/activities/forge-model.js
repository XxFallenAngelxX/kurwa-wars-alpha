/* Recipe quantities/times are game abstractions of distinct workshop processes,
 * not industrial operating instructions. No raw metal can bypass its ore chain. */
const KW_FORGE_RECIPES=Object.freeze([
 ['coke','smelt',{coal:2},1,20000,8],
 ['iron_ingot','smelt',{iron_ore:2,coke:1},1,30000,10],
 ['copper_ingot','smelt',{copper_ore:2,coke:1},1,30000,12],
 ['tin_ingot','smelt',{tin_ore:2,coke:1},1,30000,12],
 ['zinc_ingot','smelt',{zinc_ore:2,coke:1},1,40000,15],
 ['alumina','smelt',{bauxite:2},1,40000,20],
 ['aluminium_ingot','smelt',{alumina:2,coke:1},1,60000,35],
 ['glass','smelt',{quartz:2,coke:1},1,30000,12],
 ['silicon','smelt',{quartz:3,coke:2},1,60000,25],
 ['steel_ingot','alloy',{iron_ingot:2,coke:1},2,45000,18],
 ['bronze_ingot','alloy',{copper_ingot:8,tin_ingot:1,coke:1},8,90000,45],
 ['brass_ingot','alloy',{copper_ingot:3,zinc_ingot:1,coke:1},4,60000,30],
 ['solder','alloy',{tin_ingot:2},2,20000,8],
 ['cloth','process',{plant_fiber:3},1,20000,5],
 ['adhesive','process',{natural_resin:2},1,20000,5],
 ['base_oil','process',{used_oil:3},2,30000,8],
 ['rubber','parts',{latex:2,sulfur:1},2,30000,10],
 ['oil','parts',{base_oil:2,lubricant_additives:1},2,20000,10],
 ['tape','parts',{cloth:1,adhesive:1},3,20000,8],
 ['wire','parts',{copper_ingot:1,rubber:1},4,30000,15],
 ['bolts','parts',{steel_ingot:1},6,30000,18],
 ['electronics','parts',{wire:2,solder:1,silicon:1,glass:1},2,60000,30],
 ['precision','parts',{steel_ingot:1,bronze_ingot:1,oil:1},2,60000,30],
 ['precision_light','parts',{aluminium_ingot:2,brass_ingot:1,oil:1},2,60000,30,'precision'],
 ['scrap','process',{iron_ingot:1},4,15000,6]
].map(([id,group,req,qty,ms,gold,out=id])=>Object.freeze({id,group,req:Object.freeze(req),out,qty,ms,gold})));
const KW_FORGE_SUPPLIES=Object.freeze({latex:12,sulfur:8,plant_fiber:6,natural_resin:9,used_oil:8,lubricant_additives:15});
const KW_FORGE_RECIPE_INDEX=Object.freeze(Object.fromEntries(KW_FORGE_RECIPES.map(r=>[r.id,r])));
function kwForgeRecipe(id){return typeof id==='string'&&Object.hasOwn(KW_FORGE_RECIPE_INDEX,id)?KW_FORGE_RECIPE_INDEX[id]:undefined}
// One ephemeral snapshot per render/tick. Never reuse inventory totals across
// actions: claims, locks and warehouse transfers must be visible immediately.
function kwForgeInventoryCounts(){
 const counts=new Map();for(const i of craftingEntries())counts.set(i.material,Math.min(Number.MAX_SAFE_INTEGER,(counts.get(i.material)||0)+i.qty));return counts;
}
function kwForgeJobValid(j){
 const r=kwForgeRecipe(j?.recipe);
 return !!r&&Number.isSafeInteger(j.batches)&&j.batches>=1&&j.batches<=99&&Number.isSafeInteger(j.start)&&j.start>=0&&Number.isSafeInteger(j.end)&&j.end===j.start+r.ms*j.batches;
}
function kwForgeState(){
 if(!s.forge||typeof s.forge!=='object'||Array.isArray(s.forge)||s.forge.version!==1)s.forge={version:1,job:null};
 if(s.forge.job&&!kwForgeJobValid(s.forge.job))s.forge.job=null;
 return s.forge;
}
function kwForgeCost(r,batches){return {gold:r.gold*batches,req:Object.fromEntries(Object.entries(r.req).map(([k,n])=>[k,n*batches]))}}
function kwForgeCanStart(id,batches=1,inventory=null){
 const r=kwForgeRecipe(id);if(!r||!Number.isSafeInteger(batches)||batches<1||batches>99||kwForgeState().job||!kwFeatureAllowed('Kristallmine')||kwMineBusy())return false;
 const cost=kwForgeCost(r,batches),counts=inventory||kwForgeInventoryCounts();return s.gold>=cost.gold&&Object.entries(cost.req).every(([k,n])=>(counts.get(k)||0)>=n);
}
function kwForgeCommit(action){
 if(!kwActivityAccess('Kristallmine')||!kwFeatureAllowed('Kristallmine')||kwMineBusy())return false;
 const before=JSON.parse(JSON.stringify(s));
 try{if(action(kwForgeState())===false||!save()){s=before;return false}}
 catch(error){s=before;throw error}
 return true;
}
function kwForgeStart(id,batches=1){
 return kwForgeCommit(f=>{
  if(!kwForgeCanStart(id,batches))return false;
  const r=kwForgeRecipe(id),cost=kwForgeCost(r,batches),start=Date.now();
  if(!consumeMaterials(cost.req))return false;
  s.gold-=cost.gold;f.job={recipe:id,batches,start,end:start+r.ms*batches};
 });
}
function kwForgeClaim(){
 return kwForgeCommit(f=>{
  const j=f.job;if(!j||!kwForgeJobValid(j)||Date.now()<j.end)return false;
  const r=kwForgeRecipe(j.recipe),qty=r.qty*j.batches;
  // Partial insertion must roll back, leaving both inputs and finished work safe.
  if(addMaterial(r.out,qty)!==qty)return false;
  f.job=null;
 });
}
function kwForgeBuy(id,qty=1){
 return kwForgeCommit(()=>{
  if(!Object.hasOwn(KW_FORGE_SUPPLIES,id)||!Number.isSafeInteger(qty)||qty<1||qty>99)return false;
  const gold=KW_FORGE_SUPPLIES[id]*qty;if(s.gold<gold||addMaterial(id,qty)!==qty)return false;
  s.gold-=gold;
 });
}
