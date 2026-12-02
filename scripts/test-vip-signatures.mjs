import assert from 'node:assert/strict';import {readFileSync,existsSync} from 'node:fs';import {runInNewContext} from 'node:vm';
const read=p=>readFileSync(new URL('../'+p,import.meta.url),'utf8');const core=read('src/engine/core/06-combat-world-ui.js');const c={};runInNewContext(core.slice(core.indexOf('const KW_MARKER_STAGES='),core.indexOf('function fightDecay('))+';this.cards=KW_VIP_SIGNATURES;this.roster=KW_VIP_SIGNATURE_ROSTER;',c);
assert.equal(Object.keys(c.cards).length,54);assert.equal(Object.keys(c.roster).length,15);assert(c.roster[5]);for(const [id,keys] of Object.entries(c.roster)){assert.equal(keys.length,5);assert.equal(new Set(keys).size,keys.length);for(const key of keys){const card=c.cards[key];assert(card);assert(card.boss===Number(id)||card.universal);assert.equal(card.n.length,3);assert.equal(card.d.length,3);assert.equal(card.line.length,3);const art=card.art.split('?')[0];assert.match(art,/^\.\/assets\/vip\/(?:signature|card-library\/legacy-de)\/[a-z-]+\.webp$/);assert.equal(art.split('/').at(-1).split('.')[0],card.universal?key.slice(10):key);const url=new URL('../'+art.slice(2),import.meta.url);assert(existsSync(url),'Missing '+art);if(art.endsWith('.webp')){const bytes=readFileSync(url);assert.equal(bytes.toString('ascii',0,4),'RIFF');assert.equal(bytes.toString('ascii',8,12),'WEBP');assert.equal(bytes.toString('ascii',12,16),'VP8 ');assert.equal(bytes.readUInt16LE(26)&0x3fff,338);assert.equal(bytes.readUInt16LE(28)&0x3fff,550);}}}
let fx=[{},{}],b={o:{vip:true,vipId:10},h:1000,e:1000,eh:1000,turn:6};let events=[];c.kwVipSignatureBefore(b,fx,()=>0,(k)=>events.push(k));assert.equal(fx[1].vipSignature.key,'prediction-gigachad');let a={hp:1000,stats:{hp:1000,atk:100},weaponFx:{}},q={hp:1000,stats:{hp:1000,atk:100},weaponFx:fx[1]};assert.equal(c.kwVipSignatureGuard(a,q,100,7,()=>{}),10);b.turn=14;c.kwVipSignatureBefore(b,fx,()=>0);assert.equal(fx[1].vipSignature,undefined);b.turn=18;c.kwVipSignatureBefore(b,fx,()=>0);assert.equal(fx[1].vipSignature.key,'reality-override');c.kwVipSignatureHit(q,a,100,19,()=>{});assert.equal(a.hp,915);b.turn=24;c.kwVipSignatureBefore(b,fx,()=>0);assert.equal(fx[1].vipSignature,undefined);assert.equal(events.length,1);
fx=[{},{}];b={o:{vip:true,vipId:10},h:1000,e:1000,eh:1000,turn:6};c.kwVipSignatureBefore(b,fx,()=>0);q.weaponFx=fx[1];for(let i=0;i<3;i++)assert.equal(c.kwVipSignatureGuard(a,q,100,7+i,()=>{}),10);assert.equal(c.kwVipSignatureStatus(b,fx[1]).charges,3);assert.equal(c.kwVipSignatureStatus(b,fx[1]).turns,4);b.turn=14;c.kwVipSignatureBefore(b,fx,()=>0);assert.equal(b.vipSignatureState.key,'reality-override');assert.equal(c.kwVipSignatureDodge(b,false,.2),0);b.turn=b.vipSignatureState.end;assert.equal(c.kwVipSignatureDodge(b,false,.2),.2);assert.equal(c.kwVipSignatureStatus(b,fx[1]),null);
assert(read('src/engine/core/13-virtual-players.js').includes('kwVipSignatureBefore(b,b.fx,random)'));console.log('OK: 54 signature and universal cards, 15 VIP decks, phase timing, prediction, extra hit and simulation hook');

