import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {runInNewContext} from 'node:vm';

const read = path => readFileSync(new URL('../'+path,import.meta.url));
const bankSource = read('src/host/audio-bank.js').toString();
const mixerSource = read('src/host/audio.js').toString();
const bank = runInNewContext(bankSource+'\nKW_AUDIO_BANK');
for (const file of bank.files) {
 const header = read(file).subarray(0,4).toString();
 if (file.endsWith('.ogg')) {
  assert.equal(header,'OggS',file);
  assert.match(file,/^assets\/audio\/sfx\/(impact|footstep)/,file);
 }
}
assert.doesNotMatch(mixerSource,/createOscillator|SpeechSynthesis/);

class Param {
 value = 0;
 setValueAtTime() {}
 setTargetAtTime() {}
 cancelScheduledValues() {}
 linearRampToValueAtTime() {}
}
class AudioNode {
 gain = new Param();
 threshold = new Param();
 ratio = new Param();
 Q = new Param();
 frequency = new Param();
 playbackRate = new Param();
 connect() {}
 disconnect() {}
}
let now = 1, context, fetchOverride;
const sources = [], requests = [], listeners = new Map();
class AudioContext {
 state = 'suspended';
 get currentTime() { return now; }
 constructor() { context = this; }
 createGain() { return new AudioNode(); }
 createDynamicsCompressor() { return new AudioNode(); }
 createBiquadFilter() { return new AudioNode(); }
 addEventListener() {}
 async resume() { this.state = 'running'; }
 async decodeAudioData(file) { return {file,duration:.5}; }
 createBufferSource() {
  const node = new AudioNode();
  node.start = time => { node.startTime = time; sources.push(node); };
  node.stop = time => { node.stopTime = time; };
  return node;
 }
}
const document = {
 hidden:false,
 getElementById:() => null,
 addEventListener:(type,handler) => listeners.set(type,handler)
};
const saved = {music:0,sfx:45,muted:false};
const scope = {
 window:{AudioContext}, document, performance:{now:() => now*1000}, AbortSignal,
 localStorage:{getItem:() => JSON.stringify(saved),setItem:(_key,value) => Object.assign(saved,JSON.parse(value))},
 async fetch(url) {
  const file = url.slice(2);
  requests.push(file);
  if (fetchOverride) await fetchOverride(file);
  return {ok:true,arrayBuffer:async () => file};
 }
};
const game = runInNewContext(bankSource+'\n'+mixerSource+'\nAudioGame',scope);
const flush = () => new Promise(resolve => setImmediate(resolve));
function expectCue(name, callback){
 const previous = sources.length;
 callback();
 assert.equal(sources.length,previous+1,name);
 const source = sources.at(-1);
 assert(bank.cues[name].files.includes(source.buffer.file),source.buffer.file);
 source.onended();
 return source;
}
function silence(callback) {
 const previous = sources.length;
 callback();
 assert.equal(sources.length,previous);
}

silence(() => game.fx('fight'));
assert.equal(context,undefined);
assert.equal(game.cfg.sfx,45);
game.unlock();
await flush();
assert.deepEqual(new Set(requests),new Set(bank.files.filter(file => file.endsWith('.ogg'))));
assert.equal(requests.length,new Set(requests).size);

game.scene('fight','first');
expectCue('fight',() => game.fx('fight'));
const hit = {sound:'blunt',travel:120};
const impact = expectCue('blunt',() => game.combatAttack(hit));
assert.equal(impact.startTime,1.12);
silence(() => game.combatAttack(hit));
now++;
const variant = expectCue('blunt',() => game.combatAttack(hit));
assert.notEqual(variant.buffer.file,impact.buffer.file);
expectCue('heavy',() => game.combatAttack({...hit,crit:true}));
expectCue('block',() => game.combatCue({kind:'ward'}));
expectCue('bell',() => game.combatCue({kind:'phase',sound:'vip-card:last-bell'}));
expectCue('glass',() => game.combatCue({kind:'proc',element:'frost'}));
silence(() => {
 game.fx('unknown-action');
 game.fx('nav');
 game.fx('shrineEpic');
 game.fx('travelRide4');
 game.combatAttack({sound:'energy'});
 game.combatCue({kind:'dot',element:'frost'});
 game.combatCue({kind:'epic',element:'epicChain'});
 game.combatCue({kind:'phase',element:'armor',sound:'vip-card:be-water'});
});
expectCue('latch',() => game.fx('shrineFlush'));
expectCue('stone',() => game.fx('mining'));
expectCue('wood',() => game.fx('hqStart4'));
expectCue('tool',() => game.fx('rideDone1'));

now++;
game.combatAttack({...hit,travel:250});
const oldHit = sources.at(-1);
game.scene('victory','first');
assert(oldHit.stopTime > now+.25,'The final strike survives the result render');
game.scene('fight','second');
assert(oldHit.stopTime < now+.25,'A replacement fight cancels the old strike');
oldHit.onended();
expectCue('blunt',() => game.combatAttack(hit));

game.toggle();
assert.equal(saved.muted,true);
silence(() => game.fx('fight'));
game.toggle();
game.set('sfx',0);
assert.equal(saved.sfx,0);
silence(() => game.fx('fight'));
game.set('sfx',65);
document.hidden = true;
listeners.get('visibilitychange')();
silence(() => game.fx('fight'));

document.hidden = false;
now = 4;
const releases = [];
fetchOverride = async () => new Promise(resolve => { releases.push(resolve); });
const cold = runInNewContext(bankSource+'\n'+mixerSource+'\nAudioGame',{...scope});
cold.unlock();
cold.scene('fight','cold');
const before = sources.length;
cold.combatAttack({sound:'blunt',travel:100});
await flush();
cold.scene('fight','next');
now += .3;
for (const release of releases.splice(0)) release();
await flush();
assert.equal(sources.length,before);
console.log('OK: curated audio files, sample playback and timing, cue routing, stale sounds, mute and visibility');
