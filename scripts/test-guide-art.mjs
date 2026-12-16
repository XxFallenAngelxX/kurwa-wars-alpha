import assert from 'node:assert/strict';
import {readFileSync,existsSync} from 'node:fs';
const read=p=>readFileSync(new URL('../'+p,import.meta.url),'utf8');
const ui=read('src/engine/features/06-placement-tutorial-runtime.js'),rows=read('src/engine/features/05-onboarding.js');
assert.ok(ui.includes("id==='Reputation'?'kwReputationOpen()'"));
const groups=new Function(ui.slice(ui.indexOf('const kwGuideGroups55='),ui.indexOf('function kwGuideItems55('))+'return kwGuideGroups55')();
const topics=new Function(rows.slice(rows.indexOf('function kwGuideRows54()'))+'return kwGuideRows54()')();
const {tiles,assets,categories,icon}=new Function('profileArt',ui.slice(ui.indexOf('const KW_GUIDE_ATLAS55='),ui.indexOf('function kwGuideEffectRow55('))+'return {tiles:KW_GUIDE_TILES55,assets:KW_GUIDE_ASSETS55,categories:KW_GUIDE_CATEGORY_ART55,icon:kwGuideIcon55}')(()=> './assets/raw/images/npc45_mopo.webp');
const ids=topics.map(r=>r[0]);assert.equal(ids.length,28);assert.ok(ids.includes('Reputation'));assert.equal(new Set(groups.flatMap(g=>g[1])).size,ids.length);
assert.deepEqual([...groups.flatMap(g=>g[1])].sort(),[...ids].sort());
for(const id of ids){assert.ok(Object.hasOwn(tiles,id)||Object.hasOwn(assets,id)||id==='Profile',id);assert.ok(icon(id).includes('kwGuideIcon'));assert.ok(!icon(id).includes('itemArt'))}
for(const src of Object.values(assets))assert.ok(existsSync(new URL('../'+src.replace(/^\.\//,''),import.meta.url)),src);
assert.equal(new Set(Object.values(tiles)).size,9);assert.equal(categories.length,groups.length);assert.ok(categories.every(id=>Object.hasOwn(tiles,id)||Object.hasOwn(assets,id)));
const atlas=readFileSync(new URL('../assets/ui/guide-icons.webp',import.meta.url));assert.equal(atlas.toString('ascii',0,4),'RIFF');assert.equal(atlas.toString('ascii',8,12),'WEBP');assert.equal(atlas.readUInt16LE(26)&0x3fff,168);assert.equal(atlas.readUInt16LE(28)&0x3fff,168);
assert.ok(!ui.includes('function kwGuideArt55('));console.log('OK guide artwork: 27 topics, 5 groups, 9 new atlas tiles, all asset paths');

const effectSource=read('src/engine/core/06-combat-world-ui.js');
const signatureRegistry=effectSource.slice(effectSource.indexOf('const KW_VIP_SIGNATURES='),effectSource.indexOf('\n',effectSource.indexOf('const KW_VIP_SIGNATURES=')))+'\n';
const markerArt=effectSource.match(/const KW_MARKER_ART=.*?;/)[0];
const effectCode=markerArt+signatureRegistry+effectSource.slice(effectSource.indexOf('const KW_BATTLE_EFFECTS='),effectSource.indexOf('function kwBattle',effectSource.indexOf('function kwEffectIcon(')));
const guideCode=ui.slice(ui.indexOf('function kwGuideEffectRow55('),ui.indexOf('function kwGuideShell55('));
const effects=readFileSync(new URL('../assets/ui/guide-effects.webp',import.meta.url));
assert.equal(effects.toString('ascii',0,4),'RIFF');assert.equal(effects.toString('ascii',8,12),'WEBP');
assert.equal(effects.readUInt16LE(26)&0x3fff,192);assert.equal(effects.readUInt16LE(28)&0x3fff,144);assert.equal(effects.length,8096);
for(let lang=0;lang<3;lang++){
 const out=new Function('hubLabel',effectCode+guideCode+'return {html:kwGuideEffects55(),icons:KW_EXTRA_EFFECT_TILES,render:kwEffectIcon,status:KW_BATTLE_EFFECTS};')((...v)=>v[lang]);
 assert.equal(Object.keys(out.status).length,77);assert.equal(Object.keys(out.icons).length,11);
 assert.equal((out.html.match(/class="kwGuideEffect"/g)||[]).length,77);
 assert.equal((out.html.match(/class="kwBattleEffectIcon"/g)||[]).length,77);
 assert(!/kwGuideGlyph|kwControlGlyph|data:image|base64,/.test(out.html));
 for(const [id,tile] of Object.entries(out.icons)){assert(out.render(id).includes('assets/ui/guide-effects.webp?v=5ed6abefa5d6'));assert(out.render(id).includes('background-position:'+(tile%4)/3*100+'% '+Math.floor(tile/4)/2*100+'%'))}
 for(const key of ['rig-emergency-protocol','kinesis','marker-convergence']){const html=out.render(key);assert(html.includes('/'+key+'-icon.webp?v='));assert(html.includes('background-size:100% 100%'));}
 assert(out.render('markerInfection').includes('marker-infection-icon.webp'));assert(out.html.includes(out.status.markerInfection.n[lang]));assert(out.render('revive').includes('kw_battle_effects.webp'));assert(out.html.includes(out.status.epicCurse.n[lang]));assert(out.html.includes(out.status.continental.n[lang]));assert(out.html.includes(out.status.continental.d[lang]));assert(out.html.includes(out.status.vipGuest.n[lang]));assert(out.html.includes(out.status.vipGuest.d[lang]));
}
const extended=new Function('hubLabel',effectCode+guideCode+'return {registry:KW_BATTLE_EFFECTS,groups:KW_EFFECT_GUIDE_GROUPS,render:kwEffectIcon,atlas:KW_EXPANDED_EFFECT_ATLAS,tiles:KW_EXPANDED_EFFECT_TILES};')((...v)=>v[0]);
const documented=extended.groups.flatMap(g=>g[1]);assert.equal(new Set(documented).size,documented.length);assert.deepEqual([...documented].sort(),Object.keys(extended.registry).sort());
const expandedAtlas=readFileSync(new URL('../assets/ui/combat-effects-expanded.webp',import.meta.url));
assert.equal(expandedAtlas.toString('ascii',0,4),'RIFF');assert.equal(expandedAtlas.toString('ascii',8,12),'WEBP');assert.equal(expandedAtlas.readUInt16LE(26)&0x3fff,320);assert.equal(expandedAtlas.readUInt16LE(28)&0x3fff,576);assert.equal(expandedAtlas.length,93764);
assert.equal(Object.keys(extended.tiles).length,44);assert.deepEqual(Object.values(extended.tiles).sort((a,b)=>a-b),Array.from({length:44},(_,i)=>i));
for(const [id,e] of Object.entries(extended.registry)){assert(e.n.length===3&&e.d.length===3,id);assert(extended.render(id).includes('kwBattleEffectIcon'),id);assert(!e.art,id);assert(!extended.render(id).includes('.svg'),id);}
for(const [id,tile] of Object.entries(extended.tiles)){const html=extended.render(id);assert(extended.registry[id],id);assert(html.includes(extended.atlas),id);assert(html.includes('background-size:500% 900%'),id);assert(html.includes('background-position:'+tile%5*25+'% '+Math.floor(tile/5)*12.5+'%'),id);}
assert(!existsSync(new URL('../assets/ui/effects/vip0.svg',import.meta.url)));
const guideCss=read('src/styles/engine/12-adventure-bar.css');
assert(guideCss.includes('.kw55GuideTile,#app .kwGuideEffect'));
assert(guideCss.includes('.kwGuideEffects{display:grid;grid-template-columns:minmax(0,1fr)'));
console.log('OK all 77 effect rows render shared real icons in DE/EN/RU and use consistent banners');

assert(ui.includes('function kwGuideVip55()'));assert(ui.includes('KW_VIP_SIGNATURE_ROSTER[id]'));assert(ui.includes('KW_VIP_EVENT_ART.continental'));assert(ui.includes('kwGuideVipBody'));console.log('OK VIP guide category and shared card data');

// Check the complete CSS cascade, including the separately loaded mobile shell.
const statusManifest=JSON.parse(read('src/engine/manifest.json'));
for(const path of ['src/styles/shell.css',...Object.values(statusManifest).flat().filter(p=>p.endsWith('.css'))]){
 const css=read(path);
 for(const [,selector,body] of css.matchAll(/([^{}]*\.fightEffects\s*)\{([^{}]*)\}/g)){
  assert(!/overflow(?:-[xy])?\s*:\s*(?:auto|scroll|hidden|clip)\b|max-height\s*:\s*(?!none\b)[^;]+|(?:^|;)\s*height\s*:\s*(?!auto\b)[^;]+/.test(body),'Status container may not scroll or clip: '+path+' '+selector.trim());
 }
}
console.log('OK status CSS contract across engine and mobile shell');
