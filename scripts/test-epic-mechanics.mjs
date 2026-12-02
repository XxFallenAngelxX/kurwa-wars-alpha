import assert from 'node:assert/strict';import {readFileSync} from 'node:fs';import {runInNewContext} from 'node:vm';
const core=readFileSync(new URL('../src/engine/core/06-combat-world-ui.js',import.meta.url),'utf8'),c={};
runInNewContext(core.slice(core.indexOf('const KW_MARKER_STAGES='),core.indexOf('function fightDecay(')),c);
const make=(trait,hp=1000)=>({hp,stats:{hp:1000,atk:200,[trait]:true},weaponFx:{}});let a,b,events;const reset=(x,y,h=1000)=>{a=make(x);b=make(y,h);events=[]};const emit=(...v)=>events.push(v);
reset('epicEcho','none');for(let t=1;t<=7;t+=2)c.kwEpicHit(a,b,100,false,t,emit);assert.equal(b.hp,1000);c.kwEpicStart(a,b,9,emit);assert.equal(b.hp,1000);c.kwEpicStart(a,b,11,emit);assert.equal(b.hp,935);
reset('epicReactor','none');for(let t=1;t<=7;t+=2)c.kwEpicHit(a,b,100,false,t,emit);assert.equal(b.hp,880);
reset('epicFate','none');c.kwEpicHit(a,b,100,true,1,emit);c.kwEpicHit(a,b,100,false,3,emit);assert.equal(b.hp,950);
reset('none','epicMirror');assert.equal(c.kwEpicGuard(a,b,100,1,emit),65);assert.equal(a.hp,965);assert.equal(c.kwEpicGuard(a,b,100,3,emit),100);
reset('none','epicPhase');assert.equal(c.kwEpicGuard(a,b,100,1,emit),0);assert.equal(c.kwEpicGuard(a,b,100,3,emit),100);assert.equal(c.kwEpicGuard(a,b,100,17,emit),0);
reset('none','epicRewind',200);c.kwEpicHit(a,b,150,false,1,emit);assert.equal(b.hp,350);
reset('none','epicSoul',500);for(let t=1;t<=5;t+=2)c.kwEpicHit(a,b,100,false,t,emit);assert.equal(b.hp,650);
reset('none','epicDebt');assert.equal(c.kwEpicGuard(a,b,100,1,emit),55);for(let t=2;t<=6;t+=2)c.kwEpicStart(b,a,t,emit);assert.equal(b.hp,955);
reset('epicEntropy','none');a.hp=500;a.weaponFx.poison={power:40,turns:3};a.weaponFx.fire={power:40,turns:2};c.kwEpicStart(a,b,1,emit);assert.equal(a.hp,650);assert(!a.weaponFx.fire&&!a.weaponFx.poison);
reset('none','epicChain');for(let t=1;t<=5;t+=2)c.kwEpicHit(a,b,100,false,t,emit);assert.equal(a.hp,850);
console.log('OK: ten independent epic effects, no recursion, exact timing and caps');
reset('epicFreeze','none');for(let t=1;t<=7;t+=2)c.kwEpicHit(a,b,100,false,t,emit);assert.equal(c.kwControlBegin(b.weaponFx),'epicFreeze');c.kwControlEnd(b.weaponFx);assert.equal(c.kwControlBegin(b.weaponFx),'');assert.equal(c.kwControlApply(b,'epicStun',9,1,emit),false);assert.equal(c.kwControlApply(b,'epicStun',19,1,emit),true);
reset('epicStun','none');for(let t=1;t<=5;t+=2)c.kwEpicHit(a,b,100,true,t,emit);assert.equal(c.kwControlBegin(b.weaponFx),'epicStun');
reset('epicSlow','none');for(let t=1;t<=5;t+=2)c.kwEpicHit(a,b,100,false,t,emit);assert.equal(b.weaponFx.epicSlow.turns,2);c.kwControlEnd(b.weaponFx);assert.equal(b.weaponFx.epicSlow.turns,1);c.kwControlEnd(b.weaponFx);assert(!b.weaponFx.epicSlow);
reset('epicSilence','none');c.kwEpicHit(a,b,100,true,1,emit);assert.equal(b.weaponFx.epicSilence.turns,1);c.kwControlEnd(b.weaponFx);assert(!b.weaponFx.epicSilence);
reset('epicCurse','none',500);for(let t=1;t<=5;t+=2)c.kwEpicHit(a,b,100,false,t,emit);assert.equal(c.kwEpicHeal(b,100),50);for(let i=0;i<3;i++)c.kwControlEnd(b.weaponFx);assert.equal(c.kwEpicHeal(b,100),100);
reset('epicPrayer','none');a.hp=500;for(let t=1;t<=5;t+=2)c.kwEpicHit(a,b,100,false,t,emit);assert.equal(a.hp,580);
reset('epicSanctuary','none');a.hp=300;for(let t=1;t<=5;t+=2)c.kwEpicStart(a,b,t,emit);assert.equal(a.hp,540);c.kwEpicStart(a,b,7,emit);assert.equal(a.hp,540);
reset('epicCleanse','none');a.hp=500;a.weaponFx.epicFreeze={turns:1};a.weaponFx.epicCurse={turns:3};a.weaponFx.poison={turns:2,power:25};c.kwEpicStart(a,b,1,emit);assert.equal(a.hp,600);assert(!a.weaponFx.epicFreeze&&!a.weaponFx.epicCurse&&!a.weaponFx.poison);
console.log('OK: eight new healing and control mechanics; shared hard control immunity');

