import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {runInNewContext} from 'node:vm';
const read=p=>readFileSync(new URL('../'+p,import.meta.url),'utf8');
const curves=read('src/engine/core/02-progression-curves.js');
const activity=JSON.parse(read('src/engine/manifest.json'))['@@KW_BLOCK_08@@'].filter(p=>p==='src/engine/features/08-activities.js'||p.startsWith('src/engine/features/activities/')&&!['mine-view.js','mine-map.js','mine-equipment.js'].some(name=>p.endsWith(name))).map(read).join('\n');
const expedition=read('src/engine/core/11-expeditions.js');
const core=read('src/engine/core/04-progression.js');
const gate=core.split('// Central character-level gates; vehicle contracts deliberately remain currency-only.')[1].split('function kwCombatFeature')[0];
const setup=`
let s={level:7,energy:100,gold:10000,premium:0,wins:0,arena:{wins:0}},page='Schrottplatz',battle=null,onboard52=false,inventory={},capacity=true;
let rng=.99; Math.random=()=>rng;let forceEncounter=false,started=0;const foeTypes=Array.from({length:100},(_,i)=>['Foe '+i]);function bagFull(){return !capacity}let testLocale='de';function kwCodexLocalName(e){return testLocale==='de'?e.name:testLocale+':'+e.name}function start(mode){if(mode==='activity'){let o=kwActivityEnemy();if(o){started++;kwActivityState().encounter.status='fighting'}}}let activityLogCount=0;function battleLog(){activityLogCount++}
function setInterval(){} function regen(){} function gemData(k){return /^gem:/.test(k)?{}:null}
const MATERIALS=[];let saveOk=true;function save(){return saveOk} function render(){} function hubLabel(de){return de}
function rand(n){return Math.floor(rng*n)} function fmt(n){return String(n)} function logEscape(t){return t} const parent={location:{href:'https://example.test/game/index.html'}};
function kwCanSpendEnergy(n){return s.energy>=n}
function spendEnergy(n){if(s.energy<n)return false;s.energy-=n;return true}
const MATERIAL_GATES={scrap:1,bolts:1,rubber:1,tape:1,oil:8,wire:8,electronics:8,precision:25};
function materialPool(level){return Object.keys(MATERIAL_GATES).filter(k=>MATERIAL_GATES[k]<=level).map(id=>({id}))}
function materialName(k){return k} function materialArt(k){return 'assets/'+k+'.webp'} function pick(a){return a[0]}
function addMaterial(k,n){if(!capacity)return 0;inventory[k]=(inventory[k]||0)+n;return n}
function materialCount(k){return inventory[k]||0}
function canAddOneMaterial(){return capacity}
function consumeMaterials(req){if(Object.entries(req).some(([k,n])=>materialCount(k)<n))return false;for(const [k,n] of Object.entries(req))inventory[k]-=n;return true}
function reward(g,x){s.gold+=g;s.xp=(s.xp||0)+x}
function inventoryReceiveGear(i){if(!capacity)return null;s.bag.push(i);return 'bag'} function rememberItem(i){}
const results=[];function test(n,fn){if(!fn())throw Error(n);results.push(n)}
`;
const cases=`
const originalEncounterRoll=kwActivityEncounterRoll;kwActivityEncounterRoll=()=>forceEncounter;
test("vehicles no level gate",()=>kwFeatureAllowed('Fuhrpark',1));
test("thresholds",()=>Object.entries(KW_FEATURE_LEVELS).every(([k,n])=>!kwFeatureAllowed(k,n-1)&&kwFeatureAllowed(k,n)));
test("scrap empty roll spends energy",()=>kwScrapSearch(0)&&s.energy===95&&!kwActivityState().pending&&Object.keys(inventory).length===0);
test("electronics requires level 8",()=>!kwScrapSearch(1)&&s.energy===95);
s.energy=0;test("no energy no action",()=>!kwScrapSearch(0)&&s.energy===0);s.energy=100;
rng=0;capacity=false;test("full inventory preserves pending loot",()=>kwScrapSearch(0)&&kwActivityState().pending.qty===2);
test("pending prevents new rolls",()=>!kwScrapSearch(0));capacity=true;
test("pending claim once",()=>kwActivityClaim()&&!kwActivityState().pending&&inventory.scrap===2&&!kwActivityClaim());
page='SchwarzesBrett';kwActivityTick();delete kwActivityState().board.taskIds;kwActivityTick();test("incomplete task cannot claim",()=>!kwBoardClaim('wins'));s.wins+=5;
const beforeDaily=kwBoardTasks().map(t=>t.id);test("daily repeatable claim replaces completed task",()=>kwBoardClaim('wins')&&kwBoardTasks().length===beforeDaily.length&&!kwBoardTasks().some(t=>t.id==='wins')&&kwBoardTasks().some(t=>/^r[0-9]+__/.test(t.id))&&kwBoardProgress(kwBoardTasks().find(t=>/^r[0-9]+__/.test(t.id)))===0&&!kwBoardClaim('wins'));
test('pool contains 67 unique templates',()=>KW_BOARD_POOL.length===67&&new Set(KW_BOARD_POOL.map(t=>t.id)).size===67);
test('daily task selection expands to 15 unique activities at higher levels',()=>[5,7,10,15,25,30,40,50].every(l=>Array.from({length:30},(_,i)=>kwBoardSelect(20000+i,l)).every(tasks=>tasks.length===Math.min(15,new Set(KW_BOARD_POOL.filter(t=>l>=t.min).map(t=>t.counter)).size)&&new Set(tasks.map(t=>t.counter)).size===tasks.length&&tasks.every(t=>t.min<=l&&Object.hasOwn(kwActivityCounters(),t.counter)))));
test('daily rotation changes and covers expanded templates',()=>{let all=Array.from({length:365},(_,i)=>kwBoardSelect(20000+i,50).map(t=>t.id));return new Set(all.flat()).size===KW_BOARD_POOL.length&&all.slice(1).every((ids,i)=>ids.join()!==all[i].join())});
test('existing day selection survives level changes and reload',()=>{let a=kwActivityState(),ids=kwBoardTasks().map(t=>t.id).join(),level=s.level;a.board=JSON.parse(JSON.stringify(a.board));s.level=50;kwActivityTick();s.level=level;return ids===kwBoardTasks().map(t=>t.id).join()});

test('new counters do not credit old progress on migration',()=>{let a=kwActivityState(),b=a.board;delete b.base.purchases;a.purchases=12;kwActivityTick();return b.claimed.wins&&kwBoardProgress(kwBoardTasks().find(t=>t.id==='purchases'))===0});
test('new purchase counter and independent claim',()=>{kwBoardRecord('purchases');return kwBoardClaim('purchases')&&!kwBoardClaim('purchases')});
test('board contains ten original plus three composite scrollable rows',()=>{let html=kwActivityView('SchwarzesBrett');return html.includes('overflow-y:auto')&&(html.match(/flex-shrink:0/g)||[]).length===13});
test('ready board tasks appear first and claim reorders without changing the selection',()=>{
 let a=kwActivityState(),saved=JSON.parse(JSON.stringify(a.board)),b=a.board;
 b.taskIds=['training','arena','shifts'];b.claimed={};
 let original=kwBoardTasks();
 let open=original.filter(t=>!b.claimed[t.id]),ready=open[open.length-1],other=open[open.length-2];
 if(!ready||!other)return false;
 for(const task of open){const id=task.counter||task.id;b.base[id]=kwActivityCounters()[id]||0}
 const counter=ready.counter||ready.id,otherCounter=other.counter||other.id;
 b.base[counter]=(kwActivityCounters()[counter]||0)-ready.target;
 b.base[otherCounter]=kwActivityCounters()[otherCounter]||0;
 const before=kwBoardTasks().map(t=>t.id).join(),view=kwActivityView('SchwarzesBrett');
 const readyFirst=kwBoardDisplayTasks()[0].id===ready.id&&view.indexOf("kwBoardClaim('"+ready.id+"')")<view.indexOf("kwBoardClaim('"+other.id+"')");
 const claimed=kwBoardClaim(ready.id),after=kwBoardDisplayTasks();
 const current=kwBoardTasks().map(t=>t.id),replacement=current.find(id=>!before.split(',').includes(id));
 const ok=readyFirst&&claimed&&after[0].id!==ready.id&&current.length===before.split(',').length&&!current.includes(ready.id)&&!!replacement&&current.includes(other.id)&&kwBoardDisplayTasks()[0].id!==ready.id;
 a.board=saved;return ok;
});

s.level=49;page='Kristallmine';test("mine below gate",()=>!kwMineDig());s.level=50;
test("mine creates a paid persistent job without immediate crystals",()=>{let premium=s.premium;const m=kwMineState();m.position="1:0";m.selected="1:0";m.nodes["1:0"]={visited:true,cleared:false};const energy=s.energy;const ok=kwMineDig()&&s.premium===premium&&s.energy===energy-10&&!!s.mine.job;s.mine.job=null;return ok});
s.level=40;page='Schwarzmarkt';kwActivityTick();let offer=kwMarketOffers(kwActivityState().market.day)[0];inventory[offer.source]=100;
test("market limits 3 trades",()=>kwMarketTrade(0)&&kwMarketTrade(0)&&kwMarketTrade(0)&&!kwMarketTrade(0));
let old=kwActivityState().board;old.day--;kwActivityTick();
test("daily reset",()=>kwActivityState().board!==old&&!kwActivityState().board.claimed.wins&&kwBoardProgress(kwBoardTasks()[0])===0);
s.level=50;page='Kristallmine';s.energy=100;let a=kwActivityState();a.tool=0;
page='Expedition';s.level=14;s.energy=100;test('expedition gated below 15',()=>!expeditionStart(0)&&s.energy===100);
s.level=21;test('scrap route gated below 22',()=>!expeditionStart(1)&&s.energy===100);
s.level=30;test('route menu uses three dedicated covers',()=>['expedition','expedition-scrap','expedition-crystal'].every(key=>expeditionView().includes('assets/activities/'+key+'.webp')));
test('scrap expedition creates seven unique stages',()=>expeditionStart(1)&&s.energy===75&&expeditionState().run.ids.length===7&&new Set(expeditionState().run.ids).size===7);
let run=expeditionState().run;test('cannot retreat before stage two',()=>!expeditionWithdraw());run.step=2;run.cash=100;run.status='choice';
test('retreat keeps loot without granting completion',()=>expeditionWithdraw()&&run.status==='finished'&&run.cash===100&&expeditionState().completed===0);
test('retreat collection cannot duplicate rewards',()=>{let gold=s.gold;return expeditionCollect()&&s.gold===gold+100&&!expeditionCollect()});
test('mine expedition has eight unique stages',()=>expeditionStart(2)&&s.energy===45&&expeditionState().run.ids.length===8&&new Set(expeditionState().run.ids).size===8);
test('old expedition route falls back to Panzerheld',()=>kwExpRoute({}).level===15);
test('expedition encounter respects full backpack in button state',()=>{
 const r=expeditionState().run,old=r.status,prev=capacity,prior=expeditionEncounter;
 try{r.status='battle';expeditionEncounter=()=>'';capacity=false;
 const full=expeditionView().includes("disabled>Rucksack voll</button>");
 capacity=true;const free=expeditionView().includes(">Gegner herausfordern</button>");
 return full&&free;
 }finally{r.status=old;capacity=prev;expeditionEncounter=prior}
});
test('all event rules match event count',()=>EXP_EVENTS.length===21&&EXP_RULES.length===21&&EXP_RULES.every(r=>r[0].every(w=>w.reduce((a,b)=>a+b,0)===100)));
test('encounter probability boundary 30%',()=>{rng=.2999;let a=originalEncounterRoll();rng=.30;return a&&!originalEncounterRoll()&&KW_ACTIVITY_ENCOUNTER_CHANCE===.30});
s.level=30;page='Schrottplatz';s.energy=100;rng=0;forceEncounter=true;let prevScrap=inventory.scrap||0;
test('scrap encounter spends only gathering energy and delays loot',()=>kwScrapSearch(0)&&s.energy===95&&started===1&&kwActivityState().encounter.status==='fighting'&&(inventory.scrap||0)===prevScrap);
test('pending encounter prevents more rolls',()=>!kwScrapSearch(0)&&s.energy===95);
let b={o:kwActivityState().encounter.enemy,win:true};test('victory pays activity fund once',()=>kwActivityCompleteEncounter(b)&&inventory.scrap===prevScrap+2&&!!b.activityReward&&b.activityLoot.key==='scrap'&&b.activityLoot.qty===2&&activityLogCount===0&&!kwActivityCompleteEncounter(b));
s.level=50;page='Kristallmine';let premium=s.premium;test('legacy mine encounter holds crystals',()=>spendEnergy(10)&&kwActivityBeginEncounter('Kristallmine',0,{crystals:2})&&s.energy===85&&s.premium===premium&&started===2);let lost={o:kwActivityState().encounter.enemy,win:false};test('defeat forfeits crystals',()=>kwActivityCompleteEncounter(lost)&&s.premium===premium);
capacity=false;page='Schrottplatz';test('full bag preserves encounter',()=>kwScrapSearch(0)&&kwActivityState().encounter.status==='ready'&&started===2);test('saved encounter names follow current language without changing payload',()=>{
 const stored=kwActivityState().encounter.enemy,original=JSON.stringify(stored);
 try{testLocale='en';const en=kwActivityEnemy()?.enemy;testLocale='ru';const ru=kwActivityEnemy()?.enemy;
 return en==='en:'+stored.enemy&&ru==='ru:'+stored.enemy&&JSON.stringify(stored)===original;
 }finally{testLocale='de'}
});capacity=true;start('activity');test('saved encounter starts once after bag cleared',()=>started===3&&kwActivityState().encounter.status==='fighting'&&!kwActivityEnemy());kwActivityRecoverEncounter();test('reload during fight discards fund',()=>!kwActivityState().encounter);
page='Schrottplatz';s.level=30;s.energy=100;forceEncounter=false;rng=.99;
test('default and risk encounter boundaries',()=>{rng=.4499;let yes=originalEncounterRoll(true);rng=.45;return yes&&!originalEncounterRoll(true)&&!originalEncounterRoll(false)});
test('hotspot rotates and rank grows deterministically',()=>{let prev=a.searches;a.searches=0;let h=kwGatherHotspot(page);a.searches=4;let next=kwGatherHotspot(page);a.searches=12;let rank=kwGatherRank(page);a.searches=prev;return h!==next&&rank===2});
test('risk opt in adds energy cost',()=>kwGatherMode(page,true)&&kwGatherRisk(page)&&kwGatherCost(page,0)===7);
rng=0;let scrapBefore=inventory.scrap||0;test('risky scrap yields more but pays extra energy',()=>kwScrapSearch(0)&&s.energy===93&&inventory.scrap===scrapBefore+3);
test('risk mode isolated per area',()=>!kwGatherRisk('Kristallmine')&&kwGatherMode(page,false)&&kwGatherCost(page,0)===5);
page='Schrottplatz';kwGatherMode(page,true);
test('scrap UI retains hotspot and strategy',()=>{let html=kwActivityView(page);return html.includes('kwGatherHot')&&html.includes('kwGatherModes')&&html.includes('kwGatherProgress')&&html.includes('45 % Gegnerchance')});
s.level=50;page='Kristallmine';a.tool=0;s.energy=100;

test('mine upgrades reject unresolved finds and encounters without spending resources',()=>{
 const old={inventory,gold:s.gold,tool:a.tool,pending:a.pending,encounter:a.encounter,last:a.last};
 try{
  inventory={scrap:10,precision:10};s.gold=10000;a.tool=0;a.pending={key:'scrap',qty:1};
  const pending=a.pending;
  if(kwMineUpgrade()||a.pending!==pending||s.gold!==10000||inventory.scrap!==10||inventory.precision!==10||a.tool!==0)return false;
  a.pending=null;a.encounter={area:'Kristallmine',status:'ready',enemy:{type:5,l:30},find:{key:'crystal',qty:2}};
  const encounter=a.encounter;
  if(kwMineUpgrade()||a.encounter!==encounter||s.gold!==10000||inventory.scrap!==10||inventory.precision!==10||a.tool!==0)return false;
  delete a.encounter;
  return kwMineUpgrade()&&a.tool===1&&s.gold===8500&&inventory.scrap===7&&inventory.precision===9;
 }finally{
  inventory=old.inventory;s.gold=old.gold;a.tool=old.tool;a.pending=old.pending;a.last=old.last;
  if(old.encounter===undefined)delete a.encounter;else a.encounter=old.encounter;
 }
});


{
 const original=s,oldPage=page,oldDay=kwActivityDay,oldTab=kwBoardTab;
 let day=20002;while((day+3)%7!==0)day++;
 try{
  s={level:40,gold:100,energy:100,premium:12,wins:0,arena:{wins:0,losses:0},training:[0,0,0,0,0],rooms:Array(13).fill(0)};page='SchwarzesBrett';kwActivityDay=()=>day;kwActivityTick();
  const a=kwActivityState(),weekly=a.weekly,daily=a.board;
  test('weekly begins Monday and spans exactly seven UTC days',()=>kwObjectiveWeek(day-1)===kwObjectiveWeek(day)-1&&kwObjectiveWeek(day+6)===kwObjectiveWeek(day)&&kwObjectiveWeek(day+7)===kwObjectiveWeek(day)+1);
  test('weekly offers 20 tasks at level 50, gates mining objectives and eight at level 5',()=>kwObjectiveSelect('weekly',50,0).length===20&&kwObjectiveTasks('weekly').every(t=>t.min<=40&&!t.goals.excavations)&&kwObjectiveSelect('weekly',5,0).length===8&&KW_WEEKLY_COMBOS.every(t=>Object.keys(t.goals).length>=2));
  test('all objective counters and labels exist',()=>[...KW_DAILY_COMBOS,...KW_WEEKLY_COMBOS].every(t=>Object.keys(t.goals).every(k=>Object.hasOwn(kwActivityCounters(),k)&&KW_OBJECTIVE_LABELS[k].length===3)));
  test('weekly cannot be claimed when only one goal is complete',()=>{s.wins=35;return !kwObjectiveClaim('weekly','combat')});
  a.missions=15;a.energySpent=300;
  const beforeWeekly=kwObjectiveTasks('weekly').map(t=>t.id);test('weekly repeatable claim replaces completed task',()=>{const gold=s.gold,r=kwObjectiveReward(weekly,'weekly',kwObjectiveTasks('weekly').find(t=>t.id==='combat'));return kwObjectiveClaim('weekly','combat')&&s.gold===gold+r.gold&&kwObjectiveTasks('weekly').length===beforeWeekly.length&&!kwObjectiveTasks('weekly').some(t=>t.id==='combat')&&kwObjectiveTasks('weekly').some(t=>/^r[0-9]+__/.test(t.id))&&!kwObjectiveClaim('weekly','combat')});
  s.arena.wins=2;
  test('daily composite uses existing counters and separate claim key',()=>{const gold=s.gold,task=kwObjectiveTasks('daily').find(t=>t.id==='combat'),expected=kwObjectiveReward(daily,'daily',task).gold;return !!task&&kwObjectiveClaim('daily','combat')&&s.gold===gold+expected&&!kwObjectiveClaim('daily','combat')});
  const old=JSON.stringify(weekly);s.activities62=JSON.parse(JSON.stringify(a));kwActivityTick();
  test('weekly claims survive reload and level changes',()=>JSON.stringify(kwActivityState().weekly)===old&&!kwObjectiveClaim('weekly','combat'));
  day++;kwActivityTick();
  test('daily reset retains weekly state',()=>kwActivityState().board.day===day&&!kwActivityState().board.claimed['combo:combat']&&kwActivityState().weekly.claimed['combo:combat']);
  day+=6;kwActivityTick();
  test('weekly reset takes current baseline and clears claims',()=>kwActivityState().weekly.week===kwObjectiveWeek(day)&&!kwActivityState().weekly.claimed['combo:combat']&&!kwObjectiveClaim('weekly','combat'));
  kwBoardTab='weekly';test('weekly tab uses existing board and per-goal bars',()=>{const html=kwActivityView('SchwarzesBrett');return html.includes('Wochenaufträge')&&html.includes('kwObjectiveClaim')&&(html.match(/kwTaskProgress/g)||[]).length>13});
  kwBoardTab='login';
  kwRepPreviewRank=12;kwRepPreviewBaseRank=12;s.reputation={coins:23500,total:23500,lastDay:null,streak:0,lastBonus:0};
  test('VIP rank preview follows a newly earned rank when it was tracking the current rank',()=>{const html=kwReputationMarkup();return html.includes('VIP-Rang 13/20')&&!html.includes('Vorschau – dein aktueller Rang bleibt')});
  kwRepPreviewRank=null;kwRepPreviewBaseRank=null;s.reputation=undefined;
  test('VIP panel previews rank 20 and exposes verified benefits',()=>{kwRepPreviewRank=20;const html=kwReputationMarkup();kwRepPreviewRank=null;return html.includes('kwRepRankNav')&&html.includes('kwReputationPreview(-1)')&&html.includes('kwReputationPreview(1)')&&html.includes('VIP-Rang 20/20')&&html.includes('×8.00')&&html.includes('150000 RC')&&html.includes('kwRepLogin')&&html.includes('4')});
  test('opening login or portrait does not grant coins',()=>kwReputationState().coins===0&&kwBoardView().includes('+5 RC')&&kwReputationBadge().includes('0 RC')&&s.reputation===undefined);
  const gold=s.gold,xp=s.xp,premium=s.premium;
  test('manual login grants first five RC only',()=>kwReputationClaim()&&s.reputation.coins===5&&s.reputation.total===5&&s.reputation.lastBonus===5&&s.reputation.streak===1&&s.gold===gold&&s.xp===xp&&s.premium===premium&&!kwReputationClaim());
  s=JSON.parse(JSON.stringify(s));test('same-day reload cannot double claim',()=>!kwReputationClaim()&&s.reputation.coins===5);
  day-=1;test('backdated clock does not allow claim',()=>!kwReputationClaim());day+=3;
  test('missed days reset streak without catch-up coins',()=>kwReputationClaim()&&s.reputation.coins===10&&s.reputation.total===10&&s.reputation.lastBonus===5&&s.reputation.streak===1);
  day++;saveOk=false;test('failed save rolls back coin and claimed day',()=>{const old=JSON.stringify(s.reputation);return !kwReputationClaim()&&JSON.stringify(s.reputation)===old});saveOk=true;

  test('login streak follows 5, 10, 20, 25 then 1.25x up to 100',()=>{let expected=[5,10,20,25,31,39,49,61,76,95,100],ok=true;for(let i=0;i<expected.length;i++){day++;const preview=kwReputationLoginPreview(day);if(preview.amount!==expected[i]||preview.streak!==i+1)ok=false;if(!kwReputationClaim())ok=false;}return ok&&kwReputationDailyMultiplier(day)===10});
  test('missed streak day gives no catch-up and resets to five',()=>{day+=2;return kwReputationLoginPreview(day).amount===5&&kwReputationLoginPreview(day).streak===1});
  test('rank 20 grants eightfold gameplay factors',()=>kwReputationGameplayFactor('xp',{reputation:{coins:0,total:150000}})===8&&kwReputationGameplayFactor('gold',{reputation:{coins:0,total:150000}})===8&&kwReputationGameplayFactor('drop',{reputation:{coins:0,total:150000}})===8&&kwReputationGameplayFactor('build',{reputation:{coins:0,total:150000}})===8);
  const p=s,priorProfileCoins=p.reputation.coins;s={level:40,gold:0,premium:0};test('separate profile has independent balance',()=>kwReputationClaim()&&s.reputation.coins===5&&p.reputation.coins===priorProfileCoins);s=p;
  test('lifetime rank independent of spendable balance',()=>kwReputationRank({coins:0,total:60,lastDay:day})===2);
 }finally{s=original;page=oldPage;kwActivityDay=oldDay;kwBoardTab=oldTab;saveOk=true}
}


{
 const backup=s,oldPage=page,oldDay=kwActivityDay,oldInv=inventory,oldFilter=kwMarketFilter;
 const oldAdd=addMaterial,oldCount=materialCount,oldConsume=consumeMaterials,oldCapacity=capacity;
 let day=21000;
 try{
  while(new Set(kwMarketOffers(day).filter(o=>!o.retired).map(o=>o.method)).size<4)day++;
  s={level:40,gold:10000000,premium:10000,reputation:{coins:100,total:360,lastDay:day},testInventory:{scrap:10000,bolts:10000,rubber:10000,tape:10000}};
  page='Schwarzmarkt';kwActivityDay=()=>day;capacity=true;kwActivityTick();
  addMaterial=(k,n)=>{s.testInventory[k]=(s.testInventory[k]||0)+n;return n};
  materialCount=k=>s.testInventory[k]||0;
  consumeMaterials=req=>{if(Object.entries(req).some(([k,n])=>materialCount(k)<n))return false;for(const [k,n] of Object.entries(req))s.testInventory[k]-=n;return true};
  test('market rotation 30–38 distinct goods and all four methods across 365 days',()=>{let counts=new Set();for(let d=day;d<day+365;d++){const offers=kwMarketOffers(d);counts.add(offers.length);if(offers.length<30||offers.length>38||new Set(offers.map(o=>o.key)).size!==offers.length||new Set(offers.map(o=>o.method)).size!==4||offers.some(o=>o.source===o.key||!Number.isSafeInteger(o.amount)||o.amount<1))return false;}return counts.size===9});
  const offers=kwMarketOffers(day);
  test('market cards show sold-out state and unavailable placeholder styling',()=>{let html=kwMarketView(kwActivityState().market);return html.includes('kwMarketBrand')&&html.includes('kwMarketMethod')&&kwMarketView({...kwActivityState().market,bought:Object.fromEntries(kwMarketOffers(day).map((o,i)=>[i,o.limit]))}).includes('AUSVERKAUFT')});
  test('retired gem offers are hidden and cannot be purchased',()=>offers.every((o,i)=>!o.retired||!kwMarketTrade(i,day)));
  test('same day stock stable and next day changes',()=>JSON.stringify(offers)===JSON.stringify(kwMarketOffers(day))&&JSON.stringify(offers)!==JSON.stringify(kwMarketOffers(day+1)));
  for(const method of ['cash','material','rc','crystal']){
   const i=offers.findIndex(o=>!o.retired&&o.method===method),o=offers[i];
   const before={gold:s.gold,premium:s.premium,rc:s.reputation.coins,total:s.reputation.total,source:materialCount(o.source),item:materialCount(o.key)};
   test('market '+method+' charges exactly one payment method and delivers amount',()=>kwMarketTrade(i,day)&&s.gold===before.gold-(method==='cash'?o.gold:0)&&s.premium===before.premium-(method==='crystal'?o.crystals:0)&&s.reputation.coins===before.rc-(method==='rc'?o.rc:0)&&s.reputation.total===before.total&&materialCount(o.key)===before.item+o.amount&&(method!=='material'||materialCount(o.source)===before.source-o.qty));
  }
  const i=offers.findIndex(o=>!o.retired&&o.method==='rc');
  test('RC purchase limit blocks repeated claim without change',()=>{const before=JSON.stringify(s);return !kwMarketTrade(i,day)&&JSON.stringify(s)===before});
  const cash=offers.findIndex(o=>!o.retired&&o.method==='cash'),g=s.gold;s.gold=0;
  test('insufficient cash has no side effects',()=>{const before=JSON.stringify(s);return !kwMarketTrade(cash,day)&&JSON.stringify(s)===before});s.gold=g;
  const j=offers.findIndex((o,k)=>k>=4&&!o.retired&&!kwActivityState().market.bought[k]);
  capacity=false;test('full inventory cannot charge',()=>{const before=JSON.stringify(s);return !kwMarketTrade(j,day)&&JSON.stringify(s)===before});capacity=true;
  saveOk=false;test('save failure restores balance, goods, pending and stock',()=>{const before=JSON.stringify(s);return !kwMarketTrade(j,day)&&JSON.stringify(s)===before});saveOk=true;
  test('filters preserve original offer index and date',()=>{kwMarketFilter='rc';return kwMarketView(kwActivityState().market).includes('kwMarketTrade('+i+','+day+')')&&!kwMarketView(kwActivityState().market).includes('kwMarketTrade(0,')});
  s=JSON.parse(JSON.stringify(s));kwActivityTick();test('stock limits survive reload',()=>!kwMarketTrade(i,day));
  day++;kwActivityTick();test('stale day button cannot buy rotated goods',()=>{const before=JSON.stringify(s);return !kwMarketTrade(i,day-1)&&JSON.stringify(s)===before&&Object.keys(kwActivityState().market.bought).length===0});
  test('market can spend RC without lowering rank',()=>kwReputationRank()===4&&kwReputationState().total===360);
 }finally{s=backup;page=oldPage;kwActivityDay=oldDay;inventory=oldInv;kwMarketFilter=oldFilter;addMaterial=oldAdd;materialCount=oldCount;consumeMaterials=oldConsume;capacity=oldCapacity;saveOk=true}
}

{
 const original=s,oldPage=page,oldDay=kwActivityDay,oldCapacity=capacity,oldReveal=kwBoardChestReveal,oldBlocked=kwBoardChestBlocked,oldGear=kwBoardChestGear;
 let day=22000,revealed=0,blocked=0,rolled=0;
 try{
  test('milestone gates preserve progression',()=>[5,15,50].every((l,i)=>kwObjectiveSelect('daily',l,0).length===3+i)&&kwObjectiveSelect('weekly',49,0).length===17&&kwObjectiveSelect('weekly',50,0).length===20);
  test('all chest odds sum to exactly 10000',()=>Object.values(KW_BOARD_CHEST_ODDS).flat().every(w=>w.reduce((a,b)=>a+b,0)===10000));
  test('mythic exactly 0.1 percent only in final weekly chest',()=>{for(const mode of ['daily','weekly'])for(let i=0;i<5;i++){let n=0;for(let k=0;k<10000;k++)if(kwBoardChestKind(mode,i,50,(k+.5)/10000)==='myth')n++;if(n!==(mode==='weekly'&&i===4?10:0))return false}return true});
  test('special gear respects level gates',()=>kwBoardChestKind('weekly',4,24,0)==='legendary'&&kwBoardChestKind('weekly',4,25,0)==='relic'&&kwBoardChestKind('weekly',4,30,0)==='set'&&kwBoardChestKind('weekly',4,50,0)==='myth');
  test('combo variants rotate without duplicate groups',()=>['daily','weekly'].every(mode=>{const a=Array.from({length:12},(_,i)=>kwObjectiveSelect(mode,50,i));return new Set(a.map(t=>t.map(x=>x.id).join())).size>1&&a.every(t=>new Set(t.map(x=>x.group||x.id)).size===t.length)}));
  s={level:50,gold:100,premium:0,energy:100,bag:[],training:[],rooms:[],arena:{wins:0,losses:0}};page='SchwarzesBrett';kwActivityDay=()=>day;capacity=true;kwActivityTick();
  kwBoardChestGear=(mode,i,level)=>{rolled++;return {id:'chest-'+rolled,l:level,r:4}};
  kwBoardChestReveal=()=>{revealed++};kwBoardChestBlocked=()=>{blocked++};
  test('chest RC uses daily login multiplier and normal tasks do not pay RC',()=>{s.reputation={coins:0,total:0,lastDay:day,streak:11,lastBonus:100};const daily=kwBoardChestReward('daily',kwObjectivePeriod('daily'),0),weekly=kwBoardChestReward('weekly',kwObjectivePeriod('weekly'),0);return daily.rc===10&&daily.rcMultiplier===10&&weekly.rc===20&&weekly.rcMultiplier===10&&kwBoardReward(kwObjectivePeriod('daily')).rc===undefined&&kwObjectiveReward(kwObjectivePeriod('daily'),'daily',kwObjectiveTasks('daily')[0]).rc===undefined});
  test('chest rejects insufficient progress',()=>!kwBoardChestClaim('daily',5,day)&&rolled===0);
  for(const t of kwBoardTasks())kwActivityState().board.claimed[t.id]=true;
  for(const t of kwObjectiveTasks('daily'))kwActivityState().board.claimed['combo:'+t.id]=true;
  kwActivityState().board.completed=15;
  test('full backpack leaves chest unopened without rolling',()=>{capacity=false;const ok=!kwBoardChestClaim('daily',5,day)&&blocked===1&&rolled===0;capacity=true;return ok});
  test('failed save restores gear cash and claim',()=>{const before=JSON.stringify(s);saveOk=false;const ok=!kwBoardChestClaim('daily',5,day)&&JSON.stringify(s)===before&&revealed===0;saveOk=true;return ok});
  test('daily claim grants gear and cash once',()=>{const p=kwObjectivePeriod('daily'),r=kwBoardChestReward('daily',p,0),g=s.gold;return kwBoardChestClaim('daily',5,day)&&s.bag.length===1&&s.gold===g+r.gold&&revealed===1&&!kwBoardChestClaim('daily',5,day)});
  s=JSON.parse(JSON.stringify(s));kwActivityTick();
  test('same period reload prevents duplicate chest',()=>!kwBoardChestClaim('daily',5,day)&&kwObjectivePeriod('daily').chests[5]);
  test('weekly chest uses independent progress',()=>!kwBoardChestClaim('weekly',5,kwObjectivePeriod('weekly').week));
  for(const t of kwObjectiveTasks('weekly'))kwObjectivePeriod('weekly').claimed['combo:'+t.id]=true;
  kwObjectivePeriod('weekly').completed=15;
  test('weekly final chest is independently claimable',()=>kwBoardChestClaim('weekly',15,kwObjectivePeriod('weekly').week)&&kwObjectivePeriod('weekly').chests[15]&&s.premium===4);
  test('track renders all five milestones',()=>{const html=kwBoardChestMarkup('daily',kwObjectivePeriod('daily'),15,15);return (html.match(/class="kwBoardChest /g)||[]).length===5&&html.includes('isClaimed')&&html.includes('isReady')});
  day++;kwActivityTick();
  test('new day resets chests and rejects old buttons',()=>!kwObjectivePeriod('daily').chests&&!kwBoardChestClaim('daily',5,day-1));
 }finally{s=original;page=oldPage;kwActivityDay=oldDay;capacity=oldCapacity;kwBoardChestReveal=oldReveal;kwBoardChestBlocked=oldBlocked;kwBoardChestGear=oldGear;saveOk=true}
}

results;
`;

