import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {runInNewContext} from 'node:vm';

async function scenario(initialController){
 const listeners={},intervals=[],calls={reload:0,save:0,update:0},state={safe:true,editor:false,saveOK:true};
 const reg={update:async()=>{calls.update++}};
 const sw={controller:initialController?{postMessage(msg,ports){ports[0].onmessage?.({data:{type:'ready',done:1,total:1,protocol:2,repairedShell:[]}})}}:null,addEventListener:(n,fn)=>{if(n==='controllerchange'&&listeners[n]){const prev=listeners[n];listeners[n]=()=>{prev();fn()}}else listeners[n]=fn},removeEventListener(){},register:async()=>reg};
 const context={navigator:{serviceWorker:sw,onLine:true},document:{hidden:false,activeElement:null,getElementById:()=>state.editor?{querySelector:()=>({})}:null,addEventListener(){}},
  location:{reload:()=>calls.reload++},
  window:{isSecureContext:true,kwBoot:{finished:true},__canReloadForUpdate:()=>state.safe,__save48:()=>{calls.save++;return state.saveOK},addEventListener(){}},setInterval:fn=>intervals.push(fn),setTimeout:()=>0,clearTimeout(){},MessageChannel:class{constructor(){this.port1={close(){}};this.port2=this.port1}},console};
 runInNewContext(readFileSync(new URL('../src/host/register-sw.js',import.meta.url),'utf8'),context);
 await Promise.resolve();await Promise.resolve();
 return {listeners,intervals,calls,state};
}
const first=await scenario(null);first.listeners.controllerchange();assert.equal(first.calls.reload,0,'first install must not reload');
const active=await scenario({});active.state.safe=false;active.listeners.controllerchange();assert.equal(active.calls.reload,0,'fight or modal must not be interrupted');
active.state.safe=true;active.state.editor=true;for(const tick of active.intervals)tick();assert.equal(active.calls.reload,0,'editor must not be interrupted');
active.state.editor=false;active.state.saveOK=false;for(const tick of active.intervals)tick();assert.equal(active.calls.reload,0,'failed save must postpone reload');
active.state.saveOK=true;for(const tick of active.intervals)tick();assert.equal(active.calls.reload,1,'retry only after durable save succeeds');
for(const tick of active.intervals)tick();assert.equal(active.calls.reload,1,'must not reload repeatedly');
console.log('OK: first install, deferred update, save and single reload');

// Warm reload must not accept the previous cache while release discovery is running.
{
 const source=readFileSync(new URL('../src/host/register-sw.js',import.meta.url),'utf8').split('// Apply a new service worker')[0];
 const makeEvents=obj=>{const listeners=new Map();return Object.assign(obj,{addEventListener(n,f){if(!listeners.has(n))listeners.set(n,new Set());listeners.get(n).add(f)},removeEventListener(n,f){listeners.get(n)?.delete(f)},emit(n){for(const f of [...(listeners.get(n)||[])])f()}})};
 const flush=async()=>{for(let i=0;i<16;i++)await Promise.resolve()};
 async function boot({online=true,install=false,registrationPending=false,cacheError=false}={}){
  let releaseDiscovery,resolveRegistration,requests=0,updates=0;
  const old=makeEvents({postMessage(msg,ports){requests++;ports[0].onmessage({data:cacheError?{type:'error',message:'missing verified file'}:{type:'ready',done:1,total:1,protocol:2,repairedShell:[]}})}});
  const sw=makeEvents({controller:old}),worker=makeEvents({state:'installing'});
  const reg={installing:null,waiting:null,update(){updates++;return new Promise(resolve=>{releaseDiscovery=()=>{if(install)reg.installing=worker;resolve()}})}};
  const ctx={navigator:{onLine:online},window:makeEvents({kwBoot:{finished:false,stage(){}}}),setTimeout:()=>1,clearTimeout(){},console,location:{reload(){}},MessageChannel:class{constructor(){this.port1={close(){}};this.port2=this.port1}}};
  runInNewContext(source,ctx);
  const registration=registrationPending?new Promise(resolve=>{resolveRegistration=()=>resolve(reg)}):Promise.resolve(reg);
  const ready=ctx.kwWaitForCache(sw,registration);ready.catch(()=>{});
  await flush();
  return {ready,sw,worker,reg,discover:()=>releaseDiscovery?.(),releaseRegistration:()=>resolveRegistration?.(),disconnect:()=>{ctx.navigator.onLine=false;ctx.window.emit('offline')},requests:()=>requests,updates:()=>updates};
 }
 const unchanged=await boot();assert.equal(unchanged.requests(),0);assert.equal(unchanged.updates(),1);
 unchanged.discover();await unchanged.ready;assert.equal(unchanged.requests(),1,'unchanged release validates cached files');
 const offline=await boot({online:false});await offline.ready;assert.equal(offline.updates(),0);assert.equal(offline.requests(),1);
 const offlinePending=await boot({online:false,registrationPending:true});
 assert.equal(offlinePending.requests(),1,'offline cache handshake must not wait for registration');
 await offlinePending.ready;assert.equal(offlinePending.updates(),0);offlinePending.releaseRegistration();await flush();assert.equal(offlinePending.requests(),1);
 const dropped=await boot({registrationPending:true});assert.equal(dropped.requests(),0);dropped.disconnect();
 assert.equal(dropped.requests(),1,'network loss during registration must unblock active cache verification');await dropped.ready;dropped.releaseRegistration();await flush();assert.equal(dropped.updates(),0);
 const invalid=await boot({online:false,registrationPending:true,cacheError:true});
 await assert.rejects(invalid.ready,/missing verified file/,'offline startup must still reject an incomplete release');
 const pending=await boot({install:true});pending.discover();await flush();
 assert.equal(pending.requests(),0,'known install must block old cache gate');
 pending.worker.state='redundant';pending.worker.emit('statechange');await pending.ready;
 assert.equal(pending.requests(),1,'failed update may fall back to complete old release');
 const updated=await boot({install:true});updated.discover();await flush();
 updated.sw.controller=updated.worker;updated.worker.state='activated';updated.sw.emit('controllerchange');updated.worker.emit('statechange');await flush();
 assert.equal(updated.requests(),0,'controller replacement requires existing safe document reload, not old shell startup');
 console.log('OK: online release discovery, offline fallback, pending registration/network loss, incomplete cache rejection and controller replacement');
}


