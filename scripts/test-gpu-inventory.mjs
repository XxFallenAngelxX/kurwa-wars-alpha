import assert from 'node:assert/strict';
import {spawn} from 'node:child_process';
import {existsSync} from 'node:fs';
import {chromium} from 'playwright-core';
const executablePath=process.env.CHROME_PATH||['/usr/bin/google-chrome','/usr/bin/chromium','/usr/bin/chromium-browser'].find(existsSync);
assert(executablePath);
const server=spawn(process.execPath,['scripts/dev.mjs'],{stdio:'inherit'});
let browser;
try{
 for(let i=0;i<100;i++){try{if((await fetch('http://127.0.0.1:8080/')).ok)break}catch{}await new Promise(r=>setTimeout(r,100))}
 browser=await chromium.launch({executablePath,headless:true,args:['--no-sandbox','--disable-dev-shm-usage','--use-angle=swiftshader','--enable-unsafe-swiftshader']});
 const context=await browser.newContext({viewport:{width:390,height:844},isMobile:true,hasTouch:true}),page=await context.newPage(),errors=[];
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
  const {fetchPilotManifest,fetchUniversal,transcodeUniversal}=await import('./src/host/renderer/texture-client.js');
  const m=await fetchPilotManifest(),out={};
  for(const f of ['bc7','astc','etc2','rgba']){
   const b=await transcodeUniversal(await fetchUniversal(m),f);
   out[f]=[b.width,b.height,b.data.byteLength];
  }
  return out;
 });
 assert.deepEqual(targets,{bc7:[1024,1024,1048576],astc:[1024,1024,1048576],etc2:[1024,1024,1048576],rgba:[1024,1024,4194304]});
 const chosen=await page.evaluate(async()=>{
  const m=await (await fetch('./assets/gpu-runtime/manifest.json')).json(),paths=new Set(Object.values(m.sprites).map(x=>x.source));
  const id=catalog.findIndex((_,i)=>paths.has(new URL(itemArt({a:i}),document.baseURI).pathname.slice(1)));
  if(id<0)throw Error('No catalog item on pilot page');
  s.bag=[make(id,Math.max(1,s.level),0)];s.tutorial55=99;closeItem();go('Held');save();
  if(page!=='Held'||onboard52||!document.querySelector('#screen>.baggrid>button.slot.filled'))throw Error('Inventory fixture did not enter Held');
  return {id,item:s.bag[0].id};
 });
 await rendered(15000);
 const slot=page.locator('#screen>.baggrid>button.slot.filled').first();
 assert.equal(await slot.locator('img').first().evaluate(x=>getComputedStyle(x).visibility),'hidden');
 assert.deepEqual(await slot.evaluate(x=>({isolation:getComputedStyle(x).isolation,rank:getComputedStyle(x.querySelector('.rank')).zIndex,canvas:getComputedStyle(document.querySelector('canvas[data-kw-gpu-inventory]')).zIndex})),{isolation:'auto',rank:'5',canvas:'1'});
 await slot.click();await page.waitForSelector('#modal:not([hidden])');
 await page.waitForFunction(()=>!document.querySelector('canvas[data-kw-gpu-inventory]'));
 assert.equal(await slot.evaluate(x=>getComputedStyle(x).isolation),'isolate');
 await page.evaluate(()=>closeItem());
 await rendered();
 const loss=await page.evaluate(()=>{
  const canvas=document.querySelector('canvas[data-kw-gpu-inventory]'),gl=canvas.getContext('webgl2'),ext=gl.getExtension('WEBGL_lose_context');
  if(!ext)return false;window.__testRestoreGpu=()=>ext.restoreContext();ext.loseContext();return true;
 });
 assert(loss,'Context-loss extension unavailable');
 await page.waitForFunction(()=>window.kwGpuInventory?.state==='lost');
 assert.notEqual(await slot.locator('img').first().evaluate(x=>getComputedStyle(x).visibility),'hidden');
 assert.equal(await slot.evaluate(x=>getComputedStyle(x).isolation),'isolate');
 await page.evaluate(()=>window.__testRestoreGpu());
 await rendered();
 await context.setOffline(true);
 await page.reload({waitUntil:'domcontentloaded'});
 await page.waitForFunction(()=>window.kwBoot?.finished===true,{},{timeout:90000});
 await wait();await page.evaluate(()=>{closeItem();go('Held')});await rendered();
 assert(await page.evaluate(item=>s.bag.some(x=>x.id===item),chosen.item));
 assert.deepEqual(errors,[]);
 console.log('GPU inventory offline/recovery:',JSON.stringify(await page.evaluate(()=>window.kwGpuInventory)),JSON.stringify(targets));
}finally{await browser?.close();server.kill()}