const toolPreservationCases=`
{const original=s,oldPage=page,oldInventory=inventory;
 try{s={level:50,gold:1000000,energy:100,premium:0,activities62:{tool:7}};page='Kristallmine';inventory={scrap:100,precision:100};
  test('all valid mine tool levels zero through ten survive reads',()=>{for(let tool=0;tool<=10;tool++){s.activities62.tool=tool;if(kwActivityState().tool!==tool)return false;}return true});
  s.activities62.tool=7;
  test('paid upgrades seven through ten retain their level and charge exactly once',()=>{for(let next=8;next<=10;next++){const price=kwMinePrice(next-1),gold=s.gold,scrap=inventory.scrap,precision=inventory.precision;if(!kwMineUpgrade()||kwActivityState().tool!==next||s.gold!==gold-price.gold||inventory.scrap!==scrap-price.req.scrap||inventory.precision!==precision-price.req.precision)return false;}const before=JSON.stringify(s);return !kwMineUpgrade()&&JSON.stringify(s)===before});
  s=JSON.parse(JSON.stringify(s));test('maximum mine tool survives save roundtrip and invalid eleven still recovers',()=>{if(kwActivityState().tool!==10)return false;s.activities62.tool=11;return kwActivityState().tool===0});
 }finally{s=original;page=oldPage;inventory=oldInventory}
}
`;

