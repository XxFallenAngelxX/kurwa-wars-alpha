import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
const c=readFileSync(new URL('../src/engine/core/06-combat-world-ui.js',import.meta.url),'utf8');
const code=c.slice(c.indexOf('const KW_BATTLE_EFFECTS='),c.indexOf('function kwBattleEffects('));
const v=new Function('kwReviveRound','kwMarkerRound',code+'return {status:kwAdditionalBattleEffects,registry:KW_BATTLE_EFFECTS};')(t=>Math.max(1,Math.ceil(t/2)),(m,t)=>Math.floor((t-1-m.start)/2)+1);
const p={hp:1000,epicSoul:true,epicEcho:true,epicMirror:true,epicSanctuary:true,epicFreeze:true,shrineStrike:true,shrineWard:true,shrineSurvival:true,pctLeech:.12,myth47:[2,1,1]};
const b={p,foe:{hp:1000},h:300,e:800,turn:5,o:{},running:true};const fx={soulHits:2,soulDamage:300,epicEchoQueue:[{turn:9,damage:65}],mirrorReady:8,sanctuaryLeft:2,sanctuaryReady:12,freezeHits:3,controlImmune:7,shrineHits:5,shrineWardUsed:true};
const before=JSON.stringify({b,fx}),result=v.status(b,true,fx),by=Object.fromEntries(result.map(x=>[x.id,x]));
assert.equal(by.epicSoul.display,'2/3');assert.equal(by.epicSoul.stored,300);assert.equal(by.epicEcho.echo,65);assert.equal(by.epicEcho.turns,2);assert.equal(by.epicMirror.cooldown,5);assert.equal(by.epicSanctuary.turns,2);assert.equal(by.epicSanctuary.unit,'actions');assert.equal(by.epicFreezeSource.display,'3/4');assert.equal(by.controlImmune.turns,4);assert.equal(by.shrineStrike.display,'2/3');assert(by.shrineWard.spent);assert.equal(by.shrineSurvival.display,'✓');assert.equal(by.leech.display,'12%');assert.equal(by.mythHit.stacks,2);assert.equal(JSON.stringify({b,fx}),before);assert(result.every(e=>v.registry[e.id]));assert.equal(v.status({...b,p:{hp:1000}},true,{}).length,0);
const duel={stats:{hp:1000,epicPrayer:true},actions:2};assert.equal(v.status(b,true,{prayerHits:2},duel)[0].display,'2/3');
console.log('OK: real combat state, cooldowns, counters, myth stacks, PvP, no mutation');

const count=new Function(c.slice(c.indexOf('function kwBattleEffectCount('),c.indexOf('function effectMarkup('))+'return kwBattleEffectCount')();
for(const [state,expected] of [[{id:'bleed',turns:2},'2'],[{id:'epicMirror',cooldown:8,display:'8'},'8'],[{id:'epicSanctuary',turns:2,cooldown:10,display:'2'},'2'],[{id:'epicSoul',display:'2/3'},'2/3'],[{id:'leech',display:'25%'},'25%'],[{id:'revive'},'✓'],[{id:'armor'},'∞'],[{id:'prediction-gigachad',turns:3,charges:1},'3']])assert.equal(count(state),expected);
console.log('OK: existing side count renderer, round and cooldown priority, no concatenated variable-width labels');
