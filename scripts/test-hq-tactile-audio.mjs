import assert from 'node:assert/strict';import {readFileSync} from 'node:fs';import {runInNewContext} from 'node:vm';
const read=p=>readFileSync(new URL('../'+p,import.meta.url),'utf8'),s=read('src/host/audio.js'),hq=read('src/engine/core/10-headquarters.js'),calls=[],scope={ctx:{currentTime:0},enabled:()=>true,forgePlay:(...a)=>{calls.push(['sample',...a]);return true},sampleFx:(...a)=>calls.push(['sample',...a]),hammer:(...a)=>calls.push(['hammer',...a])};
runInNewContext(s.slice(s.indexOf(' const tactileProfiles='),s.indexOf(' function fx(k)'))+';this.profiles=tactileProfiles',scope);
for(const k of Object.keys(scope.profiles)){scope.ctx.currentTime++;let n=calls.length;assert(scope.tactileSound(k));assert.equal(calls.length,n+1);assert.equal(calls.at(-1)[0],'sample')}
const patterns=new Set();for(let i=0;i<6;i++)for(const phase of ['Open','Start','Done','Collect']){scope.ctx.currentTime++;const n=calls.length,k='hq'+phase+i;assert(scope.hqSound(k));const a=calls.slice(n);assert(a.every(x=>x[0]==='hammer'));if(phase==='Start')patterns.add(JSON.stringify(a));const m=calls.length;scope.hqSound(k);assert.equal(calls.length,m)}
assert.equal(patterns.size,6);assert(!scope.hqSound('hqStart6'));scope.enabled=()=>false;const n=calls.length;scope.hqSound('hqStart0');scope.tactileSound('select');assert.equal(calls.length,n);
for(const phase of ['Open','Start','Done','Collect'])assert(hq.includes("fx?.('hq"+phase+"'+i)"));
console.log('OK: recorded UI feedback and six HQ material signatures');
