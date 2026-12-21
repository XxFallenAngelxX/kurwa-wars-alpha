/* Shortest known route: veins, unopened walls and hostile posts may only be
 * the destination, never an intermediate shortcut. Discovery stays bounded. */
function kwMineRoute(m,target){
 if(m.job||!Object.hasOwn(m.nodes,target)||target===m.position)return [];const cache=kwMineCache(m);if(cache.route?.from===m.position&&cache.route.target===target)return cache.route.path;cache.stats.routeSearches++;const path=kwMineFindRoute(m,target);cache.route={from:m.position,target,path};return path;
}
function kwMineFindRoute(m,target){
 if(m.job||!Object.hasOwn(m.nodes,target)||target===m.position)return [];
 const queue=[m.position],previous=new Map([[m.position,null]]);
 for(let i=0;i<queue.length&&i<4096;i++){
  const from=queue[i],p=kwMineCoords(from),clear=m.nodes[from].cleared||kwMineTerrain(m,from).kind==='empty';
  for(const id of kwMineNeighbours(m,from)){
   if(previous.has(id)||!Object.hasOwn(m.nodes,id))continue;
   const terrain=kwMineTerrain(m,id);if((terrain.wall&&!m.nodes[id].opened)||(!clear&&terrain.depth>=p.depth&&kwMineMazeParent(m,from)!==id))continue;
   previous.set(id,from);
   if(id===target){const path=[];for(let n=id;n!==m.position;n=previous.get(n))path.unshift(n);return path.length<=100?path:[]}
   // Never retreat through an uncleared vein to bypass its forward gate.
   if(m.nodes[id].cleared||terrain.kind==='empty')queue.push(id);
  }
 }
 return [];
}
function kwMineTravel(id){return kwMineCommit(m=>{
 const route=kwMineRoute(m,id);if(kwMineBusy()||!route.length||!spendEnergy(route.length*KW_MINE_RULES.moveEnergy))return false;
 for(const next of route){m.nodes[next].visited=true;if(kwMineTerrain(m,next).kind==='empty')m.nodes[next].cleared=true;m.position=next;m.deepest=Math.max(m.deepest,kwMineCoords(next).depth);kwMineReveal(m)}
 m.selected=id;kwMineViewport=id;
})}
function kwMineToolRequirements(m,tier){return {level:50+(tier-1)*3,depth:(tier-1)*4,hauls:2*(tier-1)**2,ms:60000*tier*tier}}
function kwMineToolHauls(m){const cache=kwMineCache(m);return cache.hauls??=(Object.entries(m.nodes).filter(([id,n])=>id!=='0:0'&&n.cleared&&!['empty','outpost'].includes(kwMineTerrain(m,id).kind)).length)}
function kwMineToolReady(m,tier,level){const r=kwMineToolRequirements(m,tier);return level>=r.level&&m.deepest>=r.depth&&kwMineToolHauls(m)>=r.hauls}
function kwMineOutpostResult(m,id,won,at,background=false){
 const n=m.nodes[id];if(!n||n.cleared)return 0;
 const gold=won?Math.min(1000,75+kwMineCoords(id).depth*10):0;
 if(won){n.cleared=true;kwMineGraphChanged(m,true);s.gold+=gold}
 kwMineReport(m,'outpost',id,won,at,gold,{background});return gold;
}
function kwMineAssault(){return kwMineCommit(m=>{
 const id=m.selected;if(kwMineBusy()||m.job||id!==m.position||kwMineTerrain(m,id).kind!=='outpost'||m.nodes[id].cleared||!spendEnergy(8))return false;
 const p=kwMineCoords(id),type=KW_ACTIVITY_FOES.Kristallmine[kwMineHash(m.seed,p.depth,p.lane,262)%KW_ACTIVITY_FOES.Kristallmine.length];
 kwActivityState().encounter={area:'Kristallmine',status:'ready',find:{empty:'mine'},enemy:kwMineEnemy(m,id,type,{mineOutpost:true,mineAssaultAt:Date.now()})};
})}
