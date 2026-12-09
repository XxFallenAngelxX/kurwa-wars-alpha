import {readFileSync,writeFileSync,mkdirSync,existsSync} from 'node:fs';
import {resolve,dirname} from 'node:path';
import {fileURLToPath} from 'node:url';
import {Script} from 'node:vm';
import {createHash} from 'node:crypto';
export const root=resolve(dirname(fileURLToPath(import.meta.url)),'..');
export const read=p=>readFileSync(resolve(root,p),'utf8').replace(/\r\n/g,'\n');
// package.json is the single source of the visible game version.
function frameSource(){
 const version=JSON.parse(read('package.json')).version;
 if(typeof version!=='string'||!/^\d+\.\d+\.\d+(?:-[0-9A-Za-z.-]+)?$/.test(version))throw Error('Invalid game version');
 return read('src/engine/frame.html').replaceAll('@@KW_VERSION@@',version);
}
export function template(){
 const manifest=JSON.parse(read('src/engine/manifest.json'));
 const used=new Set();
 const html=frameSource().replace(/@@KW_BLOCK_\d+@@/g,key=>{
  if(!manifest[key]||used.has(key))throw Error('Unknown or duplicate engine block: '+key);
  used.add(key);return manifest[key].map(read).join('');
 });
 if(used.size!==Object.keys(manifest).length)throw Error('Unused engine blocks');
 for(const m of html.matchAll(/<script\b[^>]*>([\s\S]*?)<\/script>/gi))new Script(m[1],{filename:'engine script at '+m.index});
 return html;
}
export function portraitIndex(){return JSON.parse(read('assets/portrait-index.json'));}
export function rawIndex(){
 const mapped=JSON.parse(read('assets/raw-index.json'));
 const used=new Set();
 for(const [key,path] of Object.entries(mapped)){
  if(!/^[A-Za-z0-9_.-]+\.webp$/.test(key)||!/^assets\/raw\/images\/items\/[a-z0-9-]+\.webp$/.test(path)||used.has(path))throw Error('Invalid raw asset alias '+key);
  used.add(path);
 }
 return mapped;
}
export function itemAtlas(){
 const manifest='assets/gpu-runtime/manifest.json';
 if(!existsSync(resolve(root,manifest)))return null;
 const atlas=JSON.parse(read(manifest)),raw=rawIndex();
 if(atlas.schema!==2||!atlas.pages?.length||!atlas.sprites||Object.keys(atlas.sprites).length!==Object.keys(raw).length)throw Error('Incomplete runtime item atlas');
 for(const [key,path] of Object.entries(raw)){
  const rect=atlas.sprites[key];
  if(rect?.source!==path||!Number.isInteger(rect.width)||!Number.isInteger(rect.height)||rect.width<1||rect.height<1)throw Error('Invalid runtime item art for '+key);
 }
 return atlas;
}
// Compile the existing engine into one classic script. No second document or runtime HTML transport.
export function generated(){
 const portraits=portraitIndex(),rawAliases=rawIndex(),atlas=itemAtlas();
 const resolveAssets=text=>text.replace(/@@LOCAL:([^@]+)@@/g,(_,key)=>{
  const rect=atlas?.sprites[key];
  if(rect){
   // Preserve the original intrinsic box until its KTX2 crop is ready.
   const empty=encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" width="'+rect.width+'" height="'+rect.height+'"/>');
   return 'data:image/svg+xml,'+empty+'#kw-item='+rect.source;
  }
  const portrait=portraits[key]||'assets/portraits/'+key,raw='assets/raw/images/'+key;
  const path=Object.hasOwn(rawAliases,key)?rawAliases[key]:Object.hasOwn(portraits,key)||existsSync(resolve(root,portrait))?portrait:raw;
  const bytes=readFileSync(resolve(root,path)),hash=createHash('sha1').update('blob '+bytes.length+'\0').update(bytes).digest('hex');
  return './'+path+'?v='+hash.slice(0,16);
 });
 const manifest=JSON.parse(read('src/engine/manifest.json')),paths=Object.values(manifest).flat();
 const markup=resolveAssets(frameSource().match(/<body>([\s\S]*?)<script>/i)?.[1]||'');
 if(!markup)throw Error('Engine mount markup missing');
 const styles=resolveAssets(paths.filter(p=>p.endsWith('.css')).map(read).join('\n'));
 const code=resolveAssets(paths.filter(p=>p.endsWith('.js')).map(read).join('\n'));
 // The engine AudioGame facade owns NPC text only; the host AudioGame owns real audio.
 const source="// GENERATED: npm run build; direct browser engine.\n'use strict';\n"+
  "document.getElementById('gameStyles').textContent="+JSON.stringify(styles)+";\n"+
  "document.getElementById('mount').innerHTML="+JSON.stringify(markup)+";\n"+
  code.replace(/\bAudioGame\b/g,'kwEngineAudioGame').replace(/\bparent\./g,'window.')+"\n// All engine tables and feature wrappers are initialized.\nmigrateMyth52();\ngemLab();\ngemStash();\nrender();\nwindow.kwEngineBootComplete=true;\n";
 new Script(source,{filename:'generated direct engine'});
 return source;
}
export function build(){const p=resolve(root,'generated/engine-template.js');mkdirSync(dirname(p),{recursive:true});writeFileSync(p,generated(),'utf8');return p}
