/* Player actions are transactional. A job has a fixed reward and three fixed
 * encounters; neither reloading nor opening another viewport rolls new loot. */
let kwMineViewport=null,kwMineViewportState=null,kwMinePanelOpen=false;
function kwMineState(){return kwMineEnsure(s)}
function kwMineCommit(action,redraw=true){
 if(!kwFeatureAllowed('Kristallmine')||!kwActivityAccess('Kristallmine'))return false;
 kwMineSettle();regen();kwActivityTick();
 const before=JSON.parse(JSON.stringify(s));
 try{const m=kwMineState();kwMineAccrue(m,Date.now(),()=>null);if(action(m)===false){s=before;return false}kwMineGraphChanged(m);if(!save()){s=before;return false}}
 catch(error){s=before;throw error}
 if(redraw)render();return true;
}
function kwMineBusy(){const a=kwActivityState();return !!(a.pending||a.encounter||battle?.running)}
function kwMineSelect(id){
 if(!kwActivityAccess('Kristallmine')||!kwMineCoords(id)||!Object.hasOwn(kwMineState().nodes,id))return false;
 kwMineState().selected=id;kwMineReportsOpen=false;kwMinePanelOpen=true;if(typeof kwMineRevealSelection==='function')kwMineRevealSelection(id);if(typeof kwMineRefreshSelection==='function')kwMineRefreshSelection();else render();return true;
}
function kwMineMove(id){
 return kwMineCommit(m=>{
  if(kwMineBusy()||!kwMineCanMove(m,id)||!spendEnergy(KW_MINE_RULES.moveEnergy))return false;
  m.nodes[id].visited=true;if(kwMineTerrain(m,id).kind==='empty')m.nodes[id].cleared=true;m.position=id;m.selected=id;m.deepest=Math.max(m.deepest,kwMineCoords(id).depth);kwMineReveal(m);kwMineViewport=id;
 });
}
function kwMineStart(){
 return kwMineCommit(m=>{
  const id=m.selected,n=m.nodes[id];
  if(kwMineBusy()||m.job||id!==m.position||!n?.visited||n.cleared||m.camps[id]||['empty','outpost'].includes(kwMineTerrain(m,id).kind)||!spendEnergy(KW_MINE_RULES.digEnergy))return false;
  m.job=kwMineCreateJob(m,id,s.level,kwActivityState().tool,Date.now(),KW_ACTIVITY_FOES.Kristallmine);
  kwActivityTick();kwActivityState().excavations++;kwMineLog(m,hubLabel('Förderung begonnen.','Mining started.','Добыча началась.'));
 });
}
function kwMineClaim(){return kwMineCommit(()=>{if(kwMineBusy())return false;return kwMinePayHaul()})}
function kwMineCancel(){return kwMineCommit(m=>{
 if(!m.job||kwActivityState().encounter)return false;
 if(!confirm(hubLabel('Abbau abbrechen? Die eingesetzte Ausdauer wird nicht erstattet.','Cancel mining? Spent energy will not be refunded.','Отменить добычу? Энергия не возвращается.')))return false;
 m.job=null;kwMineLog(m,hubLabel('Förderung abgebrochen.','Mining cancelled.','Добыча отменена.'));
})}
function kwMineCraftCharge(){return kwMineCommit(m=>{
 if(kwMineBusy()||m.charges>=999||s.gold<750||!consumeMaterials({scrap:3,bolts:2}))return false;
 s.gold-=750;m.charges++;
})}
function kwMineBlast(){return kwMineCommit(m=>{
 const id=m.selected,p=kwMineTerrain(m,id);
 if(kwMineBusy()||m.job||!p||!p.wall||m.nodes[id]?.opened||!kwMineNeighbours(m).includes(id)||!m.nodes[m.position].cleared||m.charges<1)return false;
 m.charges--;m.nodes[id].opened=true;kwMineLog(m,hubLabel('Felswand gesprengt. Der Weg ist frei.','Rock wall blasted. The path is open.','Стена взорвана. Путь открыт.'));
})}
function kwMineBuildCamp(){return kwMineCommit(m=>{
 const id=m.selected,p=kwMineCampPrice(m,id);
 if(kwMineBusy()||m.job||id!==m.position||id==='0:0'||kwMineTerrain(m,id).kind==='empty'||!m.nodes[id]?.cleared||m.camps[id]||s.gold<p.gold||!consumeMaterials(p.req))return false;
 s.gold-=p.gold;const c=m.camps[id]={miners:1,defence:1,processing:1,status:'safe',raidEnd:0,nextRaid:0,stock:{},productionLast:Date.now()};c.nextRaid=Date.now()+kwMineRaidInterval(c,kwMineCoords(id).depth);kwMineProductionNormalize(c,c.productionLast,m,id);
 kwMineLog(m,hubLabel('Lager errichtet.','Camp established.','Лагерь построен.'));
})}
function kwMineUpgradeCamp(part){return kwMineCommit(m=>{
 if(!['miners','defence','processing'].includes(part)||kwMineBusy()||m.job)return false;
 const c=m.camps[m.selected];if(!c||c.status!=='safe'||c[part]>=KW_MINE_RULES.campMax)return false;
 const p=kwMineCampPrice(m,m.selected,part);if(s.gold<p.gold||!consumeMaterials(p.req))return false;
 s.gold-=p.gold;c[part]++;if(part==='defence')c.nextRaid=Math.max(c.nextRaid,Date.now()+kwMineRaidInterval(c,kwMineCoords(m.selected).depth));
})}
function kwMineCollect(id=null){return kwMineCommit(m=>{
 if(id!==null&&(!kwMineCoords(id)||!Object.hasOwn(m.camps,id)))return false;
 const count=kwMineCollectStock(m,id===null?Object.keys(m.camps):[id],addMaterial);
 if(!count)return false;
 kwMineLog(m,hubLabel('Rohstoffe eingesammelt: ','Raw materials collected: ','Собрано сырья: ')+count);
})}
function kwMineEnemy(m,node,type,extra={}){
 const kind=extra.mineCamp?'camp':extra.mineOutpost?'outpost':'wave',terms=kwMineCombatProfile(m,node,s.level,kind,m.camps[node]?.defence||0);
 return {activity:'Kristallmine',mineBoard:true,node,type,enemy:foeTypes[type][0],cost:0,g:0,x:0,variance:1,bg:5,...extra,...terms};
}
function kwMineDefend(){return kwMineCommit(m=>{
 const id=m.selected,c=m.camps[id];if(kwMineBusy()||!c||c.status==='safe')return false;
 kwActivityState().encounter={area:'Kristallmine',status:'ready',find:{empty:'mine'},enemy:kwMineCampEnemy(m,id)};
})}
function kwMineSettle(now=Date.now()){
 kwMineSceneChanged=false;
 if(!s?.mine||!kwFeatureAllowed('Kristallmine'))return false;
 const current=kwMineState(),viewing=page==='Kristallmine'||(page==='Kampf'&&battle?.o?.mineBoard),away=kwMineServiceState!==current||!viewing||kwMineServicePage!=='Kristallmine'||(typeof document!=='undefined'&&document.hidden)||now-kwMineServiceAt>5000;
 kwMineServiceState=current;kwMineServiceAt=now;kwMineServicePage=viewing?'Kristallmine':page;
 // A foreground battle owns its encounter until its normal completion path.
 // Other activities keep their encounters and rewards while mine work settles.
 if(battle?.running&&battle.o?.mineBoard)return false;
 const activity=s.activities62||{},job=current.job,haulDue=job?.wave===3&&now>=Math.max(job.end,job.deliveryRetryAt||0);
 const due=(current.toolUpgrade&&now>=current.toolUpgrade.end)||Object.values(current.camps).some(c=>c.status==='safe'&&now>=c.nextRaid||c.status==='raid'&&now>=c.raidEnd||c.status!=='occupied'&&now-c.productionLast>=300000);
 if(!due&&!(job&&(job.wave===3?haulDue:now>=job.waves[job.wave].at))&&!(away&&activity.encounter?.enemy.mineBoard&&activity.encounter.status==='ready'))return false;
 const inventory=!!(job&&(job.wave===3?haulDue:now>=job.waves[job.wave].at)||away&&activity.encounter?.enemy.mineBoard),before=kwMineServiceSnapshot(inventory),m=kwMineState(),a=kwActivityState();let budget=32;
 kwMineSceneChanged=Object.values(m.camps).some(c=>c.status==='safe'&&now>=c.nextRaid||c.status==='raid'&&now>=c.raidEnd);
 const resolver=(id,c,at)=>{
  if((a.encounter?.enemy.mineCamp&&a.encounter.enemy.node===id)||budget--<=0)return null;
  const won=kwMineBackgroundFight(m,kwMineCampEnemy(m,id),at);kwMineCampResult(m,id,won,at,away);return won;
 };
 let changed=kwMineAccrue(m,now,resolver),e=a.encounter;
 if(m.toolUpgrade&&now>=m.toolUpgrade.end){a.tool=m.toolUpgrade.target;delete m.toolUpgrade;kwMineSceneChanged=true;kwMineLog(m,hubLabel('Werkzeugausbau abgeschlossen.','Equipment upgrade complete.','Улучшение инструмента завершено.'),now);changed=true}
 if(away&&e?.enemy.mineBoard&&e.status==='ready'){
  const o=e.enemy,won=kwMineBackgroundFight(m,o,o.mineAssaultAt??m.job?.waves[o.mineWave]?.at??m.camps[o.node]?.raidEnd??now);
  if(o.mineOutpost){kwMineOutpostResult(m,o.node,won,now,true)}
  else if(o.mineCamp){const c=m.camps[o.node];if(c){c.status=won?'safe':'occupied';c.productionLast=now;if(won){c.nextRaid=now+kwMineRaidInterval(c,kwMineCoords(o.node).depth);c.raidEnd=0}kwMineCampResult(m,o.node,won,now,true)}}
  else if(m.job&&m.job.start===o.mineStart&&m.job.wave===o.mineWave){kwMineReport(m,'wave',o.node,won,now,0,{background:true});if(won)m.job.wave++;else m.job=null}
  delete a.encounter;changed=true;kwMineSceneChanged=true;
 }
 const j=m.job;
 if(j&&(!a.encounter||away)){
  while(j.wave<3&&now>=j.waves[j.wave].at){
   const w=j.waves[j.wave];changed=true;kwMineSceneChanged=true;
   if(w.flees){kwMineLog(m,kwCodexLocalName({key:'mob:'+w.type,type:w.type,name:foeTypes[w.type][0]})+' · '+hubLabel('ist im Seitengang verschwunden.','disappeared into a side tunnel.','скрылся в боковом тоннеле.'),w.at);j.wave++;continue}
   const enemy=kwMineEnemy(m,j.node,w.type,{mineWave:j.wave,mineStart:j.start});
   if(away){const won=kwMineBackgroundFight(m,enemy,w.at);kwMineReport(m,'wave',j.node,won,w.at,0,{background:true});if(won){j.wave++;continue}m.job=null;break}
   a.encounter={area:'Kristallmine',status:'ready',find:{empty:'mine'},enemy};break;
  }
 }
 // Delivery uses the existing inventory adapter. A full destination restores
 // every part of the attempted haul and leaves the completed job claimable.
 if(m.job&&m.job.wave===3&&now>=Math.max(m.job.end,m.job.deliveryRetryAt||0)&&!a.encounter?.enemy.mineBoard){const delivered=kwMinePayHaul(now);kwMineSceneChanged=delivered||kwMineSceneChanged;changed=delivered||changed}
 if(changed&&!save()){s=before;return false}return changed;
}
function kwMineCompleteBattle(b){
 const before=JSON.parse(JSON.stringify(s)),m=kwMineState(),a=kwActivityState(),e=a.encounter,o=b.o;
 b.cashPaid=0;b.xpPaid=0;
 if(!e||!e.enemy.mineBoard||e.status!=='fighting'||e.enemy.node!==o.node||e.enemy.mineStart!==o.mineStart||e.enemy.mineWave!==o.mineWave||!!e.enemy.mineCamp!==!!o.mineCamp||!!e.enemy.mineOutpost!==!!o.mineOutpost||e.enemy.mineAssaultAt!==o.mineAssaultAt)return false;
 kwMineAccrue(m,Date.now(),()=>null);
 if(o.mineOutpost){b.cashPaid=kwMineOutpostResult(m,o.node,b.win,Date.now())}
 else if(o.mineCamp){
  const c=m.camps[o.node];if(c){c.status=b.win?'safe':'occupied';if(b.win){c.nextRaid=Date.now()+kwMineRaidInterval(c,kwMineCoords(o.node).depth);c.raidEnd=0}b.cashPaid=kwMineCampResult(m,o.node,b.win,Date.now())}
 }else if(m.job&&m.job.node===o.node&&m.job.start===o.mineStart&&m.job.wave===o.mineWave){
  kwMineReport(m,'wave',o.node,b.win,Date.now());if(b.win)m.job.wave++;else m.job=null;
 }
 delete a.encounter;
 const message=o.mineOutpost?(b.win?hubLabel('Feindlicher Außenposten geräumt. Der Weg ist frei.','Hostile outpost cleared. The route is open.','Вражеский аванпост зачищен. Путь свободен.'):hubLabel('Außenposten hält stand. Rückzug möglich.','The outpost holds. You can retreat.','Аванпост устоял. Можно отступить.')):o.mineCamp?(b.win?hubLabel('Posten verteidigt.','Outpost defended.','Аванпост защищён.')+' +$'+b.cashPaid:hubLabel('Posten verloren. Gegner zu stark; die Förderung ruht bis zur Rückeroberung.','Outpost lost. Enemy too strong; extraction stops until recapture.','Аванпост потерян. Враг сильнее; добыча остановлена до возвращения.')):b.win?hubLabel('Zugang gesichert.','Access secured.','Доступ защищён.'):hubLabel('Rückzug. Ausbau bleibt erhalten; die laufende Förderung geht verloren.','Retreat. Camp upgrades remain; the current mining haul is lost.','Отступление. Улучшения лагеря сохранены; текущая добыча потеряна.');
 kwMineLog(m,message);b.activityReward=message;
 if(!save()){s=before;return false}return true;
}
function kwMinePan(depth,lane){kwMineShiftCamera(kwMineCamera.depth+depth,kwMineCamera.lane+lane)}
function kwMineCenter(){kwMineReportsOpen=false;kwMinePanelOpen=false;kwMineViewport=kwMineState().position;kwMineCameraAnchor=null;if(typeof kwMineRefreshSelection==='function')kwMineRefreshSelection();else render()}
function kwMineAutoBattle(){
 if(document.hidden||onboard52||!$('modal').hidden)return false;
 if(page==='Kampf'&&battle?.o?.mineBoard&&battle.mineAuto&&!battle.running&&battle.win){
  battle.mineAutoFinishedAt??=Date.now();if(Date.now()-battle.mineAutoFinishedAt>=1500){leave();return true}return false;
 }
 if(page!=='Kristallmine'||battle?.running||(typeof kwMineIsPanning==='function'&&kwMineIsPanning()))return false;
 const e=kwActivityState().encounter;if(e?.status!=='ready'||!e.enemy.mineBoard)return false;
 start('activity');if(battle?.running&&battle.o.mineBoard)battle.mineAuto=true;return !!battle?.running;
}
function kwMineClock(){
 const changed=kwMineSettle();if(changed&&document.querySelector('.kwMineEquipmentSheet'))kwMineEquipmentOpen();const toolClock=$('kwMineToolClock');if(toolClock&&s.mine?.toolUpgrade)toolClock.textContent=longTime(s.mine.toolUpgrade.end-Date.now());if(kwMineAutoBattle())return;
 if(changed&&kwMineSceneChanged&&page==='Kristallmine'&&!battle?.running&&$('modal').hidden&&!(typeof kwMineIsPanning==='function'&&kwMineIsPanning())){render();return}
 if(page!=='Kristallmine'||!s.mine)return;
 const m=kwMineState(),j=m.job,clock=$('kwMineClock'),bar=$('kwMineProgress'),claim=$('kwMineClaim');
 if(clock&&j)clock.textContent=Date.now()>=j.end?hubLabel('Förderung fertig','Mining complete','Добыча завершена'):longTime(j.end-Date.now());
 if(bar&&j)bar.style.width=clamp((Date.now()-j.start)/(j.end-j.start)*100,0,100)+'%';
 const hudJob=$('kwMineHudJob');if(hudJob&&j)hudJob.textContent=Date.now()>=j.end&&j.wave===3?hubLabel('Förderung abholen','Collect haul','Забрать добычу'):hubLabel('Abbau','Mining','Добыча')+' · '+longTime(j.end-Date.now());
 if(claim&&j)claim.disabled=Date.now()<j.end||j.wave!==3||kwMineBusy();
 const raid=$('kwMineRaidClock'),c=m.camps[m.selected];if(raid&&c?.status==='raid')raid.textContent=longTime(c.raidEnd-Date.now());
 if(typeof kwMineUpdateProduction==='function')kwMineUpdateProduction(m);
}
setInterval(kwMineClock,1000);

