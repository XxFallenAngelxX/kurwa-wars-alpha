/* Persistent outcomes, shared PvE rules and deterministic per-encounter rolls.
 * No navigation, global battle, NPC progression or ordinary combat drops. */
let kwMineServiceState=null,kwMineServiceAt=0,kwMineServicePage=null,kwMineSceneChanged=false;
function kwMineServiceSnapshot(inventory){
 if(inventory)return JSON.parse(JSON.stringify(s));const m=s.mine;
 return {...s,activities62:s.activities62?JSON.parse(JSON.stringify(s.activities62)):s.activities62,mine:{...m,camps:JSON.parse(JSON.stringify(m.camps)),job:m.job?JSON.parse(JSON.stringify(m.job)):null,log:m.log.slice(),reports:(m.reports||[]).slice(),...(m.toolUpgrade?{toolUpgrade:{...m.toolUpgrade}}:{})}};
}
function kwMineReport(m,kind,node,won,at,gold=0,extra={}){
 m.reports??=[];m.reports.push({kind,node,won,at,gold,read:false,...extra});m.reports=m.reports.slice(-40);
}
function kwMineBackgroundFight(m,enemy,at){
 const p=kwMineCoords(enemy.node);let seed=kwMineHash(m.seed,p.depth,p.lane,at%2147483647+(enemy.mineWave||0));
 const random=()=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/4294967296};
 return kwSimBattle({state:s},enemy,1,random).won;
}
function kwMineCampEnemy(m,id){
 const p=kwMineCoords(id),type=KW_ACTIVITY_FOES.Kristallmine[kwMineHash(m.seed,p.depth,p.lane,99)%KW_ACTIVITY_FOES.Kristallmine.length];
 return kwMineEnemy(m,id,type,{mineCamp:true});
}
function kwMineCampResult(m,id,won,at,background=false){
 const c=m.camps[id],gold=won?Math.min(500,25+kwMineCoords(id).depth*5+c.defence*5):0;
 s.gold+=gold;kwMineReport(m,'camp',id,won,at,gold,{background});return gold;
}
function kwMinePayHaul(now=Date.now()){
 const m=kwMineState(),j=m.job;if(!j||now<j.end||j.wave!==3||j.claimed)return false;
 const before=JSON.parse(JSON.stringify(s)),r=j.reward;
 if(r.kind==='crystal')s.premium+=r.qty;
 else if(addMaterial(r.key,r.qty)!==r.qty){s=before;s.mine.job.deliveryRetryAt=now+30000;return false}
 if(r.gem&&addMaterial(r.gem,1)!==1){s=before;s.mine.job.deliveryRetryAt=now+30000;return false}
 m.nodes[j.node].cleared=true;kwMineGraphChanged(m,true);m.job=null;
 kwMineReport(m,'haul',j.node,true,now,0,{reward:JSON.parse(JSON.stringify(r))});
 kwMineLog(m,hubLabel('Förderung automatisch eingelagert.','Mining haul stored automatically.','Добыча автоматически отправлена на склад.'),now);return true;
}
function kwMineAttack(id){
 if(!kwMineSelect(id)||!kwMineDefend())return false;
 kwMineAutoBattle();return true;
}
