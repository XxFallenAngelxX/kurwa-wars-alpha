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
,
 {"id":"wins_12","counter":"wins","min":5,"target":12,"name":["12 Kämpfe gewinnen (außer Arena/Expedition)","12 fights won (not arena/expedition)","12 побед вне арены и экспедиции"]},
 {"id":"missions_4","counter":"missions","min":5,"target":4,"name":["4 Abenteuer gewinnen","4 adventures won","4 победы в приключениях"]},
 {"id":"arena_5","counter":"arena","min":5,"target":5,"name":["5 Arena-Siege","5 arena wins","5 побед на арене"]},
 {"id":"training_4","counter":"training","min":5,"target":4,"name":["4 Attributpunkte trainieren","4 attribute points trained","4 повышения характеристик"]},
 {"id":"energy_15","counter":"energySpent","min":5,"target":15,"name":["15 Ausdauer verbrauchen","15 energy spent","15 единиц потраченной энергии"]},
 {"id":"energy_80","counter":"energySpent","min":5,"target":80,"name":["80 Ausdauer verbrauchen","80 energy spent","80 единиц потраченной энергии"]},
 {"id":"arena_played_3","counter":"arenaPlayed","min":5,"target":3,"name":["3 Arenakämpfe beenden","3 arena fights completed","3 завершённых боя на арене"]},
 {"id":"arena_played_5","counter":"arenaPlayed","min":5,"target":5,"name":["5 Arenakämpfe beenden","5 arena fights completed","5 завершённых боёв на арене"]},
 {"id":"purchases_5","counter":"purchases","min":5,"target":5,"name":["5 Gegenstände beim Händler kaufen","5 shop items bought","5 покупок у торговца"]},
 {"id":"searches_3","counter":"searches","min":7,"target":3,"name":["3 Schrottsuchen durchführen","3 scrap searches","3 поиска лома"]},
 {"id":"searches_5","counter":"searches","min":7,"target":5,"name":["5 Schrottsuchen durchführen","5 scrap searches","5 поисков лома"]},
 {"id":"sacrifices_4","counter":"sacrifices","min":10,"target":4,"name":["4 Items in die Toilette werfen","4 items thrown into the toilet","4 предмета, брошенных в унитаз"]},
 {"id":"expeditions_3","counter":"expeditions","min":15,"target":3,"name":["3 Expeditionen abschließen","3 expeditions completed","3 завершённые экспедиции"]},
 {"id":"tower_1","counter":"tower","min":25,"target":1,"name":["1 Turmetage abschließen","1 tower floor cleared","1 пройденный этаж башни"]},
 {"id":"tower_3","counter":"tower","min":25,"target":3,"name":["3 Turmetagen abschließen","3 tower floors cleared","3 пройденных этажа башни"]},
 {"id":"excavations_2","counter":"excavations","min":30,"target":2,"name":["2 Abbauversuche in der Kristallmine","2 crystal mining attempts","2 попытки добычи в шахте"]},
 {"id":"excavations_4","counter":"excavations","min":30,"target":4,"name":["4 Abbauversuche in der Kristallmine","4 crystal mining attempts","4 попытки добычи в шахте"]}
];
function kwBoardSelect(day,level){let groups=[...new Set(KW_BOARD_POOL.filter(t=>level>=t.min).map(t=>t.counter))];if(groups.length<10)return [];return Array.from({length:Math.min(15,groups.length)},(_,i)=>{let k=((day+i)%groups.length+groups.length)%groups.length,variants=KW_BOARD_POOL.filter(t=>t.counter===groups[k]&&level>=t.min);return variants[((day+k+Math.floor(day/groups.length))%variants.length+variants.length)%variants.length]})}
function kwBoardLegacyTasks(level){return ['wins','arena','training','shifts','memory','rooms','purchases','missions',level>=7?'searches':'wins_more',level>=30?'excavations':level>=10?'sacrifices':'arena_more'].map(id=>KW_BOARD_POOL.find(t=>t.id===id))}
function kwTaskTemplateId(id){return String(id).replace(/^r\d+__/,'')}
function kwTaskInstanceId(p,id){p.repeatSeq=(p.repeatSeq||0)+1;return 'r'+p.repeatSeq+'__'+id}
function kwTaskNextId(p,mode){
 const pool=mode==='board'?KW_BOARD_POOL:kwObjectivePool(mode),ids=mode==='board'?p.taskIds:p.comboIds||[],group=t=>mode==='board'?(t.counter||t.id):(t.group||t.id),active=new Set(ids.map(id=>pool.find(t=>t.id===kwTaskTemplateId(id))).filter(Boolean).map(group)),eligible=pool.filter(t=>t.min<=p.level);
 if(!eligible.length)return null;
 const start=p.repeatCursor||0;let next=null;
 for(let n=0;n<eligible.length;n++){const t=eligible[(start+n)%eligible.length];if(!active.has(group(t))){next=t;p.repeatCursor=start+n+1;break}}
 if(!next){next=eligible[start%eligible.length];p.repeatCursor=start+1}
 return kwTaskInstanceId(p,next.id);
}
function kwBoardTasks(){let b=kwActivityState().board;return (b.taskIds||kwBoardLegacyTasks(b.level).map(t=>t.id)).map(id=>{const t=KW_BOARD_POOL.find(x=>x.id===kwTaskTemplateId(id));return t?{...t,id}:null}).filter(Boolean)}
function kwBoardProgress(t){let b=kwActivityState().board,id=kwTaskTemplateId(t.counter||t.id),base=b.taskBase?.[t.id]||b.base;return Math.max(0,Math.min(t.target,(kwActivityCounters()[id]||0)-(base[id]||0)))}
function kwBoardDisplayTasks(){
 const board=kwActivityState().board,tasks=kwBoardTasks();
 const ready=t=>!board.claimed[t.id]&&kwBoardProgress(t)>=t.target;
 return [...tasks.filter(ready),...tasks.filter(t=>!ready(t))];
}
function kwBoardReward(b){return {gold:Math.round(2*(40+12*b.level)),xp:Math.round(2*(15+4*b.level))}}
function kwBoardClaim(id){if(!kwActivityAccess('SchwarzesBrett'))return false;kwActivityTick();let b=kwActivityState().board,t=kwBoardTasks().find(x=>x.id===id);if(!t||b.claimed[id]||kwBoardProgress(t)<t.target)return false;b.claimed[id]=true;b.completed=(b.completed||0)+1;let r=kwBoardReward(b);reward(r.gold,r.xp);const next=kwTaskNextId(b,'board');if(next){b.taskIds[b.taskIds.indexOf(id)]=next;b.taskBase??={};b.taskBase[next]=kwActivityCounters()}kwActivityFinish(hubLabel('Auftrag abgeschlossen. Neuer Auftrag verfügbar.','Task completed. New task available.','Задание выполнено. Доступно новое задание.'));return true}