// Quota errors must not hide readable existing saves or permanently disable writes.
const bridgeSource=readFileSync(new URL('../src/host/engine-bridge.js',import.meta.url),'utf8');
const data=new Map([['kwars5','existing save']]);let blocked=true;
const storage={getItem:k=>data.get(k)??null,setItem(k,v){if(blocked)throw Error('quota');data.set(k,v)},removeItem:k=>data.delete(k)};
const ctx={window:{},localStorage:storage};
runInNewContext(bridgeSource.slice(0,bridgeSource.indexOf('// A persistent save warning')),ctx);
assert.equal(ctx.window.kwLocalStore.getItem('kwars5'),'existing save');
assert.throws(()=>ctx.window.kwLocalStore.setItem('kwars5','new save'),/quota/);
assert.equal(ctx.window.kwLocalStore.getItem('kwars5'),'existing save');
blocked=false;ctx.window.kwLocalStore.setItem('kwars5','new save');assert.equal(ctx.window.kwLocalStore.getItem('kwars5'),'new save');
console.log('OK readable save survives quota failure and writes recover');

// Storage errors have their own persistent warning; response handling must not use the removed probe flag.
const browserUiSource=readFileSync(new URL('../src/host/browser-ui.js',import.meta.url),'utf8');
assert.doesNotMatch(browserUiSource,/\bkwStorageOK\b/);
assert.doesNotMatch(bridgeSource,/\bkwStorageOK\b/);
assert(browserUiSource.includes('window.kwPresentGame='));
console.log('OK response handling no longer references removed storage probe');