const result=runInNewContext(curves+setup+gate+expedition+read('src/engine/core/05-mine-materials.js')+activity+cases+toolPreservationCases+'\nresults',{URL});
for(const name of result)console.log('PASS '+name);
console.log(result.length+' activity regression checks passed.');


// All offer types use only the opponent name and level, including location-prefixed and distinct quest titles.
const missionUI=read('src/engine/core/12-milestones-profiles.js');
const identityCode=missionUI.split('\n').filter(l=>l.startsWith('function kwMissionIdentity')).join('\n');
const identity=runInNewContext('function num(n){return String(n)}\n'+identityCode+'\nkwMissionIdentityMarkup');
for(const [name,enemy,l] of [
 ['Ritter Restmülltonne','Ritter Restmülltonne',4],
 ['Kristallkasematte · DJ Knochenbrecher im Tarifvertrag','DJ Knochenbrecher im Tarifvertrag',8],
 ['Bauabnahme nach dem Ableben','Untoter Bauleiter',6],
 ['Special dispatch: Enemy','Enemy',10],
 ['Задание','Противник',12],
 ['Fallback','',1]
]){
 const expected='<h3>'+(enemy||name)+' · Lv '+l+'</h3><small class="missionDesc">Beschreibung</small>';
 const actual=identity({name,enemy,l,desc:'Beschreibung'});
 if(actual!==expected)throw Error('Mission identity duplication or wrong title: '+actual);
}
if(!missionUI.includes('${kwMissionIdentityMarkup(t.o)}')||!missionUI.includes('${kwMissionIdentityMarkup(o)}'))throw Error('Mission identity not used in both views');
console.log('OK: single opponent heading for every mission type, before departure and on arrival');