/* Additional objectives reuse the existing counters, period snapshots and reward path. */
const KW_DAILY_COMBOS=[
 {id:'combat',min:5,name:['Straßenroutine','Street routine','Уличная рутина'],goals:{missions:2,arenaPlayed:2,energySpent:30}},
 {id:'training',min:5,name:['Disziplin','Discipline','Дисциплина'],goals:{training:3,shifts:1}},
 {id:'trade',min:5,name:['Geschäftiger Tag','Busy day','Деловой день'],goals:{purchases:2,memory:1}},
 {"id":"frontier","min":15,"name":["Grenzgänger","Frontier runner","Пограничник"],"goals":{"expeditions":1,"missions":2}},
 {"id":"deep","min":30,"name":["Tiefenrausch","Deep rush","Рывок в глубины"],"goals":{"excavations":3,"searches":2}},
 {"id":"discipline-alt","group":"training","min":5,"name":["Feierabendtraining","After-hours training","Тренировка после смены"],"goals":{"training":4,"energySpent":30}},
 {"id":"night-alt","group":"training","min":5,"name":["Nachtwache","Night watch","Ночной дозор"],"goals":{"shifts":1,"wins":4}},
 {"id":"deal-alt","group":"trade","min":5,"name":["Schnäppchenjäger","Bargain hunter","Охотник за скидками"],"goals":{"purchases":3,"arenaPlayed":2}},
 {"id":"scrap-alt","group":"trade","min":7,"name":["Schrottdealer","Scrap dealer","Торговец ломом"],"goals":{"searches":3,"purchases":2}},
 {"id":"recycle-alt","group":"trade","min":10,"name":["Resteverwertung","Recycling run","Переработка"],"goals":{"sacrifices":2,"searches":2}},
 {"id":"frontier-alt","group":"frontier","min":15,"name":["Expeditionsschutz","Expedition escort","Охрана экспедиции"],"goals":{"expeditions":1,"wins":5}},
 {"id":"tower-alt","group":"frontier","min":25,"name":["Höhenluft","High altitude","На высоте"],"goals":{"tower":2,"energySpent":40}},
 {"id":"deep-alt","group":"deep","min":30,"name":["Kristallfieber","Crystal fever","Кристальная лихорадка"],"goals":{"excavations":4,"energySpent":40}}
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
 {id:'mine',min:30,name:['Tiefenforscher','Deep explorer','Исследователь глубин'],goals:{excavations:12,energySpent:300}},
 {"id":"logistics","min":20,"name":["Logistiknetz","Logistics network","Логистическая сеть"],"goals":{"expeditions":2,"purchases":8,"shifts":3}},
 {"id":"elite","min":35,"name":["Elite-Auftrag","Elite contract","Элитный контракт"],"goals":{"tower":8,"excavations":10,"wins":30}},
 {"id":"scavenger","min":7,"name":["Schrott-Expedition","Scrap expedition","Экспедиция за ломом"],"goals":{"searches":20,"energySpent":500}},
 {"id":"reclaimer","min":10,"name":["Ressourcen-Kreislauf","Resource cycle","Цикл ресурсов"],"goals":{"sacrifices":12,"purchases":8}},
 {"id":"pathfinder","min":15,"name":["Weitgereist","Well travelled","Путешественник"],"goals":{"expeditions":5,"missions":20}},
 {"id":"tower-master","min":25,"name":["Turmmeister","Tower master","Мастер башни"],"goals":{"tower":15,"wins":35}},
 {"id":"deep-miner","min":30,"name":["Tiefenabbau","Deep mining","Глубинная добыча"],"goals":{"excavations":20,"searches":15}},
 {"id":"arena-alt","group":"arena","min":5,"name":["Gladiator","Gladiator","Гладиатор"],"goals":{"arenaPlayed":20,"arena":6}},
 {"id":"training-alt","group":"training","min":5,"name":["Kampftraining","Combat training","Боевая подготовка"],"goals":{"training":15,"wins":25}},
 {"id":"shift-alt","group":"shift","min":5,"name":["Nachtpatrouille","Night patrol","Ночной патруль"],"goals":{"shifts":4,"arenaPlayed":10}},
 {"id":"trade-alt","group":"trade","min":5,"name":["Großeinkauf","Bulk purchase","Крупная закупка"],"goals":{"purchases":12,"missions":8}},
 {"id":"memory-alt","group":"memory","min":5,"name":["Kopf und Körper","Mind and body","Разум и тело"],"goals":{"memory":5,"training":12}},
 {"id":"mission-alt","group":"mission","min":5,"name":["Auftragsjäger","Contract hunter","Охотник за контрактами"],"goals":{"missions":25,"wins":30}},
 {"id":"endurance-alt","group":"endurance","min":5,"name":["Eiserner Wille","Iron will","Железная воля"],"goals":{"energySpent":600,"arenaPlayed":15}},
 {"id":"scrap-alt","group":"scrap","min":7,"name":["Schrottimperium","Scrap empire","Империя лома"],"goals":{"searches":15,"energySpent":250}},
 {"id":"recycle-alt","group":"recycle","min":10,"name":["Zweite Chance","Second chance","Второй шанс"],"goals":{"sacrifices":10,"purchases":6}},
 {"id":"expedition-alt","group":"expedition","min":15,"name":["Grenzregion","Borderlands","Пограничье"],"goals":{"expeditions":4,"wins":20}},
 {"id":"logistics-alt","group":"logistics","min":20,"name":["Versorgungskette","Supply chain","Цепочка поставок"],"goals":{"expeditions":3,"searches":10,"purchases":5}},
 {"id":"tower-alt","group":"tower","min":25,"name":["Turmwächter","Tower guardian","Страж башни"],"goals":{"tower":12,"arena":5}},
 {"id":"mine-alt","group":"mine","min":30,"name":["Kristalljagd","Crystal hunt","Охота за кристаллами"],"goals":{"excavations":15,"searches":10}},
 {"id":"elite-alt","group":"elite","min":35,"name":["Unterwelt-Marathon","Underworld marathon","Марафон подземного мира"],"goals":{"tower":10,"expeditions":4,"excavations":8}}
];
const KW_OBJECTIVE_LABELS={
 wins:['Kampfsiege','Fight wins','Победы в боях'],missions:['Abenteuer','Adventures','Приключения'],arena:['Arena-Siege','Arena wins','Победы на арене'],arenaPlayed:['Arenakämpfe','Arena fights','Бои на арене'],energySpent:['Ausdauer verbraucht','Energy spent','Потрачено энергии'],training:['Attributpunkte','Attribute points','Очки характеристик'],shifts:['Nachtdienste','Night shifts','Ночные смены'],purchases:['Händlerkäufe','Shop purchases','Покупки'],memory:['Pfandspiel-Siege','Memory wins','Победы в игре на память'],searches:['Schrottsuchen','Scrap searches','Поиски лома'],sacrifices:['Verwertungen','Sacrifices','Предметы на переработку'],expeditions:['Expeditionen','Expeditions','Экспедиции'],tower:['Turmetagen','Tower floors','Этажи башни'],excavations:['Abbauversuche','Mining attempts','Попытки добычи']
};
function kwObjectiveWeek(day=kwActivityDay()){return Math.floor((day+3)/7)}
function kwObjectiveTick(a,day){
 const week=kwObjectiveWeek(day);
 if(!a.weekly||week>a.weekly.week)a.weekly={week,level:s.level,base:kwActivityCounters(),claimed:{},completed:0,taskBase:{},comboIds:kwObjectiveSelect('weekly',s.level,week).map(t=>t.id)};
 else {a.weekly.base??={};a.weekly.claimed??={};a.weekly.completed??=Object.values(a.weekly.claimed||{}).filter(Boolean).length;a.weekly.taskBase??={};for(const [id,n] of Object.entries(kwActivityCounters()))if(a.weekly.base[id]===undefined)a.weekly.base[id]=n;}
}
function kwObjectivePeriod(mode){const a=kwActivityState();return mode==='weekly'?a.weekly:a.board}
function kwObjectivePool(mode){return mode==='weekly'?KW_WEEKLY_COMBOS:KW_DAILY_COMBOS}
function kwObjectiveSelect(mode,level,seed){const pool=kwObjectivePool(mode);return pool.filter(t=>!t.group&&t.min<=level).map((t,i)=>{const choices=[t,...pool.filter(v=>v.group===t.id&&v.min<=level)];return choices[((seed+i)%choices.length+choices.length)%choices.length]})}
function kwObjectiveTasks(mode){const p=kwObjectivePeriod(mode),pool=kwObjectivePool(mode);if(!p)return [];return Array.isArray(p.comboIds)?p.comboIds.map(id=>{const t=pool.find(x=>x.id===kwTaskTemplateId(id));return t&&t.min<=p.level?{...t,id}:null}).filter(Boolean):pool.filter(t=>!t.group&&t.min<=p.level)}
function kwObjectiveRows(t,p){const counters=kwActivityCounters(),base=p.taskBase?.[t.id]||p.base;return Object.entries(t.goals).map(([id,target])=>({id,target,n:Math.max(0,Math.min(target,(counters[id]||0)-(base[id]||0)))}))}
function kwObjectiveReady(t,p){return kwObjectiveRows(t,p).every(x=>x.n>=x.target)}
function kwObjectiveReward(p,mode,t){const r=kwBoardReward(p),extra=Math.max(0,Object.keys(t?.goals||{}).length-2),m=mode==='weekly'?5+extra:1.5+.25*extra;return {gold:Math.round(r.gold*m),xp:Math.round(r.xp*m)}}
function kwObjectiveClaim(mode,id){
 if(!['daily','weekly'].includes(mode)||!kwActivityAccess('SchwarzesBrett'))return false;
 kwActivityTick();const p=kwObjectivePeriod(mode),t=kwObjectiveTasks(mode).find(x=>x.id===id),key='combo:'+id;
 if(!p||!t||p.claimed[key]||!kwObjectiveReady(t,p))return false;
 p.claimed[key]=true;p.completed=(p.completed||0)+1;const r=kwObjectiveReward(p,mode,t);reward(r.gold,r.xp);const next=kwTaskNextId(p,mode);if(next){p.comboIds[p.comboIds.indexOf(id)]=next;p.taskBase??={};p.taskBase[next]=kwActivityCounters()}kwActivityFinish(hubLabel('Auftrag abgeschlossen. Neuer Auftrag verfügbar.','Task completed. New task available.','Задание выполнено. Доступно новое задание.'));return true;
}