reset('headHunter','none');c.kwEpicHit(a,b,100,true,1,emit);assert.equal(b.hp,1000);c.kwEpicHit(a,b,100,true,3,emit);assert.equal(b.hp,930);assert.equal(events.filter(x=>x[0]==='headHunter').length,2);for(let t=5;t<=11;t+=2)c.kwEpicHit(a,b,100,false,t,emit);assert.equal(b.hp,860);reset('headHunter','none',20);c.kwEpicHit(a,b,100,true,1,emit);c.kwEpicHit(a,b,100,true,3,emit);assert.equal(b.hp,0);assert.equal(events.length,1);

reset('wickRage','none');a.hp=250;c.kwEpicHit(a,b,100,false,1,emit);assert.equal(b.hp,900);c.kwEpicHit(a,b,100,false,3,emit);assert.equal(b.hp,900);c.kwEpicHit(a,b,100,false,5,emit);assert.equal(b.hp,800);assert.equal(events.filter(x=>x[0]==='wickRage').length,4);
reset('isaacStasis','none');for(let t=1;t<=5;t+=2)c.kwEpicHit(a,b,100,false,t,emit);assert.equal(c.kwControlBegin(b.weaponFx),'epicFreeze');assert(events.some(x=>x[0]==='isaacStasis'));

// VIP-only difficulty pass and mechanics.
const vip=(id,hp=1000)=>({hp,stats:{hp:1000,atk:200,vipMechanic:id},weaponFx:{}});
a=vip(0);b=make('none');events=[];for(let t=1;t<=5;t+=2)c.kwEpicHit(a,b,100,false,t,emit);assert.equal(b.hp,880);
a=make('none');b=vip(4);for(let t=1;t<=3;t++)assert.equal(c.kwEpicGuard(a,b,100,t,emit),t===3?40:100);assert.equal(a.hp,940);
a=make('none');b=vip(10);for(let t=1;t<=3;t++)assert.equal(c.kwEpicGuard(a,b,100,t,emit),t===3?0:100);assert.equal(a.hp,770);
a=vip(2,600);b=make('none');c.kwEpicStart(a,b,1,emit);assert.equal(a.hp,750);a.hp=250;c.kwEpicStart(a,b,3,emit);assert.equal(a.hp,500);a.hp=200;c.kwEpicStart(a,b,5,emit);assert.equal(a.hp,200);
a=make('none');b=vip(7,100);assert.equal(c.kwEpicGuard(a,b,150,1,emit),0);assert.equal(b.hp,300);assert.equal(c.kwEpicGuard(a,b,500,3,emit),500);c.kwEpicHit(b,a,100,false,4,emit);c.kwEpicHit(b,a,100,false,6,emit);assert.equal(a.hp,880);
a=make('none');b=vip(12);for(let t=1;t<=3;t++)assert.equal(c.kwEpicGuard(a,b,100,t,emit),t===3?25:100);c.kwEpicHit(b,a,100,false,4,emit);assert.equal(a.hp,900);
a=vip(6,300);b=make('none');c.kwEpicHit(a,b,100,false,1,emit);c.kwEpicHit(a,b,100,false,3,emit);assert.equal(a.hp,420);assert.equal(b.hp,940);
a=vip(8);b=make('none');c.kwEpicHit(a,b,100,true,1,emit);c.kwEpicHit(a,b,100,true,3,emit);assert.equal(b.hp,900);assert.equal(b.weaponFx.epicSilence.turns,2);
a=vip(107);b=make('none');for(let t=1;t<=7;t+=2)c.kwEpicHit(a,b,100,false,t,emit);assert.equal(b.hp,860);
a=vip(117);b=make('none');for(let t=1;t<=5;t+=2)c.kwEpicHit(a,b,100,false,t,emit);assert.equal(b.hp,940);assert.equal(b.weaponFx.epicSilence.turns,2);assert.equal(b.weaponFx.epicCurse.turns,2);
a=make('none');b=vip(128,500);for(let t=1;t<=5;t+=2)c.kwEpicHit(a,b,100,false,t,emit);assert.equal(b.hp,620);
a=vip(5,250);a.stats.wickRage=true;b=make('none');c.kwEpicHit(a,b,100,false,1,emit);assert.equal(b.hp,835);c.kwEpicHit(a,b,100,false,3,emit);assert.equal(b.hp,835);
a=vip(118);a.stats.isaacStasis=true;b=make('none');for(let t=1;t<=5;t+=2)c.kwEpicHit(a,b,100,false,t,emit);assert.equal(c.kwControlBegin(b.weaponFx),'epicFreeze');c.kwEpicHit(a,b,100,false,7,emit);assert.equal(b.hp,910);
console.log('OK: buffed VIP mechanics and bounded one-time phases');

