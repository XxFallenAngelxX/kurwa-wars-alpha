import assert from 'node:assert/strict';
import {spawn} from 'node:child_process';
import {existsSync,mkdirSync} from 'node:fs';
import {join} from 'node:path';
import {chromium} from 'playwright-core';
const port=process.env.KW_TEST_PORT||'8080',base='http://127.0.0.1:'+port;
const server=spawn(process.execPath,['scripts/dev.mjs','--port',port],{stdio:'inherit'});
let browser;
try{
 for(let i=0;i<100;i++){try{if((await fetch(base+'/')).ok)break}catch{}await new Promise(r=>setTimeout(r,100))}
 const executablePath=process.env.CHROME_PATH||['/usr/bin/google-chrome','/usr/bin/chromium','/usr/bin/chromium-browser'].find(existsSync);assert(executablePath);
 browser=await chromium.launch({executablePath,headless:true,args:['--no-sandbox','--disable-dev-shm-usage']});
 const context=await browser.newContext({viewport:{width:390,height:844},isMobile:true,hasTouch:true}),page=await context.newPage(),errors=[];
 page.on('pageerror',e=>errors.push(e.message));
 const ready=()=>page.waitForFunction(()=>window.kwBoot?.finished===true,{},{timeout:90000});
 await page.goto(base+'/');await ready();
 await page.evaluate(()=>{const p=profileCreate('Forge Test',0);profileSelect(p.id)});
 await page.waitForFunction(()=>typeof activeProfile!=='undefined'&&activeProfile?.name==='Forge Test'&&window.kwBoot?.finished===true,{},{timeout:45000});
 await page.evaluate(()=>{s.level=49;s.tutorial55=99;onboard52=false;closeItem()});
 assert.equal(await page.evaluate(()=>kwMineForgeOpen()),false,'The forge uses the existing mine unlock');
 await page.evaluate(()=>{s.level=50;s.gold=100000;s.bag=[];hqState().warehouse=[];addMaterial('coal',6);addMaterial('iron_ore',4);save();go('Kristallmine')});
 const open=()=>page.getByRole('button',{name:'Schmiede',exact:true}).click();
 await open();assert(await page.getByRole('dialog',{name:'Schmiede',exact:true}).isVisible());
 assert.equal(await page.locator('[data-forge-card="bolts"]').count(),0,'Recipes are grouped into their actual production stage');
 const batches=async n=>{await page.locator('#kwForgeBatch').fill(String(n));await page.locator('#kwForgeBatch').press('Tab');assert.equal(await page.locator('#kwForgeBatch').inputValue(),String(n))};
 const start=async(id,count=1)=>{await batches(count);await page.locator(`[data-forge-card="${id}"] .kwForgeStart`).click();assert.equal(await page.evaluate(()=>s.forge.job.recipe),id)};
 const finish=async()=>{
  await page.evaluate(()=>{const j=s.forge.job,delta=j.end-Date.now()+1;j.start-=delta;j.end-=delta;save();kwForgeClock()});
  await page.getByRole('button',{name:'Abholen',exact:true}).click();assert.equal(await page.evaluate(()=>s.forge.job),null);assert.equal(await page.evaluate(()=>kwForgeClaim()),false);
 };
 await start('coke',3);assert.equal(await page.evaluate(()=>materialCount('coal')),0);assert(await page.getByRole('button',{name:'Abholen',exact:true}).isDisabled());assert.equal(await page.evaluate(()=>kwForgeStart('iron_ingot')),false);
 const job=await page.evaluate(()=>JSON.parse(JSON.stringify(s.forge.job)));
 await context.setOffline(true);await page.reload();await ready();await page.evaluate(()=>{closeItem();go('Kristallmine')});await open();assert.deepEqual(await page.evaluate(()=>s.forge.job),job,'Offline reload retains the paid recipe and exact timer');
 await finish();assert.equal(await page.evaluate(()=>materialCount('coke')),3);await context.setOffline(false);
 await start('iron_ingot',2);await finish();assert.equal(await page.evaluate(()=>materialCount('iron_ingot')),2);
 await page.getByRole('tab',{name:'Legierungen',exact:true}).click();await start('steel_ingot');await finish();assert.equal(await page.evaluate(()=>materialCount('steel_ingot')),2);
 await page.getByRole('tab',{name:'Bauteile',exact:true}).click();await start('bolts');await finish();assert.equal(await page.evaluate(()=>materialCount('bolts')),6);
 // New materials retain the standard bag artwork, sell/store actions and locks.
 assert(await page.evaluate(()=>s.bag.some(i=>i.material==='bolts'&&i.qty===6)&&isMaterial(s.bag.find(i=>i.material==='steel_ingot'))));
 const performanceResult=await page.evaluate(()=>{
  const original=craftingEntries;let scans=0;craftingEntries=(...args)=>{scans++;return original(...args)};
  const observer=new MutationObserver(()=>{});observer.observe(document.querySelector('.kwMineForgeSheet'),{subtree:true,attributes:true,childList:true,characterData:true});
  const begin=performance.now();try{for(let i=0;i<100;i++)kwForgeClock();return {ticks:100,ms:performance.now()-begin,scans,mutations:observer.takeRecords().length}}finally{observer.disconnect();craftingEntries=original}
 });
 assert.equal(performanceResult.scans,100,'Each tick scans the inventory once for all recipes');assert.equal(performanceResult.mutations,0,'Idle ticks never rewrite unchanged DOM');console.log('Forge performance: '+JSON.stringify(performanceResult));
 const icons=await page.evaluate(async()=>Promise.all(Object.values(KW_FORGE_ART).map(src=>new Promise((resolve,reject)=>{const img=new Image();img.onload=()=>resolve({src,width:img.naturalWidth,height:img.naturalHeight});img.onerror=()=>reject(Error(src));img.src=src}))));
 assert.equal(icons.length,22);assert(icons.every(i=>i.src.includes('.webp')&&i.width===240&&i.height===240),'All 22 placeholders have been replaced by standalone artwork');
 await page.getByRole('tab',{name:'Rohstoffe',exact:true}).click();await batches(2);const gold=await page.evaluate(()=>s.gold);await page.locator('[data-forge-supply="latex"]').click();assert.equal(await page.evaluate(()=>materialCount('latex')),2);assert.equal(await page.evaluate(()=>s.gold),gold-24);
 assert.equal(await page.locator('[data-forge-supply="iron_ore"],[data-forge-supply="steel_ingot"]').count(),0);
 for(const width of [320,390,736,1280]){
  await page.setViewportSize({width,height:640});await page.getByRole('tab',{name:'Schmelzen',exact:true}).click();
  const layout=await page.locator('.kwMineForgeSheet').evaluate(el=>{const r=el.getBoundingClientRect();return {width:r.width,left:r.left,right:r.right,height:r.height,overflow:el.scrollWidth>el.clientWidth+1,scroller:el.querySelector('.kwForgeRecipes').clientHeight}});
  assert(!layout.overflow&&layout.left>=0&&layout.right<=width+1&&layout.height<=640&&layout.scroller>40,JSON.stringify({width,...layout}));
  await page.locator('[data-forge-card="silicon"] button').scrollIntoViewIfNeeded();
 }
 for(const lang of ['en','ru','de']){
  await page.evaluate(lang=>{s.lang=lang;kwMineForgeOpen()},lang);
  assert(await page.locator('.kwForgeHead h3').innerText());assert(await page.locator('.kwMineForgeSheet img').evaluateAll(imgs=>imgs.every(i=>i.complete&&i.naturalWidth>0)),'All new offline-capable icons render');
 }
 await page.setViewportSize({width:390,height:844});
 await page.evaluate(()=>{s.lang='de';render();kwForgeBatches=1;kwForgeSetTab('parts')});
 if(process.env.KW_FORGE_SCREENSHOT_DIR){mkdirSync(process.env.KW_FORGE_SCREENSHOT_DIR,{recursive:true});await page.screenshot({path:join(process.env.KW_FORGE_SCREENSHOT_DIR,'forge-components.png')});await page.getByRole('tab',{name:'Schmelzen',exact:true}).click();await page.screenshot({path:join(process.env.KW_FORGE_SCREENSHOT_DIR,'forge-smelting.png')})}
 await page.locator('.kwForgeHead').getByRole('button',{name:'Schließen',exact:true}).click();await page.reload();await ready();assert.equal(await page.evaluate(()=>materialCount('bolts')),6,'Reload cannot repeat completed production');assert.equal(await page.evaluate(()=>s.forge.job),null);
 assert.deepEqual(errors,[]);
 console.log('OK: real forge UI, coal/ore -> coke -> iron -> steel -> bolts, offline paid-job reload, one-time output, supplies without metal bypass, inventory compatibility, DE/EN/RU icons and 320–1280px scrollable layouts');
}finally{await browser?.close();server.kill()}