// Strict validation and profile-local recovery: invalid data must be archived before replacement.
const profileSource=readFileSync(new URL('../src/engine/core/03-profiles-saves-gm.js',import.meta.url),'utf8');
const loadCode=profileSource.slice(profileSource.indexOf('function kwReclassifyStoredItems('),profileSource.indexOf('kwSavedRaw=serverBoot?'));
let freshCalls=0;const load=new Function('fresh',readFileSync(new URL('../src/engine/core/02-progression-curves.js',import.meta.url),'utf8')+'const GEAR_SLOTS=8,catalog=[["test",0]];'+loadCode+'return {load:kwLoadCurrentState,validate:kwValidateCurrentState,recover:kwRecoverLocalState}')(()=>{freshCalls++;return {new:true}});
const valid={version:9,balanceVersion:13,contentVersion:14,progressionRevision:1,level:20,xp:100,gold:200,energy:75,stats:[10,20,30,40,50],gearRevision:2,eq:Array(8).fill(null),bag:[],d:[3],keys:[true],rooms:Array(13).fill(0)};
assert.deepEqual(load.load(JSON.stringify(valid)),valid);assert.equal(freshCalls,0);
assert.deepEqual(load.load(JSON.stringify({...valid,gearRevision:undefined,eq:Array(6).fill(null)})),valid);
for(const raw of ['','{bad','null','{}',JSON.stringify({...valid,version:8}),JSON.stringify({...valid,eq:[]})])assert.throws(()=>load.load(raw),/Spielstand/);
assert.equal(freshCalls,0);assert.deepEqual(load.load(null),{new:true});assert.equal(freshCalls,1);
const backups=new Map(),storageRecovery={getItem:k=>backups.get(k)??null,setItem:(k,v)=>backups.set(k,v)};const recovery=load.recover('{bad',storageRecovery,'kwars5:test');assert.equal(recovery.recovered,true);assert.equal(recovery.writable,true);assert.equal(backups.get(recovery.backupKey),'{bad');assert.deepEqual(recovery.state,{new:true});assert.equal(load.recover(JSON.stringify(valid),storageRecovery,'kwars5:test').recovered,false);assert.equal(load.recover('{bad',{getItem:()=>null,setItem(){throw Error('quota')}},'kwars5:test').writable,false);
for(const legacy of ['kwars3','kwars4','function migrate('])assert(!profileSource.includes(legacy),'Legacy save loader remains: '+legacy);
const progression=readFileSync(new URL('../src/engine/core/04-progression.js',import.meta.url),'utf8');
const saveCode=progression.slice(progression.indexOf('let kwSaveFailed=false;'),progression.indexOf('}function note(t)')+1);
let raw=JSON.stringify(valid),writes=0;
const storage2={getItem:()=>raw,setItem(k,v){writes++;raw=v}};
const saveContext={localStorage:storage2,key:'kwars5',s:structuredClone(valid),kwSavedRaw:raw,kwSaveWritable:true,serverBoot:null,parent:{kwSaveWarning(){}},hubLabel:x=>x};
runInNewContext(saveCode+';this.save=save;',saveContext);
assert.equal(saveContext.save(),true);assert.equal(writes,0,'unchanged save does not rewrite storage');
saveContext.s.gold++;assert.equal(saveContext.save(),true);assert.equal(writes,1);
raw=JSON.stringify({...valid,gold:saveContext.s.gold+1});saveContext.s.gold++;assert.equal(saveContext.save(),true,'Identical already-persisted state is not a conflict');assert.equal(writes,1);
raw='newer-tab-save';assert.equal(saveContext.save(),false);assert.equal(raw,'newer-tab-save');assert.equal(writes,1);
saveContext.kwSaveWritable=false;assert.equal(saveContext.save(),false);assert.equal(writes,1);
console.log('OK current saves, profile-local corruption archive/recovery, duplicate writes and stale-tab protection');
const direct=readFileSync(new URL('../src/engine/features/04-interface-updates.js',import.meta.url),'utf8');
for(const text of [direct,browserUiSource,bridgeSource])for(const retired of ['__snapshot','__act(','kwFrame.contentWindow','localApi(','kwComparableMarkup','/api/game/poll'])assert(!text.includes(retired),'Retired rendering transport: '+retired);
assert(direct.includes('function kwPresent()'));assert(bridgeSource.includes("script.src='./generated/engine-template.js'"));
console.log('OK direct browser renderer; retired snapshot and API transport absent');


// Malformed gem stash entries must not crash inventory or hide valid balances.
{
 const gems=readFileSync(new URL('../src/engine/core/09-gems.js',import.meta.url),'utf8');
 const start=gems.indexOf('function gemLab('),end=gems.indexOf('const gemBaseCraftingEntries=');
 if(start<0||end<0)throw Error('Gem storage recovery helpers missing');
 const code=gems.slice(start,end);
 const ctx={
  GEM_FUSION_SLOTS:5,
  s:{level:20,gemLab:{stash:[null,{material:'gem:sapphire:100',qty:4},{material:'invalid',qty:9},{material:'gem:sapphire:100',qty:3},{material:'gem:ruby:1',qty:0},{material:'gem:emerald:1',qty:2.5}]},bag:[],hq:{warehouse:[]}},
  gemData:k=>typeof k==='string'&&/^gem:(sapphire|ruby|emerald|topaz):[0-9]+$/.test(k),
 };
 runInNewContext(code+';this.result={stash:gemStash(),sapphire:gemStashCount(\'gem:sapphire:100\'),ruby:gemStashCount(\'gem:ruby:1\'),emerald:gemStashCount(\'gem:emerald:1\')};',ctx);
 assert.equal(ctx.result.sapphire,7);
 assert.equal(ctx.result.ruby,0);
 assert.equal(ctx.result.emerald,0);
 assert.equal(JSON.stringify(ctx.result.stash),JSON.stringify([{material:'gem:sapphire:100',qty:7}]));
 const legacy={gemLab:{job:{out:'gem:topaz:2',start:10,end:20}}};
 const malformed={gemLab:{jobs:[{out:'invalid',start:10,end:20},{out:'gem:ruby:2',start:30,end:20},null,{out:'gem:emerald:2',start:10,end:20},{out:'gem:topaz:2',start:10,end:20},{out:'gem:topaz:3',start:10,end:20}]}};
 const roots=[{gemLab:'invalid'}, {gemLab:null}, legacy, malformed];
 const normalized=roots.map(state=>runInNewContext(code+';this.result=gemLab(s);', {...ctx,s:state}));
 assert.equal(normalized[0].jobs.length,5);
 assert.equal(normalized[1].jobs.length,5);
 assert.equal(normalized[2].jobs[0].out,'gem:topaz:2');
 assert.equal(normalized[3].jobs.length,5);
 assert.equal(normalized[3].jobs[0],null);
 assert.equal(normalized[3].jobs[1],null);
 assert.equal(normalized[3].jobs[3].out,'gem:emerald:2');
 console.log('OK malformed gem stash and fusion state recovery; valid legacy job preserved');
}


