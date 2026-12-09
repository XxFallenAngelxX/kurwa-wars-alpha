import {readFileSync} from 'node:fs';
import {runInNewContext} from 'node:vm';
import assert from 'node:assert/strict';
const source=readFileSync(new URL('../src/engine/core/04-progression.js',import.meta.url),'utf8');
const code=source.slice(source.indexOf('const WEAPON_CLASSES='),source.indexOf('function reward('))+'\nthis.weaponClasses=WEAPON_CLASSES;';
const state={stats:[20,10,10,10,10],level:1,eq:[],rooms:Array(13).fill(0)};
const context={itemReq:i=>Math.ceil(i.l*.85),combatMods:[],s:state,catalog:[['Klobürste',0]],Math,Number,roomBonus:()=>0,gearLevel:()=>0,combatValues:()=>({}),gmRoll:p=>p,hubLabel:(...labels)=>labels[0]};
runInNewContext(code,context);
const gear=(a,def=0)=>({a,slot:0,v:[0,0,0,0,0],atk:10,def,hp:0});
state.eq=[gear(0,7)];const melee=context.totals();
assert.equal(melee.weaponClass,'melee');assert.equal(melee.def,7);
state.eq=[gear(7,7)];const ranged=context.totals();assert.equal(ranged.weaponClass,'ranged');assert(melee.atk>ranged.atk);
state.stats[2]=30;assert(context.totals().atk>ranged.atk);
state.stats[1]=10000;const agile=context.totals();assert.equal(agile.def,7);assert(agile.dodge>ranged.dodge&&agile.dodge===.50);
assert(context.kwDodgeRating(0,70)===0);assert(context.kwDodgeRating(500,70)>context.kwDodgeRating(100,70));assert(context.kwDodgeRating(500,70)<context.kwDodgeRating(500,10));assert.equal(context.kwDodgeRating(1e9,70),.5);
assert(context.luckDropMultiplier([0,0,0,0,100],1)>context.luckDropMultiplier([0,0,0,0,0],1));
assert.equal(context.luckDropMultiplier([0,0,0,0,1e9],1),1.5);
assert(context.luckDropMultiplier([0,0,0,0,100],100)<context.luckDropMultiplier([0,0,0,0,100],1));
state.stats[4]=1e9;assert.equal(context.totals().crit,.50);
assert.equal(context.weaponClass(null),'melee');
assert.equal(context.weaponItemMarkup(null),'');assert.equal(context.weaponItemMarkup({slot:1,a:7}),'');
assert.match(context.weaponItemMarkup(gear(0)),/Nahkampf/);
assert.match(context.weaponItemMarkup(gear(7)),/Fernkampf/);
for(const [index,meleeLabel,rangedLabel] of [[1,'Melee','Ranged'],[2,'Ближний бой','Дальний бой']]){
 context.hubLabel=(...labels)=>labels[index];
 assert(context.weaponItemMarkup(gear(0)).includes(meleeLabel));
 assert(context.weaponItemMarkup(gear(7)).includes(rangedLabel));
}
for(let lang=0;lang<3;lang++){context.hubLabel=(...labels)=>labels[lang];for(let i=0;i<5;i++)assert(context.damageAttributeHint(i).length>20);for(const a of [0,7])assert(!context.weaponItemMarkup(gear(a)).includes(' · '));}
context.hubLabel=(...labels)=>labels[0];
state.stats=[20,10,10,10,10];state.eq=[gear(0)];const baseMelee=context.totals().atk;state.stats[2]+=10;assert.equal(context.totals().atk,baseMelee);state.stats[0]+=10;assert(context.totals().atk>baseMelee);
state.eq=[gear(7)];const baseRanged=context.totals().atk;state.stats[0]+=10;assert.equal(context.totals().atk,baseRanged);state.stats[2]+=10;assert(context.totals().atk>baseRanged);
const content=readFileSync(new URL('../src/engine/core/02-content-items.js',import.meta.url),'utf8');
const data={};const section=(start,end)=>{const a=content.indexOf(start),b=content.indexOf(end,a);assert(a>=0&&b>a,'Missing catalog section '+start);return content.slice(a,b)};
runInNewContext(section('const portrait=','function itemArt')+section('const UNIQUE_BASE=','const REGULAR_POOL=')+'\nthis.weapons=catalog.map((item,id)=>({item,id})).filter(x=>x.item[1]===0)',data);
const classes=context.weaponClasses,assigned=[...classes.melee,...classes.ranged];
assert.equal(new Set(assigned).size,assigned.length,'Duplicate weapon class assignment');
assert.deepEqual(Array.from(assigned).sort((a,b)=>a-b),Array.from(data.weapons,x=>x.id).sort((a,b)=>a-b),'Every catalog weapon must have an explicit class');
console.log('OK: weapon classes, damage attributes, item armor, dodge and luck bounds');