// Quest dialogue changes only when a player actually selects another offer.
const pagerCode=missionUI.split('\n').find(l=>l.startsWith('function kwMissionPage('));
if(!pagerCode)throw Error('Missing mission pager');
const pagerResult=runInNewContext(`
let page='Missionen',s={},battle=null,offers=[{}, {}, {}],mp=0,voices=[],renders=0;
const AudioGame={npcText:k=>voices.push(k)};function render(){renders++}
`+pagerCode+`
kwMissionPage(1);if(mp!==1||voices.length!==1||voices[0]!=='quest')throw Error('Next must refresh dialogue');
kwMissionPage(1);if(mp!==2||voices.length!==2)throw Error('Third offer must refresh dialogue');
kwMissionPage(1);if(mp!==0||voices.length!==3)throw Error('Forward wrap');
kwMissionPage(-1);if(mp!==2||voices.length!==4)throw Error('Back wrap');
s.travel={};kwMissionPage(1);if(mp!==2||voices.length!==4)throw Error('Travel dialogue must be preserved');
s.travel=null;page='Garage';kwMissionPage(-1);if(mp!==2||voices.length!==4)throw Error('Wrong page');
page='Missionen';battle={running:true};kwMissionPage(1);if(mp!==2||voices.length!==4)throw Error('Active combat');
battle=null;kwMissionPage(0);if(mp!==2||voices.length!==4||renders!==4)throw Error('Invalid step');
true;
`);
if(!pagerResult||!missionUI.includes('onclick="kwMissionPage(-1)"')||!missionUI.includes('onclick="kwMissionPage(1)"'))throw Error('Quest dialogue pager not wired');
const audio=read('src/engine/core/01-audio.js');
const npcCode=audio.split('\n').find(l=>l.trimStart().startsWith('function npcText('));
const noRepeat=runInNewContext(`
const NPC_GROUPS={quest:3},NPC_LINES={quest0:{text:'a'},quest1:{text:'b'},quest2:{text:'c'}},lastLine={};
const document={hidden:false};let page='Missionen',npcTextPersistent=false,textTimer=null,shown=[];
function clearTimeout(){}function setTimeout(){throw Error('Quest line must persist')}
function subtitle(line){shown.push(line.text)}Math.random=()=>0;
`+npcCode+`
npcText('quest');npcText('quest');npcText('quest');
shown.join(',')==='a,b,a';
`);
if(!noRepeat)throw Error('Consecutive quest dialogue repeated');
console.log('OK: quest dialogue on both arrows, no immediate repeat, travel dialogue preserved');

