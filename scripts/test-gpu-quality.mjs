import assert from 'node:assert/strict';
import {execFileSync,spawn} from 'node:child_process';
import {existsSync} from 'node:fs';
import {performance} from 'node:perf_hooks';
import {chromium} from 'playwright-core';

const origin='http://127.0.0.1:8080';
const hardware=process.env.KW_BENCH_HARDWARE==='1';
const executablePath=process.env.CHROME_PATH||['/usr/bin/google-chrome','/usr/bin/chromium','/usr/bin/chromium-browser'].find(existsSync);
assert(executablePath);
const server=spawn(process.execPath,['scripts/dev.mjs'],{stdio:'inherit'});
let browser;
try{
 for(let i=0;i<100;i++){
  try{if((await fetch(origin)).ok)break}catch{}
  await new Promise(resolve=>setTimeout(resolve,100));
 }
 browser=await chromium.launch({executablePath,headless:true,args:['--no-sandbox','--disable-dev-shm-usage',
  ...(hardware?['--enable-gpu']:['--use-angle=swiftshader','--enable-unsafe-swiftshader'])]});
 const context=await browser.newContext({viewport:{width:1280,height:720}});
 const page=await context.newPage(),errors=[],failedRequests=[];
 page.on('pageerror',error=>errors.push(error.message));
 page.on('requestfailed',request=>{failedRequests.push({url:request.url(),error:request.failure()?.errorText});if(failedRequests.length>30)failedRequests.shift()});
 let transfer;
 context.on('requestfinished',request=>{
  if(!transfer||new URL(request.url()).origin!==origin)return;
  transfer.push((async()=>{
   const response=await request.response();
   if(response?.status()!==200||response.fromServiceWorker())return;
   return {path:new URL(request.url()).pathname,bytes:(await request.sizes()).responseBodySize};
  })());
 });
 async function start(label,action){
  transfer=[];failedRequests.length=0;
  const began=performance.now();
  try{
   await action();
   await page.waitForFunction(()=>window.kwBoot?.finished===true||window.kwBoot?.failed===true,{},{timeout:90000});
   assert(await page.evaluate(()=>window.kwBoot?.finished===true),'Game reported startup failure');
   assert(await page.evaluate(()=>navigator.serviceWorker.controller!==null),'Startup completed without an active service worker');
   if(label==='offline')assert(await page.evaluate(()=>navigator.onLine===false),'Offline benchmark is not offline');
  }catch(error){
   const diagnostic=await page.evaluate(()=>({online:navigator.onLine,controller:navigator.serviceWorker.controller?.scriptURL,controllerState:navigator.serviceWorker.controller?.state,boot:{finished:window.kwBoot?.finished,failed:window.kwBoot?.failed,phase:document.querySelector('#kwLoadPhase')?.textContent,error:document.querySelector('#kwLoadError')?.textContent},engine:window.kwEngineBootComplete,gpu:window.kwGpuInventory,traces:window.kwDiagnostics?.()})).catch(e=>({evaluationError:e.message}));
   console.error('GPU quality startup failed:',JSON.stringify({label,diagnostic,errors,failedRequests}));throw error;
  }
  const ms=Math.round(performance.now()-began);
  const results=(await Promise.all(transfer)).filter(Boolean);
  transfer=null;
  return {ms,httpResponseBodyBytes:results.reduce((sum,r)=>sum+r.bytes,0),atlasPages:new Set(results.filter(r=>r.path.endsWith('.ktx2')).map(r=>r.path)).size};
 }
 const cold=await start('cold',()=>page.goto(origin));
 const warm=await start('warm',()=>page.reload({waitUntil:'domcontentloaded'}));
 await context.setOffline(true);
 const offline=await start('offline',()=>page.reload({waitUntil:'domcontentloaded'}));
 await context.setOffline(false);
 assert.equal(cold.atlasPages,18);
 assert.equal(offline.httpResponseBodyBytes,0);
 const cdp=await context.newCDPSession(page);
 const browserCdp=await browser.newBrowserCDPSession();
 await cdp.send('Performance.enable');
 const heap=async()=>(await cdp.send('Performance.getMetrics')).metrics.find(m=>m.name==='JSHeapUsedSize').value;
 async function memory(){
  const jsHeapUsedBytes=await heap();
  const {processInfo}=await browserCdp.send('SystemInfo.getProcessInfo');
  const pids=[...new Set(processInfo.map(p=>p.id))].filter(id=>Number.isSafeInteger(id)&&id>0).join(',');
  let processRssBytes=null;
  if(pids){
   try{
    const windows=process.platform==='win32';
    const output=windows
     ?execFileSync('powershell.exe',['-NoProfile','-NonInteractive','-Command','Get-Process -Id '+pids+' -ErrorAction SilentlyContinue | ForEach-Object { $_.WorkingSet64 }'],{encoding:'utf8',timeout:5000,windowsHide:true})
     :execFileSync('ps',['-o','rss=','-p',pids],{encoding:'utf8',timeout:5000});
    const rss=output.trim().split(/\s+/).map(Number);
    if(rss.every(Number.isFinite))processRssBytes=rss.reduce((a,b)=>a+b,0)*(windows?1:1024);
   }catch{}
  }
  return {jsHeapUsedBytes,processRssBytes};
 }
 const bootMemory=await memory();
 await page.exposeFunction('kwBenchmarkMemory',memory);
 const results=await page.evaluate(async()=>{
  const {SpriteDevice,selectFormat}=await import('./src/host/renderer/gpu-device.js');
  const {fetchAtlasManifest,fetchUniversal,createTextureTranscoder}=await import('./src/host/renderer/texture-client.js');
  const atlas=await fetchAtlasManifest(),transcoder=createTextureTranscoder();
  const device=new SpriteDevice(document.createElement('canvas')),gl=device.gl,format=selectFormat(device.caps);
  const debug=gl.getExtension('WEBGL_debug_renderer_info');
  const renderer=gl.getParameter(debug?.UNMASKED_RENDERER_WEBGL??gl.RENDERER);
  const reference=document.createElement('canvas'),sourceCtx=reference.getContext('2d',{willReadFrequently:true});
  const gpu={rgbError:0,rgbSquared:0,rgbCount:0,alphaError:0,alphaCount:0,edgeAlphaError:0,edgeCount:0,transparent:0,leak:0,premultiplyViolations:0};
  const rgba={...gpu},sprites=[],images=[];
  let ktxBytes=0,webpBytes=0,webpRgbaBytes=0,rgbaTranscodeMs=0,gpuTranscodeMs=0,webpDecodeMs=0;
  let gutterError=0,gutterSamples=0;
  function compare(totals,ref,r,actual,page,flipped){
   for(let y=0;y<r.height;y++)for(let x=0;x<r.width;x++){
    const orig=(y*r.width+x)*4;
    const py=flipped?page.height-1-(r.y+y):r.y+y;
    const dst=(py*page.width+r.x+x)*4;
    const a=actual[dst+3],refAlpha=ref[orig+3],diff=Math.abs(refAlpha-a);
    totals.alphaError+=diff;totals.alphaCount++;
    if(x===0||y===0||x===r.width-1||y===r.height-1){totals.edgeAlphaError+=diff;totals.edgeCount++}
    if(!refAlpha){totals.transparent++;if(a>8)totals.leak++}
    for(let c=0;c<3;c++){
     if(flipped&&actual[dst+c]>a+1)totals.premultiplyViolations++;
     // Opaque RGB is independent of premultiplication and Canvas rounding.
     if(refAlpha!==255||a!==255)continue;
     const colorDiff=actual[dst+c]-ref[orig+c];
     totals.rgbError+=Math.abs(colorDiff);totals.rgbSquared+=colorDiff**2;totals.rgbCount++;
    }
   }
  }
  function metrics(m){
   return {opaqueRgbMAE:m.rgbError/m.rgbCount,opaqueRgbPSNR:10*Math.log10(255**2/(m.rgbSquared/m.rgbCount)),alphaMAE:m.alphaError/m.alphaCount,
    outerPixelAlphaMAE:m.edgeAlphaError/m.edgeCount,transparentAlphaOver8:m.leak,transparentPixels:m.transparent,premultiplyViolations:m.premultiplyViolations};
  }
  function compareGutter(rect,decoded){
   function sample(x,y,dx,dy){
    const edge=(y*decoded.width+x)*4+3,neighbour=((y+dy)*decoded.width+x+dx)*4+3;
    gutterError+=Math.abs(decoded.data[edge]-decoded.data[neighbour]);gutterSamples++;
   }
   const {x,y,width,height}=rect;
   for(let i=0;i<width;i++){sample(x+i,y,0,-1);sample(x+i,y+height-1,0,1)}
   for(let i=0;i<height;i++){sample(x,y+i,-1,0);sample(x+width-1,y+i,1,0)}
  }
  const width=16*24;
  try{
   for(const p of atlas.pages){
    const source=await fetchUniversal(p);ktxBytes+=source.byteLength;
    const started=performance.now();
    const decoded=await transcoder.transcode(source.slice(0),'rgba');
    const decodedAt=performance.now();
    rgbaTranscodeMs+=decodedAt-started;
    const native=format==='rgba'?decoded:await transcoder.transcode(source,format);
    gpuTranscodeMs+=performance.now()-decodedAt;
    device.uploadDecoded(native,p.file);
    const rects=Object.values(atlas.sprites).filter(r=>r.page===p.file);
    device.render(rects.map(rect=>({x:rect.x,y:rect.y,w:rect.width,h:rect.height,rect})),p.width,p.height);
    const framebuffer=new Uint8Array(p.width*p.height*4);
    gl.readPixels(0,0,p.width,p.height,gl.RGBA,gl.UNSIGNED_BYTE,framebuffer);
    for(const rect of rects){
     const data=await (await fetch(rect.source)).blob();
     const began=performance.now();
     const image=await createImageBitmap(data);
     webpDecodeMs+=performance.now()-began;
     if(image.width!==rect.width||image.height!==rect.height)throw Error('Source image dimensions changed: '+rect.source);
     webpBytes+=data.size;webpRgbaBytes+=image.width*image.height*4;
     reference.width=image.width;reference.height=image.height;sourceCtx.drawImage(image,0,0);
     const ref=sourceCtx.getImageData(0,0,image.width,image.height).data;
     compare(rgba,ref,rect,decoded.data,p,false);compare(gpu,ref,rect,framebuffer,p,true);
     compareGutter(rect,decoded);
     const i=sprites.length;
     sprites.push({x:i%16*24,y:Math.floor(i/16)*24,w:24,h:24,rect});
     images.push(image);
    }
   }
   const height=Math.ceil(sprites.length/16)*24;
   const canvas=document.createElement('canvas');canvas.width=width;canvas.height=height;
   const webpCtx=canvas.getContext('2d');
   async function frames(draw){
    const timings=[],intervals=[];
    let previous;
    for(let i=0;i<36;i++)await new Promise(resolve=>requestAnimationFrame(timestamp=>{
     const start=performance.now();draw();
     if(i>=6){timings.push(performance.now()-start);intervals.push(timestamp-previous)}
     previous=timestamp;
     resolve();
    }));
    const percentile=(xs,p)=>xs.sort((a,b)=>a-b)[Math.ceil(xs.length*p)-1];
    return {drawP50ms:percentile(timings,.5),drawP95ms:percentile(timings,.95),frameIntervalP95ms:percentile(intervals,.95)};
   }
   const gpuFrames=await frames(()=>{device.render(sprites,width,height);gl.finish()});
   const webpFrames=await frames(()=>{
    webpCtx.clearRect(0,0,width,height);
    sprites.forEach(({x,y,w,h},i)=>webpCtx.drawImage(images[i],x,y,w,h));
    // Read one pixel to flush pending Canvas 2D work as gl.finish does for WebGL.
    webpCtx.getImageData(0,0,1,1);
   });
   const benchmarkMemory=await window.kwBenchmarkMemory();
   return {renderer,format,sprites:sprites.length,drawCalls:device.drawCalls,uploadedTextureBytes:device.bytes,webpRgbaBytes,
    webpBytes,ktxBytes,rgbaTranscodeMs,gpuTranscodeMs,webpDecodeMs,gpuFrames,webpFrames,benchmarkMemory,gutterAlphaMAE:gutterError/gutterSamples,gpu:metrics(gpu),rgba:metrics(rgba)};
  }finally{for(const image of images)image.close();device.dispose();transcoder.dispose()}
 });
 assert.equal(results.sprites,234);
 assert.equal(results.drawCalls,18);
 for(const {opaqueRgbPSNR,alphaMAE,outerPixelAlphaMAE,transparentAlphaOver8,transparentPixels} of [results.gpu,results.rgba]){
  assert(opaqueRgbPSNR>=30&&alphaMAE<=2&&outerPixelAlphaMAE<=4,JSON.stringify(results));
  assert(transparentAlphaOver8/transparentPixels<=0.01,JSON.stringify(results));
 }
 assert.equal(results.gpu.premultiplyViolations,0);
 assert(results.gutterAlphaMAE<=2,JSON.stringify(results));
 if(hardware)assert(!/SwiftShader|llvmpipe|Software|Basic Render/i.test(results.renderer),'Expected hardware renderer, got '+results.renderer);
 assert.deepEqual(errors,[]);
 console.log((hardware?'Chromium hardware candidate':'SwiftShader Chromium')+' benchmark:',JSON.stringify({browser:browser.version(),platform:process.platform,cold,warm,offline,bootMemory,...results}));
}finally{await browser?.close();server.kill()}
