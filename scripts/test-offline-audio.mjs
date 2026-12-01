import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
import {webcrypto} from 'node:crypto';
import {Script,createContext,runInNewContext} from 'node:vm';
import {releaseVersion,offlineFiles} from './release-version.mjs';

const root=new URL('../',import.meta.url),handlers={},stores=new Map();
const cacheFor=name=>{
 if(!stores.has(name))stores.set(name,new Map());
 const entries=stores.get(name);
 return {async match(key){const v=entries.get(String(key));return v?new Response(v.body,{status:v.status,headers:v.headers}):undefined},async put(key,response){entries.set(String(key),{body:new Uint8Array(await response.arrayBuffer()),status:response.status,headers:[...response.headers]})},
  async keys(){return [...entries.keys()].map(url=>new Request(url))},async delete(key){return entries.delete(key.url??String(key))}};
};
let wrongPath=null,online=true,failPath='generated/engine-template.js',skipped=0,claimed=0,network=0,transientPath=null,transientFailures=0;
const base='https://example.test/game/';
const bankSource=await readFile(new URL('src/host/audio-bank.js',root),'utf8');
const bank=runInNewContext(bankSource+'\nKW_AUDIO_BANK');
const manifest=offlineFiles(),versionSource=releaseVersion();
const context=createContext({URL,Request,Response,Headers,Promise,Array,Number,String,Math,Error,AbortController,setTimeout,clearTimeout,crypto:webcrypto,TextEncoder,importScripts(path){
 new Script(path.includes('audio-bank')?bankSource:versionSource).runInContext(context);
 },self:{registration:{scope:base},navigator:{get onLine(){return online}},skipWaiting:async()=>{skipped++},clients:{claim:async()=>{claimed++}},addEventListener(type,fn){(handlers[type]??=[]).push(fn)}},
 caches:{open:async name=>cacheFor(name),keys:async()=>[...stores.keys()],delete:async name=>stores.delete(name)},
 fetch:async url=>{network++;if(!online)throw Error('offline');const path=decodeURIComponent(new URL(url).pathname.slice('/game/'.length));if(path===failPath)return new Response(null,{status:503});if(path===transientPath&&transientFailures>0){transientFailures--;return new Response(null,{status:503})}if(path===wrongPath)return new Response('const KW_TEMPLATE="old iframe engine";');
  return new Response(await readFile(new URL(path,root)),{headers:{'Content-Type':path.endsWith('.mp3')?'audio/mpeg':'application/octet-stream'}})}
});
new Script(await readFile(new URL('sw.js',root),'utf8')).runInContext(context);
async function lifecycle(type){let result;handlers[type][0]({waitUntil(p){result=p}});await result}
const old='kwars-web-modular-old-'+base;cacheFor(old);
await assert.rejects(lifecycle('install'),/503/);
assert.equal(skipped,0,'A partial install must not activate');
assert(stores.has(old),'Failed install must retain previous release');
failPath=null;wrongPath='generated/engine-template.js';
await assert.rejects(lifecycle('install'),/Dateiversion stimmt nicht/);assert.equal(skipped,0,'A stale HTTP 200 must not activate');
wrongPath=null;
transientPath='generated/engine-template.js';transientFailures=1;
await lifecycle('install');assert.equal(transientFailures,0,'Transient request must be retried without losing cached files');assert.equal(skipped,1);
await lifecycle('activate');assert.equal(claimed,1);assert(!stores.has(old));
const shell=[...stores.entries()].find(([name])=>name.startsWith('kwars-offline-shell-v2-'))[1];
const art=[...stores.entries()].find(([name])=>name.startsWith('kwars-offline-art-v2-'))[1];
const audio=[...stores.entries()].find(([name])=>name.startsWith('kwars-offline-audio-v4-'))[1];
assert.equal(shell.size+art.size,manifest.length,'All runtime files must be precached');
assert.equal(audio.size,bank.files.length,'All audio files must be precached');
online=false;
async function request(path,range,cache){let result;const req=new Request(new URL(path,base),{...(range?{headers:{Range:range}}:{}),...(cache?{cache}:{})});
 for(const handler of handlers.fetch)handler({request:req,respondWith(p){assert(!result,'Multiple fetch handlers responded');result=p},waitUntil(){}});
 return await result;
}
const before=network;
for(const path of ['', 'index.html?_reload=1','gm.html','generated/engine-template.js?v=old','src/host/asset-loader.js?v=old','world-layout.js','manifest.webmanifest','assets/ui/unknown-enemy.webp','assets/vip/icons/signature-icons.webp?v=old']){
 const response=await request(path,undefined,'reload');assert(response,`Offline route not handled: ${path}`);assert.equal(response.status,200,path);
}
for(const [path] of manifest){const response=await request(path+'?v=runtime');assert(response,`Manifest route not handled: ${path}`);assert.equal(response.status,200,path)}
assert.equal(await request('api/not-a-game-page'),undefined,'Unknown requests must not receive the game HTML');
const track=bank.music[0];
const full=await request(track);assert.equal(full.status,200);const bytes=new Uint8Array(await full.arrayBuffer());
const partial=await request(track,'bytes=10-29');assert.equal(partial.status,206);assert.equal(partial.headers.get('content-range'),`bytes 10-29/${bytes.length}`);assert.deepEqual(new Uint8Array(await partial.arrayBuffer()),bytes.slice(10,30));
const suffix=await request(track,'bytes=-8');assert.deepEqual(new Uint8Array(await suffix.arrayBuffer()),bytes.slice(-8));
assert.equal((await request(track,`bytes=${bytes.length}-`)).status,416);
for(const file of bank.files)assert.equal((await request(file)).status,200);
assert.equal(network,before,'Complete offline release must not request the network');
console.log('OK: '+manifest.length+' offline runtime files, '+bank.files.length+' audio files, cold navigation, reload, ranges and failed-install protection');

async function gate(){const messages=[];let result;handlers.message[0]({data:{type:'KW_CACHE_READY'},ports:[{postMessage:m=>messages.push(m)}],waitUntil(p){result=p}});await result;return messages}
const good=await gate();assert.equal(good.at(-1).type,'ready');assert.equal(good.at(-1).done,manifest.length+bank.files.length);
assert.equal(network,before,'Warm startup must not download files again');
const lost=[...art.keys()][0];art.delete(lost);
const broken=await gate();assert.equal(broken.at(-1).type,'error','Missing asset while offline must block startup');
online=true;const repaired=await gate();assert.equal(repaired.at(-1).type,'ready');assert(art.has(lost));assert.equal(network,before+2,'One failed repair and one successful repair');
console.log('OK startup gate verifies complete offline cache, blocks missing data and repairs only missing files');

const engineKey=base+'generated/engine-template.js',engineEntry=shell.get(engineKey);
shell.set(engineKey,{...engineEntry,body:new TextEncoder().encode('const KW_TEMPLATE="old iframe engine";')});
const beforeRepair=network;
const recovered=await gate();assert.equal(recovered.at(-1).type,'ready');assert.equal(recovered.at(-1).protocol,2);assert.deepEqual(Array.from(recovered.at(-1).repairedShell),['generated/engine-template.js']);
assert.equal(network,beforeRepair+1,'Repair exactly one stale engine file');
assert.deepEqual(shell.get(engineKey).body,engineEntry.body);
console.log('OK stale engine response rejected; mixed cached release repaired without downloading artwork');