const trainSource=source.slice(source.indexOf('function kwTrainGain('),source.indexOf('function upgrade(',source.indexOf('function trainCost(')));
const training=new Function('roomBonus',trainSource+';return {trainCost,kwTrainGain,kwTrainAttribute}')(()=>0),price=training.trainCost;
const low={stats:[15],training:[5],level:1,rooms:Array(13).fill(0)};
const high={stats:[114],training:[5],level:100,rooms:Array(13).fill(0)};
assert.equal(price(0,low),price(0,high),'Level gains must not increase training prices');
high.stats[0]++;high.training[0]++;
assert(price(0,high)>price(0,low),'Purchased training must increase the price');
const legacy={stats:[114],level:100,rooms:Array(13).fill(0)};
assert.equal(price(0,legacy),price(0,low),'Legacy saves infer purchased points');
console.log('OK: training price grows with purchased points, including legacy saves');

const affixData={};runInNewContext(section('const affixDefs=','const ITEM_TITLE_VARIANTS=')+';this.data={affixDefs,KW_WEAPON_AFFIXES,kwWeaponAffixAllowed,combatValues,affixBestTier,affixTierGate,rollAffixTier,affixValue,applyAffix,affixSecondaryValue,KW_EXTRA_AFFIXES,kwAffixEffectGate,KW_EFFECT_GATES}',affixData);
const aff=affixData.data;
assert.equal(aff.affixDefs.length,50);assert.equal(aff.KW_EXTRA_AFFIXES.length,22);assert.equal(aff.KW_WEAPON_AFFIXES.length,7);
for(let i=21;i<28;i++){assert(aff.kwWeaponAffixAllowed(aff.affixDefs[i],0,new Set(),100));assert(!aff.kwWeaponAffixAllowed(aff.affixDefs[i],1,new Set(),100));assert(!aff.kwWeaponAffixAllowed(aff.affixDefs[i],0,new Set([21]),100));}
assert.equal(aff.combatValues([{pctPoison:.1}]).weaponAura,'poison');assert.equal(aff.combatValues([]).weaponAura,'');assert.equal(aff.combatValues([{pctPoison:.9}]).pctPoison,.25);
console.log('OK: seven append-only weapon affixes, weapon-only eligibility, aura and proc caps');

for(let l=1;l<=150;l++){
 const expected=Math.max(1,11-Math.max(1,Math.floor(l/10)));
 assert.equal(aff.affixBestTier(l),expected);
 assert.equal(aff.rollAffixTier(l,()=>0),expected);
 assert.equal(aff.rollAffixTier(l,()=>.999999),10);
 for(let r=0;r<100;r++){const tier=aff.rollAffixTier(l,()=>r/100);assert(tier>=expected&&tier<=10);assert(aff.affixTierGate(tier)<=l);}
}
for(const d of aff.affixDefs)for(let tier=1;tier<=10;tier++){
 const lo=aff.affixValue(d,100,4,tier,.85),hi=aff.affixValue(d,100,4,tier,1.15);
 assert(Number.isFinite(lo)&&lo>0&&hi>=lo);
 if(tier<10)assert(aff.affixValue(d,100,4,tier,1)>=aff.affixValue(d,100,4,tier+1,1));
 const out={v:[0,0,0,0,0]};aff.applyAffix(out,d,lo);assert(Object.values(out).flat().every(Number.isFinite));
 if(d[5])assert.equal(out[d[5][0]],aff.affixSecondaryValue(d,lo));
}
assert.equal(aff.affixValue(aff.affixDefs[0],100,4,1,1,1),Math.max(1,Math.round(102*(1+4*.27)*.51*1.2)));
for(const locale of [0,1,2])assert.equal(new Set(aff.KW_EXTRA_AFFIXES.map(row=>row[0][locale])).size,22);
const reqSource=content.slice(content.indexOf('function relicGate('),content.indexOf('function gearLevel('));
const req=new Function('affixTierGate','UNIQUES',reqSource+'return itemReq')(aff.affixTierGate,[]);
assert.equal(req({l:100,mods:[{tier:1,tierScale:2}]}),100);
assert.equal(req({l:100,mods:[{tier:1}]}),85);
console.log('OK: 50 affixes, T10–T1 level gates, hybrid values and legacy roll compatibility');