// Material accounting ignores malformed inventory rows and consumes only verified quantities.
{
 const source=readFileSync(new URL('../src/engine/core/05-materials-enemies.js',import.meta.url),'utf8');
 const lines=source.split('\n');
 const pick=prefix=>{const line=lines.find(x=>x.startsWith(prefix));if(!line)throw Error('Missing material helper: '+prefix);return line};
 const code=[pick('function craftingEntries('),pick('function materialCount('),pick('function consumeMaterials(')].join('\n');
 const state={bag:[null,{material:'scrap',qty:'10'},{material:'scrap',qty:3},{material:'scrap',qty:8,locked:true},{material:'unknown',qty:100},{material:'scrap',qty:-2},{material:'scrap',qty:2.5}],hq:{warehouse:[{material:'scrap',qty:4}]}};
 const context={s:state,materialDef:k=>k==='scrap'?{id:'scrap'}:undefined,isMaterial:i=>!!i&&i.material==='scrap'};
 runInNewContext(code+';this.result={count:materialCount("scrap"),invalid:materialCount("unknown"),consumed:consumeMaterials({scrap:6}),remaining:materialCount("scrap"),rejected:consumeMaterials({scrap:99}),unknown:consumeMaterials({unknown:1})};',context);
 assert.equal(context.result.count,7);
 assert.equal(context.result.invalid,0);
 assert.equal(context.result.consumed,true);
 assert.equal(context.result.remaining,1);
 assert.equal(context.result.rejected,false);
 assert.equal(context.result.unknown,false);
 console.log('OK malformed material rows cannot inflate balances or break crafting; valid quantities preserved');
}


// Inventory stack operations skip malformed rows without corrupting valid balances.
{
 const source=readFileSync(new URL('../src/engine/core/08-inventory-loot.js',import.meta.url),'utf8');
 const lines=source.split('\n');
 const pick=prefix=>{const line=lines.find(x=>x.startsWith(prefix));if(!line)throw Error('Missing inventory helper: '+prefix);return line};
 const code=[pick('function inventoryInsertStack('),pick('function inventoryStoreRoom('),pick('function inventoryTransfer(')].join('\n');
 const bag=[null,{id:'source',material:'scrap',qty:5},{id:'bad',material:'scrap',qty:'999'}];
 const warehouse=[null,{id:'target',material:'scrap',qty:998}];
 const state={bag,hq:{warehouse}};
 const context={s:state,bag,warehouse,STACK_CAP:999,BAG_CAP:12,uid:()=>'generated',isMaterial:i=>!!i&&i.material==='scrap',battle:null,hqState:()=>state.hq,warehouseCap:()=>10,inventoryTransferRoom:()=>1000,gemData:()=>false,gemStashStore:()=>false};
 runInNewContext(code+';this.result={inserted:inventoryInsertStack(warehouse,10,"scrap",3),room:inventoryStoreRoom({material:"scrap"},warehouse,10)};',context);
 assert.equal(context.result.inserted,3);
 assert.equal(context.result.room,7990);
 assert.equal(warehouse[1].qty,999);
 assert.equal(warehouse[2].qty,2);
 const transferContext={...context,s:state};
 runInNewContext(code+';this.result=inventoryTransfer("source",3,false);',transferContext);
 assert.equal(transferContext.result,true);
 assert.equal(bag[1].qty,2);
 assert.equal(warehouse[1].qty,999);
 assert.equal(warehouse[2].qty,5);
 console.log('OK inventory stack insertion, capacity and transfer tolerate null and malformed rows');
}
