import assert from 'node:assert/strict';import {readFileSync} from 'node:fs';import {runInNewContext} from 'node:vm';
const src=readFileSync(new URL('../src/host/audio.js',import.meta.url),'utf8'),calls=[],ctx={currentTime:0};
const scope={ctx,forgePlay:(...x)=>{calls.push(x);return true},enabled:()=>true,tone:()=>{throw Error('No synthetic combat audio')},hiss:()=>{throw Error('No synthetic combat audio')}};
runInNewContext(src.slice(src.indexOf(' const combatMix='),src.indexOf(' // Recorded sample pools.'))+';this.mix=combatMix',scope);
for(const [kind,element,key] of [['counter','','counter'],['leech','','leech'],['revive','','revive'],['double','','double'],['flush','','flush'],['heal','','heal'],['proc','fire','fire'],['proc','frost','ice'],['proc','lightning','lightning'],['proc','poison','poison'],['epic','epicCurse','curse'],['epic','epicFreeze','ice'],['epic','epicStun','stun'],['epic','epicSlow','time'],['epic','epicCleanse','cleanse'],['epic','epicSilence','silence'],['epic','epicSoul','leech'],['epic','epicSanctuary','heal']]){ctx.currentTime+=4;let n=calls.length;scope.combatCue({kind,element,delay:100});assert.equal(calls.length,n+1);assert.equal(calls.at(-1)[0],key)}
let n=calls.length;scope.combatCue({kind:'epic',element:'epicSanctuary'});scope.combatCue({kind:'leech'});scope.combatCue({kind:'dot',element:'fire'});assert.equal(calls.length,n);
scope.combatAttack({sound:'metal',travel:120,crit:true});assert.equal(calls.at(-1)[0],'metal');scope.combatAttack({sound:'arcane',travel:120,aura:'fire'});assert.equal(calls.at(-1)[0],'arcane');n=calls.length;scope.combatAttack({sound:'energy',travel:120});assert.equal(calls.length,n);
assert.equal(scope.magicProfile('epic','epicReactor'),'reactor');
for(const [k,[gain,cutoff,rate,duration,interval]] of Object.entries(scope.mix)){assert(gain<=.26&&cutoff<=2000&&rate<.90);assert(duration>0&&interval>0)}
assert(scope.mix.heal[0]<.10&&scope.mix.leech[4]>=1.5);
ctx.currentTime+=4;scope.combatCue({kind:'revive',fast:true});assert(calls.at(-1)[3].dark);assert(calls.at(-1)[2]<.23);
console.log('OK: darker original samples, passive shared cooldown, spell repeat suppression, silent DOT ticks, no synth');