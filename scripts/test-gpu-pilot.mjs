import assert from 'node:assert/strict';
import {spawn} from 'node:child_process';
import {existsSync} from 'node:fs';
import {chromium} from 'playwright-core';
const executablePath=process.env.CHROME_PATH||['/usr/bin/google-chrome','/usr/bin/chromium','/usr/bin/chromium-browser'].find(existsSync);
assert(executablePath);
const server=spawn(process.execPath,['scripts/dev.mjs'],{stdio:'inherit'});
let browser;
try{
 for(let i=0;i<100;i++){try{if((await fetch('http://127.0.0.1:8080/gpu-preview.html')).ok)break}catch{}await new Promise(r=>setTimeout(r,100))}
 browser=await chromium.launch({executablePath,headless:true,args:['--no-sandbox','--disable-dev-shm-usage','--use-angle=swiftshader','--enable-unsafe-swiftshader']});
 const page=await browser.newPage({viewport:{width:390,height:844},deviceScaleFactor:2}),errors=[];
 page.on('pageerror',e=>errors.push(e.message));
 await page.goto('http://127.0.0.1:8080/gpu-preview.html');
 await page.waitForFunction(()=>window.kwGpuPreview?.ready||window.kwGpuPreview?.error);
 const stats=await page.evaluate(()=>window.kwGpuPreview);
 assert(stats.ready,stats.error);assert.equal(stats.drawCalls,1);assert(stats.sprites>0);assert(stats.textureBytes>0);
 const first=page.locator('#slots button:enabled').first();await first.click();assert((await page.locator('#selection').textContent()).length>0);
 const check=await page.evaluate(async()=>{
  const {SpriteDevice}=await import('./src/host/renderer/gpu-device.js');
  const manifest=await (await fetch('./assets/gpu-preview/manifest.json')).json();
  const canvas=document.createElement('canvas'),d=new SpriteDevice(canvas),rect=Object.values(manifest.sprites)[0];
  const data=await (await fetch('./assets/gpu-preview/'+manifest.formats.rgba.file)).arrayBuffer();
  d.upload(data);d.render([{x:0,y:0,w:64,h:64,rect}],64,64,1);
  const pixels=new Uint8Array(64*64*4);d.gl.readPixels(0,0,64,64,d.gl.RGBA,d.gl.UNSIGNED_BYTE,pixels);
  const visible=pixels.some((v,i)=>i%4===3&&v>0);const bytes=d.bytes;d.dispose();
  return {visible,bytes,disposed:d.bytes===0};
 });
 assert(check.visible,'GPU rendered no visible item pixels');assert(check.disposed);assert.equal(check.bytes,1024*1024*4);
 await page.setViewportSize({width:844,height:390});await page.waitForFunction(()=>window.kwGpuPreview?.ready);
 assert.deepEqual(errors,[]);console.log('GPU pilot:',JSON.stringify(stats),'RGBA pixel and resource release checks passed');
}finally{await browser?.close();server.kill()}