for(const [key,gate] of Object.entries(aff.KW_EFFECT_GATES)){const d=aff.affixDefs.find(d=>d[2]===key);assert(d);assert.equal(aff.kwAffixEffectGate(d),gate);assert(!aff.kwWeaponAffixAllowed(d,0,new Set(),gate-1));assert(aff.kwWeaponAffixAllowed(d,0,new Set(),gate));}
for(const d of aff.affixDefs){const gate=aff.kwAffixEffectGate(d);assert(!aff.kwWeaponAffixAllowed(d,0,new Set(),gate-1));assert(aff.kwWeaponAffixAllowed(d,0,new Set(),gate));}
assert.equal(req({l:60,mods:[{tier:10,tierScale:2,effectGate:60}]}),60);
assert.equal(req({l:60,mods:[{tier:10,tierScale:2}]}),51);
console.log('OK: ten effect level gates, hybrid gates and legacy compatibility');

// Reopening the post-battle history must not replay the final hit animation.
const fightSource=readFileSync(new URL('../src/engine/core/06-combat-world-ui.js',import.meta.url),'utf8');
const fightStart=fightSource.indexOf('const elapsed=performance.now()',fightSource.indexOf('function fightView()'));
const fightEnd=fightSource.indexOf('const f=(player)',fightStart);
assert(fightStart>0&&fightEnd>fightStart);
const displayedAttack=(b,now)=>runInNewContext('(function(){'+fightSource.slice(fightStart,fightEnd)+'return attack})()',{b,performance:{now:()=>now}});
const lastHit={started:1000,travel:500,player:true,damage:50};
assert.equal(displayedAttack({running:true,hit:lastHit},1100).damage,50);
assert.equal(displayedAttack({running:false,hit:lastHit},1100),null);
assert.equal(displayedAttack({running:true,hit:lastHit},2000),null);
console.log('OK: finished and expired hits are not animated again');