// Shared John event state: finite immunity, exact HP restore, no guest loot or stacked rage.
const dyn=(id=5)=>({o:{vip:true,vipId:id},foe:{hp:1000,atk:100,def:50,crit:.3},h:1000,e:620,eh:1000,phase:1,special:true,turn:6,effects:{bleed:2},bleedDamage:9});let db=dyn(),df=[{}, {poison:{turns:2}}],oldFx=df[1],rolls=[0,.1,.9];assert(!c.kwVipDynamicBefore(db,df,()=>rolls.shift()??.9));assert(c.kwVipContinental(db));let strikes=0;for(let i=0;i<10;i++){const paused=c.kwVipDynamicBefore(db,df,()=>.9);assert.equal(paused,db.turn%2===1);if(!paused){db.e-=100;const hit=c.kwVipContinentalReflect(db,100);assert.equal(hit.reflected,65);assert.equal(hit.healed,13);strikes++}db.turn++;c.kwVipDynamicAfter(db,df)}assert.equal(strikes,5);assert.equal(db.e,185);assert.equal(db.h,675);assert.equal(db.vipDynamic.active,null);assert.equal(df[1],oldFx);
db=dyn(2);db.turn=8;df=[{}, {poison:{turns:2}}];oldFx=df[1];rolls=[0,.3,0,0];assert(!c.kwVipDynamicBefore(db,df,()=>rolls.shift()??0));assert.equal(db.e,280);assert.equal(db.vipDynamic.guest,0);assert.equal(db.foe.vipMechanic,0);assert(!db.foe.redGuard);db.e=0;c.kwVipDynamicAfter(db,df);assert.equal(db.e,620);assert.equal(db.eh,1000);assert.equal(db.phase,1);assert.equal(df[1],oldFx);assert.equal(db.effects.bleed,2);assert.equal(db.vipDynamic.active,null);assert(!c.kwVipDynamicBefore(dyn(3),[{},{}],()=>{throw Error('other VIP RNG changed')}));a=vip(5,250);a.stats.wickRage=true;a.weaponFx.wickOverdrive=true;b=make('none');events=[];c.kwEpicHit(a,b,100,false,1,emit);assert.equal(b.hp,670);assert(!a.weaponFx.wickOverdrive);assert.equal(events.filter(x=>x[0]==='wickRage').length,6);console.log('OK John reflection, five player turns, swap restore and one-shot overdrive');

