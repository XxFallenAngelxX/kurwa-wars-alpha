// Stable daily selection: one task per eligible activity, no reroll on reload.
const KW_BOARD_POOL=[
 {
  "id": "wins_3",
  "counter": "wins",
  "min": 5,
  "target": 3,
  "name": [
   "3 Kämpfe gewinnen (außer Arena/Expedition)",
   "3 fights won (not arena/expedition)",
   "3 побед вне арены и экспедиции"
  ]
 },
 {
  "id": "wins",
  "counter": "wins",
  "min": 5,
  "target": 5,
  "name": [
   "5 Kämpfe gewinnen (außer Arena/Expedition)",
   "5 fights won (not arena/expedition)",
   "5 побед вне арены и экспедиции"
  ]
 },
 {
  "id": "wins_8",
  "counter": "wins",
  "min": 5,
  "target": 8,
  "name": [
   "8 Kämpfe gewinnen (außer Arena/Expedition)",
   "8 fights won (not arena/expedition)",
   "8 побед вне арены и экспедиции"
  ]
 },
 {
  "id": "wins_more",
  "counter": "wins",
  "min": 5,
  "target": 10,
  "name": [
   "10 Kämpfe gewinnen (außer Arena/Expedition)",
   "10 fights won (not arena/expedition)",
   "10 побед вне арены и экспедиции"
  ]
 },
 {
  "id": "missions_1",
  "counter": "missions",
  "min": 5,
  "target": 1,
  "name": [
   "1 Abenteuer gewinnen",
   "1 adventure won",
   "1 победа в приключении"
  ]
 },
 {
  "id": "missions_2",
  "counter": "missions",
  "min": 5,
  "target": 2,
  "name": [
   "2 Abenteuer gewinnen",
   "2 adventures won",
   "2 побед в приключениях"
  ]
 },
 {
  "id": "missions",
  "counter": "missions",
  "min": 5,
  "target": 3,
  "name": [
   "3 Abenteuer gewinnen",
   "3 adventures won",
   "3 побед в приключениях"
  ]
 },
 {
  "id": "missions_5",
  "counter": "missions",
  "min": 5,
  "target": 5,
  "name": [
   "5 Abenteuer gewinnen",
   "5 adventures won",
   "5 побед в приключениях"
  ]
 },
 {
  "id": "arena_1",
  "counter": "arena",
  "min": 5,
  "target": 1,
  "name": [
   "1 Arena-Sieg",
   "1 arena win",
   "1 победа на арене"
  ]
 },
 {
  "id": "arena",
  "counter": "arena",
  "min": 5,
  "target": 2,
  "name": [
   "2 Arena-Siege",
   "2 arena wins",
   "2 побед на арене"
  ]
 },
 {
  "id": "arena_3",
  "counter": "arena",
  "min": 5,
  "target": 3,
  "name": [
   "3 Arena-Siege",
   "3 arena wins",
   "3 побед на арене"
  ]
 },
 {
  "id": "arena_more",
  "counter": "arena",
  "min": 5,
  "target": 4,
  "name": [
   "4 Arena-Siege",
   "4 arena wins",
   "4 побед на арене"
  ]
 },
 {
  "id": "training_1",
  "counter": "training",
  "min": 5,
  "target": 1,
  "name": [
   "1 Attributpunkt trainieren",
   "1 attribute point trained",
   "1 повышение характеристики"
  ]
 },
 {
  "id": "training_2",
  "counter": "training",
  "min": 5,
  "target": 2,
  "name": [
   "2 Attributpunkte trainieren",
   "2 attribute points trained",
   "2 повышений характеристик"
  ]
 },
 {
  "id": "training",
  "counter": "training",
  "min": 5,
  "target": 3,
  "name": [
   "3 Attributpunkte trainieren",
   "3 attribute points trained",
   "3 повышений характеристик"
  ]
 },
 {
  "id": "training_5",
  "counter": "training",
  "min": 5,
  "target": 5,
  "name": [
   "5 Attributpunkte trainieren",
   "5 attribute points trained",
   "5 повышений характеристик"
  ]
 },
 {
  "id": "shifts",
  "counter": "shifts",
  "min": 5,
  "target": 1,
  "name": [
   "1 Nachtdienst abschließen",
   "1 night shift completed",
   "1 завершённая ночная смена"
  ]
 },
 {
  "id": "shifts_2",
  "counter": "shifts",
  "min": 5,
  "target": 2,
  "name": [
   "2 Nachtdienste abschließen",
   "2 night shifts completed",
   "2 завершённых ночных смен"
  ]
 },
 {
  "id": "shifts_3",
  "counter": "shifts",
  "min": 5,
  "target": 3,
  "name": [
   "3 Nachtdienste abschließen",
   "3 night shifts completed",
   "3 завершённых ночных смен"
  ]
 },
 {
  "id": "memory",
  "counter": "memory",
  "min": 5,
  "target": 1,
  "name": [
   "1 Pfandspiel gewinnen",
   "1 memory game won",
   "1 победа в игре на память"
  ]
 },
 {
  "id": "memory_2",
  "counter": "memory",
  "min": 5,
  "target": 2,
  "name": [
   "2 Pfandspiele gewinnen",
   "2 memory games won",
   "2 побед в игре на память"
  ]
 },
 {
  "id": "memory_3",
  "counter": "memory",
  "min": 5,
  "target": 3,
  "name": [
   "3 Pfandspiele gewinnen",
   "3 memory games won",
   "3 побед в игре на память"
  ]
 },
 {
  "id": "rooms",
  "counter": "rooms",
  "min": 5,
  "target": 1,
  "name": [
   "1 Garagenausbau abschließen",
   "1 garage upgrade completed",
   "1 завершённое улучшение гаража"
  ]
 },
 {
  "id": "rooms_2",
  "counter": "rooms",
  "min": 5,
  "target": 2,
  "name": [
   "2 Garagenausbauten abschließen",
   "2 garage upgrades completed",
   "2 завершённых улучшений гаража"
  ]
 },
 {
  "id": "rooms_3",
  "counter": "rooms",
  "min": 5,
  "target": 3,
  "name": [
   "3 Garagenausbauten abschließen",
   "3 garage upgrades completed",
   "3 завершённых улучшений гаража"
  ]
 },
 {
  "id": "purchases",
  "counter": "purchases",
  "min": 5,
  "target": 1,
  "name": [
   "1 Gegenstand beim Händler kaufen",
   "1 shop item bought",
   "1 покупка у торговца"
  ]
 },
 {
  "id": "purchases_2",
  "counter": "purchases",
  "min": 5,
  "target": 2,
  "name": [
   "2 Gegenstände beim Händler kaufen",
   "2 shop items bought",
   "2 покупок у торговца"
  ]
 },
 {
  "id": "purchases_3",
  "counter": "purchases",
  "min": 5,
  "target": 3,
  "name": [
   "3 Gegenstände beim Händler kaufen",
   "3 shop items bought",
   "3 покупок у торговца"
  ]
 },
 {
  "id": "purchases_4",
  "counter": "purchases",
  "min": 5,
  "target": 4,
  "name": [
   "4 Gegenstände beim Händler kaufen",
   "4 shop items bought",
   "4 покупок у торговца"
  ]
 },
 {
  "id": "energy_20",
  "counter": "energySpent",
  "min": 5,
  "target": 20,
  "name": [
   "20 Ausdauer verbrauchen",
   "20 energy spent",
   "20 единиц потраченной энергии"
  ]
 },
 {
  "id": "energy_40",
  "counter": "energySpent",
  "min": 5,
  "target": 40,
  "name": [
   "40 Ausdauer verbrauchen",
   "40 energy spent",
   "40 единиц потраченной энергии"
  ]
 },
 {
  "id": "energy_60",
  "counter": "energySpent",
  "min": 5,
  "target": 60,
  "name": [
   "60 Ausdauer verbrauchen",
   "60 energy spent",
   "60 единиц потраченной энергии"
  ]
 },
 {
  "id": "energy_100",
  "counter": "energySpent",
  "min": 5,
  "target": 100,
  "name": [
   "100 Ausdauer verbrauchen",
   "100 energy spent",
   "100 единиц потраченной энергии"
  ]
 },
 {
  "id": "arena_played_2",
  "counter": "arenaPlayed",
  "min": 5,
  "target": 2,
  "name": [
   "2 Arenakämpfe beenden",
   "2 arena fights completed",
   "2 завершённых боёв на арене"
  ]
 },
 {
  "id": "arena_played_4",
  "counter": "arenaPlayed",
  "min": 5,
  "target": 4,
  "name": [
   "4 Arenakämpfe beenden",
   "4 arena fights completed",
   "4 завершённых боёв на арене"
  ]
 },
 {
  "id": "arena_played_6",
  "counter": "arenaPlayed",
  "min": 5,
  "target": 6,
  "name": [
   "6 Arenakämpfe beenden",
   "6 arena fights completed",
   "6 завершённых боёв на арене"
  ]
 },
 {
  "id": "searches_1",
  "counter": "searches",
  "min": 7,
  "target": 1,
  "name": [
   "1 Schrottsuche durchführen",
   "1 scrap search",
   "1 поиск лома"
  ]
 },
 {
  "id": "searches_2",
  "counter": "searches",
  "min": 7,
  "target": 2,
  "name": [
   "2 Schrottsuchen durchführen",
   "2 scrap searches",
   "2 поисков лома"
  ]
 },
 {
  "id": "searches",
  "counter": "searches",
  "min": 7,
  "target": 4,
  "name": [
   "4 Schrottsuchen durchführen",
   "4 scrap searches",
   "4 поисков лома"
  ]
 },
 {
  "id": "searches_6",
  "counter": "searches",
  "min": 7,
  "target": 6,
  "name": [
   "6 Schrottsuchen durchführen",
   "6 scrap searches",
   "6 поисков лома"
  ]
 },
 {
  "id": "sacrifices",
  "counter": "sacrifices",
  "min": 10,
  "target": 1,
  "name": [
   "1 Item in die Toilette werfen",
   "1 item thrown into the toilet",
   "1 предмет, брошенный в унитаз"
  ]
 },
 {
  "id": "sacrifices_2",
  "counter": "sacrifices",
  "min": 10,
  "target": 2,
  "name": [
   "2 Items in die Toilette werfen",
   "2 items thrown into the toilet",
   "2 предметов, брошенных в унитаз"
  ]
 },
 {
  "id": "sacrifices_3",
  "counter": "sacrifices",
  "min": 10,
  "target": 3,
  "name": [
   "3 Items in die Toilette werfen",
   "3 items thrown into the toilet",
   "3 предметов, брошенных в унитаз"
  ]
 },
 {
  "id": "expeditions_1",
  "counter": "expeditions",
  "min": 15,
  "target": 1,
  "name": [
   "1 Expedition abschließen",
   "1 expedition completed",
   "1 завершённая экспедиция"
  ]
 },
 {
  "id": "expeditions_2",
  "counter": "expeditions",
  "min": 15,
  "target": 2,
  "name": [
   "2 Expeditionen abschließen",
   "2 expeditions completed",
   "2 завершённых экспедиций"
  ]
 },
 {
  "id": "tower_2",
  "counter": "tower",
  "min": 25,
  "target": 2,
  "name": [
   "2 Turmetagen abschließen",
   "2 tower floors cleared",
   "2 пройденных этажей башни"
  ]
 },
 {
  "id": "tower_5",
  "counter": "tower",
  "min": 25,
  "target": 5,
  "name": [
   "5 Turmetagen abschließen",
   "5 tower floors cleared",
   "5 пройденных этажей башни"
  ]
 },
 {
  "id": "excavations_1",
  "counter": "excavations",
  "min": 30,
  "target": 1,
  "name": [
   "1 Abbauversuch in der Kristallmine",
   "1 crystal mining attempt",
   "1 попытка добычи в шахте"
  ]
 },
 {
  "id": "excavations",
  "counter": "excavations",
  "min": 30,
  "target": 3,
  "name": [
   "3 Abbauversuche in der Kristallmine",
   "3 crystal mining attempts",
   "3 попыток добычи в шахте"
  ]
 },
 {
  "id": "excavations_5",
  "counter": "excavations",
  "min": 30,
  "target": 5,
  "name": [
   "5 Abbauversuche in der Kristallmine",
   "5 crystal mining attempts",
   "5 попыток добычи в шахте"
  ]
 }
];
function kwBoardSelect(day,level){let groups=[...new Set(KW_BOARD_POOL.filter(t=>level>=t.min).map(t=>t.counter))];if(groups.length<10)return [];return Array.from({length:10},(_,i)=>{let k=((day+i)%groups.length+groups.length)%groups.length,variants=KW_BOARD_POOL.filter(t=>t.counter===groups[k]&&level>=t.min);return variants[((day+k+Math.floor(day/groups.length))%variants.length+variants.length)%variants.length]})}
function kwBoardLegacyTasks(level){return ['wins','arena','training','shifts','memory','rooms','purchases','missions',level>=7?'searches':'wins_more',level>=30?'excavations':level>=10?'sacrifices':'arena_more'].map(id=>KW_BOARD_POOL.find(t=>t.id===id))}
function kwBoardTasks(){let b=kwActivityState().board;return (b.taskIds||kwBoardLegacyTasks(b.level).map(t=>t.id)).map(id=>KW_BOARD_POOL.find(t=>t.id===id)).filter(Boolean)}
function kwBoardProgress(t){let b=kwActivityState().board,id=t.counter||t.id;return Math.max(0,Math.min(t.target,(kwActivityCounters()[id]||0)-(b.base[id]||0)))}
function kwBoardDisplayTasks(){
 const board=kwActivityState().board,tasks=kwBoardTasks();
 const ready=t=>!board.claimed[t.id]&&kwBoardProgress(t)>=t.target;
 return [...tasks.filter(ready),...tasks.filter(t=>!ready(t))];
}
function kwBoardReward(b){return {gold:Math.round(40+12*b.level),xp:Math.round(15+4*b.level)}}
function kwBoardClaim(id){if(!kwActivityAccess('SchwarzesBrett'))return false;kwActivityTick();let b=kwActivityState().board,t=kwBoardTasks().find(x=>x.id===id);if(!t||b.claimed[id]||kwBoardProgress(t)<t.target)return false;b.claimed[id]=true;let r=kwBoardReward(b);reward(r.gold,r.xp);kwActivityFinish(hubLabel('Auftrag abgeschlossen.','Task completed.','Задание выполнено.'));return true}

