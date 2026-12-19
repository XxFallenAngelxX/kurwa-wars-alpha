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
 await context.addInitScript(()=>{
  if(!localStorage.getItem('kwars_profiles_v1')){
   localStorage.setItem('kwars_profiles_v1',JSON.stringify([{id:'portrait_legacy',name:'Portrait Test',avatar:9,role:'player'}]));
   localStorage.setItem('kwars_profile_active_v1',JSON.stringify('portrait_legacy'));
  }
 });
 const page=await context.newPage(),errors=[];page.on('pageerror',e=>errors.push(e.message));
 const ready=()=>page.waitForFunction(()=>window.kwBoot?.finished===true,{},{timeout:90000});
 await page.goto('http://127.0.0.1:8080/');await ready();
 assert.equal(await page.evaluate(()=>kwPlayerPortrait(activeProfile).id),'dwarf-01');
 assert.equal(await page.evaluate(()=>Object.hasOwn(activeProfile,'portraitId')),false);
 await page.evaluate(()=>{s.tutorial55=99;closeItem();save();go('Held')});
 const before=await page.evaluate(()=>JSON.stringify({level:s.level,xp:s.xp,gold:s.gold,premium:s.premium,stats:s.stats,eq:s.eq}));
 await page.locator('.portrait51').click();
 assert.equal(await page.locator('.kwPlayerPortraitGrid>button').count(),7);
 assert(await page.locator('.kwPlayerPortraitGrid img').evaluateAll(imgs=>imgs.every(img=>img.src.includes('/player-'))));
 const output=process.env.KW_SCREENSHOT_DIR;if(output)await mkdir(output,{recursive:true});
 for(const viewport of [{width:320,height:740},{width:390,height:844},{width:1280,height:900}]){
  await page.setViewportSize(viewport);
  assert(await page.locator('.kwPlayerPortraitPicker').evaluate(el=>el.scrollWidth<=el.clientWidth+1));
  assert(await page.locator('.kwPlayerPortraitGrid>button').evaluateAll(cards=>cards.every(card=>card.querySelector('small').getBoundingClientRect().bottom<=card.getBoundingClientRect().bottom+1)),'Portrait captions must remain visible');
  if(output&&viewport.width===390)await page.screenshot({path:join(output,'player-portrait-picker-390.png')});
 }
 await page.setViewportSize({width:390,height:844});
 await page.locator('button[onclick="kwChoosePortraitRace(\'elf\')"]').click();
 assert.equal(await page.locator('.kwPlayerPortraitGrid>button').count(),2);
 await page.locator('button[onclick="chooseEditAvatar52(4)"]').click();
 await page.locator('button[onclick="submitEdit52()"]').click();
 assert.equal(await page.evaluate(()=>activeProfile.portraitId),'elf-01');
 assert.equal(await page.evaluate(()=>JSON.stringify({level:s.level,xp:s.xp,gold:s.gold,premium:s.premium,stats:s.stats,eq:s.eq})),before);
 assert(await page.locator('.portrait51>img').getAttribute('src').then(src=>src.includes('player-elf-01.webp')));
 if(output)await page.screenshot({path:join(output,'player-portrait-equipped-390.png')});
 assert(await page.evaluate(()=>{
  const cached={id:'npc_2',name:'Old arena snapshot',role:'player',avatar:2};
  return profileArt(cached)===NPC_AVATARS[2]&&battlePortrait({rival:cached})===NPC_AVATARS[2]&&!PROFILE_AVATARS.includes(profileArt(cached));
 }));
 // Stable IDs remain authoritative if a numerical avatar value came from an older client.
 await page.evaluate(()=>{activeProfile.avatar=0;profileWrite(PROFILE_STORE,profiles)});
 await page.reload();await ready();assert.equal(await page.evaluate(()=>kwPlayerPortrait(activeProfile).id),'elf-01');
 await context.setOffline(true);await page.reload();await ready();
 assert.equal(await page.evaluate(()=>kwPlayerPortrait(activeProfile).id),'elf-01');
 await page.evaluate(()=>{go('Held');profileEdit52()});
 for(const img of await page.locator('.kwPlayerPortraitGrid img').all())assert(await img.evaluate(el=>el.complete&&el.naturalWidth===240&&el.naturalHeight===240));
 await page.evaluate(()=>closeItem());
 await page.evaluate(()=>profileCreateDialog());
 await page.locator('#profileInput').fill('New Portrait');
 await page.locator('button[onclick="kwChoosePortraitRace(\'human\')"]').click();
 assert.equal(await page.locator('.kwPlayerPortraitGrid>button').count(),4);
 await page.locator('button[onclick="chooseProfileAvatar(2)"]').click();
 await page.locator('button[onclick="submitProfile()"]').click();
 await page.waitForFunction(()=>window.kwBoot?.finished===true&&typeof activeProfile!=='undefined'&&activeProfile.name==='New Portrait',{},{timeout:45000});
 assert.equal(await page.evaluate(()=>activeProfile.portraitId),'human-03');
 assert(await page.evaluate(()=>profileRead(PROFILE_STORE).some(p=>p.id==='portrait_legacy'&&p.portraitId==='elf-01')));
 assert.deepEqual(errors,[]);
 console.log('OK: real portrait picker, three ancestries, old selection removed, free change, stable ID reload, 240px WebP offline, cached NPC separation and new profile creation');
}finally{await browser?.close();server.kill()}
