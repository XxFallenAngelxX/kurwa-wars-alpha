import assert from 'node:assert/strict';import {readFileSync} from 'node:fs';import {runInNewContext} from 'node:vm';
const read=p=>readFileSync(new URL('../'+p,import.meta.url),'utf8'),p=read('src/engine/core/04-progression.js'),special=read('src/engine/features/03-special-loot.js'),ui=read('src/engine/core/05-materials-enemies.js');
const ctx={itemReq:i=>i.req,combatMods:[['pctLeech']],zones:[['',1,[0,1,2]]]};
runInNewContext(p.slice(p.indexOf('function kwGearGap('),p.indexOf('function totals('))+p.slice(p.indexOf('function kwDropLevel('),p.indexOf('function kwGenerateGear(')),ctx);
const item={l:28,req:25,v:[80,40,0,0,0],atk:240,def:40,hp:100,pctLeech:.1},before=JSON.stringify(item);
for(let gap=0;gap<=6;gap++){const l=25-gap,fac=gap>5?0:(10-gap)/10;assert.equal(ctx.kwGearFactor(item,l),fac);assert.equal(ctx.kwCanEquip(item,l),gap<=5);const i=ctx.kwEffectiveGear(item,l);if(fac){assert.equal(i.atk,240*fac);assert(Math.abs(i.pctLeech-.1*fac)<1e-8);assert.equal(i.v[0],Math.round(80*fac*100)/100)}else assert.equal(i,null)}
assert.equal(JSON.stringify(item),before);
for(let level=1;level<101;level++)for(const [o,cap] of [[{},1],[{d:0,bossIndex:1},3],[{d:0,bossIndex:2},5]])assert.equal(ctx.kwDropLevel(999,level,o,()=>.99),level+cap);
assert.equal(ctx.kwDropRarity(25,0,()=>.0001),5);assert.equal(ctx.kwDropRarity(25,0,()=>.003),4);assert.equal(ctx.kwDropRarity(1,5,()=>.99),0);assert.notEqual(ctx.kwDropRarity(10,5,()=>0),5);
assert(special.includes('counts=counts47(active)')&&special.includes('e.trait&&factor===1'));assert(ui.includes('kwGearMalusMarkup(i)')&&ui.includes('!kwCanEquip(s.bag[k],s.level)'));console.log('OK: 0–5 gear penalty, +6 lock, scaled socket-inclusive stats and proc, immutable gear, loot caps, rarity gates');
assert.equal(ctx.kwDropLevel(999,20,{d:0,bossIndex:1,storyFinal:true},()=>.99),25);

// Signature routing retains the existing item rarity roll and leaves unrelated loot unchanged.
const source=read('src/engine/core/02-content-items.js'),enemy=read('src/engine/core/05-materials-enemies.js'),chat=read('src/engine/features/02-chat-dialogue.js');
const extract=(s,n)=>JSON.parse(s.match(new RegExp('const '+n+'=(\\[[^\\n]+\\]);'))[1]);
const signatures=extract(source,'KW_ACTION26_ITEMS').slice(3,6),characters=extract(enemy,'KW_ACTION26_FOES').slice(3,6),speeches=extract(chat,'KW_UNDERWORLD_SPEECH');
assert.equal(signatures.length,3);for(let k=0;k<3;k++){assert.equal(signatures[k][0],3);assert.match(signatures[k][7],/kw_action26_item_/);assert.match(characters[k][6],/kw_action26_enemy_/);assert.equal(speeches[k].length,3);for(const phase of speeches[k])assert(phase.every(line=>line.length===3&&line.every(Boolean)));}
const gen=new Function('kwDropLevel','uniqueDropChoice','regularBase','kwDropRarity','kwUnderworldBase','make','makeUnique','gmFactor',p.slice(p.indexOf('function kwGenerateGear('),p.indexOf('function loot('))+'return kwGenerateGear');
for(const r of [0,3,4,5]){const roll=gen(()=>50,()=>-1,()=>10,()=>r,o=>o?.signature??-1,(a,l,r)=>({a,l,r}),()=>{},()=>1);assert.equal(roll(50,50,{signature:99}).a,r>=4?99:10);assert.equal(roll(50,50,{}).a,10);}
console.log('OK signature item localization and rarity routing');
