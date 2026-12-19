import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {runInNewContext} from 'node:vm';
const read=p=>readFileSync(new URL('../'+p,import.meta.url),'utf8');
const curves=read('src/engine/core/02-progression-curves.js'),board=read('src/engine/features/activities/daily-board.js');
const vip=board.slice(board.indexOf('const KW_REPUTATION_DAILY='),board.indexOf("let kwBoardTab='daily'"));
const line=(path,prefix)=>read(path).split('\n').find(x=>x.startsWith(prefix));
const c={s:{level:1,xp:0},hubLabel:(...x)=>x[0],fmt:String,kwShopTab:'crystals',kwShopNavigation:()=>'',battle:null};
runInNewContext(curves+'\n'+vip+'\n'+line('src/engine/core/04-progression.js','function kwApplyProgress(')+'\n'+line('src/engine/core/02-content-items.js','function xpNeed(')+'\n'+line('src/engine/core/08-inventory-loot.js','const PREMIUM_PACKS=')+'\n'+line('src/engine/core/08-inventory-loot.js','function premiumRcBonus(')+'\n'+line('src/engine/core/08-inventory-loot.js','function premiumView(')+';this.api={legacy:KW_LEGACY_VIP_RANKS,ranks:KW_REPUTATION_RANKS,revision:KW_PROGRESSION_REVISION};',c);
for(let level=1;level<=2000;level++){
 assert(c.kwPlayerXpNeed(level)>c.kwLegacyXpNeed(level));
 assert(c.kwPlayerXpNeed(level+1)>c.kwPlayerXpNeed(level));
 assert(c.kwXpRequirementFactor(level+1)>c.kwXpRequirementFactor(level));
}
assert.equal(c.kwPlayerXpNeed(1),350);
for(const level of [1,5,20,50,100,500,1000])for(const fraction of [0,.01,.5,.99]){
 const state={level,xp:Math.floor(c.kwLegacyXpNeed(level)*fraction),gold:73,premium:19,energy:65,stats:[30,31,32,33,34],eq:[{id:'unchanged'}],activities62:{searches:9,excavations:8,tool:7}};
 const prior=structuredClone(state);c.kwMigrateProgressCurves(state);
 assert.equal(state.level,prior.level);assert.equal(state.gold,prior.gold);assert.equal(state.premium,prior.premium);assert.deepEqual(state.stats,prior.stats);assert.deepEqual(state.eq,prior.eq);assert.deepEqual(state.activities62,prior.activities62);
 const difference=prior.xp/c.kwLegacyXpNeed(level)-state.xp/c.kwPlayerXpNeed(level);
 assert(difference>=-1e-12&&difference<1/c.kwPlayerXpNeed(level)+1e-12);
 assert(!Object.hasOwn(state,'reputation'));
 const once=JSON.stringify(state);c.kwMigrateProgressCurves(state);assert.equal(JSON.stringify(state),once);
}
for(let i=0;i<20;i++){
 if(i)assert(c.api.ranks[i]>c.api.legacy[i]&&c.api.ranks[i]>c.api.ranks[i-1]);
 const end=c.api.legacy[i+1]??(c.api.legacy[i]+1000);
 for(const total of [c.api.legacy[i],Math.floor((c.api.legacy[i]+end)/2),end-1]){
  const state={level:70,xp:100,reputation:{coins:Math.floor(total/2),total,lastDay:10,streak:3,lastBonus:20}};
  const old=structuredClone(state.reputation);c.kwMigrateProgressCurves(state);
  assert.equal(c.kwVipProgress(state.reputation).rank,i+1);assert.equal(state.reputation.coins,old.coins);assert.equal(state.reputation.total,total);assert.equal(state.reputation.lastDay,10);
  if(i<19){const before=(total-c.api.legacy[i])/(c.api.legacy[i+1]-c.api.legacy[i]);assert(Math.abs(before-c.kwVipProgress(state.reputation).pct/100)<1/(c.api.ranks[i+1]-c.api.ranks[i])+1e-12)}
  const once=JSON.stringify(state);c.kwMigrateProgressCurves(state);assert.equal(JSON.stringify(state),once);
 }
}
assert.equal(c.kwVipProgress({total:49}).rank,1);assert.equal(c.kwVipProgress({total:50}).rank,2);assert.equal(c.kwVipProgress({total:150000}).rank,20);
c.s={level:40,xp:0,reputation:{coins:100,total:600,lastDay:null}};c.kwMigrateProgressCurves(c.s);
const before=structuredClone(c.s.reputation),points=c.kwVipPoints(before);assert(c.kwReputationAdd(50));assert.equal(c.s.reputation.coins,150);assert.equal(c.s.reputation.total,650);assert.equal(c.kwVipPoints(c.s.reputation),points+50);assert.equal(c.s.reputation.curveCredit,before.curveCredit);
c.s.reputation.coins-=50;assert.equal(c.kwVipPoints(c.s.reputation),points+50);
const preview=c.premiumView(),actual=[...preview.matchAll(/VIP-Rang nach Kauf: <b>(\d+)\/20/g)].map(x=>Number(x[1]));
assert.equal(actual.length,6);assert.deepEqual(actual,[80,250,600,1500,3000,6500].map(n=>c.kwReputationRank({...c.s.reputation,total:c.s.reputation.total+c.premiumRcBonus(n)})));
assert(!c.kwReputationValid({coins:0,total:10,lastDay:null,curveCredit:-1}));assert(!c.kwReputationValid({coins:0,total:Number.MAX_SAFE_INTEGER,lastDay:null,curveCredit:1}));
for(const state of [{level:1,xp:Number.MAX_SAFE_INTEGER},{level:1,xp:0,reputation:{coins:0,total:Number.MAX_SAFE_INTEGER}},{level:1,xp:0,progressionRevision:2}]){const before=JSON.stringify(state);assert.throws(()=>c.kwMigrateProgressCurves(state));assert.equal(JSON.stringify(state),before)}
const character={level:1,xp:c.kwPlayerXpNeed(1)-1,gold:0,energy:50,stats:[10,10,10,10,10],progressionRevision:1};
assert.equal(c.kwApplyProgress(character,3,1),1);assert.equal(character.level,2);assert.equal(character.xp,0);assert.equal(character.gold,3);assert.equal(character.energy,55);assert.deepEqual(character.stats,[11,11,11,11,11]);
console.log('OK: 2,000 XP requirements, progressive pacing, exact level-up, legacy XP percentage, all 20 VIP ranks, no currency minting, one-time migration, credit-aware claims/shop and overflow guards');
for(const level of [1,10,25,50,100,250,500,1000])console.log('Level '+level+': '+c.kwLegacyXpNeed(level)+' -> '+c.kwPlayerXpNeed(level)+' XP (x'+c.kwXpRequirementFactor(level).toFixed(2)+')');
