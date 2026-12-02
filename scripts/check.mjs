import {existsSync,readFileSync} from 'node:fs';
import {createHash} from 'node:crypto';
import {resolve} from 'node:path';
import {Script,runInNewContext} from 'node:vm';
import {root,read,template,generated,itemAtlas} from './engine-build.mjs';
import assert from 'node:assert/strict';
import {verifyItemArtIdentity} from './item-art-audit.mjs';
import {releaseVersion,assetRegistry,registrySource,offlineFiles} from './release-version.mjs';
assert.equal(read('assets/registry.js'),registrySource(),'Generated asset registry is outdated; run npm run build');
assert.equal(read('generated/sw-version.js'),releaseVersion(),'Generated release version is outdated; run npm run build');
const version=JSON.parse(read('package.json')).version;
assert(read('src/engine/frame.html').includes('<span class="gameVersion">v@@KW_VERSION@@</span>'),'Header must use the canonical package version placeholder');
assert(template().includes('<span class="gameVersion">v'+version+'</span>'),'Header version differs from package.json');
assert.equal(read('generated/engine-template.js'),generated(),'Generated engine is outdated; run npm run build');
for(const name of ['container','electronics','expedition','expedition-scrap','expedition-crystal','mine','pickaxe','scrapyard']){const p='assets/activities/'+name+'.webp';assert(existsSync(resolve(root,p)),'Missing activity artwork: '+p);}
assert(existsSync(resolve(root,'assets/branding/kurvflict-loading.webp')),'Missing KURVFLICT loading artwork');
assert.match(read('src/engine/frame.html'), /<header><div class="kwHeaderBrand"><img class="kwHeaderLogo"[^>]*><span class="gameVersion">[^<]*<\/span><\/div>/);
const logoCss=read('src/styles/engine/11-responsive-header.css');
assert.match(logoCss,/header:has\(>\.kwHeaderBrand\)\s*\{[^}]*minmax\(0,140px\) minmax\(max-content,1fr\) 40px 40px/);
assert.match(logoCss,/header>\.kwHeaderBrand\s*\{[^}]*height:46px/);
assert.match(logoCss,/\.kwHeaderBrand>\.kwHeaderLogo\s*\{[^}]*object-fit:fill/);
assert.match(logoCss,/\.kwHeaderBrand>\.gameVersion\s*\{[^}]*position:absolute; left:2px; bottom:2px;[^}]*color:#fff; background:#000/);
const paths=new Set();
const webManifest=JSON.parse(read('manifest.webmanifest'));
for(const icon of webManifest.icons){
 const iconPath=new URL(icon.src,'https://example.invalid/').pathname.slice(1);
 assert(existsSync(resolve(root,iconPath)),'Missing manifest icon: '+icon.src);
}
for(const page of ['index.html','gm.html']){
 const html=read(page);
 for(const m of html.matchAll(/(?:href|src)="\.\/(assets\/icons\/[^"?]+)(?:\?[^" ]*)?"/g))
  assert(existsSync(resolve(root,m[1])),'Missing page icon: '+m[1]);
 for(const m of html.matchAll(/<script\b[^>]*\bsrc="\.\/([^"?]+)(?:\?[^"]*)?"[^>]*><\/script>/g))paths.add(m[1]);
}
for(const p of paths){assert(existsSync(resolve(root,p)), 'Missing '+p);new Script(read(p),{filename:p});}
assert(!existsSync(resolve(root,'assets/packs')),'Legacy asset packs must not be shipped');
const registry=assetRegistry(),assetKeys=new Set(Object.keys(registry));
const itemArtIdentities=verifyItemArtIdentity(registry);
console.log('OK: '+itemArtIdentities.length+' catalog item art identities');
const portraitIndex=JSON.parse(read('assets/portrait-index.json'));
assert.equal(new Set(Object.values(portraitIndex)).size,Object.keys(portraitIndex).length,'Duplicate named portrait path');
for(const [key,path] of Object.entries(portraitIndex)){assert.equal(registry[key]?.[0],path,'Portrait alias mismatch '+key);assert.match(path,/^assets\/portraits\/[a-z0-9-]+\.webp$/);}
const assetSandbox={window:{},document:{baseURI:'https://example.test/game/'},URL,performance:{now:()=>0}};
runInNewContext(read('assets/registry.js')+'\n'+read('src/host/asset-loader.js')+';this.direct=kwDirectAsset;',assetSandbox);
const cachedPaths=new Set(offlineFiles().map(([p])=>p));
const migratedPaths=new Set(Object.values(itemAtlas()?.sprites??{}).map(rect=>rect.source));
for(const [key,[path,version]] of Object.entries(registry)){
 assert(existsSync(resolve(root,path)),'Missing canonical image: '+path);
 assert.equal(cachedPaths.has(path),!migratedPaths.has(path),'Wrong offline coverage for '+path);
 const u=new URL(assetSandbox.direct(key));assert.equal(u.pathname,'/game/'+path);assert.equal(u.searchParams.get('v'),version.slice(0,16));
}
assert.throws(()=>assetSandbox.direct('../invalid.webp'),/Unbekanntes Grafik-Asset/);
assert.doesNotMatch(read('src/host/asset-loader.js'),/base64|KW_ASSETS|kwLoadPack|createObjectURL/);
for(const m of template().matchAll(/@@LOCAL:([^@]+)@@/g))assert(assetKeys.has(m[1]),'Missing asset: '+m[1]);
for(const m of template().matchAll(/assets\/(?:raw\/images|portraits)\/[A-Za-z0-9_.-]+\.(?:webp|png|jpe?g|gif|svg)/gi))assert(existsSync(resolve(root,m[0])),'Missing direct path: '+m[0]);
const layout=JSON.parse(read('world-layout.js').match(/=\s*(\{[\s\S]*\})\s*;/)[1]);
assert.equal(Object.keys(layout).length,21);
for(const [id,v] of Object.entries(layout)){assert(v.x>=1&&v.x<=99&&v.y>=1&&v.y<=99&&v.scale>=.4&&v.scale<=2.5&&Number.isInteger(v.z)&&v.z>=1&&v.z<=20,id)}
new Script(read('sw.js'),{filename:'sw.js'});
console.log('OK: engine assembly, JS syntax, entry points, '+assetKeys.size+' asset keys, 21 world positions');