// NPCs use the same graph, deposits, energy, duration and encounter schedules.
// Their material adapter is separate from the active player's stash.
function kwSimMineAction(p,now){
 const q=p.state,m=kwMineEnsure(q,now),a=kwSimModel(p),j=m.job;
 kwMineAccrue(m,now);kwMineCollectStock(m,Object.keys(m.camps),(key,n)=>kwSimMat(p,key,n));
 const invaded=Object.keys(m.camps).find(id=>m.camps[id].status!=='safe');
 if(invaded&&!j){const pos=kwMineCoords(invaded),type=KW_ACTIVITY_FOES.Kristallmine[kwMineHash(m.seed,pos.depth,pos.lane,99)%KW_ACTIVITY_FOES.Kristallmine.length];return {activity:'Kristallmine',mineBoard:true,mineCamp:true,node:invaded,type,cost:0,g:0,x:0,variance:1,...kwMineCombatProfile(m,invaded,q.level,'camp',m.camps[invaded].defence)}}
 if(j){
  while(j.wave<3&&now>=j.waves[j.wave].at){const w=j.waves[j.wave];if(w.flees){j.wave++;continue}
   return {activity:'Kristallmine',mineBoard:true,mineStart:j.start,mineWave:j.wave,node:j.node,type:w.type,cost:0,g:0,x:0,variance:1,...kwMineCombatProfile(m,j.node,q.level)};
  }
  if(now>=j.end&&j.wave===3){if(j.reward.kind==='crystal')q.premium+=j.reward.qty;else kwSimMat(p,j.reward.key,j.reward.qty);if(j.reward.gem)kwSimMat(p,j.reward.gem,1);m.nodes[j.node].cleared=true;kwMineGraphChanged(m,true);m.job=null;kwSimCount(p,'mineHauls')}
  return {};
 }
 const n=m.nodes[m.position],terrain=kwMineTerrain(m,m.position);if(terrain.kind==='empty')n.cleared=true;
 if(terrain.kind==='outpost'&&!n.cleared){if(!kwSimSpend(p,8,now))return null;const pos=kwMineCoords(m.position),type=KW_ACTIVITY_FOES.Kristallmine[kwMineHash(m.seed,pos.depth,pos.lane,262)%KW_ACTIVITY_FOES.Kristallmine.length];return {activity:'Kristallmine',mineBoard:true,mineOutpost:true,node:m.position,type,cost:0,g:0,x:0,variance:1,...kwMineCombatProfile(m,m.position,q.level,'outpost')}}
 if(m.toolUpgrade&&now>=m.toolUpgrade.end){a.tool=m.toolUpgrade.target;delete m.toolUpgrade}const price=kwMinePrice(a.tool||0);if((a.tool||0)<20&&!m.toolUpgrade&&kwMineToolReady(m,(a.tool||0)+1,q.level)&&q.gold>=price.gold*3&&kwSimConsume(p,price.req)){q.gold-=price.gold;m.toolUpgrade={target:(a.tool||0)+1,start:now,end:now+kwMineToolRequirements(m,(a.tool||0)+1).ms};kwSimCount(p,'cashSpent',price.gold);kwSimCount(p,'mineCash',price.gold)}
 if(n.cleared&&terrain.kind!=='empty'&&m.position!=='0:0'&&!m.camps[m.position]){const campPrice=kwMineCampPrice(m,m.position);if(q.gold>=campPrice.gold*3&&kwSimConsume(p,campPrice.req)){q.gold-=campPrice.gold;const c=m.camps[m.position]={miners:1,defence:1,processing:1,status:'safe',stock:{},productionLast:now,raidEnd:0,nextRaid:0};c.nextRaid=now+kwMineRaidInterval(c,kwMineCoords(m.position).depth);kwMineProductionNormalize(c,now,m,m.position);kwSimCount(p,'cashSpent',campPrice.gold)}}
 const campId=Object.keys(m.camps).filter(id=>m.camps[id].status==='safe'&&kwMineCampLevel(m.camps[id])<30).sort((x,y)=>kwMineCampLevel(m.camps[y])-kwMineCampLevel(m.camps[x]))[0],camp=m.camps[campId];if(camp){const part=['miners','processing','defence'].sort((x,y)=>camp[x]-camp[y]).find(k=>camp[k]<10);if(part){const upgrade=kwMineCampPrice(m,campId,part);if(q.gold>=upgrade.gold*3&&kwSimConsume(p,upgrade.req)){q.gold-=upgrade.gold;camp[part]++;if(part==='defence')camp.nextRaid=Math.max(camp.nextRaid,now+kwMineRaidInterval(camp,kwMineCoords(campId).depth));kwSimCount(p,'cashSpent',upgrade.gold)}}}
 if(n.cleared){const next=kwMineNeighbours(m).filter(id=>kwMineCoords(id).depth>kwMineCoords(m.position).depth&&kwMineCanMove(m,id));if(!next.length)return null;const id=next[kwMineHash(m.seed,m.deepest,0,66)%next.length];if(!kwSimSpend(p,KW_MINE_RULES.moveEnergy,now))return null;m.nodes[id].visited=true;m.position=id;m.deepest=Math.max(m.deepest,kwMineCoords(id).depth);kwMineReveal(m);return {}}
 if(!kwSimSpend(p,KW_MINE_RULES.digEnergy,now))return null;
 m.job=kwMineCreateJob(m,m.position,q.level,a.tool||0,now,KW_ACTIVITY_FOES.Kristallmine);
 kwSimCount(p,'excavations');return {};
}
function kwSimMineComplete(p,o,result,now){
 const m=kwMineEnsure(p.state,now);kwMineAccrue(m,now);
 if(o.mineOutpost){const n=m.nodes[o.node];if(n&&!n.cleared&&result.won){n.cleared=true;kwMineGraphChanged(m,true);p.state.gold+=Math.min(1000,75+kwMineCoords(o.node).depth*10)}return}
 if(o.mineCamp){const c=m.camps[o.node];if(c){c.status=result.won?'safe':'occupied';c.productionLast=now;if(result.won){c.nextRaid=now+kwMineRaidInterval(c,kwMineCoords(o.node).depth);c.raidEnd=0}}return}
 const j=m.job;if(j&&j.start===o.mineStart&&j.wave===o.mineWave){if(result.won)j.wave++;else m.job=null}
}
