import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {runInNewContext} from 'node:vm';
const read=p=>readFileSync(new URL('../'+p,import.meta.url),'utf8');
const source=read('src/host/combat-fx.js'),window={matchMedia:()=>({matches:false,addEventListener(){}})};
const document={addEventListener(){},querySelector(){return null}};
runInNewContext(source,{window,document});
const fx=window.kwCombatFX;
assert.equal(fx.timing({travel:105}).travel,105);
assert.equal(fx.timing({travel:900}).travel,250);
assert.equal(fx.timing({fast:true,crit:true}).impact,120);
assert(fx.timing({crit:true}).impact>fx.timing({}).impact);
assert(fx.timing({finisher:true}).impact>fx.timing({crit:true}).impact);
const groups=[{sound:'metal'},{sound:'blunt'},{sound:'rubber'},{sound:'projectile',ranged:true},{sound:'energy'},{sound:'arcane'}];
const variants=new Set();
for(const g of groups){const local=new Set(Array.from({length:20},(_,i)=>fx.profile(g,i)));assert(local.size>=3);for(const v of local)variants.add(v)}
assert.equal(variants.size,23);assert.equal(fx.profile({sound:'metal'},0),'crescent');assert.notEqual(fx.profile({sound:'metal'},0),fx.profile({sound:'metal'},1));
const frameBounds={x:10,y:20,w:100,h:100};
for(let i=0;i<9;i++){const [x,y]=fx.flameAnchor(frameBounds,i);assert(x>=10&&x<=110&&y>=20&&y<=120&&(x===10||x===110||y===120));assert.deepEqual(Array.from(fx.flameAnchor(frameBounds,i)),Array.from(fx.flameAnchor(frameBounds,i)))}
const rounded={...frameBounds,radius:14};
assert(Array.from({length:9},(_,i)=>fx.flameAnchor(rounded,i)).some(([x,y])=>x>10&&x<110&&y>106&&y<120));
fx.clear();fx.sync();
const core=read('src/engine/core/06-combat-world-ui.js');
const skipCtx={battle:{running:true,o:{},turn:0},timer:7,parent:{kwCombatFX:{clear(){}},kwRequestCombatView(){}},kwBattleInspectSlow:()=>false,clearInterval(){},setInterval(){throw Error('unexpected timer restart')},render(){skipCtx.renders++},renders:0,console,tick(){if(++skipCtx.battle.turn===120)skipCtx.battle.running=false}};
runInNewContext('let skippingBattle=false;'+core.slice(core.indexOf('function skipBattle(){'),core.indexOf('// Catalog IDs')),skipCtx);
skipCtx.skipBattle();assert.equal(skipCtx.battle.turn,120);assert.equal(skipCtx.battle.running,false);assert.equal(skipCtx.renders,1);
const visualCtx={KW_CONTROL_KEYS:['epicFreeze','epicSlow'],kwBattleWeaponFx:b=>b.weaponFx,kwReviveRound:()=>1};
runInNewContext(core.slice(core.indexOf('function kwBattleWeaponStatus('),core.indexOf('const KW_BATTLE_EFFECTS=')),visualCtx);
const combined=visualCtx.kwBattleWeaponVisual({running:true,p:{},foe:{},o:{},effects:{playerBleed:2,playerWeaken:2},weaponFx:[{frost:{turns:2},poison:{turns:1},epicFreeze:{turns:1}},{}]},true);
for(const id of ['frost','poison','bleed','weaken','epicFreeze'])assert(combined.includes('kwStatus-'+id));
assert(core.includes("parent.kwCombatFX?.clear()"));
assert(core.includes("if(skippingBattle||(!damage&&!dodge))return null;"));
assert(core.includes("const attack=b.running&&elapsed<"));
assert(core.includes("finisher:!dodge"));
assert(core.includes('data-kw-fx-encounter'));
assert(core.includes('kwFxAttack')&&core.includes('kwFxCast'));
assert(core.includes('fast?225:675'));
assert(core.includes("kwBattleCue(b,'counter'"));
// Exercise the shared PvE emitter with actual side and numeric value, not only text matching.
const routed=[],logged=[];
const emitterContext={hubLabel:(...a)=>a[0],kwBattleCue:(b,...a)=>routed.push(a),battleLog:(b,...a)=>logged.push(a),profileName:()=> 'Hero',num:String};
runInNewContext(core.slice(core.indexOf('function kwPveFoeEmit('),core.indexOf('function kwEnemyProfileLabels(')),emitterContext);
const battle={o:{enemy:'Foe'},hit:{travel:70}};
for(const k of ['heal','leech','regen','recoup','counter','fury'])emitterContext.kwPveFoeEmit(battle,k,false,k==='fury'?0:12);
assert.deepEqual(routed.map(x=>[x[0],x[1],x[3],x[4]]),[['heal',false,'holy',12],['leech',false,'leech',12],['regen',false,'',12],['recoup',false,'',12],['counter',false,'',12],['proc',false,'fury',0]]);
assert.equal(battle.foeHealPop,48);
emitterContext.kwPveFoeEmit(battle,'weaken',true,0);assert.deepEqual(routed.at(-1),['proc',true,70,'weaken',0]);
assert(logged.every(x=>x[0].includes('Foe')||x[0].includes('Hero')));
assert(core.includes("player?b.healPop:b.foeHealPop"));
assert(!core.includes('kwEnemyProfileButton'));
assert(core.includes('onclick="kwBattleInspectOpen(${player})"'));
// Verify a real slow-motion timer, speed restoration, and no timer restart after a finished fight.
const inspectTimers=[],inspectClears=[];
const inspectCtx={battle:{running:true},fast:true,timer:7,skippingBattle:false,gmBattleInterval:n=>n,tick(){},setInterval:(f,n)=>{inspectTimers.push(n);return 8},clearInterval:id=>inspectClears.push(id)};
runInNewContext(core.slice(core.indexOf('var kwBattleInspection='),core.indexOf('function kwBattleInspectLive(')),inspectCtx);
assert.equal(inspectCtx.kwBattleInspectInterval(),225);
runInNewContext('kwBattleInspection={battle}',inspectCtx);
assert.equal(inspectCtx.kwBattleInspectInterval(),3375);
inspectCtx.kwBattleInspectTimer();assert.equal(inspectTimers.at(-1),3375);
assert.equal(inspectCtx.kwBattleInspectClose(),true);assert.equal(inspectTimers.at(-1),225);
inspectCtx.fast=false;assert.equal(inspectCtx.kwBattleInspectInterval(),675);
runInNewContext('kwBattleInspection={battle};battle.running=false',inspectCtx);
assert.equal(inspectCtx.kwBattleInspectClose(),false);assert.equal(inspectTimers.length,2);
assert(read('src/engine/core/05-materials-enemies.js').includes('kwBattleInspectClose()'));
assert(read('src/engine/features/04-interface-updates.js').includes('kwBattleInspectSync()'));
const inspection={hubLabel:(...a)=>a[0],fmt:String,logEscape:String,kwEffectIcon:()=>'',kwBattleEffects:()=>[{id:'blacklist',turns:3},{id:'unknown'}],KW_BATTLE_EFFECTS:{},KW_VIP_SIGNATURES:{blacklist:{n:['Schwarze Liste'],d:['Direkte Treffer versiegeln Spezialeffekte.']}}};
runInNewContext(core.slice(core.indexOf('function kwBattleInspectLive('),core.indexOf('function kwBattleInspectGear(')),inspection);
const activeInspection=inspection.kwBattleInspectLive({foe:{hp:100},e:70,running:true,turn:3},false);
assert.match(activeInspection,/Schwarze Liste · 3/);
assert.doesNotMatch(activeInspection,/Zeitlupe|Slow motion|Замедление|×0[,.]2/);
assert.doesNotMatch(core,/Zeitlupe · ×0,2|Slow motion · ×0\.2|Замедление · ×0,2/);
assert(core.includes("${kwBattleInspectSlow(b)?'×0,2':fast?'×3':'×1'}</button>"));
assert(core.includes('data-kw-fx-speed="${kwBattleInspectSlow(b)?.2:fast?3:1}"'));
const modal={hidden:true,innerHTML:''};
const brokenInspection={battle:{running:true},page:'Kampf',skippingBattle:false,kwBattleInspectSlow:()=>false,kwBattleInspectMarkup:()=>{throw Error('inspection failed')},$:()=>modal};
runInNewContext(core.slice(core.indexOf('function kwBattleInspectShow('),core.indexOf('function kwBattleInspectSync(')),brokenInspection);
assert.throws(()=>brokenInspection.kwBattleInspectOpen(false),/inspection failed/);
assert.equal(modal.hidden,true,'A failed inspection must leave input available');

 // Effect details use the same inspection timer and close/sync lifecycle as portraits.
 const effectModal={hidden:true,innerHTML:''},effectLive={innerHTML:''},intervals=[],clears=[];
 const effectCtx={battle:{running:true,o:{},turn:1,weaponFx:[{},{}]},page:'Kampf',fast:false,timer:1,skippingBattle:false,gmBattleInterval:n=>n,tick(){},setInterval:(fn,n)=>{intervals.push(n);return intervals.length+1},clearInterval:id=>clears.push(id),render(){},hubLabel:(...a)=>a[0],fmt:String,logEscape:String,kwEffectIcon:()=>'<span>icon</span>',kwBattleEffects:()=>[{id:'poison',turns:3}],kwBattleWeaponStatus:()=>({poison:{power:42}}),KW_BATTLE_EFFECTS:{poison:{n:['Gift'],d:['Giftschaden.']}},KW_VIP_SIGNATURES:{},$:id=>id==='modal'?effectModal:id==='kwBattleEffectLive'&&effectModal.innerHTML.includes('kwBattleEffectLive')?effectLive:null};
 effectCtx.closeItem=()=>{effectModal.hidden=true;effectModal.innerHTML='';effectCtx.kwBattleInspectClose()};
 runInNewContext(core.slice(core.indexOf('var kwBattleInspection='),core.indexOf('function kwBattleInspectLive('))+core.slice(core.indexOf('function kwBattleInspectShow('),core.indexOf('function kwBattleWeaponFx('))+core.slice(core.indexOf('function kwBattleEffectLive('),core.indexOf('const enemyWeaponArtIds=')),effectCtx);
 assert.equal(effectCtx.kwBattleEffectDetail('poison',true),true);
 assert.equal(intervals.at(-1),3375);assert.equal(effectCtx.kwBattleInspectSlow(),true);assert.doesNotMatch(effectModal.innerHTML,/Zeitlupe|Slow motion|Замедление/);assert.match(effectModal.innerHTML,/Verbleibende Aktionen: 3/);
 effectCtx.kwBattleInspectSync();assert.equal(effectCtx.kwBattleInspectSlow(),true);assert.match(effectLive.innerHTML,/Schaden pro Aktion: 42/);assert.doesNotMatch(effectLive.innerHTML,/Zeitlupe|Slow motion|Замедление/);
 const originalEffects=effectCtx.kwBattleEffects;effectCtx.kwBattleEffects=()=>[{id:'leech',display:'1.7%'}];
 assert.equal(effectCtx.kwBattleEffectLive(effectCtx.battle,'leech',true),'<small>Status: 1.7%</small>');effectCtx.kwBattleEffects=originalEffects;
 effectCtx.kwBattleEffects=()=>[];effectCtx.kwBattleInspectSync();assert.match(effectLive.innerHTML,/Effekt nicht mehr aktiv/);assert.equal(effectCtx.kwBattleInspectSlow(),true);
 effectCtx.closeItem();assert.equal(effectCtx.kwBattleInspectSlow(),false);assert.equal(intervals.at(-1),675);
 effectCtx.fast=true;effectCtx.kwBattleEffectDetail('poison',false);assert.equal(intervals.at(-1),3375);effectCtx.closeItem();assert.equal(intervals.at(-1),225);
 effectCtx.kwBattleEffectDetail('poison',true);effectCtx.battle.running=false;effectCtx.kwBattleInspectSync();assert.match(effectLive.innerHTML,/Kampf beendet/);const countBefore=intervals.length;effectCtx.closeItem();assert.equal(intervals.length,countBefore);
 assert.equal(effectCtx.kwBattleEffectDetail('missing',true),false);
 console.log('OK: status inspector shares portrait slow motion, live state, normal/fast restoration and finished-combat cleanup');

