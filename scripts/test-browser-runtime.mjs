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
 // Exercise the real status renderer and production CSS at mobile widths.
 const effectHUD=await page.evaluate(async()=>{
  const host=document.createElement('div');host.className='arena';host.style.cssText='position:fixed;left:0;top:0;width:340px;z-index:-1;pointer-events:none;';
  const p={hp:1000,epicSoul:true,epicStun:true,pctLeech:.25,pctRegen:.029,pctRecoup:.068,epicMirror:true,epicEcho:true,epicPrayer:true,epicReactor:true,epicPhase:true,epicSanctuary:true,epicFate:true,epicCleanse:true,shrineStrike:true,shrineWard:true,shrineDouble:true,myth47:[2,1,1]};
  const b={running:true,p,foe:{...p,pctLeech:.1,pctRegen:.008},h:500,e:500,turn:5,o:{},effects:{fury:2},weaponFx:[{soulHits:2,stunCrits:1,mirrorReady:8,poison:{turns:3,power:4}},{}]};
  document.querySelector('#app').appendChild(host);
  try{
   host.innerHTML='<div class="fighter">'+effectMarkup(b,true)+'</div><div class="vs">VS</div><div class="fighter foe">'+effectMarkup(b,false)+'</div>';
   const tags=[...host.querySelectorAll('.effectTag')],icons=tags.map(e=>e.querySelector('.kwBattleEffectIcon')),badges=tags.map(e=>e.querySelector('.kwEffectCount'));
   const measure=e=>{const r=e.getBoundingClientRect();return [Math.round(r.width),Math.round(r.height)]};
   const counts=badges.map(e=>e.textContent);
   const art=await Promise.all(icons.map(icon=>{const bg=getComputedStyle(icon).backgroundImage;return new Promise(resolve=>{const im=new Image();im.onload=()=>resolve(im.naturalWidth>0);im.onerror=()=>resolve(false);im.src=bg.slice(5,-2);})}));
   const inside=(inner,outer)=>inner.top>=outer.top-1&&inner.bottom<=outer.bottom+1&&inner.left>=outer.left-1&&inner.right<=outer.right+1;
   const layout=[];
   for(const width of [280,340,390])for(const marker of ['', '4']){
    host.style.width=width+'px';host.dataset.kwMarker=marker;
    const arena=host.getBoundingClientRect();
    for(const list of host.querySelectorAll('.fightEffects')){
     const style=getComputedStyle(list),rect=list.getBoundingClientRect(),children=[...list.querySelectorAll('.effectTag')];
     layout.push({width,marker,count:children.length,overflowX:style.overflowX,overflowY:style.overflowY,maxHeight:style.maxHeight,height:list.clientHeight,scrollHeight:list.scrollHeight,allVisible:children.every(tag=>inside(tag.getBoundingClientRect(),rect)&&inside(tag.getBoundingClientRect(),arena)),overlay:children.every(tag=>{const badge=tag.querySelector('.kwEffectCount'),icon=tag.querySelector('.kwBattleEffectIcon'),br=badge.getBoundingClientRect(),ir=icon.getBoundingClientRect();return getComputedStyle(badge).position==='absolute'&&inside(br,ir)&&badge.scrollWidth<=badge.clientWidth+1&&getComputedStyle(badge).backgroundColor==='rgba(12, 9, 16, 0.68)';})});
    }
   }
   host.style.width='340px';delete host.dataset.kwMarker;
   const sizes=tags.map(measure),iconSizes=icons.map(measure);
   // Exercise the real mobile shell's direct-child arena and its height constraint.
   const screen=document.querySelector('#screen'),saved=[...screen.childNodes],oldStyle=host.style.cssText,oldClass=host.className;
   let shell;
   try{
    host.style.cssText='';host.className='arena battleActive';
    for(const fighter of host.querySelectorAll('.fighter'))fighter.insertAdjacentHTML('afterbegin','<div class="fightSpeechSlot"></div><div class="fightart"></div><div class="name">Status test</div><div class="bar"></div><small>100 / 100 LP</small>');
    const log=document.createElement('div');log.className='raidLog';log.innerHTML='<div class="raidLogHead">Log</div><div class="raidRecent raidRecentRunning"></div>';
    screen.replaceChildren(host,log);
    const arena=host.getBoundingClientRect();
    shell={allVisible:tags.every(tag=>inside(tag.getBoundingClientRect(),arena)),lists:[...host.querySelectorAll('.fightEffects')].map(list=>({overflow:getComputedStyle(list).overflowY,maxHeight:getComputedStyle(list).maxHeight,height:list.clientHeight,scrollHeight:list.scrollHeight})),arenaHeight:host.clientHeight,arenaScrollHeight:host.scrollHeight,logAfterArena:log.getBoundingClientRect().top>=arena.bottom-1};
   }finally{
    screen.replaceChildren(...saved);host.style.cssText=oldStyle;host.className=oldClass;document.querySelector('#app').appendChild(host);
   }
   return {shell,count:tags.length,expected:kwBattleEffects(b,true).length+kwBattleEffects(b,false).length,sizes,icons:iconSizes,counts,art,layout,expanded:icons.some(e=>getComputedStyle(e).backgroundImage.includes('combat-effects-expanded.webp'))};
  }finally{host.remove();}
 });
 assert(effectHUD.count>=24&&effectHUD.count===effectHUD.expected&&effectHUD.art.every(Boolean)&&effectHUD.expanded,JSON.stringify(effectHUD));
 assert(effectHUD.sizes.every(r=>r[0]===32&&r[1]===32)&&effectHUD.icons.every(r=>r[0]===30&&r[1]===30),JSON.stringify(effectHUD));
 assert(effectHUD.counts.includes('2')&&effectHUD.counts.includes('3')&&effectHUD.counts.includes('2/3')&&effectHUD.counts.includes('25%')&&effectHUD.counts.includes('2.9%'),JSON.stringify(effectHUD));
 assert(effectHUD.layout.every(r=>r.count>=12&&r.overflowX==='visible'&&r.overflowY==='visible'&&r.maxHeight==='none'&&r.height>=r.scrollHeight-1&&r.allVisible&&r.overlay),JSON.stringify(effectHUD.layout));
 assert(effectHUD.shell.allVisible&&effectHUD.shell.logAfterArena&&effectHUD.shell.arenaHeight>=effectHUD.shell.arenaScrollHeight-1&&effectHUD.shell.lists.every(r=>r.overflow==='visible'&&r.maxHeight==='none'&&r.height>=r.scrollHeight-1),JSON.stringify(effectHUD.shell));
 console.log('OK status HUD: compact sprites, full wrapping, mobile shell contains both fighters and the log without clipped effects');
 // Inventory entry path and fixed action controls; these are functional checks, not visual approval.
 const itemCompareAudit=await page.evaluate(()=>{
  const item=make(0,Math.max(1,s.level),2),old=s.eq[item.slot],saved=s.bag.slice(),prior=sel;
  s.eq[item.slot]=make(0,Math.max(1,s.level),1);
  const equipped=s.eq[item.slot];s.bag.push(item);
  try{
   showItem(item.id);
   const panel=document.querySelector('.kwItemCompare'),footer=panel.querySelector('.kwItemFooter'),swap=panel.querySelector('.kwItemSwap'),close=panel.querySelector('.kwItemClose'),cp=panel.querySelector('.kwItemCP');
   const box=e=>e.getBoundingClientRect(),a=box(swap),b=box(close),style=e=>getComputedStyle(e);
   const sameStyle=['width','height','padding','borderRadius','fontSize','lineHeight','backgroundImage'].every(k=>style(swap)[k]===style(close)[k]);
   const before=box(footer),details=panel.querySelector('.kwCharacterDetails');if(details)details.open=true;
   const after=box(footer),fixed=Math.abs(before.top-after.top)<1&&Math.abs(before.bottom-after.bottom)<1;
   swap.click();const swapped=panel.classList.contains('kwItemSwapped'),unchanged=s.eq[item.slot]===equipped&&sel===item.id;
   const actions=[...footer.querySelectorAll('button')],returnButton=actions.find(e=>e.getAttribute('onclick')?.startsWith('showItem'));
   const result={sameStyle,sameY:Math.abs(a.top-b.top)<1,fixed,swapped,unchanged,actions:actions.length,expectedActions:2+footer.querySelectorAll('.invActions button').length,inventoryActions:!!footer.querySelector('.invActions')&&['inventoryQuantity','inventoryToggleLock'].every(fn=>actions.some(e=>e.getAttribute('onclick')?.startsWith(fn)))&&(s.level<10||actions.some(e=>e.getAttribute('onclick')?.startsWith('sacrifice'))),equip:actions.some(e=>e.getAttribute('onclick')==='equip()'),cp:cp.querySelectorAll('.kwItemCPValues b').length,duplicateStats:[...panel.querySelectorAll('.kwCharacterDelta span')].some(e=>attrs.includes(e.textContent))};
   const mods=panel.querySelector('.kwAffixDetails');mods.querySelector('summary').click();result.open=mods.open;result.affixRows=mods.querySelectorAll('.kwAffixRow').length;result.inlineTiers=!!mods.querySelector('.kwAffixRow .kwStatSource');result.noButtons=!panel.querySelector('.affixOpen');result.noCards=!mods.querySelector('.affixMod');result.priority=panel.querySelector('.kwItemBody').firstElementChild===panel.querySelector('.kwImpactGrid')||!!(panel.querySelector('.kwImpactGrid').compareDocumentPosition(panel.querySelector('.tagline'))&Node.DOCUMENT_POSITION_FOLLOWING);returnButton.click();result.single=!!document.querySelector('.kwItemPanel:not(.kwItemCompare) .invActions')&&!!document.querySelector('.kwItemViewToggle')&&!document.querySelector('.kwExtended');const cpRows=document.querySelectorAll('.kwItemTop .cpCompare b'),delta=cpDelta(item);result.singleDelta=cpRows.length===2&&cpRows[1].textContent===kwItemSigned(delta)+' CP'&&cpRows[1].classList.contains(delta>0?'gain':delta<0?'loss':'even');
   document.querySelector('.kwItemViewToggle').click();result.back=!!document.querySelector('.kwItemCompare .invActions')&&sel===item.id;
   s.eq[item.slot]=null;showItem(item.id);result.emptySlot=!!document.querySelector('.kwItemPanel:not(.kwItemCompare)')&&!document.querySelector('.kwItemViewToggle');
   return result;
  }finally{s.eq[item.slot]=old;s.bag=saved;closeItem();sel=prior}
 });
 assert(itemCompareAudit.sameStyle&&itemCompareAudit.sameY&&itemCompareAudit.fixed&&itemCompareAudit.swapped&&itemCompareAudit.unchanged&&itemCompareAudit.equip&&itemCompareAudit.single&&itemCompareAudit.emptySlot&&!itemCompareAudit.duplicateStats);
 assert.equal(itemCompareAudit.actions,itemCompareAudit.expectedActions);assert(itemCompareAudit.inventoryActions&&itemCompareAudit.back);assert.equal(itemCompareAudit.cp,2);assert(itemCompareAudit.affixRows>0&&itemCompareAudit.inlineTiers&&itemCompareAudit.open&&itemCompareAudit.noButtons&&itemCompareAudit.noCards&&itemCompareAudit.priority&&itemCompareAudit.singleDelta);
 // Set comparison must show the eligible post-swap count without mutating equipment.
 const setPreviewAudit=await page.evaluate(()=>{
  const backup={eq:s.eq,bag:s.bag,level:s.level,sel};
  try{
   s.level=70;s.eq=Array(8).fill(null);s.bag=[];
   const base=slot=>catalog.findIndex(x=>x[1]===slot);
   const item=slot=>{const x=make(base(slot),65,4);x.set47=0;delete x.myth47;return x};
   s.eq[0]=item(0);s.eq[1]=make(base(1),65,4);
   const candidate=item(1);s.bag.push(candidate);
   const state=JSON.stringify(s.eq);
   showItem(candidate.id);
   const next=$('modal').querySelector('.kwItemSpecialNew .kw47SetBox');
   const count=next?.querySelector('b')?.textContent.endsWith('2/8');
   const milestone=next?.querySelector('div.on')?.textContent.includes('2/8');
   const unchanged=JSON.stringify(s.eq)===state;
   s.eq[1]=item(1);candidate.set47=1;showItem(candidate.id);
   const old=$('modal').querySelector('.kwItemSpecialOld .kw47SetBox');
   const changed=$('modal').querySelector('.kwItemSpecialNew .kw47SetBox');
   return {count,milestone,unchanged,oldCount:old?.querySelector('b')?.textContent.endsWith('2/8'),newCount:changed?.querySelector('b')?.textContent.endsWith('1/8')};
  }finally{s.eq=backup.eq;s.bag=backup.bag;s.level=backup.level;closeItem();sel=backup.sel}
 });
 assert.deepEqual(setPreviewAudit,{count:true,milestone:true,unchanged:true,oldCount:true,newCount:true});
 console.log('OK projected set milestones without equipment mutation');
 // Verify orientation in actual computed browser styles, including companion exception.
 const portraitOrientation=await page.evaluate(()=>{
  const arena=document.createElement('div');arena.className='arena';
  arena.innerHTML='<div class="fighter"><button class="fightart"><img></button></div><div class="fighter foe"><button class="fightart kwFxAttack"><img class="kwPortraitMirror"></button><div class="kwRedCompanion"><div class="kwDembeArt"><img></div></div></div>';
  document.querySelector('#screen').appendChild(arena);
  const [hero,foe,dembe]=arena.querySelectorAll('img'),read=e=>getComputedStyle(e).scale,dir=getComputedStyle(foe).getPropertyValue('--kw-lunge-dir').trim(),frame=read(foe.parentElement);
  const result={hero:read(hero),foe:read(foe),dembe:read(dembe),frame,dir};arena.remove();return result;
 });
 assert.equal(portraitOrientation.foe,'-1 1');assert.equal(portraitOrientation.hero,'none');assert.equal(portraitOrientation.dembe,'none');assert.equal(portraitOrientation.frame,'none');assert.equal(portraitOrientation.dir,'1');
 console.log('OK mirrored enemy portrait, unmirrored Dembe and frame');
 // Both speakers share one unchanged bubble; align its pointer to the real portrait.
 const tailAudit=await page.evaluate(()=>{
  const fixture=document.createElement('div');fixture.className='arena';
  fixture.innerHTML='<div class="fighter foe"><div class="fightSpeechSlot"><div class="kwSpeech fightSpeech" data-speaker="red" style="width:210px">Dialogue</div></div><div class="fightPortraitRow"><div class="fightart" style="width:80px;height:80px"></div><div class="kwDembeArt" style="width:70px;height:80px"></div></div></div>';
  fixture.style.cssText='position:fixed;left:10px;top:10px;width:340px;display:block;z-index:9999';document.querySelector('#screen').append(fixture);
  const bubble=fixture.querySelector('.fightSpeech'),red=fixture.querySelector('.fightart'),dembe=fixture.querySelector('.kwDembeArt');
  const read=target=>{kwSyncFightSpeechTails(fixture);const b=bubble.getBoundingClientRect(),p=target.getBoundingClientRect(),x=parseFloat(bubble.style.getPropertyValue('--kw-speech-tail-x'));return {x,expected:Math.min(b.width-8,Math.max(8,p.left+p.width/2-b.left)),width:b.width,left:b.left,top:b.top}};
  const a=read(red);bubble.dataset.speaker='dembe';const d=read(dembe);fixture.remove();return {a,d};
 });
 assert(Math.abs(tailAudit.a.x-tailAudit.a.expected)<1);assert(Math.abs(tailAudit.d.x-tailAudit.d.expected)<1);assert(tailAudit.d.x>tailAudit.a.x);assert.equal(tailAudit.a.width,tailAudit.d.width);assert.equal(tailAudit.a.left,tailAudit.d.left);assert.equal(tailAudit.a.top,tailAudit.d.top);console.log('OK unchanged Red/Dembe bubble with portrait-aligned pointer');
 // Identical card face geometry even for long localized descriptions.
 const cardAudit=await page.evaluate(()=>{
  const portal=document.createElement('div');portal.className='kwVipCardPortal';portal.style.cssText='left:0;top:0;width:340px;height:250px;--kw-center:170px;--kw-card-width:125px;--kw-card-height:264px';document.body.append(portal);
  const measure=(title,summary)=>{portal.innerHTML='<div class="kwVipEventBanner"><div class="kwVipEventFace"><img class="kwVipEventArt"></div><div class="kwVipEventCaption"><b class="kwVipEventTitle"></b><div class="kwVipEventSubtitle"></div><small class="kwVipEventDuration">5 Runden</small></div></div>';portal.querySelector('.kwVipEventTitle').textContent=title;portal.querySelector('.kwVipEventSubtitle').textContent=summary;const f=portal.querySelector('.kwVipEventFace').getBoundingClientRect(),c=portal.querySelector('.kwVipEventCaption').getBoundingClientRect();return [f.width,f.height,c.height,getComputedStyle(portal.querySelector('.kwVipEventTitle')).fontSize]};
  const a=measure('Plan B','Schutz'),b=measure('Der Marker · Konvergenz','Проклятие · эхо · стазис — '+ 'Test '.repeat(30));portal.remove();return {a,b};
 });assert.deepEqual(cardAudit.a,cardAudit.b);assert.equal(cardAudit.a[2],64);console.log('OK fixed VIP card artwork and title sizing');

 const facingAudit=await page.evaluate(()=>{
  const assets=[...new Set([...enemyImages,...Object.values(bossIdentityArt),...PROFILE_AVATARS,portrait,battlePortrait({vip:true,vipId:200})])];
  const missing=assets.filter(src=>!Object.hasOwn(KW_COMBAT_PORTRAIT_FACING,kwCombatPortraitKey(src)));
  return {missing,reviewed:Object.keys(KW_COMBAT_PORTRAIT_FACING).length,goat:kwCombatPortraitMirror('./assets/portraits/kozio-ek-mit-uhrwerk.webp?v=1'),dembe:kwCombatPortraitMirror('./assets/portraits/demba-zuno.webp'),right:kwCombatPortraitMirror('./assets/portraits/ratten-ruediger-meister-der-nebenkosten.webp?v=1'),left:kwCombatPortraitMirror('./assets/raw/images/kw_horror26_enemy_00.webp'),front:kwCombatPortraitMirror('./assets/portraits/eule-espresso-dritte-nachtschicht.webp'),unknown:kwCombatPortraitMirror('./assets/new.webp')};
 });
 assert.deepEqual(facingAudit.missing,[],'Every combat portrait must have a reviewed facing entry');
 assert(facingAudit.reviewed>=404,'Portrait review must include the complete existing roster and Momo');assert(facingAudit.right);assert(!facingAudit.goat&&!facingAudit.dembe&&!facingAudit.left&&!facingAudit.front&&!facingAudit.unknown);
 console.log('OK full combat portrait facing audit',facingAudit.reviewed);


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
 // Only unlocked banners are selectable; the default Classic banner is free.
 const nameplateQA=await page.evaluate(()=>{
  const before=s.premium,original=kwNameplateStyle(),renames=activeProfile.renames52||0,results=[];
  for(const k of KW_NAMEPLATE_STYLES){
   profileEdit52();const choices=$('modal').querySelectorAll('[data-nameplate]').length;
   kwChooseNameplate(k);const ok=submitEdit52();
   const plate=$('screen').querySelector('.heroName .kwNameplate'+k),fx=plate&&getComputedStyle(plate,'::after');
   const expected={Classic:'kwNameplateEmber',Royal:'kwNameplateGold',Neon:'kwNameplateArc'}[k];
   results.push(ok&&choices===KW_NAMEPLATE_STYLES.length&&!!plate&&fx.animationName===expected&&JSON.parse(localStorage.getItem(PROFILE_STORE)).find(p=>p.id===activeProfile.id)?.nameplate===k);
  }
  profileEdit52();kwChooseNameplate(original);submitEdit52();
  return results.every(Boolean)&&s.premium===before&&(activeProfile.renames52||0)===renames;
 });
 assert(nameplateQA,'Profile nameplate selection persists free of charge');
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
 assert.equal(await page.locator('.hero .gearpair').count(),8);



 // Exercise actual socket insertion, inventory transfer through equip and the projected CP.
 const cpSocketQa=await page.evaluate(()=>{
  const backup=JSON.parse(JSON.stringify(s)),previous=page;
  try{
   go('Held');const slotId=1,base=catalog.findIndex(x=>x[1]===slotId),old=make(base,60,2);
   s.eq[slotId]=old;s.bag=[];const item=make(base,60,3);item.sockets=[null];s.bag.push(item);
   const gem='gem:emerald:10',stock=gemStashCount(gem),attr=item.v[1];
   const before=combatPower();const added=addMaterial(gem,1)===1;
   const socketed=socketGem(item.id,0,gem)&&item.v[1]===attr+gemPower(10)&&gemStashCount(gem)===stock&&item.sockets[0]===gem;
   showItem(item.id,true);const delta=cpDelta(item),projected=before+delta;
   const display=$('modal').querySelector('.kwItemCPValues div:last-child b')?.textContent===kwItemNumber(projected)+' CP';
   equip();const actual=combatPower()===projected&&s.eq[slotId].id===item.id;
   const blocked=make(base,s.level+1000,3);s.bag.push(blocked);showItem(blocked.id,true);
   const unavailable=!kwCanEquip(blocked,s.level)&&$('modal').querySelector('.kwItemCPValues div:last-child b')?.textContent==='—'&&$('modal').querySelector('button[onclick="equip()"]').disabled;
   return {added,socketed:!!socketed,display,actual,unavailable};
  }finally{closeItem();s=backup;go(previous);save();render()}
 });
 assert.deepEqual(cpSocketQa,{added:true,socketed:true,display:true,actual:true,unavailable:true});
 console.log('OK actual socket insertion and equip CP prediction, blocked item preview');

 // Merchant preserves stock and price actions; crystal packs use the 1-Gold testing price.
 const shopQa=await page.evaluate(()=>{
  const backup=JSON.parse(JSON.stringify(s)),previous=page;
  try{
   go('Händler');
   const stock=JSON.stringify(s.shop),gold=s.gold,premium=s.premium,screen=$('screen'),cards=[...screen.querySelectorAll('.kwMerchantCard')];
   const six=cards.length===6&&screen.querySelectorAll('.shopgrid').length===1&&cards.every(x=>x.querySelector('.kwOfferQuality')&&x.querySelector('.kwOfferName'));
   const route=cards.every((x,k)=>x.querySelector('.kwOfferPrice').getAttribute('onclick')==='shopDetail('+k+')');
   const header=screen.querySelector('.kwMerchantHeader'),portrait=header.querySelector('.kwMerchantPortrait'),identity=header.querySelector('.kwMerchantIdentity');
   const sub=$('npcSubtitle'),oldText=sub.textContent,oldHidden=sub.hidden;
   let merchantPortrait=false,merchantSpeech=false;
   try{
    sub.hidden=false;sub.textContent='KURWA SUPPLIES · Test dialogue with enough words to exercise wrapping.';
    header.querySelectorAll('.npcSpeech').forEach(x=>x.remove());world45Dialogues($('app'));
    const bubble=header.querySelector('.npcSpeech'),p=portrait.getBoundingClientRect(),h=header.getBoundingClientRect(),i=identity.getBoundingClientRect(),b=bubble?.getBoundingClientRect();
    merchantPortrait=getComputedStyle(portrait).objectFit==='contain'&&p.width>0&&p.height>0&&Math.abs(p.width-p.height)<2;
    merchantSpeech=!!b&&b.width>0&&b.height>0&&b.left>=p.right-1&&b.right<=h.right+1&&b.bottom<=h.bottom+1&&(b.top>=i.bottom-1||b.left>=i.right-1);
   }finally{sub.textContent=oldText;sub.hidden=oldHidden;header.querySelectorAll('.npcSpeech').forEach(x=>x.remove());header.classList.remove('dialogueAnchor')}
   const box=screen.querySelector('.shopgrid').getBoundingClientRect(),layout=cards.every(x=>{const r=x.getBoundingClientRect(),art=x.querySelector('.slot').getBoundingClientRect();return r.width>0&&r.height>0&&art.height>0&&r.bottom<=box.bottom+2});
   cards[0].querySelector('.kwOfferPrice').click();
   const detail=!$('modal').hidden&&JSON.stringify(s.shop)===stock&&s.gold===gold&&s.premium===premium;
   closeItem();go('Kristallshop');const packs=[...screen.querySelectorAll('.kwCrystalPack')];
   const grid=screen.querySelector('.kwCrystalPacks'),columns=getComputedStyle(grid).gridTemplateColumns.split(' ').length;
   const boxGrid=grid.getBoundingClientRect(),cardsFit=packs.every(x=>{const r=x.getBoundingClientRect();return r.width>0&&r.left>=boxGrid.left-1&&r.right<=boxGrid.right+1&&x.scrollWidth<=x.clientWidth+2});
   const preview=columns===3&&cardsFit&&packs.length===6&&packs.length===PREMIUM_PACKS.length&&packs.every((x,k)=>{const button=x.querySelector('button');return x.querySelector('b').textContent.includes(fmt(PREMIUM_PACKS[k]))&&button.getAttribute('onclick')==='premiumPurchase('+k+')'&&button.textContent.includes('1 Gold')&&button.disabled===(s.gold<1)&&x.querySelector('.kwCrystalTile'+k+' img')})&&packs.every((x,k)=>x.querySelector('.kwCrystalRCReward b')?.textContent==='RC +'+fmt(premiumRcBonus(PREMIUM_PACKS[k]))&&x.querySelector('.kwCrystalVIPPreview')?.textContent.includes('VIP-Rang nach Kauf'))&&!!screen.querySelector('.kwCrystalBack')&&!screen.querySelector('.kwCrystalBack>button')&&!screen.querySelector('.kwCrystalNotice')&&!screen.textContent.includes('Private Testing Phase')&&!screen.textContent.includes('Mehr Kristalle · Mehr Power · Mehr Erfolg')&&!!screen.querySelector('.kwCrystalHeroArt img')&&!!screen.querySelector('.kwCrystalCity img')&&screen.querySelectorAll('.kwCrystalBenefits>div').length===3&&screen.querySelectorAll('.kwCrystalSticker').length===3;
   return {six,route,layout,detail,preview,merchantPortrait,merchantSpeech,unchanged:s.gold===gold&&s.premium===premium};
  }finally{closeItem();s=backup;go(previous);save();render()}
 });
 assert.deepEqual(shopQa,{six:true,route:true,layout:true,detail:true,preview:true,merchantPortrait:true,merchantSpeech:true,unchanged:true});
 console.log('OK merchant six slots, details, unchanged stock and 1-Gold crystal test purchases');

 // Exercise the new task tabs and manual login on the real offline runtime.
 const objectivesQa=await page.evaluate(()=>{
  const backup={reputation:s.reputation,activities:s.activities62?JSON.parse(JSON.stringify(s.activities62)):null,tab:kwBoardTab,page};
  try{
   delete s.reputation;go('Held');render();
   const badge=$('screen').querySelector('.kwRepBadge'),xp=$('screen').querySelector('.heroXp');
   const a=badge.getBoundingClientRect(),b=xp.getBoundingClientRect();
   const portrait=badge.closest('.heroart').getBoundingClientRect();const badgeVisible=a.width>0&&a.height>0&&a.bottom<=b.top+2&&a.left>=portrait.left&&a.left-portrait.left<3&&Math.abs(a.right-portrait.right)<3&&!!badge.querySelector('.kwRCCoin');
   const art=badge.closest('.heroart').querySelector('.portrait51'),rect=el=>{const r=el.getBoundingClientRect();return [r.x,r.y,r.width,r.height]};
   const artBefore=rect(art),artBox=art.getBoundingClientRect(),overlay=getComputedStyle(badge).position==='absolute'&&a.top<artBox.bottom&&a.top>=artBox.top;
   badge.style.display='none';const stablePortrait=JSON.stringify(artBefore)===JSON.stringify(rect(art));badge.style.display='';
   badge.click();
   const noAuto=s.reputation===undefined&&$('modal').querySelector('.kwRepPanel');
   $('modal').querySelector('button[onclick="kwReputationPreview(1)"]').click();
   const previewNext=$('modal').textContent.includes('VIP-Rang 2/20');
   $('modal').querySelector('button[onclick="kwReputationPreview(-1)"]').click();
   const previewCurrent=$('modal').textContent.includes('VIP-Rang 1/20');
   $('modal').querySelector('button[onclick="kwReputationClaim()"]').click();
   const claimed=s.reputation?.coins===5&&s.reputation.total===5&&$('modal').querySelector('button[onclick="kwReputationClaim()"]').disabled;
   const persisted=JSON.parse(localStorage.getItem(key)).reputation?.coins===5;
   closeItem();go('SchwarzesBrett');kwBoardSetTab('daily');
   const daily=$('screen').querySelectorAll('.kwTaskCard').length===kwBoardTasks().length+kwObjectiveTasks('daily').length;
   kwBoardSetTab('weekly');
   const weekly=$('screen').querySelectorAll('.kwTaskCard').length===kwObjectiveTasks('weekly').length&&[...$('screen').querySelectorAll('.kwTaskCard')].every(x=>x.querySelectorAll('.kwTaskProgress').length>=2);
   kwBoardSetTab('login');const login=$('screen').querySelector('button[onclick="kwReputationClaim()"]').disabled;
   return {badgeVisible,overlay,stablePortrait,noAuto:!!noAuto,previewNext,previewCurrent,claimed,persisted,daily,weekly,login};
  }finally{
   closeItem();if(backup.reputation===undefined)delete s.reputation;else s.reputation=backup.reputation;
   if(backup.activities===null)delete s.activities62;else s.activities62=backup.activities;
   kwBoardTab=backup.tab;go(backup.page);save();render();
  }
 });
 assert.deepEqual(objectivesQa,{badgeVisible:true,overlay:true,stablePortrait:true,noAuto:true,previewNext:true,previewCurrent:true,claimed:true,persisted:true,daily:true,weekly:true,login:true});
 console.log('OK task tabs, portrait reputation, manual login and offline persistence');


 // Market presentation: stable stock and real filters on the production DOM.
 const marketQa=await page.evaluate(()=>{
  const backup=JSON.parse(JSON.stringify(s)),previous=page,filter=kwMarketFilter,originalDay=kwActivityDay;
  try{
   let stockDay=originalDay();while(!kwMarketOffers(stockDay).some(o=>!o.retired&&o.method==='cash'))stockDay++;kwActivityDay=()=>stockDay;
   s.level=Math.max(40,s.level);go('Schwarzmarkt');kwMarketSetFilter('all');
   const screen=$('screen'),m=kwActivityState().market,offers=kwMarketOffers(m.day),count=screen.querySelectorAll('.kwMarketOffer').length;
   const hidden=getComputedStyle(screen.querySelector('h2')).display==='none';
   const before=JSON.stringify(s.reputation),gold=s.gold,premium=s.premium;
   const filtered=['cash','material','rc','crystal'].every(method=>{kwMarketSetFilter(method);return screen.querySelectorAll('.kwMarketOffer').length===Math.max(1,offers.filter(o=>!o.retired&&o.method===method).length)});
   const stale=!kwMarketTrade(0,m.day-1);const staleUnchanged=JSON.stringify(s.reputation)===before&&s.gold===gold&&s.premium===premium;
   kwMarketSetFilter('all');s.gold=Math.max(s.gold,1000000000);const listBefore=screen.querySelector('.kwMarketList');listBefore.scrollTop=listBefore.scrollHeight;const savedScroll=listBefore.scrollTop;const cashIndex=offers.findIndex((o,i)=>o.method==='cash'&&kwMarketCanBuy(o,m,i));const scrollTrade=cashIndex>=0&&kwMarketTrade(cashIndex,m.day);const scrollAfter=screen.querySelector('.kwMarketList')?.scrollTop??-1;const scrollPreserved=scrollTrade&&scrollAfter===savedScroll;
   go('SchwarzesBrett');kwBoardSetTab('daily');const boardHidden=getComputedStyle(screen.querySelector('h2')).display==='none'&&!!screen.querySelector('.kwTaskIcon');
   kwBoardSetTab('login');const sprite=screen.querySelectorAll('.kwRCCoin').length===2;
   go('Kristallshop');const crystalHidden=getComputedStyle(screen.querySelector('h2')).display==='none'&&screen.querySelectorAll('.kwCrystalPack').length===PREMIUM_PACKS.length&&[...screen.querySelectorAll('.kwCrystalPack')].every((x,k)=>x.querySelectorAll('.kwCrystalArt img').length===1&&x.querySelector('button').getAttribute('onclick')==='premiumPurchase('+k+')'&&x.querySelector('button').textContent.includes('1 Gold')&&x.querySelector('button').disabled===(s.gold<1));
   go('Mehr');const settingsFooterRemoved=!screen.textContent.includes('Offline · v0.55 Local')&&!screen.textContent.includes('Spielstand gespeichert')&&!screen.textContent.includes('Speichern im Browser nicht möglich')&&!!screen.querySelector('.settings51Danger button');
   return {count:count===offers.filter(o=>!o.retired).length&&count>=4&&offers.filter(o=>!o.retired).every(o=>!gemData(o.key)),hidden,filtered,stale,scrollPreserved,boardHidden,sprite,crystalHidden,settingsFooterRemoved,unchanged:staleUnchanged};
  }finally{s=backup;kwActivityDay=originalDay;kwMarketFilter=filter;kwBoardTab='daily';go(previous);save();render()}
 });
 assert.deepEqual(marketQa,{count:true,hidden:true,filtered:true,stale:true,scrollPreserved:true,boardHidden:true,sprite:true,crystalHidden:true,settingsFooterRemoved:true,unchanged:true});
 console.log('OK scoped market filters, hidden headings, RC sprite and crystal test-purchase entry points');

 // Run the real production markup and filters after the warm offline restart.
 const codexQa=await page.evaluate(async()=>{
  const backup={lang:s.lang,page,tab:codexTab,index:codexPage,filter:codexFilter,codex:JSON.parse(JSON.stringify(s.codex)),activities:JSON.parse(JSON.stringify(s.activities62||null))};
  const e=foeCatalog.find(x=>x.key.startsWith('mob:')&&codexPortrait(x).includes('#kw-foe-v')),index=foeCatalog.indexOf(e);
  const title={de:'Chronik der fragwürdigen Taten',en:'Chronicle of questionable deeds',ru:'Хроника сомнительных деяний'};
  const discovered={de:'Entdeckt',en:'Discovered',ru:'Открыто'};
  const results=[],names=[];
  const frame=()=>new Promise(resolve=>requestAnimationFrame(()=>requestAnimationFrame(resolve)));
  try{
   for(const lang of ['de','en','ru']){
    window.setLang(lang);s.codex.foes[e.key]=true;codexTab='foes';codexFilter=false;codexPage=Math.floor(index/12);go('Kodex');render();await frame();
    const card=[...$('screen').querySelectorAll('.codexEntry')].find(x=>x.getAttribute('onclick')==="codexDetail('foes',"+index+")");
    const art=card.querySelector('img');await art.decode();
    const known=art.naturalWidth>0&&art.getAttribute('src')===codexPortrait(e)&&getComputedStyle(art).filter.includes('sepia');
    const listTitle=$('screen').querySelector('.codexTop b').textContent===title[lang];
    names.push(kwCodexLocalName(foeCatalog[0]));
    card.click();await frame();
    const detail=$('modal').querySelector('.codexBig');await detail.decode();
    const consistent=detail.getAttribute('src')===art.getAttribute('src')&&$('modal').textContent.includes(discovered[lang])&&getComputedStyle(detail).filter.includes('sepia');
    closeItem();delete s.codex.foes[e.key];render();await frame();
    const hidden=[...$('screen').querySelectorAll('.codexEntry')].find(x=>x.getAttribute('onclick')==="codexDetail('foes',"+index+")").querySelector('img');
    const concealed=getComputedStyle(hidden).filter.includes('grayscale')&&!getComputedStyle(hidden).filter.includes('sepia');
    const activities=[];
    for(const id of ['Schrottplatz','Kristallmine','SchwarzesBrett','Schwarzmarkt']){
     go(id);await frame();const label=hubLabel(...KW_ACTIVITY_NAMES[id]),screen=$('screen');
     activities.push(screen.querySelector('h2')?.textContent===label&&(['Kristallmine','SchwarzesBrett','Schwarzmarkt'].includes(id)?getComputedStyle(screen.querySelector('h2')).display==='none':getComputedStyle(screen.querySelector('h2')).display!=='none')&&![...screen.querySelectorAll('h3')].some(h=>h.textContent===label));
    }
    results.push({lang,known,listTitle,consistent,concealed,activities});
   }
   const fixture={tower:0,codex:{foes:{'mob:0':true}}};kwSyncTowerCodex(fixture,1);kwSyncTowerCodex(fixture,2);
   return {results,localized:new Set(names).size===3,milestones:fixture.codex.foes};
  }finally{
   closeItem();s.codex=backup.codex;if(backup.activities===null)delete s.activities62;else s.activities62=backup.activities;
   if(s.lang!==backup.lang)window.setLang(backup.lang);codexTab=backup.tab;codexPage=backup.index;codexFilter=backup.filter;go(backup.page);render();
  }
 });
 assert(codexQa.localized);assert.deepEqual(codexQa.milestones,{'mob:0':true,'tower:0':true,'tower:1':true});
 for(const row of codexQa.results)assert(row.known&&row.listTitle&&row.consistent&&row.concealed&&row.activities.every(Boolean),JSON.stringify(row));
 console.log('OK offline codex portrait variant, detail, concealment, DE/EN/RU and single activity headings');


 // Attribute swipe selects only; tap/hold uses the existing per-point escalating prices.
 const trainBefore=await page.evaluate(()=>{
  const backup={gold:s.gold,stats:s.stats.slice(),training:s.training?.slice(),trainingPurchases:s.trainingPurchases?.slice()};
  window.__kwTrainTestBackup=backup;s.gold=1000000000;kwTrainModes.fill(0);render();
  return {stat:s.stats[0],gold:s.gold};
 });
 try{
  const button=page.locator('.statUpgrade').first();
  const swipe=async dir=>{const b=await button.boundingBox();const x=b.x+b.width/2,y=b.y+b.height/2;await page.mouse.move(x,y);await page.mouse.down();await page.mouse.move(x+dir*36,y,{steps:4});await page.mouse.up()};
  await swipe(-1);assert.equal(await button.locator('span').textContent(),'+5');
  await swipe(-1);assert.equal(await button.locator('span').textContent(),'+10');
  await swipe(-1);assert.equal(await button.locator('span').textContent(),'+100');
  await swipe(-1);assert.equal(await button.locator('span').textContent(),'+Max');
  await swipe(1);await swipe(1);await swipe(1);assert.equal(await button.locator('span').textContent(),'+5');
  assert.equal(await page.evaluate(()=>s.stats[0]),trainBefore.stat);
  const quote=await page.evaluate(()=>kwTrainQuote(0,5));
  const b=await button.boundingBox();await page.touchscreen.tap(b.x+b.width/2,b.y+b.height/2);
  assert.equal(await page.evaluate(()=>s.stats[0]),trainBefore.stat+5);
  assert.equal(await page.evaluate(()=>s.gold),trainBefore.gold-quote.cost);
  await swipe(1);assert.equal(await button.locator('span').textContent(),'+1');
  const h=await button.boundingBox();await page.mouse.move(h.x+h.width/2,h.y+h.height/2);await page.mouse.down();await page.waitForTimeout(1000);await page.mouse.up();
  const held=await page.evaluate(()=>s.stats[0]);assert(held>=trainBefore.stat+7,'Hold must repeat after 400ms even when render replaces the button');
  await page.waitForTimeout(300);assert.equal(await page.evaluate(()=>s.stats[0]),held,'Release must stop all repeats');
  const stashAudit=await page.evaluate(()=>{
   const oldBag=s.bag,oldPage=page,oldSide=warehouseSide,oldWarehousePage=warehousePage;
   try{s.bag=[make(0,Math.max(1,s.level),2)];page='Lagerhalle';warehouseSide='bag';warehousePage=0;render();
    const cells=[...document.querySelectorAll('.hqInventoryCell')],boxes=cells.map(c=>c.querySelector('.slot').getBoundingClientRect());
    return {count:cells.length,uniform:boxes.length===12&&boxes.every((r,i)=>Math.abs(r.width-boxes[0].width)<1&&Math.abs(r.height-boxes[0].height)<1&&Math.abs(r.top-boxes[Math.floor(i/4)*4].top)<1)};
   }finally{s.bag=oldBag;page=oldPage;warehouseSide=oldSide;warehousePage=oldWarehousePage;render()}
  });
  assert.equal(stashAudit.count,12);assert(stashAudit.uniform,'Occupied and empty stash slots must align in each row');
 }finally{await page.evaluate(()=>{const q=window.__kwTrainTestBackup;s.gold=q.gold;s.stats=q.stats;s.training=q.training;s.trainingPurchases=q.trainingPurchases;kwTrainModes.fill(0);delete window.__kwTrainTestBackup;render()})}
 console.log('OK training swipe, touch purchase, accelerated hold/release, and stash alignment');
 // Verify the whole motor pool grid across vehicles, ownership, upgrades and languages.
 const fleetViewport=page.viewportSize();
 try{
  for(const viewport of [{width:360,height:640},{width:390,height:844},{width:412,height:915},{width:844,height:390}]){
   await page.setViewportSize(viewport);
   const audit=await page.evaluate(async()=>{
    const previous=page,language=s.lang,backup=JSON.parse(JSON.stringify(s.fleet)),vehicle=s.vehicle,owned=s.vehiclesOwned.slice();
    const results=[];
    try{
     page='Fuhrpark';
     for(const lang of ['de','en','ru']){
      s.lang=lang;
      for(const state of ['active','rented','unavailable']){
       for(let i=0;i<5;i++){
        s.fleet.until=Array.from({length:5},(_,k)=>state==='unavailable'&&k===i?0:Date.now()+86400000);
        s.fleet.levels=Array.from({length:5},(_,k)=>k===i&&state==='rented'?100:0);
        s.fleet.job=null;s.vehicle=state==='active'?i:(i+1)%5;
        browseRide(i);render();
        await new Promise(resolve=>requestAnimationFrame(()=>requestAnimationFrame(resolve)));
        const screen=document.querySelector('#screen'),card=screen.querySelector('.fleetCard');
        screen.scrollTop=0;card.querySelector('.fleetDesc').scrollTop=0;
        const art=card.querySelector('.fleetArt>img');
        await art.decode();
        const rect=e=>{const r=e.getBoundingClientRect();return [r.x,r.y,r.width,r.height].map(n=>Math.round(n*10)/10)};
        const one=sel=>rect(screen.querySelector(sel)),many=sel=>Array.from(screen.querySelectorAll(sel),rect);
        results.push({lang,state,i,loaded:art.naturalWidth>0&&art.naturalHeight>0,fit:getComputedStyle(art).objectFit,
         geometry:{card:rect(card),art:one('.fleetArt'),image:rect(art),title:one('.fleetCard>h3'),desc:one('.fleetDesc'),clock:one('#contractLeft'),bonuses:one('.fleetBonuses'),stats:many('.fleetBonuses>div'),info:many('.fleetBonusInfo'),values:many('.fleetBonusInfo>b'),picker:many('.fleetPicker>button'),actions:many('.fleetButtons>button'),select:one('.fleetSelect')}});
       }
      }
     }
     return results;
    }finally{s.fleet=backup;s.vehicle=vehicle;s.vehiclesOwned=owned;s.lang=language;page=previous;render()}
   });
   assert.equal(audit.length,45);
   const baseline=audit[0].geometry;
   assert(baseline.art[2]>0&&baseline.art[3]>0,'Fleet artwork must remain visible');
   assert.equal(baseline.stats.length,6);assert.equal(baseline.picker.length,5);assert.equal(baseline.actions.length,2);
   for(const entry of audit){
    assert(entry.loaded&&entry.fit==='cover','Fleet art must decode and fill the same frame');
    assert.deepEqual(entry.geometry,baseline,'Fleet geometry shifted: '+JSON.stringify({viewport,lang:entry.lang,state:entry.state,vehicle:entry.i}));
   }
  }
 }finally{await page.setViewportSize(fleetViewport)}
 console.log('OK fleet: fixed art, six cells, picker and action geometry across four viewports, all vehicles, languages and contract states');
 // Combat-log preferences must combine, survive a new battle and update both views.
 const logAudit=await page.evaluate(()=>{
  const prior=battle,stored=localStorage.getItem(KW_LOG_PREF);
  const el=document.createElement('div');el.innerHTML='<div class="kwFightLogTabs"></div><div class="raidRecent" style="height:25px;overflow:auto"></div>';document.querySelector('#app').append(el);
  try{
   localStorage.removeItem(KW_LOG_PREF);battle={turn:2,h:100,e:200,records:[]};world45BattleLog(battle,'Start');battle.h=80;world45BattleLog(battle,'Attack','critical',false,{group:'combat'});battle.h=90;world45BattleLog(battle,'Heal','healing');world45BattleLog(battle,'Dialog','speech');world45BattleLog(battle,'Effect','buff');
   el.querySelector('.kwFightLogTabs').outerHTML=kwFightLogTabs(battle);const recent=el.querySelector('.raidRecent');recent.dataset.logFilter=kwFightLogFilter(battle).join(' ');recent.innerHTML=battle.records.map(logRow).join('');
   kwFightLogSetFilter('combat');kwFightLogSetFilter('effects');
   const groups=[...recent.querySelectorAll('.raidLine')].filter(n=>getComputedStyle(n).display!=='none').map(n=>n.dataset.logGroup);
   const pressed=[...el.querySelectorAll('[aria-pressed="true"]')].map(n=>n.dataset.logTab);
   const persisted=kwFightLogFilter({}),noHP=battle.records.every(r=>!('hp' in r))&&!recent.querySelector('.kwLogHP');
   const exactBottom=kwFightLogAtEnd({scrollTop:100,scrollHeight:125,clientHeight:25}),onePixelUp=!kwFightLogAtEnd({scrollTop:99,scrollHeight:125,clientHeight:25}),fractionUp=!kwFightLogAtEnd({scrollTop:99.5,scrollHeight:125,clientHeight:25});
   kwFightLogSetFilter('effects');const removed=kwFightLogFilter(battle);
   kwFightLogSetFilter('all');const all=kwFightLogFilter(battle);
   return {groups,pressed,persisted,noHP,exactBottom,onePixelUp,fractionUp,removed,all};
  }finally{battle=prior;el.remove();if(stored===null)localStorage.removeItem(KW_LOG_PREF);else localStorage.setItem(KW_LOG_PREF,stored)}
 });
 assert.deepEqual(logAudit.groups,['combat','combat','effects']);assert.deepEqual(logAudit.pressed,['combat','effects']);assert.deepEqual(logAudit.persisted,['combat','effects']);assert(logAudit.noHP&&logAudit.exactBottom&&logAudit.onePixelUp&&logAudit.fractionUp);assert.deepEqual(logAudit.removed,['combat']);assert.equal(logAudit.all.length,4);
 console.log('OK combat-log multi-select, persistent preferences, categories, exact bottom and no HP snapshots');
 const fleetRules=await page.evaluate(()=>{
  const t=window.kwFleetTest,at=l=>({fleet:{levels:Array(5).fill(l)}}),base=Array.from({length:5},(_,i)=>t.rideStats(i,at(0))),max=Array.from({length:5},(_,i)=>t.rideStats(i,at(100)));
  return {base:base.map(r=>[r.speed,r.energy,r.xp,r.gold,r.drop,r.gems]),max:max.map(r=>[r.speed,r.energy,r.xp,r.gold,r.drop,r.gems]),cost:t.rideEnergyCost(15,max[0]),free:t.rideEnergyRoll(15,max[0],()=>0),xp:t.rideXpReward(100,max[1],()=>0),snap:t.rideSnapshot(max[2]),rarity:max[3].rarityBoost,crystal:max[4].crystalExtra,legacy:t.rideStats(0,at(150)).energy};
 });
 assert.deepEqual(fleetRules.base,[[.05,.10,0,0,0,0],[.15,0,.25,0,0,0],[.10,0,0,.35,0,0],[.20,0,0,0,.15,0],[.40,0,0,0,0,.08]]);
 assert(fleetRules.cost<15&&fleetRules.free===0&&fleetRules.xp>150&&fleetRules.snap.rideMaterialDouble>0&&fleetRules.rarity>0&&fleetRules.crystal>0);
 assert.equal(fleetRules.legacy,fleetRules.max[0][1]);console.log('OK vehicle specializations, mastery and snapshotted reward rules');



 // Ensure the rarity effect is separate from the item and the frame remains fixed.
 const rarityFX=await page.evaluate(async()=>{
  const slots=[...document.querySelectorAll('.slot.kw47-set,.slot.kw47-myth')];
  const capture=()=>slots.map(e=>{const f=e.querySelector('.kw47Frame'),fx=e.querySelector('.kw47Energy'),r=f.getBoundingClientRect();return {rect:[r.x,r.y,r.width,r.height],source:f.getAttribute('src'),transform:getComputedStyle(f).transform,fx:!!fx&&getComputedStyle(fx).animationName==='kw47EnergyFlow'&&Number(getComputedStyle(fx).zIndex)>Number(getComputedStyle(f).zIndex)&&getComputedStyle(fx,'::before').animationName==='kw47EmberRise',loaded:f.complete&&f.naturalWidth>0}});
  const phase=()=>slots.map(e=>getComputedStyle(e.querySelector('.kw47Energy')).backgroundPosition);const a=capture(),p=phase();await new Promise(r=>setTimeout(r,350));const q=phase();return {a,b:capture(),moving:p.every((x,i)=>x!==q[i])};
 });
 assert(rarityFX.a.length>=2);assert(rarityFX.moving,'Rarity energy actually changes over time');assert.deepEqual(rarityFX.a,rarityFX.b);assert(rarityFX.a.every(x=>x.fx&&x.loaded&&x.transform==='none'));assert(rarityFX.a.some(x=>x.source.includes('kw47_myth_stable.webp')));assert(rarityFX.a.some(x=>x.source.includes('kw47_set.webp')));
 console.log('OK stable rarity frame geometry and separate animated energy layers');

 assert.equal(await page.locator('#screen>.baggrid>.slot').count(),12);
 // Collapsing bottom navigation must release real inventory space, without losing navigation.
 await page.setViewportSize({width:390,height:650});
 const navToggle=page.locator('#kwHeroNavToggle');
 const bagHeight=()=>page.locator('#screen>.baggrid').evaluate(e=>e.getBoundingClientRect().height);
 const expandedHeight=await bagHeight();
 const heroLayout=()=>page.evaluate(()=>[...document.querySelectorAll('#screen>.hero,#screen>.badgeStrip,#screen>.stats,#screen>.baghead,#screen>.baggrid>.slot')].map(el=>{const r=el.getBoundingClientRect();return [r.x,r.y,r.width,r.height].map(Math.round)}));
 const originalHeroLayout=await heroLayout();
 const centered=()=>navToggle.evaluate(el=>{const a=document.querySelector('#app').getBoundingClientRect(),r=el.getBoundingClientRect();return Math.abs(r.x+r.width/2-(a.x+a.width/2))<1&&getComputedStyle(el).backgroundColor==='rgba(0, 0, 0, 0)'});
 assert(await centered(),'Chevron centered independently of main navigation');
 await page.locator('#nav>.kwNavStrip').evaluate(el=>{el.scrollLeft=el.scrollWidth});assert(await centered(),'Chevron stays centered when navigation scrolls');
 await page.locator('#nav>.kwNavStrip').evaluate(el=>{el.scrollLeft=0});

 await navToggle.click();assert.equal(await navToggle.getAttribute('aria-expanded'),'false');
 assert.equal(await page.locator('#nav>.kwNavStrip').isVisible(),false);
 assert.equal(await page.locator('#screen>.badgeStrip').isVisible(),true);
 assert(await bagHeight()>=expandedHeight,'Inventory must not shrink when menu collapses');assert(await centered());assert.deepEqual(await heroLayout(),originalHeroLayout,'Navigation must not move hero, shortcuts, attributes or inventory slots');
 await page.evaluate(()=>render());assert.equal(await navToggle.getAttribute('aria-expanded'),'false');
 const fullGrid=await page.locator('#screen>.baggrid').evaluate(e=>{const r=e.getBoundingClientRect(),screen=document.querySelector('#screen');return getComputedStyle(screen).overflowY==='hidden'&&getComputedStyle(e).overflowY==='hidden'&&[...e.children].every(x=>{const q=x.getBoundingClientRect();return q.width>=30&&q.bottom<=r.bottom+1&&q.right<=r.right+1})});
 assert(fullGrid,'All twelve inventory slots must fit their grid');
 await navToggle.click();assert.equal(await navToggle.getAttribute('aria-expanded'),'true');assert(await page.locator('#nav>.kwNavStrip').isVisible());
 assert.equal(await navToggle.textContent(),'▼');
 await page.locator('nav button[onclick="go(\'Garage\')"]').click();await page.waitForSelector('.worldViewport');
 await navToggle.click();assert.equal(await navToggle.textContent(),'▲');assert.equal(await page.locator('#nav>.kwNavStrip').isVisible(),false);
 await page.evaluate(()=>render());assert.equal(await navToggle.getAttribute('aria-expanded'),'false');
 await navToggle.click();await page.locator('nav button[onclick="go(\'Held\')"]').click();
 await page.setViewportSize({width:390,height:844});
 console.log('OK global transparent navigation toggle and non-scrolling inventory grid');

 const catalogAudit=await page.evaluate(()=>({counts:Array.from({length:GEAR_SLOTS},(_,slot)=>catalog.filter(c=>c[1]===slot).length),valid:catalog.every(c=>Number.isInteger(c[1])&&c[1]>=0&&c[1]<GEAR_SLOTS),sets:SET47_BASES.every(row=>row.length===GEAR_SLOTS&&row.every((a,k)=>catalog[a]?.[1]===k)),bonuses:SET47.every(set=>set.b.length===4)}));
 assert(catalogAudit.valid&&catalogAudit.sets&&catalogAudit.bonuses&&catalogAudit.counts.every(n=>n>0));console.log('OK 8-slot catalog and sets',JSON.stringify(catalogAudit.counts));
 const migration=await page.evaluate(()=>{const a=REGULAR_POOL.find(a=>catalog[a][1]===6),j=make(a,65,4);j.slot=3;const g=JSON.stringify(j.v),q={eq:[null,null,null,j,null,null],bag:[{...j,id:'stored-jewel'}]};kwMigrateEquipment(q);return q.eq.length===8&&q.eq[6]===j&&q.eq[3]===null&&q.bag[0].slot===6&&JSON.stringify(j.v)===g});
 assert(migration);
 const setsOK=await page.evaluate(()=>{const eq=SET47_BASES[5].map(a=>special47(make(a,65,4),'set',5));const state={...s,level:70};const stages=[1,2,3,4,5,6,7,8].map(n=>totals(eq.slice(0,n),state));return !stages[0].shrineRevive&&stages[1].shrineRevive&&!stages[2].shrineReviveHeal&&stages[3].shrineReviveHeal&&!stages[4].shrineReviveArmor&&stages[5].shrineReviveArmor&&stages[7].hp>stages[6].hp});
 assert(setsOK);
 await page.evaluate(()=>{window.__statFixture=s.stats.slice();s.stats=[157200,157200,157200,157200,157200];render()});
 const statWidths=await page.locator('.stat').evaluateAll(nodes=>nodes.map(n=>[...n.children].map(x=>Math.round(x.getBoundingClientRect().width))));
 assert.equal(statWidths.length,6);assert(statWidths.every(a=>a.length===2&&Math.abs(a[1]-statWidths[0][1])<=1));
 assert.equal(await page.locator('.hero .portrait51 img').evaluate(e=>getComputedStyle(e).objectFit),'contain');
 await page.locator('.statDerived button[onclick="showStatBasis(1)"]').click();assert(await page.locator('.statBasisSheet').isVisible());assert(await page.locator('.statBasisSheet').textContent().then(x=>x.includes('50 %')));assert(await page.evaluate(()=>kwDodgeAgainst(.5,70,80)<kwDodgeAgainst(.5,70,75)&&kwDodgeAgainst(.5,70,75)<kwDodgeAgainst(.5,70,70)&&kwDodgeAgainst(.49,70,65)===.5));await page.evaluate(()=>closeItem());await page.locator('button[onclick="showCritBasis()"]').click();assert(await page.locator('.statBasisSheet').isVisible());
 await page.evaluate(()=>{closeItem();s.stats=window.__statFixture;delete window.__statFixture;render();});
 console.log('OK character 8 slots, 12 backpack slots, item migration, set thresholds, large stat alignment and full portrait');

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
 await page.evaluate(()=>{s.gemLab={job:{out:'gem:topaz:2',start:Date.now()-200000,end:Date.now()-1000}};s.bag.push({id:uid(),material:'gem:sapphire:100',qty:7});hqState().warehouse.push({id:uid(),material:'gem:sapphire:100',qty:9});__save48()});
 await page.reload({waitUntil:'domcontentloaded'});await ready();
 assert(await page.evaluate(()=>gemLab().jobs.length===5&&gemLab().jobs[0]?.out==='gem:topaz:2'&&gemLab().jobs.slice(1).every(j=>!j)&&!('job' in gemLab())));
 await page.evaluate(()=>{closeItem();s.gold=1000000;addMaterial('gem:ruby:1',18);addMaterial('gem:emerald:1',1);addMaterial('scrap',12);addMaterial('bolts',6);go('Edelsteinwerkbank')});
 await page.waitForSelector('.kwFusionSlot');
 assert.equal(await page.locator('#screen>h2').isVisible(),false);
 const stashAudit=await page.evaluate(()=>{
  const k='gem:sapphire:100',backup=JSON.parse(JSON.stringify(s)),bagBefore=s.bag.length,warehouseBefore=hqState().warehouse.length;
  try{
   const migrated=gemStashCount(k)===16&&gemOutsideCount(k)===0;
   const added=addMaterial(k,1200)===1200&&gemStashCount(k)===1216&&gemStash().filter(x=>x.material===k).length===1&&s.bag.length===bagBefore&&hqState().warehouse.length===warehouseBefore;
   // Temporarily isolate bag geometry to verify both a successful transfer and a full-bag rejection.
   s.bag=[];
   const withdrawn=gemStashTransfer(k,'withdraw',2)&&gemStashCount(k)===1214&&gemOutsideCount(k)===2;
   const deposited=gemStashTransfer(k,'deposit',2)&&gemStashCount(k)===1216&&gemOutsideCount(k)===0;
   s.bag=Array.from({length:BAG_CAP},()=>({id:uid(),material:'scrap',qty:STACK_CAP}));
   const fullRejected=!gemStashTransfer(k,'withdraw',1)&&gemStashCount(k)===1216;
   // The original inventory store action must route only the selected gem stack to the workbench, even when HQ is full.
   s.bag=[{id:uid(),material:k,qty:4},{id:uid(),material:k,qty:6}];
   hqState().warehouse=Array.from({length:warehouseCap()},()=>({id:uid(),material:'scrap',qty:STACK_CAP}));
   const selected=s.bag[0],other=s.bag[1],warehouseBeforeMove=JSON.stringify(hqState().warehouse);
   materialDetail(selected);
   const itemButtons=[...$('modal').querySelectorAll('button')];
   const singleMove=itemButtons.filter(e=>e.getAttribute('onclick')?.includes("'store'")).length===1&&!itemButtons.some(e=>e.getAttribute('onclick')?.includes('gemTransferDialog'));
   const opened=inventoryQuantity(selected.id,'store')&&invQuantity.max===4&&$('modal').textContent.includes(hubLabel('Edelsteinlager','Gem stash','Хранилище самоцветов'));
   const existingMove=opened&&inventorySetQuantity(2)&&inventoryConfirmQuantity()&&gemStashCount(k)===1218&&selected.qty===2&&other.qty===6&&JSON.stringify(hqState().warehouse)===warehouseBeforeMove;
   const moveRest=inventoryTransfer(selected.id,2)&&inventoryTransfer(other.id,6)&&gemStashCount(k)===1226&&s.bag.length===0;
   s.bag=[{id:uid(),material:'scrap',qty:1}];
   const ordinaryFull=!inventoryTransfer(s.bag[0].id,1)&&s.bag[0].qty===1;
   hqState().warehouse.pop();
   const ordinaryMove=inventoryTransfer(s.bag[0].id,1)&&s.bag.length===0&&hqState().warehouse.at(-1).material==='scrap'&&gemStashCount(k)===1226;

   s.bag.push({id:uid(),material:k,qty:4,locked:true});
   const lockedProtected=gemOutsideCount(k)===0&&!gemStashTransfer(k,'deposit',1)&&!inventoryTransfer(s.bag.at(-1).id,1)&&gemStashCount(k)===1226;
   return {migrated,added,withdrawn,deposited,fullRejected,lockedProtected,singleMove,existingMove,moveRest,ordinaryFull,ordinaryMove};
  }finally{s=backup;render()}
 });
 assert.deepEqual(stashAudit,{migrated:true,added:true,withdrawn:true,deposited:true,fullRejected:true,lockedProtected:true,singleMove:true,existingMove:true,moveRest:true,ordinaryFull:true,ordinaryMove:true});
 assert.equal(await page.locator('[data-recipe="gem:sapphire:100"]').count(),1);
 console.log('OK gem stash: migration, one stack beyond 999, capacity-safe withdrawal, deposit and lock protection');

 assert.equal(await page.locator('.kwFusionSlot').count(),5);
 assert.equal(await page.locator('[data-recipe="gem:ruby:1"].isCraftable').count(),1);
 assert.equal(await page.locator('[data-recipe="gem:emerald:1"].isBlocked').count(),1);
 await page.locator('button[onclick="setGemLabFilter(\'craftable\')"]').click();
 assert.equal(await page.locator('[data-recipe="gem:emerald:1"]').count(),0);
 assert.equal(await page.locator('[data-recipe="gem:ruby:1"]').count(),1);
 await page.locator('#fusionCollect0').click();
 assert(await page.evaluate(()=>gemLab().jobs.every(j=>!j)&&materialCount('gem:topaz:2')===1));
 const beforeFusion=await page.evaluate(()=>({cash:s.gold,gems:materialCount('gem:ruby:1'),scrap:materialCount('scrap'),bolts:materialCount('bolts'),cost:fusionRecipe('gem:ruby:1').cash}));
 for(let i=0;i<5;i++)await page.locator('#fusionStart').click();
 assert.equal(await page.locator('.kwFusionSlot.isBusy').count(),5);
 assert.equal(await page.locator('[data-recipe]').count(),0);
 assert(await page.evaluate(()=>startFusion('gem:ruby:1')===false));
 const afterFusion=await page.evaluate(()=>({cash:s.gold,gems:materialCount('gem:ruby:1'),scrap:materialCount('scrap'),bolts:materialCount('bolts'),jobs:gemLab().jobs.map(j=>j.out)}));
 assert.deepEqual(afterFusion,{cash:beforeFusion.cash-beforeFusion.cost*5,gems:beforeFusion.gems-15,scrap:beforeFusion.scrap-10,bolts:beforeFusion.bolts-5,jobs:Array(5).fill('gem:ruby:2')});
 await page.locator('button[onclick="setGemLabFilter(\'all\')"]').click();
 assert.equal(await page.locator('[data-recipe="gem:ruby:1"].isBlocked').count(),1);
 const pending=await page.evaluate(()=>{gemLab().jobs[2].end=Date.now()-1;__save48();return JSON.stringify(gemLab().jobs)});
 await page.reload({waitUntil:'domcontentloaded'});await ready();
 assert.equal(await page.evaluate(()=>JSON.stringify(gemLab().jobs)),pending);
 assert(await page.evaluate(()=>gemStashCount('gem:sapphire:100')===16&&gemOutsideCount('gem:sapphire:100')===0));
 await page.evaluate(()=>go('Edelsteinwerkbank'));
 await page.locator('#fusionCollect2').click();
 assert(await page.evaluate(()=>gemLab().jobs[2]===null&&gemLab().jobs.filter(Boolean).length===4&&materialCount('gem:ruby:2')===1&&collectFusion(2)===false));
 assert.equal(await page.locator('[data-recipe="gem:ruby:1"].isCraftable').count(),1);
 console.log('OK real browser: migration, five parallel gem jobs, exact costs, blocked sixth job, recipe tints, filter, offline persistence and single collection');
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

 // Touch landscape must not activate any desktop-only presentation or controls.
 await page.setViewportSize({width:853,height:384});
 assert.equal(await page.locator('html.kwDesktop').count(),0);
 assert.equal(await page.locator('#kwFullscreen').count(),0);
 assert.equal(await page.locator('[data-kw-desktop-currency]').count(),0);
 await context.close();

 const desktop=await browser.newContext({viewport:{width:1280,height:720},isMobile:false,hasTouch:false});
 const dp=await desktop.newPage(),desktopErrors=[];
 dp.on('pageerror',e=>desktopErrors.push(e.message));
 await dp.goto('http://127.0.0.1:8080/');
 try{await dp.waitForFunction(()=>window.kwBoot?.finished===true,{},{timeout:90000})}
 catch(error){console.error('Desktop startup:',await dp.locator('#kwLoadPhase,#kwLoadError,#connection').allTextContents(),desktopErrors);throw error}
 await dp.locator('button[onclick="profileCreateDialog()"]').click();
 await dp.locator('#profileInput').fill('Desktop Test');
 await dp.locator('button[onclick="submitProfile()"]').click();
 await dp.waitForFunction(()=>typeof activeProfile!=='undefined'&&activeProfile.name==='Desktop Test');
 await dp.evaluate(()=>{s.tutorial55=99;s.level=70;s.gold=987654;closeItem();go('Held');});
 await dp.waitForSelector('html.kwDesktop #screen>.baggrid');
 assert.equal(await dp.locator('#kwFullscreen + #settings51').count(),1);
 for(const viewport of [{width:800,height:600},{width:1280,height:720},{width:1366,height:768},{width:1920,height:1080},{width:2560,height:1440}]){
  await dp.setViewportSize(viewport);
  const audit=await dp.evaluate(()=>{
   const app=document.querySelector('#app'),nav=document.querySelector('#nav'),screen=document.querySelector('#screen'),bag=screen.querySelector('.baggrid');
   const a=app.getBoundingClientRect(),n=nav.getBoundingClientRect(),s=screen.getBoundingClientRect(),b=bag.getBoundingClientRect();
   const slots=[...bag.querySelectorAll(':scope>.slot')].map(e=>e.getBoundingClientRect());
   return {tracks:getComputedStyle(app).gridTemplateRows.split(/\s+/).length,navBottom:Math.abs(n.bottom-a.bottom)<2,navHeight:n.height,screenAboveNav:s.bottom<=n.top+1,visibleButtons:[...nav.querySelectorAll('.kwNavStrip>button')].every(e=>{const r=e.getBoundingClientRect();return r.top>=n.top&&r.bottom<=n.bottom+1&&r.height>24}),slots:slots.length,slotWidth:Math.min(...slots.map(r=>r.width)),square:slots.every(r=>Math.abs(r.width-r.height)<2&&r.left>=b.left-1&&r.right<=b.right+1),noPageScroll:document.documentElement.scrollWidth<=innerWidth+1&&a.bottom<=innerHeight+1};
  });
  assert.equal(audit.tracks,3,JSON.stringify({viewport,audit}));assert(audit.navBottom&&audit.screenAboveNav&&audit.visibleButtons&&audit.navHeight>=50&&audit.noPageScroll,JSON.stringify({viewport,audit}));
  assert(audit.slots===12&&audit.slotWidth>=35&&audit.square,JSON.stringify({viewport,audit}));
 }
 await dp.setViewportSize({width:1280,height:720});
 const cash=dp.locator('[data-kw-desktop-currency="cash"]'),crystals=dp.locator('[data-kw-desktop-currency="crystals"]');
 await cash.hover();await dp.waitForSelector('#kwDesktopTooltip:not([hidden])');assert.match(await dp.locator('#kwDesktopTooltip').textContent(),/USD/);
 await crystals.click();assert.match(await dp.locator('#kwDesktopTooltip').textContent(),/Kristalle|Crystals|Кристаллы/);
 await dp.keyboard.press('Escape');assert.equal(await dp.locator('#kwDesktopTooltip').isVisible(),false);
 await dp.locator('#kwHeroNavToggle').click();
 assert.equal(await dp.locator('#nav>.kwNavStrip').isVisible(),false);
 assert(await dp.locator('#nav').evaluate(e=>e.getBoundingClientRect().height<=21));
 await dp.locator('#kwHeroNavToggle').click();
 await dp.locator('#kwFullscreen').click();
 await dp.waitForFunction(()=>!!document.fullscreenElement);
 assert.equal(await dp.locator('#kwFullscreen').getAttribute('aria-pressed'),'true');
 await dp.locator('#kwFullscreen').click();
 await dp.waitForFunction(()=>!document.fullscreenElement);
 await dp.evaluate(()=>go('Dungeons'));
 assert(await dp.locator('#nav').evaluate(e=>Math.abs(e.getBoundingClientRect().bottom-document.querySelector('#app').getBoundingClientRect().bottom)<2));
 await dp.evaluate(()=>go('Garage'));await dp.waitForSelector('.worldViewport');
 assert.deepEqual(desktopErrors,[]);
 await desktop.close();
 console.log('OK desktop isolation, five viewport geometries, currency hover/click, collapsed navigation, fullscreen and world/dungeon routing');
}finally{await browser?.close();server.kill();}