/* Milestones are independent per period. Basis-point loot odds; special rarity gates match normal drops. */
const KW_BOARD_CHEST_STEPS=[5,7,10,13,15];
const KW_BOARD_CHEST_COLORS=['#54aaff','#cc70ff','#ffb935','#ff668e','#ff5b38'];
const KW_BOARD_CHEST_RARITIES=['rare','epic','legendary','relic','set','myth'];
const KW_BOARD_CHEST_ODDS={
 daily:[[6500,3000,500,0,0,0],[3500,5500,1000,0,0,0],[1500,5500,2900,100,0,0],[500,4500,4500,400,100,0],[0,3000,6000,800,200,0]],
 weekly:[[4000,5000,1000,0,0,0],[1500,6000,2400,100,0,0],[500,4500,4500,400,100,0],[0,3000,6000,800,200,0],[0,2000,6500,1000,490,10]]
};
function kwBoardChestPeriod(mode,p){return mode==='weekly'?p.week:p.day}
function kwBoardClaimCount(mode,p=kwObjectivePeriod(mode)){
 if(!p)return 0;
 if(Number.isInteger(p.completed))return p.completed;
 return (mode==='daily'?kwBoardTasks():[]).filter(t=>p.claimed[t.id]).length+kwObjectiveTasks(mode).filter(t=>p.claimed['combo:'+t.id]).length;
}
function kwBoardChestReward(mode,p,index){
 const r=kwBoardReward(p),weekly=mode==='weekly',multiplier=kwReputationDailyMultiplier();
 const baseRC=(weekly?[2,3,4,5,7]:[1,1,2,2,3])[index];
 return {gold:Math.round(r.gold*(weekly?[3,4,5,7,10]:[1,1.5,2,3,4])[index]),crystals:(weekly?[1,1,2,3,4]:[0,0,1,1,2])[index],rc:baseRC*multiplier,rcMultiplier:multiplier};
}
function kwBoardChestKind(mode,index,level,roll=Math.random()){
 const weights=KW_BOARD_CHEST_ODDS[mode][index],n=Math.min(9999,Math.max(0,Math.floor(roll*10000)));
 let cumulative=0;
 for(let i=weights.length-1;i>=0;i--){
  cumulative+=weights[i];if(n>=cumulative)continue;
  const kind=KW_BOARD_CHEST_RARITIES[i];
  if(kind==='myth'&&level<50)return level>=30?'set':level>=25?'relic':'legendary';
  if(kind==='set'&&level<30)return level>=25?'relic':'legendary';
  if(kind==='relic'&&level<25)return 'legendary';
  return kind;
 }
 return 'rare';
}
function kwBoardChestGear(mode,index,level){
 const kind=kwBoardChestKind(mode,index,level),base=regularBase();
 if(kind==='set'){
  const k=range(0,SET47.length-1),slot=catalog[base][1],a=SET47_BASES[k][slot];
  return special47(make(a>=0?a:base,level,4,null,7),'set',k);
 }
 if(kind==='myth')return special47(make(base,level,5,null,8),'myth',range(0,MYTH47.length-1));
 return make(base,level,{rare:2,epic:3,legendary:4,relic:5}[kind]);
}
function kwBoardChestBlocked(){
 const L=hubLabel,modal=$('modal');
 modal.innerHTML='<div class="sheet"><div class="row"><b>'+L('Rucksack voll','Backpack full','Рюкзак полон')+'</b><button class="close" onclick="closeItem()">×</button></div><p>'+L('Mache einen Platz frei. Die Kiste bleibt in dieser Periode verfügbar.','Free one slot. The chest remains available during this period.','Освободи одно место. Сундук доступен до конца периода.')+'</p><button class="primary" onclick="closeItem()">'+L('Schließen','Close','Закрыть')+'</button></div>';modal.hidden=false;
}
function kwBoardChestClaim(mode,step,expectedPeriod){
 const index=KW_BOARD_CHEST_STEPS.indexOf(step);
 if(!['daily','weekly'].includes(mode)||index<0||!kwActivityAccess('SchwarzesBrett'))return false;
 kwActivityTick();const p=kwObjectivePeriod(mode);
 if(!p||kwBoardChestPeriod(mode,p)!==expectedPeriod||p.chests?.[step]||kwBoardClaimCount(mode,p)<step)return false;
 // Require space before rolling, so a full bag cannot be used to reroll for rare loot.
 if(bagFull()){kwBoardChestBlocked();return false;}
 const snapshot=JSON.parse(JSON.stringify(s)),loot=kwBoardChestReward(mode,p,index),item=kwBoardChestGear(mode,index,p.level);
 const destination=inventoryReceiveGear(item);
 if(!destination){s=snapshot;kwBoardChestBlocked();return false;}
 rememberItem(item);s.gold+=loot.gold;s.premium=(s.premium||0)+loot.crystals;kwReputationAdd(loot.rc);
 p.chests??={};p.chests[step]=true;
 if(!save()){s=snapshot;return false;}
 render();kwBoardChestReveal(mode,step,index,loot,item,destination);return true;
}
function kwBoardChestMarkup(mode,p,count,total){
 const L=hubLabel,period=kwBoardChestPeriod(mode,p);
 return '<div class="kwBoardChestTrack" aria-label="'+L('Etappenbelohnungen','Milestone rewards','Награды этапов')+'">'+KW_BOARD_CHEST_STEPS.map((step,i)=>{
  const claimed=!!p.chests?.[step],ready=count>=step&&!claimed,state=claimed?'isClaimed':ready?'isReady':'isLocked';
  const label=claimed?L('Geöffnet','Opened','Открыто'):ready?L('Öffnen','Open','Открыть'):step>total?L('Später','Later','Позже'):L('Gesperrt','Locked','Закрыто');
  return '<button type="button" class="kwBoardChest '+state+'" style="--kw-chest-color:'+KW_BOARD_CHEST_COLORS[i]+'" onclick="kwBoardChestClaim(\''+mode+'\','+step+','+period+')" '+(ready?'':'disabled')+' aria-label="'+step+' · '+label+'"><img src="./assets/ui/loot-safe-'+(claimed?'open':'closed')+'.svg" alt=""><b>'+step+'/15</b><small>'+label+'</small></button>';
 }).join('')+'</div>';
}
function kwBoardSkipChest(){const el=$('modal').querySelector('.kwBoardChestSheet');if(el)el.classList.add('kwBoardChestInstant')}
function kwBoardChestReveal(mode,step,index,loot,item,destination){
 const L=hubLabel,r=rarity47(item),color=r===7?'#8bff35':r===8?'#ff5b38':colors[item.r]||KW_BOARD_CHEST_COLORS[index],modal=$('modal');
 const title=mode==='weekly'?L('Wochenkiste','Weekly chest','Недельный сундук'):L('Tageskiste','Daily chest','Дневной сундук');
 const card=(i,art,label,detail,c)=>'<div class="kwBoardChestLootCard" style="--kw-chest-i:'+i+';--kw-card-color:'+c+'">'+art+'<div><b>'+label+'</b><small>'+detail+'</small></div></div>';
 modal.innerHTML='<div class="sheet kwBoardChestSheet" role="dialog" aria-modal="true" style="--kw-chest-color:'+KW_BOARD_CHEST_COLORS[index]+'"><div class="row"><b>'+title+' · '+step+'/15</b><button class="close" onclick="closeItem()">×</button></div><div class="kwBoardChestStage" aria-hidden="true"><i></i><img class="kwBoardChestClosed" src="./assets/ui/loot-safe-closed.svg" alt=""><img class="kwBoardChestOpen" src="./assets/ui/loot-safe-open.svg" alt=""></div><div class="kwBoardChestLoot">'+card(0,'<img src="'+itemArt(item)+'" alt="">',logEscape(name(item)),logEscape(rarity47Text(r))+' · Lv '+item.l+(destination==='store'?' · '+L('Eingelagert','Stored','На складе'):''),color)+card(1,'<span aria-hidden="true">$</span>','+'+fmt(loot.gold),'Cash','#ffce75')+(loot.crystals?card(2,'<span aria-hidden="true">◆</span>','+'+fmt(loot.crystals),L('Kurwa-Kristalle','Kurwa crystals','Курва-кристаллы'),'#c5a2ff'):'')+(loot.rc?card(3,kwReputationCoin(),'+'+fmt(loot.rc),'RC · ×'+loot.rcMultiplier,'#f3c36f'):'')+'</div><div class="row"><button onclick="kwBoardSkipChest()">'+L('Überspringen','Skip','Пропустить')+'</button><button class="primary" onclick="closeItem()">'+L('Schließen','Close','Закрыть')+'</button></div></div>';
 modal.hidden=false;if(typeof AudioGame!=='undefined')AudioGame.fx?.('safe');
}

