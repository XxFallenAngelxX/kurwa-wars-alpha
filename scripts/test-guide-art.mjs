import assert from 'node:assert/strict';
import {readFileSync,existsSync} from 'node:fs';
const read=p=>readFileSync(new URL('../'+p,import.meta.url),'utf8');
const ui=read('src/engine/features/06-placement-tutorial-runtime.js'),rows=read('src/engine/features/05-onboarding.js');
const groups=new Function(ui.slice(ui.indexOf('const kwGuideGroups55='),ui.indexOf('function kwGuideItems55('))+'return kwGuideGroups55')();
const topics=new Function(rows.slice(rows.indexOf('function kwGuideRows54()'))+'return kwGuideRows54()')();
const {tiles,assets,categories,icon}=new Function('profileArt',ui.slice(ui.indexOf('const KW_GUIDE_ATLAS55='),ui.indexOf('function kwGuideEffectRow55('))+'return {tiles:KW_GUIDE_TILES55,assets:KW_GUIDE_ASSETS55,categories:KW_GUIDE_CATEGORY_ART55,icon:kwGuideIcon55}')(()=> './assets/raw/images/npc45_mopo.webp');
const ids=topics.map(r=>r[0]);assert.equal(ids.length,28);assert.equal(new Set(groups.flatMap(g=>g[1])).size,ids.length);
assert.deepEqual([...groups.flatMap(g=>g[1])].sort(),[...ids].sort());
for(const id of ids){assert.ok(Object.hasOwn(tiles,id)||Object.hasOwn(assets,id)||id==='Profile',id);assert.ok(icon(id).includes('kwGuideIcon'));assert.ok(!icon(id).includes('itemArt'))}
for(const src of Object.values(assets))assert.ok(existsSync(new URL('../'+src.replace(/^\.\//,''),import.meta.url)),src);
assert.equal(new Set(Object.values(tiles)).size,9);assert.equal(categories.length,groups.length);assert.ok(categories.every(id=>Object.hasOwn(tiles,id)||Object.hasOwn(assets,id)));
const atlas=readFileSync(new URL('../assets/ui/guide-icons.webp',import.meta.url));assert.equal(atlas.toString('ascii',0,4),'RIFF');assert.equal(atlas.toString('ascii',8,12),'WEBP');assert.equal(atlas.readUInt16LE(26)&0x3fff,168);assert.equal(atlas.readUInt16LE(28)&0x3fff,168);
assert.ok(!ui.includes('function kwGuideArt55('));console.log('OK guide artwork: 28 topics, 6 groups, 9 new atlas tiles, all asset paths');

const effectSource=read('src/engine/core/06-combat-world-ui.js');
const effectCode=effectSource.slice(effectSource.indexOf('const KW_BATTLE_EFFECTS='),effectSource.indexOf('function kwBattle',effectSource.indexOf('function kwEffectIcon(')));
const guideCode=ui.slice(ui.indexOf('function kwGuideEffectRow55('),ui.indexOf('function kwGuideShell55('));
const effects=readFileSync(new URL('../assets/ui/guide-effects.webp',import.meta.url));
assert.equal(effects.toString('ascii',0,4),'RIFF');assert.equal(effects.toString('ascii',8,12),'WEBP');
assert.equal(effects.readUInt16LE(26)&0x3fff,192);assert.equal(effects.readUInt16LE(28)&0x3fff,144);assert.equal(effects.length,8096);
for(let lang=0;lang<3;lang++){
 const out=new Function('hubLabel',effectCode+guideCode+'return {html:kwGuideEffects55(),icons:KW_EXTRA_EFFECT_TILES,render:kwEffectIcon,status:KW_BATTLE_EFFECTS};')((...v)=>v[lang]);
 assert.equal(Object.keys(out.status).length,24);assert.equal(Object.keys(out.icons).length,11);
 assert.equal((out.html.match(/class="kwGuideEffect"/g)||[]).length,23);
 assert.equal((out.html.match(/class="kwBattleEffectIcon"/g)||[]).length,23);
 assert(!/kwGuideGlyph|kwControlGlyph|data:image|base64,/.test(out.html));
 for(const [id,tile] of Object.entries(out.icons)){assert(out.render(id).includes('assets/ui/guide-effects.webp?v=5ed6abefa5d6'));assert(out.render(id).includes('background-position:'+(tile%4)/3*100+'% '+Math.floor(tile/4)/2*100+'%'))}
 assert(out.render('revive').includes('kw_battle_effects.webp'));assert(out.html.includes(out.status.epicCurse.n[lang]));
}
const guideCss=read('src/styles/engine/12-adventure-bar.css');
assert(guideCss.includes('.kw55GuideTile,#app .kwGuideEffect'));
assert(guideCss.includes('.kwGuideEffects{display:grid;grid-template-columns:minmax(0,1fr)'));
console.log('OK all 23 effect rows render shared real icons in DE/EN/RU and use consistent banners');

const vipScope=new Function('hubLabel',effectCode+guideCode+'return {ids:KW_VIP_STATUS_IDS,status:kwVipStatusEffects,guide:kwGuideVipCards55,remaining:kwEffectRemaining}')((...v)=>v[0]);const state={running:true,o:{vip:true},turn:6,phase:0,foe:{wickRage:true},vipDynamic:{active:'continental',end:16,guest:null}};assert.deepEqual(vipScope.status(state,false,{}),[{id:'vipContinental',turns:5}]);state.turn=9;state.vipDynamic.guest=3;assert.deepEqual(vipScope.status(state,false,{}).map(e=>e.turns),[4,4]);state.turn=16;assert.deepEqual(vipScope.status(state,false,{}),[]);state.vipDynamic.active=null;assert.deepEqual(vipScope.status(state,false,{wickOverdrive:true}),[{id:'vipOverdrive',turns:1}]);state.phase=2;assert.deepEqual(vipScope.status(state,false,{wickRageActive:true}),[{id:'vipWickRage',turns:null}]);state.foe={redGuard:true};state.redGuard={left:3,rescue:false,interference:1};assert.deepEqual(vipScope.status(state,false,{}).map(e=>e.turns),[3,1]);assert.deepEqual(vipScope.status(state,true,{}),[{id:'vipDembeInterference',turns:1}]);state.redGuard.left=0;state.redGuard.rescue=true;assert.deepEqual(vipScope.status(state,false,{}),[{id:'vipDembeWatch',turns:null}]);state.running=false;assert.deepEqual(vipScope.status(state,false,{}),[]);assert.equal((vipScope.guide().match(/class="kwGuideEffect"/g)||[]).length,8);assert.equal(vipScope.remaining('vipContinental',4),'Verbleibende Runden: 4');console.log('OK VIP round/charge status, expiry and guide');
