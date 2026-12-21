import assert from 'node:assert/strict';
import {spawn} from 'node:child_process';
import {existsSync,mkdirSync} from 'node:fs';
import {join} from 'node:path';
import {chromium} from 'playwright-core';
const port=process.env.KW_TEST_PORT||'8080',base='http://127.0.0.1:'+port;
const server=spawn(process.execPath,['scripts/dev.mjs','--port',port],{stdio:'inherit'});
let browser;
const trace=message=>{if(process.env.KW_TEST_TRACE)console.log('Mine: '+message)};
try{
 for(let i=0;i<100;i++){try{if((await fetch(base+'/')).ok)break}catch{}await new Promise(r=>setTimeout(r,100))}
 const executablePath=process.env.CHROME_PATH||['C:/Program Files/Google/Chrome/Application/chrome.exe','/usr/bin/google-chrome','/usr/bin/chromium','/usr/bin/chromium-browser'].find(existsSync);
 assert(executablePath,'Chromium is required; set CHROME_PATH');
 browser=await chromium.launch({executablePath,headless:true,args:['--no-sandbox','--disable-dev-shm-usage']});
 const context=await browser.newContext({viewport:{width:390,height:844},isMobile:true,hasTouch:true}),page=await context.newPage(),errors=[];
 trace('browser launched');
 page.on('pageerror',e=>errors.push(e.message));
 const ready=()=>page.waitForFunction(()=>window.kwBoot?.finished===true,{},{timeout:90000});
 await page.goto(base+'/');trace('page loaded');await ready();trace('booted');
 await page.evaluate(()=>{const p=profileCreate('Mine Test',0);profileSelect(p.id)});await page.waitForFunction(()=>window.kwBoot?.finished===true&&typeof activeProfile!=='undefined'&&activeProfile.name==='Mine Test',{},{timeout:45000});
 trace('profile selected');
 await page.evaluate(()=>{s.tutorial55=99;s.level=49;onboard52=false;closeItem();save();go('Kristallmine')});
 assert.equal(await page.locator('#modal').innerText().then(x=>x.includes('50')),true);
 await page.evaluate(()=>{closeItem();s.level=50;s.stats=[100000,100000,100000,100000,100000];s.energy=100;s.gold=1000000;addMaterial('scrap',500);addMaterial('bolts',500);save();go('Kristallmine')});
 await page.waitForSelector('#kwMineBoard');
 assert.equal(await page.locator('.kwMineNodeOverlay').count(),0,'Initial view is the map without a permanently open detail section');
 assert.equal(await page.locator('#kwMineZoomLabel,.kwMineStats,.kwMineCollectBubble').count(),0,'No percentage labels or large bubbles on the map');
 const forgeBefore=await page.evaluate(()=>JSON.stringify({mine:s.mine,bag:s.bag,gold:s.gold,premium:s.premium}));
 await page.getByRole('button',{name:'Schmiede',exact:true}).click();
 assert(await page.getByRole('dialog',{name:'Schmiede',exact:true}).isVisible());
 assert.equal(await page.locator('.kwForgeTabs [role=tab]').count(),5);assert(await page.getByRole('tab',{name:'Schmelzen',exact:true}).isVisible());
 await page.locator('.kwMineForgeSheet').getByRole('button',{name:'Schließen',exact:true}).click();
 assert.equal(await page.evaluate(()=>JSON.stringify({mine:s.mine,bag:s.bag,gold:s.gold,premium:s.premium})),forgeBefore,'Opening and closing the forge shell spends nothing');
 assert(await page.evaluate(()=>JSON.parse(kwSavedRaw).mine.seed===s.mine.seed),'First map seed is saved before any movement');
 await page.evaluate(()=>{kwMineState().seed=1234;render()});
 trace('map ready');
 assert.equal(await page.locator('[data-mine-node]').count(),2);
 assert.equal(await page.getByRole('heading',{name:/^Kristallmine$/i}).count(),1);assert.equal(await page.locator('.kwMineMapNav,.kwMineSupply,.kwMineLog,.kwMineFooter,.kwMineEquipment').count(),0);
 assert.equal(await page.locator('[data-mine-node="0:0"] img').first().getAttribute('src').then(x=>x.includes('kw_mine_camp.webp')),true);
 await page.locator('[data-mine-node="1:0"]').click();
 assert(await page.getByRole('dialog',{name:'Knotendetails',exact:true}).isVisible(),'Node actions open on the map');
 await page.getByRole('button',{name:'Hierhin gehen · 2 Ausdauer',exact:true}).click();
 assert.equal(await page.evaluate(()=>s.mine.position),'1:0');
 const preview=await page.locator('.kwMineDetails').innerText();assert(preview.includes('Edelsteinchance'));assert(!/Rubin|Smaragd|Saphir|Amethyst|Topas/.test(preview),'Gem family is not predetermined by the map');
 await page.getByRole('button',{name:'Abbauen · 10 Ausdauer',exact:true}).click();
 const job=await page.evaluate(()=>JSON.parse(JSON.stringify(s.mine.job)));assert.equal(job.end-job.start,180000);
 assert(!(await page.locator('.kwMineDetails').innerText()).includes('gem:'),'Random gem outcome stays sealed until collection');
 trace('job started');
 await page.reload();await ready();await page.evaluate(()=>{closeItem();go('Kristallmine');kwMineFocus(s.mine.job.node)});assert.deepEqual(await page.evaluate(()=>s.mine.job),job);
 // Fast-forward the paid job, then use actual combat for every non-fleeing wave.
 await page.evaluate(()=>{const j=s.mine.job,delta=Date.now()-j.end-1;j.start+=delta;j.end=Date.now()+60000;for(const w of j.waves)w.at+=delta;save();kwMineEquipmentOpen();kwMineClock()});assert(await page.evaluate(()=>!battle&&!!kwActivityState().encounter),'Foreground encounter remains ready while the equipment dialog is open');
 await page.evaluate(()=>{kwMineClock()});assert(await page.evaluate(()=>!battle),'Equipment dialog pauses automatic combat');await page.evaluate(()=>closeItem());
 let fights=0;
 trace('job reloaded');
 for(let i=0;i<4;i++){
  const encounter=await page.evaluate(()=>{kwMineSettle();render();return !!kwActivityState().encounter});
  if(!encounter)break;
  const before=await page.evaluate(()=>({gold:s.gold,xp:s.xp,premium:s.premium}));
  await page.waitForFunction(()=>battle?.running===true,{},{timeout:10000});assert(await page.evaluate(()=>battle.mineAuto),'Mine fights start automatically');await page.evaluate(()=>skipBattle());await page.waitForFunction(()=>battle&&!battle.running,{},{timeout:30000});
  assert(await page.evaluate(()=>battle.win),'The test build must win the actual mine fight');
  assert.deepEqual(await page.evaluate(()=>({gold:s.gold,xp:s.xp,premium:s.premium})),before,'Mine defence cannot farm ordinary battle loot');
  fights++;if(fights===1)await page.waitForFunction(()=>page==='Kristallmine'&&!battle,{},{timeout:10000});else await page.evaluate(()=>leave());
 }
 assert.equal(await page.evaluate(()=>s.mine.job.wave),3);await page.evaluate(()=>{s.mine.job.end=Date.now()-1;kwMineClock()});
 trace('waves complete');
 assert.equal(await page.evaluate(()=>s.mine.job),null,'Finished paid haul is stored automatically');
 assert.equal(await page.evaluate(()=>s.mine.nodes['1:0'].cleared),true);
 await page.getByRole('button',{name:'Lager errichten',exact:true}).click();assert.equal(await page.evaluate(()=>s.mine.camps['1:0'].miners),1);
 assert((await page.locator('[data-mine-node="1:0"]>img').first().getAttribute('src')).includes('kw_mine_camp.webp'),'Building changes the node to an outpost');
 await page.evaluate(()=>kwMineUpgradeCamp('miners'));assert.equal(await page.evaluate(()=>s.mine.camps['1:0'].miners),2);
 // Produce an hour at the real upgraded rate and collect through the actual bag adapter.
 const amount=await page.evaluate(()=>{const c=s.mine.camps['1:0'];c.productionLast=Date.now()-3600000;c.nextRaid=Date.now()+36000000;c.stock={};const node=document.querySelector('[data-mine-node=\"1:0\"]');kwMineClock();return {sameNode:node===document.querySelector('[data-mine-node=\"1:0\"]'),stone:Math.floor(c.stock.stone),iron:Math.floor(c.stock.iron_ore),beforeStone:materialCount('stone'),beforeIron:materialCount('iron_ore')}});
 if(process.env.KW_MINE_SCREENSHOT_DIR){mkdirSync(process.env.KW_MINE_SCREENSHOT_DIR,{recursive:true});await page.locator('.kwMineProduction').screenshot({path:join(process.env.KW_MINE_SCREENSHOT_DIR,'mine-raw-production.png')})}
 assert(amount.sameNode,'Passive stock updates retain map DOM and animations');assert(amount.stone>8&&amount.iron>4);await page.locator('#kwMineBoard').scrollIntoViewIfNeeded();await page.locator('[data-mine-collect="1:0"]').click();assert.equal(await page.locator('[data-mine-collect="1:0"]').isVisible(),false,'Collection bubble disappears after collecting');
 assert.equal(await page.evaluate(()=>materialCount('stone')),amount.beforeStone+amount.stone);assert.equal(await page.evaluate(()=>materialCount('iron_ore')),amount.beforeIron+amount.iron);assert.equal(await page.evaluate(()=>kwMineCollect()),false,'No duplicate raw-material payout');
 const afterCollect=await page.evaluate(()=>JSON.parse(JSON.stringify(s)));
 const partial=await page.evaluate(()=>{
  s.bag=Array.from({length:BAG_CAP},()=>make(0,50,0));hqState().warehouse=Array.from({length:warehouseCap()},()=>make(0,50,0));
  const c=s.mine.camps['1:0'];c.stock={stone:10.75,iron_ore:6.5};c.productionLast=Date.now();const before=JSON.stringify(c.stock),blocked=!kwMineCollect()&&JSON.stringify(s.mine.camps['1:0'].stock)===before;
  s.bag.pop();const ok=kwMineCollect('1:0');return {blocked,ok,stone:s.mine.camps['1:0'].stock.stone,iron:s.mine.camps['1:0'].stock.iron_ore};
 });assert(partial.blocked&&partial.ok);assert(partial.stone>=.75&&partial.stone<1);assert(partial.iron>=6.5&&partial.iron<7);
 await page.evaluate(backup=>{s=backup;save();render()},afterCollect);
 const itemActions=await page.evaluate(()=>{
  const backup=JSON.parse(JSON.stringify(s)),raw=s.bag.find(i=>['stone','iron_ore'].includes(i.material));if(!raw)return {sold:false,stored:false};
  const gold=s.gold,key=raw.material,unit=inventoryUnitPrice(raw);inventoryQuantity(raw.id,'sell');inventorySetQuantity(1);const sold=inventoryConfirmQuantity()&&s.gold===gold+unit;
  const next=s.bag.find(i=>i.material===key),before=materialCount(key),stored=!!next&&inventoryTransfer(next.id,1)&&hqState().warehouse.some(i=>i.material===key)&&materialCount(key)===before;
  s=backup;closeItem();save();render();return {sold,stored};
 });assert.deepEqual(itemActions,{sold:true,stored:true},'Raw materials use regular sell/store/crafting inventory paths');
 const checked=await page.evaluate(()=>({mine:JSON.parse(JSON.stringify(s.mine)),tool:kwActivityState().tool,excavations:kwActivityState().excavations}));
 trace('camp built');
 await context.setOffline(true);await page.reload();await ready();await page.evaluate(()=>{closeItem();go('Kristallmine')});assert.deepEqual(await page.evaluate(()=>({mine:JSON.parse(JSON.stringify(s.mine)),tool:kwActivityState().tool,excavations:kwActivityState().excavations})),checked);
 await context.setOffline(false);
 trace('offline reload complete');
 // Camp attacks/occupation retain upgrades; recapture runs through the real combat path.
 await page.evaluate(()=>{go('Held');s.stats=[0,0,0,0,0];const c=s.mine.camps['1:0'];c.nextRaid=Date.now()-1900000;c.productionLast=c.nextRaid-1000;c.status='safe';kwMineSettle();save()});
 assert(await page.evaluate(()=>page==='Held'&&!battle&&s.mine.reports.some(r=>r.kind==='camp'&&!r.won)),'A weak build loses its outpost in the background without opening combat');
 await page.reload();await ready();await page.evaluate(()=>{closeItem();s.stats=[100000,100000,100000,100000,100000];go('Kristallmine');kwMineFocus('1:0')});
 assert.equal(await page.evaluate(()=>s.mine.camps['1:0'].status),'occupied');
 const beforeDefenceBag=await page.evaluate(()=>JSON.parse(JSON.stringify(s.bag)));await page.evaluate(()=>{s.bag=Array.from({length:BAG_CAP},()=>make(0,50,0));render()});
 await page.locator('[data-mine-attack="1:0"]').click();await page.waitForFunction(()=>battle?.running===true,{},{timeout:10000});await page.evaluate(()=>skipBattle());await page.waitForFunction(()=>battle&&!battle.running,{},{timeout:30000});assert(await page.evaluate(()=>battle.win));await page.evaluate(()=>leave());assert.equal(await page.evaluate(()=>s.mine.camps['1:0'].status),'safe');assert.equal(await page.evaluate(()=>s.mine.camps['1:0'].miners),2);
 await page.evaluate(bag=>{s.bag=bag;save()},beforeDefenceBag);
 // Paid extraction, including real PvE resolution and delivery, continues on another page.
 await page.evaluate(()=>{go('Held');const m=kwMineState();m.nodes['2:0']={visited:true,cleared:false,dense:true};kwMineCache(m).terrain.delete('2:0');m.job=kwMineCreateJob(m,'2:0',s.level,kwActivityState().tool,Date.now()-200000,KW_ACTIVITY_FOES.Kristallmine);for(const w of m.job.waves)w.flees=false;m.job.reward={kind:'material',key:'iron_ore',qty:5,gem:'gem:ruby:1'};save()});
 const backgroundBefore=await page.evaluate(()=>({iron:materialCount('iron_ore'),gem:materialCount('gem:ruby:1'),gold:s.gold,xp:s.xp}));
 await page.evaluate(()=>kwMineSettle());
 assert(await page.evaluate(()=>page==='Held'&&!battle&&!s.mine.job&&s.mine.nodes['2:0'].cleared),'Background mining finishes with real combat and no navigation');
 assert.deepEqual(await page.evaluate(()=>({iron:materialCount('iron_ore'),gem:materialCount('gem:ruby:1'),gold:s.gold,xp:s.xp})),{...backgroundBefore,iron:backgroundBefore.iron+5,gem:backgroundBefore.gem+1});
 const completedReports=await page.evaluate(()=>s.mine.reports.length);await page.reload();await ready();assert.equal(await page.evaluate(()=>s.mine.reports.length),completedReports,'Reload retains outcomes without duplicate reports');
 await page.evaluate(()=>{closeItem();go('Held');const c=s.mine.camps['1:0'];c.status='safe';c.nextRaid=Date.now()-1900000;c.productionLast=c.nextRaid-1000;kwMineSettle()});
 assert(await page.evaluate(()=>page==='Held'&&s.mine.camps['1:0'].status==='safe'&&s.mine.reports.some(r=>r.kind==='camp'&&r.won&&r.gold>0)),'Strong build defends in the background and receives the stated small cash reward');
 await page.evaluate(()=>{go('Kristallmine');kwMineEquipmentOpen()});await page.getByRole('button',{name:/^Minenberichte ·/}).click();assert(await page.getByRole('dialog',{name:'Minenberichte',exact:true}).isVisible());assert((await page.locator('.kwMineReports').innerText()).includes('Posten verloren'));assert((await page.locator('.kwMineReports').innerText()).includes('Posten verteidigt'));assert.equal(await page.evaluate(()=>s.mine.reports.filter(r=>!r.read).length),0);await page.evaluate(()=>kwMineClosePanel());
 // Panning changes the view only. Selection and traversal remain separate.
 trace('recapture complete');
 const position=await page.evaluate(()=>s.mine.position);await page.getByRole('button',{name:'Standort',exact:true}).click();
 const board=await page.locator('#kwMineBoard').boundingBox(),section=await page.evaluate(()=>kwMineCamera.depth);
 trace('drag start');
 await page.mouse.move(board.x+20,board.y+200);await page.mouse.down();await page.mouse.move(board.x+20,board.y+100,{steps:10});assert(await page.locator('#kwMineMapLayer').evaluate(el=>!!el.style.transform),'Map moves before releasing the pointer');await page.mouse.up();assert.notEqual(await page.evaluate(()=>kwMineCamera.depth),section,'Dragging pans the camera while the HUD continues showing the player depth');assert.equal(await page.evaluate(()=>s.mine.position),position);await page.evaluate(()=>kwMineCenter());await page.locator('#kwMineBoard').hover();const zoom=await page.evaluate(()=>kwMineZoom);await page.mouse.wheel(0,-100);assert(await page.evaluate(before=>kwMineZoom>before,zoom),'Wheel zooms the map');assert.equal(await page.evaluate(()=>s.mine.position),position);
 const touch=await context.newCDPSession(page),touchBoard=await page.locator('#kwMineBoard').boundingBox(),cx=touchBoard.x+touchBoard.width/2,cy=touchBoard.y+touchBoard.height*.55,pinchBefore=await page.evaluate(()=>kwMineZoom);
 await touch.send('Input.dispatchTouchEvent',{type:'touchStart',touchPoints:[{x:cx-35,y:cy,id:1},{x:cx+35,y:cy,id:2}]});
 await touch.send('Input.dispatchTouchEvent',{type:'touchMove',touchPoints:[{x:cx-65,y:cy,id:1},{x:cx+65,y:cy,id:2}]});
 await touch.send('Input.dispatchTouchEvent',{type:'touchEnd',touchPoints:[]});
 assert(await page.evaluate(before=>kwMineZoom>before&&!kwMineIsPanning(),pinchBefore),'Two-finger pinch zooms and releases the camera');assert.equal(await page.evaluate(()=>s.mine.position),position);await touch.detach();
 for(const width of [320,390,736,1280]){
  trace('layout '+width);
  await page.setViewportSize({width,height:900});await page.evaluate(()=>render());
  const layout=await page.evaluate(()=>{const el=document.querySelector('.kwMinePage'),board=document.getElementById('kwMineBoard');return {overflow:el.scrollWidth>el.clientWidth+1||el.scrollHeight>el.clientHeight+1,board:board.getBoundingClientRect().width,filled:Math.abs(board.getBoundingClientRect().bottom-el.getBoundingClientRect().bottom)<3,images:[...el.querySelectorAll('img')].every(i=>i.complete&&i.naturalWidth>0)}});
  assert.equal(layout.overflow,false,`No horizontal overflow at ${width}px`);assert(layout.board>180);assert(layout.filled,'Map fills the available page to the bottom');assert(layout.images);
 }
 await page.setViewportSize({width:320,height:640});await page.evaluate(()=>{kwMineFocus('1:0')});
 assert(await page.locator('.kwMineNodeOverlay').evaluate(el=>{const panel=el.getBoundingClientRect(),map=document.querySelector('.kwMineMapStage').getBoundingClientRect(),root=document.querySelector('.kwMinePage');return panel.left>=map.left&&panel.right<=map.right+1&&panel.bottom<=map.bottom+1&&panel.top>=map.top&&root.scrollHeight<=root.clientHeight+1}),'Node card stays inside the full-height map on a short mobile screen');
 await page.evaluate(()=>kwMineClosePanel());assert.equal(await page.locator('.kwMineNodeOverlay').count(),0);
 if(process.env.KW_MINE_SCREENSHOT_DIR){mkdirSync(process.env.KW_MINE_SCREENSHOT_DIR,{recursive:true});for(const width of [390,736]){await page.setViewportSize({width,height:1100});await page.evaluate(()=>{kwMineCenter();document.querySelector('.kwMinePage').scrollTop=0});await page.screenshot({path:join(process.env.KW_MINE_SCREENSHOT_DIR,`mine-game-${width}.png`)})}}
 for(const zoom of [.35,.6,1,1.8]){
  await page.evaluate(z=>{const r=$('kwMineBoard').getBoundingClientRect();kwMineApplyZoom(z,r.x+r.width/2,r.y+r.height/2)},zoom);
  await page.evaluate(()=>new Promise(requestAnimationFrame));
  assert(await page.locator('.kwMineNode').evaluateAll(nodes=>nodes.length>0&&nodes.every(n=>{const r=n.getBoundingClientRect();return Math.abs(r.width-r.height)<.5})),`Tiles stay square under touch CSS at zoom ${zoom}`);
 }
 await page.evaluate(()=>{kwMineZoom=1;kwMineCenter()});
 const featureBackup=await page.evaluate(()=>JSON.parse(JSON.stringify(s)));
 await page.setViewportSize({width:390,height:900});
 const terrainFixture=await page.evaluate(()=>{
  s.mine=null;const m=kwMineState();m.seed=1234;m.layoutVersion=undefined;m.densityVersion=undefined;let chosen;
  for(let row=2;row<30&&!chosen;row++)for(let col=-row+1;col<row;col++){
   const ids=[];for(let d=row*4;d<row*4+4;d++)for(let lane=col*4-2;lane<col*4+2;lane++)if(kwMineCoords(d+':'+lane))ids.push(d+':'+lane);
   const nodes=ids.map(id=>kwMineTerrain(m,id));if(nodes.every(n=>n.influence)&&nodes.filter(n=>n.kind==='empty').length>=2&&nodes.some(n=>n.kind==='outpost')&&nodes.filter(n=>!['empty','outpost','gem','crystal'].includes(n.kind)).length>=3){chosen={ids,nodes};break}
  }
  if(!chosen)throw Error('Missing influence fixture');
  for(const n of chosen.nodes)m.nodes[n.id]={visited:true,cleared:n.kind!=='outpost',opened:true,legacyMaze:true,dense:true};m.layoutVersion=1;m.densityVersion=1;
  const position=chosen.nodes.find(n=>n.kind==='empty').id;m.position=position;m.selected=position;m.deepest=Math.max(...chosen.nodes.map(n=>n.depth));kwMineReveal(m);kwMineZoom=.85;kwMineViewport=position;kwMineCameraAnchor=null;save();render();
  const destination=chosen.ids.find(id=>kwMineRoute(m,id).length>=3&&kwMineTerrain(m,id).kind==='empty');
  return {position,destination,outpost:chosen.nodes.find(n=>n.kind==='outpost').id,region:chosen.nodes[0].influence.id};
 });
 assert(terrainFixture.destination);assert(await page.locator('.kwMineInfluenceRegion').count()>0);assert(await page.locator('.kwMineNode.isEmpty').count()>=2);assert(await page.locator('.kwMineNode.isHostile').count()>0);
 const flowX=await page.locator('#kwMineVioletFlow').evaluate(el=>el.patternTransform.animVal.getItem(0).matrix.e);
 await page.waitForFunction(before=>document.getElementById('kwMineVioletFlow').patternTransform.animVal.getItem(0).matrix.e!==before,flowX);
 assert(await page.evaluate(region=>[...document.querySelectorAll('[data-mine-node]')].filter(el=>kwMineInfluence(s.mine,el.dataset.mineNode)?.id===region).length>=4,terrainFixture.region),'One moving purple region spans multiple actual nodes');
 if(process.env.KW_MINE_SCREENSHOT_DIR){await page.evaluate(()=>kwMineClosePanel());await page.screenshot({path:join(process.env.KW_MINE_SCREENSHOT_DIR,'mine-influence-390.png')});await page.setViewportSize({width:900,height:900});await page.screenshot({path:join(process.env.KW_MINE_SCREENSHOT_DIR,'mine-influence-900.png')});await page.setViewportSize({width:390,height:900})}
 await page.emulateMedia({reducedMotion:'reduce'});await page.evaluate(()=>render());assert.equal(await page.locator('#kwMineVioletFlow animateTransform').count(),0,'Reduced motion disables flowing texture');await page.emulateMedia({reducedMotion:'no-preference'});await page.evaluate(()=>render());
 const routeCost=await page.evaluate(id=>({energy:s.energy,count:kwMineRoute(s.mine,id).length}),terrainFixture.destination);await page.evaluate(id=>kwMineFocus(id),terrainFixture.destination);await page.getByRole('button',{name:/^Route laufen/}).click();assert.equal(await page.evaluate(()=>s.mine.position),terrainFixture.destination);assert.equal(await page.evaluate(()=>s.energy),routeCost.energy-routeCost.count*2);
 const emptyView=await page.locator('.kwMineDetails').innerText();assert(emptyView.includes('Leerer Verbindungsstollen'));assert(!emptyView.includes('Abbauen ·'));assert(!emptyView.includes('Lager errichten'));
 await page.evaluate(id=>{s.energy=100;kwMineTravel(id);kwMineFocus(id)},terrainFixture.outpost);assert(await page.evaluate(()=>kwMineNeighbours(s.mine).filter(id=>kwMineCoords(id).depth>kwMineCoords(s.mine.position).depth).every(id=>!kwMineCanMove(s.mine,id))));
 await page.getByRole('button',{name:'Außenposten angreifen · 8 Ausdauer',exact:true}).click();await page.waitForFunction(()=>battle?.running===true);assert(await page.evaluate(()=>battle.o.mineOutpost));await page.evaluate(()=>skipBattle());await page.waitForFunction(()=>battle&&!battle.running);assert(await page.evaluate(()=>battle.win&&s.mine.nodes[battle.o.node].cleared));await page.evaluate(()=>leave());
 await page.evaluate(()=>{s.level=50;kwActivityState().tool=0;s.gold=1000000000;s.bag=[];hqState().warehouse=[];for(const key of ['scrap','precision','stone','iron_ore'])addMaterial(key,100);kwMineClosePanel();kwMineEquipmentOpen()});
 assert((await page.locator('.kwMineEquipmentSheet').innerText()).includes('0/20'));await page.getByRole('button',{name:'Ausbau starten',exact:true}).click();assert.equal(await page.evaluate(()=>kwActivityState().tool),0);assert.equal(await page.evaluate(()=>s.mine.toolUpgrade.target),1);assert(await page.locator('#kwMineToolClock').isVisible());
 await page.reload();await ready();assert.equal(await page.evaluate(()=>s.mine.toolUpgrade.target),1);await page.evaluate(()=>{closeItem();go('Kristallmine');s.mine.toolUpgrade.start=Date.now()-60001;s.mine.toolUpgrade.end=Date.now()-1;kwMineClock();kwMineEquipmentOpen()});assert.equal(await page.evaluate(()=>kwActivityState().tool),1);assert(await page.getByRole('button',{name:'Ausbau starten',exact:true}).isDisabled(),'Money alone cannot skip the next tool level gate');await page.evaluate(()=>closeItem());
 const performanceResult=await page.evaluate(async target=>{
  const m=kwMineState();m.selected=target;kwMineGraphChanged(m);const small=kwMineMapContent(m),t0=performance.now();for(let i=0;i<30;i++)kwMineMapContent(m);const smallMs=performance.now()-t0;
  for(let d=1000;d<51000;d++)m.nodes[d+':0']={visited:true,cleared:true,opened:true};m.deepest=50999;kwMineGraphChanged(m,true);
  const large=kwMineMapContent(m),cache=kwMineCache(m),misses=cache.stats.terrainMisses,searches=cache.stats.routeSearches,t1=performance.now();for(let i=0;i<30;i++)kwMineMapContent(m);const largeMs=performance.now()-t1;
  const layer=$('kwMineMapLayer'),oldNodes=[...layer.querySelectorAll('[data-mine-node]')],oldImages=[...layer.querySelectorAll('img')],oldFlow=$('kwMineVioletFlow')?.querySelector('animateTransform');
  const originalMoveCheck=kwMineCanMove;let movementChecks=0;kwMineCanMove=(...args)=>{movementChecks++;return originalMoveCheck(...args)};
  try{kwMinePaintMap()}finally{kwMineCanMove=originalMoveCheck}
  const retainedNodes=oldNodes.every(el=>layer.querySelector('[data-mine-node="'+el.dataset.mineNode+'"]')===el),retainedImages=oldImages.every(el=>el.isConnected&&layer.contains(el)),retainedFlow=!oldFlow||oldFlow===$('kwMineVioletFlow')?.querySelector('animateTransform');
  const originalSave=save;let writes=0;save=()=>{writes++;return originalSave()};try{kwMineSelect(target)}finally{save=originalSave}
  const originalContent=kwMineMapContent;let draws=0;kwMineMapContent=(...args)=>{draws++;return originalContent(...args)};
  try{const r=$('kwMineBoard').getBoundingClientRect();for(let i=0;i<20;i++)kwMineApplyZoom(.8-i*.01,r.x+r.width/2,r.y+r.height/2);await new Promise(requestAnimationFrame)}finally{kwMineMapContent=originalContent}
  for(let depth=1975;depth<=2025;depth++)for(let lane=-25;lane<=25;lane++)m.nodes[depth+':'+lane]={visited:true,cleared:true,opened:true};kwMineCamera={depth:2000,lane:0};const r=$('kwMineBoard').getBoundingClientRect();kwMineApplyZoom(.01,r.x+r.width/2,r.y+r.height/2);await new Promise(requestAnimationFrame);
  return {identical:small===large,smallMs,largeMs,retainedNodes,retainedImages,retainedFlow,movementChecks,extraMisses:cache.stats.terrainMisses-misses,extraSearches:cache.stats.routeSearches-searches,writes,draws,zoom:kwMineZoom,far:$('kwMineBoard').classList.contains('isFarZoom'),nodes:document.querySelectorAll('[data-mine-node]').length,cacheSize:cache.terrain.size};
 },terrainFixture.destination);
 assert(performanceResult.retainedNodes&&performanceResult.retainedImages&&performanceResult.retainedFlow,'Map repaints retain visible buttons, image elements and SVG animations');assert(performanceResult.movementChecks<=8,'Only immediate neighbours need movement validation');assert(performanceResult.identical,'50k distant nodes do not change the rendered map section');assert.equal(performanceResult.writes,0,'Selecting a node never serializes the whole world');assert(performanceResult.draws<=3,'Wheel and pinch redraws are coalesced per animation frame');assert.equal(performanceResult.zoom,.35);assert(performanceResult.far);assert(performanceResult.nodes<=29*29);assert(performanceResult.cacheSize<=2048);assert(performanceResult.extraSearches<=1,'Repeated frames reuse the selected route');
 console.log('Mine performance: '+JSON.stringify(performanceResult));
 await page.evaluate(backup=>{s=backup;battle=null;page='Kristallmine';kwMineViewport=null;kwMineCameraAnchor=null;kwMineZoom=1;save();render()},featureBackup);
 const sources=await page.evaluate(()=>{const before=gemStashCount('gem:ruby:1');grantBattleGem({win:true,o:{},playerLevel:50});return {unchanged:gemStashCount('gem:ruby:1')===before,market:kwMarketOffers(kwActivityDay()).filter(o=>!o.retired).some(o=>gemData(o.key))}});assert(sources.unchanged);assert.equal(sources.market,false);
 const saved=await page.evaluate(()=>JSON.parse(JSON.stringify(s)));
 await page.evaluate(()=>{s.level=30;s.bag=[];kwActivityState().encounter={area:'Kristallmine',status:'ready',find:{crystals:2},enemy:{activity:'Kristallmine',type:14,enemy:foeTypes[14][0],l:30,cost:5,g:0,x:0,difficulty:.5,variance:1,bg:5}};save();go('Kristallmine')});
 assert(await page.getByRole('button',{name:'Kämpfen · keine weitere Ausdauer',exact:true}).isVisible(),'Old encounter remains reachable below the new gate');assert.equal(await page.evaluate(()=>kwMineStart()),false);
 await page.evaluate(()=>start('activity'));await page.evaluate(()=>skipBattle());await page.waitForFunction(()=>battle&&!battle.running,{},{timeout:30000});assert.equal(await page.evaluate(()=>battle.activityLoot.crystals),2);await page.evaluate(()=>leave());assert.equal(await page.locator('#kwMineBoard').count(),0,'Resolving a legacy find cannot unlock new mining early');
 await page.evaluate(backup=>{s=backup;battle=null;page='Kristallmine';save();render()},saved);
 assert.deepEqual(errors,[]);
 console.log(`OK: level gates, WebP map artwork, movement, 3-minute job/reload, ${fights} real wave fights, no battle loot, collection, camp upgrade, offline reload, automatic background extraction and real combat, defeat/victory reports, one-click full-bag defence and occupation/recapture, live drag/wheel, collection bubbles, separate equipment, automatic fights, 320–1280px layouts, exclusive gem sources, empty passages, multi-node routing, hostile gates, flowing regional influence, timed tool progression and grandfathered legacy finds`);
}finally{await browser?.close();server.kill()}
