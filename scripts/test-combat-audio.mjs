import assert from 'node:assert/strict';import {readFileSync} from 'node:fs';import {runInNewContext} from 'node:vm';
const src=readFileSync(new URL('../src/host/audio.js',import.meta.url),'utf8');const calls=[],ctx={currentTime:0};
const scope={ctx,forgePlay:()=>false,enabled:()=>true,tone:(...args)=>calls.push(args),hiss:(...args)=>calls.push(args)};
runInNewContext(src.slice(src.indexOf(' const lastCue='),src.indexOf(' function melody(')),scope);
for(const [kind,element] of [['counter',''],['leech',''],['revive',''],['double',''],['flush',''],['heal',''],['proc','fire'],['proc','frost'],['proc','lightning'],['proc','poison'],['epic','epicCurse'],['epic','epicFreeze'],['epic','epicStun'],['epic','epicSlow'],['epic','epicCleanse'],['epic','epicSilence'],['epic','epicSoul'],['epic','epicSanctuary']]){
 ctx.currentTime+=1;const n=calls.length;scope.combatCue({kind,element,delay:100});assert(calls.length>n,kind+' '+element);assert(calls.slice(n).flat().filter(x=>typeof x==='number').every(Number.isFinite));
}
const n=calls.length;scope.combatCue({kind:'epic',element:'epicSanctuary'});assert.equal(calls.length,n);
assert.notEqual(scope.magicProfile('epic','epicFreeze'),scope.magicProfile('epic','epicCurse'));assert.equal(scope.magicProfile('epic','epicReactor'),'reactor');
console.log('OK: layered spell audio profiles, finite envelopes and repeat suppression');