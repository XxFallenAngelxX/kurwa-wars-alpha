import assert from 'node:assert/strict';import {readFileSync,existsSync} from 'node:fs';import {runInNewContext} from 'node:vm';
const read=p=>readFileSync(new URL('../'+p,import.meta.url),'utf8'),s=read('src/host/audio.js'),calls=[],scope={ctx:{currentTime:0},enabled:()=>true,forgePlay:(...a)=>{calls.push(['sample',...a]);return true}};
runInNewContext(s.slice(s.indexOf(' const mechanicalFiles='),s.indexOf(' function interactionSound('))+';this.files=mechanicalFiles;mechanicalSample=(...a)=>{this.record(...a);return true}',scope);scope.record=(...a)=>calls.push(['material',...a]);
for(const p of Object.values(scope.files).flat())assert(existsSync(new URL('../assets/audio/sfx/'+p,import.meta.url)),p);
for(const key of ['upgrade','training','build','constructionDone','productionStart','productionCollect','buildingOpen','refill','snackRefill','mining','scrapSearch']){
 scope.ctx.currentTime+=1;let n=calls.length;assert(scope.mechanicalSound(key));assert(calls.slice(n).length>0);n=calls.length;scope.mechanicalSound(key);assert.equal(calls.length,n);
}
scope.enabled=()=>false;let n=calls.length;scope.mechanicalSound('refill');assert.equal(calls.length,n);
assert(!/createOscillator|function tone\(|function hiss\(|function syntheticFx\(/.test(s));
console.log('OK: material recordings, 11 mechanical routes, rate limits and no synthesis');
