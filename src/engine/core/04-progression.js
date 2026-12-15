// Central character-level gates; vehicle contracts deliberately remain currency-only.
const KW_FEATURE_LEVELS=Object.freeze({Ausbau:3,Arena:1,SchwarzesBrett:5,Schrottplatz:7,Opferraum:10,Hauptquartier:12,Expedition:15,Edelsteinwerkbank:20,tower:25,Kristallmine:30,event:35,Schwarzmarkt:40,fairy:50,vip:50});
function kwFeatureLevel(id){return Object.hasOwn(KW_FEATURE_LEVELS,id)?KW_FEATURE_LEVELS[id]:1}
function kwFeatureAllowed(id,level=s.level){return level>=kwFeatureLevel(id)}
function kwCombatFeature(mode){return mode==='arena'?'Arena':mode==='expedition'?'Expedition':['tower','event','fairy','vip'].includes(mode)?mode:null}
// All upgrades are unlimited; each has a small, diminishing marginal benefit.

let serverSyncMessage='Lokal';function serverSave(){return false}function serverFlush(){return false}function serverPortal(){}
function roomBonus(i,l=s.rooms[i]){return [.05,.08,.10,.04,.03,.08,.08,.05,.10,.10,.08,.08,.25][i]*(l/(55+l))}
function roomDuration(i,state=s,normalTime=false){let ms=Math.round((180000+20000*i)*(1+state.rooms[i])**1.15);if(!normalTime&&typeof kwReputationGameplayFactor==='function')ms=Math.round(ms/kwReputationGameplayFactor('build',state));return normalTime?ms:gmTime('garage',ms)}
function longTime(ms){let n=Math.max(0,Math.ceil(ms/1000)),d=Math.floor(n/86400),h=Math.floor(n/3600)%24,m=Math.floor(n/60)%60;return d?`${d} T ${h} h ${m} min`:h?`${h} h ${m} min`:m?`${m} min ${n%60} s`:`${n} s`}
function rememberItem(i){if(i&&catalog[i.a]){s.codex??={items:{},foes:{}};s.codex.items??={};s.codex.items['item:'+i.a]=true}}
function rememberFoe(o){
 const key=foeKey(o);if(!key)return;const isNew=!s.codex.foes[key];
 s.codex.foes[key]=true;
 if(!isNew||typeof window==='undefined'||!Array.isArray(window.__events)||!battle?.win||battle.o!==o)return;
 const entry=foeCatalog.find(x=>x.key===key);
 if(!entry)return;
 const count=codexCount();
 window.__events.push(['codexDiscovery',{name:kwCodexLocalName(entry),foes:count.foes,total:foeCatalog.length,percent:Math.floor(count.ratio*1000)/10,portrait:codexPortrait(entry),mode:kwBattleCelebrationMode()}]);
}
function foeKey(o){if(o.d!==undefined)return kwBossKey(zones,o.d,kwBossIndex(o));if(o.tower&&!o.event&&!o.fairy&&!o.vip&&!o.randomFoe){const k=((o.floor||o.l)-1)%towerNames.length;return towerNames[k]!==undefined?'tower:'+k:null}return Number.isInteger(o.type)&&foeTypes[o.type]?'mob:'+o.type:null}
function codexCount(state=s){let items=catalog.filter((c,i)=>state.codex?.items?.['item:'+i]===true).length,foes=foeCatalog.filter(c=>state.codex?.foes?.[c.key]===true).length,total=catalog.length+foeCatalog.length;return {items,foes,total,found:items+foes,ratio:(items+foes)/total}}
function xpBonus(){return codexCount().ratio}