/* Additional objectives reuse the existing counters, period snapshots and reward path. */
const KW_DAILY_COMBOS=[
 {id:'combat',min:5,name:['Straßenroutine','Street routine','Уличная рутина'],goals:{missions:2,arenaPlayed:2,energySpent:30}},
 {id:'training',min:5,name:['Disziplin','Discipline','Дисциплина'],goals:{training:3,shifts:1}},
 {id:'trade',min:5,name:['Geschäftiger Tag','Busy day','Деловой день'],goals:{purchases:2,memory:1}}
];
const KW_WEEKLY_COMBOS=[
 {id:'combat',min:5,name:['Straßenlegende','Street legend','Легенда улиц'],goals:{wins:35,missions:15,energySpent:300}},
 {id:'arena',min:5,name:['Arena-Marathon','Arena marathon','Марафон арены'],goals:{arenaPlayed:15,arena:5}},
 {id:'training',min:5,name:['Trainingslager','Training camp','Тренировочный лагерь'],goals:{training:20,energySpent:200}},
 {id:'shift',min:5,name:['Nachtschicht-Profi','Night shift veteran','Ветеран ночных смен'],goals:{shifts:5,wins:10}},
 {id:'trade',min:5,name:['Geschäftswoche','Business week','Деловая неделя'],goals:{purchases:10,memory:3}},
 {id:'memory',min:5,name:['Gedächtniskünstler','Memory master','Мастер памяти'],goals:{memory:5,arenaPlayed:5}},
 {id:'mission',min:5,name:['Auftragsserie','Contract streak','Серия заданий'],goals:{missions:20,training:10}},
 {id:'endurance',min:5,name:['Ausdauerprobe','Endurance trial','Испытание выносливости'],goals:{energySpent:500,wins:25}},
 {id:'scrap',min:7,name:['Schrottsammler','Scrap collector','Сборщик лома'],goals:{searches:12,purchases:4}},
 {id:'recycle',min:10,name:['Kreislaufwirtschaft','Recycling expert','Мастер переработки'],goals:{sacrifices:8,searches:8}},
 {id:'expedition',min:15,name:['Fernreisender','Long-range traveller','Дальний путешественник'],goals:{expeditions:3,missions:10}},
 {id:'tower',min:25,name:['Aufstieg','Ascension','Восхождение'],goals:{tower:10,wins:20}},
 {id:'mine',min:30,name:['Tiefenforscher','Deep explorer','Исследователь глубин'],goals:{excavations:12,energySpent:300}}
];
const KW_OBJECTIVE_LABELS={
 wins:['Kampfsiege','Fight wins','Победы в боях'],missions:['Abenteuer','Adventures','Приключения'],arena:['Arena-Siege','Arena wins','Победы на арене'],arenaPlayed:['Arenakämpfe','Arena fights','Бои на арене'],energySpent:['Ausdauer verbraucht','Energy spent','Потрачено энергии'],training:['Attributpunkte','Attribute points','Очки характеристик'],shifts:['Nachtdienste','Night shifts','Ночные смены'],purchases:['Händlerkäufe','Shop purchases','Покупки'],memory:['Pfandspiel-Siege','Memory wins','Победы в игре на память'],searches:['Schrottsuchen','Scrap searches','Поиски лома'],sacrifices:['Verwertungen','Sacrifices','Предметы на переработку'],expeditions:['Expeditionen','Expeditions','Экспедиции'],tower:['Turmetagen','Tower floors','Этажи башни'],excavations:['Abbauversuche','Mining attempts','Попытки добычи']
};
function kwObjectiveWeek(day=kwActivityDay()){return Math.floor((day+3)/7)}
function kwObjectiveTick(a,day){
 const week=kwObjectiveWeek(day);
 if(!a.weekly||week>a.weekly.week)a.weekly={week,level:s.level,base:kwActivityCounters(),claimed:{}};
 else {a.weekly.base??={};a.weekly.claimed??={};for(const [id,n] of Object.entries(kwActivityCounters()))if(a.weekly.base[id]===undefined)a.weekly.base[id]=n;}
}
function kwObjectivePeriod(mode){const a=kwActivityState();return mode==='weekly'?a.weekly:a.board}
function kwObjectiveTasks(mode){const p=kwObjectivePeriod(mode);return p?(mode==='weekly'?KW_WEEKLY_COMBOS:KW_DAILY_COMBOS).filter(t=>t.min<=p.level):[]}
function kwObjectiveRows(t,p){const counters=kwActivityCounters();return Object.entries(t.goals).map(([id,target])=>({id,target,n:Math.max(0,Math.min(target,(counters[id]||0)-(p.base[id]||0)))}))}
function kwObjectiveReady(t,p){return kwObjectiveRows(t,p).every(x=>x.n>=x.target)}
function kwObjectiveReward(p,mode){const r=kwBoardReward(p),m=mode==='weekly'?4:1;return {gold:r.gold*m,xp:r.xp*m}}
function kwObjectiveClaim(mode,id){
 if(!['daily','weekly'].includes(mode)||!kwActivityAccess('SchwarzesBrett'))return false;
 kwActivityTick();const p=kwObjectivePeriod(mode),t=kwObjectiveTasks(mode).find(x=>x.id===id),key='combo:'+id;
 if(!p||!t||p.claimed[key]||!kwObjectiveReady(t,p))return false;
 p.claimed[key]=true;const r=kwObjectiveReward(p,mode);reward(r.gold,r.xp);kwActivityFinish(hubLabel('Auftrag abgeschlossen.','Task completed.','Задание выполнено.'));return true;
}
/* Reputation is profile-local, manually claimed, never converted into cash/XP/crystals. */
const KW_REPUTATION_DAILY=5;
const KW_REPUTATION_RANKS=[0,7,30,90,180,365];
function kwReputationState(){return s.reputation||{coins:0,total:0,lastDay:null}}
function kwReputationValid(r){return Number.isSafeInteger(r.coins)&&Number.isSafeInteger(r.total)&&r.coins>=0&&r.total>=r.coins&&(r.lastDay===null||Number.isSafeInteger(r.lastDay))}
function kwReputationReady(day=kwActivityDay()){
 const r=kwReputationState();return !onboard52&&!battle?.running&&kwReputationValid(r)&&r.total<=Number.MAX_SAFE_INTEGER-KW_REPUTATION_DAILY&&(r.lastDay===null||day>r.lastDay);
}
function kwReputationClaim(){
 const day=kwActivityDay();if(!kwReputationReady(day))return false;
 const old=s.reputation,r=kwReputationState();s.reputation={coins:r.coins+KW_REPUTATION_DAILY,total:r.total+KW_REPUTATION_DAILY,lastDay:day};
 if(!save()){if(old===undefined)delete s.reputation;else s.reputation=old;return false;}
 if(page==='SchwarzesBrett')render();else{render();kwReputationOpen()}return true;
}
function kwReputationRank(r=kwReputationState()){return KW_REPUTATION_RANKS.filter(n=>r.total>=n).length||1}
function kwReputationCoin(){return '<svg class="kwRCCoin" aria-hidden="true" viewBox="0 0 64 64"><circle cx="32" cy="32" r="30" fill="#503014" stroke="#f8c56b" stroke-width="2"/><circle cx="32" cy="32" r="25" fill="#b77b2d" stroke="#ffde88" stroke-width="2"/><circle cx="32" cy="32" r="21" fill="#342522" stroke="#805022"/><path d="M21 19l4-7 7 6 7-6 4 7-2 5H23z" fill="#ffd47a" stroke="#996024"/><path d="M15 31q-4 14 12 20M49 31q4 14-12 20" fill="none" stroke="#e6b45e" stroke-width="3"/><path d="M17 35l-5-3m7 10-5-1m9 6-4 1m28-13 5-3m-7 10 5-1m-9 6 4 1" stroke="#ffe0a2" stroke-width="2.5"/><text x="32" y="41" text-anchor="middle" fill="#ffda86" font-family="serif" font-size="17" font-weight="bold">RC</text></svg>'}
function kwReputationProgress(r=kwReputationState()){const rank=kwReputationRank(r),base=KW_REPUTATION_RANKS[rank-1],next=KW_REPUTATION_RANKS[rank];return {rank,next,pct:next?Math.max(0,Math.min(100,100*(r.total-base)/(next-base))):100}}
function kwReputationMarkup(){
 const L=hubLabel,r=kwReputationState(),{rank,next,pct}=kwReputationProgress(r),ready=kwReputationReady(),cycle=Math.floor(r.total/KW_REPUTATION_DAILY)%7||(r.total>=7*KW_REPUTATION_DAILY?7:0);
 return '<div class="panel stack kwRepPanel"><div class="kwRepHero">'+kwReputationCoin()+'<div><b>'+L('Reputation','Reputation','Репутация')+' · '+L('Rang','Rank','Ранг')+' '+rank+'</b><strong class="gold">'+fmt(r.coins)+' RC</strong><small>'+L('Gesamt gesammelt','Lifetime earned','Всего получено')+': '+fmt(r.total)+(next?' / '+next:'')+'</small><div class="bar"><i style="width:'+pct+'%"></i></div></div></div><b>'+L('RC-Sammelfortschritt','RC collection progress','Прогресс накопления RC')+'</b><div class="kwRepDays">'+Array.from({length:7},(_,i)=>'<div class="'+(i<cycle?'isDone':'')+'"><small>'+((i+1)*KW_REPUTATION_DAILY)+' RC'+'</small>'+kwReputationCoin()+'<b>'+(i<cycle?'✓':'+'+KW_REPUTATION_DAILY)+'</b></div>').join('')+'</div><button class="primary" onclick="kwReputationClaim()" '+(ready?'':'disabled')+'>'+(ready?L('Login-Bonus abholen','Claim login bonus','Забрать бонус входа')+' · +'+KW_REPUTATION_DAILY+' RC':L('Heute abgeholt / nicht verfügbar','Claimed today / unavailable','Сегодня получено / недоступно'))+'</button><small>'+KW_REPUTATION_DAILY+' '+L('RC pro UTC-Tag. Verpasste Tage reduzieren deinen Rang nicht.','RC per UTC day. Missed days do not reduce your rank.','RC в сутки UTC. Пропуски не снижают ранг.')+'</small><small>'+L('RC können am Schwarzmarkt eingesetzt werden.','RC can be spent on the black market.','RC можно тратить на чёрном рынке.')+'</small></div>';
}
function kwReputationOpen(){if(onboard52||battle?.running)return false;const L=hubLabel;$('modal').hidden=false;$('modal').innerHTML='<div class="sheet"><div class="row"><b>'+L('Täglicher Login','Daily login','Ежедневный вход')+'</b><button onclick="closeItem()">×</button></div>'+kwReputationMarkup()+'</div>';return true}
function kwReputationBadge(){const r=kwReputationState(),{rank,pct,next}=kwReputationProgress(r),L=hubLabel;return '<button class="kwRepBadge'+(kwReputationReady()?' isReady':'')+'" onclick="kwReputationOpen()" aria-label="'+L('Reputation und Login-Bonus','Reputation and login bonus','Репутация и бонус входа')+'">'+kwReputationCoin()+'<span class="kwRepPortraitBody"><span class="kwRepPortraitLine"><b>'+fmt(r.coins)+' RC</b><small>'+L('Rang','Rank','Ранг')+' '+rank+'</small></span><span class="kwRepMiniBar"><i style="width:'+pct+'%"></i></span><small class="kwRepPortraitTotal">'+fmt(r.total)+(next?' / '+fmt(next):'')+' RC</small></span><span class="kwRepLoginMark" aria-hidden="true">▣</span></button>'}
let kwBoardTab='daily';
function kwBoardSetTab(mode){if(!['daily','weekly','login'].includes(mode)||!kwActivityAccess('SchwarzesBrett'))return false;kwBoardTab=mode;render();return true}
function kwBoardRow(t,p,mode,combo=false){
 const L=hubLabel,key=combo?'combo:'+t.id:t.id,claimed=!!p.claimed[key],rows=combo?kwObjectiveRows(t,p):[{id:null,target:t.target,n:kwBoardProgress(t)}],ready=rows.every(x=>x.n>=x.target),r=combo?kwObjectiveReward(p,mode):kwBoardReward(p),action=combo?"kwObjectiveClaim('"+mode+"','"+t.id+"')":"kwBoardClaim('"+t.id+"')";
 const icons={wins:'⚔',missions:'⚑',arena:'⚔',arenaPlayed:'⚔',energySpent:'ϟ',training:'✦',shifts:'☾',purchases:'$',memory:'▦',searches:'⚙',sacrifices:'♻',expeditions:'✧',tower:'♜',excavations:'⛏',rooms:'⌂'},counter=combo?Object.keys(t.goals)[0]:t.counter,glyph=icons[counter]||'★',art={expeditions:'expedition',searches:'scrapyard',excavations:'pickaxe',purchases:'container'}[counter],icon=art?'<img src="'+kwActivityArt(art)+'" alt="">':glyph;
 return '<div class="panel stack kwTaskCard '+(claimed?'isClaimed':ready?'isReady':'')+'" style="flex-shrink:0"><div class="kwTaskIcon" aria-hidden="true">'+icon+'</div><div class="kwTaskBody"><b>'+L(...t.name)+'</b>'+rows.map(x=>'<div class="kwTaskProgress '+(x.n>=x.target?'isDone':'')+'"><small><span class="kwTaskCheck">'+(x.n>=x.target?'✓':'○')+'</span> '+(x.id?L(...KW_OBJECTIVE_LABELS[x.id])+' · ':'')+x.n+'/'+x.target+'</small><div class="bar"><i style="width:'+100*x.n/x.target+'%"></i></div></div>').join('')+'<div class="row kwTaskReward"><small><span class="kwPriceCash">$'+fmt(r.gold)+'</span> · <span class="gold">'+fmt(r.xp)+' XP</span></small><button onclick="'+action+'" '+(claimed||!ready?'disabled':'')+'>'+(claimed?L('Abgeholt','Claimed','Получено'):L('Abholen','Claim','Забрать'))+'</button></div></div></div>';
}
function kwBoardView(){
 const L=hubLabel,mode=kwBoardTab,tabs=[['daily',L('Täglich','Daily','Ежедневно')],['weekly',L('Wöchentlich','Weekly','Еженедельно')],['login',L('Login','Login','Вход')]];
 let out='<div class="kwTaskTabs">'+tabs.map(([k,label])=>'<button class="'+(k===mode?'active':'')+'" onclick="kwBoardSetTab(\''+k+'\')">'+label+'</button>').join('')+'</div>';
 if(mode==='login')return out+kwReputationMarkup();
 const p=kwObjectivePeriod(mode),tasks=mode==='daily'?kwBoardDisplayTasks():[],combos=kwObjectiveTasks(mode),n=tasks.filter(t=>p.claimed[t.id]).length+combos.filter(t=>p.claimed['combo:'+t.id]).length,total=tasks.length+combos.length;
 out+='<div class="panel kwTaskSummary"><div class="row"><b>'+L(mode==='daily'?'Tagesaufträge':'Wochenaufträge',mode==='daily'?'Daily tasks':'Weekly tasks',mode==='daily'?'Ежедневные задания':'Еженедельные задания')+'</b><b>'+n+'/'+total+'</b></div><div class="bar"><i style="width:'+(total?100*n/total:0)+'%"></i></div><small>'+ (mode==='daily'?L('Reset 00:00 UTC','Reset 00:00 UTC','Сброс 00:00 UTC'):L('Reset Montag 00:00 UTC','Reset Monday 00:00 UTC','Сброс в понедельник 00:00 UTC'))+'</small></div><div class="grow stack kwTaskList" style="overflow-y:auto;overflow-x:hidden;overscroll-behavior:contain;touch-action:pan-y">';
 const entries=[...tasks.map(t=>({t,combo:false})),...combos.map(t=>({t,combo:true}))];
 const order=x=>p.claimed[(x.combo?'combo:':'')+x.t.id]?2:(x.combo?kwObjectiveReady(x.t,p):kwBoardProgress(x.t)>=x.t.target)?0:1;
 return out+entries.sort((a,b)=>order(a)-order(b)).map(x=>kwBoardRow(x.t,p,mode,x.combo)).join('')+'</div>';
}
