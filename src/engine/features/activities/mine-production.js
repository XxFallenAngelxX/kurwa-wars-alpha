/* Pure elapsed-time production shared by player/NPC. Stock stays in the camp
 * until the existing inventory adapter confirms successful delivery. */
function kwMineProductionNormalize(c,now,m=null,id=null){
 if(!c.stock||typeof c.stock!=='object'||Array.isArray(c.stock))c.stock={};
 const allowed=new Set(KW_MINE_MINERALS.map(r=>r.id));
 for(const [key,value] of Object.entries(c.stock))if(!allowed.has(key)||!Number.isFinite(value)||value<0)delete c.stock[key];
 if(!Number.isSafeInteger(c.productionLast)||c.productionLast<0)c.productionLast=now;
 if(m&&id&&!(Array.isArray(c.deposits)&&c.deposits.length>=2&&c.deposits.length<=4&&new Set(c.deposits).size===c.deposits.length&&c.deposits.every(k=>allowed.has(k))&&c.deposits.includes('stone')&&c.deposits.includes('iron_ore'))){
  delete c.deposits;c.deposits=kwMineDeposits(m,id).map(r=>r.id);
 }
}
function kwMineDeposits(m,id){
 const p=kwMineCoords(id);if(!p||!p.depth)return [];
 const saved=m.camps[id]?.deposits;if(Array.isArray(saved))return saved.map(k=>KW_MINE_MINERALS.find(r=>r.id===k)).filter(Boolean);
 const common=KW_MINE_MINERALS.slice(0,2),others=KW_MINE_MINERALS.slice(2).filter(r=>r.depth<=p.depth);
 if(!others.length)return common;
 const weighted=[...others,others.at(-1),others.at(-1)],main=weighted[kwMineHash(m.seed,p.depth,p.lane,71)%weighted.length];
 const rest=others.filter(r=>r.id!==main.id),secondary=p.depth>=12&&rest.length?rest[kwMineHash(m.seed,p.depth,p.lane,72)%rest.length]:null;
 return [...common,main,...(secondary?[secondary]:[])];
}
function kwMineStorageHours(c){return 12+Math.max(0,c.processing-1)*2}
function kwMineProductionRates(m,id){
 const c=m.camps[id];if(!c||c.status==='occupied')return {};
 const factor=Math.pow(c.miners,.65)*(1+Math.min(.5,kwMineCampLevel(c)/60))*(kwMineInfluence(m,id)?1.35:1);
 return Object.fromEntries(kwMineDeposits(m,id).filter(r=>c.miners>=r.miners).map(r=>[r.id,r.rate*factor]));
}
function kwMineAccrue(m,until,resolveRaid=null){
 let changed=false;
 for(const [id,c] of Object.entries(m.camps)){
  kwMineProductionNormalize(c,until,m,id);if(until<c.productionLast)continue;
  // Settle each raid at its own deadline before producing the next segment.
  // A resolver may defer work when its per-tick combat budget is exhausted.
  while(c.productionLast<until||(c.status==='raid'&&until>=c.raidEnd)||(c.status==='safe'&&until>=c.nextRaid)){
   if(c.status==='occupied'){if(c.productionLast!==until){c.productionLast=until;changed=true}break}
   const raidEnd=c.status==='safe'?c.nextRaid+KW_MINE_RULES.raidWindowMs:c.raidEnd;
   const end=Math.max(c.productionLast,Math.min(until,raidEnd)),hours=(end-c.productionLast)/3600000;
   for(const [key,rate] of Object.entries(kwMineProductionRates(m,id))){
    const old=c.stock[key]||0,cap=rate*kwMineStorageHours(c),value=Math.max(old,Math.min(cap,old+rate*hours));
    if(value!==old){c.stock[key]=value;changed=true}
   }
   if(end!==c.productionLast){c.productionLast=end;changed=true}
   if(c.status==='safe'&&until>=c.nextRaid){c.status='raid';c.raidEnd=raidEnd;changed=true}
   if(c.status==='raid'&&until>=c.raidEnd){
    const won=resolveRaid?resolveRaid(id,c,c.raidEnd):false;if(won===null)break;
    c.status=won?'safe':'occupied';if(won){c.nextRaid=c.raidEnd+kwMineRaidInterval(c,kwMineCoords(id).depth);c.raidEnd=0}changed=true;continue;
   }
   break;
  }
 }
 return changed;
}
function kwMineProjectedCamp(m,id,now=Date.now()){
 const c=m.camps[id];if(!c)return null;
 const copy={...m,camps:{[id]:{...c,stock:{...c.stock}}}};kwMineAccrue(copy,now,()=>null);return copy.camps[id];
}
function kwMineCollectStock(m,ids,deliver){
 let collected=0;
 for(const id of ids){const c=m.camps[id];if(!c||c.status==='occupied')continue;
  for(const mineral of KW_MINE_MINERALS){const available=Math.floor(c.stock[mineral.id]||0);if(available<1)continue;
   const got=deliver(mineral.id,available);if(!Number.isSafeInteger(got)||got<0||got>available)throw Error('Invalid mine delivery');
   c.stock[mineral.id]-=got;collected+=got;
  }
 }
 return collected;
}
function kwMineGemProfile(m,id,level,tool){
 const depth=kwMineCoords(id)?.depth||0,tools=Math.max(0,Math.min(20,tool||0));
 const quality=Object.values(m.camps).filter(c=>c.status==='safe').reduce((best,c)=>Math.max(best,c.miners+c.processing-2),0);
 const maxTier=Math.min(100,1+Math.floor((Math.max(1,level)-1)/20),1+Math.floor(depth/8)+Math.floor(tools/2)+Math.floor(quality/4));
 const exponent=Math.max(.5,2-tools*.08-quality*.035);
 return {maxTier,exponent,quality,gemChance:Math.min(.2,.08+tools*.007+quality*.0025),topChance:1-Math.pow((maxTier-1)/maxTier,1/exponent)};
}
