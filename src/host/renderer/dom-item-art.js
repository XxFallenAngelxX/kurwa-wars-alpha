// Keep native <img> layout and CSS composition for animated, clipped and
// styled surfaces. The same SpriteDevice draws the atlas pixels for these images.
const IMAGE_BUDGET=16*1024*1024;

export function createDomItemArt(mount,schedule){
 const images=new WeakMap(),cache=new Map(),encoding=new Set(),failed=new Set();
 const scratch=document.createElement('canvas'),ctx=scratch.getContext('2d');
 let bytes=0,stopped=false,visible=new Set();

 function original(img){
  const entry=images.get(img);
  return entry?.url===img.src?entry.source:img.src;
 }
 function trim(){
  for(const [source,entry] of cache){
   if(bytes<=IMAGE_BUDGET)break;
   // Keep URLs alive while any connected image uses them, including hidden modals.
   if(visible.has(source))continue;
   URL.revokeObjectURL(entry.url);
   bytes-=entry.bytes;
   cache.delete(source);
  }
 }
 function collect(findRect,overlay){
  const pages=new Map(),priority=new Map(),modal=mount.querySelector('#modal:not([hidden])');
  visible=new Set();
  let rendered=0;
  for(const img of mount.querySelectorAll('img[src]')){
   const source=original(img),rect=findRect(source);
   if(!rect)continue;
   const displayed=img.getClientRects().length>0;
   const entry=cache.get(rect.source),swapped=images.get(img)?.url===img.src;
   if(displayed||swapped)visible.add(rect.source);
   if(!displayed||overlay.has(img))continue;
   if(entry){
    cache.delete(rect.source);cache.set(rect.source,entry);
    if(!swapped){
     images.set(img,{source,url:entry.url});
     img.src=entry.url;
    }
    if(img.complete&&img.naturalWidth)rendered++;
   }else if(!encoding.has(rect.source)&&!failed.has(rect.source)&&ctx){
    if(!pages.has(rect.page))pages.set(rect.page,new Map());
    pages.get(rect.page).set(rect.source,rect);
    const box=img.getBoundingClientRect();
    const rank=modal?.contains(img)?0:box.right>0&&box.bottom>0&&box.left<innerWidth&&box.top<innerHeight?1:2;
    priority.set(rect.page,Math.min(rank,priority.get(rect.page)??2));
   }
  }
  trim();
  return {pages:new Map([...pages].sort(([a],[b])=>priority.get(a)-priority.get(b))),rendered,encoding:encoding.size};
 }
 function encode(rects,paint){
  for(const rect of rects.values()){
   const {source,x,y,width,height}=rect;
   scratch.width=width;scratch.height=height;
   paint(x,y,width,height);
   encoding.add(source);
   scratch.toBlob(blob=>{
    encoding.delete(source);
    if(stopped)return;
    if(!blob){failed.add(source);schedule();return}
    const entry={url:URL.createObjectURL(blob),bytes:blob.size+width*height*4};
    cache.set(source,entry);bytes+=entry.bytes;
    trim();schedule();
   });
  }
 }
 function capture(device,page,rects){
  const sprites=[...rects.values()].map(rect=>({x:rect.x,y:rect.y,w:rect.width,h:rect.height,rect}));
  if(!device.render(sprites,page.width,page.height))throw Error('GPU image capture unavailable');
  encode(rects,(x,y,width,height)=>ctx.drawImage(device.canvas,x,y,width,height,0,0,width,height));
 }
 function captureRgba(decoded,rects){
  if(!ctx)throw Error('Canvas 2D unavailable');
  encode(rects,(x,y,width,height)=>{
   const image=ctx.createImageData(width,height);
   for(let row=0;row<height;row++){
    const offset=((y+row)*decoded.width+x)*4;
    image.data.set(decoded.data.subarray(offset,offset+width*4),row*width*4);
   }
   ctx.putImageData(image,0,0);
  });
 }
 function dispose(){
  stopped=true;
  for(const img of mount.querySelectorAll('img[src]')){
   const entry=images.get(img);
   if(entry?.url===img.src)img.src=entry.source;
  }
  for(const entry of cache.values())URL.revokeObjectURL(entry.url);
  cache.clear();visible.clear();bytes=0;scratch.width=0;scratch.height=0;
 }
 return {original,collect,capture,captureRgba,dispose};
}