if(!missionUI.includes('<small class="difficulty">${difficultyLabel(o)}</small>')||missionUI.includes('Beute iLvl ca.'))throw Error('Redundant adventure loot item level');
console.log('OK: adventure difficulty without duplicate item level');


// Universal modal dismissal respects the existing visible close controls.
const modalCore=read('src/engine/core/05-materials-enemies.js');
const dismissCode=modalCore.split('\n').find(l=>l.trimStart().startsWith('function kwModalCanDismiss('));
const dismiss=runInNewContext(dismissCode+'\nkwModalCanDismiss');
const closeButton=(action='closeItem()',cls=false,disabled=false,hidden=false)=>({disabled,closest:()=>hidden?{}:null,getAttribute:()=>action,classList:{contains:k=>k==='close'&&cls}});
const modal=(buttons,hidden=false)=>({hidden,querySelectorAll:()=>buttons});
for(const [label,window,expected] of [
 ['item comparison',modal([closeButton()]),true],
 ['nested item detail',modal([closeButton("showItem('id')",true)]),true],
 ['affix detail back',modal([closeButton('enchantOpen47()',true)]),true],
 ['mandatory confirmation',modal([closeButton('commitPurchase()')]),false],
 ['disabled close',modal([closeButton('closeItem()',false,true)]),false],
 ['hidden close',modal([closeButton('closeItem()',false,false,true)]),false],
 ['closed dialog',modal([closeButton()],true),false],
 ['missing dialog',null,false]
])if(dismiss(window)!==expected)throw Error('Modal dismissal: '+label);
const backdropSource=modalCore.slice(modalCore.indexOf('let kwBackdropPressed=false;'),modalCore.indexOf('function equip(){'));
const callbacks={},modalElement=modal([closeButton()]);modalElement.addEventListener=(n,fn)=>callbacks[n]=fn;
let closes=0;const eventContext={$:()=>modalElement,document:{addEventListener(){}},kwModalCanDismiss:dismiss,closeItem:()=>closes++,window:{}};
runInNewContext(backdropSource,eventContext);
const press=target=>callbacks.pointerdown({target,isPrimary:true,button:0}),click=target=>callbacks.click({target});
press({});click(modalElement);assert.equal(closes,0);
press(modalElement);click({});assert.equal(closes,0);
press(modalElement);callbacks.pointercancel();click(modalElement);assert.equal(closes,0);
press(modalElement);click(modalElement);assert.equal(closes,1);
modalElement.hidden=true;press(modalElement);click(modalElement);assert.equal(closes,1);
console.log('OK: universal dismissible modal backdrop and protected required dialogs');


