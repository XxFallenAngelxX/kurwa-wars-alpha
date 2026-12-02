import {SpriteDevice,selectFormat} from './gpu-device.js';
const stage=document.getElementById('stage'),canvas=document.getElementById('gpu'),slots=document.getElementById('slots'),status=document.getElementById('status'),selection=document.getElementById('selection');
const base=new URL('./assets/gpu-preview/',document.baseURI);
let device,manifest,buffer,format,generation=0,observer;
function draw(){
 if(!device||!manifest||device.lost||!device.texture)return;
 const box=stage.getBoundingClientRect(),cell=box.width/4;
 const sprites=Object.values(manifest.sprites).map(rect=>{
  const slot=rect.slot%16,w=cell*.86,h=cell*.86,scale=Math.min(w/rect.width,h/rect.height);
  const dw=rect.width*scale,dh=rect.height*scale;
  return {x:(slot%4)*cell+(cell-dw)/2,y:Math.floor(slot/4)*cell+(cell-dh)/2,w:dw,h:dh,rect};
 });
 device.render(sprites,box.width,box.height,devicePixelRatio);
 status.textContent=JSON.stringify({format,textureBytes:device.bytes,drawCalls:device.drawCalls,sprites:sprites.length,caps:device.caps},null,2);
 window.kwGpuPreview={ready:true,format,textureBytes:device.bytes,drawCalls:device.drawCalls,sprites:sprites.length};
}
async function load(){
 const id=++generation;format=selectFormat(device.caps);
 const entry=manifest.formats[format],response=await fetch(new URL(entry.file,base));
 if(!response.ok)throw Error('KTX2 download failed');
 const data=await response.arrayBuffer();
 const digest=[...new Uint8Array(await crypto.subtle.digest('SHA-256',data))].map(x=>x.toString(16).padStart(2,'0')).join('');
 if(data.byteLength!==entry.bytes||digest!==entry.sha256)throw Error('KTX2 integrity mismatch');
 if(id!==generation||device.lost)return;
 buffer=data;device.upload(buffer);buffer=null;draw();
}
function fail(e){status.textContent=String(e.message||e);window.kwGpuPreview={ready:false,error:status.textContent};}
try{
 device=new SpriteDevice(canvas);
 const response=await fetch(new URL('manifest.json',base));if(!response.ok)throw Error('Preview manifest missing');manifest=await response.json();
 const bySlot=new Map(Object.entries(manifest.sprites).map(([key,rect])=>[rect.slot%16,key]));
 for(let i=0;i<16;i++){
  const button=document.createElement('button'),key=bySlot.get(i);button.disabled=!key;button.setAttribute('aria-label',key||'Leer');button.onclick=()=>{selection.textContent=key};slots.append(button);
 }
 device.onChange=(state,error)=>{if(state==='lost'){generation++;window.kwGpuPreview={ready:false,lost:true};status.textContent='GPU context lost';}else if(state==='restored')load().catch(fail);else fail(error)};
 observer=new ResizeObserver(()=>{try{draw()}catch(e){fail(e)}});observer.observe(stage);
 await load();
 window.addEventListener('pagehide',e=>{if(!e.persisted){observer.disconnect();generation++;device.dispose()}});
}catch(e){fail(e)}
