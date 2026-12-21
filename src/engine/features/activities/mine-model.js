/* Persistent mine graph. Only discovered nodes are stored; terrain is derived
 * from the map seed and coordinates, so opening another section cannot reroll it.
 * This file has no DOM, timers or access to the active player. */
const KW_MINE_RULES=Object.freeze({version:1,maxDepth:1000000,digMs:180000,digEnergy:10,moveEnergy:2,raidMs:21600000,raidWindowMs:1800000,campMax:10,toolMax:20});
const KW_MINE_RESOURCES=Object.freeze(['ruby','emerald','sapphire','amethyst','topaz','crystal']);
const KW_MINE_VERIFIED=new WeakSet();
const KW_MINE_CACHES=new WeakMap();
function kwMineCache(m){
 let c=KW_MINE_CACHES.get(m);if(!c||c.seed!==m.seed||c.version!==m.terrainVersion||c.density!==m.densityVersion){c={seed:m.seed,version:m.terrainVersion,density:m.densityVersion,terrain:new Map(),regions:new Map(),route:null,hauls:null,stats:{terrainMisses:0,routeSearches:0}};KW_MINE_CACHES.set(m,c)}return c;
}
function kwMineCachePut(map,key,value,limit){if(map.size>=limit&&!map.has(key))map.delete(map.keys().next().value);map.set(key,value);return value}
function kwMineGraphChanged(m,cleared=false){const c=kwMineCache(m);c.route=null;if(cleared)c.hauls=null}