const attributeCore=read('src/engine/core/04-progression.js');
const tooltipCore=read('src/engine/core/06-combat-world-ui.js');
const attrHint=attributeCore.slice(attributeCore.indexOf('function damageAttributeHint('),attributeCore.indexOf('function luckRatingCap('));
const statTooltip=tooltipCore.slice(tooltipCore.indexOf('function showStatBasis('),tooltipCore.indexOf('function luckFateMarkup('));
const tooltip=runInNewContext(`
let lang=0;
const attrs=['Stärke','Geschick','Intelligenz','Ausdauer','Glück'],s={stats:[20,20,20,20,20],training:[5,5,5,5,5],level:6};
const modal={hidden:true,innerHTML:''};
function $(id){return modal}
function num(v){return String(v)}
function hubLabel(...labels){return labels[lang]}
function totals(){return {a:[42,42,42,42,42]}}
function luckFateMarkup(){return '<div data-fate="1">Fate</div>'}
function kwDodgeMarkup(){return '<div data-dodge="1">Dodge</div>'}
`+attrHint+statTooltip+`
({render(i,l){lang=l;showStatBasis(i);return modal.innerHTML}})
`);
for(let lang=0;lang<3;lang++)for(let i=0;i<5;i++){
 const html=tooltip.render(i,lang);
 if(!html.includes('statBasisSheet')||!html.includes('<strong>42</strong>')||!html.includes('<b>10</b>')||!html.includes('<b>+22</b>')||(html.match(/class="statBasisRow"/g)||[]).length!==4||!html.includes('statBasisEffect')||!html.includes('onclick="closeItem()"')||html.includes('Alle Attribute')||(html.includes('data-fate="1"')!==(i===4))||(html.includes('data-dodge="1"')!==(i===1)))throw Error('Attribute tooltip '+i+' locale '+lang);
}
console.log('OK: five separate attribute tooltips in DE/EN/RU, correct breakdown and luck panel');

 // Scrapyard production: the actual player and simulated NPC formulas must agree.
 const hqProductionSource=read('src/engine/core/10-headquarters.js');
 const simProductionSource=read('src/engine/core/13-virtual-players.js');
 const hqProduction=runInNewContext(
  'const s={level:70,hq:{lv:[20,20,20,20,0,0],last:0,stock:{},warehouse:[],job:null}};const hqState=()=>s.hq;const gmTimeFactor=()=>1;'+
  hqProductionSource.slice(hqProductionSource.indexOf('function hqRates('),hqProductionSource.indexOf('function settleHQ('))+
  simProductionSource.slice(simProductionSource.indexOf('function kwSimHQAccrue('),simProductionSource.indexOf('function kwSimJobs('))+
  ';const rate=hqRates(0),npc={state:JSON.parse(JSON.stringify(s))};hqAccrue(3600000);kwSimHQAccrue(npc,3600000);const first=s.hq.stock.scrap;hqAccrue(24*3600000);kwSimHQAccrue(npc,24*3600000);({rate,first,stock:s.hq.stock,npc:npc.state.hq.stock,zero:hqRates(0,s,[0]).scrap,low:hqRates(0,s,[1]).scrap,high:hqRates(0,s,[40]).scrap})'
 );
 assert(Math.abs(hqProduction.rate.scrap-10)<.01);
 assert(Math.abs(hqProduction.rate.bolts-.12*1.30*1.30*Math.sqrt(20))<1e-9);
 assert.equal(hqProduction.first,hqProduction.rate.scrap);
 assert.equal(hqProduction.stock.scrap,hqProduction.rate.scrap*12);
 assert.equal(hqProduction.stock.scrap,hqProduction.npc.scrap);
 assert.equal(hqProduction.zero,0);assert(hqProduction.low<hqProduction.rate.scrap&&hqProduction.high>hqProduction.rate.scrap);
 console.log('OK scrapyard Lv20: '+hqProduction.rate.scrap.toFixed(2)+' scrap/h, same NPC rate, unchanged bolts and 12-hour storage cap');

