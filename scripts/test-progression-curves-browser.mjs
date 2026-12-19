import assert from 'node:assert/strict';
import {spawn} from 'node:child_process';
import {existsSync} from 'node:fs';
import {chromium} from 'playwright-core';
const server=spawn(process.execPath,['scripts/dev.mjs'],{stdio:'inherit'});
let browser;
try{
 for(let i=0;i<100;i++){try{if((await fetch('http://127.0.0.1:8080/')).ok)break}catch{}await new Promise(r=>setTimeout(r,100))}
 const executablePath=process.env.CHROME_PATH||['/usr/bin/google-chrome','/usr/bin/chromium','/usr/bin/chromium-browser'].find(existsSync);
 assert(executablePath,'Chromium is required; set CHROME_PATH');
 browser=await chromium.launch({executablePath,headless:true,args:['--no-sandbox','--disable-dev-shm-usage']});
 const context=await browser.newContext({viewport:{width:390,height:844},isMobile:true,hasTouch:true}),page=await context.newPage(),errors=[];
 page.on('pageerror',e=>errors.push(e.message));
 const ready=()=>page.waitForFunction(()=>window.kwBoot?.finished===true,{},{timeout:90000});
 await page.goto('http://127.0.0.1:8080/');await ready();
 await page.evaluate(()=>{const p=profileCreate('Curve Test',0);profileSelect(p.id)});
 await page.waitForFunction(()=>window.kwBoot?.finished===true&&typeof activeProfile!=='undefined'&&activeProfile.name==='Curve Test',{},{timeout:45000});
 const old=await page.evaluate(()=>{
  s.tutorial55=99;s.level=50;s.xp=Math.floor(kwLegacyXpNeed(50)*.4);s.stats=[100,110,120,130,140];s.gold=12345;s.premium=77;
  s.reputation={coins:100,total:8000,lastDay:null,streak:3,lastBonus:20};delete s.progressionRevision;
  closeItem();save();return {xp:s.xp,stats:s.stats.slice(),gear:s.eq.map(x=>x?.id||null)};
 });
 await page.reload();await ready();
 const migrated=await page.evaluate(()=>({level:s.level,xp:s.xp,need:xpNeed(),stats:s.stats,gold:s.gold,premium:s.premium,coins:s.reputation.coins,total:s.reputation.total,credit:s.reputation.curveCredit,rank:kwReputationRank(),points:kwReputationProgress().points,revision:s.progressionRevision,gear:s.eq.map(x=>x?.id||null)}));
 assert.equal(migrated.level,50);assert.equal(migrated.rank,13);assert.equal(migrated.coins,100);assert.equal(migrated.total,8000);assert.equal(migrated.credit,16180);assert.equal(migrated.points,24180);assert.equal(migrated.revision,1);assert.equal(migrated.gold,12345);assert.equal(migrated.premium,77);assert.deepEqual(migrated.stats,old.stats);assert.deepEqual(migrated.gear,old.gear);assert(Math.abs(migrated.xp/migrated.need-.4)<.0001);
 await page.evaluate(()=>kwReputationOpen());assert(await page.locator('.kwRepHero').innerText().then(x=>x.includes('13/20')));assert(await page.locator('.kwRepPanel').innerText().then(x=>x.includes('Dein bisheriger VIP-Fortschritt wurde übernommen.')));
 await page.evaluate(()=>{closeItem();openShop52()});
 assert(await page.locator('.kwCrystalVIPPreview').evaluateAll(elements=>elements.length===6&&elements.every(el=>el.textContent.includes('13/20'))));
 const snapshots=await page.evaluate(()=>{
  const first=kwRankInspectionState(s),second=kwRankInspectionState(first),raw=JSON.stringify(s);
  const w=kwSimCreate(2,Date.now()),q=w.players[0].state;q.level=10;q.xp=Math.floor(kwLegacyXpNeed(10)/2);delete q.progressionRevision;
  kwSimWrite(w);kwSimSaveCache.clear();const pool=kwSimRead();
  return {first:first.xp,second:second.xp,revision:second.progressionRevision,unchanged:JSON.stringify(s)===raw,npcRevision:pool.players[0].state.progressionRevision,npcPct:pool.players[0].state.xp/xpNeed(10)};
 });
 assert.equal(snapshots.first,snapshots.second);assert.equal(snapshots.revision,1);assert(snapshots.unchanged);assert.equal(snapshots.npcRevision,1);assert(Math.abs(snapshots.npcPct-.5)<.001);
 const beforeReload=await page.evaluate(()=>{
  if(!kwReputationAdd(7820))throw Error('VIP grant failed');
  kwApplyProgress(s,0,xpNeed()-s.xp);save();
  return {level:s.level,xp:s.xp,rank:kwReputationRank(),coins:s.reputation.coins,total:s.reputation.total,credit:s.reputation.curveCredit,stats:s.stats};
 });
 assert.equal(beforeReload.level,51);assert.equal(beforeReload.xp,0);assert.equal(beforeReload.rank,14);assert.equal(beforeReload.coins,7920);assert.equal(beforeReload.total,15820);assert.equal(beforeReload.credit,16180);
 await context.setOffline(true);await page.reload();await ready();
 assert.deepEqual(await page.evaluate(()=>({level:s.level,xp:s.xp,rank:kwReputationRank(),coins:s.reputation.coins,total:s.reputation.total,credit:s.reputation.curveCredit,stats:s.stats})),beforeReload);
 assert.deepEqual(errors,[]);
 console.log('OK: real legacy XP/VIP migration, no demotion or currency minting, current shop preview, one-time NPC/snapshot migration, new gains and offline reload');
}finally{await browser?.close();server.kill()}
