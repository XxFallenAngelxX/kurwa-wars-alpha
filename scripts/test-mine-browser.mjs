import assert from 'node:assert/strict';
import {spawn} from 'node:child_process';
import {existsSync,mkdirSync} from 'node:fs';
import {join} from 'node:path';
import {chromium} from 'playwright-core';
const server=spawn(process.execPath,['scripts/dev.mjs'],{stdio:'inherit'});
let browser;
const trace=message=>{if(process.env.KW_TEST_TRACE)console.log('Mine: '+message)};
try{
 for(let i=0;i<100;i++){try{if((await fetch('http://127.0.0.1:8080/')).ok)break}catch{}await new Promise(r=>setTimeout(r,100))}
 const executablePath=process.env.CHROME_PATH||['C:/Program Files/Google/Chrome/Application/chrome.exe','/usr/bin/google-chrome','/usr/bin/chromium','/usr/bin/chromium-browser'].find(existsSync);
 assert(executablePath,'Chromium is required; set CHROME_PATH');
 browser=await chromium.launch({executablePath,headless:true,args:['--no-sandbox','--disable-dev-shm-usage']});
 const context=await browser.newContext({viewport:{width:390,height:844},isMobile:true,hasTouch:true}),page=await context.newPage(),errors=[];
 trace('browser launched');
 page.on('pageerror',e=>errors.push(e.message));
 const ready=()=>page.waitForFunction(()=>window.kwBoot?.finished===true,{},{timeout:90000});
 await page.goto('http://127.0.0.1:8080/');trace('page loaded');await ready();trace('booted');
 await page.evaluate(()=>{const p=profileCreate('Mine Test',0);profileSelect(p.id)});await page.waitForFunction(()=>window.kwBoot?.finished===true&&typeof activeProfile!=='undefined'&&activeProfile.name==='Mine Test',{},{timeout:45000});
 trace('profile selected');
 await page.evaluate(()=>{s.tutorial55=99;s.level=49;onboard52=false;closeItem();save();go('Kristallmine')});
 assert.equal(await page.locator('#modal').innerText().then(x=>x.includes('50')),true);
 await page.evaluate(()=>{closeItem();s.level=50;s.stats=[100000,100000,100000,100000,100000];s.energy=100;s.gold=1000000;addMaterial('scrap',500);addMaterial('bolts',500);save();go('Kristallmine')});
 await page.waitForSelector('#kwMineBoard');
 assert(await page.evaluate(()=>JSON.parse(kwSavedRaw).mine.seed===s.mine.seed),'First map seed is saved before any movement');
 await page.evaluate(()=>{kwMineState().seed=1234;render()});
 trace('map ready');
 assert.equal(await page.locator('[data-mine-node]').count(),4);
 assert.equal(await page.locator('[data-mine-node="0:0"] img').first().getAttribute('src').then(x=>x.includes('kw_mine_camp.webp')),true);
 await page.locator('[data-mine-node="1:0"]').click();
 await page.getByRole('button',{name:'Hierhin gehen · 2 Ausdauer',exact:true}).click();
 assert.equal(await page.evaluate(()=>s.mine.position),'1:0');
 const preview=await page.locator('.kwMineDetails').innerText();assert(preview.includes('Zufälliger Attribut-Edelstein'));assert(!/Rubin|Smaragd|Saphir|Amethyst|Topas/.test(preview),'Gem family is not predetermined by the map');
 await page.getByRole('button',{name:'Abbauen · 10 Ausdauer',exact:true}).click();
 const job=await page.evaluate(()=>JSON.parse(JSON.stringify(s.mine.job)));assert.equal(job.end-job.start,180000);
 assert(!(await page.locator('.kwMineDetails').innerText()).includes(await page.evaluate(()=>materialName(s.mine.job.reward.key))),'Paid random outcome stays sealed until collection');
 trace('job started');
 await page.reload();await ready();await page.evaluate(()=>{closeItem();go('Kristallmine')});assert.deepEqual(await page.evaluate(()=>s.mine.job),job);
 // Fast-forward the paid job, then use actual combat for every non-fleeing wave.
 await page.evaluate(()=>{const j=s.mine.job,delta=Date.now()-j.end-1;j.start+=delta;j.end+=delta;for(const w of j.waves)w.at+=delta;save()});
 let fights=0;
 trace('job reloaded');
 for(let i=0;i<4;i++){
  const encounter=await page.evaluate(()=>{kwMineSettle();render();return !!kwActivityState().encounter});
  if(!encounter)break;
  const before=await page.evaluate(()=>({gold:s.gold,xp:s.xp,premium:s.premium}));
  await page.getByRole('button',{name:'Verteidigen',exact:true}).click();
  await page.waitForFunction(()=>battle?.running===true);await page.evaluate(()=>skipBattle());await page.waitForFunction(()=>battle&&!battle.running,{},{timeout:30000});
  assert(await page.evaluate(()=>battle.win),'The test build must win the actual mine fight');
  assert.deepEqual(await page.evaluate(()=>({gold:s.gold,xp:s.xp,premium:s.premium})),before,'Mine defence cannot farm ordinary battle loot');
  fights++;await page.evaluate(()=>leave());
 }
 assert.equal(await page.evaluate(()=>s.mine.job.wave),3);await page.evaluate(()=>kwMineClock());
 trace('waves complete');
 await page.getByRole('button',{name:'Förderung einsammeln',exact:true}).click();assert.equal(await page.evaluate(()=>s.mine.job),null);
 assert.equal(await page.evaluate(()=>s.mine.nodes['1:0'].cleared),true);
 await page.getByRole('button',{name:'Lager errichten',exact:true}).click();assert.equal(await page.evaluate(()=>s.mine.camps['1:0'].miners),1);
 await page.evaluate(()=>kwMineUpgradeCamp('miners'));assert.equal(await page.evaluate(()=>s.mine.camps['1:0'].miners),2);
 // Produce an hour at the real upgraded rate and collect through the actual bag adapter.
 const amount=await page.evaluate(()=>{const c=s.mine.camps['1:0'];c.productionLast=Date.now()-3600000;c.nextRaid=Date.now()+36000000;c.stock={};kwMineSettle();render();return {stone:Math.floor(c.stock.stone),iron:Math.floor(c.stock.iron_ore),beforeStone:materialCount('stone'),beforeIron:materialCount('iron_ore')}});
 if(process.env.KW_MINE_SCREENSHOT_DIR){mkdirSync(process.env.KW_MINE_SCREENSHOT_DIR,{recursive:true});await page.locator('.kwMineProduction').screenshot({path:join(process.env.KW_MINE_SCREENSHOT_DIR,'mine-raw-production.png')})}
 assert(amount.stone>8&&amount.iron>4);await page.getByRole('button',{name:'Rohstoffe einsammeln',exact:true}).click();
 assert.equal(await page.evaluate(()=>materialCount('stone')),amount.beforeStone+amount.stone);assert.equal(await page.evaluate(()=>materialCount('iron_ore')),amount.beforeIron+amount.iron);assert.equal(await page.evaluate(()=>kwMineCollect()),false,'No duplicate raw-material payout');
 const afterCollect=await page.evaluate(()=>JSON.parse(JSON.stringify(s)));
 const partial=await page.evaluate(()=>{
  s.bag=Array.from({length:BAG_CAP},()=>make(0,50,0));hqState().warehouse=Array.from({length:warehouseCap()},()=>make(0,50,0));
  const c=s.mine.camps['1:0'];c.stock={stone:10.75,iron_ore:6.5};c.productionLast=Date.now();const before=JSON.stringify(c.stock),blocked=!kwMineCollect()&&JSON.stringify(s.mine.camps['1:0'].stock)===before;
  s.bag.pop();const ok=kwMineCollect('1:0');return {blocked,ok,stone:s.mine.camps['1:0'].stock.stone,iron:s.mine.camps['1:0'].stock.iron_ore};
 });assert(partial.blocked&&partial.ok);assert(partial.stone>=.75&&partial.stone<1);assert(partial.iron>=6.5&&partial.iron<7);
 await page.evaluate(backup=>{s=backup;save();render()},afterCollect);
 const checked=await page.evaluate(()=>({mine:JSON.parse(JSON.stringify(s.mine)),tool:kwActivityState().tool,excavations:kwActivityState().excavations}));
 trace('camp built');
 await context.setOffline(true);await page.reload();await ready();await page.evaluate(()=>{closeItem();go('Kristallmine')});assert.deepEqual(await page.evaluate(()=>({mine:JSON.parse(JSON.stringify(s.mine)),tool:kwActivityState().tool,excavations:kwActivityState().excavations})),checked);
 await context.setOffline(false);
 trace('offline reload complete');
 // Camp attacks/occupation retain upgrades; recapture runs through the real combat path.
 await page.evaluate(()=>{const c=s.mine.camps['1:0'];c.nextRaid=Date.now()-1900000;c.status='safe';kwMineSettle();render()});
 assert.equal(await page.evaluate(()=>s.mine.camps['1:0'].status),'occupied');
 await page.getByRole('button',{name:'Zurückerobern',exact:true}).click();await page.getByRole('button',{name:'Verteidigen',exact:true}).click();await page.evaluate(()=>skipBattle());await page.waitForFunction(()=>battle&&!battle.running,{},{timeout:30000});assert(await page.evaluate(()=>battle.win));await page.evaluate(()=>leave());assert.equal(await page.evaluate(()=>s.mine.camps['1:0'].status),'safe');assert.equal(await page.evaluate(()=>s.mine.camps['1:0'].miners),2);
 // Panning changes the view only. Selection and traversal remain separate.
 trace('recapture complete');
 const position=await page.evaluate(()=>s.mine.position);await page.getByRole('button',{name:'Tiefer',exact:true}).click();assert.equal(await page.evaluate(()=>s.mine.position),position);await page.getByRole('button',{name:'Standort',exact:true}).click();
 const board=await page.locator('#kwMineBoard').boundingBox(),section=await page.locator('.kwMineMapTools>span').innerText();
 trace('drag start');
 await page.mouse.move(board.x+20,board.y+200);await page.mouse.down();await page.mouse.move(board.x+20,board.y+100,{steps:10});await page.mouse.up();assert.notEqual(await page.locator('.kwMineMapTools>span').innerText(),section,'Dragging pans the map');assert.equal(await page.evaluate(()=>s.mine.position),position);await page.evaluate(()=>kwMineCenter());
 for(const width of [320,390,736,1280]){
  trace('layout '+width);
  await page.setViewportSize({width,height:900});await page.evaluate(()=>render());
  const layout=await page.evaluate(()=>{const el=document.querySelector('.kwMinePage'),board=document.getElementById('kwMineBoard');return {overflow:el.scrollWidth>el.clientWidth+1,board:board.getBoundingClientRect().width,images:[...el.querySelectorAll('img')].every(i=>i.complete&&i.naturalWidth>0)}});
  assert.equal(layout.overflow,false,`No horizontal overflow at ${width}px`);assert(layout.board>180);assert(layout.images);
 }
 if(process.env.KW_MINE_SCREENSHOT_DIR){mkdirSync(process.env.KW_MINE_SCREENSHOT_DIR,{recursive:true});for(const width of [390,736]){await page.setViewportSize({width,height:1100});await page.evaluate(()=>{kwMineCenter();document.querySelector('.kwMinePage').scrollTop=0});await page.screenshot({path:join(process.env.KW_MINE_SCREENSHOT_DIR,`mine-game-${width}.png`)})}}
 const sources=await page.evaluate(()=>{const before=gemStashCount('gem:ruby:1');grantBattleGem({win:true,o:{},playerLevel:50});return {unchanged:gemStashCount('gem:ruby:1')===before,market:kwMarketOffers(kwActivityDay()).filter(o=>!o.retired).some(o=>gemData(o.key))}});assert(sources.unchanged);assert.equal(sources.market,false);
 const saved=await page.evaluate(()=>JSON.parse(JSON.stringify(s)));
 await page.evaluate(()=>{s.level=30;s.bag=[];kwActivityState().encounter={area:'Kristallmine',status:'ready',find:{crystals:2},enemy:{activity:'Kristallmine',type:14,enemy:foeTypes[14][0],l:30,cost:5,g:0,x:0,difficulty:.5,variance:1,bg:5}};save();go('Kristallmine')});
 assert(await page.getByRole('button',{name:'Kämpfen · keine weitere Ausdauer',exact:true}).isVisible(),'Old encounter remains reachable below the new gate');assert.equal(await page.evaluate(()=>kwMineStart()),false);
 await page.evaluate(()=>start('activity'));await page.evaluate(()=>skipBattle());await page.waitForFunction(()=>battle&&!battle.running,{},{timeout:30000});assert.equal(await page.evaluate(()=>battle.activityLoot.crystals),2);await page.evaluate(()=>leave());assert.equal(await page.locator('#kwMineBoard').count(),0,'Resolving a legacy find cannot unlock new mining early');
 await page.evaluate(backup=>{s=backup;battle=null;page='Kristallmine';save();render()},saved);
 assert.deepEqual(errors,[]);
 console.log(`OK: level gates, WebP map artwork, movement, 3-minute job/reload, ${fights} real wave fights, no battle loot, collection, camp upgrade, offline reload, occupation/recapture, map navigation, 320–1280px layouts, exclusive gem sources and grandfathered legacy finds`);
}finally{await browser?.close();server.kill()}