{
 const source=read('src/engine/core/11-expeditions.js');
 const stateCode=source.slice(source.indexOf('function expeditionState(){'),source.indexOf('function expeditionFightCount('));
 const migration=source.slice(source.indexOf('{let x=expeditionState(),r=x.run;'),source.indexOf('function expeditionFightCount('));
 const routes=[{length:6,pool:[0,1,2,3,4,5,6,7,8,9,10,11],risk:0},{length:7,pool:[0,2,3,4,8,12,13,14,15],risk:1},{length:8,pool:[3,4,6,8,11,16,17,18,19,20],risk:1}];
 const ctx={s:{expedition:'corrupt'},KW_EXP_ROUTES:routes};
 runInNewContext(stateCode+';const x=expeditionState();if(!x||x.run!==null||x.completed!==0||x.pending!==false)throw Error("Malformed expedition root was not recovered");',ctx);
 const malformed={s:{expedition:{run:'broken',completed:-1,pending:'yes',routes:[]}},KW_EXP_ROUTES:routes};
 runInNewContext(stateCode+';const x=expeditionState();if(x.run!==null||x.completed!==0||x.pending!==false||!x.routes)throw Error("Malformed expedition fields were not repaired");',malformed);
 const legacy={s:{expedition:{run:{route:0,level:20,step:1,ids:[0,1,2,3,4,5],status:'choice',cash:20,xp:30,mats:{scrap:2}},completed:2,pending:true}},KW_EXP_ROUTES:routes};
 runInNewContext(stateCode+migration+';const r=s.expedition.run;if(!r||r.fights.join(",")!=="3,5"||r.length!==6||r.status!=="finished"||!r.lost||s.expedition.pending)throw Error("Valid legacy expedition was not safely migrated");',legacy);
 const invalidIds={s:{expedition:{run:{route:1,ids:[99],fights:[]},completed:4,pending:false}},KW_EXP_ROUTES:routes};
 runInNewContext(stateCode+migration+';if(s.expedition.run!==null||s.expedition.completed!==4)throw Error("Invalid expedition route data was not isolated");',invalidIds);
}
console.log('PASS expedition root recovery, legacy run migration, interrupted battle and invalid route isolation');