// Cinematic layer: four actual WebP assets and a zero-flow overlay, no combat logic changes.
const vipVisualCore=core.slice(core.indexOf('const KW_VIP_EVENT_ART='),core.indexOf('function fightDecay('));assert(vipVisualCore.includes('position:absolute;inset:0;pointer-events:none'));assert(vipVisualCore.includes('kwVipEventBanner'));assert(vipVisualCore.includes('b.phase===2?\'rage\':\'\''));assert(!vipVisualCore.includes('image||kwVipDynamicPortrait(b)'));for(const file of ['continental-card','overdrive-card','rage-card','continental-scene','rage-scene']){const bytes=readFileSync(new URL('../assets/vip/'+file+'.webp',import.meta.url));assert.equal(bytes.toString('ascii',0,4),'RIFF');assert.equal(bytes.toString('ascii',8,12),'WEBP')}
console.log('OK cinematic VIP art files and out-of-flow overlay');

// Presentation timing does not consume a combat turn. The clock starts on visible-host acknowledgement.
let now=100;c.performance={now:()=>now};c.fast=false;c.skippingBattle=false;c.kwFxEncounter=()=>7;c.kwBattleWeaponFx=x=>x.fx;c.hubLabel=(...x)=>x[0];c.logEscape=x=>x;c.KW_VIP_DYNAMIC_LABELS={continental:['Continental Ground'],overdrive:['Talent Overdrive'],swap:['Swap']};let vb={running:true,o:{vip:true,vipId:5},phase:0,turn:6,fx:[{},{}],vipDynamic:{active:'continental',end:16}};c.battle=vb;assert(c.kwVipCinematicGate(vb));const token=vb.vipSceneVisual.token;assert.equal(vb.vipSceneVisual.deadline,7100);assert.equal(c.kwVipVisualReady('wrong'),false);now=800;assert(c.kwVipVisualReady(token));assert.equal(vb.vipSceneVisual.deadline,4350);assert.equal(c.kwVipVisualReady(token),false);assert(c.kwVipDynamicMarkup(vb).includes('data-kw-vip-cinematic'));assert(!c.kwVipDynamicMarkup(vb).includes('kwVipEventBadge'));now=4351;assert(!c.kwVipCinematicGate(vb));assert(!c.kwVipDynamicMarkup(vb).includes('kwVipEventLayer'));assert(c.kwVipDynamicMarkup(vb).includes('kwVipSceneBackdrop'));assert.equal(vb.turn,6);c.skippingBattle=true;assert(!c.kwVipCinematicGate(vb));assert.equal(c.kwVipDynamicMarkup(vb),'');c.skippingBattle=false;vb.vipDynamic.active=null;vb.phase=2;now=5000;assert(c.kwVipCinematicGate(vb));now=12001;assert(!c.kwVipCinematicGate(vb));console.log('OK visible-clock cinematic hold, skip, timeout and complete overlay removal');

// Overdrive and Rage share one red scene; never replay an already revealed card.
now=13000;vb={running:true,o:{vip:true,vipId:5},phase:0,turn:8,fx:[{},{wickOverdrive:true}],vipDynamic:{selected:'overdrive'}};c.battle=vb;assert(c.kwVipCinematicGate(vb));assert(c.kwVipDynamicMarkup(vb).includes('overdrive-card.webp'));vb.fx[1].wickOverdrive=false;vb.phase=2;now=21000;assert(!c.kwVipCinematicGate(vb));assert(c.kwVipDynamicMarkup(vb).includes('rage-scene.webp'));assert(!c.kwVipDynamicMarkup(vb).includes('kwVipEventLayer'));

now=22000;vb={running:true,o:{vip:true,vipId:5},phase:0,turn:8,fx:[{},{}],vipDynamic:{active:'swap',end:16}};c.battle=vb;assert(c.kwVipCinematicGate(vb));const swapMarkup=c.kwVipDynamicMarkup(vb);assert(swapMarkup.includes('kwVipEventGenericCard'));assert(!swapMarkup.includes('kwVipEventArt'));const host=readFileSync(new URL('../src/host/browser-ui.js',import.meta.url),'utf8');const shell=readFileSync(new URL('../src/styles/shell.css',import.meta.url),'utf8');assert(host.includes('document.body.append(portal)'));assert(host.includes('kwVipDisposeCard'));assert(shell.includes('z-index:2147482000!important'));console.log('OK standalone VIP compositor and no duplicate guest portrait');

// Include the signature suite in the existing progression CI job.
await import('./test-vip-signatures.mjs');

