import assert from 'node:assert/strict';import {readFileSync,existsSync} from 'node:fs';import {runInNewContext} from 'node:vm';
const read=p=>readFileSync(new URL('../'+p,import.meta.url),'utf8'),s=read('src/host/audio.js'),calls=[],scope={ctx:{currentTime:0},enabled:()=>true,tone:(...a)=>calls.push(['tone',...a]),hiss:(...a)=>calls.push(['noise',...a])};
runInNewContext(s.slice(s.indexOf(' const mechanicalFiles='),s.indexOf(' function interactionSound('))+';this.files=mechanicalFiles',scope);
for(const p of Object.values(scope.files).flat())assert(existsSync(new URL('../assets/audio/sfx/'+p,import.meta.url)),p);
for(const key of ['upgrade','training','build','constructionDone','productionStart','productionCollect','buildingOpen','refill','snackRefill','mining','scrapSearch']){
 scope.ctx.currentTime+=1;const start=calls.length;assert(scope.mechanicalSound(key));const c=calls.slice(start);assert(c.some(a=>a[0]==='noise'));assert(c.filter(a=>a[0]==='tone').every(a=>a[1]<500));assert(c.flat().filter(v=>typeof v==='number').every(Number.isFinite));
 if(['build','constructionDone'].includes(key))assert(c.filter(a=>a[0]==='noise').length>=3);
 const n=calls.length;scope.mechanicalSound(key);assert.equal(calls.length,n);
}
scope.enabled=()=>false;const n=calls.length;assert(scope.mechanicalSound('refill'));assert.equal(calls.length,n);
assert(s.indexOf('if(mechanicalSound(k))return;',s.indexOf(' function fx(k)'))<s.indexOf('const sampled=forgePlay(k',s.indexOf(' function fx(k)')));
const loader=read('src/host/forge-assets.js');assert(!loader.includes("upgrade:['confirm']")&&!loader.includes("refill:['heal','holy']"));
assert(read('src/engine/core/04-progression.js').includes("fx('constructionDone')"));assert(read('src/engine/core/06-combat-world-ui.js').includes("fx('snackRefill')"));
console.log('OK: material samples exist, 11 mechanical profiles, dark fallback, mute and rate limit, no magic aliases');