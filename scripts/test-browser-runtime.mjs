import assert from 'node:assert/strict';
import {spawn} from 'node:child_process';
import {existsSync} from 'node:fs';
import {chromium} from 'playwright-core';
const executablePath=process.env.CHROME_PATH||['/usr/bin/google-chrome','/usr/bin/chromium','/usr/bin/chromium-browser'].find(existsSync);
assert(executablePath,'Chromium must be installed on CI');
const server=spawn(process.execPath,['scripts/dev.mjs'],{stdio:'inherit'});
let browser;
try{
 for(let i=0;i<100;i++){try{if((await fetch('http://127.0.0.1:8080/')).ok)break}catch{}await new Promise(r=>setTimeout(r,100))}
 browser=await chromium.launch({executablePath,headless:true,args:['--no-sandbox','--disable-dev-shm-usage']});
 const context=await browser.newContext({viewport:{width:390,height:844},isMobile:true,hasTouch:true,acceptDownloads:true});
 const page=await context.newPage(),errors=[];
 page.on('pageerror',e=>{errors.push(e.message);console.error('PAGE ERROR',e.message)});
 page.on('dialog',d=>d.accept());
 const ready=async()=>{try{await page.waitForFunction(()=>window.kwBoot?.finished===true,{},{timeout:90000})}catch(e){console.error(await page.locator('#kwLoadPhase,#kwLoadError,#connection').allTextContents());throw e}assert.equal(await page.locator('iframe').count(),0);assert.equal(await page.locator('#mount #app').count(),1);assert.equal(await page.locator('#screen').count(),1);assert.deepEqual(errors,[])};
 await page.goto('http://127.0.0.1:8080/');await ready();
 assert(await page.evaluate(()=>navigator.serviceWorker.controller!==null));
 await page.locator('button[onclick="profileCreateDialog()"]').click();
 await page.locator('#profileInput').fill('Browser Test');
 await page.locator('button[onclick="submitProfile()"]').click();
 await page.waitForFunction(()=>window.kwBoot?.finished===true&&typeof activeProfile!=='undefined'&&activeProfile.name==='Browser Test',{},{timeout:45000});
 await ready();
 // Reproduce existing advanced characters, not only empty starter profiles.
 await page.evaluate(()=>{
  s.tutorial55=99;s.level=70;s.gold=987654;s.stats=[250,220,200,180,160];
  s.eq[0]=special47(make(0,65,4),'myth',0);
  s.eq[2]=special47(make(3,65,4),'set',0);
  s.bag.push(special47(make(0,65,4),'myth',1),special47(make(3,65,4),'set',1));
  closeItem();go('Held');save();
 });
 const advanced=await page.evaluate(()=>({id:activeProfile.id,level:s.level,gear:s.eq.map(x=>x?.id||null),myth:s.eq[0].myth47,set:s.eq[2].set47,bag:s.bag.filter(x=>x.myth47!==undefined||x.set47!==undefined).map(x=>x.id)}));
 assert.equal(advanced.myth,0);assert.equal(advanced.set,0);assert.equal(advanced.bag.length,2);
 await page.reload({waitUntil:'domcontentloaded'});await ready();
 assert.deepEqual(await page.evaluate(()=>({id:activeProfile.id,level:s.level,gear:s.eq.map(x=>x?.id||null),myth:s.eq[0].myth47,set:s.eq[2].set47,bag:s.bag.filter(x=>x.myth47!==undefined||x.set47!==undefined).map(x=>x.id)})),advanced);
 console.log('OK advanced save reload: equipped and stored mythic/set gear preserved');
 await page.locator('nav button[onclick="go(\'Garage\')"]').click();
 await page.waitForSelector('.worldViewport');
 const saved=await page.evaluate(()=>({id:activeProfile.id,level:s.level,gold:s.gold,stored:__save48()}));
 assert(saved.stored);
 await context.setOffline(true);const began=Date.now();await page.reload({waitUntil:'domcontentloaded'});await ready();
 assert.equal(await page.evaluate(()=>activeProfile.id),saved.id);
 assert.equal(await page.evaluate(()=>s.level),saved.level);
 assert(Date.now()-began<15000,'Warm offline startup exceeded 15 seconds in CI');
 assert.deepEqual(await page.evaluate(()=>({id:activeProfile.id,level:s.level,gear:s.eq.map(x=>x?.id||null),myth:s.eq[0].myth47,set:s.eq[2].set47,bag:s.bag.filter(x=>x.myth47!==undefined||x.set47!==undefined).map(x=>x.id)})),advanced);
 console.log('OK advanced mythic/set character offline reload');
 await page.locator('nav button[onclick="go(\'Garage\')"]').click();await page.waitForSelector('.worldViewport');
 await page.locator('nav button[onclick="go(\'Held\')"]').click();
 assert.equal(await page.locator('.hero').count(),1);
 assert.deepEqual(errors,[]);
 await context.setOffline(false);
 // Simulate an installed release contaminated by the previous iframe-era engine.
 await page.evaluate(async()=>{
  const name=(await caches.keys()).find(k=>k.startsWith('kwars-offline-shell-v2-'));
  const cache=await caches.open(name);
  await cache.put(new URL('./generated/engine-template.js',location.href).href,new Response('const KW_TEMPLATE="old iframe engine";',{headers:{'Content-Type':'text/javascript'}}));
 });
 await page.reload({waitUntil:'domcontentloaded'});await ready();
 assert.equal(await page.evaluate(()=>activeProfile.id),saved.id);
 assert.equal(await page.evaluate(()=>s.level),saved.level);
 assert.equal(await page.evaluate(()=>window.kwEngineBootComplete),true);
 await context.setOffline(true);await page.reload({waitUntil:'domcontentloaded'});await ready();
 assert.equal(await page.evaluate(()=>activeProfile.id),saved.id);
 console.log('OK real browser: stale engine cache repaired, existing profile retained, subsequent offline start');
 await context.setOffline(false);
 await page.goto('http://127.0.0.1:8080/gm.html');await ready();
 await page.evaluate(()=>go('Garage'));
 await page.locator('.kw55EditToggle').click();
 await page.waitForSelector('.kw55Editor:not([hidden])');
 assert(await page.evaluate(()=>window.__layout55('update','market',{x:87.25})));
 await page.waitForFunction(()=>kwEditorData55?.layout?.market?.x===87.25);
 const download=page.waitForEvent('download');await page.getByRole('button',{name:'Layout speichern',exact:true}).click();assert.equal((await download).suggestedFilename(),'world-layout.js');
 assert.deepEqual(errors,[]);
 console.log('OK real browser: single DOM, native actions, profile persistence, warm offline restart and GM layout export');
}finally{await browser?.close();server.kill();}
