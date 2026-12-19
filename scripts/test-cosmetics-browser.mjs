import assert from 'node:assert/strict';
import {spawn} from 'node:child_process';
import {mkdir} from 'node:fs/promises';
import {existsSync} from 'node:fs';
import {join} from 'node:path';
import {chromium} from 'playwright-core';

const server=spawn(process.execPath,['scripts/dev.mjs'],{stdio:'inherit'});
let browser;
try{
 for(let i=0;i<100;i++){try{if((await fetch('http://127.0.0.1:8080/')).ok)break}catch{}await new Promise(r=>setTimeout(r,100))}
 const executablePath=process.env.CHROME_PATH||['/usr/bin/google-chrome','/usr/bin/chromium','/usr/bin/chromium-browser'].find(existsSync);
 assert(executablePath,'Chromium is required; set CHROME_PATH');
 browser=await chromium.launch({executablePath,headless:true,args:['--no-sandbox','--disable-dev-shm-usage']});
 const context=await browser.newContext({viewport:{width:390,height:844},isMobile:true,hasTouch:true});
 const page=await context.newPage(),errors=[];page.on('pageerror',error=>errors.push(error.message));
 const ready=()=>page.waitForFunction(()=>window.kwBoot?.finished===true,{},{timeout:90000});
 await page.goto('http://127.0.0.1:8080/');await ready();
 await page.locator('button[onclick="profileCreateDialog()"]').click();
 await page.locator('#profileInput').fill('Style Test');
 await page.locator('button[onclick="submitProfile()"]').click();
 await page.waitForFunction(()=>window.kwBoot?.finished===true&&typeof activeProfile!=='undefined'&&activeProfile.name==='Style Test',{},{timeout:45000});
 await ready();
 await page.evaluate(()=>{s.tutorial55=99;s.premium=5000;closeItem();save();openShop52()});
 assert.equal(await page.locator('.kwShopTabs button').count(),3);
 assert.equal(await page.locator('.kwCrystalPack').count(),6);
 await page.locator('button[onclick="kwShopSelect(\'banner\')"]').click();
 assert.equal(await page.locator('.kwCosmeticCard').count(),9);
 await page.locator('button[onclick="kwCosmeticBuy(\'Forge\')"]').click();
 assert.equal(await page.evaluate(()=>s.premium),4750);
 assert.equal(await page.evaluate(()=>kwNameplateStyle()),'Forge');
 await page.locator('button[onclick="kwShopSelect(\'frame\')"]').click();
 assert.equal(await page.locator('.kwCosmeticCard').count(),7);
 await page.locator('button[onclick="kwCosmeticBuy(\'CopperFrame\')"]').click();
 assert.equal(await page.evaluate(()=>s.premium),4650);
 assert.equal(await page.evaluate(()=>kwPortraitFrame()),'CopperFrame');
 const output=process.env.KW_SCREENSHOT_DIR;if(output)await mkdir(output,{recursive:true});
 for(const viewport of [{width:320,height:740},{width:390,height:844},{width:1280,height:900}]){
  await page.setViewportSize(viewport);
  for(const kind of ['banner','frame']){
   await page.evaluate(kind=>kwShopSelect(kind),kind);
   assert(await page.locator('.kwShopTabs').evaluate(el=>el.getBoundingClientRect().right<=innerWidth+1));
   assert(await page.locator('.kwCosmeticGrid').evaluate(el=>el.scrollWidth<=el.clientWidth+1));
   assert(await page.locator('.kwCosmeticStore>p').evaluate(el=>el.scrollWidth<=el.clientWidth+1),'Shop description must wrap');
   assert(await page.locator('.kwShopHeader .gem').evaluate(el=>el.getBoundingClientRect().right<=document.querySelector('.kwShopHeader').getBoundingClientRect().right),'Balance must fit');
   assert(await page.locator('.kwCosmeticCard').first().locator('button').evaluate(el=>el.getBoundingClientRect().height>=44));
   if(output&&viewport.width!==320)await page.screenshot({path:join(output,'shop-'+kind+'-'+viewport.width+'.png')});
  }
 }
 await page.setViewportSize({width:390,height:844});
 await page.evaluate(()=>{closeShop52();go('Held')});
 assert.equal(await page.locator('.heroName .kwNameplateForge').count(),1);
 assert.equal(await page.locator('.portrait51.kwPortraitFrameCopperFrame').count(),1);
 assert.equal(await page.locator('.portrait51').evaluate(el=>getComputedStyle(el,'::after').borderTopWidth),'3px');
 assert(await page.evaluate(()=>{
  const fixture=document.createElement('div');fixture.className='fighter kwStatus-poison';fixture.style.cssText='position:fixed;left:-1000px;top:0';
  fixture.innerHTML='<button class="fightart">'+kwPortraitFrameOverlay()+'</button>';$('screen').append(fixture);
  try{return getComputedStyle(fixture.querySelector('.fightart'),'::after').animationName==='kwStatusPulse'&&getComputedStyle(fixture.querySelector('.kwPortraitFrameOverlay'),'::after').borderTopWidth==='3px'}finally{fixture.remove()}
 }),'Portrait frame and combat status must use separate visual layers');
 if(output)await page.screenshot({path:join(output,'equipped-390.png')});
 await page.evaluate(()=>{profileEdit52();kwChooseNameplate('Classic');submitEdit52()});
 assert.equal(await page.evaluate(()=>kwNameplateStyle()),'Classic');
 assert.equal(await page.evaluate(()=>kwPortraitFrame()),'CopperFrame');
 await page.reload();await ready();
 assert.deepEqual(await page.evaluate(()=>({owned:kwCosmeticOwned('Forge'),banner:kwNameplateStyle(),frame:kwPortraitFrame(),balance:s.premium})),{owned:true,banner:'Classic',frame:'CopperFrame',balance:4650});
 await page.evaluate(()=>go('Händler'));assert.equal(await page.locator('.kwShopTabs,.kwCosmeticEntries').count(),0);
 await context.setOffline(true);await page.reload();await ready();
 await page.evaluate(()=>{openShop52();kwShopSelect('banner')});assert.equal(await page.locator('button[onclick="kwCosmeticEquip(\'Forge\')"]').count(),1);
 assert.deepEqual(errors,[]);
 console.log('OK: real SHOP entry, three tabs, banner/frame purchase, mobile/desktop geometry, equipped art, profile editing, persistence, offline access and merchant isolation');
}finally{await browser?.close();server.kill()}