/* RC is a VIP currency: daily login, mission chests and crystal pack bonuses. Spending never lowers lifetime rank. */
const KW_REPUTATION_DAILY=5;
const KW_REPUTATION_MAX_DAILY=100;
const KW_REPUTATION_STREAK_BASE=[5,10,20,25,31,39,49];
function kwReputationState(state=s){return state?.reputation||{coins:0,total:0,lastDay:null,streak:0,lastBonus:0}}
function kwReputationValid(r){return Number.isSafeInteger(r.coins)&&Number.isSafeInteger(r.total)&&r.coins>=0&&r.total>=r.coins&&Number.isSafeInteger(r.curveCredit??0)&&(r.curveCredit??0)>=0&&r.total<=Number.MAX_SAFE_INTEGER-(r.curveCredit??0)&&(r.lastDay===null||Number.isSafeInteger(r.lastDay))}
function kwReputationBonusForStreak(streak){if(streak<=KW_REPUTATION_STREAK_BASE.length)return KW_REPUTATION_STREAK_BASE[Math.max(0,streak-1)]||5;return Math.min(KW_REPUTATION_MAX_DAILY,Math.round(25*Math.pow(1.25,streak-4)))}
function kwReputationLoginPreview(day=kwActivityDay()){
 const r=kwReputationState();
 if(r.lastDay===day)return {streak:Math.max(1,Number(r.streak)||1),amount:Math.max(5,Math.min(KW_REPUTATION_MAX_DAILY,Number(r.lastBonus)||KW_REPUTATION_DAILY)),claimed:true};
 const streak=r.lastDay===day-1?Math.max(1,Number(r.streak)||1)+1:1;
 return {streak,amount:kwReputationBonusForStreak(streak),claimed:false};
}
function kwReputationReady(day=kwActivityDay()){
 const r=kwReputationState(),preview=kwReputationLoginPreview(day);
 return !onboard52&&!battle?.running&&kwReputationValid(r)&&!preview.claimed&&(r.lastDay===null||day>r.lastDay)&&kwVipPoints(r)<=Number.MAX_SAFE_INTEGER-preview.amount&&r.coins<=Number.MAX_SAFE_INTEGER-preview.amount;
}
function kwReputationAdd(amount){
 if(!Number.isSafeInteger(amount)||amount<=0)return false;
 const r=kwReputationState();if(!kwReputationValid(r)||kwVipPoints(r)>Number.MAX_SAFE_INTEGER-amount||r.coins>Number.MAX_SAFE_INTEGER-amount)return false;
 s.reputation={...r,coins:r.coins+amount,total:r.total+amount};return true;
}
function kwReputationClaim(){
 const day=kwActivityDay();if(!kwReputationReady(day))return false;
 const old=s.reputation,r=kwReputationState(),preview=kwReputationLoginPreview(day);
 s.reputation={...r,coins:r.coins+preview.amount,total:r.total+preview.amount,lastDay:day,streak:preview.streak,lastBonus:preview.amount};
 if(!save()){if(old===undefined)delete s.reputation;else s.reputation=old;return false;}
 if(page==='SchwarzesBrett')render();else{render();kwReputationOpen()}return true;
}
function kwReputationRank(r=kwReputationState()){return kwVipProgress(r).rank}
function kwReputationGameplayFactor(type,state=s){
 const rank=kwReputationRank(kwReputationState(state)),factor=1+7*(rank-1)/19;
 return ['xp','gold','drop','build'].includes(type)?factor:1;
}
function kwReputationDailyMultiplier(day=kwActivityDay()){
 const r=kwReputationState();return r.lastDay===day?Math.max(1,Math.min(10,Math.floor((Number(r.lastBonus)||KW_REPUTATION_DAILY)/10))):1;
}
function kwReputationCoin(){return '<svg class="kwRCCoin" aria-hidden="true" viewBox="0 0 64 64"><circle cx="32" cy="32" r="30" fill="#503014" stroke="#f8c56b" stroke-width="2"/><circle cx="32" cy="32" r="25" fill="#b77b2d" stroke="#ffde88" stroke-width="2"/><circle cx="32" cy="32" r="21" fill="#342522" stroke="#805022"/><path d="M21 19l4-7 7 6 7-6 4 7-2 5H23z" fill="#ffd47a" stroke="#996024"/><path d="M15 31q-4 14 12 20M49 31q4 14-12 20" fill="none" stroke="#e6b45e" stroke-width="3"/><path d="M17 35l-5-3m7 10-5-1m9 6-4 1m28-13 5-3m-7 10 5-1m-9 6 4 1" stroke="#ffe0a2" stroke-width="2.5"/><text x="32" y="41" text-anchor="middle" fill="#ffda86" font-family="serif" font-size="17" font-weight="bold">RC</text></svg>'}
function kwReputationProgress(r=kwReputationState()){return kwVipProgress(r)}
let kwRepPreviewRank=null,kwRepPreviewBaseRank=null;
function kwReputationMarkup(){
 const L=hubLabel,r=kwReputationState(),{rank,points,next,pct}=kwReputationProgress(r),ready=kwReputationReady(),login=kwReputationLoginPreview();
 if(kwRepPreviewBaseRank!==null&&rank!==kwRepPreviewBaseRank&&kwRepPreviewRank===kwRepPreviewBaseRank)kwRepPreviewRank=rank;
 kwRepPreviewBaseRank=rank;
 const selected=Math.max(1,Math.min(20,Number.isInteger(kwRepPreviewRank)?kwRepPreviewRank:rank));
 const factor=1+7*(selected-1)/19,garageSlots=1+(selected>=20?3:selected>=14?2:selected>=6?1:0),threshold=KW_REPUTATION_RANKS[selected-1];
 const benefit=(name,value,detail)=>'<div class="kwRepBenefit"><small>'+name+'</small><b>'+value+'</b><span>'+detail+'</span></div>';
 return '<div class="panel stack kwRepPanel"><div class="kwRepHero">'+kwReputationCoin()+'<div><b>'+L('Dein VIP-Rang','Your VIP rank','Твой VIP-ранг')+' '+rank+'/20</b><strong class="gold">'+fmt(r.coins)+' RC</strong><small>'+L('VIP-Fortschritt','VIP progress','Прогресс VIP')+': '+fmt(points)+(next?' / '+fmt(next):'')+'</small><div class="bar"><i style="width:'+pct+'%"></i></div></div></div>'+(r.curveCredit?'<small>'+L('Dein bisheriger VIP-Fortschritt wurde übernommen.','Your previous VIP progress has been carried over.','Твой прежний прогресс VIP сохранён.')+'</small>':'')+'<div class="kwRepRankNav"><button type="button" onclick="kwReputationPreview(-1)" '+(selected<=1?'disabled':'')+' aria-label="'+L('Vorheriger VIP-Rang','Previous VIP rank','Предыдущий VIP-ранг')+'">‹</button><div><small>'+L('Rangvorschau','Rank preview','Предпросмотр ранга')+'</small><b>'+L('VIP-Rang','VIP rank','VIP-ранг')+' '+selected+'/20</b><span>'+(selected===1?L('Startstufe','Starting rank','Начальный ранг'):L('Benötigt','Required','Требуется')+' '+fmt(threshold)+' RC')+'</span></div><button type="button" onclick="kwReputationPreview(1)" '+(selected>=20?'disabled':'')+' aria-label="'+L('Nächster VIP-Rang','Next VIP rank','Следующий VIP-ранг')+'">›</button></div><div class="kwRepBenefits">'+benefit('XP','×'+factor.toFixed(2),L('Erfahrungsbelohnung','Experience rewards','Награда опыта'))+benefit('Cash','×'+factor.toFixed(2),L('Cash-Belohnung','Cash rewards','Награда наличных'))+benefit(L('Drop / Seltenheit','Drop / rarity','Добыча / редкость'),'×'+factor.toFixed(2),L('Beutefaktor','Loot factor','Коэффициент добычи'))+benefit(L('Bauzeit','Build time','Время строительства'),'÷'+factor.toFixed(2),L('Kürzere Garage- und HQ-Projekte','Shorter garage and HQ projects','Сокращение строительства гаража и штаба'))+benefit(L('Zusätzliche Bauarbeiter: Garage + HQ','Extra builders: garage + HQ','Дополнительные рабочие: гараж + штаб'),String(garageSlots),L('Garage und HQ: 1 ab Rang 1, 2 ab Rang 6, 3 ab Rang 14, 4 ab Rang 20','Garage and HQ: 1 at rank 1, 2 at rank 6, 3 at rank 14, 4 at rank 20','Гараж и штаб: 1 на ранге 1, 2 на ранге 6, 3 на ранге 14, 4 на ранге 20'))+'</div>'+(selected!==rank?'<small class="kwRepPreviewNote">'+L('Vorschau – dein aktueller Rang bleibt','Preview – your current rank is unchanged','Предпросмотр — текущий ранг не меняется')+'</small>':'')+'<div class="kwRepLogin"><div>'+kwReputationCoin()+'<span><b>'+L('Login-Bonus','Login bonus','Бонус за вход')+'</b><small>'+(ready?'+':'')+fmt(login.amount)+' RC</small></span></div><button class="primary" onclick="kwReputationClaim()" '+(ready?'':'disabled')+'>'+(ready?L('Abholen','Claim','Забрать'):L('Abgeholt','Claimed','Получено'))+'</button></div></div>';
}
function kwReputationPanelShell(){const L=hubLabel;$('modal').innerHTML='<div class="sheet"><div class="row"><b>'+L('VIP-Reputation','VIP reputation','VIP-репутация')+'</b><button onclick="closeItem()">×</button></div>'+kwReputationMarkup()+'</div>'}
function kwReputationPreview(delta){if(!Number.isInteger(delta)||delta===0)return false;const current=Number.isInteger(kwRepPreviewRank)?kwRepPreviewRank:kwReputationRank();kwRepPreviewRank=Math.max(1,Math.min(20,current+delta));kwRepPreviewBaseRank=kwReputationRank();kwReputationPanelShell();return true}
function kwReputationRefreshOpenPanel(){const modal=$('modal');if(!modal||modal.hidden||!modal.querySelector?.('.kwRepPanel'))return false;kwReputationPanelShell();return true}
function kwReputationOpen(){if(onboard52||battle?.running)return false;kwRepPreviewRank=kwReputationRank();kwRepPreviewBaseRank=kwRepPreviewRank;$('modal').hidden=false;kwReputationPanelShell();return true}
function kwReputationBadge(){const r=kwReputationState(),{rank,points,pct,next}=kwReputationProgress(r),L=hubLabel;return '<button class="kwRepBadge'+(kwReputationReady()?' isReady':'')+'" onclick="kwReputationOpen()" aria-label="'+L('VIP-Reputation und Login-Bonus','VIP reputation and login bonus','VIP-репутация и бонус входа')+'">'+kwReputationCoin()+'<span class="kwRepPortraitBody"><span class="kwRepPortraitLine"><b>'+fmt(r.coins)+' RC</b><small>'+L('Rang','Rank','Ранг')+' '+rank+'/20</small></span><span class="kwRepMiniBar"><i style="width:'+pct+'%"></i></span><small class="kwRepPortraitTotal">'+fmt(points)+(next?' / '+fmt(next):'')+'</small></span><span class="kwRepLoginMark" aria-hidden="true"><svg viewBox="0 0 16 16" focusable="false"><rect x="2" y="3" width="12" height="11" rx="2" fill="none" stroke="currentColor" stroke-width="1.5"/><path d="M5 1.8v3M11 1.8v3M2.5 6.5h11" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/><path d="m5.2 10 1.6 1.6 4-4" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg></span></button>'}
let kwBoardTab='daily';
function kwBoardSetTab(mode){if(!['daily','weekly','login'].includes(mode)||!kwActivityAccess('SchwarzesBrett'))return false;kwBoardTab=mode;render();return true}
function kwBoardRow(t,p,mode,combo=false){
 const L=hubLabel,key=combo?'combo:'+t.id:t.id,claimed=!!p.claimed[key],rows=combo?kwObjectiveRows(t,p):[{id:null,target:t.target,n:kwBoardProgress(t)}],ready=rows.every(x=>x.n>=x.target),r=combo?kwObjectiveReward(p,mode,t):kwBoardReward(p),action=combo?"kwObjectiveClaim('"+mode+"','"+t.id+"')":"kwBoardClaim('"+t.id+"')";
 const icons={wins:'⚔',missions:'⚑',arena:'⚔',arenaPlayed:'⚔',energySpent:'ϟ',training:'✦',shifts:'☾',purchases:'$',memory:'▦',searches:'⚙',sacrifices:'♻',expeditions:'✧',tower:'♜',excavations:'⛏',rooms:'⌂'},counter=combo?Object.keys(t.goals)[0]:t.counter,glyph=icons[counter]||'★',art={expeditions:'expedition',searches:'scrapyard',excavations:'pickaxe',purchases:'container'}[counter],icon=art?'<img src="'+kwActivityArt(art)+'" alt="">':glyph;
 return '<div class="panel stack kwTaskCard '+(claimed?'isClaimed':ready?'isReady':'')+'" style="flex-shrink:0"><div class="kwTaskIcon" aria-hidden="true">'+icon+'</div><div class="kwTaskBody"><b>'+L(...t.name)+'</b>'+rows.map(x=>'<div class="kwTaskProgress '+(x.n>=x.target?'isDone':'')+'"><small><span class="kwTaskCheck">'+(x.n>=x.target?'✓':'○')+'</span> '+(x.id?L(...KW_OBJECTIVE_LABELS[x.id])+' · ':'')+x.n+'/'+x.target+'</small><div class="bar"><i style="width:'+100*x.n/x.target+'%"></i></div></div>').join('')+'<div class="row kwTaskReward"><small><span class="kwPriceCash">$'+fmt(r.gold)+'</span> · <span class="gold">'+fmt(r.xp)+' XP</span></small><button onclick="'+action+'" '+(claimed||!ready?'disabled':'')+'>'+(claimed?L('Abgeholt','Claimed','Получено'):L('Abholen','Claim','Забрать'))+'</button></div></div></div>';
}
function kwBoardView(){
 const L=hubLabel,mode=kwBoardTab,tabs=[['daily',L('Täglich','Daily','Ежедневно')],['weekly',L('Wöchentlich','Weekly','Еженедельно')],['login',L('Login','Login','Вход')]];
 let out='<div class="kwTaskTabs">'+tabs.map(([k,label])=>'<button class="'+(k===mode?'active':'')+'" onclick="kwBoardSetTab(\''+k+'\')">'+label+'</button>').join('')+'</div>';
 if(mode==='login')return out+kwReputationMarkup();
 const p=kwObjectivePeriod(mode),tasks=mode==='daily'?kwBoardDisplayTasks():[],combos=kwObjectiveTasks(mode),n=kwBoardClaimCount(mode,p),total=tasks.length+combos.length;
 out+='<div class="panel kwTaskSummary"><div class="row"><b>'+L(mode==='daily'?'Tagesaufträge':'Wochenaufträge',mode==='daily'?'Daily tasks':'Weekly tasks',mode==='daily'?'Ежедневные задания':'Еженедельные задания')+'</b><b>'+n+'/15</b></div><div class="bar"><i style="width:'+Math.min(100,100*n/15)+'%"></i></div><small>'+total+' '+L('Aufgaben verfügbar · letzte Kiste bei 15 Abschlüssen','tasks available · final chest at 15 completions','заданий доступно · последний сундук за 15 выполнений')+' · '+L('Neue Aufträge rücken nach. Kisten sind bis zum Reset einmalig.','New tasks keep coming. Chests are one-time until reset.','Новые задания появляются постоянно. Сундуки одноразовые до сброса.')+' · '+(mode==='daily'?L('Reset 00:00 UTC','Reset 00:00 UTC','Сброс 00:00 UTC'):L('Reset Montag 00:00 UTC','Reset Monday 00:00 UTC','Сброс в понедельник 00:00 UTC'))+'</small>'+kwBoardChestMarkup(mode,p,n,total)+'</div><div class="grow stack kwTaskList" style="overflow-y:auto;overflow-x:hidden;overscroll-behavior:contain;touch-action:pan-y">';
 const entries=[...tasks.map(t=>({t,combo:false})),...combos.map(t=>({t,combo:true}))];
 const order=x=>p.claimed[(x.combo?'combo:':'')+x.t.id]?2:(x.combo?kwObjectiveReady(x.t,p):kwBoardProgress(x.t)>=x.t.target)?0:1;
 return out+entries.sort((a,b)=>order(a)-order(b)).map(x=>kwBoardRow(x.t,p,mode,x.combo)).join('')+'</div>';
}
