/* Player actions are transactional. A job has a fixed reward and three fixed
 * encounters; neither reloading nor opening another viewport rolls new loot. */
let kwMineViewport=null,kwMineViewportState=null,kwMinePanelOpen=false;
function kwMineState(){return kwMineEnsure(s)}
function kwMineCommit(action,redraw=true){
 if(!kwFeatureAllowed('Kristallmine')||!kwActivityAccess('Kristallmine'))return false;
 regen();kwActivityTick();
 const before=JSON.parse(JSON.stringify(s));
 try{const m=kwMineState();kwMineAccrue(m,Date.now());if(action(m)===false){s=before;return false}if(!save()){s=before;return false}}
 catch(error){s=before;throw error}
 if(redraw)render();return true;
}
function kwMineBusy(){const a=kwActivityState();return !!(a.pending||a.encounter||battle?.running)}
function kwMineSelect(id){if(!kwActivityAccess('Kristallmine')||!kwMineCoords(id)||!Object.hasOwn(kwMineState().nodes,id))return false;const ok=kwMineCommit(m=>{m.selected=id},false);if(ok){kwMinePanelOpen=true;if(typeof kwMineRevealSelection==='function')kwMineRevealSelection(id);render()}return ok}
function kwMineMove(id){
 return kwMineCommit(m=>{
  if(kwMineBusy()||!kwMineCanMove(m,id)||!spendEnergy(KW_MINE_RULES.moveEnergy))return false;
  m.nodes[id].visited=true;m.position=id;m.selected=id;m.deepest=Math.max(m.deepest,kwMineCoords(id).depth);kwMineReveal(m);kwMineViewport=id;
 });
}
function kwMineStart(){
 return kwMineCommit(m=>{
  const id=m.selected,n=m.nodes[id];
  if(kwMineBusy()||m.job||id!==m.position||!n?.visited||n.cleared||m.camps[id]||!spendEnergy(KW_MINE_RULES.digEnergy))return false;
  m.job=kwMineCreateJob(m,id,s.level,kwActivityState().tool,Date.now(),KW_ACTIVITY_FOES.Kristallmine);
  kwActivityTick();kwActivityState().excavations++;kwMineLog(m,hubLabel('Förderung begonnen.','Mining started.','Добыча началась.'));
 });
}
function kwMineClaim(){
 return kwMineCommit(m=>{
  const j=m.job;if(!j||Date.now()<j.end||j.wave!==3||kwMineBusy()||j.claimed)return false;
  if(j.reward.kind==='crystal')s.premium+=j.reward.qty;
  else if(addMaterial(j.reward.key,j.reward.qty)!==j.reward.qty)return false;
  if(j.reward.gem&&addMaterial(j.reward.gem,1)!==1)return false;
  m.nodes[j.node].cleared=true;
  const name=j.reward.kind==='crystal'?hubLabel('Kristalle','Crystals','Кристаллы'):materialName(j.reward.key);
  kwMineLog(m,name+' ×'+j.reward.qty+(j.reward.gem?' + '+materialName(j.reward.gem):''));m.job=null;
 });
}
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
 if(kwMineBusy()||m.job||id!==m.position||id==='0:0'||!m.nodes[id]?.cleared||m.camps[id]||s.gold<p.gold||!consumeMaterials(p.req))return false;
 s.gold-=p.gold;const c=m.camps[id]={miners:1,defence:1,processing:1,status:'safe',raidEnd:0,nextRaid:0,stock:{},productionLast:Date.now()};c.nextRaid=Date.now()+kwMineRaidInterval(c);kwMineProductionNormalize(c,c.productionLast,m,id);
 kwMineLog(m,hubLabel('Lager errichtet.','Camp established.','Лагерь построен.'));
})}
function kwMineUpgradeCamp(part){return kwMineCommit(m=>{
 if(!['miners','defence','processing'].includes(part)||kwMineBusy()||m.job)return false;
 const c=m.camps[m.selected];if(!c||c.status!=='safe'||c[part]>=KW_MINE_RULES.campMax)return false;
 const p=kwMineCampPrice(m,m.selected,part);if(s.gold<p.gold||!consumeMaterials(p.req))return false;
 s.gold-=p.gold;c[part]++;if(part==='defence')c.nextRaid=Math.max(c.nextRaid,Date.now()+kwMineRaidInterval(c));
})}
function kwMineCollect(id=null){return kwMineCommit(m=>{
 if(id!==null&&(!kwMineCoords(id)||!Object.hasOwn(m.camps,id)))return false;
 const count=kwMineCollectStock(m,id===null?Object.keys(m.camps):[id],addMaterial);
 if(!count)return false;
 kwMineLog(m,hubLabel('Rohstoffe eingesammelt: ','Raw materials collected: ','Собрано сырья: ')+count);
})}
function kwMineEnemy(m,node,type,extra){
 const p=kwMineCoords(node),l=s.level+Math.min(15,Math.floor(p.depth/8));
 return {activity:'Kristallmine',mineBoard:true,node,type,enemy:foeTypes[type][0],l,cost:0,g:0,x:0,difficulty:.82+Math.min(.3,p.depth*.005),variance:1,bg:5,...extra};
}
function kwMineDefend(){return kwMineCommit(m=>{
 const id=m.selected,c=m.camps[id];if(kwMineBusy()||m.job||!c||c.status==='safe')return false;
 const p=kwMineCoords(id),type=KW_ACTIVITY_FOES.Kristallmine[kwMineHash(m.seed,p.depth,p.lane,99)%KW_ACTIVITY_FOES.Kristallmine.length];
 kwActivityState().encounter={area:'Kristallmine',status:'ready',find:{empty:'mine'},enemy:kwMineEnemy(m,id,type,{mineCamp:true,difficulty:Math.max(.65,1.05-c.defence*.025)})};
})}
function kwMineSettle(now=Date.now()){
 // Never put encounters from another profile or feature into an active battle.
 if(!s?.mine||battle?.running||!kwFeatureAllowed('Kristallmine'))return false;
 const current=kwMineState();
 if(!Object.values(current.camps).some(c=>c.status==='safe'&&now>=c.nextRaid||c.status==='raid'&&now>=c.raidEnd||c.status!=='occupied'&&now-c.productionLast>=60000)&&!(current.job&&current.job.wave<3&&now>=current.job.waves[current.job.wave].at&&!kwActivityState().encounter))return false;
 const before=JSON.parse(JSON.stringify(s)),m=kwMineState(),a=kwActivityState();let changed=kwMineAccrue(m,now);
 const j=m.job;
 if(j&&!a.encounter){
  while(j.wave<3&&now>=j.waves[j.wave].at){
   const w=j.waves[j.wave];changed=true;
   if(w.flees){kwMineLog(m,kwCodexLocalName({key:'mob:'+w.type,type:w.type,name:foeTypes[w.type][0]})+' · '+hubLabel('ist im Seitengang verschwunden.','disappeared into a side tunnel.','скрылся в боковом тоннеле.'),w.at);j.wave++;continue}
   a.encounter={area:'Kristallmine',status:'ready',find:{empty:'mine'},enemy:kwMineEnemy(m,j.node,w.type,{mineWave:j.wave,mineStart:j.start})};break;
  }
 }
 if(changed&&!save()){s=before;return false}return changed;
}
function kwMineCompleteBattle(b){
 const before=JSON.parse(JSON.stringify(s)),m=kwMineState(),a=kwActivityState(),e=a.encounter,o=b.o;
 b.cashPaid=0;b.xpPaid=0;
 if(!e||!e.enemy.mineBoard||e.status!=='fighting'||e.enemy.node!==o.node||e.enemy.mineStart!==o.mineStart||e.enemy.mineWave!==o.mineWave||!!e.enemy.mineCamp!==!!o.mineCamp)return false;
 kwMineAccrue(m,Date.now());
 if(o.mineCamp){
  const c=m.camps[o.node];if(c){c.status=b.win?'safe':'occupied';if(b.win){c.nextRaid=Date.now()+kwMineRaidInterval(c);c.raidEnd=0}}
 }else if(m.job&&m.job.node===o.node&&m.job.start===o.mineStart&&m.job.wave===o.mineWave){
  if(b.win)m.job.wave++;else m.job=null;
 }
 delete a.encounter;
 const message=b.win?hubLabel('Zugang gesichert.','Access secured.','Доступ защищён.'):hubLabel('Rückzug. Ausbau bleibt erhalten; die laufende Förderung geht verloren.','Retreat. Camp upgrades remain; the current mining haul is lost.','Отступление. Улучшения лагеря сохранены; текущая добыча потеряна.');
 kwMineLog(m,message);b.activityReward=message;
 if(!save()){s=before;return false}return true;
}
function kwMinePan(depth,lane){kwMineShiftCamera(kwMineCamera.depth+depth,kwMineCamera.lane+lane)}
function kwMineCenter(){kwMinePanelOpen=false;kwMineViewport=kwMineState().position;kwMineCameraAnchor=null;render()}
function kwMineAutoBattle(){
 if(document.hidden||onboard52||!$('modal').hidden)return false;
 if(page==='Kampf'&&battle?.o?.mineBoard&&battle.mineAuto&&!battle.running&&battle.win){
  battle.mineAutoFinishedAt??=Date.now();if(Date.now()-battle.mineAutoFinishedAt>=1500){leave();return true}return false;
 }
 if(page!=='Kristallmine'||battle?.running||bagFull()||(typeof kwMineIsPanning==='function'&&kwMineIsPanning()))return false;
 const e=kwActivityState().encounter;if(e?.status!=='ready'||!e.enemy.mineBoard)return false;
 start('activity');if(battle?.running&&battle.o.mineBoard)battle.mineAuto=true;return !!battle?.running;
}
function kwMineClock(){
 const changed=kwMineSettle();if(kwMineAutoBattle())return;
 if(changed&&page==='Kristallmine'&&!battle?.running&&$('modal').hidden&&!(typeof kwMineIsPanning==='function'&&kwMineIsPanning())){render();return}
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
 if(invaded&&!j){const pos=kwMineCoords(invaded),type=KW_ACTIVITY_FOES.Kristallmine[kwMineHash(m.seed,pos.depth,pos.lane,99)%KW_ACTIVITY_FOES.Kristallmine.length];return {activity:'Kristallmine',mineBoard:true,mineCamp:true,node:invaded,type,l:q.level+Math.min(15,Math.floor(pos.depth/8)),cost:0,g:0,x:0,difficulty:Math.max(.65,1.05-m.camps[invaded].defence*.025),variance:1}}
 if(j){
  while(j.wave<3&&now>=j.waves[j.wave].at){const w=j.waves[j.wave];if(w.flees){j.wave++;continue}
   const pos=kwMineCoords(j.node);return {activity:'Kristallmine',mineBoard:true,mineStart:j.start,mineWave:j.wave,node:j.node,type:w.type,l:q.level+Math.min(15,Math.floor(pos.depth/8)),cost:0,g:0,x:0,difficulty:.82+Math.min(.3,pos.depth*.005),variance:1};
  }
  if(now>=j.end&&j.wave===3){if(j.reward.kind==='crystal')q.premium+=j.reward.qty;else kwSimMat(p,j.reward.key,j.reward.qty);if(j.reward.gem)kwSimMat(p,j.reward.gem,1);m.nodes[j.node].cleared=true;m.job=null;kwSimCount(p,'mineHauls')}
  return {};
 }
 const n=m.nodes[m.position];
 const price=kwMinePrice(a.tool||0);if((a.tool||0)<10&&q.gold>=price.gold*3&&kwSimConsume(p,price.req)){q.gold-=price.gold;a.tool=(a.tool||0)+1;kwSimCount(p,'cashSpent',price.gold);kwSimCount(p,'mineCash',price.gold)}
 if(n.cleared&&m.position!=='0:0'&&!m.camps[m.position]){const campPrice=kwMineCampPrice(m,m.position);if(q.gold>=campPrice.gold*3&&kwSimConsume(p,campPrice.req)){q.gold-=campPrice.gold;const c=m.camps[m.position]={miners:1,defence:1,processing:1,status:'safe',stock:{},productionLast:now,raidEnd:0,nextRaid:0};c.nextRaid=now+kwMineRaidInterval(c);kwMineProductionNormalize(c,now,m,m.position);kwSimCount(p,'cashSpent',campPrice.gold)}}
 const campId=Object.keys(m.camps).filter(id=>m.camps[id].status==='safe'&&kwMineCampLevel(m.camps[id])<30).sort((x,y)=>kwMineCampLevel(m.camps[y])-kwMineCampLevel(m.camps[x]))[0],camp=m.camps[campId];if(camp){const part=['miners','processing','defence'].sort((x,y)=>camp[x]-camp[y]).find(k=>camp[k]<10);if(part){const upgrade=kwMineCampPrice(m,campId,part);if(q.gold>=upgrade.gold*3&&kwSimConsume(p,upgrade.req)){q.gold-=upgrade.gold;camp[part]++;if(part==='defence')camp.nextRaid=Math.max(camp.nextRaid,now+kwMineRaidInterval(camp));kwSimCount(p,'cashSpent',upgrade.gold)}}}
 if(n.cleared){const next=kwMineNeighbours(m).filter(id=>kwMineCoords(id).depth>kwMineCoords(m.position).depth&&kwMineCanMove(m,id));if(!next.length)return null;const id=next[kwMineHash(m.seed,m.deepest,0,66)%next.length];if(!kwSimSpend(p,KW_MINE_RULES.moveEnergy,now))return null;m.nodes[id].visited=true;m.position=id;m.deepest=Math.max(m.deepest,kwMineCoords(id).depth);kwMineReveal(m);return {}}
 if(!kwSimSpend(p,KW_MINE_RULES.digEnergy,now))return null;
 m.job=kwMineCreateJob(m,m.position,q.level,a.tool||0,now,KW_ACTIVITY_FOES.Kristallmine);
 kwSimCount(p,'excavations');return {};
}
function kwSimMineComplete(p,o,result,now){
 const m=kwMineEnsure(p.state,now);kwMineAccrue(m,now);
 if(o.mineCamp){const c=m.camps[o.node];if(c){c.status=result.won?'safe':'occupied';c.productionLast=now;if(result.won){c.nextRaid=now+kwMineRaidInterval(c);c.raidEnd=0}}return}
 const j=m.job;if(j&&j.start===o.mineStart&&j.wave===o.mineWave){if(result.won)j.wave++;else m.job=null}
}