const atlas=readFileSync(new URL('../assets/vip/icons/signature-icons.webp',import.meta.url));assert.equal(atlas.toString('ascii',0,4),'RIFF');assert.equal(atlas.toString('ascii',8,12),'WEBP');assert.equal(atlas.readUInt16LE(26)&0x3fff,576);assert.equal(atlas.readUInt16LE(28)&0x3fff,480);
const iconMap=JSON.parse(core.match(/const KW_VIP_ICON_TILES=Object\.freeze\((\{[^\n]+\})\);/)[1]);assert.equal(Object.keys(iconMap).length,29);assert.equal(new Set(Object.values(iconMap)).size,29);for(const key of Object.keys(c.cards)){const card=c.cards[key];if(card.universal){assert(!Object.hasOwn(iconMap,key));continue}if(card.icon){assert(!Object.hasOwn(iconMap,key));const p=card.icon.split('?')[0];assert.equal(p,'./assets/vip/icons/'+key+'-icon.webp');const bytes=readFileSync(new URL('../'+p.slice(2),import.meta.url));assert.equal(bytes.toString('ascii',0,4),'RIFF');assert.equal(bytes.toString('ascii',8,12),'WEBP');assert.equal(bytes.toString('ascii',12,16),'VP8 ');assert.equal(bytes.readUInt16LE(26)&0x3fff,96);assert.equal(bytes.readUInt16LE(28)&0x3fff,96)}else assert(Number.isInteger(iconMap[key]));}for(const key of ['continental','wickRageCard','wickOverdrive'])assert(Number.isInteger(iconMap[key]));console.log('OK 29 VIP icon atlas tiles and WebP dimensions');

// Every deck activates its own opening sequence, then two bounded recasts.
for(const [id,deck] of Object.entries(c.roster)){
 const b={o:{vip:true,vipId:Number(id)},h:1e6,e:id==='118'||id==='200'?200:400,eh:1000,turn:0},fx=[{},{}],seen=[];
 for(let t=0;t<120;t++){b.turn=t;c.kwVipSignatureBefore(b,fx,()=>.99,k=>seen.push(k))}
 assert.equal(seen.join(','),deck.join(','));
 assert.equal(fx[1].vipSignature,undefined);
}
const guard=(key)=>({hp:500,stats:{hp:1000,atk:200},weaponFx:{vipSignature:{key,round:0,hits:0}}});
const attacker=guard('override'),defender=guard('discipline');assert.equal(c.kwVipSignatureGuard(attacker,defender,100,1,()=>{}),45);assert.equal(defender.weaponFx.vipSignature.stored,28);c.kwVipSignatureHit(defender,attacker,100,2,()=>{});assert.equal(attacker.hp,472);assert.equal(defender.weaponFx.vipSignature.stored,0);
const boss=guard('reboot');boss.weaponFx.poison={turns:3,power:10};c.kwVipSignatureStart(boss,attacker,2,()=>{});assert.equal(boss.hp,575);assert(!boss.weaponFx.poison);
const cobra=guard('cobra-focus');const target=guard('discipline');c.kwVipSignatureHit(cobra,target,100,1,()=>{},true);assert.equal(target.hp,395);
console.log('OK bounded repeated decks, stored damage, cleanse and critical signature synergy');

// Isaac: five distinct native cards, gated last phase, finite recovery and no recasts.
{
 const b={o:{vip:true,vipId:118},h:1e6,e:400,eh:1000,turn:0},fx=[{},{}],seen=[];
 for(let t=0;t<120;t++){b.turn=t;c.kwVipSignatureBefore(b,fx,()=>.99,k=>seen.push(k))}
 assert.equal(seen.join(','),c.roster[118].slice(0,4).join(','));assert.equal(fx[1].vipSignature,undefined);
 b.e=250;b.turn=120;c.kwVipSignatureBefore(b,fx,()=>.99,k=>seen.push(k));assert.equal(fx[1].vipSignature.key,'marker-convergence');assert.equal(b.vipSignatureState.end,130);
 b.turn=130;c.kwVipSignatureBefore(b,fx);assert.equal(fx[1].vipSignature,undefined);assert.equal(b.vipSignatureState.ready,134);
 for(let t=131;t<200;t++){b.turn=t;c.kwVipSignatureBefore(b,fx,()=>.99,k=>seen.push(k))}assert.equal(seen.join(','),c.roster[118].join(','));
}
{
 const rig=guard('rig-emergency-protocol'),q=guard('discipline');rig.weaponFx.epicFreeze={turns:1};rig.weaponFx.poison={turns:2,power:40};rig.weaponFx.controlImmune=100;assert.equal(c.kwVipSignatureGuard(q,rig,100,1,()=>{}),45);
 for(let i=0;i<3;i++)c.kwVipSignatureStart(rig,q,2+i*2,()=>{});assert.equal(rig.hp,740);assert(!rig.weaponFx.epicFreeze&&!rig.weaponFx.poison);assert.equal(rig.weaponFx.controlImmune,100);
 const k=guard('kinesis'),p=guard('discipline');assert.equal(c.kwVipSignatureGuard(p,k,400,1,()=>{}),240);assert.equal(c.kwVipSignatureGuard(p,k,400,2,()=>{}),360);assert.equal(c.kwVipSignatureGuard(p,k,400,3,()=>{}),400);
 c.kwVipSignatureHit(k,p,100,4,()=>{});assert.equal(p.hp,300);assert.equal(k.weaponFx.vipSignature.stored,0);c.kwVipSignatureHit(k,p,100,5,()=>{});assert.equal(p.hp,300);
 const m=guard('marker-convergence'),target=guard('discipline');c.kwVipSignatureStart(m,target,2,()=>{});assert.equal(target.weaponFx.epicCurse.turns,2);c.kwVipSignatureHit(m,target,100,2,()=>{});assert.equal(m.weaponFx.vipSignature.echo,60);
 c.kwVipSignatureStart(m,target,4,()=>{});assert.equal(target.hp,440);assert.equal(m.weaponFx.vipSignature.echo,0);target.weaponFx.controlImmune=100;c.kwVipSignatureStart(m,target,6,()=>{});assert(!target.weaponFx.epicFreeze);
 delete target.weaponFx.epicCurse;c.kwVipSignatureStart(m,target,8,()=>{});assert.equal(target.weaponFx.epicCurse.turns,2);c.kwVipSignatureHit(m,target,100,8,()=>{});c.kwVipSignatureStart(m,target,10,()=>{});assert.equal(target.hp,380);assert.equal(m.weaponFx.vipSignature.echo,0);
}
console.log('OK Isaac unique deck, low-HP gate, RIG recovery, capped Kinesis and Marker cycle');

