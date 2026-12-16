import assert from 'node:assert/strict';
import {spawn} from 'node:child_process';
import {existsSync} from 'node:fs';
import {chromium} from 'playwright-core';
const executablePath=process.env.CHROME_PATH||['/usr/bin/google-chrome','/usr/bin/chromium','/usr/bin/chromium-browser'].find(existsSync);
const hardware=process.env.KW_BENCH_HARDWARE==='1';
assert(executablePath);
const server=spawn(process.execPath,['scripts/dev.mjs'],{stdio:'inherit'});
let browser;
try{
 for(let i=0;i<100;i++){try{if((await fetch('http://127.0.0.1:8080/')).ok)break}catch{}await new Promise(r=>setTimeout(r,100))}
 browser=await chromium.launch({executablePath,headless:true,args:['--no-sandbox','--disable-dev-shm-usage',
  ...(hardware?['--enable-gpu']:['--use-angle=swiftshader','--enable-unsafe-swiftshader'])]});
 const context=await browser.newContext({viewport:{width:390,height:844},isMobile:true,hasTouch:true}),page=await context.newPage(),errors=[];
 await context.addInitScript(()=>{
  // Exercise the real DOM projectile on a host without the procedural combat canvas.
  const getContext=HTMLCanvasElement.prototype.getContext;
  HTMLCanvasElement.prototype.getContext=function(...args){
   const context=this.id==='kwCombatFxCanvas'?null:getContext.apply(this,args);
   if(args[0]==='webgl2'&&context&&!window.__inventoryGl)window.__inventoryGl=context;
   return context;
  };
 });
 page.on('pageerror',e=>errors.push(e.message));
 await page.goto('http://127.0.0.1:8080/?gpu=1');
 await page.waitForFunction(()=>window.kwBoot?.finished===true,{},{timeout:90000});
 const wait=async()=>{await page.waitForFunction(()=>['ready','fallback'].includes(window.kwGpuInventory?.state),{},{timeout:45000});const st=await page.evaluate(()=>window.kwGpuInventory);assert.equal(st.state,'ready',st.error);return st};
 await wait();
 // A fresh context starts in mandatory profile onboarding. Use the same
 // genuine profile creation/reload path as the main browser regression.
 await page.locator('button[onclick="profileCreateDialog()"]').click();
 await page.locator('#profileInput').fill('GPU Browser Test');
 await page.locator('button[onclick="submitProfile()"]').click();
 await page.waitForFunction(()=>window.kwBoot?.finished===true&&typeof activeProfile!=='undefined'&&activeProfile.name==='GPU Browser Test'&&!onboard52,{},{timeout:90000});
 assert(new URL(page.url()).searchParams.get('gpu')==='1','GPU opt-in lost on profile reload');
 await wait();
 const rendered=async(timeout=45000)=>{
  try{await page.waitForFunction(()=>window.kwGpuInventory?.rendered>0||window.kwGpuInventory?.state==='fallback',{},{timeout})}
  catch(e){console.error('GPU inventory diagnostic',await page.evaluate(()=>({gpu:window.kwGpuInventory,page,onboard52,grid:!!document.querySelector('#screen>.baggrid'),slots:[...document.querySelectorAll('#screen>.baggrid>button.slot.filled')].map(x=>({class:x.className,art:x.querySelector('img')?.src}))})));throw e}
  const st=await page.evaluate(()=>window.kwGpuInventory);assert(st.rendered>0,JSON.stringify(st));
 };
 const targets=await page.evaluate(async()=>{
  const {fetchAtlasManifest,fetchUniversal,transcodeUniversal}=await import('./src/host/renderer/texture-client.js');
  const {SpriteDevice,selectFormat}=await import('./src/host/renderer/gpu-device.js');
  const m=await fetchAtlasManifest(),out={};
  const first=m.pages[0];
  for(const f of ['bc7','astc','etc2','rgba']){
   const b=await transcodeUniversal(await fetchUniversal(first),f);
   if(b.width!==first.width||b.height!==first.height)throw Error('Incorrect transcode dimensions');
   out[f]=b.data.byteLength/(first.width*first.height);
  }
  const device=new SpriteDevice(document.createElement('canvas'));
  try{
   const format=selectFormat(device.caps),rects=m.pages.flatMap(p=>Object.values(m.sprites).filter(r=>r.page===p.file));
   const sprites=rects.map((rect,i)=>({x:i%16*24,y:Math.floor(i/16)*24,w:24,h:24,rect}));
   const height=Math.ceil(sprites.length/16)*24;
   for(const p of m.pages)device.uploadDecoded(await transcodeUniversal(await fetchUniversal(p),format),p.file);
   device.render(sprites,16*24,height);
   const gl=device.gl,pixels=new Uint8Array(24*24*4);
   const visible=sprites.filter(({x,y})=>{
    gl.readPixels(x,height-y-24,24,24,gl.RGBA,gl.UNSIGNED_BYTE,pixels);
    return pixels.some((v,i)=>i%4===3&&v>0);
   }).length;
   const debug=gl.getExtension('WEBGL_debug_renderer_info');
   const renderer=gl.getParameter(debug?.UNMASKED_RENDERER_WEBGL??gl.RENDERER);
   return {out,visible,drawCalls:device.drawCalls,spriteCount:rects.length,format,textureBytes:device.bytes,renderer};
  }finally{device.dispose()}
 });
 assert.deepEqual(targets.out,{bc7:1,astc:1,etc2:1,rgba:4});
 assert.equal(targets.spriteCount,234);
 assert.equal(targets.visible,234,'Every atlas sprite must render visible pixels');
 assert.equal(targets.drawCalls,18);
 if(hardware)assert(!/SwiftShader|llvmpipe|Software|Basic Render/i.test(targets.renderer),targets.renderer);
 const chosen=await page.evaluate(async()=>{
  const m=await (await fetch('./assets/gpu-runtime/manifest.json')).json(),paths=new Map(Object.values(m.sprites).map(x=>[x.source,x.page]));
  const ids=new Map();
  for(let i=0;i<catalog.length&&ids.size<2;i++){
   const url=new URL(itemArt({a:i}),document.baseURI);
   const page=paths.get(url.hash.startsWith('#kw-item=')?url.hash.slice(9):url.pathname.slice(1));
   if(page&&!ids.has(page))ids.set(page,i);
  }
  if(ids.size!==2)throw Error('Inventory needs two different atlas pages');
  s.bag=[...ids.values()].map(id=>make(id,Math.max(1,s.level),0));s.tutorial55=99;closeItem();go('Held');save();
  if(page!=='Held'||onboard52||!document.querySelector('#screen>.baggrid>button.slot.filled'))throw Error('Inventory fixture did not enter Held');
  return s.bag.map(item=>item.id);
 });
 await rendered(15000);
 await page.waitForFunction(()=>window.kwGpuInventory?.rendered===2);
 assert.equal(await page.evaluate(()=>window.kwGpuInventory.drawCalls),2);
 assert.match(await page.locator('canvas[data-kw-gpu-inventory]').evaluate(el=>getComputedStyle(el).clipPath),/^path\(/);
 await page.evaluate(()=>{window.__gpuSavedBag=s.bag;s.bag=[];render()});
 await page.waitForFunction(()=>window.kwGpuInventory?.rendered===0&&getComputedStyle(document.querySelector('canvas[data-kw-gpu-inventory]')).clipPath==='inset(100%)');
 assert.equal(await page.locator('canvas[data-kw-gpu-inventory]').evaluate(canvas=>canvas.getContext('2d').getImageData(0,0,canvas.width,canvas.height).data.some(Boolean)),false);
 await page.evaluate(()=>{s.bag=window.__gpuSavedBag;render()});
 await page.waitForFunction(()=>window.kwGpuInventory?.rendered===2);
 const slot=page.locator('#screen>.baggrid>button.slot.filled').first();
 assert.equal(await slot.locator('img').first().evaluate(x=>getComputedStyle(x).visibility),'hidden');
 assert.deepEqual(await slot.evaluate(x=>({isolation:getComputedStyle(x).isolation,rank:getComputedStyle(x.querySelector('.rank')).zIndex,canvas:getComputedStyle(document.querySelector('canvas[data-kw-gpu-inventory]')).zIndex})),{isolation:'auto',rank:'5',canvas:'1'});
 await slot.click();await page.waitForSelector('#modal:not([hidden])');
 await page.waitForFunction(()=>!document.querySelector('canvas[data-kw-gpu-inventory]'));
 assert.equal(await slot.evaluate(x=>getComputedStyle(x).isolation),'isolate');
 await page.evaluate(()=>closeItem());
 await rendered();
 const loss=await page.evaluate(()=>{
  const ext=window.__inventoryGl?.getExtension('WEBGL_lose_context');
  if(!ext)return false;window.__testRestoreGpu=()=>ext.restoreContext();ext.loseContext();return true;
 });
 assert(loss,'Context-loss extension unavailable');
 await page.waitForFunction(()=>window.kwGpuInventory?.state==='lost');
 assert.notEqual(await slot.locator('img').first().evaluate(x=>getComputedStyle(x).visibility),'hidden');
 assert.equal(await slot.evaluate(x=>getComputedStyle(x).isolation),'isolate');
 await page.waitForFunction(()=>[...document.querySelectorAll('#screen>.baggrid>button.slot.filled>img')].some(img=>img.src.startsWith('blob:')&&img.complete&&img.naturalWidth));
 await page.evaluate(()=>window.__testRestoreGpu());
 await rendered();
 const surface=async(label,selector,count=1)=>{
  try{
   await page.waitForFunction(({selector,count})=>[...document.querySelectorAll(selector)].filter(img=>img.src.startsWith('blob:')&&img.complete&&img.naturalWidth&&img.getClientRects().length).length>=count,{selector,count},{timeout:20000});
  }catch(e){
   const diagnostic=await page.evaluate(selector=>({gpu:window.kwGpuInventory,page,images:[...document.querySelectorAll(selector)].map(img=>({src:img.getAttribute('src'),display:getComputedStyle(img).display,rects:img.getClientRects().length}))}),selector);
   throw Error(label+' did not render '+selector+': '+JSON.stringify(diagnostic),{cause:e});
  }
  const pixels=await page.locator(selector).evaluateAll(images=>{
   const canvas=document.createElement('canvas'),ctx=canvas.getContext('2d');
   return images.filter(img=>img.src.startsWith('blob:')&&img.complete&&img.naturalWidth).map(img=>{
    canvas.width=img.naturalWidth;canvas.height=img.naturalHeight;ctx.drawImage(img,0,0);
    return ctx.getImageData(0,0,canvas.width,canvas.height).data.some((v,i)=>i%4===3&&v>0);
   });
  });
  assert(pixels.length>=count&&pixels.every(Boolean),label+' rendered a transparent image');
  console.log('GPU surface:',label);
 };
 await page.evaluate(()=>{
  s.level=25;
  const item=s.bag[0];s.eq[item.slot]=make(item.a,1,1);
  go('Held');
 });
 await surface('equipment','.gearcol .slot.filled > img:not(.kw47Frame)');
 await page.evaluate(()=>showItem(s.bag[0].id,true));
 await surface('comparison','#modal .cmpHeads > div > img',2);
 await page.evaluate(()=>inventoryQuantity(s.bag[0].id,'store'));
 await surface('inventory quantity','#modal .invQuantitySheet .itemintro > img');
 await page.evaluate(()=>{
  const setItem=make(SET47_BASES[0][0],1,3);setItem.set47=0;s.bag.push(setItem);go('Held');
 });
 await surface('set slot','#screen>.baggrid .kw47-set > img:not(.kw47Frame)');
 assert(await page.locator('#screen>.baggrid .kw47-set').evaluate(el=>{
  const frame=el.querySelector('.kw47Frame'),level=el.querySelector('.il'),energy=el.querySelector('.kw47Energy');
  return frame?.complete&&frame.naturalWidth&&!frame.src.startsWith('blob:')&&level?.title&&energy;
 }));
 await page.evaluate(items=>{
  s.bag=s.bag.filter(item=>items.includes(item.id));
  while(s.bag.length<=BAG_CAP)s.bag.push(make(0,1,0));
  go('Altbestand');
 },chosen);
 await surface('legacy overflow','#screen>.baggrid.grow .slot.filled > img');
 await page.evaluate(items=>{s.bag=s.bag.filter(item=>items.includes(item.id))},chosen);
 await page.evaluate(()=>{
  hqState().warehouse=[make(s.bag[0].a,1,0)];go('Lagerhalle');warehouseSwitch('store');
 });
 await surface('warehouse','.hqInventory .slot.filled > img');
 await page.evaluate(()=>{
  s.shop=Array.from({length:6},()=>({i:make(s.bag[0].a,1,0),premium:false,cost:1,sold:false}));s.shopAt=Date.now();go('Händler');
 });
 await surface('merchant','.shopgrid .slot.filled > img',6);
 await page.evaluate(()=>shopDetail(0,false));
 await surface('merchant detail','#modal .cmpHeads > div > img');
 await page.evaluate(()=>{go('Kodex');codexFilter=false;setCodex('items')});
 await surface('codex grid','.codexGrid .codexEntry > img',12);
 await page.locator('.codexGrid .codexEntry').first().click();
 await surface('codex detail','#modal .codexBig');
 await page.evaluate(()=>{go('Pfandspiel');pfNew();pfFlip(0)});
 await surface('Pfandspiel','.pfCard.open > img');
 await page.evaluate(()=>{go('Opferraum');shrine47Tab('recycle')});
 await surface('salvage','.shrineGrid .slot.filled > img');
 await page.evaluate(()=>{const t=Date.now();shrineState().jobs=[{id:'gpu-test',item:make(s.bag[0].a,1,0),start:t,end:t+60000,materials:{scrap:1}}];render()});
 await surface('salvage queue','.salvageJob > img');
 await page.evaluate(()=>enchantOpen47());
 await surface('enchantment list','#modal .kw47EnchantList button > img');
 await page.evaluate(()=>enchantPick47(s.bag[0].id));
 await surface('enchantment detail','#modal .kw47EnchantSheet .itemintro > img');
 await page.evaluate(()=>{go('Rangliste');kwRankInspect('player',activeProfile.id)});
 await surface('ranking inspection','#modal .kwInspectGear summary > img');
 const projectile=await page.evaluate(()=>{
  closeItem();start('tower');
  if(!battle?.running)throw Error('Tower battle fixture did not start');
  clearInterval(timer);
  battle.hit={player:true,weapon:s.bag[0].a,started:performance.now(),travel:10000};
  render();
  const image=document.querySelector('.combatProjectile');
  return {page,src:image?.getAttribute('src'),display:image&&getComputedStyle(image).display};
 });
 assert(projectile.src&&projectile.display!=='none',JSON.stringify(projectile));
 await surface('combat projectile','.combatProjectile');
 await page.evaluate(()=>{
  battle.running=false;battle.win=true;battle.drop=s.bag[0];battle.lootSkipped=true;render();
 });
 await surface('loot reveal','.kwLootCard > img');
 await page.locator('.kwLootCard').first().click();
 await surface('loot detail','#modal .kwLootDetail .itemintro > img');
 await page.evaluate(()=>{
  closeItem();go('Held');
  $('modal').hidden=false;
  $('modal').innerHTML='<div class="sheet">'+materialSlot({material:'gpu-missing-material',qty:1},'')+'</div>';
 });
 await surface('material fallback','#modal .materialSlot > img');
 await page.evaluate(()=>{closeItem();save()});
 await context.setOffline(true);
 await page.reload({waitUntil:'domcontentloaded'});
 await page.waitForFunction(()=>window.kwBoot?.finished===true,{},{timeout:90000});
 await wait();await page.evaluate(()=>{closeItem();go('Held')});await rendered();
 await page.waitForFunction(()=>window.kwGpuInventory?.rendered===2);
 assert(await page.evaluate(items=>items.every(id=>s.bag.some(x=>x.id===id)),chosen));
 await page.evaluate(()=>go('Garage'));
 await page.waitForFunction(()=>window.kwGpuInventory?.residentPages===0&&window.kwGpuInventory?.textureBytes===0,{},{timeout:38000});
 await page.evaluate(()=>go('Held'));
 await page.waitForFunction(()=>window.kwGpuInventory?.rendered===2);
 assert(await page.evaluate(items=>items.every(id=>s.bag.some(x=>x.id===id)),chosen));
 assert.deepEqual(errors,[]);
 console.log('GPU inventory offline/recovery/residency:',JSON.stringify(await page.evaluate(()=>window.kwGpuInventory)),JSON.stringify(targets));
 await context.close();
 const software=await browser.newContext({viewport:{width:1280,height:720}});
 await software.addInitScript(()=>{
  const getContext=HTMLCanvasElement.prototype.getContext;
  HTMLCanvasElement.prototype.getContext=function(type,...args){
   return type==='webgl2'?null:getContext.call(this,type,...args);
  };
 });
 const softwarePage=await software.newPage(),legacyRequests=[],softwareErrors=[];
 softwarePage.on('request',req=>{if(new URL(req.url()).pathname.includes('/assets/raw/images/items/'))legacyRequests.push(req.url())});
 softwarePage.on('pageerror',error=>softwareErrors.push(error.message));
 await softwarePage.goto('http://127.0.0.1:8080/?gpu=1');
 const readyForSoftware=async()=>{
  try{return await softwarePage.waitForFunction(()=>window.kwBoot?.finished===true&&window.kwGpuInventory?.state==='software',{},{timeout:90000})}
  catch(error){
   const diagnostic=await softwarePage.evaluate(async()=>{
    const registration=await navigator.serviceWorker.getRegistration().catch(e=>({error:e.message}));
    const offline=await Promise.race([window.kwOfflineReady?.then(()=> 'resolved',e=>'rejected: '+e.message)??Promise.resolve('missing'),new Promise(resolve=>setTimeout(()=>resolve('pending'),100))]);
    return {url:location.href,readyState:document.readyState,boot:window.kwBoot?{finished:window.kwBoot.finished,failed:window.kwBoot.failed,keys:Object.keys(window.kwBoot)}:null,gpu:window.kwGpuInventory??null,offline,controller:!!navigator.serviceWorker.controller,registration:registration&&{active:!!registration.active,installing:registration.installing?.state,waiting:registration.waiting?.state},mount:!!document.getElementById('mount'),screen:!!document.querySelector('#mount #screen')};
   });
   throw Error('Software renderer startup diagnostic: '+JSON.stringify({diagnostic,errors:softwareErrors,legacyRequests:legacyRequests.length}),{cause:error});
  }
 };
 await readyForSoftware();
 await softwarePage.locator('button[onclick="profileCreateDialog()"]').click();
 await softwarePage.locator('#profileInput').fill('Canvas Browser Test');
 await softwarePage.locator('button[onclick="submitProfile()"]').click();
 await softwarePage.waitForFunction(()=>window.kwBoot?.finished===true&&activeProfile?.name==='Canvas Browser Test'&&!onboard52,{},{timeout:90000});
 const canvasArt=()=>softwarePage.waitForFunction(()=>{
  const img=document.querySelector('#screen>.baggrid .slot.filled > img');
  if(!(img?.src.startsWith('blob:')&&img.complete&&img.naturalWidth))return false;
  const canvas=document.createElement('canvas'),ctx=canvas.getContext('2d');
  canvas.width=img.naturalWidth;canvas.height=img.naturalHeight;ctx.drawImage(img,0,0);
  return ctx.getImageData(0,0,canvas.width,canvas.height).data.some((v,i)=>i%4===3&&v>0);
 });
 const saved=await softwarePage.evaluate(()=>{s.bag=[make(0,1,0)];s.tutorial55=99;go('Held');return s.bag[0].id});
 await canvasArt();
 await software.setOffline(true);
 await softwarePage.reload({waitUntil:'domcontentloaded'});await readyForSoftware();
 await softwarePage.evaluate(()=>go('Held'));await canvasArt();
 assert.equal(await softwarePage.evaluate(()=>s.bag[0].id),saved);
 assert.deepEqual(legacyRequests,[]);
 assert.deepEqual(softwareErrors,[]);
 console.log('KTX2 RGBA Canvas 2D offline restart: visible pixels and saved item, zero item WebP requests');
 await software.close();
}finally{await browser?.close();server.kill()}