for(const [id,allowed] of [[0,[2]],[2,[0]],[4,[3]],[107,[106,111]],[117,[112,113,115]],[128,[119,123]]]){const g=dyn(id),fx=[{},{}];g.turn=20;c.kwVipDynamicBefore(g,fx,()=>0);assert(allowed.includes(g.vipDynamic.guest));assert(!g.foe.redGuard);g.e=0;c.kwVipDynamicAfter(g,fx);assert.equal(g.e,620);assert.equal(g.vipDynamic.active,null);c.kwVipDynamicBefore(g,fx,()=>0);assert.equal(g.vipDynamic.active,null)}console.log('OK franchise-compatible single reinforcement and boss restoration');

c.KW47_FOE_START=100;c.KW_ACTION26_START=20;c.KW_HORROR26_START=200;c.enemyArt=i=>'portrait:'+i;
let swapBoss=dyn(117);swapBoss.running=true;swapBoss.turn=20;swapBoss.o.enemy='Nightmare';swapBoss.fx=[{},{}];c.battle=swapBoss;c.kwVipDynamicBefore(swapBoss,swapBoss.fx,()=>0);
assert.equal(c.kwVipDynamicPortrait(swapBoss),'portrait:212');assert.equal(c.kwVipDynamicName(swapBoss),'Dunkelphasenwesen – Mimic-Schwarm');assert(c.kwVipDynamicMarkup(swapBoss).includes('kwVipGuestCardPortrait'));assert(c.kwVipDynamicMarkup(swapBoss).includes('portrait:212'));
console.log('OK shared ornate guest card composition and horror portrait lookup');

// Retreat healing belongs to the saved boss and is counted once per full round.
for(const scenario of ['duration','early','cap']){
 const b=dyn(2),fx=[{},{}],events=[];b.turn=8;b.e=scenario==='cap'?950:620;
 c.kwVipDynamicBefore(b,fx,()=>0);const guestHp=b.e,notify=(k,d)=>events.push([k,d.healed]);
 assert.equal(b.vipDynamic.active,'swap');assert.equal(b.vipDynamic.end,14);
 b.turn=9;c.kwVipDynamicAfter(b,fx,notify);assert.equal(b.vipDynamic.saved.e,scenario==='cap'?950:620);assert.equal(b.e,guestHp);
 b.turn=10;c.kwVipDynamicAfter(b,fx,notify);c.kwVipDynamicAfter(b,fx,notify);assert.equal(b.vipDynamic.saved.e,scenario==='cap'?1000:720);assert.equal(b.e,guestHp);
 if(scenario==='early'){b.e=0;b.turn=11;c.kwVipDynamicAfter(b,fx,notify);assert.equal(b.e,720);assert.equal(events.filter(x=>x[0]==='retreatHeal').length,1)}
 else{for(let t=11;t<=14;t++){b.turn=t;c.kwVipDynamicAfter(b,fx,notify)}assert.equal(b.e,scenario==='cap'?1000:920);assert.equal(b.vipDynamic.active,null);assert.equal(events.filter(x=>x[0]==='retreatHeal').length,scenario==='cap'?1:3)}
}
console.log('OK withdrawn VIP recovery, full rounds, early guest defeat, cap and duplicate protection');

assert(vipVisualCore.includes('kwVipEventFace'));assert(vipVisualCore.includes('kwVipEventCaption'));assert(vipVisualCore.includes('kwVipEventDuration'));assert(vipVisualCore.includes('KW_VIP_CARD_SUMMARY'));assert(shell.includes('grid-template-rows:minmax(0,1fr) 64px'));console.log('OK uniform VIP card face and fixed caption geometry');

// Balance pass: early John Rage, low-HP Nightmare resonance, unchanged standard rage.
a=vip(5,400);a.stats.wickRage=true;b=make('none');events=[];c.kwEpicHit(a,b,100,false,1,emit);assert.equal(b.hp,835);assert.equal(c.kwPveBossPhase({e:400,eh:1000,foe:a.stats}),2);assert.equal(c.kwPveBossPhase({e:401,eh:1000,foe:a.stats}),1);assert.equal(c.kwPveBossPhase({e:400,eh:1000,foe:{vipMechanic:4}}),1);
a=vip(117,350);b=make('none');c.kwEpicHit(a,b,100,false,1,emit);assert.equal(b.hp,1000);c.kwEpicHit(a,b,100,false,3,emit);assert.equal(b.hp,940);assert.equal(b.weaponFx.epicSilence.turns,2);console.log('OK John early rage and Nightmare low-HP acceleration');
