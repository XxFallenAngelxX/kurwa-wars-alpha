import {SpriteDevice,selectFormat} from './gpu-device.js';
import {fetchPilotManifest,fetchUniversal,transcodeUniversal} from './texture-client.js';
export async function startInventoryGpu(){
 await window.kwOfflineReady;
 const m=await fetchPilotManifest(),base=new URL('../../../',import.meta.url);
 const byPath=new Map(Object.values(m.sprites).map(rect=>[new URL(rect.source,base).pathname,rect]));
 const canvas=document.createElement('canvas');
 canvas.setAttribute('aria-hidden','true');canvas.dataset.kwGpuInventory='1';
 canvas.style.cssText='position:absolute;inset:0;width:100%;height:100%;pointer-events:none;z-index:1';
 const device=new SpriteDevice(canvas),hidden=new Map();
 let frame=0,grid=null,position='',generation=0,format,ready=false,stopped=false;
 const resize=new ResizeObserver(schedule);
 const observe=new MutationObserver(schedule);
 function state(name,rendered=0,error){
  window.kwGpuInventory={state:name,rendered,format,textureBytes:device.bytes,drawCalls:rendered?device.drawCalls:0,...(error?{error:String(error.message||error)}:{})};
 }
 function reveal(){for(const [img,value] of hidden){img.style.visibility=value}hidden.clear()}
 function detach(){
  reveal();canvas.remove();if(grid){resize.unobserve(grid);if(grid.style.position==='relative'&&position!==null)grid.style.position=position;grid=null}
 }
 function schedule(){if(!stopped&&!frame)frame=requestAnimationFrame(draw)}
 function draw(){
  frame=0;if(stopped||!ready||device.lost){detach();return}
  const target=document.querySelector('#screen>.baggrid:not(.grow)');
  if(document.hidden||!target||document.querySelector('#modal:not([hidden])')){detach();state('ready');return}
  if(target!==grid){
   detach();grid=target;position=getComputedStyle(grid).position==='static'?grid.style.position:null;
   if(position!==null)grid.style.position='relative';grid.append(canvas);resize.observe(grid);
  }
  const b=canvas.getBoundingClientRect();
  if(b.width<1||b.height<1){detach();state('ready');return}
  const sprites=[],images=[];
  for(const slot of grid.querySelectorAll(':scope > button.slot.filled:not(.materialSlot):not(.kw47-set):not(.kw47-myth):not(.kw47-shine):not(.moveSelected)')){
   const img=slot.querySelector(':scope > img:not(.kw47Frame)');if(!img)continue;
   const rect=byPath.get(new URL(img.src).pathname);if(!rect)continue;
   const style=getComputedStyle(slot),artStyle=getComputedStyle(img);
   if(style.zIndex!=='auto'||style.transform!=='none'||style.filter!=='none'||artStyle.transform!=='none'||artStyle.filter!=='none'||artStyle.objectFit!=='contain')continue;
   const q=img.getBoundingClientRect();if(q.width<=0||q.height<=0||q.left<b.left-1||q.right>b.right+1||q.top<b.top-1||q.bottom>b.bottom+1)continue;
   const scale=Math.min(q.width/rect.width,q.height/rect.height),w=rect.width*scale,h=rect.height*scale;
   sprites.push({x:q.left-b.left+(q.width-w)/2,y:q.top-b.top+(q.height-h)/2,w,h,rect});images.push(img);
  }
  try{
   if(!device.render(sprites,b.width,b.height,devicePixelRatio))throw Error('GPU draw unavailable');
   reveal();for(const img of images){hidden.set(img,img.style.visibility);img.style.visibility='hidden'}
   state('ready',images.length);
  }catch(e){fallback(e)}
 }
 function fallback(e){ready=false;generation++;detach();state('fallback',0,e)}
 async function load(){
  const id=++generation;ready=false;format=selectFormat(device.caps);state('transcoding');
  const buffer=await fetchUniversal(m),decoded=await transcodeUniversal(buffer,format);
  if(stopped||device.lost||id!==generation)return;
  if(decoded.width!==m.width||decoded.height!==m.height)throw Error('Transcoded dimensions mismatch');
  device.uploadDecoded(decoded);ready=true;state('ready');schedule();
 }
 device.onChange=(s,e)=>{
  if(s==='lost'){ready=false;generation++;detach();state('lost')}
  else if(s==='restored')load().catch(fallback);else fallback(e)
 };
 observe.observe(document.getElementById('mount'),{subtree:true,childList:true,attributes:true,attributeFilter:['class','hidden','src']});
 window.addEventListener('resize',schedule);document.addEventListener('scroll',schedule,true);document.addEventListener('visibilitychange',schedule);
 window.addEventListener('pagehide',e=>{
  if(e.persisted)return;
  stopped=true;generation++;if(frame)cancelAnimationFrame(frame);observe.disconnect();resize.disconnect();detach();device.dispose();
  window.removeEventListener('resize',schedule);document.removeEventListener('scroll',schedule,true);document.removeEventListener('visibilitychange',schedule);
 });
 try{await load()}catch(e){fallback(e)}
}
