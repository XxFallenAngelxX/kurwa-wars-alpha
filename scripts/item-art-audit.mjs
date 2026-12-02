// Catalog-derived asset identities; no gameplay or runtime side effects.
import assert from 'node:assert/strict';
import {runInNewContext} from 'node:vm';
import {execFileSync} from 'node:child_process';
import {statSync,readdirSync} from 'node:fs';
import {resolve} from 'node:path';
import {fileURLToPath} from 'node:url';
import {root,read,rawIndex} from './engine-build.mjs';
import {assetRegistry,offlineFiles} from './release-version.mjs';

export function itemCatalogSnapshot(){
 const source=read('src/engine/core/02-content-items.js');
 const section=(a,b)=>{const start=source.indexOf(a),end=source.indexOf(b,start);assert(start>=0&&end>start,'Missing catalog section '+a);return source.slice(start,end)};
 const data={};
 runInNewContext(section('const portrait=','function itemArt')+section('const ITEM_TITLE_VARIANTS=','function make(')+section('const UNIQUE_BASE=','const REGULAR_POOL=')+';this.catalogData={catalog,sprites,spriteMap}',data);
 const {catalog,sprites,spriteMap}=data.catalogData;
 return Array.from(catalog,(row,id)=>{
  const sprite=spriteMap[id],art=sprites[sprite],key=typeof art==='string'&&art.match(/^@@LOCAL:([^@]+)@@$/)?.[1];
  assert(key,'Missing local item art '+id);
  return {id,name:row[0],slot:row[1],sprite,key};
 });
}
export function verifyItemArtIdentity(registry=assetRegistry()){
 const rows=itemCatalogSnapshot(),aliases=rawIndex(),baseline=JSON.parse(read('scripts/fixtures/item-art-baseline.json'));
 for(const [id,slot,sprite,key] of baseline.items){
  const row=rows[id];
  assert(row&&row.slot===slot&&row.sprite===sprite&&row.key===key,'Existing item identity changed: '+id);
  assert.equal(registry[key]?.[0],aliases[key],'Legacy item asset alias mismatch: '+key);
  assert(aliases[key],'Missing legacy item asset alias: '+key);
 }
 for(const row of rows)assert(registry[row.key],'Unregistered item asset: '+row.key);
 return rows;
}
function walk(dir){return readdirSync(resolve(root,dir),{withFileTypes:true}).flatMap(x=>x.isDirectory()?walk(dir+'/'+x.name):[dir+'/'+x.name]);}
export function assetReport(){
 const registry=assetRegistry(),items=verifyItemArtIdentity(registry),groups=new Map(),refs=new Map();
 for(const row of items){if(!groups.has(row.key))groups.set(row.key,[]);groups.get(row.key).push(row);}
 for(const file of walk('src').filter(x=>/\.(?:js|css|html)$/.test(x))){
  for(const match of read(file).matchAll(/@@LOCAL:([^@]+)@@/g)){
   if(!refs.has(match[1]))refs.set(match[1],new Set());
   refs.get(match[1]).add(file);
  }
 }
 const entries=Object.entries(registry).map(([key,[path,hash]])=>({key,path,hash,bytes:statSync(resolve(root,path)).size,category:groups.has(key)?'item':path.startsWith('assets/portraits/')?'portrait':'raw-review',references:[...(refs.get(key)||[])].sort(),items:groups.get(key)||[]}));
 const offline=offlineFiles();
 const summary={};
 for(const entry of entries){const x=summary[entry.category]??={files:0,bytes:0};x.files++;x.bytes+=entry.bytes;}
 return {sourceCommit:execFileSync('git',['rev-parse','HEAD'],{cwd:root,encoding:'utf8'}).trim(),version:JSON.parse(read('package.json')).version,registeredAssets:entries.length,itemCount:items.length,sharedItemSprites:[...groups.values()].filter(x=>x.length>1).length,offline:{files:offline.length,bytes:offline.reduce((n,[p])=>n+statSync(resolve(root,p)).size,0)},summary,entries};
}
if(process.argv[1]&&resolve(process.argv[1])===fileURLToPath(import.meta.url))console.log(JSON.stringify(assetReport(),null,2));