{
 const source=read('src/engine/core/11-expeditions.js');
 const stateCode=source.slice(source.indexOf('function expeditionState(){'),source.indexOf('function expeditionFightCount('));
 const migration=source.slice(source.indexOf('{let x=expeditionState(),r=x.run;'),source.indexOf('function expeditionFightCount('));
 const routes=[{length:6,pool:[0,1,2,3,4,5,6,7,8,9,10,11],risk:0},{length:7,pool:[0,2,3,4,8,12,13,14,15],risk:1},{length:8,pool:[3,4,6,8,11,16,17,18,19,20],risk:1}];
 const completed={s:{expedition:{run:{route:0,level:20,step:6,ids:[0,1,2,3,4,5],fights:[3,5],status:'finished',cash:20,xp:30,mats:{}},completed:2,pending:false}},KW_EXP_ROUTES:routes};
 runInNewContext(stateCode+migration+';if(s.expedition.run.step!==6||s.expedition.run.status!=="finished")throw Error("Completed expedition terminal step was rewound");',completed);
}
console.log('PASS completed expedition terminal-step preservation');

{
 const source=read('src/engine/features/08-activities.js');
 const helper=source.slice(source.indexOf('function kwActivityState(){'),source.indexOf('function kwActivityCounters('));
 const malformed={s:{activities62:{searches:-2,excavations:'bad',tool:99,pending:{key:'scrap',qty:'many'},board:[],market:'bad',encounter:{area:'unknown'},last:17}}};
 runInNewContext(helper+';const a=kwActivityState();if(a.searches!==0||a.excavations!==0||a.tool!==0||a.pending!==null||a.board!==null||a.market!==null||a.encounter!==null||a.last!=="")throw Error("Malformed activity state was not normalized");',malformed);
 const valid={s:{activities62:{searches:12,excavations:4,tool:3,pending:{key:'scrap',qty:5},board:{day:10,level:20,base:{}},market:{day:10,bought:{}},encounter:{area:'Schrottplatz',status:'ready',enemy:{type:0,l:20},find:{key:'scrap',qty:2}},last:'Saved result'}}};
 runInNewContext(helper+';const a=kwActivityState();if(a.searches!==12||a.excavations!==4||a.tool!==3||a.pending.qty!==5||a.board.day!==10||a.market.day!==10||a.encounter.enemy.type!==0||a.last!=="Saved result")throw Error("Valid activity progress was not preserved");',valid);
}
console.log('PASS activity save root and nested-state recovery without losing valid progress');

{
 const source=read('src/engine/core/12-milestones-profiles.js');
 const write=source.split(/\r?\n/).find(line=>line.startsWith('function kwStatsBucketWrite('));
 const period=source.split(/\r?\n/).find(line=>line.startsWith('function kwStatsPeriodStats('));
 const ctx={s:{lifetimeStatsBuckets:[null,[],{t:'bad'},{t:Date.now(),goldEarned:2}]},KW_STATS_BUCKET_MS:900000,KW_STATS_MAX_AGE:365*86400000,KW_STATS_PEAK_KEYS:new Set(['bestHit','bestEnemyLevel','bestWinStreak']),kwStatsRange:'lifetime',KW_LIFETIME_DEFAULTS:{goldEarned:0,currentWinStreak:0,firstPlayedAt:1},kwLifetimeStats:()=>({goldEarned:2,currentWinStreak:0,firstPlayedAt:1})};
 runInNewContext(write+period+`;kwStatsBucketWrite('goldEarned',3);const p=kwStatsPeriodStats('24h');if(s.lifetimeStatsBuckets.some(x=>!x||!Number.isSafeInteger(x.t))||p.goldEarned!==5)throw Error('Malformed lifetime statistics buckets were not recovered');`,ctx);
}
console.log('PASS malformed lifetime statistics bucket recovery');