// Content regressions: stable catalog identities, distinct translated dialogue and actual unique descriptions.
const content=read('src/engine/core/02-content-items.js');
const section=(a,b)=>{const start=content.indexOf(a),end=content.indexOf(b,start);assert(start>=0&&end>start,'Missing source section '+a);return content.slice(start,end)};
const data={};runInNewContext(section('const portrait=','function itemArt')+section('const ITEM_TITLE_VARIANTS=','function make(')+section('const UNIQUE_BASE=','const REGULAR_POOL=')+section('function uniqueMeta(','function makeUnique(')+';this.audit={catalog,UNIQUES,ITEM_TITLE_VARIANTS,REGULAR_EXTRA,uniqueFlavorText}',data);
for(const [i,row] of data.audit.ITEM_TITLE_VARIANTS.entries())assert(row.length===6&&row.every(v=>typeof v==='string'&&v.trim()),'Incomplete item title '+i);
const expansionRows=data.audit.REGULAR_EXTRA.filter(row=>/^@@LOCAL:kw_(?:meme|action)26_item_/.test(row[7]));
assert.equal(expansionRows.length,41,'Expected 41 new meme/action collectibles');
assert.equal(new Set(expansionRows.map(row=>row[7])).size,41,'Duplicate expansion item asset');
for(const lang of [1,2,3])assert.equal(new Set(expansionRows.map(row=>row[lang])).size,41,'Duplicate expansion item translation');
const expansionFoeSource=read('src/engine/core/05-materials-enemies.js');
const expansionFoes=['KW_MEME26_FOES','KW_ACTION26_FOES'].flatMap(label=>JSON.parse(expansionFoeSource.match(new RegExp('const '+label+'=(\\[[^\\n]+\\]);'))[1]));
assert.equal(expansionFoes.length,41,'Expected 41 new meme/action enemies');
assert.equal(new Set(expansionFoes.map(row=>row[6])).size,41,'Duplicate expansion enemy asset');
for(const row of expansionFoes)assert(row.length===7&&row.every(v=>typeof v==='string'&&v.trim()),'Incomplete expansion enemy localization');
assert(expansionFoes.some(row=>row[0]==='Clanhäuptling YANNCHIK'),'Missing corrected clan chief');
for(const [i,row] of data.audit.REGULAR_EXTRA.entries())assert(row.slice(1,7).every(v=>typeof v==='string'&&v.trim()),'Incomplete regular item '+i);
for(const [i,row] of data.audit.UNIQUES.entries())for(const lang of ['de','en','ru']){const text=data.audit.uniqueFlavorText(i,lang);assert(text&&!text.startsWith(row[lang==='en'?6:lang==='ru'?7:0]+' ·'),'Unique description is only a title: '+i+' '+lang);}
const dialogue=read('src/engine/features/02-chat-dialogue.js'),dialogueContext={};runInNewContext(dialogue.slice(0,dialogue.indexOf('const CHAT46_PM='))+';this.lines=[...CHAT46_LINES,...CHAT47_LINES,...CHAT48_LINES]',dialogueContext);
for(const [i,row] of dialogueContext.lines.entries())assert(row.length===3&&row.every(v=>typeof v==='string'&&v.trim()),'Incomplete dialogue '+i);
for(let lang=0;lang<3;lang++)assert.equal(new Set(dialogueContext.lines.map(row=>row[lang])).size,dialogueContext.lines.length,'Duplicate combat dialogue in language '+lang);
console.log('OK: '+dialogueContext.lines.length+' combat lines, '+data.audit.UNIQUES.length+' unique descriptions, '+data.audit.ITEM_TITLE_VARIANTS.length+' item title variants in DE/EN/RU');