let kwSaveFailed=false;
function save(){
 if(!kwSaveWritable)return false;
 if(serverBoot)return serverSave();
 try{
  // Do not overwrite a newer save created in another tab or an unreadable save.
  const serialized=JSON.stringify(s),current=localStorage.getItem(key);
  if(current!==kwSavedRaw&&current!==serialized){const error=Error('Save changed in another tab');error.name='SaveConflict';throw error}
  if(serialized!==current)localStorage.setItem(key,serialized);
  kwSavedRaw=serialized;
  if(kwSaveFailed){kwSaveFailed=false;parent.kwSaveWarning?.('')}
  return true;
 }catch(e){
  kwSaveFailed=true;
  const reason=e?.name==='SaveConflict'?hubLabel('Ein anderer Tab hat diesen Spielstand verändert.','Another tab changed this save.','Другая вкладка изменила сохранение.'):e?.name==='QuotaExceededError'?hubLabel('Browser-Speicher voll.','Browser storage full.','Хранилище браузера заполнено.'):hubLabel('Browser-Speicher nicht beschreibbar.','Browser storage unavailable.','Хранилище браузера недоступно.');
  parent.kwSaveWarning?.(hubLabel('Spielstand NICHT gespeichert. ','Save NOT stored. ','Игра НЕ сохранена. ')+reason+' '+hubLabel('Nicht neu laden!','Do not reload!','Не перезагружай!'));
  parent.kwTrace?.('save.failed',{reason:e?.name||'Error'});
  return false;
 }
}function note(t){msg=t;save()}function regenStep(){return Math.max(1,gmTime('energy',Math.round(60000*(1-roomBonus(2)))))}function regenAt(now){if(gmTimeFactor('energy')===0){s.energy=100;s.last=Math.max(s.last,now);return}let step=regenStep(),n=Math.floor((now-s.last)/step);if(s.energy>=100){s.last=Math.max(s.last,now);return}if(n>0){s.energy=Math.min(100,s.energy+n);s.last=s.energy===100?now:s.last+n*step}}function regen(){let now=Date.now(),j=s.roomJob;if(j&&now>=j.end){regenAt(j.end);let oldStep=regenStep();if(typeof kwActivityTick==='function')kwActivityTick();s.rooms[j.i]++;if(j.i===2&&s.energy<100){let fraction=Math.max(0,j.end-s.last)/oldStep;s.last=j.end-fraction*regenStep()}s.roomJob=null;AudioGame.fx('constructionDone');msg='Ausbau abgeschlossen: '+rooms[j.i][0];save()}regenAt(now)}function kwGmFreeEnergy(){return !!(gmAllowed()&&gmState()?.enabled&&gmState()?.freeEnergy)}function kwCanSpendEnergy(n){return kwGmFreeEnergy()||s.energy>=n}function spendEnergy(n){regen();if(kwGmFreeEnergy())return true;if(s.energy<n)return false;if(s.energy===100)s.last=Date.now();s.energy-=n;if(typeof kwBoardRecord==='function'&&n>0)kwBoardRecord('energySpent',n);return true}function refill(){regen();if(s.energy===100||s.premium<3)return;s.premium-=3;s.energy=100;s.last=Date.now();AudioGame.fx('refill');AudioGame.npcText('kioskFull');note('Ausdauer aufgefüllt.');render()}function energyUI(){let n=s.energy===100?'Voll':'+1 in '+Math.max(1,Math.ceil((regenStep()-(Date.now()-s.last))/1000))+' s';return `<div class="row energyline"><small>Ausdauer ${s.energy}/100 · ${n}</small><button onclick="go('Kiosk')">Zum Kiosk</button></div>`}function resUI(){return `<div class="res52Line"><span><img class="cashIcon" src="${cashArt}" alt=""> $${num(s.gold)}</span><span class="gem"><img class="crystal52Icon" src="@@LOCAL:kw52_crystal.webp@@" alt="${hubLabel('Kristalle','Crystals','Кристаллы')}"> ${num(s.premium)}</span></div><small>⚡ ${s.energy}/100</small>`}
// Classify from stable item definitions; existing saves need no migration.
// Append-only catalog IDs: no saved item data is rewritten. New bases need an explicit assignment.
const WEAPON_CLASSES={melee:[0,9,18,19,20,29,30,32,45,48,54,55,58,59,60,69,70,72,85,93,99,100,101,102,103,104,105,106,107,110,111,154,155,156,157,158,171,173,174,178,186,198,217,222,226,229,238,243,247,249,252,260,263,267,317,319,320],ranged:[7,87,170,184,192,212,227,255,273,316]};
function weaponClass(i){if(!i||i.slot!==0)return 'melee';return WEAPON_CLASSES.ranged.includes(i.a)?'ranged':'melee'}
function weaponClassLabel(kind){return kind==='ranged'?hubLabel('Fernkampf','Ranged','Дальний бой'):hubLabel('Nahkampf','Melee','Ближний бой')}
function weaponItemMarkup(i){return i?.slot===0?'<small class="weaponScaling">'+weaponClassLabel(weaponClass(i))+'</small>':''}
function damageAttributeHint(i){
 const rows=[
 ['Erhöht den Schaden mit Nahkampfwaffen. Jeder Punkt gewährt 2,2 Basisschaden vor weiteren Boni.','Increases melee weapon damage. Each point adds 2.2 base damage before other bonuses.','Повышает урон оружия ближнего боя. Каждое очко добавляет 2,2 базового урона до других бонусов.'],
 ['Erhöht die Ausweichchance im Nah- und Fernkampf bis maximal 50 %. Höherstufige Gegner reduzieren die Chance; niedrigere Gegner erhöhen sie.','Increases melee and ranged dodge up to 50%. Higher-level enemies reduce the chance; lower-level enemies increase it.','Повышает шанс уклонения до 50 %. Враги более высокого уровня снижают шанс, более низкого — повышают.'],
 ['Erhöht den Schaden mit Fernkampfwaffen. Jeder Punkt gewährt 2,2 Basisschaden vor weiteren Boni.','Increases ranged weapon damage. Each point adds 2.2 base damage before other bonuses.','Повышает урон оружия дальнего боя. Каждое очко добавляет 2,2 базового урона до других бонусов.'],
 ['Erhöht die maximalen Lebenspunkte. Jeder Punkt gewährt 9 Basis-LP vor weiteren Boni.','Increases maximum health. Each point adds 9 base HP before other bonuses.','Повышает максимальный запас здоровья. Каждое очко добавляет 9 базовых ОЗ до других бонусов.'],
 ['Erhöht die Chance auf kritische Treffer und auf bestimmte Beutefunde. Die Kritchance ist auf 50 % begrenzt. Auf höheren Leveln ist mehr Glück nötig.','Increases critical hit chance and the chance of certain loot drops. Critical chance is capped at 50%. Higher levels require more luck.','Повышает шанс критического удара и получения некоторых видов добычи. Шанс крита ограничен 50 %. На высоких уровнях нужно больше удачи.']
 ];return rows[i]?hubLabel(...rows[i]):''
}
function luckRatingCap(level){const l=Math.max(1,Number(level)||1);return Math.ceil(60+8*l+.08*l*l)}
function luckEffect(rating,level){const x=Math.min(1,Math.max(0,Number(rating)||0)/luckRatingCap(level));return x/(1+x)}
function luckDropMultiplier(stats,level){return 1+luckEffect(stats?.[4],level??s.level)}
function battleDropChance(chance,b){return Math.min(.95,Math.max(0,chance*luckDropMultiplier(b.p.a,b.playerLevel)))}
function battleDropRoll(chance,b){return gmRoll(battleDropChance(chance,b))}
// Overlevel equipment is evaluated at the wearer's level, never mutated in storage.
function kwGearGap(i,level){return i&&Number.isFinite(i.l)?Math.max(0,itemReq(i)-level):0}
function kwGearFactor(i,level){const gap=kwGearGap(i,level);return gap>5?0:(10-gap)/10}
function kwCanEquip(i,level){return !!i&&kwGearGap(i,level)<=5}
function kwEffectiveGear(i,level){if(!i)return null;const factor=kwGearFactor(i,level);if(!factor)return null;if(factor===1)return i;const out={...i,v:i.v.map(n=>Math.round(n*factor*100)/100)};for(const k of ['atk','def','hp','crit','pctAtk','pctDef','pctHp',...combatMods.map(m=>m[0])])if(Number.isFinite(i[k]))out[k]=i[k]*factor;return out}
function kwDodgeRating(rating,level){const x=Math.max(0,Number(rating)||0),denom=90+12*Math.max(1,Number(level)||1);return Math.min(.5,.625*x/(x+denom))}
function totals(eq=s.eq,state=s){eq=eq.map(i=>kwEffectiveGear(i,state.level));let a=state.stats.slice(),atk=0,def=0,hp=0,critRating=0,pAtk=0,pDef=0,pHp=0;for(let i of eq.filter(Boolean)){for(let j=0;j<5;j++)a[j]+=i.v[j];atk+=i.atk;def+=i.def;hp+=i.hp;critRating+=Math.min(.25,i.crit||0)*100;pAtk+=i.pctAtk||0;pDef+=i.pctDef||0;pHp+=i.pctHp||0}let rating=Math.max(0,a[4]+critRating*2),denom=90+12*state.level;return {a,hp:Math.round((80+a[3]*9+state.level*9+hp)*(1+pHp)*(state.enemyBalance?.hp??1)),atk:Math.round((8+(weaponClass(eq[0])==='ranged'?a[2]:a[0])*2.2+atk)*(1+roomBonus(0,state.rooms[0]))*(1+pAtk)*(state.enemyBalance?.atk??1)),def:Math.floor(def*(1+pDef)),weaponClass:weaponClass(eq[0]),dodge:kwDodgeRating(a[1],state.level),crit:Math.min(.50,.05+.90*luckEffect(rating,state.level)),ilvl:gearLevel(eq),...combatValues(eq)}}
// Shared numeric progression; UI, persistence and GM multipliers stay with the caller.
function kwApplyProgress(state,gold,xp){state.gold+=gold;state.xp+=xp;let old=state.level;while(state.xp>=xpNeed(state.level)){state.xp-=xpNeed(state.level);state.level++;state.stats=state.stats.map(v=>v+1);state.energy=Math.min(100,state.energy+5)}return state.level-old}
function reward(g,x){if(typeof settleHQ==='function')settleHQ();const rep=type=>typeof kwReputationGameplayFactor==='function'?kwReputationGameplayFactor(type):1;let paid=Math.floor(x*(1+xpBonus())*gmFactor('xp')*rep('xp'));if(kwApplyProgress(s,Math.floor(g*gmFactor('cash')*rep('gold')),paid)){msg=hubLabel('Level aufgestiegen: ','Level up: ','Новый уровень: ')+s.level;roll();shopRoll(true);arenaState().offer=null;AudioGame.fx('level')}return paid}
function bagFull(){return s.bag.length>=BAG_CAP}function rarity(l=s.level){let n=Math.random();return l>=25&&n<.003?5:n<.025?4:n<.10?3:n<.28?2:n<.60?1:0}function uniqueDropChoice(level,o,random=Math.random,dropFactor=gmFactor('drop')){let pool=UNIQUES.map((_,i)=>i).filter(i=>i!==0&&uniqueEligibleAtLevel(i,level));let target=o?.type===MEME_START?0:o?.type>=MEME_START+12&&o.type<MEME_START+22?6+o.type-MEME_START-12:-1;if(o?.type>=RETRO_FOE_START&&o.type<RETRO_FOE_START+RETRO_MEMES.length)target=RETRO_UNIQUE_FIRST+o.type-RETRO_FOE_START;if(o?.type>=CROSS_FOE_START){let t=CROSS_ITEM_TARGETS.indexOf(o.type-CROSS_FOE_START);if(t<0&&o.type-CROSS_FOE_START===26)t=0;if(t>=0)target=CROSS_UNIQUE_FIRST+t;}if(target>=0&&uniqueEligibleAtLevel(target,level)&&random()<Math.min(1,(target===0?.12:.06)*dropFactor))return target;let chance=o?.d!==undefined?.018:o?.event?.003:o?.tower?.006:o?.cost===15?.012:o?.cost===10?.008:.004;return pool.length&&random()<Math.min(1,chance*dropFactor)?pool[Math.min(pool.length-1,Math.floor(random()*pool.length))]:-1}
function kwDropLevel(l,level,o,random=Math.random){const dungeon=o?.d!==undefined,final=dungeon&&(o.storyFinal||o.bossIndex===(typeof zones!=='undefined'?zones[o.d]?.[2]?.length:0)-1),cap=level+(o?.vip||final?5:dungeon?3:1),offset=[-2,-1,0,0,1,2][Math.min(5,Math.floor(random()*6))];return Math.max(1,Math.min(cap,Math.floor(l)+offset))}
function kwDropRarity(l,bonus=0,random=Math.random){const n=random()/(1+Math.max(0,Math.min(5,bonus))*.18);return l>=25&&n<.0005?5:n<.004?4:n<.04?3:n<.16?2:n<.45?1:0}
function kwGenerateGear(l,level,o,minimum=0,dropFactor=gmFactor('drop')*(typeof kwReputationGameplayFactor==='function'?kwReputationGameplayFactor('drop'):1)){const il=kwDropLevel(l,level,o),k=o?.fairy?-1:uniqueDropChoice(level,o,Math.random,dropFactor);if(k>=0)return makeUnique(k,k<6?Math.max(il,level):level);const base=regularBase(),rankBonus=typeof kwReputationGameplayFactor==='function'?Math.max(0,kwReputationGameplayFactor('drop')-1):0,r=kwDropRarity(il,minimum+(o?.rideRarity||0)+rankBonus),signature=kwUnderworldBase(o);if(o?.vip&&signature>=0&&Math.random()<.35)return make(signature,il,Math.max(4,r));return make(r>=4&&signature>=0?signature:base,il,r)}
function loot(l,minimum=0,equipped=null){let level=battle?.playerLevel??s.level,i=equipped?{...JSON.parse(JSON.stringify(equipped)),id:uid()}:kwGenerateGear(l,level,battle?.o,minimum);if(!equipped)i=lootSpecial47(i,i.l,battle?.o);let dest=inventoryReceiveGear(i,true);if(!dest){note('Inventar voll – kein Platz für Beute.');return null}rememberItem(i);if(dest==='sell')return i;AudioGame.fx('loot'+Math.min(5,i.r));note((dest==='store'?hubLabel('Auto-Einlagern: ','Auto-stored: ','На склад: '):'Beute: ')+name(i));return dest==='store'?{...i,autoStored:true}:i}function price(i){return Math.max(5,Math.round((45+19*Math.pow(i.l,1.25))*[1,1.25,1.7,2.5,3.8,7.5,10][i.r]))}
function shopPrice(i,premium,state=s){return premium?Math.max(3,Math.ceil((3+Math.pow(i.l,.65)*.8)*[1,1.2,1.6,2.1,3,6][i.r])):Math.round((180+85*Math.pow(i.l,1.3))*[1,1.35,1.9,2.8,4.3,9][i.r]*(1-roomBonus(7,state.rooms[7])))}
function kwTrainGain(){return 1}
function kwTrainingPurchases(i,state=s){const recorded=state.trainingPurchases?.[i];if(Number.isFinite(recorded))return Math.max(0,Math.floor(recorded));return Math.max(0,Number(state.training?.[i])||0,Math.max(0,state.stats[i]-10)-Math.max(0,state.level-1))}
function trainCost(i,state=s){const trained=kwTrainingPurchases(i,state);return Math.max(1,Math.ceil(.70*(90+12*Math.pow(trained+1,1.45)+16*Math.pow(trained+1,1.65))*(1-roomBonus(5,state.rooms[5]))))}
function kwTrainAttribute(i,state=s){const cost=trainCost(i,state);if(!Number.isInteger(i)||i<0||i>=5||state.gold<cost)return 0;state.training??=Array(5).fill(0);state.trainingPurchases??=Array.from({length:5},(_,j)=>kwTrainingPurchases(j,state));const gain=kwTrainGain(state.level);state.gold-=cost;state.stats[i]+=gain;state.training[i]+=gain;state.trainingPurchases[i]++;return gain}
function upgrade(i,n=1){
 if(!Number.isInteger(i)||i<0||i>=5||!(n===Infinity||Number.isSafeInteger(n)&&n>0)||s.gold<trainCost(i))return 0;
 if(typeof kwActivityTick==='function')kwActivityTick();
 const quote=kwTrainQuote(i,n,s);
 if(!quote.count||!quote.affordable)return 0;
 let gain=0;
 for(let j=0;j<quote.count;j++){const point=kwTrainAttribute(i,s);if(!point)break;gain+=point}
 if(gain){AudioGame.fx('training');note(attrs[i]+' +'+gain+' · Basiswert '+s.stats[i]);render()}
 return gain;
}
const KW_TRAIN_AMOUNTS=[1,5,10,100,Infinity];
const kwTrainModes=Array(5).fill(0);
function kwTrainQuote(i,n,state=s){
 if(!Number.isInteger(i)||i<0||i>=5||!(n===Infinity||Number.isSafeInteger(n)&&n>0)||!Number.isFinite(state.gold))return {count:0,cost:0,affordable:false};
 const shadow={...state,trainingPurchases:Array.from({length:5},(_,j)=>kwTrainingPurchases(j,state))};
 let count=0,cost=0,remaining=state.gold;
 while(count<n){
  const next=trainCost(i,shadow);
  if(!Number.isFinite(next)||next<1||n===Infinity&&(next>remaining||remaining-next===remaining))break;
  cost+=next;remaining-=next;shadow.trainingPurchases[i]++;count++;
 }
 return {count,cost,affordable:count>0&&(n===Infinity||count===n&&remaining>=0)};
}
function kwTrainButton(i,a){
 const n=KW_TRAIN_AMOUNTS[kwTrainModes[i]],q=kwTrainQuote(i,n),label=n===Infinity?'+Max':'+'+n,price='$'+fmt(q.cost);
 const hint=hubLabel('Nach links: mehr · nach rechts: weniger · halten: wiederholen','Swipe left: more · right: less · hold: repeat','Влево: больше · вправо: меньше · удерживать: повтор');
 return '<button type="button" class="statUpgrade" aria-label="'+a+' · '+label+' · '+price+'" title="'+hint+'" aria-disabled="'+(!q.affordable)+'" onpointerdown="kwTrainPointerDown(event,'+i+')" onclick="if(event.detail===0)kwTrainSelected('+i+')" onkeydown="kwTrainKey(event,'+i+')" oncontextmenu="event.preventDefault()"><span>'+label+'</span><small>'+price+'</small></button>';
}
function kwTrainSelected(i){return upgrade(i,KW_TRAIN_AMOUNTS[kwTrainModes[i]])}
function kwTrainShift(i,dir){kwTrainModes[i]=Math.max(0,Math.min(KW_TRAIN_AMOUNTS.length-1,kwTrainModes[i]+dir));render()}
function kwTrainKey(e,i){if(e.key==='ArrowLeft'||e.key==='ArrowRight'){e.preventDefault();kwTrainShift(i,e.key==='ArrowLeft'?1:-1);$('screen').querySelectorAll('.statUpgrade')[i]?.focus()}}
let kwTrainGesture=null;
function kwTrainPointerDown(e,i){
 if(e.button!==0||e.isPrimary===false||kwTrainGesture||page!=='Held'||battle?.running||!$('modal').hidden)return;
 const target=$('screen'),id=e.pointerId,state=s,g={x:e.clientX,y:e.clientY,start:Date.now(),timer:null,held:false,swipe:0,cancelled:false};
 kwTrainGesture=g;
 const valid=()=>kwTrainGesture===g&&s===state&&page==='Held'&&!battle?.running&&$('modal').hidden&&!document.hidden;
 const clear=()=>{clearTimeout(g.timer);target.removeEventListener('pointermove',move);target.removeEventListener('pointerup',up);target.removeEventListener('pointercancel',cancel);target.removeEventListener('lostpointercapture',cancel);window.removeEventListener('blur',abort);if(kwTrainGesture===g)kwTrainGesture=null;if(target.hasPointerCapture(id))target.releasePointerCapture(id)};
 const abort=()=>clear();
 const cancel=ev=>{if(ev.pointerId===id)clear()};
 const move=ev=>{
  if(ev.pointerId!==id)return;
  const dx=ev.clientX-g.x,dy=ev.clientY-g.y;
  if(g.held){if(Math.abs(dx)>24||Math.abs(dy)>24){g.cancelled=true;clearTimeout(g.timer)}return}
  if(Math.abs(dy)>18&&Math.abs(dy)>Math.abs(dx)){g.cancelled=true;clearTimeout(g.timer);return}
  if(!g.cancelled&&Math.abs(dx)>=24&&Math.abs(dx)>Math.abs(dy)){g.swipe=dx<0?1:-1;clearTimeout(g.timer)}
 };
 const up=ev=>{
  if(ev.pointerId!==id)return;
  move(ev);const allowed=valid(),dir=g.swipe,held=g.held,cancelled=g.cancelled;clear();
  if(!allowed||cancelled||held)return;
  if(dir)kwTrainShift(i,dir);else kwTrainSelected(i);
 };
 const repeat=()=>{
  if(!valid()||g.cancelled||g.swipe){clear();return}
  g.held=true;
  const n=KW_TRAIN_AMOUNTS[kwTrainModes[i]];
  if(!kwTrainSelected(i)||n===Infinity)return;
  const elapsed=Date.now()-g.start;
  g.timer=setTimeout(repeat,elapsed<1200?240:elapsed<2500?140:elapsed<4000?85:60);
 };
 target.addEventListener('pointermove',move);target.addEventListener('pointerup',up);target.addEventListener('pointercancel',cancel);target.addEventListener('lostpointercapture',cancel);window.addEventListener('blur',abort);
 try{target.setPointerCapture(id)}catch{clear();return}
 g.timer=setTimeout(repeat,400);
}

