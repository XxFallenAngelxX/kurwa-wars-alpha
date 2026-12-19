import {readFile,realpath} from 'node:fs/promises';
import {resolve,relative,isAbsolute,extname,sep} from 'node:path';

const types={'.html':'text/html; charset=utf-8','.js':'text/javascript; charset=utf-8','.css':'text/css; charset=utf-8','.json':'application/json','.webmanifest':'application/manifest+json','.png':'image/png','.webp':'image/webp','.gif':'image/gif','.jpg':'image/jpeg','.jpeg':'image/jpeg','.mp3':'audio/mpeg','.ogg':'audio/ogg','.wav':'audio/wav','.svg':'image/svg+xml','.ktx2':'image/ktx2','.wasm':'application/wasm'};
const entries=new Set(['index.html','gm.html','gpu-preview.html','manifest.webmanifest','world-layout.js','sw.js','release.json','assets/registry.js','generated/engine-template.js','generated/sw-version.js']);
function publicPath(path){
 if(path.split('/').some(part=>!part||part.startsWith('.'))||path.includes('\\'))return false;
 return entries.has(path)||/^src\/host\/(?:renderer\/)?[a-z0-9-]+\.js$/.test(path)||path==='src/styles/shell.css'||(/^assets\//.test(path)&&/\.(?:webp|png|jpe?g|gif|svg|mp3|ogg|wav|ktx2|wasm)$/.test(path))||/^assets\/gpu-(?:runtime|preview)\/[a-z0-9-]+\.(?:json|js)$/.test(path);
}
function within(root,path){const rel=relative(root,path);return rel!=='..'&&!rel.startsWith('..'+sep)&&!isAbsolute(rel)}

export function staticHandler({root,compile}){
 return async(req,res)=>{
  const send=status=>{res.writeHead(status,{'Content-Type':'text/plain; charset=utf-8','Cache-Control':'no-store','X-Content-Type-Options':'nosniff'});res.end(req.method==='HEAD'?undefined:({400:'Bad request',403:'Forbidden',404:'Not found',405:'Method not allowed',500:'Internal server error'}[status]))};
  if(!['GET','HEAD'].includes(req.method)){res.setHeader('Allow','GET, HEAD');return send(405)}
  let path;
  try{path=decodeURIComponent(new URL(req.url,'http://localhost').pathname).slice(1)||'index.html'}catch{return send(400)}
  if(!publicPath(path))return send(403);
  try{
   const base=await realpath(root),file=await realpath(resolve(root,path));
   if(!within(base,file))return send(403);
   const data=path==='generated/engine-template.js'&&compile?compile():await readFile(file);
   res.writeHead(200,{'Content-Type':types[extname(path)]||'application/octet-stream','Cache-Control':'no-store','X-Content-Type-Options':'nosniff','Content-Length':Buffer.byteLength(data)});
   res.end(req.method==='HEAD'?undefined:data);
  }catch(error){return send(['ENOENT','ENOTDIR','EISDIR'].includes(error.code)?404:500)}
 };
}
