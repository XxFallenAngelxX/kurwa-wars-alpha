import {SpriteDevice,selectFormat} from './gpu-device.js';
import {fetchAtlasManifest,fetchUniversal,createTextureTranscoder} from './texture-client.js';
import {createDomItemArt} from './dom-item-art.js';
const textureBudget=format=>(format==='rgba'?48:16)*1024*1024;
const textureIdleMs=30000;
export async function startInventoryGpu(){
 await window.kwOfflineReady;
 const m=await fetchAtlasManifest(),base=new URL('../../../',import.meta.url);
 const pages=new Map(m.pages.map(page=>[page.file,page])),failed=new Map(),residency=new Map();
 const byPath=new Map(Object.values(m.sprites).map(rect=>[rect.source,rect]));
 function findRect(source){
  const url=new URL(source,base);
  if(url.protocol==='data:'&&url.hash.startsWith('#kw-item='))return byPath.get(url.hash.slice(9));
  if(url.origin===base.origin&&url.pathname.startsWith(base.pathname))return byPath.get(url.pathname.slice(base.pathname.length));
 }
 const canvas=document.createElement('canvas');
 canvas.setAttribute('aria-hidden','true');canvas.dataset.kwGpuInventory='1';
 canvas.style.cssText='position:absolute;inset:0;width:100%;height:100%;pointer-events:none;z-index:1';
 const framebuffer=document.createElement('canvas'),display=canvas.getContext('2d');
 let device,initialError;
 try{if(display)device=new SpriteDevice(framebuffer)}catch(error){initialError=error}
 const hidden=new Map(),transcoder=createTextureTranscoder();
 const mount=document.getElementById('mount'),domArt=createDomItemArt(mount,schedule);
 let frame=0,reclaimTimer=0,grid=null,position='',generation=0,format=device?selectFormat(device.caps):'rgba',stopped=false,disabled=false,pending=false,diagnostics={},wantedPages=new Set(),domPages=new Map();
 const hasGpu=()=>!!device&&!disabled&&!device.lost;
 const resize=new ResizeObserver(schedule);
 const observe=new MutationObserver(schedule);
 function state(name,rendered=0,error){
  window.kwGpuInventory={state:name,rendered,format,textureBytes:device?.bytes??0,textureBudget:textureBudget(format),residentPages:residency.size,drawCalls:rendered?device.drawCalls:0,diagnostics:{...diagnostics,failedPages:failed.size},...(error?{error:String(error.message||error)}:{})};
 }
 function reveal(){for(const [img,value] of hidden){img.style.visibility=value.visibility;value.slot.style.isolation=value.isolation}hidden.clear()}
 function detach(){
  reveal();canvas.remove();if(grid){resize.unobserve(grid);if(grid.style.position==='relative'&&position!==null)grid.style.position=position;grid=null}
 }
 function schedule(){if(!stopped&&!frame)frame=requestAnimationFrame(draw)}
 function touch(file){residency.delete(file);residency.set(file,performance.now())}
 function retainWanted(){
  clearTimeout(reclaimTimer);
  const now=performance.now();
  let next=Infinity;
  for(const [file,lastUsed] of residency){
   if(wantedPages.has(file))continue;
   const remaining=lastUsed+textureIdleMs-now;
   if(remaining>0){next=Math.min(next,remaining);continue}
   device.release(file);residency.delete(file);
  }
  if(Number.isFinite(next))reclaimTimer=setTimeout(()=>{retainWanted();schedule()},Math.ceil(next));
 }
 function draw(){
  frame=0;if(stopped){detach();return}
  const modal=!!mount.querySelector('#modal:not([hidden])');
  const target=hasGpu()&&!modal?mount.querySelector('#screen>.baggrid:not(.grow)'):null;
  diagnostics={grid:!!target,hidden:document.hidden,modal,eligible:0,unmapped:0,style:0,geometry:0};
  if(document.hidden){wantedPages.clear();domPages.clear();detach();retainWanted();return}
  if(target!==grid){
   detach();grid=target;
   if(grid){
    position=getComputedStyle(grid).position==='static'?grid.style.position:null;
    if(position!==null)grid.style.position='relative';
    grid.append(canvas);resize.observe(grid);
   }
  }
  const b=canvas.getBoundingClientRect(),overlay=new Set();
  const batches=new Map(),images=[],clips=[];
  wantedPages=new Set();
  // Restore prior DOM state before taking measurements; no paint occurs mid-frame.
  reveal();
  for(const slot of grid?.querySelectorAll(':scope > button.slot.filled:not(.materialSlot):not(.kw47-set):not(.kw47-myth):not(.kw47-shine):not(.moveSelected)')??[]){
   const img=slot.querySelector(':scope > img:not(.kw47Frame)');if(!img)continue;
   diagnostics.eligible++;
   const rect=findRect(domArt.original(img));if(!rect){diagnostics.unmapped++;continue;}
   const style=getComputedStyle(slot),artStyle=getComputedStyle(img);
   if(style.zIndex!=='auto'||style.transform!=='none'||style.filter!=='none'||artStyle.transform!=='none'||artStyle.filter!=='none'||artStyle.objectFit!=='contain'||artStyle.opacity!=='1'){diagnostics.style++;continue;}
   const q=img.getBoundingClientRect();if(q.width<=0||q.height<=0||q.left<b.left-1||q.right>b.right+1||q.top<b.top-1||q.bottom>b.bottom+1){diagnostics.geometry++;continue;}
   const scale=Math.min(q.width/rect.width,q.height/rect.height),w=rect.width*scale,h=rect.height*scale;
   wantedPages.add(rect.page);overlay.add(img);
   if(!residency.has(rect.page))continue;
   touch(rect.page);
   if(!batches.has(rect.page))batches.set(rect.page,[]);
   batches.get(rect.page).push({x:q.left-b.left+(q.width-w)/2,y:q.top-b.top+(q.height-h)/2,w,h,rect});images.push({img,slot});
   const x=q.left-b.left,y=q.top-b.top,r=Math.min(parseFloat(artStyle.borderTopLeftRadius)||0,q.width/2,q.height/2);
   clips.push(`M ${x+r} ${y} H ${x+q.width-r} Q ${x+q.width} ${y} ${x+q.width} ${y+r} V ${y+q.height-r} Q ${x+q.width} ${y+q.height} ${x+q.width-r} ${y+q.height} H ${x+r} Q ${x} ${y+q.height} ${x} ${y+q.height-r} V ${y+r} Q ${x} ${y} ${x+r} ${y} Z`);
  }
  try{
   const dom=domArt.collect(findRect,overlay);
   domPages=dom.pages;
   diagnostics.domRendered=dom.rendered;
   const captures=[];
   for(const [file,rects] of dom.pages){
    wantedPages.add(file);
    if(residency.has(file))captures.push([file,rects]);
   }
   if(captures.length&&!dom.encoding){
    const [file,rects]=captures[0];
    touch(file);
    domArt.capture(device,pages.get(file),rects);
   }
   canvas.style.clipPath=clips.length?`path("${clips.join(' ')}")`:'inset(100%)';
   // Atlas crops share the WebGL framebuffer with inventory draws. Only copy
   // completed inventory frames to the canvas mounted in the grid.
   if(images.length){
    if(!device.render([...batches.values()].flat(),b.width,b.height,devicePixelRatio))throw Error('GPU draw unavailable');
    if(canvas.width!==framebuffer.width)canvas.width=framebuffer.width;
    if(canvas.height!==framebuffer.height)canvas.height=framebuffer.height;
    display.clearRect(0,0,canvas.width,canvas.height);
    display.drawImage(framebuffer,0,0);
   }else if(display){
    display.clearRect(0,0,canvas.width,canvas.height);
   }
   retainWanted();
   // Slots normally create isolated stacking contexts. Only migrated slots
   // release isolation so their z-index 2+ frames/badges paint above the
   // shared z-index 1 canvas, rather than disappearing behind it.
   for(const {img,slot} of images){hidden.set(img,{visibility:img.style.visibility,slot,isolation:slot.style.isolation});slot.style.isolation='auto';img.style.visibility='hidden'}
   const next=[...wantedPages].find(file=>!residency.has(file)&&!failed.has(file)&&canFit(file));
   if(next&&!pending&&(hasGpu()||!dom.encoding))load(next);
   const status=device?.lost?'lost':!hasGpu()?'software':pending&&!images.length?'transcoding':'ready';
   state(status,images.length,[...failed.values()][0]??initialError);
  }catch(e){fallback(e)}
 }
 function fallback(e){
  disabled=true;generation++;clearTimeout(reclaimTimer);detach();
  for(const file of residency.keys())device.release(file);
  residency.clear();format='rgba';initialError=e;state('software',0,e);schedule();
 }
 function pageBytes(file){
  const {width,height}=pages.get(file);
  return width*height*(format==='rgba'?4:1);
 }
 function canFit(file){
  let bytes=pageBytes(file);
  for(const page of residency.keys())if(wantedPages.has(page))bytes+=pageBytes(page);
  return bytes<=textureBudget(format);
 }
 async function load(file){
  pending=true;
  const id=generation,page=pages.get(file),target=hasGpu()?format:'rgba';
  try{
   const buffer=await fetchUniversal(page);
   if(stopped||id!==generation||!wantedPages.has(file))return;
   const decoded=await transcoder.transcode(buffer,target);
   if(stopped||id!==generation||!wantedPages.has(file)||!canFit(file))return;
   if(decoded.width!==page.width||decoded.height!==page.height||decoded.byteLength!==page.width*page.height*(target==='rgba'?4:1))throw Error('Transcoded atlas page dimensions mismatch');
   if(!hasGpu()){
    const rects=domPages.get(file);
    if(rects)domArt.captureRgba(decoded,rects);
    return;
   }
   for(const resident of residency.keys()){
    if(device.bytes+decoded.byteLength<=textureBudget(format))break;
    if(wantedPages.has(resident))continue;
    device.release(resident);residency.delete(resident);
   }
   try{device.uploadDecoded(decoded,file);touch(file)}catch(e){fallback(e)}
  }catch(e){if(id===generation)failed.set(file,e)}
  finally{pending=false;schedule()}
 }
 if(device)device.onChange=(s,e)=>{
  if(s==='lost'){generation++;clearTimeout(reclaimTimer);residency.clear();detach();format='rgba';state('lost');schedule()}
  else if(s==='restored'){generation++;disabled=false;initialError=undefined;failed.clear();format=selectFormat(device.caps);schedule()}else fallback(e)
 };
 observe.observe(mount,{subtree:true,childList:true,attributes:true,attributeFilter:['class','hidden','src']});
 mount.addEventListener('load',schedule,true);
 window.addEventListener('resize',schedule);document.addEventListener('scroll',schedule,true);document.addEventListener('visibilitychange',schedule);
 window.addEventListener('pagehide',e=>{
  if(e.persisted)return;
  stopped=true;generation++;clearTimeout(reclaimTimer);if(frame)cancelAnimationFrame(frame);observe.disconnect();resize.disconnect();detach();device?.dispose();domArt.dispose();transcoder.dispose();
  mount.removeEventListener('load',schedule,true);
  window.removeEventListener('resize',schedule);document.removeEventListener('scroll',schedule,true);document.removeEventListener('visibilitychange',schedule);
 });
 state(device?'ready':'software',0,initialError);schedule();
}