// Enemy profiles reuse real set and enchant definitions, without random state or changing existing IDs.
const enemySpecial=readFileSync(new URL('../src/engine/features/03-special-loot.js',import.meta.url),'utf8');
const enemyPart=(s,a,b)=>{const i=s.indexOf(a),j=s.indexOf(b,i);assert(i>=0&&j>i);return s.slice(i,j)};
const enemyLine=(s,p)=>{const l=s.split('\n').find(x=>x.startsWith(p));assert(l);return l};
const enemyCtx={roomBonus:()=>0};
runInNewContext([
 'const KW_ANIMAL26_START=100;const zones=[["test",1,Array(20)]];const ITEM_TITLE_VARIANTS=[];',
 section('const portrait=','function itemArt'),
 section('const UNIQUE_BASE=','const REGULAR_POOL='),
 enemyLine(content,'const REGULAR_POOL='),
 enemyLine(content,'function scale('),
 enemyLine(content,'function gearLevel('),
 enemyLine(content,'function relicGate('),
 section('const affixDefs=','const ITEM_TITLE_VARIANTS='),
 enemyLine(content,'function make('),
 enemyLine(content,'const ITEM_IMPLICIT_DEFS='),
 enemyLine(content,'function rollItemImplicit('),
 enemyLine(content,'function itemImplicits('),
 enemyLine(content,'function itemProperties('),
 enemyLine(content,'function uniqueMeta('),
 enemyLine(content,'function uniqueEligibleAtLevel('),
 enemyLine(content,'function makeUnique('),
 code,
 enemyPart(enemySpecial,'const SET47=','function set47('),
 enemyLine(enemySpecial,'function set47('),
 enemyLine(enemySpecial,'function myth47('),
 enemyLine(enemySpecial,'function enchant47('),
 enemyLine(enemySpecial,'function extendMyth52('),
 enemyLine(enemySpecial,'function kwEnchantSlotMatches('),
 enemyLine(enemySpecial,'function counts47('),
 enemyLine(enemySpecial,'function apply47Bonus('),
 enemyLine(enemySpecial,'function enchantBonuses47('),
 enemyLine(enemySpecial,'const old47Totals='),
 enemyPart(content,'const KW_ENEMY_ANIMAL_PROFILES=','function reduction('),
 'function price(i){return Math.max(5,Math.round((45+19*Math.pow(i.l,1.25))*[1,1.25,1.7,2.5,3.8,7.5,10][i.r]))}',
 'this.data={SET47,SET47_BASES,ENCHANT47,KW_ENEMY_ANIMAL_PROFILES,catalog}'
].join('\n'),enemyCtx);
assert.equal(enemyCtx.data.KW_ENEMY_ANIMAL_PROFILES.length,50);
const seenSets=new Set(),seenEnchants=new Set();
for(let type=0;type<200;type++)for(const l of [1,5,10,20,30,60,100]){
 for(const mode of [{difficulty:1},{difficulty:1.34},{d:0,bossIndex:19}]){
  const o={type,l,...mode},a=enemyCtx.enemyStats(o),b=enemyCtx.enemyStats(o);
  assert.equal(JSON.stringify(a),JSON.stringify(b));
  assert(a.hp>0&&a.atk>0&&a.enemyTraits.length>0);
  const eq=a.equipment.eq;assert.equal(eq.length,8);assert.equal(new Set(eq.map(i=>i.id)).size,8);
  for(let i=0;i<8;i++){assert.equal(eq[i].slot,i);assert.equal(enemyCtx.data.catalog[eq[i].a][1],i);assert(eq[i].mods.length>0);assert(eq[i].v.every(Number.isFinite));}
  const computed=enemyCtx.totals(eq,a.equipment);
  for(const key of Object.keys(computed))assert.equal(JSON.stringify(a[key]),JSON.stringify(computed[key]),'stat from actual equipment: '+key);
  if(a.enemySet){assert.equal(eq.filter(i=>i.set47===a.enemySet.index).length,a.enemySet.pieces);for(const it of eq.filter(i=>i.set47===a.enemySet.index)){const base=enemyCtx.data.SET47_BASES[a.enemySet.index][it.slot];if(base>=0)assert.equal(it.a,base)}}
  if(a.enemyEnchant!==undefined){const it=eq.find(i=>i.enchant47===a.enemyEnchant);assert(it);const enchant=enemyCtx.data.ENCHANT47[a.enemyEnchant];if(enchant.slot!==undefined)assert.equal(it.slot,enchant.slot)}

  assert(Number.isFinite(a.dodge)&&a.dodge>=0&&a.dodge<=.50&&a.crit<=.50);
  for(const k of ['pctPoison','pctFire','pctFrost','pctLightning','pctHoly','pctShadow','pctArcane'])assert((a[k]||0)<=.25);
  if(mode.difficulty===1){assert.equal(a.enemySet,undefined);assert.equal(a.enemyEnchant,undefined)}
  else if(l>=30){assert.equal(a.enemySet.pieces,mode.d===0?(l>=150?8:l>=100?6:l>=60?4:2):2);seenSets.add(a.enemySet.index)}
  if(a.enemyEnchant!==undefined){const e=enemyCtx.data.ENCHANT47[a.enemyEnchant];assert(e);assert.notEqual(e.trait,'shrineTravel');if(e.trait&&e.trait!=='shrineSurvival')assert.equal(a[e.trait],true);seenEnchants.add(a.enemyEnchant)}
 }
}
assert.equal(enemyCtx.enemyStats({type:107,l:50}).enemyTraits[0],'poison');
assert.equal(enemyCtx.enemyStats({type:104,l:20}).enemyTraits[0],'bleed');
assert(enemyCtx.enemyStats({type:103,l:5}).pctLeech>0);
assert(enemyCtx.enemyStats({type:103,l:50}).pctLeech>0);
assert.equal(seenSets.size,6);
assert(seenEnchants.size>20);
const example=enemyCtx.enemyStats({type:107,l:50,d:0,bossIndex:10}),empty=Array(8).fill(null),without=enemyCtx.totals(empty,example.equipment);
assert(example.atk>without.atk&&example.hp>without.hp&&example.def>without.def);
assert(example.pctPoison>0&&without.pctPoison===0);
assert.equal(without.shrineRevive,undefined);
assert(fightSource.includes('b.foe.equipment?.eq[0]'));
assert(fightSource.includes('b.o.rival?.inspection||p.equipment'));
console.log('OK deterministic real PvE equipment, shared totals, set counts, enchant slots, proc and weapon identity');

