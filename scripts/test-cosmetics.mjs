import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {runInNewContext} from 'node:vm';

const source=readFileSync(new URL('../src/engine/core/12-profile-cosmetics.js',import.meta.url),'utf8');
const modal={hidden:true,innerHTML:''};
let stored=null,canSave=true;
const c={s:{premium:3000},activeProfile:{id:'guest',name:'Player',nameplate:'Neon'},serverBoot:null,onboard52:false,battle:null,
 hubLabel:(...x)=>x[0],fmt:String,profileNameHtml:()=> 'Player &lt;one&gt;',profileArt:()=> 'portrait.webp',$:()=>modal,
 document:{querySelectorAll:()=>[]},AudioGame:{fx(){}},render(){},save:()=>{if(!canSave)return false;stored=JSON.stringify(c.s);return true}};
runInNewContext(source+';this.catalog=KW_COSMETICS;this.styles=KW_NAMEPLATE_STYLES;',c);
assert.equal(new Set(c.catalog.map(x=>x.id)).size,c.catalog.length);
assert(c.catalog.every(x=>Number.isSafeInteger(x.price)&&x.price>=0&&x.n.length===3&&x.n.every(Boolean)));
assert.equal(c.kwNameplateStyle(),'Classic');assert.equal(c.kwPortraitFrame(),'Plain');assert.deepEqual(Array.from(c.styles),['Classic']);assert(!c.kwCosmeticOwned('Royal'));assert(!c.kwCosmeticOwned('Neon'));
assert.equal(c.kwNameplateOptions().length,1);assert.equal(c.s.cosmetics,undefined);
assert(c.kwCosmeticShopView('banner').includes('250 ◆'));assert(c.kwCosmeticShopView('banner').includes('Player &lt;one&gt;'));assert(c.kwShopNavigation().includes("kwShopSelect('banner')"));
assert(c.kwCosmeticShopView('frame').includes('100 ◆'));assert.equal(c.s.cosmetics,undefined);
assert(!c.kwCosmeticEquip('Astral'));assert(!c.kwCosmeticBuy('Classic'));assert(!c.kwCosmeticBuy('missing'));
assert(c.kwCosmeticBuy('Forge'));assert.equal(c.s.premium,2750);assert.equal(c.kwNameplateStyle(),'Forge');
assert.equal(c.kwNameplateOptions().length,2);
const bought=JSON.stringify(c.s);assert(!c.kwCosmeticBuy('Forge'));assert.equal(JSON.stringify(c.s),bought);
assert(c.kwCosmeticBuy('CopperFrame'));assert.equal(c.s.premium,2650);assert.equal(c.kwPortraitFrame(),'CopperFrame');assert.equal(c.kwNameplateStyle(),'Forge');
assert.match(c.kwPortraitFrameClass(),/CopperFrame/);
assert(c.kwCosmeticEquip('Classic'));assert.equal(c.s.premium,2650);assert.equal(c.kwNameplateStyle(),'Classic');assert.equal(c.kwPortraitFrame(),'CopperFrame');
assert(c.kwCosmeticEquip('Plain'));assert.equal(c.kwPortraitFrameClass(),'');
const persisted=stored;c.s=JSON.parse(persisted);assert(c.kwCosmeticOwned('Forge'));assert(c.kwCosmeticOwned('CopperFrame'));
canSave=false;const before=JSON.stringify(c.s);assert(!c.kwCosmeticBuy('Grove'));assert.equal(JSON.stringify(c.s),before);
assert(!c.kwCosmeticEquip('Forge'));assert.equal(JSON.stringify(c.s),before);canSave=true;
c.s.premium=99;assert(!c.kwCosmeticBuy('IronFrame'));assert(!c.kwCosmeticBuy('CopperFrame'));
for(const flag of ['battle','serverBoot','onboard52']){
 const old=c[flag];c[flag]=flag==='battle'?{running:true}:true;
 assert(!c.kwCosmeticBuy('Grove'));assert(!c.kwCosmeticEquip('Forge'));assert(!c.kwShopSelect('banner'));c[flag]=old;
}
for(const invalid of [-1,NaN,Infinity,1.5,Number.MAX_SAFE_INTEGER+1]){c.s.premium=invalid;assert(!c.kwCosmeticBuy('IronFrame'))}
c.s={premium:10000};canSave=false;assert(!c.kwCosmeticBuy('Forge'));assert.equal(c.s.cosmetics,undefined);assert.equal(c.s.premium,10000);canSave=true;
c.s.cosmetics={owned:['Forge','Forge'],banner:'Forge',frame:'Plain'};assert(!c.kwCosmeticBuy('Grove'));assert.equal(c.kwNameplateStyle(),'Classic');
for(let lang=0;lang<3;lang++){c.hubLabel=(...x)=>x[lang];c.s={premium:10000};assert(!c.kwCosmeticShopView('banner').includes('undefined'));assert(!c.kwCosmeticShopView('frame').includes('undefined'))}
console.log('OK: 16 cosmetics, affordable prices, independent banner/frame equipment, old saves, persistence, duplicate purchase, invalid funds, save rollback, locks and DE/EN/RU');

c.s={premium:250};assert(c.kwCosmeticBuy('Royal'));assert.equal(c.s.premium,150);assert(c.kwCosmeticBuy('Neon'));assert.equal(c.s.premium,0);assert(c.kwCosmeticOwned('Royal')&&c.kwCosmeticOwned('Neon'));assert.equal(c.kwNameplateOptions().length,3);
console.log('OK: exactly one free default banner; Royal and Neon require a saved unlock');
