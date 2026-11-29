import assert from 'node:assert/strict';import {readFileSync,existsSync} from 'node:fs';import {runInNewContext} from 'node:vm';
const read=p=>readFileSync(new URL('../'+p,import.meta.url),'utf8'),s=read('src/host/audio.js'),calls=[],scope={ctx:{currentTime:0},enabled:()=>true,calls};
runInNewContext(s.slice(s.indexOf(' const mechanicalFiles='),s.indexOf(' function interactionSound('))+';this.files=mechanicalFiles;mechanicalSample=(...a)=>{calls.push(a);return true}',scope);
for(const p of Object.values(scope.files).flat())assert(existsSync(new URL('../assets/audio/sfx/'+p,import.meta.url)),p);
for(const key of ['upgrade','training','build','constructionDone','productionStart','productionCollect','buildingOpen','refill','snackRefill','mining','scrapSearch']){
 scope.ctx.currentTime+=1;const start=calls.length;assert(scope.mechanicalSound(key));assert(calls.length>start);assert(calls.slice(start).every(a=>Object.hasOwn(scope.files,a[0])));const n=calls.length;scope.mechanicalSound(key);assert.equal(calls.length,n);
}
scope.enabled=()=>false;const n=calls.length;scope.mechanicalSound('refill');assert.equal(calls.length,n);assert(!/createOscillator\(|\btone\(|\bhiss\(/.test(s));console.log('OK: sample-only mechanical paths, asset presence, rate limits, mute');
