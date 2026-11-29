import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {runInNewContext} from 'node:vm';

async function scenario(initialController){
 const listeners={},intervals=[],calls={reload:0,save:0,update:0},state={safe:true,editor:false,saveOK:true};
 const reg={update:async()=>{calls.update++}};
 const sw={controller:initialController,addEventListener:(n,fn)=>listeners[n]=fn,register:async()=>reg};
 const context={navigator:{serviceWorker:sw,onLine:true},document:{hidden:false,activeElement:null,getElementById:()=>state.editor?{querySelector:()=>({})}:null,addEventListener(){}},
  kwFrame:{contentWindow:{__canReloadForUpdate:()=>state.safe,__save48:()=>{calls.save++;return state.saveOK}}},location:{reload:()=>calls.reload++},
  window:{isSecureContext:true,addEventListener(){}},setInterval:fn=>intervals.push(fn),console};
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
assert(browserUiSource.includes("err(x.result?.ok===false?x.result.reason:'')"));
console.log('OK response handling no longer references removed storage probe');