for(const l of [12,30,60,150]){const base=enemyCtx.enemyStats({type:107,l,d:0,bossIndex:10});for(const rank of [1,5,10]){const elite=enemyCtx.enemyStats({type:107,l,d:0,bossIndex:10,eliteRank:rank});assert(elite.hp>base.hp&&elite.atk>base.atk);assert.equal(elite.equipment.eq.length,8);assert(elite.enemyTraits.length>=2);const recomputed=enemyCtx.totals(elite.equipment.eq,elite.equipment);assert.equal(elite.atk,recomputed.atk);assert.equal(elite.hp,recomputed.hp)}}console.log('OK: stronger elite encounters derive combat power from actual equipment');

const buyer={level:25,stats:[34,34,34,34,34],training:[0,0,0,0,0],gold:100000,rooms:Array(13).fill(0)};assert.equal(price(0,buyer),83);assert.equal(training.kwTrainAttribute(0,buyer),1);assert.equal(buyer.stats[0],35);assert.equal(buyer.training[0],1);assert.equal(buyer.trainingPurchases[0],1);assert.equal(price(0,buyer),Math.ceil(.7*(90+12*2**1.45+16*2**1.65)));for(const level of [1,25,50,100,1000])assert.equal(training.kwTrainGain(level),1);
for(const tier of [.76,1,1.34]){const a=enemyCtx.enemyStats({type:1,l:20,difficulty:tier}),b=enemyCtx.enemyStats({type:1,l:20,difficulty:tier,cost:10});assert(Math.abs(b.hp/a.hp-1.15)<.03);assert(Math.abs(b.atk/a.atk-1.13)<.03)}

for(const l of [12,30,60,150]){const d=enemyCtx.enemyStats({type:107,l,d:0,bossIndex:10});assert.equal(d.equipment.enemyBalance,undefined,'Dungeon encounters must not receive adventure balance modifiers')}

// Shared HQ curve rewards high investment without approaching zero construction time.
const hqCurveSource=readFileSync(new URL('../src/engine/core/10-headquarters.js',import.meta.url),'utf8');
const hqReduction=new Function(hqCurveSource.slice(hqCurveSource.indexOf('function hqConstructionReduction('),hqCurveSource.indexOf('const hqRoomDuration='))+'return hqConstructionReduction')();
assert.equal(hqReduction(0),0);
for(const l of [1,5,10,20,50,100,200,1000]){assert(hqReduction(l)>0.39*l/(15+l));assert(hqReduction(l)<.65);assert(hqReduction(l+1)>hqReduction(l));}
assert(Math.abs(hqReduction(20)-.65*20/45)<1e-12);
assert(Math.abs(hqReduction(100)-.52)<1e-12);
assert(hqCurveSource.includes('1-hqConstructionReduction(lv)'));
assert(hqCurveSource.includes('1-hqConstructionReduction(levels[5])'));
assert(hqCurveSource.includes('100*hqConstructionReduction(q.lv[5])'));
console.log('OK shared long-term HQ construction curve and UI consistency');