for(const kind of ['double','flush','revive','ward'])assert(core.includes("kwBattleCue(b,'"+kind+"'"));
assert(read('src/host/browser-ui.js').includes('window.kwCombatFX?.attack(hit)'));
for(const p of ['index.html','gm.html'])assert(read(p).indexOf('src/host/combat-fx.js')<read(p).indexOf('src/host/browser-ui.js'));
console.log('OK: combat VFX timing, skip cleanup, encounter identity, terminal hit and host integration');

 // Exercise the canvas renderer at both travel and impact time, without a browser.
 const gradient={addColorStop(){}},calls=new Set();
 const methods=['beginPath','closePath','ellipse','moveTo','lineTo','stroke','fill','save','restore','translate','rotate','scale','arc','roundRect','rect','clip','fillRect','clearRect','setTransform','quadraticCurveTo','strokeText','fillText'];
 const ctx=Object.fromEntries(methods.map(k=>[k,(...args)=>{calls.add(k);assert(args.every(a=>typeof a!=='number'||Number.isFinite(a)),k+' invalid geometry')}]));
 ctx.createLinearGradient=ctx.createRadialGradient=(...args)=>{assert(args.every(Number.isFinite));return gradient};
 const bounds=(left,top,width,height)=>({left,top,width,height});
 const portraits=[{getBoundingClientRect:()=>bounds(25,30,100,100)},{getBoundingClientRect:()=>bounds(195,30,100,100)}];
 const fighters=portraits.map((portrait,i)=>({classList:i?['kwAura-fire','kwFrame-rage']:['kwAura-poison','kwStatus-frost','kwStatus-bleed','kwStatus-poison','kwStatus-epicFreeze'],querySelector:()=>portrait}));
 const arena={dataset:{kwFxEncounter:'1',kwFxSpeed:'1'},classList:{contains:()=>true},getBoundingClientRect:()=>bounds(0,0,320,180),querySelectorAll:s=>s==='.fighter'?fighters:[]};
 let clock=0,callback=null;
 const liveWindow={matchMedia:()=>({matches:false,addEventListener(){}}),devicePixelRatio:1};
 const canvas={style:{},setAttribute(){},getContext:()=>ctx};
 const liveDocument={hidden:false,addEventListener(){},querySelector:s=>s.includes('.arena')?arena:null,createElement:()=>canvas,body:{appendChild(){}},documentElement:{classList:{add(){}}}};
 runInNewContext(source,{window:liveWindow,document:liveDocument,performance:{now:()=>clock},requestAnimationFrame:fn=>{callback=fn;return 1},cancelAnimationFrame:()=>{callback=null}});
 const live=liveWindow.kwCombatFX;
 function step(time){clock=time;const fn=callback;callback=null;assert(fn);fn(clock)}
 for(const g of groups){for(let i=0;i<5;i++){live.attack({...g,player:true,damage:50,crit:i===1,finisher:i===2,travel:100,encounter:1,aura:'lightning'});step(clock+50);step(clock+90);step(clock+450)}}
 for(const element of ['poison','fire','frost','lightning','holy','shadow','arcane']){live.cue({kind:'proc',player:false,element,encounter:1});step(clock+80);step(clock+400)}
 for(const player of [true,false])for(const kind of ['heal','counter','leech','double','flush','revive','ward','recoup','regen']){live.cue({kind,player,value:42,element:kind==='leech'?'leech':'toilet',encounter:1});step(clock+90);step(clock+120);step(clock+730)}
 for(const element of ["epicEcho","epicReactor","epicFate","epicMirror","epicPhase","epicRewind","epicSoul","epicDebt","epicEntropy","epicChain"]){live.cue({kind:'epic',element,player:true,value:-50,encounter:1});step(clock+120);step(clock+600)}
 for(const element of ["epicFreeze","epicStun","epicSlow","epicSilence","epicCurse","epicPrayer","epicSanctuary","epicCleanse"]){live.cue({kind:'epic',element,player:true,value:0,encounter:1});step(clock+120);step(clock+600)}
 assert(calls.has('ellipse')&&calls.has('quadraticCurveTo')&&calls.has('fillText')&&calls.has('roundRect')&&calls.has('clip'));
 const dense=Array.from({length:20},(_,i)=>({id:i,side:i%2,key:i%3?'leech':'attack',at:0,life:1400,title:'LIFE LEECH',value:50,major:i%3===0,seed:(i*.37)%1,drift:i%2?1:-1,color:'#fff'}));
 const placed=live.labelLayout(dense,[{x:25,y:30,w:100,h:100,cx:75,cy:80},{x:195,y:30,w:100,h:100,cx:245,cy:80}],{width:320,height:180},350);
 assert(placed.length>2);assert(placed.filter(x=>x.side===0).length<=4&&placed.filter(x=>x.side===1).length<=4);
 for(let i=0;i<placed.length;i++)for(let j=i+1;j<placed.length;j++){const a=placed[i],b=placed[j];assert(a.right<=b.left||b.right<=a.left||a.bottom<=b.top||b.bottom<=a.top,'overlapping combat labels')}
 assert(live.labelLife(false,true)>=1800&&live.labelLife(true,false)>=900);
 console.log('OK: floating combat text collision allocation, long life, both sides');
 live.clear();
 console.log('OK: all 23 attack profiles and elemental cues render with finite geometry');

assert(source.includes('physicalImpact(')&&source.includes('impactDebris('));assert(source.includes("const fire=['fire','rage','fury']"));assert(read('src/styles/shell.css').includes('kwFxWeightCritical'));console.log('OK: outer rim anchors, bounded label count, physical recoil and debris');

const mix=[...Array.from({length:10},(_,i)=>({id:i,side:1,key:'attack',at:i,life:1400,title:'',value:-50,major:true,seed:i/10,drift:1,color:'#fff'})),{id:99,side:1,key:'leech',at:0,life:1400,title:'LIFE LEECH',value:25,major:false,seed:.4,drift:-1,color:'#f95'}];
const visible=live.labelLayout(mix,[{x:25,y:30,w:100,h:100,cx:75,cy:80},{x:195,y:30,w:100,h:100,cx:245,cy:80}],{width:320,height:180},350);assert(visible.some(l=>l.id===99));assert(visible.some(l=>l.kind==='attack'));assert(visible.every(l=>l.side===1));console.log('OK: enemy proc remains visible even among critical damage labels');