// Commercial foundation: no external scripts, public reports are explicit drafts, rails only on wide desktop.
const commercialContext={URL};runInNewContext(read('src/host/commercial.js'),commercialContext);
const commercial=commercialContext.KWCommercial;
assert.equal(commercial.platform({ua:'Android',coarse:false}),'mobile-web');
assert.equal(commercial.platform({ua:'Macintosh',touch:5}),'mobile-web');
assert.equal(commercial.platform({native:'android'}),'android-app');
assert.equal(commercial.platform({native:'ios'}),'ios-app');
assert.equal(commercial.platform({native:'steam'}),'steam');
assert.equal(commercial.platform({ua:'Windows'}),'desktop-web');
assert.equal(commercial.sponsor({label:'test',image:'https://tracker.invalid/banner.png',url:'https://example.com'}),null);
assert.equal(commercial.sponsor({label:'test',image:'assets/sponsors/banner.webp',url:'javascript:alert(1)'}),null);
assert.equal(commercial.sponsor({label:'test',image:'assets/sponsors/banner.webp',url:'https://example.com'}).label,'test');
assert.equal(commercial.report({subject:'',message:'abc'}),null);
const reportDraft=commercial.report({category:'idea',subject:'A & B',message:'Test #1',rating:4,context:true},{version:'v'+version,platform:'mobile-web',lang:'de'});
assert(reportDraft.body.includes('Platform: mobile-web'));
assert(!commercial.report({subject:'A',message:'B',context:false}).body.includes('Platform:'));
const reportLink=new URL(commercial.issueDraft('https://github.com/XxFallenAngelxX/kurwa-wars-alpha/issues/new',reportDraft));
assert.equal(reportLink.searchParams.get('title'),'[idea] A & B');
assert.equal(reportLink.searchParams.get('body'),reportDraft.body);
assert.equal(commercial.issueDraft('https://example.com',reportDraft),'');
assert(read('src/engine/core/12-milestones-profiles.js').includes('data-kw-feedback'));
assert(read('src/styles/shell.css').includes('@media(min-width:1200px) and (pointer:fine)'));
assert(read('index.html').includes('id="kwSponsorLeft"')&&read('index.html').includes('id="kwSponsorRight"'));
assert(!read('gm.html').includes('id="kwSponsorLeft"'));
for(const p of ['index.html','gm.html'])assert(read(p).includes('./src/host/commercial.js'));
console.log('OK: commercial platform routing, local sponsor validation, public feedback drafts and responsive shell');

const gmSource=read('src/host/gm-access.js');
const gmValidate=new Function('ids',gmSource.slice(gmSource.indexOf('  function validate('),gmSource.indexOf('  async function github('))+'return validate')(Object.keys(layout));
assert.deepEqual(gmValidate(layout),layout,'Current world layout must be accepted by actual GM export validator');
const gmChanged=structuredClone(layout);gmChanged.market.x=89.5;assert.deepEqual(gmValidate(gmChanged),gmChanged);
const gmMissing=structuredClone(layout);delete gmMissing.market;assert.throws(()=>gmValidate(gmMissing),/Layout unvollständig/);
assert.throws(()=>gmValidate({...layout,invalid:{}}),/Unbekannte Layout-ID/);
for(const p of ['index.html','gm.html'])assert(read(p).indexOf('src/host/register-sw.js')<read(p).indexOf('src/host/engine-bridge.js'),'Cache gate must initialize before engine');
assert(read('src/host/engine-bridge.js').includes('await window.kwOfflineReady;'));
assert(read('src/host/browser-ui.js').includes('await kwDecodeFirstView();window.kwBoot?.ready()'));
console.log('OK current world layout export, changed coordinates, invalid ID rejection and startup ordering');

new Script([...paths].filter(p=>p.startsWith('src/host/')).map(read).join('\n')+'\n'+generated(),{filename:'combined host and direct engine'});
console.log('OK shared global declaration syntax');