const matDropSrc=readFileSync(new URL('../src/engine/core/05-materials-enemies.js',import.meta.url),'utf8');const acceptMaterial=new Function(matDropSrc.split('\n').find(l=>l.startsWith('function kwMaterialDropAccepted('))+';return kwMaterialDropAccepted')();for(const k of ['oil','electronics','precision']){assert(acceptMaterial(k,()=>.799));assert(!acceptMaterial(k,()=>.8))}for(const k of ['scrap','bolts','rubber','tape','wire'])assert(acceptMaterial(k,()=>.99));assert(hqCurveSource.includes('bolts:.12*f*1.30'));assert(hqCurveSource.includes('electronics:.1*f*.80,precision:l>=5?.035*f*.80:0'));console.log('OK targeted material production and battle drop factors');

// Player gear: agreed affix counts and distinct quality budgets. Enemy generation remains stable.
for(const l of [10,100,960])for(let r=0;r<=4;r++){
 const item=enemyCtx.make(0,l,r,{random:()=>.5,id:'item-test'});
 assert.equal(item.mods.length,r);assert(item.v.every(Number.isFinite));if(r===0)assert(item.v.some(x=>x>0));
}
for(const l of [100,960]){
 const legendary=enemyCtx.make(0,l,4,{random:()=>.5,id:'legend'}),unique=enemyCtx.make(0,l,4,{random:()=>.5,id:'unique'},6),set=enemyCtx.make(0,l,4,{random:()=>.5,id:'set'},7),relic=enemyCtx.make(0,l,5,{random:()=>.5,id:'relic'}),myth=enemyCtx.make(0,l,5,{random:()=>.5,id:'myth'},8);
 assert(legendary.p<unique.p&&unique.p<set.p&&set.p<relic.p&&relic.p<myth.p);
 assert.equal(unique.mods.length,6);assert.equal(unique.mods[0].budgetQuality,6);
}
console.log('OK: player affix counts and rarity base scaling');

const vipIds=[200,0,2,3,4,5,6,7,8,10,12,107,117,118,128],vipKinds=new Set(),vipPlans=new Set(),vipPowers=new Set();
for(const id of vipIds){
 const seen=new Set(),sameRankPowers=new Set();
 for(let seed=0;seed<1000;seed++){
  const o={vip:true,vipId:id,type:id,l:65,tower:true,floor:1,eliteRank:10,variance:1.8,vipSeed:seed},a=enemyCtx.enemyStats(o),eq=a.equipment.eq;
  assert.equal(eq.length,8);assert.equal(new Set(eq.map(it=>it.id)).size,8);
  assert(a.hp>0&&a.atk>0&&a.a.every(Number.isFinite));assert.equal(a.vipMechanic,id);
  if(id===5)assert(a.headHunter&&a.wickRage);if(id===118)assert(a.isaacStasis);if(id===3)assert(a.redGuard);
  const counts=new Map();
  for(let i=0;i<8;i++){const it=eq[i];assert(it.r>=4&&it.slot===i&&enemyCtx.data.catalog[it.a][1]===i);assert(it.mods.length&&it.v.every(Number.isFinite));assert(enemyCtx.itemReq(it)<=o.l);
   const kind=it.unique!==undefined?'unique':it.myth47!==undefined?'myth':it.set47!==undefined?'set':it.r===5?'relic':'legendary';vipKinds.add(kind);
   if(it.set47!==undefined){counts.set(it.set47,(counts.get(it.set47)||0)+1);assert.equal(it.a,enemyCtx.data.SET47_BASES[it.set47][i])}
   if(it.enchant47!==undefined)assert(enemyCtx.kwEnchantSlotMatches(enemyCtx.data.ENCHANT47[it.enchant47],i));
  }
  vipPlans.add([...counts.values()].sort((a,b)=>b-a).join('+'));
  const computed=enemyCtx.totals(eq,a.equipment);assert.equal(a.hp,Math.round(computed.hp*1.28));assert.equal(a.atk,Math.round(computed.atk*1.22));assert.equal(a.def,Math.round(computed.def*1.15));
  const signature=JSON.stringify(eq.map(({id,...it})=>it));seen.add(signature);sameRankPowers.add(a.hp+10*a.atk);vipPowers.add(a.hp+10*a.atk);
  if(seed===0||seed===999)assert.equal(JSON.stringify(a),JSON.stringify(enemyCtx.enemyStats(o)));
 }
 assert(seen.size>990&&sameRankPowers.size>900,'VIP attempts need real build and stat variance');
}
assert.equal(vipKinds.size,5);assert(vipPlans.has('4+2')&&vipPlans.has('8')&&vipPlans.has('4+4')&&vipPlans.has(''));
const vdrop=enemyCtx.enemyStats({vip:true,vipId:5,type:5,l:65,tower:true,floor:1,eliteRank:10,variance:1.8,vipSeed:10}).equipment.eq;
assert.equal(enemyCtx.kwVipDropCandidate(vdrop,1,()=>0),null);
assert.equal(enemyCtx.kwVipDropCandidate(vdrop,65,()=>0),vdrop[0]);
assert.equal(enemyCtx.kwVipDropCandidate(vdrop,65,()=>.99999),null);
assert(enemyCtx.kwVipDropChance({r:4},1000)>enemyCtx.kwVipDropChance({r:4},100000));
assert(enemyCtx.kwVipDropChance({r:4},1000)>enemyCtx.kwVipDropChance({r:5,myth47:0},1000));
console.log('OK: 15,000 procedural VIP loadouts; exact drop candidate, quality gates, mixed sets, stable seeds and real stats');

 // CP is a common score for actual equipment, previews, rankings and NPCs.