function kwMineHash(seed,depth,lane,salt=0){
 let n=(seed^Math.imul(depth+1,374761393)^Math.imul(lane+17,668265263)^Math.imul(salt+1,1274126177))>>>0;
 n=Math.imul(n^(n>>>13),1274126177)>>>0;return (n^(n>>>16))>>>0;
}
function kwMineId(depth,lane){return depth+':'+lane}
function kwMineCoords(id){
 if(typeof id!=='string'||! /^(0|[1-9]\d*):(-?[1-9]\d*|0)$/.test(id))return null;
 const [depth,lane]=id.split(':').map(Number);
 return Number.isSafeInteger(depth)&&depth<=KW_MINE_RULES.maxDepth&&Number.isSafeInteger(lane)&&Math.abs(lane)<=depth?{depth,lane}:null;
}
function kwMineInfluence(m,id){
 const p=kwMineCoords(id);if(!p||p.depth<4||m.terrainVersion!==2||m.nodes[id]?.legacy)return null;
 const row=Math.floor(p.depth/4),col=Math.floor((p.lane+2)/4),regions=kwMineCache(m).regions,key=row+':'+col;if(regions.has(key))return regions.get(key);
 if(kwMineHash(m.seed,row,col,241)%9!==0)return kwMineCachePut(regions,key,null,128);
 // A previously explored legacy region keeps its old deposits and production.
 for(let depth=row*4;depth<row*4+4;depth++)for(let lane=col*4-2;lane<col*4+2;lane++)if(m.nodes[kwMineId(depth,lane)]?.legacy)return kwMineCachePut(regions,key,null,128);
 return kwMineCachePut(regions,key,{id:key,row,col},128);
}
function kwMineTerrain(m,id){
 const cache=kwMineCache(m);if(cache.terrain.has(id))return cache.terrain.get(id);const p=kwMineCoords(id);if(!p)return null;cache.stats.terrainMisses++;
 const n=kwMineHash(m.seed,p.depth,p.lane),roll=kwMineHash(m.seed,p.depth,p.lane,130)%100,deposits=kwMineDeposits(m,id),rare=deposits.slice(2),ore=n%100<30?'stone':n%100<60?'iron_ore':rare.length?rare[n%rare.length].id:'iron_ore';
 const legacy=m.terrainVersion!==2||m.nodes[id]?.legacy,dense=m.densityVersion!==1||m.nodes[id]?.dense,kind=p.depth===0?'entrance':legacy?(roll<4?'gem':roll<14?'crystal':ore):dense?(p.depth>2&&roll>=90?'outpost':roll<4?'gem':roll<12?'crystal':p.depth>1&&roll<40?'empty':ore):(p.depth>2&&roll>=94?'outpost':roll<4?'gem':roll<10?'crystal':p.depth>1&&roll<70?'empty':ore);
 return kwMineCachePut(cache.terrain,id,{...p,id,kind,influence:kwMineInfluence(m,id),wall:p.depth>1&&p.lane%3!==0&&n%5===0&&(legacy||dense||kind!=='empty')},2048);
}
function kwMineValidReward(r){
 if(!r||!Number.isSafeInteger(r.qty)||r.qty<1)return false;
 const gem=k=>typeof k==='string'&&/^gem:(ruby|emerald|sapphire|amethyst|topaz):([1-9]\d?|100)$/.test(k);
 return r.kind==='crystal'?r.qty<=3:r.kind==='gem'?r.qty<=3&&gem(r.key):r.kind==='material'&&r.qty<=32&&KW_MINE_MINERALS.some(m=>m.id===r.key)&&(r.gem===undefined||gem(r.gem));
}
function kwMineEnsure(state,now=Date.now()){
 let m=state.mine;
 if(!m||typeof m!=='object'||Array.isArray(m)||m.version!==KW_MINE_RULES.version){
  m=state.mine={version:1,terrainVersion:2,graphVersion:2,layoutVersion:1,densityVersion:1,seed:Math.floor(Math.random()*4294967296),position:'0:0',selected:'0:0',deepest:0,nodes:{'0:0':{visited:true,cleared:true}},camps:{},charges:2,job:null,log:[]};
 }
 if(KW_MINE_VERIFIED.has(m))return m;
 if(!Number.isInteger(m.seed)||m.seed<0||m.seed>4294967295)m.seed=0;
 for(const field of ['nodes','camps'])if(!m[field]||typeof m[field]!=='object'||Array.isArray(m[field]))m[field]={};
 for(const [id,n] of Object.entries(m.nodes)){
  if(!kwMineCoords(id)||!n||typeof n!=='object'||Array.isArray(n)){delete m.nodes[id];continue}
  m.nodes[id]={visited:n.visited===true,cleared:n.cleared===true,opened:n.opened===true,...(n.dense||m.densityVersion!==1?{dense:true}:{}),...(n.legacyMaze||m.layoutVersion!==1?{legacyMaze:true}:{}),...(n.legacyGraph?{legacyGraph:true,...(kwMineCoords(n.parent)?{parent:n.parent}:{})}:{}),...(n.legacy===true||m.terrainVersion!==2?{legacy:true}:{})};
 }
 m.terrainVersion=2;if(m.graphVersion!==2)kwMineMigrateLinks(m);
 m.layoutVersion=1;m.densityVersion=1;
 m.nodes['0:0']={...m.nodes['0:0'],visited:true,cleared:true};
 if(!kwMineCoords(m.position)||!m.nodes[m.position]?.visited)m.position='0:0';
 if(!kwMineCoords(m.selected)||!m.nodes[m.selected])m.selected=m.position;
 if(!Number.isSafeInteger(m.charges)||m.charges<0)m.charges=0;
 m.charges=Math.min(999,m.charges);
 m.deepest=Object.keys(m.nodes).reduce((deepest,id)=>m.nodes[id].visited?Math.max(deepest,kwMineCoords(id).depth):deepest,0);
 for(const [id,c] of Object.entries(m.camps)){
  if(!m.nodes[id]?.cleared||!c||typeof c!=='object'||Array.isArray(c)){delete m.camps[id];continue}
  for(const k of ['miners','defence','processing'])c[k]=Number.isSafeInteger(c[k])?Math.max(1,Math.min(KW_MINE_RULES.campMax,c[k])):1;
  if(!['safe','raid','occupied'].includes(c.status))c.status='safe';
  if(!Number.isSafeInteger(c.nextRaid)||c.nextRaid<0)c.nextRaid=now+KW_MINE_RULES.raidMs;
  if(!Number.isSafeInteger(c.raidEnd)||c.raidEnd<0)c.raidEnd=0;
  kwMineProductionNormalize(c,now,m,id);
 }
 if(!Array.isArray(m.reports))m.reports=[];m.reports=m.reports.filter(r=>r&&kwMineCoords(r.node)&&Number.isSafeInteger(r.at)&&['camp','wave','haul','outpost'].includes(r.kind)&&typeof r.won==='boolean'&&Number.isSafeInteger(r.gold)&&r.gold>=0&&r.gold<=1000).slice(-40);
 if(!Array.isArray(m.log))m.log=[];m.log=m.log.filter(x=>x&&Number.isSafeInteger(x.at)&&typeof x.text==='string').slice(-5);
 const j=m.job;
 if(j&&(!m.nodes[j.node]?.visited||m.nodes[j.node].cleared||!Number.isSafeInteger(j.start)||!Number.isSafeInteger(j.end)||j.end<=j.start||!Number.isSafeInteger(j.wave)||j.wave<0||j.wave>3||!Array.isArray(j.waves)||j.waves.length!==3||!j.waves.every(w=>w&&Number.isSafeInteger(w.at)&&w.at>=j.start&&w.at<=j.end&&Number.isInteger(w.type)&&w.type>=0&&typeof w.flees==='boolean')||!kwMineValidReward(j.reward)))m.job=null;
 if(m.toolUpgrade&&(!Number.isSafeInteger(m.toolUpgrade.target)||m.toolUpgrade.target<1||m.toolUpgrade.target>20||(state.activities62&&m.toolUpgrade.target!==(state.activities62.tool||0)+1)||!Number.isSafeInteger(m.toolUpgrade.start)||!Number.isSafeInteger(m.toolUpgrade.end)||m.toolUpgrade.end<=m.toolUpgrade.start))delete m.toolUpgrade;
 KW_MINE_VERIFIED.add(m);kwMineReveal(m);return m;
}
function kwMineAdjacent(id){
 const p=kwMineCoords(id);if(!p)return [];
 return [[1,0],[-1,0],[1,-1],[1,1],[-1,-1],[-1,1]].map(([d,l])=>kwMineId(p.depth+d,p.lane+l)).filter(kwMineCoords);
}
function kwMineMigrateLinks(m){
 const ids=Object.keys(m.nodes),seen=new Set();for(const id of ids){m.nodes[id].legacyGraph=true;delete m.nodes[id].parent}
 // A spanning forest preserves every previously reachable visited camp while
 // removing the old lattice's redundant connections. Unvisited nodes are leaves.
 for(const root of ['0:0',...ids]){
  if(seen.has(root)||!m.nodes[root]?.visited||!m.nodes[root].cleared)continue;const queue=[root];seen.add(root);
  for(let i=0;i<queue.length;i++)for(const id of kwMineAdjacent(queue[i]))if(m.nodes[id]?.visited&&m.nodes[id].cleared&&!seen.has(id)){seen.add(id);m.nodes[id].parent=queue[i];queue.push(id)}
 }
 for(const id of ids)if(!m.nodes[id].cleared){const candidates=kwMineAdjacent(id).filter(n=>m.nodes[n]?.visited&&(!m.nodes[id].visited||m.nodes[n].cleared)).sort((a,b)=>kwMineCoords(a).depth-kwMineCoords(b).depth);if(candidates.length)m.nodes[id].parent=candidates[0]}
 m.graphVersion=2;kwMineGraphChanged(m);
}
// A node attaches either upward or sideways toward the central shaft. Each
// parent reduces depth or distance from the shaft, so no generated branch can
// become an unreachable island. Occasional extra vertical links create loops.
function kwMineMazeParent(m,id){
 const p=kwMineCoords(id);if(!p||!p.depth)return null;
 if(p.lane===0||(Math.abs(p.lane)<p.depth&&kwMineHash(m.seed,p.depth,p.lane,410)%100>=65))return kwMineId(p.depth-1,p.lane);
 return kwMineId(p.depth,p.lane-Math.sign(p.lane));
}
function kwMinePassageCandidates(id){
 const p=kwMineCoords(id);if(!p)return [];
 return [...kwMineAdjacent(id),kwMineId(p.depth,p.lane-1),kwMineId(p.depth,p.lane+1)].filter(kwMineCoords);
}
function kwMineLinked(m,a,b){
 const x=kwMineCoords(a),y=kwMineCoords(b);if(!x||!y)return false;
 if(m.layoutVersion===1&&!(m.nodes[a]?.legacyMaze&&m.nodes[b]?.legacyMaze)){
  if(Math.abs(x.depth-y.depth)+Math.abs(x.lane-y.lane)!==1)return false;
  if(kwMineMazeParent(m,a)===b||kwMineMazeParent(m,b)===a)return true;
  const lower=x.depth>y.depth?x:y;
  return x.lane===y.lane&&kwMineHash(m.seed,lower.depth,lower.lane,411)%100<7;
 }
 return kwMineLegacyLinked(m,a,b);
}
function kwMineLegacyLinked(m,a,b){
 const x=kwMineCoords(a),y=kwMineCoords(b);if(!x||!y||Math.abs(x.depth-y.depth)!==1||Math.abs(x.lane-y.lane)>1)return false;
 if(m.nodes[a]?.legacyGraph&&m.nodes[b]?.legacyGraph)return m.nodes[a].parent===b||m.nodes[b].parent===a;
 const from=x.depth<y.depth?x:y,to=x.depth<y.depth?y:x;
 if(from.depth===0)return true;if(from.lane===to.lane)return true;
 const direction=kwMineHash(m.seed,from.depth,0,320)%2?1:-1;
 return to.lane===from.lane+direction&&kwMineHash(m.seed,from.depth,from.lane,321)%100<35;
}
function kwMineNeighbours(m,id=m.position){
 const p=kwMineCoords(id);if(!p)return [];
 return kwMinePassageCandidates(id).filter(k=>kwMineLinked(m,id,k)&&(kwMineCoords(k).depth>=p.depth||m.nodes[k]?.visited));
}
function kwMineReveal(m){let added=false;for(const id of kwMineNeighbours(m))if(!m.nodes[id]){m.nodes[id]={visited:false,cleared:false,opened:false};added=true}if(added)kwMineGraphChanged(m)}
function kwMineCanMove(m,id){
 if(m.job||!m.nodes[id]||id===m.position||!kwMineNeighbours(m).includes(id))return false;
 const p=kwMineTerrain(m,id),from=kwMineCoords(m.position);
 if(p.wall&&!m.nodes[id].opened)return false;
 return p.depth<from.depth||kwMineMazeParent(m,m.position)===id||m.nodes[m.position]?.cleared===true;
}
function kwMineCampLevel(c){return c.miners+c.defence+c.processing}
function kwMineEfficiency(m){return Math.min(.5,Math.max(0,...Object.values(m.camps).filter(c=>c.status==='safe').map(c=>kwMineCampLevel(c)/60)))}
function kwMineDuration(m,tool){return Math.round(KW_MINE_RULES.digMs/(1+kwMineEfficiency(m)+Math.max(0,Math.min(20,tool))*.015))}
function kwMineNodeDuration(m,id,tool){return Math.round(kwMineDuration(m,tool)*(kwMineInfluence(m,id)?1.2:1))}
function kwMineReward(m,id,level,tool=0,rng=Math.random){
 const p=kwMineTerrain(m,id);if(['empty','outpost','entrance'].includes(p.kind))return null;if(p.kind==='crystal')return {kind:'crystal',qty:rng()<.125?2:1};
 const profile=kwMineGemProfile(m,id,level,tool),rollGem=()=>{const family=KW_MINE_RESOURCES[Math.min(4,Math.floor(rng()*5))],tier=1+Math.min(profile.maxTier-1,Math.floor(Math.pow(rng(),profile.exponent)*profile.maxTier));return 'gem:'+family+':'+tier};
 if(p.kind==='gem')return {kind:'gem',key:rollGem(),qty:1};
 const reward={kind:'material',key:p.kind,qty:(3+Math.floor(rng()*3)+Math.floor(Math.max(0,Math.min(20,tool))/3))*(p.influence?2:1)};
 if(rng()<profile.gemChance)reward.gem=rollGem();return reward;
}
function kwMineCreateJob(m,id,level,tool,now,foes){
 const p=kwMineCoords(id),reward=kwMineReward(m,id,level,tool);if(!reward)return null;const duration=kwMineNodeDuration(m,id,tool);
 return {node:id,start:now,end:now+duration,wave:0,reward,sealed:true,waves:[.18,.48,.78].map((at,i)=>({at:now+Math.round(duration*at),type:foes[kwMineHash(m.seed,p.depth,p.lane,i+20)%foes.length],flees:kwMineHash(m.seed,p.depth,p.lane,i+30)%3===0}))};
}
function kwMineCampPrice(m,id,part){
 const c=m.camps[id],l=part&&c?c[part]:0,n=Object.keys(m.camps).length,depth=kwMineCoords(id)?.depth||0,location=Math.pow(1+depth/30,.7),empire=Math.pow(n+1,1.55);
 const req=part?{scrap:Math.ceil((5+3*l)*(1+depth/100)),bolts:Math.ceil((3+2*l)*(1+Math.max(0,n-1)*.08))}:{scrap:Math.ceil((15+5*n)*Math.pow(1+depth/40,.4)),bolts:Math.ceil((8+3*n)*Math.pow(n+1,.25))};
 if((part&&l>=3)||(!part&&n>=1)){req.stone=10+(part?l*5:n*10)+Math.floor(depth/4);req.iron_ore=5+(part?l*3:n*5)+Math.floor(depth/10)}
 if(depth>=20&&((part&&l>=5)||(!part&&n>=2)))req.copper_ore=5+(part?l:n)*2;
 return {gold:Math.round((part?1500*(l+1)**1.65*(1+Math.max(0,n-1)*.07):5000*empire)*location/100)*100,req};
}
function kwMineRaidInterval(c,depth=0){return Math.round(Math.max(2700000,KW_MINE_RULES.raidMs*(1+c.defence*.15)/(1+Math.sqrt(Math.max(0,depth)/50))))}
function kwMineCombatProfile(m,id,level,kind='wave',defence=0){
 const depth=kwMineCoords(id)?.depth||0,pressure=depth*.006+.12*Math.log1p(depth/20),base=kind==='camp'?Math.max(.65,1.05-defence*.025):kind==='outpost'?1.15:.82;
 return {l:level+Math.floor(depth/6),difficulty:base+pressure+(kwMineInfluence(m,id)? .25:0)};
}
function kwMineLog(m,text,now=Date.now()){m.log.push({at:now,text});m.log=m.log.slice(-5)}
function kwMineMapSlice(m,center,columns=5,rows=5){
 const p=center&&Number.isFinite(center.depth)&&Number.isFinite(center.lane)?center:kwMineCoords(center)||kwMineCoords(m.position),top=Math.max(0,Math.floor(p.depth)-Math.floor(rows/2)),left=Math.floor(p.lane)-Math.floor(columns/2);
 const nodes=[];
 for(let depth=top;depth<top+rows;depth++)for(let lane=left;lane<left+columns;lane++){const id=kwMineId(depth,lane);if(Object.hasOwn(m.nodes,id))nodes.push(kwMineTerrain(m,id))}
 const ids=new Set(nodes.map(n=>n.id)),links=[];
 for(const n of nodes)for(const to of kwMinePassageCandidates(n.id)){const p=kwMineCoords(to);if((p.depth>n.depth||(p.depth===n.depth&&p.lane>n.lane))&&ids.has(to)&&kwMineLinked(m,n.id,to)&&(m.nodes[n.id].visited||m.nodes[to].visited))links.push({from:n.id,to})}
 return {nodes,links,top,left,columns,rows};
}

// Control is derived from the sixteen sites of a city region. It stays bounded
// by the visible regions, never by the total number of explored nodes/camps.
function kwMineRegionControl(m,region){
 let owned=0,enemies=0,raids=0;
 for(let depth=region.row*4;depth<region.row*4+4;depth++)for(let lane=region.col*4-2;lane<region.col*4+2;lane++){
  const id=kwMineId(depth,lane),n=m.nodes[id],c=m.camps[id];if(!n)continue;
  if(c){if(c.status==='safe')owned++;else if(c.status==='raid')raids++;else enemies++}
  else if(kwMineTerrain(m,id).kind==='outpost'&&!n.cleared)enemies++;
 }
 return {state:owned||raids?(enemies||raids?'contested':'player'):'enemy',owned,enemies,raids};
}
