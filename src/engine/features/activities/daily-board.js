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