assert.equal(Object.values(c.cards).filter(x=>x.universal).length,20);assert.equal(new Set(Object.values(c.roster).flat().filter(k=>c.cards[k].universal)).size,20);assert.deepEqual(Object.entries(c.roster).filter(([,d])=>d.includes('last-bell')).map(([id])=>id),['7']);
const uv=guard('universal-life-leech'),ut=guard('universal-armor');c.kwVipSignatureHit(uv,ut,100,2,()=>{});assert.equal(uv.hp,530);const ud=guard('universal-toxin-release');c.kwVipSignatureHit(ud,ut,100,2,()=>{});assert.equal(ut.weaponFx.poison.power,12);const ui=guard('universal-emergency-injection');c.kwVipSignatureStart(ui,ut,2,()=>{});assert.equal(ui.hp,650);c.kwVipSignatureStart(ui,ut,4,()=>{});assert.equal(ui.hp,680);const ur={vipSignature:{key:'universal-revive',end:12}};assert.equal(c.kwRevive(0,{hp:1000},ur,4),600);assert.equal(c.kwRevive(0,{hp:1000},ur,6),0);console.log('OK universal ownership, all 20 assigned, healing, DOT, revive cooldown');

const revSource=core.slice(core.indexOf('function kwReviveStatuses('),core.indexOf('function kwBattleEffects('));const rs=new Function('kwReviveRound',revSource+'return kwReviveStatuses')(c.kwReviveRound);let revB={p:{shrineRevive:true},foe:{},turn:2};assert.equal(rs(revB,true,{})[0].cooldown,0);assert.equal(rs(revB,true,{reviveReadyRound:31,reviveHealLeft:3,reviveArmorUntil:6})[0].cooldown,30);assert.equal(rs(revB,true,{reviveReadyRound:31,reviveHealLeft:3,reviveArmorUntil:6}).length,3);assert(!core.includes('function kwReviveBadge('));console.log('OK unified revive status and cooldown UI');

// Momo's five native cards, control immunity and low-HP final card.
assert.equal(c.roster[200].length,5);const momo=guard('momo-no-discussion');assert.equal(c.kwControlApply(momo,'epicStun',2,1,()=>{}),false);const mb={o:{vip:true,vipId:200},h:1000,e:400,eh:1000,turn:0,effects:{fury:2}},mf=[{arcane:{turns:2}},{}],seen=[];for(let t=0;t<120;t++){mb.turn=t;c.kwVipSignatureBefore(mb,mf,()=>.99,k=>seen.push(k))}assert.equal(seen.join(','),c.roster[200].slice(0,4).join(','));assert.equal(mb.effects.fury,0);assert(!mf[0].arcane);mb.e=300;mb.turn=120;c.kwVipSignatureBefore(mb,mf,()=>.99,k=>seen.push(k));assert.equal(seen.join(','),c.roster[200].join(','));

// Isaac's earlier deck keeps full card duration, bounded casts, no overlap and final low-HP gate.
{const b={o:{vip:true,vipId:118},h:1e6,e:690,eh:1000,turn:0},fx=[{},{}],seen=[];for(let t=0;t<100;t++){b.turn=t;c.kwVipSignatureBefore(b,fx,()=>.99,(k,card)=>seen.push({k,t,end:b.vipSignatureState.end}));}assert.equal(seen[0].t,2);assert.equal(seen[1].t,12);assert.equal(seen.length,4);for(let i=1;i<seen.length;i++)assert(seen[i].t>=seen[i-1].end+2);b.e=250;b.turn=100;c.kwVipSignatureBefore(b,fx,()=>.99,k=>seen.push({k,t:100}));assert.equal(seen.at(-1).k,'marker-convergence');}console.log('OK Isaac accelerated native deck with no overlap');

await import("./test-marker-encounter.mjs");