const cpSource=readFileSync(new URL('../src/engine/core/12-milestones-profiles.js',import.meta.url),'utf8');
const gemSource=readFileSync(new URL('../src/engine/core/09-gems.js',import.meta.url),'utf8');
const cpFixture=runInNewContext([
 "const s={level:600,stats:[500,500,500,500,500],eq:Array(8).fill(null),rooms:Array(13).fill(0)};const itemReq=i=>Math.ceil(i.l*.85),combatMods=[],catalog=[['Fixture',0]],roomBonus=()=>0,gearLevel=()=>0,combatValues=()=>Object.fromEntries(['pctCounter','pctBleed','pctFury','pctWeaken','pctRegen','pctLeech','pctRecoup'].map(k=>[k,0])),enemyStats=()=>({atk:2000}),hubLabel=x=>x;",
 code,enemyLine(content,'function reduction('),enemyLine(fightSource,'function kwDodgeAgainst('),
 ...['function combatPower(','function cpDelta(','function cpContribution('].map(x=>enemyLine(cpSource,x)),enemyLine(enemySpecial,'const old47CP='),
 enemyPart(gemSource,'const GEM_FAMILIES=','const GEM_CACHE='),enemyLine(gemSource,'function gemPower('),
 `const checks=[],check=(v,n)=>{if(!v)throw Error(n);checks.push(n)},gear=(a,slot)=>({id:'i'+slot,a,slot,l:600,v:[0,0,0,0,0],atk:slot===0?1000:0,def:500,hp:5000});
 for(const a of [WEAPON_CLASSES.melee[0],WEAPON_CLASSES.ranged[0]]){
  s.eq[0]=gear(a,0);s.eq[1]=gear(0,1);
  for(const f of GEM_FAMILIES){
   const before=combatPower(),original=s.eq[1],i={...original,v:original.v.slice(),sockets:['gem:'+f.id+':10']};i.v[f.stat]+=gemPower(10);
   const delta=cpDelta(i);check(s.eq[1]===original,'pure preview '+a+' '+f.id);
   s.eq[1]=i;check(combatPower()-before===delta,'equip matches '+a+' '+f.id);s.eq[1]=original;
   const relevant=f.stat===1||f.stat===3||f.stat===4||(weaponClass(s.eq[0])==='melee'?f.stat===0:f.stat===2);
   check(relevant?delta>0:delta===0,'stat relevance '+a+' '+f.id);
  }
 }
 const p=totals(),zero=combatPower({...p,dodge:0}),d50=combatPower({...p,dodge:.5});
 check(d50>zero,'dodge raises CP');check(d50===combatPower({...p,dodge:99}),'dodge cap');
 check(zero===combatPower({...p,dodge:undefined}),'legacy missing dodge');check(d50===combatPower({...p,dodge:.5},600),'level explicit');
 checks.length`
].join('\n'),{});
assert.equal(cpFixture,34);
console.log('OK: 34 CP checks for all five gem families, melee/ranged relevance, equal-level dodge cap and exact swap delta');
