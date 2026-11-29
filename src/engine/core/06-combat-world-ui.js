// Identity-level art overrides. Independent of lore and save IDs.
const itemIdentityArt={"Klobürste der diplomatischen Immunität": "@@LOCAL:27a8d4b2f969346ea80a.webp@@", "Pömpel des Weltfriedens": "@@LOCAL:49e3280277dd2f93644b.webp@@", "Bratpfanne der fliegenden Argumente": "@@LOCAL:62d5f9dfe979c9dfd939.webp@@", "Backstein des konstruktiven Feedbacks": "@@LOCAL:6ee7448a78cf0d5b2704.webp@@", "Hering mit Doktortitel": "@@LOCAL:08768d6f9bfea9e66f32.webp@@", "Batterie des ewigen Standby": "@@LOCAL:2646759e8097a24ccdf6.webp@@", "Gurkenglas der absoluten Knackigkeit": "@@LOCAL:2eeef2e56f38b9b6d38c.webp@@", "Verkehrshütchen der akademischen Würde": "@@LOCAL:087580e3b603b4de4c24.webp@@", "Sturmhaube des anonymen Pfandbonbesitzers": "@@LOCAL:8d878d60ba7a2e9a71e1.webp@@", "Sonnenbrille der selektiven Wahrnehmung": "@@LOCAL:4b45e91444a0c624ae7f.webp@@", "Bomberjacke des Garagenpharaos": "@@LOCAL:340d56b73a77df69ea01.webp@@", "Arbeitshandschuhe des bezahlten Herumstehens": "@@LOCAL:3b60925bd7a3f833b7a0.webp@@", "Ring der verpassten Anrufe": "@@LOCAL:639be090e672d414bf27.webp@@", "Tasse des letzten Nervs": "@@LOCAL:6aed8e50073eed006d5b.webp@@", "Klebeband der emotionalen Stabilität": "@@LOCAL:ed0f07228a6ceb8aa08a.webp@@", "Buch der falschen Antworten": "@@LOCAL:401354e72ca37c4d471f.webp@@", "Jutebeutel der unbegrenzten Schulden": "@@LOCAL:1dfa2862ac11b0ade208.webp@@", "Socken mit amtlichem Geruchszertifikat": "@@LOCAL:077cc8ecb823c5395fd4.webp@@", "Stiefel der wandernden Kündigung": "@@LOCAL:cf12cf3f4c66fc010b54.webp@@", "Flaschenöffner der verbotenen Tür": "@@LOCAL:fba34d0d6acba9e530ff.webp@@"};
const foeIdentityArt={"Bóbr – Kaiser der unerlaubten Staudämme": "@@LOCAL:cae5615136b0bd1fcdc5.webp@@", "Knöllchen-König": "@@LOCAL:8dbcfe38ff1b84546607.webp@@", "Staubsauger des Leerstands": "@@LOCAL:824172bf110454d0a850.webp@@", "Überwachungskamera mit Meinung": "@@LOCAL:2f1c74c2de8c22d5f0ef.webp@@", "Rabatt-Expertin": "@@LOCAL:e70bde73b4b3439ecd72.webp@@", "Papierkram-Papst": "@@LOCAL:a2bc38ee9f8cd4b32a9b.webp@@", "Gurkengeist": "@@LOCAL:efe875fcac6739000713.webp@@", "Hausordnung-Hexe": "@@LOCAL:aeadacf54e5172b64c42.webp@@", "Disco-Steuerberater": "@@LOCAL:b128095611c1347ea3d8.webp@@", "Hütchen-Hexer": "@@LOCAL:00441fdc5d0672e6899f.webp@@", "Mülltonnen-Mimik": "@@LOCAL:84bd3ecb9b380bc0c532.webp@@", "Miau-Millionär": "@@LOCAL:8d25912c71e9c93d75f7.webp@@", "Suppentopf-Sorcerer": "@@LOCAL:f704496fc850b00e718b.webp@@", "Pfandbon-Prüfer": "@@LOCAL:cca6c62ed43a0fda820b.webp@@", "Formular-Fürst": "@@LOCAL:95f62480ff3d0a0f322d.webp@@"};
const bossIdentityArt={"Blockbaron Beton": "@@LOCAL:3523195bd495beb31bb2.webp@@"};
const baseItemArt=itemArt; itemArt=function(i){return itemIdentityArt[catalog[i?.a]?.[0]]||baseItemArt(i)};
const baseEnemyArt=enemyArt; enemyArt=function(t){return foeIdentityArt[foeTypes[t]?.[0]]||baseEnemyArt(t)};
function battlePortrait(o){if(o.rival)return profileArt(o.rival);return o.d!==undefined?(bossIdentityArt[zones[o.d]?.[2]?.[o.bossIndex]?.[1]||o.enemy]||enemyArt(o.type)):enemyArt(o.type)}
function codexPortrait(e){return (e.key.startsWith("boss:")?bossIdentityArt[e.name]:null)||enemyArt(e.type)}
function bossPortrait(b){return bossIdentityArt[b[1]]||enemyArt(b[0])}

const FIRST_BOSS_ART=["@@LOCAL:29298d5606f5e672c3a2.webp@@", "@@LOCAL:f70e72904fd64ae230cc.webp@@", "@@LOCAL:d71421a82fce0a59e599.webp@@", "@@LOCAL:2022185b26b959ae4bff.webp@@", "@@LOCAL:af2d4271b5710d16e353.webp@@", "@@LOCAL:9a8c80764e3d096bcf0c.webp@@", "@@LOCAL:d6e8e843dae2c4f83146.webp@@", "@@LOCAL:ecd8e4a945ec0bd6e5cb.webp@@", "@@LOCAL:1e2821015b5fd5e0bf0d.webp@@", "@@LOCAL:36371e27a18fb0faaada.webp@@", "@@LOCAL:cf50afecbaffb5a61fea.webp@@", "@@LOCAL:fcd1edd472f49e365035.webp@@", "@@LOCAL:780ff764e3d1920c4ac9.webp@@", "@@LOCAL:39ae4cd39932e596980f.webp@@", "@@LOCAL:d1d579e637f06844165c.webp@@", "@@LOCAL:0b9179cb0a3555d9b4d5.webp@@", "@@LOCAL:d585b229190ed2636c1c.webp@@", "@@LOCAL:1353869beb3a4d909e24.webp@@", "@@LOCAL:a0daff74dd31f0844d27.webp@@", "@@LOCAL:8794ff4626c5b9f64cc0.webp@@"];
const LATE_BOSS_ART=["@@LOCAL:d7b636a7b68c12aa9da7.webp@@", "@@LOCAL:a2191d04fee8169be648.webp@@", "@@LOCAL:85125d450b3425bedab7.webp@@", "@@LOCAL:60c162a85ad3abadfe1d.webp@@", "@@LOCAL:dea3d786d447a4da997c.webp@@", "@@LOCAL:44bafbf2c73c94f9bd7e.webp@@", "@@LOCAL:c68ae397d72545dd60c4.webp@@", "@@LOCAL:519a3dbb9f4c9846e41a.webp@@", "@@LOCAL:b9de046970d983608e0d.webp@@", "@@LOCAL:8bd53f52fe8a066e002f.webp@@", "@@LOCAL:67904508ba703821bbb7.webp@@", "@@LOCAL:999c41502bd7b6ba2eb7.webp@@", "@@LOCAL:5e5caa6fd980a5cad420.webp@@", "@@LOCAL:f0bbffd450c16cdcbd94.webp@@", "@@LOCAL:5218790a465d532c7634.webp@@", "@@LOCAL:cb8023c0a64c95fc3fbc.webp@@", "@@LOCAL:09016c2ca2b06264cb7a.webp@@", "@@LOCAL:39f32904a1f9b67b5825.webp@@", "@@LOCAL:9fe9afce9b445fa1fe04.webp@@", "@@LOCAL:db22bb7d99aadd7b35b7.webp@@"];
DUNGEON_ORIGINAL_BOSSES.slice(0,4).flat().slice(0,20).forEach((b,i)=>bossIdentityArt[b[1]]=FIRST_BOSS_ART[i]);
DUNGEON_ORIGINAL_BOSSES.slice(ENDGAME_START).flat().forEach((b,i)=>bossIdentityArt[b[1]]=LATE_BOSS_ART[i]);

// v0.31: fixed identity portraits for six original dungeon finales.
const FINAL_BOSS_ART=["@@LOCAL:322ee3451d99d7cb0f37.webp@@", "@@LOCAL:049b090ea29127f8127d.webp@@", "@@LOCAL:5a7659d186e47c02fc86.webp@@", "@@LOCAL:5eb08a21a5d731d22166.webp@@", "@@LOCAL:61d3fd9b979d0d529412.webp@@", "@@LOCAL:a547eb41fad738038043.webp@@"];
FINAL_BOSS_ART.forEach((art,i)=>{let b=DUNGEON_ORIGINAL_BOSSES[i+4].at(-1);bossIdentityArt[b[1]]=art;});

const foeCatalog=[...foeTypes.map((f,i)=>({key:'mob:'+f[0],name:f[0],type:i,group:'Abenteuer'})),...zones.flatMap(z=>z[2].map(b=>({key:'boss:'+z[0]+':'+b[1],name:b[1],type:b[0],group:z[0]}))),...towerNames.map((n,i)=>({key:'tower:'+n,name:n,type:(i*7+15)%foeTypes.length,group:'Ewige Spalte des Abgrunds'}))];
// The enemy module has now appended every story extension and elite encounter.
// Never clamp loaded counters against the partial roster in the profile loader.
function initCodex(){kwRestoreDungeonProgress(s);s.codex??={items:{},foes:{}};s.codex.items??={};s.codex.foes??={};for(let i of [...s.eq,...s.bag])rememberItem(i);zones.forEach((z,i)=>z[2].slice(0,s.d[i]).forEach(b=>{s.codex.foes['boss:'+z[0]+':'+b[1]]=true}));for(let i=0;i<Math.min(4,s.tower);i++)s.codex.foes['tower:'+towerNames[i]]=true;s.roomJob??=null;s.shift??=null;s.shifts??=0;s.earnedShift??=0;s.training??=Array(5).fill(0);s.badges??={};}
initCodex();let codexTab='items',codexPage=0,codexFilter=false;
if((s.version||0)<8){if(s.offers)for(let o of s.offers){o.g=Math.round(o.g/(1+s.rooms[1]*.05)*(1+roomBonus(1)))}s.version=8;}s.version=9;
if(s.balanceVersion!==13){s.xp=Math.min(xpNeed()-1,Math.round(Math.max(0,s.xp/(s.level*100))*xpNeed()));s.offerLevel=0;for(let o of s.shop||[])if(o&&!o.sold)o.cost=shopPrice(o.i,o.premium);s.balanceVersion=13;}
if(s.contentVersion!==14){s.contentVersion=14;s.offerLevel=0;}

function adventureDuration(i,level=s.level){let base=[10,30,60][i],cap=[900,1800,3600][i],steps=Math.max(0,Math.floor(level/5));return Math.round(Math.min(cap,base*Math.pow(1.06,steps)))*1000}
function kwMissionTerms(level,i,rooms){let l=Math.max(1,level+[-2,0,2][i]);return {l,cost:5+i*5,duration:adventureDuration(i,level),g:Math.round((26+l*13)*[1,1.9,3.2][i]*(1+roomBonus(1,rooms[1]))),x:Math.round((18+l*10)*[1,1.7,3][i]),difficulty:[.76,1,1.34][i],variance:range(92,108)/100}}
function effectiveDuration(o){return Math.max(1000,Math.round(o.duration*(1-roomBonus(6))*(totals().shrineTravel?.8:1)/1000)*1000)}
function journeyShortcut(){if(s.travel&&Date.now()>=s.travel.end&&!battle?.running&&!bagFull()){closeItem();claimJourney()}else go('Missionen')}
function missionTime(ms){let n=Math.max(0,Math.ceil(ms/1000)),h=Math.floor(n/3600),m=Math.floor(n/60)%60;return (h?h+':'+String(m).padStart(2,'0'):Math.floor(n/60))+':'+String(n%60).padStart(2,'0')}
function missionLabel(de,en,ru){return s.lang==='ru'?ru:s.lang==='en'?en:de}
if(Array.isArray(s.offers)&&s.offers.length===3)offers=s.offers;


function nextKey(){return zones.findIndex((z,i)=>dungeonKeyEligible(s,i)&&!hasDungeonKey(i))}// Independent slot draws; materials are sold one unit at a time.
function shopRarity(n=Math.random()){return n<.008?4:n<.05?3:n<.25?2:n<.60?1:0}
function materialShopPrice(k,state=s){return Math.max(1,Math.round(({scrap:45,bolts:55,rubber:65,tape:50,electronics:125,wire:95,oil:110,precision:260}[k])*(1+Math.min(100,state.level)*.035)*(1-roomBonus(7,state.rooms[7]))))}
function newShopOffer(){if(Math.random()<.24){let m=pick(materialPool(s.level));return {i:{id:uid(),material:m.id,qty:1},premium:false,cost:materialShopPrice(m.id),sold:false}}let i=make(regularBase(),Math.max(1,s.level+pick([-2,-1,0,1,2])),shopRarity());let premium=Math.random()<(i.r>=3?.45:.12);return {i,premium,cost:shopPrice(i,premium),sold:false}}
function shopRoll(free=false){if(!free){if(s.premium<2)return;s.premium-=2}s.shop=Array.from({length:6},()=>newShopOffer());s.shopAt=Date.now();save()}
function ensureShop(){if(s.shop.length!==6||Date.now()-s.shopAt>=gmShopInterval()){shopRoll(true);return}let changed=false;for(let k=0;k<6;k++){if(!s.shop[k]?.i||s.shop[k].sold){s.shop[k]=newShopOffer();changed=true}}if(changed)save()}
function shopRefresh(){let before=s.premium;shopRoll(gmTimeFactor('shop')===0);if(s.premium<before){AudioGame.fx('reroll');AudioGame.voice('merchantRoll')}render()}
function shopCanBuy(o){return !!o?.i&&!o.sold&&!battle?.running&&s[o.premium?'premium':'gold']>=o.cost&&(isMaterial(o.i)?canAddOneMaterial(o.i.material):inventoryCanReceiveGear(o.i))}
function shopOfferName(o){return isMaterial(o.i)?materialName(o.i.material):name(o.i)}
function shopOfferColor(o){return isMaterial(o.i)?'#b9a77e':colors[o.i.r]}
function buy(k,expectedId){if(!Number.isInteger(k)||k<0||k>=6||battle?.running)return;if(Date.now()-s.shopAt>=gmShopInterval()){shopRoll(true);closeItem();note('Neue Angebote verfügbar.');render();return}let o=s.shop[k];if(!shopCanBuy(o)||(expectedId!==undefined&&expectedId!==o.i.id))return;let label=shopOfferName(o);if(isMaterial(o.i)){if(addMaterial(o.i.material,1)!==1)return}else{if(!inventoryReceiveGear(o.i))return;rememberItem(o.i)}s[o.premium?'premium':'gold']-=o.cost;kwBoardRecord('purchases');s.shop[k]=newShopOffer();AudioGame.fx('cash');AudioGame.voice('merchantBuy');note(label+' '+hubLabel('gekauft','purchased','куплено'));closeItem();render()}
function shopMaterialDetail(k,o){let i=o.i,m=materialDef(i.material);$('modal').hidden=false;$('modal').innerHTML=`<div class="sheet"><div class="row"><b>${hubLabel('Crafting-Material','Crafting material','Материал для ремесла')}</b><button class="close" onclick="closeItem()">×</button></div><div class="itemintro"><img src="${materialArt(m.id)}"><h3>${materialName(m.id)} ×1</h3></div><p>${hubLabel(...m.d)}</p><small>${hubLabel('Im Rucksack','In backpack','В рюкзаке')}: ${materialCount(m.id)}</small><small>${hubLabel('Ein Stück pro Kauf. Der Slot wird anschließend neu befüllt.','One unit per purchase. The slot is restocked afterwards.','Одна штука за покупку. Затем слот обновляется.')}</small><button class="primary" onclick="buy(${k},'${i.id}')" ${shopCanBuy(o)?'':'disabled'}>${hubLabel('Kaufen','Buy','Купить')} · ${fmt(o.cost)} $</button></div>`}
function shopDetail(k){let o=s.shop[k];if(!o||o.sold)return;if(isMaterial(o.i))return shopMaterialDetail(k,o);let i=o.i;$('modal').hidden=false;$('modal').innerHTML=`<div class="sheet compareSheet" role="dialog" aria-modal="true" style="--r:${qualityColor52(i)}"><div class="row"><small style="color:${qualityColor52(i)}">${qualityName52(i)} · ${slots[i.slot]}</small><button class="close" onclick="closeItem()">×</button></div>${compareMarkup(i)}<button class="affixOpen" onclick="inspectAffixes('shop',${k})">Modifikatoren · ${i.mods?i.mods.length+' Affixe':'Altbestand'} ›</button><p class="tagline">${flavor(i)}</p><button class="primary" onclick="buy(${k},'${i.id}')" ${shopCanBuy(o)?'':'disabled'}>Kaufen · ${fmt(o.cost)} ${o.premium?'◆':'$'}</button></div>`}

let dungeonMode='story',dungeonList=true,dungeonPage=0;function selectDungeon(i){if(!zones[i]||(!dungeonReady(i)&&s.d[i]<zones[i][2].length))return;dp=i;dungeonList=false;render()}function dungeonHome(){dungeonList=true;render()}function setDungeonMode(m){if(battle?.running)return;if(!kwFeatureAllowed(m)){kwGate54(kwFeatureLevel(m));return;}dungeonMode=m;dungeonList=true;render()}function towerEnemy(mode='tower'){let event=mode==='event',n=event?(s.eventTower||0):s.tower,floor=1+n,l=1+Math.floor(n*1.45),type=kwCycleFoe(n,foeTypes.length,event?17:37,event?5:15);return {enemy:(typeof arenaName==='function'?arenaName(type,0):foeTypes[type][0])+' · '+hubLabel('Abschnitt','Section','Участок')+' '+floor,type,l,floor,cost:0,g:Math.round((100+l*35)*(1+roomBonus(11))),x:Math.round(35+l*8),tower:true,event,randomFoe:true,variance:1.12}}function dungeonReady(i){return dungeonUnlocked(s,i)}function startJourney(){if(s.travel||s.shift||battle?.running)return;if(bagFull()){note('Rucksack voll – zuerst Platz schaffen.');render();return}let o=offers[mp];if(!o||!spendEnergy(o.cost))return;let duration=effectiveDuration(o);s.travel={o:{...o,duration},start:Date.now(),end:Date.now()+duration};AudioGame.fx('travel');AudioGame.voice('questStart');note('Unterwegs: '+o.name);render()}
function timeLeft(ms){let n=Math.max(0,Math.ceil(ms/1000));return Math.floor(n/60)+':'+String(n%60).padStart(2,'0')}
function claimJourney(){if(!s.travel||Date.now()<s.travel.end||battle?.running)return;start('travel')}

const FAIRY_TITLE=['Diskothek der 1000 schlechten Entscheidungen','Disco of 1000 Bad Decisions','Дискотека 1000 плохих решений'];
const FAIRY_FLOORS=1000;
// Full-pool deterministic shuffle: retry/reload keeps the same foe, no repeats within a complete cycle.
function kwCycleFoe(n,count,step=37,offset=7){
 if(count<=1)return 0;const gcd=(a,b)=>b?gcd(b,a%b):a;while(gcd(step,count)!==1)step++;
 return ((Math.max(0,Math.floor(n))*step+offset)%count+count)%count;
}
function fairyProgress(state=s){return Math.max(0,Math.min(FAIRY_FLOORS,Math.floor(Number(state.fairyTower)||0)))}
function fairyLevel(f){const n=Math.max(0,f-1);return Math.round(50+5*n+405*(n/99)**1.55)}
function kwFairyEncounter(state=s){let floor=fairyProgress(state)+1;if(floor>FAIRY_FLOORS)return null;let l=fairyLevel(floor),type=kwCycleFoe(floor-1,foeTypes.length,43,7);return {fairy:true,tower:true,event:false,floor,l,type,enemy:foeTypes[type][0],cost:0,g:Math.round(180+l*65),x:Math.round(90+l*22),variance:1.18+.002*floor,eliteRank:Math.min(10,1+Math.floor((floor-1)/100))};}
function fairyEnemy(){const o=kwFairyEncounter(s);if(o)o.enemy=arenaName(o.type,0);return o}
const KW_VIP_IDENTITY={"0":["T-800 – Die letzte Direktive","T-800 – The Final Directive","Т-800 — последняя директива","Ein Endoskelett, das seine Aufgabe auch nach schweren Beschädigungen nicht aufgibt.","An endoskeleton that refuses to abandon its objective even after severe damage.","Эндоскелет не отказывается от задачи даже после серьёзных повреждений."],"2":["T-1000 – Mimetische Legierung","T-1000 – Mimetic Alloy","Т-1000 — миметический сплав","Eine wandelbare Maschine, die ihre Form immer wieder rekonstruiert.","A shape-shifting machine that continually reconstructs itself.","Машина, способная менять форму и восстанавливать себя."],"3":["Raymond Reddington – Der Concierge des Verbrechens","Raymond Reddington – The Concierge of Crime","Реймонд Реддингтон — консьерж преступного мира","Ein kultivierter Stratege, der Menschen wie Geschichten liest. Sein größtes Kapital ist Vertrauen; Dembe ist sein engster Vertrauter.","A cultivated strategist who reads people like stories. Trust is his greatest asset; Dembe is his closest confidant.","Утончённый стратег, читающий людей словно книги. Его главный капитал — доверие; Дембе — ближайший соратник."],"4":["Dembe Zuma – Der Stoiker","Dembe Zuma – The Stoic","Дембе Зума — стоик","Ein Mann, der Raymonds Leben schützt, ohne sein eigenes Gewissen aufzugeben. Seine Ruhe ist keine Schwäche.","A man who protects Raymond's life without surrendering his conscience. His calm is not weakness.","Человек, защищающий жизнь Реймонда, не отказываясь от совести. Его спокойствие — не слабость."],"5":["John Wick – Baba Yaga","John Wick – Baba Yaga","Джон Уик — Баба-яга","Ein Mann, der den Frieden verloren hat. Das Continental ist Vergangenheit; die letzte offene Rechnung bestimmt seinen Weg.","A man who has lost his peace. The Continental is behind him; the last unsettled debt defines his path.","Человек, потерявший покой. Континенталь остался в прошлом; последняя незакрытая задолженность определяет его путь."],"6":["John Rambo – Der Überlebende","John Rambo – The Survivor","Джон Рэмбо — выживший","Ein Veteran, dessen Vergangenheit ihm keinen Frieden lässt. Er will keinen weiteren Krieg.","A veteran whose past denies him peace. He wants no more war.","Ветеран, которому прошлое не даёт покоя. Он не хочет новой войны."],"7":["Rocky Balboa – Das Herz eines Champions","Rocky Balboa – Heart of a Champion","Рокки Бальбоа — сердце чемпиона","Ein Boxer, der seine größte Stärke im Wiederaufstehen findet.","A boxer whose greatest strength is getting back up.","Боксёр, чья главная сила — вновь подниматься."],"8":["Marion Cobretti – Cobra","Marion Cobretti – Cobra","Мэрион Кобретти — Кобра","Ein wortkarger Einzelgänger mit einem kompromisslosen Pflichtgefühl.","A solitary man of few words and an uncompromising sense of duty.","Немногословный одиночка с бескомпромиссным чувством долга."],"10":["Chuck Norris – Der Unbezwingbare","Chuck Norris – The Indomitable","Чак Норрис — непоколебимый","Jahrzehnte der Disziplin und Erfahrung. Im Ring entscheidet die Leistung, nicht der Ruf.","Decades of discipline and experience. In the ring, performance matters more than reputation.","Десятилетия дисциплины и опыта. На ринге важнее мастерство, а не слава."],"12":["Bruce Lee – Der Weg ohne Form","Bruce Lee – The Formless Way","Брюс Ли — путь без формы","Präzision, Selbstkontrolle und Anpassungsfähigkeit. Eine Prüfung des eigenen Könnens.","Precision, self-control and adaptability. A test of one's own skill.","Точность, самоконтроль и гибкость. Испытание собственного мастерства."],"107":["Yautja – Der Älteste","Yautja – The Elder","Яутжа — старейшина","Ein uralter Krieger, der jedes Duell als Prüfung der Ehre betrachtet.","An ancient warrior who regards every duel as a test of honor.","Древний воин, считающий каждый поединок испытанием чести."],"117":["Typhon – Der Alptraum","Typhon – The Nightmare","Тифон — кошмар","Eine Anomalie, die sich nicht an die Gesetze menschlicher Wahrnehmung hält.","An anomaly that defies the laws of human perception.","Аномалия, неподчиняющаяся законам человеческого восприятия."],"118":["Isaac Clarke – Der letzte Ingenieur","Isaac Clarke – The Last Engineer","Айзек Кларк — последний инженер","Er kam zur USG Ishimura, um Nicole Brennan zu finden. Der Marker verdreht seine Wahrnehmung, doch er weigert sich, sie aufzugeben.","He came to the USG Ishimura to find Nicole Brennan. The Marker distorts his perception, but he refuses to give up on her.","Он прибыл на USG Ишимура, чтобы найти Николь Бреннан. Маркер искажает его восприятие, но он не желает её бросать."],"128":["Nekromorph – Der Regenerator","Necromorph – The Regenerator","Некроморф — регенератор","Die Aufzeichnungen melden wiederholte Vernichtung. Die Lebenssignatur kehrt dennoch zurück.","The logs report repeated destruction. The life signature keeps returning.","Журналы сообщают о неоднократном уничтожении. Жизненная сигнатура возвращается."]};
const KW_VIP_COOLDOWN=600000,KW_VIP_IDS=[3,5,4,0,8,10,118,2,6,7,12,107,117,128];let kwVipPage=0,kwDiscoVip=false;
function kwVipState(state=s){if(!state.vipLounge||typeof state.vipLounge!=='object'||Array.isArray(state.vipLounge))state.vipLounge={};return state.vipLounge}
function kwVipRecord(id,state=s){const all=kwVipState(state);return all[id]??=( {wins:0,ready:0} )}
function kwVipEncounter(id,state=s){if(!KW_VIP_IDS.includes(id))return null;const type=id>=100?KW_HORROR26_START+id-100:KW47_FOE_START+KW_ACTION26_START+id,r=kwVipRecord(id,state),wins=Math.max(0,Math.floor(Number(r.wins)||0)),l=Math.round(65+8*wins+4*wins**1.2);return {vip:true,vipId:id,tower:true,event:false,floor:wins+1,l,type,enemy:KW_VIP_IDENTITY[id]?hubLabel(...KW_VIP_IDENTITY[id].slice(0,3)):foeTypes[type][0],cost:0,g:Math.round(400+l*90),x:Math.round(150+l*30),variance:1.80+Math.min(1.3,wins*.02),eliteRank:10}}
function kwVipLeft(id,state=s,now=Date.now()){return Math.max(0,(Number(kwVipRecord(id,state).ready)||0)-now)}
function kwVipDuration(state=s){const factor=typeof s!=='undefined'&&state===s&&typeof gmTimeFactor==='function'?gmTimeFactor('vip'):1;return Math.round(KW_VIP_COOLDOWN*factor)}
function kwVipResetTimers(state=s){const all=kwVipState(state);for(const id of KW_VIP_IDS)if(all[id]&&typeof all[id]==='object')all[id].ready=0;}
function kwVipBegin(o,state=s,now=Date.now()){if(!o?.vip||state.level<50||kwVipLeft(o.vipId,state,now))return false;const r=kwVipRecord(o.vipId,state);r.ready=now+kwVipDuration(state);r.attempts=Math.max(Number(r.attempts)||0,Number(r.wins)||0)+1;return true}
function kwVipFinish(o,won,state=s,now=Date.now()){if(!o?.vip)return;const r=kwVipRecord(o.vipId,state);r.ready=now+kwVipDuration(state);r.lastOutcome=won?'win':'loss';if(won&&r.wins===o.floor-1)r.wins++;if(!won)r.losses=(Number(r.losses)||0)+1}
function kwDiscoTab(v){if(battle?.running)return;kwDiscoVip=!!v;render()}
function kwVipPageMove(n){kwVipPage=(kwVipPage+n+KW_VIP_IDS.length)%KW_VIP_IDS.length;render()}
function kwVipView(){const id=KW_VIP_IDS[kwVipPage],o=kwVipEncounter(id),left=kwVipLeft(id),r=kwVipRecord(id),L=hubLabel;return '<div class="panel scene fairyScene kwEncounterScene"><h3>'+L('VIP-Lounge · Unikat-Bosse','VIP lounge · Unique bosses','VIP-зал · Уникальные боссы')+'</h3><img src="'+battlePortrait(o)+'" alt="">'+kwDungeonPreview(o,'vip')+'<small class="gold">'+logEscape(L(...KW_VIP_MECHANICS[id].slice(0,3)))+'</small><small>'+logEscape(L(...KW_VIP_MECHANICS[id].slice(3,6)))+'</small><small class="gold">'+L('Besiegt','Defeated','Побеждено')+': '+r.wins+' · '+L('Signaturbeute','Signature loot','Особая добыча')+'</small></div><div class="row kwDungeonPager"><button onclick="kwVipPageMove(-1)">‹</button><small>'+(kwVipPage+1)+'/'+KW_VIP_IDS.length+'</small><button onclick="kwVipPageMove(1)">›</button></div><div class="row kwDungeonPager kwEncounterActions"><button id="kwVipFight" class="primary" onclick="start(\'vip\')" '+(left||bagFull()?'disabled':'')+'>'+(left?L('Cooldown','Cooldown','Перезарядка')+' · '+timeLeft(left):bagFull()?L('Rucksack voll','Backpack full','Рюкзак полон'):L('VIP herausfordern','Challenge VIP','Вызвать VIP'))+'</button></div>'}
function kwVipClock(){if(page!=='Dungeons'||dungeonMode!=='fairy'||!kwDiscoVip||battle?.running)return;const b=$('kwVipFight');if(!b)return;const left=kwVipLeft(KW_VIP_IDS[kwVipPage]);b.disabled=!!left||bagFull();b.textContent=left?hubLabel('Cooldown','Cooldown','Перезарядка')+' · '+timeLeft(left):bagFull()?hubLabel('Rucksack voll','Backpack full','Рюкзак полон'):hubLabel('VIP herausfordern','Challenge VIP','Вызвать VIP')}
setInterval(kwVipClock,1000);
// Shared encounter preview: keep current stage, opponent, flavor and rewards.
function kwDungeonPreviewName(o){const suffix=' · '+hubLabel('Abschnitt','Section','Участок')+' '+o.floor;return o.enemy.endsWith(suffix)?o.enemy.slice(0,-suffix.length):o.enemy}
function kwDungeonPreviewFlavor(o){
 if(o.vip&&KW_VIP_IDENTITY[o.vipId])return hubLabel(...KW_VIP_IDENTITY[o.vipId].slice(3,6));
 if(o.tower&&!o.event&&!o.fairy&&!o.randomFoe&&!o.vip){
  const lines=[['Bewacht den Eingang zum Abgrund. Ohne Genehmigung kommt niemand vorbei.','Guards the entrance to the abyss. Nobody passes without permission.','Охраняет вход в бездну. Без разрешения никто не пройдёт.'],['Regiert seine Etage mit eiserner Hausordnung und fragwürdigen Vorschriften.','Rules his floor with iron house rules and questionable regulations.','Правит своим этажом по железным и сомнительным правилам.'],['Hat das Treppenhaus zu seinem persönlichen Herrschaftsgebiet erklärt.','Declared the stairwell his personal domain.','Объявил лестничную клетку своими владениями.'],['Der Lift ist seit Jahren außer Betrieb. Beschwerden werden persönlich entgegengenommen.','The lift has been out of order for years. Complaints are handled personally.','Лифт не работает много лет. Жалобы принимает лично.']];
  return hubLabel(...lines[(o.floor-1)%lines.length]);
 }
 return dungeonBossFlavor(o.type,s.lang);
}
function kwDungeonPreview(o,mode){
 const stage=mode==='vip'?hubLabel('VIP-Rang','VIP rank','VIP-ранг')+' '+o.floor:mode==='fairy'?hubLabel('Runde','Round','Раунд')+' '+o.floor+'/'+FAIRY_FLOORS:mode==='event'?hubLabel('Welle','Wave','Волна')+' '+o.floor:hubLabel('Abschnitt','Section','Участок')+' '+o.floor;
 return `<div class="kwEncounterInfo"><h4>${logEscape(kwDungeonPreviewName(o))} <span>· Lv ${num(o.l)}</span></h4><p class="kwEncounterFlavor">${logEscape(kwDungeonPreviewFlavor(o))}</p><b class="kwEncounterStage">${stage}</b><p class="gold kwEncounterReward">${num(o.g)} $ · ${num(o.x)} XP</p>${mode==='event'&&s.eventBest?'<small>'+hubLabel('Beste Serie','Best streak','Лучшая серия')+': '+num(s.eventBest)+'</small>':''}</div>`;
}
function kwDungeonActions(action,label,disabled=false){
 return `<div class="row kwDungeonPager kwEncounterActions"><button class="primary" onclick="start('${action}')" ${disabled?'disabled':''}>${label}</button></div>`;
}
function fairyView(){const tabs='<div class="row mode"><button class="'+(!kwDiscoVip?'active':'')+'" onclick="kwDiscoTab(false)">'+hubLabel('Tanzfläche','Dance floor','Танцпол')+'</button><button class="'+(kwDiscoVip?'active':'')+'" onclick="kwDiscoTab(true)">VIP Lounge</button></div>';if(kwDiscoVip)return tabs+kwVipView();let n=fairyProgress(),o=fairyEnemy(),title=hubLabel(...FAIRY_TITLE),done=!o,locked=s.level<50;return tabs+`<div class="panel scene fairyScene kwEncounterScene"><h3>${title}</h3><img src="${o?battlePortrait(o):enemyArt(75)}" alt="">${done?`<b class="gold">${hubLabel('Der DJ hat Hausverbot!','The DJ is banned!','Диджею запретили вход!')}</b><small>${FAIRY_FLOORS}/${FAIRY_FLOORS}</small>`:kwDungeonPreview(o,'fairy')}<div class="bar fairyBar" role="progressbar" aria-label="${hubLabel('Fortschritt','Progress','Прогресс')}" aria-valuenow="${n}" aria-valuemin="0" aria-valuemax="${FAIRY_FLOORS}"><i style="width:${100*n/FAIRY_FLOORS}%"></i></div></div>`+kwDungeonActions('fairy',done?hubLabel('Abgeschlossen','Completed','Завершено'):locked?hubLabel('Freigabe ab Stufe 50','Unlocks at level 50','Доступ с уровня 50'):bagFull()?hubLabel('Rucksack voll','Backpack full','Рюкзак полон'):hubLabel('Herausfordern','Challenge','Вызвать'),done||locked||bagFull())}

function gearDropBaseChance(o){if(o.vip)return .60;if(o.fairy)return o.floor%10===0?.45:.16;if(o.eliteRank)return o.eliteRank===10?.45:.30;if(o.d!==undefined)return (o.storyFinal||o.bossIndex===(zones[o.d]?.[2]?.length??0)-1)?.45:.30;if(o.event)return .08;if(o.tower)return .08;return o.cost===15?.22:o.cost===10?.14:.08}
function bossLootMinimum(o,state=s){if(o.vip)return 5;if(o.fairy)return o.floor%10===0?5:3;if(o.eliteRank)return o.eliteRank===10?5:Math.min(4,2+Math.floor(o.eliteRank/4));if(o.fairy)return o.floor%10===0?5:3;if(o.tower)return o.floor%25===0&&o.l>=27?5:2;if(o.d!==undefined){let z=zones[o.d],final=o.storyFinal||state.d[o.d]>=z[2].length;return final?(o.d>=5?5:3):2}return o.difficulty===1.34?1:0}function logEscape(t){return String(t).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));}
function kwCombatLogText(t){return String(t).replace(/<span class="num" title="[^"]*">([^<]*)<\/span>/g,'$1').replace(/\s+greift an\s*(?:→|->|⇒)\s*/g,' trifft ').replace(/\s+attacks\s*(?:→|->|⇒)\s*/g,' hits ').replace(/\s+атакует\s*(?:→|->|⇒)\s*/g,' попадает по ').replace(/\s*(?:→|->|⇒|⟶|➜)\s*/g,' · ').replace(/\s*·\s*(KRITISCH!|CRITICAL!|КРИТ!)$/i,(_,k)=>' ('+({'KRITISCH!':'Krit','CRITICAL!':'Crit','КРИТ!':'Крит'}[k.toUpperCase()]||k)+')')}
function kwCombatLogName(name){return String(name||'').split(' – ')[0]}
function battleLog(b,t,kind="system",reward=false){b.records??=[];const raw=String(t),name=b.o?.enemy,short=name?kwCombatLogName(name):'';const line=kind==='speech'?raw:kwCombatLogText(raw);b.records.push({reward,t:name&&short!==name?line.split(name).join(short):line,kind,turn:b.turn});if(b.records.length>1500)b.records.splice(0,b.records.length-1500);}
function bossText(b,stage){let cross=CROSS_FOES[b.o.type-CROSS_FOE_START];if(cross&&b.o.d===undefined&&stage===0)return cross[3];let r=RETRO_MEMES[b.o.type-RETRO_FOE_START];if(r&&b.o.d===undefined)return r[3][stage][s.lang==='en'?1:s.lang==='ru'?2:0];let m=MEME_FOES[b.o.type-MEME_START];if(m)return m[10+stage];return stage===0?pick(["Du hast die Hausordnung verletzt!","Jetzt wird abgerechnet!","Meine Geduld ist abgelaufen!"]):stage===1?"Verteidigungsphase!":"Jetzt ist Schluss mit lustig!";}
function showFightLog(){if(!battle)return;$("modal").hidden=false;$("modal").innerHTML=`<div class="sheet raidFull"><div class="row"><b>${hubLabel("Kampfprotokoll","Combat log","Журнал боя")}</b><button class="close" onclick="closeItem()">×</button></div><div class="raidArchive">${battle.records.map(logRow).join("")}</div></div>`;}
function logRow(r){return `<div class="raidLine ${r.kind}"><small>R${Math.max(1,Math.ceil(r.turn/2))}</small><span>${logEscape(r.kind==='speech'?String(r.t):kwCombatLogText(r.t))}</span></div>`;}
function showCombatStats(){let p=totals();$('modal').hidden=false;$('modal').innerHTML=`<div class="sheet combatSheet"><div class="row"><b>${hubLabel('Spezielle Kampfwerte','Special combat stats','Особые параметры боя')}</b><button class="close" onclick="closeItem()">×</button></div>${`<small class="weaponScaling">${weaponClassLabel(p.weaponClass)}</small>`}${combatMods.map(m=>`<div class="row"><span>${combatLabel(m)}</span><b>${combatPct(p[m[0]])} / ${combatPct(m[4])}</b></div>`).join('')}<small>${hubLabel('Regeneration erfolgt einmal pro Runde. Konter lösen keine weiteren Konter aus. Heilung nur solange du lebst.','Regeneration occurs once per round. Counters cannot chain. Healing only while alive.','Регенерация раз за раунд. Контратаки не запускают другие контратаки. Лечение только пока герой жив.')}</small></div>`}
function fightEffect(b,k,turns){b.effects[k]=Math.max(b.effects[k]||0,turns);}
function kwCombatDamage(atk,armor,level,variance,critical,rage,criticalBonus=0){return Math.max(1,Math.round(atk*(1-reduction(armor,level))*variance*(critical?1.75+criticalBonus:1)*rage))}
// Shared elemental proc runtime: PvE and symmetric simulated arena use these helpers.
function kwWeaponEffectsLabel(id){if(id==='shrineDouble')return hubLabel('Doppelschlag des Klempners','Plumber’s double strike','Двойной удар сантехника');if(id==='shrineStrike')return hubLabel('Dreifachspülung','Triple flush','Тройной смыв');if(id==='shrineWard')return hubLabel('Dichtung der letzten Mahnung','Seal of the final notice','Прокладка последнего предупреждения');const row=KW_WEAPON_AFFIXES.find(x=>x[0]===id);return row?hubLabel(...row[5]):id==='bleed'?hubLabel('Blutung','Bleed','Кровотечение'):id==='leech'?hubLabel('Lebensraub','Life leech','Вампиризм'):hubLabel('Schwächung','Weaken','Ослабление')}
function kwWeaponProc(stats,damage,source,target,random=Math.random){
 const events=[];let extra=0,heal=0;if(!(damage>0)||source.epicSilence?.turns)return {extra,heal,events};
 for(const [id,key] of KW_WEAPON_AFFIXES){const chance=Number(stats?.[key])||0;if(chance<=0||random()>=chance)continue;
  if(id==='poison'||id==='fire'){const turns=id==='poison'?3:2,power=Math.max(1,Math.round(damage*(id==='poison'?.08:.14)));const old=target[id];target[id]={turns:Math.max(turns,old?.turns||0),power:Math.max(power,old?.power||0)};}
  else if(id==='frost'||id==='shadow')target[id]={turns:2};
  else if(id==='lightning')extra+=Math.max(1,Math.round(damage*.20));
  else if(id==='holy')heal+=Math.max(1,Math.round(damage*.15));
  else if(id==='arcane')source.arcane={turns:2};
  events.push(id);
 }return {extra,heal,events};
}
function kwWeaponDot(fx){let events=[];for(const id of ['poison','fire']){const st=fx[id];if(!st?.turns)continue;events.push([id,st.power]);if(--st.turns<=0)delete fx[id];}return events}
function kwWeaponDecay(fx){for(const id of ['frost','shadow','arcane'])if(fx[id]&&--fx[id].turns<=0)delete fx[id]}
function kwWeaponDodge(chance,fx){return (chance||0)*(fx.frost?.turns>0?.5:1)*(fx.epicSlow?.turns>0?.6:1)}
function kwWeaponAttack(atk,fx){return atk*(fx.frost?.turns>0?.90:1)*(fx.epicSlow?.turns>0?.65:1)}
function kwWeaponIncoming(damage,fx,stats){
 let n=damage;
 if(fx.shadow?.turns)n*=1.10;
 if(fx.arcane?.turns){n*=.85;delete fx.arcane}
 if(stats?.shrineWard&&!fx.shrineWardUsed){n*=.75;fx.shrineWardUsed=true}
 return Math.max(1,Math.round(n));
}
function kwShrineStrike(stats,damage,fx){
 if(!stats.shrineStrike||!damage)return 0;
 fx.shrineHits=(fx.shrineHits||0)+1;
 return fx.shrineHits%3===0?Math.max(1,Math.round(damage*.22)):0;
}
// One shared combat-local cooldown for the set and epic enchantment.
function kwReviveRound(turn){return Math.max(1,Math.ceil(turn/2))}
function kwRevive(hp,stats,fx,turn){
 if(hp>0||!stats?.shrineRevive||kwReviveRound(turn)<(fx.reviveReadyRound||0))return hp;
 const round=kwReviveRound(turn);fx.reviveReadyRound=round+30;fx.reviveTurn=turn;
 fx.reviveHealLeft=stats.shrineReviveHeal?3:0;fx.reviveArmorUntil=stats.shrineReviveArmor?round+5:0;
 return Math.max(1,Math.round(stats.hp*.60));
}
function kwReviveHeal(stats,fx,turn){
 if(!fx.reviveHealLeft||turn<=fx.reviveTurn||fx.reviveLastHeal===turn)return 0;
 fx.reviveLastHeal=turn;fx.reviveHealLeft--;return Math.round(stats.hp*.10);
}
function kwReviveArmor(def,fx,turn){return fx?.reviveArmorUntil&&kwReviveRound(turn)<=fx.reviveArmorUntil?def*1.4:def}
// Epic effects share a deterministic combat-local runtime. Never roll gameplay RNG or recursively proc.
const KW_EPIC_LABELS={"epicEcho":["Echo der verlorenen Sekunde","Echo of the lost second","Эхо потерянной секунды"],"epicReactor":["Instabiler Reaktorkern","Unstable reactor core","Нестабильное ядро"],"epicFate":["Auge des Schicksals","Eye of fate","Око судьбы"],"epicMirror":["Spiegel des falschen Gottes","Mirror of the false god","Зеркало ложного бога"],"epicPhase":["Schritt zwischen den Welten","Step between worlds","Шаг между мирами"],"epicRewind":["Schuhe der Zeitumkehr","Shoes of time reversal","Ботинки обратного времени"],"epicSoul":["Seelenpfand des Porzellandämons","Porcelain demon soul deposit","Залог души фарфорового демона"],"epicDebt":["Rüstung der aufgeschobenen Rechnung","Armor of deferred debt","Доспех отложенного долга"],"epicEntropy":["Mantel der umgekehrten Entropie","Cloak of reversed entropy","Плащ обратной энтропии"],"epicChain":["Handschuhe der Kettenreaktion","Chain reaction gloves","Перчатки цепной реакции"]};
Object.assign(KW_EPIC_LABELS,{"epicFreeze":["Eiszeit im Abfluss","Ice age in the drain","Ледниковый период в сливе"],"epicStun":["Glocke des jüngsten Gerichts","Bell of the Last Judgment","Колокол Страшного суда"],"epicSlow":["Ketten der verlorenen Zeit","Chains of lost time","Цепи потерянного времени"],"epicSilence":["Siegel der stummen Verdammnis","Seal of silent damnation","Печать безмолвного проклятия"],"epicCurse":["Fluch der leeren Seele","Curse of the empty soul","Проклятие пустой души"],"epicPrayer":["Rosenkranz der verlorenen Seelen","Rosary of lost souls","Чётки потерянных душ"],"epicSanctuary":["Zuflucht des letzten Heiligen","Sanctuary of the last saint","Убежище последнего святого"],"epicCleanse":["Absolution des Porzellanordens","Absolution of the porcelain order","Отпущение грехов фарфорового ордена"]});
const KW_CONTROL_KEYS=['epicFreeze','epicStun','epicSlow','epicSilence','epicCurse'];
function kwControlApply(target,id,turn,duration,emit){
 const x=target.weaponFx;if(target.hp<=0||x[id]?.turns)return false;
 if(id==='epicFreeze'||id==='epicStun'){
  if(x.epicFreeze?.turns||x.epicStun?.turns||!kwEpicReady(x,'controlImmune',turn,6))return false;
 }
 x[id]={turns:duration};emit(id,1,0);return true;
}
function kwControlBegin(fx){return fx.epicFreeze?.turns?'epicFreeze':fx.epicStun?.turns?'epicStun':''}
function kwControlEnd(fx){for(const id of KW_CONTROL_KEYS)if(fx[id]&&--fx[id].turns<=0)delete fx[id]}
function kwHealingFactor(fx){return fx?.epicCurse?.turns>0?.5:1}
Object.assign(KW_EPIC_LABELS,{headHunter:['Headhunter','Headhunter','Охотник'],wickRage:['Baba Yaga · Die letzte Rechnung','Baba Yaga · The Last Debt','Баба-яга · Последний долг'],redArrival:['Dembe · Loyalität ohne Grenzen','Dembe · Loyalty without limits','Дембе · Безграничная верность'],isaacStasis:['Stase · Nicole','Stasis · Nicole','Стазис · Николь']});
function kwEpicReady(fx,key,turn,cd){const round=kwReviveRound(turn);if(round<(fx[key]||0))return false;fx[key]=round+cd;return true}
function kwEpicDamage(target,n){const actual=Math.min(Math.max(0,target.hp),Math.max(0,Math.round(n||0)));target.hp-=actual;return actual}
function kwEpicHeal(target,n){if(target.hp<=0)return 0;const actual=Math.min(target.stats.hp-target.hp,Math.max(0,Math.floor((n||0)*kwHealingFactor(target.weaponFx))));target.hp+=actual;return actual}
const KW_VIP_MECHANICS={"0":["Unaufhaltsame Direktive","Unstoppable Directive","Неумолимая директива","Jeder dritte eigene Treffer: +120 % Schaden; unter 50 % LP jeder zweite.","Every third landed hit: +120% damage; every second below 50% HP.","Каждое третье попадание: +120% урона; ниже 50% ОЗ — каждое второе."],"2":["Mimetische Rekonstruktion","Mimetic Reconstruction","Миметическая реконструкция","Bei 65 % und 30 % LP einmalige Rekonstruktion um 15 % bzw. 25 % maximaler LP; entfernt Waffen-Gift, Brand und Blutung.","At 65% and 30% HP, one reconstruction for 15% and 25% max HP respectively; clears weapon poison, burn and bleed.","При 65% и 30% ОЗ однократное восстановление на 15% и 25% максимальных ОЗ; снимает оружейный яд, горение и кровотечение."],"3":["Loyalität bis zum Ende","Loyalty until the end","Верность до конца","Dembe erscheint bei 70 % LP, zwei Krits in Folge oder Kontrolle. 5 Ladungen: 65 % Schutz, 85 % Konter (letzter 115 %). Danach jeder dritte Treffer: 25 % Schutz und 55 % Konter. Einmalige Rettung vor tödlichem Direkttreffer auf 12 % LP; letzter Schild und Rettung schwächen den nächsten Angriff um 25 %.","Dembe arrives at 70% HP, two consecutive crits or control. 5 charges: 65% guard, 85% counter (last 115%). Then every third hit: 25% guard and 55% counter. One lethal direct-hit rescue to 12% HP; final shield and rescue weaken the next attack by 25%.","Дембе появляется при 70% ОЗ, двух критах подряд или контроле. 5 зарядов: 65% защиты, 85% контратаки (последняя 115%). Затем каждый третий удар: 25% защиты, 55% контратаки. Одно спасение от смертельного прямого удара до 12% ОЗ; последний щит и спасение ослабляют следующую атаку на 25%."],"4":["Unerschütterlich","Unshakable","Непоколебимость","Jeder dritte eingehende Treffer, unter 50 % LP jeder zweite: 60 % weniger Schaden; absorbierter Schaden wird zurückgegeben.","Every third incoming hit, every second below 50% HP: 60% reduction; returns absorbed damage.","Каждый третий входящий удар, ниже 50% ОЗ каждый второй: снижение на 60% и ответ поглощённым уроном."],"5":["Die letzte Rechnung","The Last Debt","Последний долг","Unter 25 % LP: drei Zusatztreffer zu je 55 % alle zwei Runden. Headhunter davor.","Below 25% HP: three 55% extra hits every two rounds. Headhunter before that.","Ниже 25% ОЗ: три дополнительных удара по 55% каждые два раунда. До этого — Headhunter."],"6":["Überlebenswille","Survivor's Will","Воля к выживанию","Unter 50 % LP: jeder zweite eigene Treffer heilt 12 % maximaler LP und verursacht 40 % Zusatzschaden.","Below 50% HP: every second landed hit heals 12% max HP and adds 40% damage.","Ниже 50% ОЗ каждое второе попадание лечит 12% максимальных ОЗ и наносит ещё 40% урона."],"7":["Eine letzte Runde","One Last Round","Последний раунд","Überlebt einmal einen tödlichen direkten Treffer mit mindestens 30 % LP; die nächsten zwei Treffer verursachen 60 % Zusatzschaden.","Survives one lethal direct hit with at least 30% HP; next two hits deal 60% extra damage.","Один раз переживает смертельный прямой удар с минимум 30% ОЗ; два следующих попадания наносят ещё 60% урона."],"8":["Keine Kompromisse","No Compromise","Без компромиссов","Jeder zweite kritische Treffer verursacht 100 % Zusatzschaden und blockiert Spezialprocs für zwei Aktionen.","Every second crit adds 100% damage and suppresses special procs for two actions.","Каждый второй крит наносит ещё 100% и блокирует особые эффекты на два действия."],"10":["Meister der Gegenwehr","Master of the Counter","Мастер контратаки","Blockiert jeden dritten eingehenden Treffer vollständig und kontert mit 115 % Angriff.","Fully blocks every third incoming hit and counters for 115% attack.","Полностью блокирует каждый третий удар и контратакует на 115% атаки."],"12":["Der formlose Weg","The Formless Way","Путь без формы","Jeder dritte eingehende Treffer (unter 25 % LP jeder zweite): 75 % Schadensreduktion; nächster eigener Treffer +100 % Schaden.","Every third incoming hit (every second below 25% HP): 75% reduction; next landed hit +100% damage.","Каждый третий удар (ниже 25% ОЗ каждый второй): снижение урона на 75%; следующее попадание +100% урона."],"107":["Prüfung der Ehre","Trial of Honor","Испытание чести","Jeder vierte eigene Treffer: +140 % Schaden; unter 50 % LP jeder dritte.","Every fourth landed hit: +140% damage; every third below 50% HP.","Каждое четвёртое попадание: +140% урона; ниже 50% ОЗ каждое третье."],"117":["Psionische Resonanz","Psionic Resonance","Псионический резонанс","Jeder dritte Treffer: 60 % Zusatzschaden, zwei Aktionen ohne Spezialprocs und halbierte Heilung.","Every third hit: +60% damage, two actions without special procs and halved healing.","Каждое третье попадание: +60% урона, два действия без особых эффектов и лечение вдвое меньше."],"118":["Stase · Nicole","Stasis · Nicole","Стазис · Николь","Jeder dritte Treffer, unter 25 % LP jeder zweite: Stase für eine Aktion. Nach erfolgreicher Stase nächster Treffer +90 % Schaden.","Every third hit, every second below 25% HP: one action of stasis. After successful stasis next hit +90% damage.","Каждое третье попадание, ниже 25% ОЗ каждое второе: стазис на одно действие. После успешного стазиса следующий удар +90% урона."],"128":["Unendliche Rekonstruktion","Endless Reconstruction","Бесконечная реконструкция","Jeder dritte überlebte eingehende Treffer heilt 12 % maximaler LP; unter 30 % LP 18 %.","Every third survived incoming hit heals 12% max HP; below 30% HP, 18%.","Каждый третий пережитый удар лечит 12% максимальных ОЗ; ниже 30% ОЗ — 18%."]};
for(const [id,row] of Object.entries(KW_VIP_MECHANICS))KW_EPIC_LABELS['vip'+id]=row.slice(0,3);
// Shared by live combat and the NPC combat simulator. No recursive bonus procs.
function kwVipCount(x,key,n){x[key]=(x[key]||0)+1;if(x[key]<n)return false;x[key]=0;return true}
function kwVipGuard(a,b,damage,emit){
 const id=b.stats.vipMechanic,x=b.weaponFx;if(damage<=0||b.hp<=0)return damage;
 if(id===4&&kwVipCount(x,'vipGuard',b.hp<=b.stats.hp*.50?2:3)){let n=Math.floor(damage*.60);damage-=n;emit('vip4',0,-kwEpicDamage(a,n))}
 if(id===10&&kwVipCount(x,'vipGuard',3)){emit('vip10',0,-kwEpicDamage(a,b.stats.atk*1.15));return 0}
 if(id===12&&kwVipCount(x,'vipGuard',b.hp<=b.stats.hp*.25?2:3)){x.vipFlow=true;let n=Math.floor(damage*.75);damage-=n;emit('vip12',1,n)}
 if(id===7&&!x.vipStand&&damage>=b.hp){x.vipStand=true;x.vipStandBoost=2;const n=Math.max(1,Math.floor(b.stats.hp*.30)),before=b.hp;b.hp=Math.max(b.hp,n);damage=0;emit('vip7',1,b.hp-before)}
 return damage;
}
function kwVipStart(a,emit){
 if(a.stats.vipMechanic===2&&a.hp>0){const x=a.weaponFx,ratio=a.hp/a.stats.hp;let stage=ratio<=.30&&!(x.vipRebuilt&2)?2:ratio<=.65&&!(x.vipRebuilt&1)?1:0;if(stage){x.vipRebuilt=(x.vipRebuilt||0)|stage;for(const k of ['poison','fire','bleed'])delete x[k];emit('vip2',0,kwEpicHeal(a,a.stats.hp*(stage===2?.25:.15)))}}
}
function kwVipHit(a,b,damage,crit,turn,emit){
 const x=a.weaponFx,y=b.weaponFx,id=a.stats.vipMechanic;
 if(b.stats.vipMechanic===128&&b.hp>0&&kwVipCount(y,'vipRegen',3))emit('vip128',1,kwEpicHeal(b,b.stats.hp*(b.hp<=b.stats.hp*.30?.18:.12)));
 if(a.hp<=0||b.hp<=0||x.epicSilence?.turns)return;
 const extra=(n)=>{const v=kwEpicDamage(b,damage*n);if(v)emit('vip'+id,1,-v)};
 if(id===0&&kwVipCount(x,'vipHit',a.hp<=a.stats.hp*.50?2:3))extra(1.20);
 if(id===8&&crit&&kwVipCount(x,'vipCrit',2)){extra(1);if(b.hp>0)kwControlApply(b,'epicSilence',turn,2,emit)}
 if(id===6&&a.hp<=a.stats.hp*.50&&kwVipCount(x,'vipHit',2)){emit('vip6',0,kwEpicHeal(a,a.stats.hp*.12));extra(.40)}
 if(id===7&&x.vipStandBoost>0){x.vipStandBoost--;extra(.60)}
 if(id===12&&x.vipFlow){x.vipFlow=false;extra(1)}
 if(id===107&&kwVipCount(x,'vipHit',a.hp<=a.stats.hp*.50?3:4))extra(1.40);
 if(id===117&&kwVipCount(x,'vipHit',3)){extra(.60);if(b.hp>0){kwControlApply(b,'epicSilence',turn,2,emit);kwControlApply(b,'epicCurse',turn,2,emit);emit('vip117',1,0)}}
}
function kwEpicStart(a,b,turn,emit){kwVipStart(a,emit);
 const x=a.weaponFx,p=a.stats;
 if(a.hp>0&&p.epicCleanse&&[...KW_CONTROL_KEYS,'poison','fire'].some(id=>x[id]?.turns)&&kwEpicReady(x,'cleanseReady',turn,12)){
  for(const id of [...KW_CONTROL_KEYS,'poison','fire'])delete x[id];emit('epicCleanse',0,kwEpicHeal(a,p.hp*.10));
 }
 if(a.hp>0&&p.epicSanctuary&&!x.sanctuaryLeft&&a.hp<p.hp*.40&&kwEpicReady(x,'sanctuaryReady',turn,12))x.sanctuaryLeft=3;
 if(a.hp>0&&x.sanctuaryLeft>0){x.sanctuaryLeft--;emit('epicSanctuary',0,kwEpicHeal(a,p.hp*.08))}
 if(p.epicEntropy&&(x.poison?.turns||x.fire?.turns)&&kwEpicReady(x,'entropyReady',turn,8)){
  let n=0;for(const key of ['poison','fire']){const dot=x[key];if(dot?.turns){n+=dot.power*dot.turns;delete x[key]}}
  emit('epicEntropy',0,kwEpicHeal(a,Math.min(p.hp*.15,n)));
 }
 if(x.epicDebtQueue?.length){const n=x.epicDebtQueue.shift();emit('epicDebt',0,-kwEpicDamage(a,n))}
 if(x.epicEchoQueue?.length){const rest=[];for(const e of x.epicEchoQueue){if(turn>=e.turn){if(a.hp>0&&b.hp>0)emit('epicEcho',1,-kwEpicDamage(b,e.damage))}else rest.push(e)}x.epicEchoQueue=rest}
}
function kwEpicGuard(a,b,damage,turn,emit){
 if(damage<=0)return damage;const x=b.weaponFx,p=b.stats;
 damage=kwVipGuard(a,b,damage,emit);if(damage<=0)return 0;
 if(p.epicPhase&&kwEpicReady(x,'phaseReady',turn,8)){emit('epicPhase',1,0);return 0}
 if(p.epicMirror&&kwEpicReady(x,'mirrorReady',turn,8)){const n=Math.floor(damage*.35);damage-=n;emit('epicMirror',0,-kwEpicDamage(a,n))}
 if(p.epicDebt&&!x.epicDebtQueue?.length&&kwEpicReady(x,'debtReady',turn,6)){const n=Math.floor(damage*.45),q=Math.floor(n/3);damage-=n;x.epicDebtQueue=[q,q,n-2*q];emit('epicDebt',1,n)}
 return damage;
}
function kwEpicHit(a,b,damage,crit,turn,emit){
 if(damage<=0)return;const x=a.weaponFx,y=b.weaponFx,p=a.stats,q=b.stats;
 kwVipHit(a,b,damage,crit,turn,emit);
 // Rewind only surviving direct hits; death is handled by the separate revive system.
 if(b.hp>0&&b.hp<q.hp*.25&&q.epicRewind&&kwEpicReady(y,'rewindReady',turn,12))emit('epicRewind',1,kwEpicHeal(b,damage));
 if(b.hp>0&&q.epicSoul){y.soulHits=(y.soulHits||0)+1;y.soulDamage=(y.soulDamage||0)+damage;if(y.soulHits>=3){emit('epicSoul',1,kwEpicHeal(b,Math.min(q.hp*.25,y.soulDamage*.5)));y.soulHits=y.soulDamage=0}}
 if(a.hp>0&&b.hp>0&&q.epicChain){y.chainHits=(y.chainHits||0)+1;if(y.chainHits>=3){y.chainHits=0;emit('epicChain',0,-kwEpicDamage(a,q.atk*.75))}}
 if(a.hp<=0||b.hp<=0||x.epicSilence?.turns)return;
 if(p.isaacStasis){if(p.vipMechanic===118&&x.isaacFollow){x.isaacFollow=false;const n=kwEpicDamage(b,damage*.90);if(n)emit('vip118',1,-n)}x.isaacHits=(x.isaacHits||0)+1;if(x.isaacHits>=(p.vipMechanic===118&&a.hp<=p.hp*.25?2:3)){x.isaacHits=0;if(kwControlApply(b,'epicFreeze',turn,1,emit)){if(p.vipMechanic===118)x.isaacFollow=true;emit('isaacStasis',1,0)}}}
 if(p.wickRage&&(x.wickRageActive||a.hp<=p.hp*.25)){x.wickRageActive=true;if(kwEpicReady(x,'wickRageReady',turn,2)){const overdrive=p.vipMechanic===5&&x.wickOverdrive;const hits=overdrive?6:p.vipMechanic===5?3:2;if(overdrive){x.wickOverdrive=false;emit('wickOverdrive',0,0)}for(let j=0;j<hits&&b.hp>0;j++){const n=kwEpicDamage(b,damage*(p.vipMechanic===5?.55:.50));if(n)emit('wickRage',1,-n)}}}
 else if(p.headHunter){x.headHunterHits=Math.min(4,(x.headHunterHits||0)+1);x.headHunterCrits=crit?Math.min(2,(x.headHunterCrits||0)+1):0;if((x.headHunterHits>=4||x.headHunterCrits>=2)&&kwEpicReady(x,'headHunterReady',turn,4)){x.headHunterHits=x.headHunterCrits=0;for(let j=0;j<2&&b.hp>0;j++){const n=kwEpicDamage(b,damage*.35);if(n)emit('headHunter',1,-n)}}}
 if(p.epicPrayer){x.prayerHits=(x.prayerHits||0)+1;if(x.prayerHits>=3){x.prayerHits=0;emit('epicPrayer',0,kwEpicHeal(a,p.hp*.08))}}
 if(p.epicFreeze){x.freezeHits=(x.freezeHits||0)+1;if(x.freezeHits>=4){x.freezeHits=0;kwControlApply(b,'epicFreeze',turn,1,emit)}}
 if(p.epicStun&&crit){x.stunCrits=(x.stunCrits||0)+1;if(x.stunCrits>=3){x.stunCrits=0;kwControlApply(b,'epicStun',turn,1,emit)}}
 if(p.epicSlow){x.slowHits=(x.slowHits||0)+1;if(x.slowHits>=3){x.slowHits=0;if(kwEpicReady(x,'slowReady',turn,8))kwControlApply(b,'epicSlow',turn,2,emit)}}
 if(p.epicSilence&&crit&&kwEpicReady(x,'silenceReady',turn,8))kwControlApply(b,'epicSilence',turn,1,emit);
 if(p.epicCurse){x.curseHits=(x.curseHits||0)+1;if(x.curseHits>=3){x.curseHits=0;if(kwEpicReady(x,'curseReady',turn,8))kwControlApply(b,'epicCurse',turn,3,emit)}}
 if(p.epicEcho){x.echoHits=(x.echoHits||0)+1;if(x.echoHits>=4){x.echoHits=0;(x.epicEchoQueue??=[]).push({turn:turn+4,damage:Math.round(damage*.65)});emit('epicEcho',0,0)}}
 if(p.epicReactor){x.reactorHits=(x.reactorHits||0)+1;if(x.reactorHits>=4){x.reactorHits=0;emit('epicReactor',1,-kwEpicDamage(b,Math.min(q.hp*.12,p.atk*1.5)))}}
 if(b.hp>0&&p.epicFate){if(x.fateMark){x.fateMark=false;emit('epicFate',1,-kwEpicDamage(b,damage*.5))}else if(crit&&kwEpicReady(x,'fateReady',turn,5)){x.fateMark=true;emit('epicFate',1,0)}}
}
// Enemy-only passives shared by live PvE and the headless simulation.
function kwPveFoeHeal(b,n,fx,emit=()=>{},kind='heal'){
 if(b.e<=0)return 0;
 const amount=Math.max(0,Math.min(b.eh-b.e,Math.floor((n||0)*kwHealingFactor(fx))));
 b.e+=amount;if(amount)emit(kind,false,amount);return amount;
}
function kwPveFoeTurnStart(b,player,fx,emit=()=>{}){
 const e=b.effects;
 if(player&&e.playerBleed&&b.h>0){const n=Math.min(b.h,b.playerBleedDamage||0);b.h-=n;e.playerBleed--;if(n)emit('bleed',true,n)}
 if(!player&&b.e>0)kwPveFoeHeal(b,b.foe.hp*(b.foe.pctRegen||0),fx,emit,'regen');
}
function kwPveFoeAttackFactor(b,player){return player?(b.effects.playerWeaken?.85:1)*(b.o?.vip&&b.redGuard?.interference ? .75 : 1):(b.effects.foeFury?1.12:1)}
function kwPveFoeDecay(b,player){const k=player?'playerWeaken':'foeFury';b.effects[k]=Math.max(0,(b.effects[k]||0)-1);if(player&&b.redGuard?.interference&&b.redGuard.turn!==b.turn)b.redGuard.interference--}
function kwPveFoePassives(b,player,damage,crit,fx,random=Math.random,emit=()=>{}){
 const f=b.foe,e=b.effects;if(damage<=0||b.e<=0)return;
 const roll=k=>f[k]>0&&random()<f[k];
 if(player){
  kwPveFoeHeal(b,damage*(f.pctRecoup||0),fx,emit,'recoup');
  if(b.h>0&&roll('pctCounter')){const n=Math.min(b.h,Math.max(1,Math.round(f.atk*.5*(1-reduction(b.p.def,b.o.l)))));b.h-=n;if(n)emit('counter',false,n);kwPveFoeHeal(b,n*(f.pctLeech||0),fx,emit,'leech')}
 }else{
  kwPveFoeHeal(b,damage*(f.pctLeech||0),fx,emit,'leech');
  if(b.h>0&&roll('pctBleed')){e.playerBleed=2;b.playerBleedDamage=Math.max(1,Math.floor(damage*.15));emit('bleed',true,0)}
  if(b.h>0&&roll('pctWeaken')){e.playerWeaken=2;emit('weaken',true,0)}
  if(crit&&roll('pctFury')){e.foeFury=2;emit('fury',false,0)}
 }
}
// Dembe remains until the encounter ends. Finite charges, one rescue, no recursive procs.
const KW_DEMBE_SUPPORT={charges:5,threshold:.70,absorb:.65,counter:.85,finalCounter:1.15,rescueFloor:.12,disruption:.25};
function kwRedGuard(b,player,damage,emit=()=>{},crit=false,target={}){
 if(!player||!b.foe.redGuard||b.e<=0||b.h<=0||damage<=0)return damage;
 const vip=!!b.o.vip,k=KW_DEMBE_SUPPORT;let g=b.redGuard;
 if(vip&&!g){const q=b.redPressure??={last:-99,streak:0};q.streak=crit?(b.turn-q.last<=2?q.streak+1:1):0;q.last=b.turn;
  if(b.e-damage<=b.eh*k.threshold||q.streak>=2||target.epicFreeze?.turns||target.epicStun?.turns){g=b.redGuard={left:k.charges,turn:-1,pending:false,hits:0,rescue:false,interference:0,state:'arrive'};emit('arrive',0)}
 }else if(!g&&b.e-damage<=b.eh*.60){g=b.redGuard={left:3,turn:-1,pending:false,state:'arrive'};emit('arrive',0)}
 if(!g||g.turn===b.turn)return damage;
 if(g.left>0){
  const absorb=Math.floor(damage*(vip?k.absorb:.40));if(!absorb)return damage;
  g.left--;g.turn=b.turn;g.pending=true;g.state='shield';g.counterFactor=vip?(g.left===0?k.finalCounter:k.counter):.50;
  emit('shield',absorb);return damage-absorb;
 }
 if(!vip)return damage;
 g.hits=(g.hits||0)+1;
 if(!g.rescue&&damage>=b.e){g.rescue=true;g.turn=b.turn;g.state='rescue';g.pending=false;
  const floor=Math.max(1,Math.ceil(b.eh*k.rescueFloor));const healed=Math.max(0,floor-b.e);b.e+=healed;
  const remaining=Math.max(0,b.e-floor);const prevented=Math.max(0,damage-remaining);g.interference=1;emit('rescue',prevented);return remaining;
 }
 if(g.hits%3===0){const absorb=Math.floor(damage*k.disruption);g.turn=b.turn;g.pending=true;g.counterFactor=.55;g.state='support';emit('support',absorb);return damage-absorb}
 return damage;
}
function kwRedCounter(b,emit=()=>{}){
 const g=b.redGuard;if(!g?.pending||g.turn!==b.turn)return 0;g.pending=false;
 if(b.e<=0||b.h<=0)return 0;
 const n=Math.min(b.h,Math.max(1,Math.round(b.foe.atk*(g.counterFactor??.50)*(1-reduction(b.p.def,b.o.l)))));b.h-=n;
 if(b.o.vip&&g.state==='shield'&&g.left===0){g.state='last';g.interference=1;emit('counter',n);emit('last',0)}
 else{g.state=g.state==='support'?'support':'counter';emit('counter',n);if(!b.o.vip&&g.left===0)emit('leave',0)}
 return n;
}
function kwRedGuardEmit(b,event,n){
 const L=hubLabel,dembe='Dembe';
 if(event==='arrive'){
  kwBattleCue(b,'epic',false,0,'redArrival');
  const pair=b.o.vip?kwVipDuet(b):[L('Dembe, wie es scheint, muss ich das Abendessen verschieben.','Dembe, it appears I will have to postpone dinner.','Дембе, похоже, ужин придётся отложить.'),L('Ich hatte reserviert, Raymond.','I made a reservation, Raymond.','Я забронировал столик, Реймонд.')];kwRedSpeech(b,b.o.enemy,pair[0],false);kwRedSpeech(b,dembe,pair[1],true);
 }else if(event==='shield'){
  if(b.o.vip)kwVipEvent(b,'ability');kwBattleCue(b,'ward',false,0,b.o.vip?'dembeShield':'holy',n);
  battleLog(b,L('Dembe · Loyalität ohne Grenzen','Dembe · Loyalty without limits','Дембе · Безграничная верность')+' · '+L('Absorbiert: ','Absorbed: ','Поглощено: ')+num(n),'buff');
 }else if(event==='counter'){
  kwBattleCue(b,'counter',false,(b.hit?.travel??0)+70,b.o.vip?'dembeCounter':'holy',n);
  battleLog(b,L('Dembe · Gegenangriff','Dembe · Counterattack','Дембе · Контратака')+' · '+num(n)+' '+L('Schaden','damage','урона'),'counter');
 }else if(event==='last'||event==='rescue'){
  const rescue=event==='rescue';kwVipEvent(b,'ability');kwBattleCue(b,'epic',false,0,rescue?'dembeRescue':'dembeLast');
  const pair=kwVipDuet(b,rescue?'rescue':'last');kwRedSpeech(b,b.o.enemy,pair[0],false);kwRedSpeech(b,dembe,pair[1],true);
  battleLog(b,L('Dembe · Loyalität bis zum Ende','Dembe · Loyalty until the end','Дембе · Верность до конца')+(rescue?' · '+L('Rettung','Rescue','Спасение')+' · '+num(n):' · '+L('Letzte Schildladung','Final shield charge','Последний заряд щита')),'buff');
  battleLog(b,L('Dembe · Ruhiger Eingriff: nächster Spielerangriff −25 %','Dembe · Quiet intervention: next player attack −25%','Дембе · Следующая атака игрока −25%'),'debuff');
 }else if(event==='support'){
  kwVipEvent(b,'ability');kwBattleCue(b,'ward',false,0,'dembeShield',n);
  battleLog(b,L('Dembe · Stellung halten','Dembe · Hold the line','Дембе · Держать позицию')+' · '+num(n),'buff');
 }else if(event==='leave')kwRedSpeech(b,dembe,L('Das war unnötig, Raymond.','That was unnecessary, Raymond.','Это было лишним, Реймонд.'),true);
}
function kwRedGuardMarkup(b,player){
 const g=b.redGuard,vip=!!b.o.vip;if(player||!b.running||!g||(!vip&&!g.left&&g.turn<b.turn-1))return '';
 const L=hubLabel,art=enemyArt(KW47_FOE_START+KW_ACTION26_START+4);
 const active=g.turn>=b.turn-1,state=active?g.state:g.left?'shield':'standby',max=vip?5:3;
 const status=state==='rescue'?L('Loyalität','Loyalty','Верность'):state==='last'?L('Letzte Wache','Last guard','Последний страж'):state==='counter'?L('Konter','Counter','Контратака'):state==='support'?L('Eingriff','Intervention','Вмешательство'):g.left?L('Schutz','Guard','Защита'):L('Wache','Watch','Дозор');
 return '<div class="kwRedCompanion'+(active?' kwRedCompanionPulse':'')+(vip?' kwRedCompanionVIP':'')+'" data-support-state="'+state+'" role="status" aria-label="'+logEscape('Dembe · '+status)+'"><div class="kwDembeArt"><img alt="Dembe Zuma" src="'+art+'"><span class="kwDembeRole">SUPPORT</span></div><span class="kwRedCompanionName">Dembe · '+logEscape(status)+'</span><div class="kwRedCompanionCharges" aria-label="'+g.left+'/'+max+'">'+Array.from({length:max},(_,i)=>'<i class="'+(i<g.left?'on':'')+'"></i>').join('')+(vip?'<i class="kwDembeRescue'+(!g.rescue?' on':'')+'" title="'+logEscape(L('Letzte Rettung','Last rescue','Последнее спасение'))+'"></i>':'')+'</div>'+'</div>';
}
function kwPveFoeSurvival(b,player,damage,target){
 if(player&&b.foe.shrineSurvival&&!b.foe.shrineRevive&&!target.shrineSurvivalUsed&&damage>=b.e&&b.e>0){target.shrineSurvivalUsed=true;return Math.max(0,b.e-1)}return damage;
}

// Dynamic VIP encounters: one event per battle; John is the first data-driven configuration.
const KW_VIP_DYNAMIC={5:{trigger:[3,5],continental:.25,swap:.20,overdrive:.15,guests:[4,3],guestChance:.50,guestHp:.18,guestAtk:.55,guestDef:.65}};
const KW_VIP_DYNAMIC_LABELS={continental:['Continental Ground','Continental Ground','Территория Континенталя'],swap:['Tag-Team Intervention','Tag-Team Intervention','Командное вмешательство'],overdrive:['Talent Overdrive','Talent Overdrive','Перегрузка таланта'],returning:['VIP kehrt zurück','VIP returns','VIP возвращается'],guestDefeated:['Unterstützung ausgeschaltet','Support defeated','Поддержка побеждена']};
KW_EPIC_LABELS.wickOverdrive=KW_VIP_DYNAMIC_LABELS.overdrive;
function kwVipDynamicRestore(b,fx){
 const d=b.vipDynamic,old=d?.saved;if(!old)return;
 b.foe=old.foe;b.e=old.e;b.eh=old.eh;b.phase=old.phase;b.special=old.special;b.enemyWeapon=old.weapon;fx[1]=old.fx;
 for(const k of ['bleed','weaken','foeFury']){if(old.effects[k]===undefined)delete b.effects[k];else b.effects[k]=old.effects[k]}
 b.bleedDamage=old.bleedDamage;d.saved=null;d.guest=null;
}
function kwVipDynamicGuest(b,fx,d,cfg,random){
 const id=cfg.guests[Math.min(cfg.guests.length-1,Math.floor(random()*cfg.guests.length))],f=b.foe,hp=Math.max(1,Math.round(b.eh*cfg.guestHp));
 d.saved={foe:f,e:b.e,eh:b.eh,phase:b.phase,special:b.special,weapon:b.enemyWeapon,fx:fx[1],effects:{bleed:b.effects.bleed,weaken:b.effects.weaken,foeFury:b.effects.foeFury},bleedDamage:b.bleedDamage};
 d.guest=id;b.foe={hp,atk:Math.max(1,Math.round(f.atk*cfg.guestAtk)),def:Math.max(0,Math.round(f.def*cfg.guestDef)),crit:Math.min(.20,f.crit||0),dodge:Math.min(.10,f.dodge||0),weaponClass:f.weaponClass,a:[0,0,0,0,0]};
 b.e=b.eh=hp;b.phase=0;b.special=false;fx[1]={};delete b.effects.bleed;delete b.effects.weaken;delete b.effects.foeFury;b.bleedDamage=0;
}
function kwVipDynamicBefore(b,fx,random=Math.random,emit=()=>{}){
 const cfg=b.o?.vip&&KW_VIP_DYNAMIC[b.o.vipId];if(!cfg||b.h<=0||b.e<=0)return false;
 const d=b.vipDynamic??={trigger:cfg.trigger[0]+Math.floor(random()*(cfg.trigger[1]-cfg.trigger[0]+1)),rolled:false,active:null,guest:null};
 if(!d.rolled&&b.turn%2===0&&b.turn>=d.trigger*2){
  d.rolled=true;const roll=random();let kind=roll<cfg.continental?'continental':roll<cfg.continental+cfg.swap?'swap':roll<cfg.continental+cfg.swap+cfg.overdrive?'overdrive':null;
  if(kind==='overdrive'){fx[1].wickOverdrive=true;d.selected=kind;d.started=b.turn;emit(kind,d);}
  else if(kind){d.selected=d.active=kind;d.started=b.turn;d.end=b.turn+(kind==='continental'?10:2*(3+Math.floor(random()*3)));if(kind==='swap'||random()<cfg.guestChance)kwVipDynamicGuest(b,fx,d,cfg,random);emit(kind,d);}
 }
 return d.active==='continental'&&d.guest===null;
}
function kwVipDynamicAfter(b,fx,emit=()=>{}){
 const d=b.vipDynamic;if(!d?.active)return;
 if(d.guest!==null&&(b.e<=0||b.h<=0||b.turn>=d.end)){
  const defeated=b.e<=0;kwVipDynamicRestore(b,fx);if(defeated)emit('guestDefeated',d);
  if(d.active==='swap'||b.h<=0||b.turn>=d.end){d.active=null;d.changed=b.turn;emit('returning',d);}
 }
 if(d.active&&(b.turn>=d.end||b.h<=0)){kwVipDynamicRestore(b,fx);d.active=null;d.changed=b.turn;emit('returning',d);}
}
function kwVipDynamicName(b){const id=b.vipDynamic?.guest;return id==null?b.o.enemy:hubLabel(...KW_VIP_IDENTITY[id].slice(0,3))}
function kwVipDynamicPortrait(b){const id=b.vipDynamic?.guest;return id==null?battlePortrait(b.o):enemyArt(KW47_FOE_START+KW_ACTION26_START+id)}
function kwVipDynamicEmit(b,key,d){
 const title=hubLabel(...KW_VIP_DYNAMIC_LABELS[key]);const extra=(key==='continental'||key==='swap')&&d.guest!==null?' · '+kwVipDynamicName(b):'';
 battleLog(b,title+extra,'warning');kwBattleCue(b,'phase',false,0,key==='continental'?'armor':'rage');
 if(typeof kwVipExchange==='function')kwVipExchange(b,key);
}
const KW_VIP_EVENT_ART=Object.freeze({continental:'./assets/vip/continental-card.webp?v=53d7116c',overdrive:'./assets/vip/overdrive-card.webp?v=9723997a',rage:'./assets/vip/rage-card.webp?v=4638db0f'});
const KW_VIP_SCENE_ART=Object.freeze({continental:'./assets/vip/continental-scene.webp?v=90328138',rage:'./assets/vip/rage-scene.webp?v=936ddeb8',overdrive:'./assets/vip/rage-scene.webp?v=936ddeb8'});
function kwVipScene(b){
 if(!b.running||b.o?.vipId!==5||!b.o.vip||skippingBattle)return '';
 if(b.vipDynamic?.active==='continental')return 'continental';
 if(b.vipDynamic?.active==='swap')return 'swap';
 if(b.vipDynamic?.selected==='overdrive'&&kwBattleWeaponFx(b)[1].wickOverdrive)return 'overdrive';
 return b.phase===2?'rage':'';
}
function kwVipVisualState(b,now=performance.now()){
 const kind=kwVipScene(b);if(!kind){b.vipSceneVisual=null;return null}
 if(b.vipSceneVisual?.kind!==kind){const serial=(b.vipVisualSerial||0)+1;b.vipVisualSerial=serial;const seen=b.vipVisualSeen??={};const repeat=!!seen[kind]||(kind==='rage'&&!!seen.overdrive);seen[kind]=true;b.vipSceneVisual={kind,token:kwFxEncounter(b)+':'+serial,duration:fast?2100:3400,deadline:repeat?now:now+7000,ready:false};}
 return b.vipSceneVisual;
}
// A presentation-only hold, no turns, damage, RNG draws or resource changes.
function kwVipCinematicGate(b,now=performance.now()){
 const v=kwVipVisualState(b,now);return !!v&&now<v.deadline;
}
function kwVipVisualReady(token){
 const v=battle?.vipSceneVisual;if(!battle?.running||skippingBattle||!v||v.token!==token||v.ready||performance.now()>=v.deadline)return false;
 v.ready=true;v.deadline=performance.now()+v.duration+150;return true;
}
function kwVipDynamicMarkup(b){
 const v=kwVipVisualState(b);if(!v)return '';
 const kind=v.kind,d=b.vipDynamic||{},scene=KW_VIP_SCENE_ART[kind],image=KW_VIP_EVENT_ART[kind];
 const backdrop=scene?'<div class="kwVipSceneBackdrop" aria-hidden="true"><img src="'+scene+'" alt="" decoding="async"></div>':'';
 if(performance.now()>=v.deadline)return backdrop;
 const left=Math.ceil(Math.max(0,(d.end||0)-b.turn)/2),title=kind==='rage'?hubLabel('Baba Yaga · Rage Mode','Baba Yaga · Rage Mode','Баба-яга · Ярость'):hubLabel(...KW_VIP_DYNAMIC_LABELS[kind]);
 const hint=kind==='continental'?hubLabel('Immunität','Immunity','Иммунитет')+' · '+left+' '+hubLabel('Runden','rounds','раундов'):kind==='swap'?hubLabel('Temporäre Unterstützung','Temporary support','Временная поддержка')+' · '+left+' '+hubLabel('Runden','rounds','раундов'):kind==='overdrive'?hubLabel('Nächster Rage-Proc: 6 Treffer','Next rage proc: 6 hits','Следующая ярость: 6 ударов'):hubLabel('Die letzte Rechnung','The last debt','Последний долг');
 const banner=image?'<img class="kwVipEventArt" src="'+image+'" alt="'+logEscape(title)+'" decoding="async">':'<div class="kwVipSwapCard"><span class="kwVipSwapMark" aria-hidden="true">⇄</span><b>TAG TEAM</b><strong>'+logEscape(kwVipDynamicName(b).split(' – ')[0])+'</strong></div>';
 return backdrop+'<div class="kwVipEventLayer" hidden data-kw-vip-kind="'+kind+'" data-kw-vip-cinematic="'+v.token+'" data-kw-vip-duration="'+v.duration+'" style="position:absolute;inset:0;pointer-events:none" aria-live="polite"><div class="kwVipEventFlash" aria-hidden="true"></div><div class="kwVipEventRing" aria-hidden="true"></div><div class="kwVipEventBanner" role="status" aria-label="'+logEscape(title)+'">'+banner+'<div class="kwVipEventSubtitle">'+logEscape(hint)+'</div></div></div>';
}

function fightDecay(b,k){b.effects[k]=Math.max(0,(b.effects[k]||0)-1);}
function healBattle(b,amount,label,kind='heal',delay=b.hit?.travel??0){if(b.h<=0)return 0;let n=Math.max(0,Math.min(b.p.hp-b.h,Math.floor(amount*(b.effects.wound?.65:1)*kwHealingFactor(kwBattleWeaponFx(b)[0]))));if(n){b.h+=n;b.healed+=n;b.healPop=n;kwBattleCue(b,kind,true,delay,kind==='leech'?'leech':'',n);battleLog(b,label+': +'+num(n)+' LP','healing');if(!parent.kwCombatFX)AudioGame.fx('heal')}return n}
function procBattle(b,player,damage,crit){let p=b.p,e=b.effects;
 if(player){healBattle(b,damage*p.pctLeech,hubLabel('Lebensraub','Life leech','Вампиризм'),'leech');if(b.e>0){if(Math.random()<p.pctBleed){fightEffect(b,'bleed',2);b.bleedDamage=Math.max(1,Math.floor(damage*.15));kwBattleCue(b,'proc',false,b.hit?.travel??0,'bleed');battleLog(b,hubLabel('Gegner blutet (2 Runden)','Enemy bleeds (2 rounds)','Кровотечение врага (2 раунда)'),'debuff')}if(Math.random()<p.pctWeaken){fightEffect(b,'weaken',2);kwBattleCue(b,'proc',false,b.hit?.travel??0,'weaken');battleLog(b,hubLabel('Gegner geschwächt: −15 % Schaden (2 Angriffe)','Enemy weakened: −15% damage (2 attacks)','Враг ослаблен: −15% урона (2 атаки)'),'debuff')}}if(crit&&Math.random()<p.pctFury){fightEffect(b,'fury',2);kwBattleCue(b,'proc',true,b.hit?.travel??0,'fury');battleLog(b,hubLabel('Krit-Rausch: +12 % Schaden (2 Angriffe)','Crit frenzy: +12% damage (2 attacks)','Критический раж: +12% урона (2 атаки)'),'buff')}}
 else if(b.h>0){healBattle(b,damage*p.pctRecoup,hubLabel('Schadensrückgewinnung','Damage recovery','Возмещение урона'),'recoup');if(b.e>0&&Math.random()<p.pctCounter){let n=Math.min(b.e,Math.max(1,Math.round(p.atk*.5*(1-reduction(b.foe.def*(b.phase===1?1.35:1),b.o.l)))));b.e-=n;kwBattleCue(b,'counter',true,(b.hit?.travel??0)+35,'',n);battleLog(b,hubLabel('Konterattacke','Counterattack','Контратака')+': '+num(n)+hubLabel(' Schaden',' damage',' урона'),'counter');if(!parent.kwCombatFX)AudioGame.fx('counter',(b.hit?.travel??0)/1000+.085);healBattle(b,n*p.pctLeech,hubLabel('Lebensraub (Konter)','Life leech (counter)','Вампиризм (контратака)'),'leech',(b.hit?.travel??0)+100)}}
}
function kwPveFoeEmit(b,kind,player,value){
 const labels={bleed:['Blutung','Bleed','Кровотечение'],weaken:['Schwächung','Weaken','Ослабление'],fury:['Krit-Rausch','Critical frenzy','Критический раж'],regen:['Regeneration','Regeneration','Регенерация'],recoup:['Schadensrückgewinnung','Damage recovery','Возмещение урона'],leech:['Lebensraub','Life leech','Вампиризм'],counter:['Konterattacke','Counterattack','Контратака'],heal:['Heilung','Healing','Лечение']};
 const heal=['regen','recoup','leech','heal'].includes(kind),label=hubLabel(...labels[kind]);
 const procKind=['bleed','weaken','fury'].includes(kind);
 if(kind==='heal')kwBattleCue(b,'heal',player,b.hit?.travel??0,'holy',value);
 else kwBattleCue(b,procKind?(kind==='bleed'&&value?'dot':'proc'):kind,player,b.hit?.travel??0,procKind?kind:kind==='leech'?'leech':'',value);
 if(!player&&heal&&value)b.foeHealPop=(b.foeHealPop||0)+value;
 battleLog(b,(player?profileName():b.o.enemy)+' · '+label+(value?' '+(heal?'+':'−')+num(value)+(heal?' LP':hubLabel(' Schaden',' damage',' урона')):''),heal?'healing':kind==='fury'?'buff':kind==='counter'?'counter':'debuff');
}
function kwEnemyProfileLabels(f){
 if(!f.enemyTraits)return [];
 const names={armor:['Gepanzert','Armored','Бронированный'],dodge:['Flink','Elusive','Ловкий'],regen:['Regeneration','Regeneration','Регенерация'],counter:['Konter','Counter','Контратака'],fury:['Krit-Rausch','Critical frenzy','Критический раж'],recoup:['Schadensrückgewinnung','Damage recovery','Возмещение урона']};
 const labels=f.enemyTraits.map(k=>names[k]?hubLabel(...names[k]):kwWeaponEffectsLabel(k));
 if(f.vipMechanic!==undefined&&KW_VIP_MECHANICS[f.vipMechanic])labels.push(hubLabel(...KW_VIP_MECHANICS[f.vipMechanic].slice(0,3)));if(f.headHunter)labels.push('Headhunter');if(f.wickRage)labels.push(hubLabel(...KW_EPIC_LABELS.wickRage));if(f.isaacStasis)labels.push(hubLabel(...KW_EPIC_LABELS.isaacStasis));if(f.redGuard)labels.push(hubLabel('Dembe · Loyalität ohne Grenzen','Dembe · Loyalty without limits','Дембе · Безграничная верность'));if(f.enemySet)labels.push(hubLabel(...SET47[f.enemySet.index].n)+' '+f.enemySet.pieces+'/6');
 if(f.enemyEnchant!==undefined)labels.push('✦ '+hubLabel(...ENCHANT47[f.enemyEnchant].n));
 return labels;
}
function kwEnemyProfileLog(b){const labels=kwEnemyProfileLabels(b.foe);if(b.o.eliteRank)battleLog(b,hubLabel('Elite-Stufe','Elite stage','Элитный этап')+' '+b.o.eliteRank+'/10','warning');if(labels.length)battleLog(b,hubLabel('Gegnerfähigkeiten','Enemy abilities','Способности врага')+': '+labels.join(' · '),'system')}
// Read-only inspection uses the current encounter and never changes its combat state.
var kwBattleInspection=null;
function kwBattleInspectSlow(b=battle){return !!b?.running&&kwBattleInspection?.battle===b}
function kwBattleInspectInterval(b=battle){return kwBattleInspectSlow(b)?Math.max(3375,gmBattleInterval(3375)):gmBattleInterval(fast?225:675)}
function kwBattleInspectTimer(){if(battle?.running&&!skippingBattle){clearInterval(timer);timer=setInterval(tick,kwBattleInspectInterval())}}
function kwBattleInspectClose(){
 if(!kwBattleInspection)return false;
 const current=kwBattleInspection.battle;kwBattleInspection=null;
 if(battle===current&&current.running){kwBattleInspectTimer();return true}return false;
}
function kwBattleInspectLive(b,player){
 const p=player?b.p:b.foe,hp=player?b.h:b.e,L=hubLabel,fx=kwBattleEffects(b,player);
 const active=fx.map(({id,turns})=>{const e=KW_BATTLE_EFFECTS[id];return '<div class="kwCombatInspectEffect">'+kwEffectIcon(id)+'<span>'+logEscape(L(...e.n))+(kwEffectRemaining(id,turns)?' · '+logEscape(kwEffectRemaining(id,turns)):'')+'<small>'+logEscape(L(...e.d))+'</small></span></div>'}).join('');
 return '<div class="row"><b>'+L('Lebenspunkte','Health','Здоровье')+'</b><b>'+fmt(hp)+' / '+fmt(p.hp)+'</b></div><div class="bar"><i style="width:'+Math.max(0,Math.min(100,100*hp/p.hp))+'%"></i></div><small>'+L('Aktion','Action','Действие')+' '+b.turn+' · '+(b.running?L('Zeitlupe · ×0,2','Slow motion · ×0.2','Замедление · ×0,2'):L('Kampf beendet','Combat finished','Бой завершён'))+'</small><h3>'+L('Aktive Effekte','Active effects','Активные эффекты')+'</h3>'+(active||'<small>'+L('Keine aktiven Effekte','No active effects','Нет активных эффектов')+'</small>');
}
function kwBattleInspectGear(b,player){
 const L=hubLabel,p=player?b.p:b.foe,q=player?s:(b.o.rival?.inspection||p.equipment),rows=[];
 if(q&&Array.isArray(q.eq)){
  const counts=new Map();
  for(const it of q.eq.filter(Boolean)){if(set47(it))counts.set(it.set47,(counts.get(it.set47)||0)+1);const wick=typeof kwWickEffectText==='function'?kwWickEffectText(it):'';if(wick)rows.push('<small>'+logEscape(name(it))+' · '+logEscape(wick)+'</small>');const e=enchant47(it);if(e)rows.push('<small>'+logEscape(name(it))+' · '+logEscape(L(...e.n))+' · '+logEscape(enchantDescription47(e))+'</small>')}
  for(const [index,count] of counts){const set=SET47[index];rows.push('<b>'+logEscape(L(...set.n))+' · '+count+'/6</b>'+set.b.map(([k,v],i)=>'<small>'+(i+2)+' '+L('Teile','pieces','части')+' · '+logEscape(bonus47Label(k,v))+(count>=i+2?' ✓':'')+'</small>').join(''))}
  return '<div class="kwInspectGearGrid">'+kwRankGearMarkup(q)+'</div>'+rows.join('');
 }
 return '<small>'+L('Keine Ausrüstung gespeichert','No equipment recorded','Экипировка не сохранена')+'</small>';
}
function kwBattleInspectMarkup(b,player){
 const p=player?b.p:b.foe,L=hubLabel,level=player?(b.playerLevel??s.level):b.o.l,label=player?profileName():kwVipDynamicName(b),art=player?profileArt():kwVipDynamicPortrait(b);
 const metrics=[[L('Angriff','Attack','Атака'),p.atk],[L('Max. LP','Max HP','Макс. ОЗ'),p.hp],[L('Rüstung','Armor','Броня'),p.def],[L('Kritchance','Crit chance','Шанс крита'),Math.round((p.crit||0)*1000)/10+'%'],[L('Ausweichen','Dodge','Уклонение'),Math.round((p.dodge||0)*1000)/10+'%']];
 const passives=combatMods.filter(m=>Number(p[m[0]])>0).map(m=>'<div class="row"><small>'+logEscape(L(...m.slice(1,4)))+'</small><b>'+Math.round(p[m[0]]*10000)/100+'%</b></div>').join('');
 const traits=!player?kwEnemyProfileLabels(p):[];if(!player&&p.vipMechanic!==undefined&&KW_VIP_MECHANICS[p.vipMechanic])traits.push(L(...KW_VIP_MECHANICS[p.vipMechanic].slice(3,6)));if(!player&&p.redGuard&&!b.o.vip)traits.push(L('Unter 60 % LP: Dembe schützt drei Treffer (−40 %) und kontert mit 50 % Angriff. Einmal pro Kampf.','At 60% HP: Dembe shields three hits (−40%) and counters for 50% attack. Once per fight.','При 60% ОЗ: Дэмбе защищает от трёх попаданий (−40%) и контратакует на 50% атаки. Раз за бой.'));
 return '<div class="sheet kwInspectSheet kwCombatInspectSheet" role="dialog" aria-modal="true"><div class="row"><b>'+L('Kampfinspektion','Combat inspection','Осмотр бойца')+'</b><button class="close" onclick="closeItem()">×</button></div><div class="kwInspectHead"><img src="'+art+'" alt=""><div><h3>'+logEscape(label)+'</h3><b class="gold">Lv '+fmt(level)+'</b></div></div><div id="kwCombatInspectLive">'+kwBattleInspectLive(b,player)+'</div><div class="kwInspectMetrics">'+metrics.map(([k,v])=>'<div><small>'+logEscape(k)+'</small><b>'+logEscape(typeof v==='number'?fmt(v):v)+'</b></div>').join('')+'</div>'+(Array.isArray(p.a)?'<div class="kwInspectStats">'+attrs.map((n,i)=>'<div class="row"><small>'+logEscape(n)+'</small><b>'+fmt(p.a[i]||0)+'</b></div>').join('')+'</div>':'')+'<h3>'+L('Passive Boni','Passive bonuses','Пассивные бонусы')+'</h3>'+(traits.length?'<small>'+logEscape(traits.join(' · '))+'</small>':'')+(passives||'<small>—</small>')+'<h3>'+L('Ausrüstung','Equipment','Экипировка')+'</h3>'+kwBattleInspectGear(b,player)+'<button class="primary" onclick="closeItem()">'+L('Schließen','Close','Закрыть')+'</button></div>';
}
function kwBattleInspectOpen(player){
 if(!battle||page!=='Kampf'||skippingBattle)return false;
 const b=battle,already=kwBattleInspectSlow(b);
 kwBattleInspection={battle:b,opponent:b.o,player:!!player};
 $('modal').hidden=false;$('modal').innerHTML=kwBattleInspectMarkup(b,!!player);
 if(b.running&&!already)kwBattleInspectTimer();render();return true;
}
function kwBattleInspectSync(){
 const q=kwBattleInspection;if(!q)return;
 if(q.battle!==battle||page!=='Kampf'||$('modal').hidden){kwBattleInspectClose();return}
 const live=$('kwCombatInspectLive');if(!live){kwBattleInspectClose();return}
 if(q.opponent!==battle.o){q.opponent=battle.o;$('modal').innerHTML=kwBattleInspectMarkup(battle,q.player);return}
 live.innerHTML=kwBattleInspectLive(battle,q.player);
}
function kwBattleWeaponFx(b){return b.weaponFx??=[{},{}]}
function kwEpicLive(b,player,action,damage=0,crit=false){
 const w=kwBattleWeaponFx(b),a={hp:b[player?'h':'e'],stats:player?b.p:b.foe,weaponFx:w[player?0:1]},q={hp:b[player?'e':'h'],stats:player?b.foe:b.p,weaponFx:w[player?1:0]};
 const emit=(id,side,value)=>{const who=side?!player:player;if(b.o.vip&&((id.startsWith('vip')||id==='wickRage'||id==='isaacStasis'||id==='headHunter')&&(!player||id.startsWith('vip'))))kwVipEvent(b,'ability');kwBattleCue(b,'epic',who,action==='start'?0:125,id,value);battleLog(b,hubLabel(...KW_EPIC_LABELS[id])+(value?' · '+(value>0?'+':'−')+Math.abs(value)+' LP':''),value<0?'critical':'buff')};
 let result=damage;if(action==='start')kwEpicStart(a,q,b.turn,emit);else if(action==='guard')result=kwEpicGuard(a,q,damage,b.turn,emit);else kwEpicHit(a,q,damage,crit,b.turn,emit);
 b[player?'h':'e']=a.hp;b[player?'e':'h']=q.hp;return result;
}
function kwBattleRevive(b,player){
 const key=player?'h':'e',stats=player?b.p:b.foe,fx=kwBattleWeaponFx(b)[player?0:1],hp=kwRevive(b[key],stats,fx,b.turn);
 if(hp===b[key])return false;b[key]=hp;kwBattleCue(b,'revive',player,(b.hit?.travel??110)+30,'cross',hp);battleLog(b,hubLabel('Kreuz der letzten Spülung · Wiederbelebung','Cross of the Last Flush · Revived','Крест последнего смыва · Воскрешение')+' +'+num(hp)+' LP','buff');return true;
}
function kwBattleProc(b,player,damage){
 if((player?b.h:b.e)<=0||damage<=0||kwBattleWeaponFx(b)[player?0:1].epicSilence?.turns)return;
 const fx=kwBattleWeaponFx(b),idx=player?0:1,proc=kwWeaponProc(player?b.p:b.foe,damage,fx[idx],fx[1-idx]);
 if(proc.extra){const key=player?'e':'h',n=Math.min(b[key],proc.extra);b[key]-=n;if(n)kwBattleCue(b,'proc',!player,(b.hit?.travel??0)+45,'lightning',n);battleLog(b,kwWeaponEffectsLabel('lightning')+': '+num(n)+' '+hubLabel('Schaden','damage','урона'),'debuff')}
 if(proc.heal){if(player)healBattle(b,proc.heal,kwWeaponEffectsLabel('holy'));else kwPveFoeHeal(b,proc.heal,fx[1],(k,p,n)=>kwPveFoeEmit(b,k,p,n))}
 const hpKey=player?'e':'h',stats=player?b.p:b.foe;
 if(stats.shrineDouble&&Math.random()<.20){const bonus=Math.min(b[hpKey],Math.max(1,Math.round(damage*.70)));b[hpKey]-=bonus;if(bonus)kwBattleCue(b,'double',player,(b.hit?.travel??0)+55,'toilet',bonus);battleLog(b,kwWeaponEffectsLabel('shrineDouble')+': '+num(bonus)+' '+hubLabel('Schaden','damage','урона'),'critical')}
 const extra=Math.min(b[hpKey],kwShrineStrike(player?b.p:b.foe,damage,fx[idx]));
 if(extra){b[hpKey]-=extra;kwBattleCue(b,'flush',player,(b.hit?.travel??0)+60,'toilet',extra);battleLog(b,kwWeaponEffectsLabel('shrineStrike')+': '+num(extra)+' '+hubLabel('Schaden','damage','урона'),'critical')}
 for(const id of proc.events)if(id!=='lightning'&&id!=='holy'){kwBattleCue(b,'proc',id==='arcane'?player:!player,(b.hit?.travel??0)+35,id);battleLog(b,kwWeaponEffectsLabel(id)+' · '+hubLabel('Effekt aktiv','Effect active','Эффект активен'),'debuff')}
}
function kwBattleWeaponStatus(b,player){if(!b.running)return {};return b.duel?.fighters[player?0:1]?.weaponFx||kwBattleWeaponFx(b)[player?0:1]}
function kwBattleWeaponVisual(b,player){
 if(!b.running)return '';
 const fx=kwBattleWeaponStatus(b,player),aura=(player?b.p:b.foe).weaponAura,bleed=b.duel?.fighters[player?0:1]?.bleed||(player?b.effects?.playerBleed:b.effects?.bleed);
 const primary=['frost','poison','fire','shadow','arcane'].find(id=>fx[id]?.turns)||(bleed?'bleed':'');
 const allowed=['poison','fire','frost','lightning','holy','shadow','arcane','bleed','leech','weaken'];
 const phase=!player&&b.phase===2?'rage':!player&&b.phase===1?'armor':(player?(b.duel?.fighters[0]?.fury||b.effects?.fury):(b.duel?.fighters[1]?.fury||b.effects?.foeFury))?'fury':'';
 return (!player&&b.foe.wickRage&&b.phase===2?' kwVipWickRage':'')+(!player&&b.foe.isaacStasis?' kwVipIsaac':'')+(!player&&b.o.vip&&b.redGuard?.left?' kwVipRedShield':'')+(allowed.includes(aura)?' kwAura-'+aura:'')+(primary?' kwStatus-'+primary:'')+(phase?' kwFrame-'+phase:'')+(fx.epicFreeze?.turns?' kwFrame-frost':fx.epicStun?.turns?' kwFrame-lightning':fx.epicSlow?.turns?' kwFrame-frost':fx.epicCurse?.turns?' kwFrame-shadow':'')+(fx.reviveArmorUntil&&kwReviveRound(b.turn)<=fx.reviveArmorUntil?' kwFrame-holy':'');
}
const KW_BATTLE_EFFECTS={
 poison:{tile:0,n:['Gift','Poison','Яд'],d:['Verursacht zu Beginn der betroffenen Aktion Giftschaden. Ein erneuter Treffer verlängert den Effekt und behält den stärkeren Schaden.','Deals poison damage at the start of the affected action. Reapplication refreshes the effect and keeps the stronger damage.','Наносит урон ядом в начале действия. Повторное наложение обновляет эффект и сохраняет больший урон.']},
 fire:{tile:1,n:['Brand','Burn','Горение'],d:['Verursacht zu Beginn der betroffenen Aktion Brandschaden. Ein erneuter Treffer verlängert den Effekt und behält den stärkeren Schaden.','Deals fire damage at the start of the affected action. Reapplication refreshes the effect and keeps the stronger damage.','Наносит урон огнём в начале действия. Повторное наложение обновляет эффект и сохраняет больший урон.']},
 frost:{tile:2,n:['Frost','Frost','Мороз'],d:['Angriff −10 % und Ausweichchance halbiert, solange Frost aktiv ist.','Attack −10% and dodge chance halved while frost is active.','Атака −10%, шанс уклонения вдвое ниже, пока действует мороз.']},
 shadow:{tile:3,n:['Schatten','Shadow','Тень'],d:['Das Ziel erleidet 10 % mehr direkten Schaden, solange Schatten aktiv ist.','The target takes 10% more direct damage while shadow is active.','Цель получает на 10% больше прямого урона, пока действует тень.']},
 arcane:{tile:4,n:['Arkaner Schutz','Arcane protection','Тайная защита'],d:['Der nächste direkte Treffer verursacht 15 % weniger Schaden. Der Schutz verfällt nach der nächsten eigenen Aktion.','The next direct hit deals 15% less damage. Protection expires after the next own action.','Следующее прямое попадание наносит на 15% меньше урона. Защита исчезает после следующего действия.']},
 bleed:{tile:5,n:['Blutung','Bleed','Кровотечение'],d:['Verursacht zu Beginn der betroffenen Aktion Blutungsschaden.','Deals bleed damage at the start of the affected action.','Наносит урон от кровотечения в начале действия.']},
 weaken:{tile:6,n:['Schwächung','Weaken','Ослабление'],d:['Angriff −15 %, solange die Schwächung aktiv ist.','Attack −15% while weakened.','Атака −15%, пока действует ослабление.']},
 fury:{tile:7,n:['Krit-Rausch','Critical frenzy','Критический раж'],d:['Angriff +12 %, solange der Krit-Rausch aktiv ist.','Attack +12% while critical frenzy is active.','Атака +12%, пока действует критический раж.']},
 wound:{tile:8,n:['Heilungsfluch','Healing curse','Проклятие лечения'],d:['Erhaltene Heilung −35 %, solange der Fluch aktiv ist.','Healing received −35% while the curse is active.','Получаемое лечение −35%, пока действует проклятие.']},
 armor:{tile:9,n:['Verstärkte Rüstung','Reinforced armor','Усиленная броня'],d:['Die Rüstung des Gegners ist in dieser Bossphase um 35 % erhöht.','Enemy armor is increased by 35% in this boss phase.','Броня противника увеличена на 35% в этой фазе босса.']},
 rage:{tile:10,n:['Bosswut','Boss rage','Ярость босса'],d:['Der Angriff des Gegners ist in dieser Bossphase um 25 % erhöht.','Enemy attack is increased by 25% in this boss phase.','Атака противника увеличена на 25% в этой фазе босса.']}
};
Object.assign(KW_BATTLE_EFFECTS,{"epicFreeze":{"n":["Eingefroren","Frozen","Заморожен"],"d":["Jeder vierte Treffer friert den Gegner für die nächste Aktion ein. 6 Runden gemeinsame Kontrollimmunität.","Every fourth landed hit freezes the enemy for their next action. Shared control immunity: 6 rounds.","Каждое четвёртое попадание замораживает врага на следующее действие. Общий иммунитет: 6 раундов."]},"epicStun":{"n":["Betäubt","Stunned","Оглушён"],"d":["Jeder dritte kritische Treffer betäubt den Gegner für die nächste Aktion. 6 Runden gemeinsame Kontrollimmunität.","Every third critical hit stuns the enemy for their next action. Shared control immunity: 6 rounds.","Каждый третий критический удар оглушает врага на следующее действие. Общий иммунитет: 6 раундов."]},"epicSlow":{"n":["Verlangsamt","Slowed","Замедлен"],"d":["Jeder dritte Treffer: Ziel für zwei eigene Aktionen verlangsamt, −35 % Angriff und −40 % Ausweichchance. 8 Runden Abklingzeit.","Every third hit slows the target for two actions: −35% attack and −40% dodge chance. 8-round cooldown.","Каждое третье попадание замедляет цель на два действия: −35% атаки и −40% уклонения. Перезарядка 8 раундов."]},"epicSilence":{"n":["Versiegelt","Sealed","Запечатан"],"d":["Kritische Treffer blockieren Waffenprocs und offensive epische Effekte bei der nächsten Aktion des Ziels. 8 Runden Abklingzeit.","Critical hits block weapon procs and offensive epic effects on the target's next action. 8-round cooldown.","Критические удары блокируют эффекты оружия и атакующие эпические эффекты на следующее действие цели. Перезарядка 8 раундов."]},"epicCurse":{"n":["Epischer Heilungsfluch","Epic healing curse","Эпическое проклятие лечения"],"d":["Jeder dritte Treffer halbiert die erhaltene Heilung für drei Aktionen des Ziels. Revive ausgenommen. 8 Runden Abklingzeit.","Every third hit halves healing received for three target actions, excluding revive. 8-round cooldown.","Каждое третье попадание снижает получаемое лечение вдвое на три действия цели, кроме воскрешения. Перезарядка 8 раундов."]}});
const KW_VIP_STATUS_IDS=["vipContinental","vipSwap","vipOverdrive","vipWickRage","vipDembeGuard","vipDembeRescue","vipDembeWatch","vipDembeInterference"];
Object.assign(KW_BATTLE_EFFECTS,{"vipContinental":{"art":"./assets/vip/continental-card.webp","unit":"round","n":["Continental Ground","Continental Ground","Территория Континенталя"],"d":["John ist fünf Runden immun und greift selbst nicht an. Ein Gast kann währenddessen kämpfen.","John is immune for five rounds and does not attack himself. A guest may fight instead.","Джон неуязвим пять раундов и сам не атакует. Вместо него может сражаться гость."]},"vipSwap":{"art":"./assets/ui/guide-arena.svg","unit":"round","n":["Tag-Team Intervention","Tag-Team Intervention","Командное вмешательство"],"d":["Ein Gast übernimmt für bis zu fünf Runden. Nach seiner Niederlage oder Ablauf der Zeit kehrt der ursprüngliche VIP zurück.","A guest takes over for up to five rounds. The original VIP returns when the guest is defeated or time runs out.","Гость сражается до пяти раундов. После его поражения или истечения времени VIP возвращается."]},"vipOverdrive":{"art":"./assets/vip/overdrive-card.webp","unit":"charge","n":["Talent Overdrive","Talent Overdrive","Перегрузка таланта"],"d":["Der nächste Rage-Proc erzeugt bis zu sechs statt drei Zusatztreffer. Einmalig.","The next rage proc produces up to six instead of three extra hits. One use.","Следующая ярость даёт до шести вместо трёх дополнительных ударов. Одно применение."]},"vipWickRage":{"art":"./assets/vip/rage-card.webp","unit":"phase","n":["Baba Yaga · Rage Mode","Baba Yaga · Rage Mode","Баба-яга · Ярость"],"d":["Ab 25 % LP ist Johns Rage-Fähigkeit bis Kampfende aktiv. Zusatztreffer behalten ihre Abklingzeit.","At 25% HP John activates rage until combat ends. Extra hits retain their cooldown.","При 25% ОЗ ярость Джона действует до конца боя. Дополнительные удары сохраняют перезарядку."]},"vipDembeGuard":{"tile":9,"unit":"charge","n":["Dembe · Schutz","Dembe · Guard","Дэмбе · Защита"],"d":["Bis zu fünf Schutzladungen: 65 % Schadensreduktion pro geschütztem Treffer und Konter.","Up to five guard charges: 65% damage reduction per guarded hit and a counter.","До пяти зарядов: снижение урона на 65% и контратака."]},"vipDembeRescue":{"tile":4,"unit":"charge","n":["Dembe · Letzte Rettung","Dembe · Last rescue","Дэмбе · Последнее спасение"],"d":["Nach Verbrauch der Schutzladungen kann Dembe einmal einen tödlichen Treffer abfangen und Red bei mindestens 12 % LP halten.","After guard charges run out, Dembe can intercept one lethal hit and keep Red at no less than 12% HP.","После исчерпания зарядов Дэмбе один раз отражает смертельный удар, сохраняя не менее 12% ОЗ."]},"vipDembeWatch":{"tile":9,"unit":"phase","n":["Dembe · Wache","Dembe · Watch","Дэмбе · Дозор"],"d":["Nach Verbrauch der Schutzladungen greift Dembe bei jedem dritten weiteren Treffer mit 25 % Schadensreduktion und Konter ein.","After guard charges run out, Dembe reduces every third subsequent hit by 25% and counters.","После исчерпания зарядов Дэмбе ослабляет каждый третий удар на 25% и контратакует."]},"vipDembeInterference":{"tile":6,"unit":"action","n":["Dembe · Eingriff","Dembe · Interference","Дэмбе · Вмешательство"],"d":["Nach letzter Schutzladung oder Rettung: nächster Spielerangriff −25 %.","After the last guard charge or rescue: next player attack −25%.","После последнего заряда или спасения: следующая атака игрока −25%."],"negative":true}});
function kwVipStatusEffects(b,player,fx){
 if(!b.running||!b.o?.vip)return [];
 const d=b.vipDynamic,g=b.redGuard,out=[],add=(id,turns=null)=>out.push({id,turns});
 if(player){if(b.foe?.redGuard&&g?.interference>0)add('vipDembeInterference',g.interference);return out}
 const left=Math.ceil(Math.max(0,(d?.end||0)-b.turn)/2);
 if(left&&d?.active==='continental')add('vipContinental',left);
 if(left&&(d?.active==='swap'||(d?.active==='continental'&&d.guest!=null)))add('vipSwap',left);
 if(fx?.wickOverdrive)add('vipOverdrive',1);
 if(b.foe?.wickRage&&(fx?.wickRageActive||b.phase===2))add('vipWickRage');
 if(b.foe?.redGuard&&g){if(g.left>0)add('vipDembeGuard',g.left);else add('vipDembeWatch');if(!g.rescue)add('vipDembeRescue',1)}
 return out;
}
function kwEffectRemaining(id,turns){
 const unit=KW_BATTLE_EFFECTS[id]?.unit;
 if(turns==null)return unit==='phase'?hubLabel('Bis Kampfende','Until combat ends','До конца боя'):'';
 if(unit==='round')return hubLabel('Verbleibende Runden: ','Rounds remaining: ','Раундов осталось: ')+turns;
 if(unit==='charge')return hubLabel('Verbleibende Ladungen: ','Charges remaining: ','Зарядов осталось: ')+turns;
 return hubLabel('Verbleibende Aktionen: ','Actions remaining: ','Осталось действий: ')+turns;
}
// Shared direct-file icon atlas for guide, combat tags and inspection.
const KW_EXTRA_EFFECT_TILES=Object.freeze({epicFreeze:0,epicStun:1,epicSlow:2,epicSilence:3,epicCurse:4,lightning:5,holy:6,leech:7,regen:8,recovery:9,counter:10});
function kwEffectIcon(id){
 const art=KW_BATTLE_EFFECTS[id]?.art;if(art)return `<span class="kwBattleEffectIcon kwVipEffectArt" aria-hidden="true" style="background-image:url('${art}');background-size:cover;background-position:center"></span>`;
 const extra=Object.hasOwn(KW_EXTRA_EFFECT_TILES,id),tile=extra?KW_EXTRA_EFFECT_TILES[id]:id==='revive'?11:KW_BATTLE_EFFECTS[id]?.tile;
 if(!Number.isInteger(tile))return '';
 const atlas=extra?'./assets/ui/guide-effects.webp?v=5ed6abefa5d6':'@@LOCAL:kw_battle_effects.webp@@',x=tile%4,y=Math.floor(tile/4);
 return `<span class="kwBattleEffectIcon" aria-hidden="true" style="background-image:url('${atlas}');background-position:${x/3*100}% ${y/2*100}%"></span>`;
}
function kwBattleEffects(b,player){
 if(!b.running)return [];
 const e=b.effects||{},duelist=b.duel?.fighters[player?0:1],fx=kwBattleWeaponStatus(b,player);
 const base=duelist?[[duelist.fury,'fury'],[duelist.weaken,'weaken'],[duelist.bleed,'bleed']]:
  player?[[e.fury,'fury'],[e.wound,'wound'],[e.playerBleed,'bleed'],[e.playerWeaken,'weaken']]:[[e.foeFury,'fury'],[e.bleed,'bleed'],[e.weaken,'weaken'],[b.phase===1?1:0,'armor'],[b.phase===2?1:0,'rage']];
 return base.filter(([turns])=>turns>0).map(([turns,id])=>({id,turns:id==='armor'||id==='rage'?null:turns}))
  .concat(['poison','fire','frost','shadow','arcane',...KW_CONTROL_KEYS].filter(id=>fx[id]?.turns>0).map(id=>({id,turns:fx[id].turns})),kwVipStatusEffects(b,player,fx));
}
function effectMarkup(b,player){
 const effects=kwBattleEffects(b,player);
 return `<div class="fightEffects">${effects.map(({id,turns})=>{
  const effect=KW_BATTLE_EFFECTS[id],name=hubLabel(...effect.n),side=player?'true':'false';
  const info=kwEffectRemaining(id,turns),remaining=info?' · '+info:'';
  return `<button type="button" class="effectTag kwEffect-${id} ${(['arcane','fury','armor','rage'].includes(id)||(id.startsWith('vip')&&!effect.negative))?'buff':'debuff'}" onclick="kwBattleEffectDetail('${id}',${side})" aria-label="${logEscape(name+remaining)}" title="${logEscape(name+remaining)}">${kwEffectIcon(id)}${turns?`<span>${turns}</span>`:''}</button>`;
 }).join('')}</div>`;
}
function kwBattleEffectDetail(id,player){
 const effect=KW_BATTLE_EFFECTS[id];
 if(!effect||!battle||page!=='Kampf')return;
 const state=kwBattleEffects(battle,player).find(x=>x.id===id),name=hubLabel(...effect.n);
 const remaining=state?kwEffectRemaining(id,state.turns):hubLabel('Effekt nicht mehr aktiv','Effect no longer active','Эффект больше не активен');
 const fighter=battle.duel?.fighters[player?0:1];
 const damage=id==='bleed'?(fighter?.bleedDamage??(player?battle.playerBleedDamage:battle.bleedDamage)):kwBattleWeaponStatus(battle,player)[id]?.power;
 const damageText=state&&damage?hubLabel('Schaden pro Aktion: ','Damage per action: ','Урон за действие: ')+fmt(damage):'';
 $('modal').hidden=false;
 $('modal').innerHTML=`<div class="sheet kwBattleEffectSheet" role="dialog" aria-modal="true" aria-label="${logEscape(name)}"><div class="row"><h3>${logEscape(name)}</h3><button class="close" onclick="closeItem()" aria-label="${hubLabel('Schließen','Close','Закрыть')}">×</button></div><div class="kwBattleEffectDetail">${kwEffectIcon(id)}<p>${hubLabel(...effect.d)}</p></div>${damageText?`<small>${damageText}</small>`:''}${remaining?`<small>${remaining}</small>`:''}<button class="primary" onclick="closeItem()">${hubLabel('Schließen','Close','Закрыть')}</button></div>`;
}
const enemyWeaponArtIds=[0,7,18,19,20,29,30,87,100,102,104,170,184,192,212];
function randomEnemyWeapon(){return enemyWeaponArtIds[crypto.getRandomValues(new Uint32Array(1))[0]%enemyWeaponArtIds.length]}
let skippingBattle=false,kwFxEncounterSerial=0;
function kwFxEncounter(b){if(b.fxOpponent!==b.o){b.fxOpponent=b.o;b.fxEncounter=++kwFxEncounterSerial}return b.fxEncounter}
function kwBattleCue(b,kind,player,delay=0,element='',value=0){if(!skippingBattle)parent.kwCombatFX?.cue({kind,player,delay,element,value,encounter:kwFxEncounter(b),fast})}
function kwBattleCelebrationMode(){return skippingBattle?'skip':fast?'fast':'normal'}
function skipBattle(){
 const current=battle,encounter=current?.o;
 if(!current?.running||skippingBattle||kwBattleInspectSlow(current))return;
 skippingBattle=true;
 parent.kwCombatFX?.clear();
 clearInterval(timer);timer=null;
 function advance(){
  try{
   for(let i=0;i<10&&battle===current&&current.running&&current.o===encounter;i++)tick();
   if(battle===current&&current.running&&current.o===encounter){setTimeout(advance,0);return}
  }catch(error){
   skippingBattle=false;
   if(battle===current&&current.running&&current.o===encounter){
    timer=setInterval(tick,kwBattleInspectInterval());
    note(hubLabel('Überspringen fehlgeschlagen. Der Kampf läuft weiter.','Skip failed. The fight continues.','Пропуск не удался. Бой продолжается.'));
    render();
   }
   console.error('Battle skip failed',error);
   parent.kwRequestCombatView?.();
  }finally{
   if(battle!==current||!current.running||current.o!==encounter){
    skippingBattle=false;
    parent.kwRequestCombatView?.();
   }
  }
 }
 setTimeout(advance,0);
}
// Catalog IDs also cover generated names and older copies of the same weapon.
const combatWeaponSounds={
 rubber:new Set([19,55,59,99,102,103,110,111,155,171,186,217,249]),
 metal:new Set([9,18,20,45,48,60,85,93,100,101,106,107,156,178,222,260,263,317,319,320]),
 arcane:new Set([170,184]),
 energy:new Set([192,227,255,273,FOIL_REMOTE_BASE])
};
function battleAttackFeedback(b,player,damage,crit=false,dodge=false){
 if(skippingBattle||(!damage&&!dodge))return null;
 const rivalWeapon=b.o.rival?.inspection?.eq?.[0];
 const weapon=player?s.eq[0]:(rivalWeapon||b.foe.equipment?.eq[0]||{a:b.enemyWeapon,slot:0});
 const ranged=(player?b.p.weaponClass:b.foe.weaponClass||weaponClass(weapon))==='ranged';
 const sound=Object.keys(combatWeaponSounds).find(kind=>combatWeaponSounds[kind].has(weapon?.a))||(ranged?'projectile':'blunt');
 const slow=!!(b.duel?.fighters[player?0:1]?.weaponFx||kwBattleWeaponFx(b)[player?0:1]).epicSlow?.turns;
 const travel=Math.round(Math.max(18,Math.min(ranged?150:130,Math.round(gmBattleInterval(fast?180:540)*.48)))*(slow?1.35:1));
 const hit={player,damage,crit,dodge,ranged,sound,travel,weapon:weapon?.a,started:performance.now(),encounter:kwFxEncounter(b),fast,aura:(player?b.p:b.foe).weaponAura,finisher:!dodge&&(player?b.e:b.h)<=0};
 AudioGame.combatAttack(hit);
 return hit;
}
function battleOutcomeSound(b){
 const hit=b.hit;
 const delay=hit?hit.travel/1000+(hit.crit ? .17 : .11):0;
 AudioGame.fx(b.win?'win':'lose',delay);
 if(b.win&&typeof window!=='undefined'&&Array.isArray(window.__events))window.__events.push(['victory',{mode:kwBattleCelebrationMode()}]);
}
function start(d){if(battle?.running||(d==='arena'&&kwSimBusy))return;let gate=kwCombatFeature(d);if(gate&&!kwFeatureAllowed(gate)){kwGate54(kwFeatureLevel(gate));return;}if(d!=='arena'&&bagFull()){note('Rucksack voll – zuerst Platz schaffen.');render();return}if(!d){startJourney();return}regen();let o;if(d==='travel'){if(!s.travel||Date.now()<s.travel.end)return;o=s.travel.o}else if(d==='expedition'){o=expeditionEnemy();if(!o)return;}else if(d==='activity'){o=kwActivityEnemy();if(!o)return;}else if(d==='arena'){if(arenaLeft())return;o=arenaOffer();}else if(d==='vip'){if(s.level<50)return;o=kwVipEncounter(KW_VIP_IDS[kwVipPage]);if(!o||kwVipLeft(o.vipId))return;}else if(d==='fairy'){if(s.level<50)return;o=fairyEnemy();if(!o)return;}else if(d==='tower'||d==='event'){o=towerEnemy(d)}else if(d){let z=zones[dp],k=s.d[dp];if(k>=z[2].length||!dungeonReady(dp))return;o=storyDungeonEncounter(dp,k)}else{o=offers[mp]}if(d!=='travel'&&d!=='activity'&&!spendEnergy(o.cost))return;if(o.vip&&!kwVipBegin(o))return;let p=totals(),foe=o.rival?o.rival.stats:enemyStats(o),eh=foe.hp;battle={o,p,foe,playerLevel:s.level,h:o.expedition?Math.max(1,Math.round(p.hp*(o.hpRatio??1))):p.hp,e:eh,eh,turn:0,running:true,lines:['Kampf beginnt!'],hit:null,enemyWeapon:foe.equipment?.eq[0]?.a??o.rival?.inspection?.eq?.[0]?.a??randomEnemyWeapon()};battle.records=[];if(o.event)battle.towerRun={first:o.floor,cleared:0,cash:0,xp:0,gems:0,stop:false};battle.effects={};battle.healed=0;battle.healPop=0;battle.bleedDamage=0;battle.phase=0;battle.warning=bossText(battle,0);if(o.vip)kwVipPrepare(battle);battle.warningUntil=2;battle.special=!o.rival&&(foe.horrorBoss||kwUnderworldIndex(o)>=0||!!RETRO_MEMES[o.type-RETRO_FOE_START]||!!MEME_FOES[o.type-MEME_START]||o.d!==undefined||o.tower); battleLog(battle,hubLabel('Kampf beginnt!','Combat begins!','Бой начался!'));kwEnemyProfileLog(battle);if(o.vip&&o.vipId===5&&typeof kwVipExchange==='function')kwVipExchange(battle,'intro');else{world45PlayerSpeech(battle,chat46Pick(0,battle));battleLog(battle,o.enemy+': „'+battle.warning+'“','speech');}if(o.arena)arenaState().pending=true;if(o.expedition)expeditionState().pending=true;if(o.activity)kwActivityState().encounter.status='fighting';page='Kampf';AudioGame.fx('fight');save();render();timer=setInterval(tick,kwBattleInspectInterval())}function tick(){let b=battle;if(!b?.running)return;if(b.o.rival){kwSimArenaTick(b);return;}if(kwVipCinematicGate(b)){return;}const vipPaused=kwVipDynamicBefore(b,kwBattleWeaponFx(b),Math.random,(k,d)=>kwVipDynamicEmit(b,k,d));if(kwVipCinematicGate(b)){b.hit=null;b.healPop=b.foeHealPop=0;render();parent.kwRequestCombatView?.();return;}if(vipPaused){b.turn++;b.hit=null;b.healPop=b.foeHealPop=0;kwVipDynamicAfter(b,kwBattleWeaponFx(b),(k,d)=>kwVipDynamicEmit(b,k,d));render();return;}let player=b.turn++%2===0,e=b.effects,crit=false,damage=0;b.healPop=0;b.foeHealPop=0;b.hit=null;const wfx=kwBattleWeaponFx(b),actorFx=wfx[player?0:1],targetFx=wfx[player?1:0],hpKey=player?'h':'e';kwEpicLive(b,player,'start');for(const [id,value] of kwWeaponDot(actorFx)){const n=Math.min(b[hpKey],value);b[hpKey]-=n;if(n)kwBattleCue(b,'dot',player,0,id,n);if(n)battleLog(b,kwWeaponEffectsLabel(id)+': '+num(n)+' '+hubLabel('Schaden','damage','урона'),'debuff')}
kwBattleRevive(b,player);if(b[hpKey]>0){const n=kwReviveHeal(player?b.p:b.foe,actorFx,b.turn);if(n){if(player)healBattle(b,n,hubLabel('Gnade nach Wiederbelebung','Grace after revival','Благодать после воскрешения'),'regen');else kwPveFoeHeal(b,n,actorFx,(k,p,v)=>kwPveFoeEmit(b,k,p,v),'regen')}}
kwPveFoeTurnStart(b,player,actorFx,(k,p,n)=>kwPveFoeEmit(b,k,p,n));
if(player){healBattle(b,b.p.hp*b.p.pctRegen,hubLabel('Regeneration','Regeneration','Регенерация'),'regen');}else if(e.bleed&&b.e>0){let n=Math.min(b.e,b.bleedDamage);b.e-=n;if(n)kwBattleCue(b,'dot',false,0,'bleed',n);battleLog(b,hubLabel('Blutung: Gegner erleidet ','Bleed: enemy takes ','Кровотечение: враг получает ')+num(n)+hubLabel(' Schaden',' damage',' урона'),'debuff');fightDecay(b,'bleed')}
const controlled=kwControlBegin(actorFx);if(controlled&&b.e>0&&b.h>0){kwBattleCue(b,'epic',player,0,controlled,0);battleLog(b,hubLabel(...KW_EPIC_LABELS[controlled])+' · '+hubLabel('Aktion verhindert','Action prevented','Действие пропущено'),'debuff')}
if(b.e>0&&b.h>0&&!controlled){if((player?b.foe.dodge>0:true)&&Math.random()<kwWeaponDodge(player?b.foe.dodge:b.p.dodge,targetFx)){b.hit=battleAttackFeedback(b,player,0,false,true);if(b.o.vip)kwVipObserve(b,player,0,false,true);battleLog(b,(player?b.o.enemy+': ':'')+hubLabel('Ausgewichen!','Dodged!','Уклонение!'),player?'outgoing':'incoming');if(!player)fightDecay(b,'weaken');kwPveFoeDecay(b,player)}else{crit=Math.random()<(player?b.p.crit:b.foe.crit);let rage=1+Math.min(4,Math.floor((b.turn-1)/2)*.045);damage=kwCombatDamage(kwWeaponAttack(player?b.p.atk*(e.fury?1.12:1):b.foe.atk*(b.phase===2?1.25:1)*(e.weaken?.85:1),actorFx)*kwPveFoeAttackFactor(b,player),kwReviveArmor(player?b.foe.def*(b.phase===1?1.35:1):b.p.def,targetFx,b.turn),b.o.l,.85+Math.random()*.3,crit,rage,(player?b.p:b.foe).shrineCritical?.35:0);const ward=targetFx.shrineWardUsed;damage=Math.min(kwWeaponIncoming(damage,targetFx,player?b.foe:b.p),player?b.e:b.h);if(!ward&&targetFx.shrineWardUsed){kwBattleCue(b,'ward',!player,0,'toilet');battleLog(b,kwWeaponEffectsLabel('shrineWard'),'buff')}damage=kwEpicLive(b,player,'guard',damage,crit);damage=kwRedGuard(b,player,damage,(k,n)=>kwRedGuardEmit(b,k,n),crit,targetFx);const beforeSurvival=damage;damage=kwPveFoeSurvival(b,player,damage,targetFx);if(damage<beforeSurvival){kwBattleCue(b,'revive',false,80,'toilet',1);battleLog(b,b.o.enemy+' · '+hubLabel('Überlebenspfand','Survival receipt','Чек выживания'),'buff')}if(!player&&b.p.shrineSurvival&&!b.p.shrineRevive&&!targetFx.shrineSurvivalUsed&&damage>=b.h){damage=Math.max(0,b.h-1);targetFx.shrineSurvivalUsed=true;kwBattleCue(b,'revive',true,80,'toilet',1);battleLog(b,hubLabel('Pfandbon des Überlebens rettet dich!','Deposit receipt of survival saves you!','Чек выживания спасает тебя!'),'buff')}if(player){b.e-=damage;fightDecay(b,'fury')}else{b.h-=damage;fightDecay(b,'weaken')}kwEpicLive(b,player,'hit',damage,crit);kwBattleRevive(b,!player);b.hit=battleAttackFeedback(b,player,damage,crit);if(b.o.vip)kwVipObserve(b,player,damage,crit,false);let actor=player?profileName():kwVipDynamicName(b),target=player?kwVipDynamicName(b):profileName();battleLog(b,actor+hubLabel(' trifft ',' hits ',' попадает по ')+target+': '+num(damage)+hubLabel(' Schaden',' damage',' урона')+(crit?' ('+hubLabel('Krit','Crit','Крит')+')':''),crit?'critical':player?'outgoing':'incoming');kwPveFoeDecay(b,player);if(damage>0){procBattle(b,player,damage,crit);kwPveFoePassives(b,player,damage,crit,wfx[1],Math.random,(k,p,n)=>kwPveFoeEmit(b,k,p,n));kwBattleProc(b,player,damage);}if(player)kwRedCounter(b,(k,n)=>kwRedGuardEmit(b,k,n));if(b.e>0&&b.h>0){if(!b.o.vip&&player&&b.turn%8===3)world45PlayerSpeech(b,chat46Pick(2,b));else if(!b.o.vip&&!player&&b.turn%8===4){b.warning=bossText(b,b.phase);battleLog(b,b.o.enemy+': „'+b.warning+'“','speech');}}}}
kwBattleRevive(b,true);kwBattleRevive(b,false);kwControlEnd(actorFx);kwWeaponDecay(actorFx);if(player)fightDecay(b,'wound');else if(b.special&&b.turn%8===0&&b.h>0&&b.e>0){fightEffect(b,'wound',2);kwBattleCue(b,'proc',true,0,'wound');battleLog(b,b.o.enemy+': '+hubLabel('Heilungsfluch! −35 % Heilung (2 Runden)','Healing curse! −35% healing (2 rounds)','Проклятие: −35% лечения (2 раунда)'),'warning');}
kwVipDynamicAfter(b,wfx,(k,d)=>kwVipDynamicEmit(b,k,d));if(b.special&&b.e>0&&b.h>0){let phase=b.e/b.eh<=.25?2:b.e/b.eh<=.5?1:0;if(phase>b.phase){b.phase=phase;kwBattleCue(b,'phase',false,(b.hit?.travel??0)+45,phase===2?'rage':'armor');if(b.foe.wickRage&&phase===2){kwBattleWeaponFx(b)[1].wickRageActive=true;kwBattleCue(b,'epic',false,0,'wickRage');battleLog(b,hubLabel(...KW_EPIC_LABELS.wickRage),'warning')}if(b.foe.isaacStasis&&phase===1){kwBattleCue(b,'epic',false,0,'isaacStasis');battleLog(b,'Nicole: „'+hubLabel('Mach uns ganz.','Make us whole.','Сделай нас единым целым.')+'“','speech')}b.warning=bossText(b,phase);b.warningUntil=b.turn+3;battleLog(b,b.o.enemy+': „'+b.warning+'“','speech');battleLog(b,phase===1?hubLabel('Rüstung des Gegners +35 %','Enemy armor +35%','Броня противника +35%'):hubLabel('Gegnerschaden +25 %','Enemy damage +25%','Урон противника +25%'),'warning');}else if(!b.o.vip&&!player&&b.turn%8===0){b.warning=bossText(b,b.phase);b.warningUntil=b.turn+2;battleLog(b,b.o.enemy+': „'+b.warning+'“','speech')}}if(b.o.vip&&!b.vipDynamic?.active&&b.e>0&&b.h>0)kwVipMaybeSpeak(b);if(!b.e||!b.h){clearInterval(timer);timer=null;b.running=false;b.win=!b.e;if(b.o.vip)kwVipFinish(b.o,b.win);b.warningUntil=0;b.dialogue45={};world45PlayerSpeech(b,chat46Pick(4,b,b.win));battleLog(b,b.win?hubLabel('Gegner besiegt!','Enemy defeated!','Противник побеждён!'):hubLabel('Du wurdest besiegt.','You were defeated.','Ты проиграл.'),b.win?'outgoing':'incoming');battleOutcomeSound(b);if(b.o.expedition){finishExpeditionBattle(b)}else if(b.o.arena){finishArena(b)}else if(b.win){kwActivityTick();s.wins++;if(!b.o.activity&&b.o.d===undefined&&!b.o.tower&&!b.o.fairy)kwBoardRecord('missions');b.cashPaid=Math.floor(b.o.g*gmFactor('cash'));b.xpPaid=reward(b.o.g,b.o.x);rememberFoe(b.o);if(b.o.d!==undefined)kwRecordDungeonVictory(s,b.o);if(b.o.event){s.eventTower=(s.eventTower||0)+1;s.eventBest=Math.max(s.eventBest||0,(b.towerRun?.cleared||0)+1)}else if(b.o.vip){}else if(b.o.fairy)s.fairyTower=Math.min(FAIRY_FLOORS,b.o.floor);else if(b.o.tower)s.tower++;if(battleDropRoll(gearDropBaseChance(b.o)+roomBonus(3)+vehicleDropBonus(b.o),b))b.drop=loot(b.o.fairy?Math.min(b.o.l,Math.floor((b.playerLevel??s.level)/.85)-2):b.o.l+(b.o.d!==undefined?1:0),bossLootMinimum(b.o));if(battleDropRoll((b.o.d!==undefined||b.o.tower ? .35 : .20)+roomBonus(4)+vehicleGemBonus(b.o),b)){b.gems=range(1,3);s.premium+=b.gems;AudioGame.fx('gem')}if(!b.o.activity&&b.o.d===undefined&&!b.o.tower){let k=nextKey();if(k>=0){s.keyPity++;if(s.keyPity>=3||Math.random()<.30){if(grantDungeonKey(k)){s.keyPity=0;b.keyName=zones[k][0];b.keyIndex=k;b.keyPending=keyPending().includes(k);AudioGame.fx('key');battleLog(b,hubLabel('Dungeon-Schlüssel gefunden: ','Dungeon key found: ','Найден ключ: ')+b.keyName,'outgoing',true);note('Schlüssel gefunden: '+b.keyName)}}}}}else note('Niederlage. Die Hausordnung hat gewonnen.');if(!b.o.expedition){grantBattleMaterials(b);grantBattleGem(b);}if(b.o.activity)kwActivityCompleteEncounter(b);chat46Finish(b);if(b.o.event&&b.win&&continueTower(b))return;if(!b.o.activity&&!b.o.expedition&&!b.o.arena&&b.o.d===undefined&&!b.o.tower){s.travel=null;roll()}save()}render()}function speed(){if(kwBattleInspectSlow())return;fast=!fast;if(battle?.running){clearInterval(timer);timer=setInterval(tick,kwBattleInspectInterval())}render()}function leave(){if(!battle||battle.running)return;page=battle.o.activity|| (battle.o.expedition?'Expedition':battle.o.arena?'Arena':battle.o.d===undefined&&!battle.o.tower?'Missionen':'Dungeons');battle=null;render()}
function stopTower(){if(battle?.running&&battle.towerRun){battle.towerRun.stop=true;render()}}
function retryDungeon(){
 const b=battle;
 if(!b||b.running||b.win||b.o.arena||b.o.activity||b.o.expedition)return;
 if(b.o.d!==undefined){dp=b.o.d;start(true)}
 else if(b.o.vip){if(kwVipLeft(b.o.vipId))return;kwVipPage=KW_VIP_IDS.indexOf(b.o.vipId);start('vip')}
 else if(b.o.fairy)start('fairy');
 else if(b.o.event)start('event');
 else if(b.o.tower)start('tower');
}
function continueTower(b){let run=b.towerRun;if(!run)return false;run.cleared++;run.cash+=b.cashPaid??b.o.g;run.xp+=b.xpPaid??b.o.x;run.gems+=b.gems||0;if(run.stop||bagFull()){run.reason=bagFull()?'full':'stop';return false}let o=towerEnemy("event"),foe=enemyStats(o);b.o=o;b.enemyWeapon=foe.equipment?.eq[0]?.a??randomEnemyWeapon();b.playerLevel=s.level;b.foe=foe;b.e=b.eh=foe.hp;b.turn=0;b.running=true;b.win=false;b.phase=0;b.effects={fury:b.effects.fury||0,wound:b.effects.wound||0};b.weaponFx=[{},{}];b.redGuard=null;b.redPressure=null;b.redCompanionSpeech=null;b.pendingRedSpeech='';b.underworldSpeech=null;b.bleedDamage=0;b.playerBleedDamage=0;b.hit=null;b.healPop=0;b.foeHealPop=0;b.drop=null;b.gems=0;b.gemDrop=null;b.materialDrop=null;b.lootSkipped=false;b.xpPaid=0;b.cashPaid=0;b.warning=bossText(b,0);b.warningUntil=2;battleLog(b,hubLabel('Nächste Welle: ','Next wave: ','Следующая волна: ')+o.floor,'system');kwEnemyProfileLog(b);battleLog(b,o.enemy+': „'+b.warning+'“','speech');save();render();timer=setInterval(tick,kwBattleInspectInterval());return true}

function showStatBasis(i){
 if(!Number.isInteger(i)||i<0||i>=attrs.length)return;
 const total=totals().a[i],base=s.stats[i],bonus=total-base,trained=Math.min(base,Math.max(0,Number(s.training?.[i])||0,base-10-Math.max(0,s.level-1))),levelGain=Math.min(Math.max(0,base-trained),Math.max(0,s.level-1)),initial=base-trained-levelGain;
 const row=(label,value,signed=false)=>`<div class="statBasisRow"><span>${label}</span><b>${signed&&value>=0?'+':''}${num(value)}</b></div>`;
 $('modal').hidden=false;
 $('modal').innerHTML=`<div class="sheet statBasisSheet" role="dialog" aria-modal="true" aria-label="${attrs[i]}"><div class="row statBasisHead"><h3>${attrs[i]}</h3><button class="close" onclick="closeItem()" aria-label="${hubLabel('Schließen','Close','Закрыть')}">×</button></div><div class="statBasisTotal"><strong>${num(total)}</strong><span>${hubLabel('Gesamt','Total','Всего')}</span></div><section class="statBasisSection"><h4>${hubLabel('Zusammensetzung','Breakdown','Состав')}</h4><div class="statBasisBreakdown">${row(hubLabel('Grundwert','Base','Базовое значение'),initial)}${row(hubLabel('Level','Level','Уровень'),levelGain,true)}${row(hubLabel('Training','Training','Тренировка'),trained,true)}${row(hubLabel('Ausrüstung','Equipment','Снаряжение'),bonus,true)}</div></section><section class="statBasisSection"><h4>${hubLabel('Wirkung','Effect','Эффект')}</h4><p class="statBasisEffect">${damageAttributeHint(i)}</p>${i===4?luckFateMarkup(total):''}</section><button class="primary statBasisClose" onclick="closeItem()">${hubLabel('Schließen','Close','Закрыть')}</button></div>`;
}
function luckFateMarkup(total){const value=luckEffect(total,s.level),label=hubLabel('Schicksal','Fate','Судьба'),pct=Math.floor(value*10000+1e-9)/100;return `<div class="panel"><div class="row"><small>${label}</small><b class="gold">${pct.toLocaleString(s.lang==='en'?'en-US':s.lang==='ru'?'ru-RU':'de-DE',{maximumFractionDigits:2})} % / 50 %</b></div><div class="bar" role="progressbar" aria-label="${label}" aria-valuemin="0" aria-valuemax="50" aria-valuenow="${pct}"><i style="width:${value*200}%"></i></div></div>`}
function heroView(p){let side=ids=>`<div class="gearcol">${ids.map(k=>`<div class="gearpair">${slot(s.eq[k],s.eq[k]?`showItem('${s.eq[k].id}')`:'',slots[k])}</div>`).join('')}</div>`;return `<div class="panel hero">${side([0,1,4])}<div class="heroart"><span class="heroName">${profileNameHtml()}</span><button class="portrait51" onclick="profileEdit52()" aria-label="${hubLabel('Name und Profilbild bearbeiten','Edit name and avatar','Изменить имя и аватар')}"><img alt="${profileNameHtml()}" src="${profileArt()}"></button><div class="heroXp" title="${fmt(s.xp)} / ${fmt(xpNeed())} XP"><div class="bar" role="progressbar" aria-label="XP" aria-valuemin="0" aria-valuemax="100" aria-valuenow="${Math.round(clamp(100*s.xp/xpNeed(),0,100))}"><i style="width:${clamp(100*s.xp/xpNeed(),0,100)}%"></i><span class="heroXpText">${compact(s.xp)} / ${compact(xpNeed())} XP</span></div></div></div>${side([2,3,5])}</div><div class="panel stats">${attrs.map((a,i)=>`<div class="stat"><b>${a}</b><button class="statValue" onclick="showStatBasis(${i})" aria-label="${a}: ${fmt(p.a[i])} · ${hubLabel('Details anzeigen','Show details','Подробнее')}">${num(p.a[i])}</button><button aria-label="${a} um 1 erhöhen für ${trainCost(i)} Cash" ${s.gold<trainCost(i)?'disabled':''} onclick="upgrade(${i})">+1 <small>$${num(trainCost(i))}</small></button></div>`).join('')}<div class="stat"><b>Krit</b><span class="v">${Math.round(p.crit*100)}%</span><span></span></div><div class="summary"><span>⚔ <b>${num(p.atk)}</b></span><span>♥ <b>${num(p.hp)}</b></span><span>Rüstung <b>${num(p.def)}</b></span><button class="combatStatBtn" onclick="showCombatStats()" title="${hubLabel('Kampfwerte','Combat stats','Боевые параметры')}">+ ⚔</button></div><div class="heroPower"><div><small>${hubLabel('Kampfkraft','Combat power','Боевая мощь')}</small><strong>${num(combatPower(p))} CP</strong></div><div class="heroLevel"><small>${hubLabel('Level','Level','Уровень')}</small><b title="${fmt(s.level)}">${num(s.level)}</b></div><div title="${hubLabel('Durchschnitt über sechs Ausrüstungsplätze','Average over six equipment slots','Среднее по шести ячейкам')}"><small>${hubLabel('Itemstufe (Durchschnitt)','Average item level','Средний уровень предметов')}</small><b>${gearText()}</b></div></div></div><div class="row baghead"><span>Rucksack ${s.bag.length}/${BAG_CAP}${bagFull()?' · VOLL':''}</span>${s.bag.length>BAG_CAP?'<button onclick="go(\'Altbestand\')">Altbestand</button>':`<div class="bagTools"><button class="inventoryOptionsBtn" onclick="inventoryOptions()" aria-label="${hubLabel('Inventaroptionen','Inventory options','Настройки рюкзака')}" title="${hubLabel('Inventaroptionen','Inventory options','Настройки рюкзака')}">⚙${inventoryAuto().enabled?' •':''}</button><button onclick="sortBag()">${hubLabel('Sortieren','Sort','Сортировать')}</button><button class="${bagMoving?'active':''}" onclick="toggleBagMove()">${bagMoving?hubLabel('Fertig','Done','Готово'):hubLabel('Verschieben','Move','Переместить')}</button></div>`}</div><div class="baggrid">${Array.from({length:BAG_CAP},(_,i)=>{let x=bagAt(i);let html=slot(x,bagMoving?`moveBagSlot(${i})`:x?`showItem('${x.id}')`:'');return bagMoving&&bagMoveIndex===i?html.replace('class="slot ','class="slot moveSelected '):html}).join('')}</div><div class="badgeStrip"><button onclick="go('Kodex')">▤ Kodex <small>${(codexCount().ratio*100).toFixed(1)} %</small></button><button onclick="go('Badges')">★ Badges <small>${badgeCount()}/${badgeDefs.length}</small></button><button onclick="go('Rangliste')">♛ Rang <small>Lokal</small></button></div>`}
function overflowView(){return `<div class="panel"><b>Altbestand: ${Math.max(0,s.bag.length-BAG_CAP)} Gegenstände</b><p>Die alten Items bleiben erhalten. Verkaufe Gegenstände, bis der Rucksack wieder Platz hat.</p></div><div class="baggrid grow">${s.bag.slice(BAG_CAP).map(x=>slot(x,`showItem('${x.id}')`)).join('')}</div>`}
function kwReviveBadge(b,player){
 if(!b.running||!(player?b.p:b.foe).shrineRevive)return '';
 const fx=kwBattleWeaponStatus(b,player),left=Math.max(0,(fx.reviveReadyRound||0)-kwReviveRound(b.turn));
 return `<small class="kwReviveBadge${left?' cooling':''}">✚ ${left?left+' '+hubLabel('Rd.','rnd','раунд.'):hubLabel('Bereit','Ready','Готово')}${fx.reviveHealLeft?' · +'+fx.reviveHealLeft:''}${fx.reviveArmorUntil>=kwReviveRound(b.turn)?' · ▣ '+(fx.reviveArmorUntil-kwReviveRound(b.turn)) :''}</small>`;
}
function kwLootEntries(b){
 if(!b.win||b.running)return [];
 const drops=[];
 const add=(art,label,detail='',color='#e7d3ae')=>drops.push({art,label,detail,color});
 if(b.drop)add(itemArt(b.drop),name(b.drop),(typeof rarity47Text==='function'?rarity47Text(rarity47(b.drop)):rar[b.drop.r])+(b.drop.autoSold?' · '+hubLabel('Auto-Verkauf','Auto-sold','Автопродажа')+' +$'+String(b.drop.autoSold):b.drop.autoStored?' · '+hubLabel('Eingelagert','Stored','На складе'):''),b.drop.set47!==undefined?'#8bff35':b.drop.myth47!==undefined?'#ff5b38':colors[b.drop.r]||'#e7d3ae');
 if(b.keyName)add(dungeonKeyArt(b.keyIndex),b.keyName,b.keyPending?hubLabel('Gesichert · später abholen','Saved · collect later','Сохранён · забрать позже'):hubLabel('Dungeon-Schlüssel','Dungeon key','Ключ подземелья'),'#ffd276');
 if(b.materialDrop)add(materialArt(b.materialDrop.id),materialName(b.materialDrop.id),'×'+String(b.materialDrop.qty));
 if(b.gemDrop){const gem=gemData(b.gemDrop);if(gem)add(gemArt(gem.family),materialName(b.gemDrop),'×1','#b8a4ff')}
 if(b.activityLoot?.key&&b.activityLoot.qty){const k=b.activityLoot.key,gem=gemData(k);add(gem?gemArt(gem.family):materialArt(k),materialName(k),'×'+String(b.activityLoot.qty))}
 const crystals=(b.gems||0)+(b.activityLoot?.crystals||0);if(crystals)add('@@LOCAL:kw52_crystal.webp@@',hubLabel('Kurwa-Kristalle','Kurwa crystals','Курва-кристаллы'),'×'+String(crystals),'#c5a2ff');
 return drops;
}
function kwSkipLootReveal(){if(!battle||battle.running||!battle.win)return;battle.lootSkipped=true;render()}
function kwInspectLoot(index){
 const d=battle&&!battle.running&&battle.win?kwLootEntries(battle)[index]:null;if(!d)return false;
 const modal=$('modal');modal.hidden=false;modal.innerHTML=`<div class="sheet kwLootDetail" style="--r:${d.color}"><div class="row"><b>${hubLabel('Gefundene Beute','Loot found','Найденная добыча')}</b><button onclick="closeItem()" aria-label="${hubLabel('Schließen','Close','Закрыть')}">×</button></div><div class="itemintro"><img src="${d.art}" alt=""><h3 style="color:${d.color}">${logEscape(d.label)}</h3></div><p>${logEscape(d.detail)}</p><button class="primary" onclick="closeItem()">${hubLabel('Schließen','Close','Закрыть')}</button></div>`;return true;
}
function kwLootReveal(b){
 const drops=kwLootEntries(b);if(!drops.length)return '';
 const skip=!!b.lootSkipped;
 return `<section class="kwLootReveal${skip?' kwLootInstant':''}" data-kw-loot-id="${kwFxEncounter(b)}" aria-label="${hubLabel('Gefundene Beute','Loot found','Найденная добыча')}"><div class="kwLootHeader"><b>${hubLabel('Beute gefunden','Loot found','Добыча найдена')} · ${drops.length}</b>${skip?'':`<button class="kwLootSkip" onclick="kwSkipLootReveal()">${hubLabel('Überspringen','Skip','Пропустить')} ›</button>`}</div><div class="kwLootStage"><div class="kwLootBag" aria-hidden="true"><i class="kwLootGlow"></i><img class="kwLootClosed" src="./assets/ui/loot-safe-closed.svg" alt=""><img class="kwLootOpen" src="./assets/ui/loot-safe-open.svg" alt=""></div><div class="kwLootItems" data-kw-loot-count="${drops.length}">${drops.map((d,i)=>`<button type="button" class="kwLootCard" onclick="kwInspectLoot(${i})" aria-label="${logEscape(d.label+" · "+d.detail).replaceAll('"','&quot;')}" style="--kw-loot-i:${i};--kw-loot-color:${d.color}"><img src="${d.art}" alt=""><span class="kwLootCopy"><b>${logEscape(d.label)}</b><small>${logEscape(d.detail)}</small></span></button>`).join('')}</div></div></section>`;
}
function fightView(){
 const b=battle;
 const elapsed=performance.now()-(b.hit?.started??-Infinity);
 const attack=b.running&&elapsed<(b.hit?.travel??0)+(b.hit?.fast?150:430)?b.hit:null;
 const f=(player)=>{let hp=player?b.h:b.e,max=player?b.p.hp:b.eh,hit=attack&&attack.player!==player,companion=kwRedGuardMarkup(b,player),red=!player&&b.foe.redGuard;return `<div class="fighter ${player?'':'foe'}${kwBattleWeaponVisual(b,player)}${!player&&b.vipDynamic?.guest!=null?' kwVipGuest':''}">${red?`<div class="kwRedStage${companion?' kwRedStageActive':''}">`:''}<button type="button" onclick="kwBattleInspectOpen(${player})" aria-label="${logEscape(hubLabel('Charakter begutachten','Inspect character','Осмотреть персонажа'))}" class="fightart kwCombatInspectPortrait ${hp===0?'fallen':''} ${hit&&!attack.dodge?'struck':''} ${hit&&attack.crit?'criticalStrike':''} ${hit&&attack.dodge?'kwFxDodged':''} ${attack&&attack.player===player?(attack.ranged?'kwFxCast':'kwFxAttack'):''}"><img alt="" src="${player?profileArt():kwVipDynamicPortrait(b)}">${hit?`<div class="hit ${attack.crit?'crit':''}">${attack.dodge?hubLabel('Ausgewichen','Dodged','Уклонение'):'−'+compact(attack.damage)+(attack.crit?'!':'')}</div>`:''}</button>${red?companion+'</div>':''}<div class="name">${player?profileNameHtml():kwVipDynamicName(b)}</div><div class="bar ${player?'':'red'}"><i style="width:${100*hp/max}%"></i></div><small>${num(hp)} / ${num(max)} LP</small>${effectMarkup(b,player)}${kwReviveBadge(b,player)}${b.running&&(player?b.healPop:b.foeHealPop)?`<div class="healPop">+${num(player?b.healPop:b.foeHealPop)} LP</div>`:''}</div>`};return `<div class="panel arena${b.running?' battleActive':b.win?' kwVictoryArena':''}" data-kw-fx-encounter="${kwFxEncounter(b)}" data-kw-boss="${b.o.eliteRank?'elite':b.o.d!==undefined||b.o.tower?'boss':'normal'}" data-kw-phase="${b.phase||0}" data-kw-vip="${b.o.vip?b.o.vipId:''}" data-kw-vip-scene="${kwVipScene(b)}" data-kw-fx-speed="${kwBattleInspectSlow(b)?.2:fast?3:1}"${attack?.travel? ` style="--attack-travel:${attack.travel}ms;--attack-elapsed:${elapsed}ms;--kw-strike-duration:${attack.travel+(attack.fast?55:140)}ms"`:""}>${f(true)}<div class="vs">VS${!b.running&&!b.win?`<span class="vsDefeat" role="status">${hubLabel('NIEDERLAGE','DEFEAT','ПОРАЖЕНИЕ')}</span>`:''}</div>${f(false)}${kwVipDynamicMarkup(b)}${b.running?`<div class="battleControls"><button onclick="speed()" ${skippingBattle?'disabled':''} aria-label="${hubLabel('Kampfgeschwindigkeit','Battle speed','Скорость боя')}">${kwBattleInspectSlow(b)?'×0,2':fast?'×3':'×1'}</button><button onclick="skipBattle()" ${skippingBattle?'disabled':''}>${hubLabel('Überspringen','Skip','Пропустить')}</button></div>`:''}${attack?.weapon!==undefined&&elapsed<attack.travel?`<img class="combatProjectile${attack.player?"":" enemyProjectile"}${attack.ranged?" rangedProjectile":""}${attack.sound==="arcane"?" arcaneProjectile":""}" src="${itemArt({a:attack.weapon})}" alt="" aria-hidden="true">`:""}${b.special&&b.running&&b.turn<b.warningUntil?`<div class="raidWarning">${logEscape(b.warning)}</div>`:""}</div><div class="panel raidLog${b.running?'':' raidLogFinished'+(b.win?'':' raidLogDefeat')}"><div class="row raidLogHead"><b>${hubLabel('Kampfprotokoll','Combat log','Журнал боя')}</b><div class="row"><button onclick="showFightLog()" ${b.running?'disabled':''}>${hubLabel('Verlauf','History','История')}</button></div></div><div class="raidRecent${b.running?' raidRecentRunning':''}">${(b.records||[]).map(logRow).join('')}</div>${b.running?'</div>':''}${b.running?(b.towerRun?`<div class="row towerRun"><small>${hubLabel('Besiegt','Cleared','Пройдено')}: ${b.towerRun.cleared} · $${compact(b.towerRun.cash)} · ${compact(b.towerRun.xp)} XP</small><button onclick="stopTower()" ${b.towerRun.stop?'disabled':''}>${b.towerRun.stop?hubLabel('Stopp vorgemerkt','Stopping after floor','Остановка после этажа'):hubLabel('Nach Welle stoppen','Stop after wave','Стоп после волны')}</button></div>`:''):`<div class="result combatRewards"><div class="row"><small>${b.o.expedition?(b.win?hubLabel('Beute vorgemerkt','Loot banked','Добыча сохранена'):hubLabel('Rückzug','Retreat','Отступление')):b.towerRun?'':b.win?`+${num(b.cashPaid??b.o.g)} $ · +${num(b.xpPaid??b.o.x)} XP`:'Keine Belohnung'}</small></div>${!b.win&&b.o.arena?`<small>${hubLabel('Arena-Sperre: ','Arena lockout: ','Блокировка арены: ')+longTime(arenaLeft())}</small>`:''}${b.towerRun?`<small class="gold">${hubLabel("Gesamter Lauf","Total run","Весь забег")}: ${b.towerRun.cleared} · $${num(b.towerRun.cash)} · ${num(b.towerRun.xp)} XP · ◆ ${num(b.towerRun.gems)}${b.towerRun.reason==='full'?" · "+hubLabel("Rucksack voll","Backpack full","Рюкзак полон"):""}</small>`:""}${b.activityReward&&!b.activityLoot?.qty&&!b.activityLoot?.crystals?`<small class="materialReward">${hubLabel('Aktivitätsfund','Activity find','Находка')}: ${logEscape(b.activityReward)}</small>`:''}${kwLootReveal(b)}</div></div><div class="row fightResultActions">${!b.win&&!b.o.vip&&(b.o.d!==undefined||b.o.tower)&&!b.o.activity&&!b.o.expedition&&!b.o.arena?`<button onclick="retryDungeon()">${hubLabel('Erneut versuchen','Try again','Попробовать снова')}</button>`:''}<button class="primary" onclick="leave()">${hubLabel('Weiter','Continue','Продолжить')}</button></div>`}`}

const roomArt=["@@LOCAL:1956b9e9acf9c0cc154a.webp@@", "@@LOCAL:f986279bfdcb58a9cbc5.webp@@", "@@LOCAL:4558e905757753bd7dca.webp@@", "@@LOCAL:5fdad587ab03fa098afd.webp@@", "@@LOCAL:afdb6e62541e791ef3c7.webp@@", "@@LOCAL:59e5ded6944b97c64a4c.webp@@", "@@LOCAL:d9c82f6d0d5e8d65952a.webp@@", "@@LOCAL:8e0b5a6174739da7aef5.webp@@", "@@LOCAL:cad2bdbfe4c0e0d7cc76.webp@@", "@@LOCAL:e8d7f2e61969dd8fb3db.webp@@", "@@LOCAL:d413865417e6c3a8b576.webp@@", "@@LOCAL:eb8d132f99ea1ca23490.webp@@"];
const rooms=[['Werkstatt der letzten Schraube',17,'Schaden'],['Büro für kreative Buchhaltung',15,'Abenteuer-Cash'],['Sofa der höheren Erholung',4,'Kürzere Regenerationszeit'],['Lager für fragwürdige Beute',7,'Lootchance'],['Schmuggelregal der stillen Hoffnung',13,'Kristall-Fundchance'],['Trainingsmatte des gepflegten Leidens',6,'Günstigeres Training'],['Routenkarte aus Restholz',18,'Kürzere Reisezeit'],['Lackierkabine der Überzeugung',9,'Günstigere Cash-Angebote'],['Wachhäuschen der selektiven Aufmerksamkeit',20,'Nachtdienstlohn'],['Rohrleitung der Erleuchtung',23,'Opfer-Mana'],['Kühlschrank der Sonderangebote',24,'Günstigere Kioskpreise'],['Aufzug mit TÜV-Alibi',17,'Turm-Cash'],['Edelsteinwerkbank',17,'Kürzere Fusionszeit']];
function roomCost(i,state=s){return Math.round((900+180*i)*(1+state.rooms[i])**1.45)}
function bonusText(i,l=s.rooms[i]){return ([2,5,6,7,10,12].includes(i)?'−':'+')+(100*roomBonus(i,l)).toFixed(3).replace('.',',')+([3,4].includes(i)?' Prozentpunkte':' %')}
function roomMaterials(i,state=s){let l=state.rooms[i],f=Math.pow(l+1,1.18),req={scrap:Math.min(90,Math.ceil(2*f)),bolts:Math.min(90,Math.ceil(f))};let extra=['tape','tape','rubber','tape','wire','rubber','tape','oil','bolts','rubber','electronics','precision','wire'][i];if(state.level>=MATERIAL_GATES[extra]&&l>=1)req[extra]=Math.min(60,(req[extra]||0)+Math.ceil(f));if(l>=5&&state.level>=8)req.electronics=Math.min(60,(req.electronics||0)+Math.ceil(f*.6));if(l>=12&&state.level>=25)req.precision=Math.min(50,(req.precision||0)+Math.ceil(f*.4));return req}
function canUpgradeRoom(i){if(!kwFeatureAllowed('Ausbau'))return false;if((i===12&&s.level<20)||(i===9&&s.level<10))return false;return Number.isInteger(i)&&i>=0&&i<rooms.length&&!s.roomJob&&!battle?.running&&s.gold>=roomCost(i)&&Object.entries(roomMaterials(i)).every(([k,n])=>materialCount(k)>=n)}
function roomDetail(i){if(!Number.isInteger(i)||i<0||i>=rooms.length)return;regen();let r=rooms[i];$('modal').hidden=false;$('modal').innerHTML=`<div class="sheet"><div class="row"><b>${hubLabel('Garagenprojekt','Garage project','Проект гаража')}</b><button onclick="closeItem()">×</button></div><div class="itemintro"><img src="${roomArt[i]}"><h3>${r[0]}</h3></div><b>${hubLabel('Ausbaustufe','Upgrade level','Уровень улучшения')} ${s.rooms[i]} → ${s.rooms[i]+1}</b><small>${r[2]}: ${bonusText(i)} → ${bonusText(i,s.rooms[i]+1)}</small><div class="upgradeMats">${Object.entries(roomMaterials(i)).map(([k,n])=>`<div class="row"><img src="${materialArt(k)}" alt=""><span>${materialName(k)}</span><b class="${materialCount(k)>=n?'gain':'loss'}">${fmt(materialCount(k))}/${fmt(n)}</b></div>`).join('')}</div><div class="row"><b>$${fmt(roomCost(i))}</b><small>${longTime(roomDuration(i))}</small></div><button class="primary" onclick="upgradeRoom(${i})" ${canUpgradeRoom(i)?'':'disabled'}>${hubLabel('Ausbau starten','Start upgrade','Начать улучшение')}</button></div>`}
function upgradeRoom(i){regen();if(!canUpgradeRoom(i))return;let cost=roomCost(i),req=roomMaterials(i);if(!consumeMaterials(req))return;let now=Date.now();s.gold-=cost;s.roomJob={i,start:now,end:now+roomDuration(i)};AudioGame.fx('build');closeItem();note('Ausbau gestartet: '+rooms[i][0]);render()}
function jobUI(){let j=s.roomJob;if(!j)return '<small>Ein Garagenauftrag · unabhängig vom Hauptquartier · läuft offline</small>';let left=Math.max(0,j.end-Date.now());return `<div class="buildStatus"><div class="row"><b>${rooms[j.i][0]}</b><span id="buildClock">${longTime(left)}</span></div><div class="bar"><i id="buildBar" style="width:${clamp(100*(Date.now()-j.start)/Math.max(1,j.end-j.start),0,100)}%"></i></div></div>`}

const pfArt='@@LOCAL:ca6eb7a359378a7c2b67.webp@@';
const pfNpcName='Onkel Pfandimir';
const pfIcons=[0,1,2,4,11,12,14,17,18,22,23,24,26,29,33,34];
const pfMaxMoves=15;
let pfCash=0,pfGems=0;
function pfState(){s.pf??={round:null,wins:0,best:null,earned:0};let f=s.pf;f.wins??=0;f.best??=null;f.earned??=0;f.losses??=0;f.played??=f.wins;f.netCash??=0;f.netGems??=0;if(f.round?.hideAt&&Date.now()>=f.round.hideAt){f.round.open=[];f.round.hideAt=0}return f}
function pfShuffle(a){for(let i=a.length-1;i>0;i--){let j=rand(i+1);[a[i],a[j]]=[a[j],a[i]]}return a}
function pfBalance(v,max){return Math.max(0,Math.min(Math.floor(Math.max(0,max)),Math.floor(Number(v)||0)))}
function pfCashMax(){return Math.min(s.gold,100+s.level*100)}function pfGemMax(){return Math.min(s.premium,2+Math.floor(s.level/5))}function pfSet(kind,v){let cash=kind==='cash',n=pfBalance(v,cash?pfCashMax():pfGemMax());if(cash)pfCash=n;else pfGems=n;for(let id of [kind+'Range',kind+'Amount']){let el=$(id);if(el)el.value=n}let btn=$('pfStartBtn');if(btn)btn.textContent=pfCash||pfGems?'Runde starten':'Gratis üben';}
function pfNew(){let f=pfState();if(battle?.running||f.round&&!f.round.done)return;let cash=pfBalance(pfCash,pfCashMax()),gems=pfBalance(pfGems,pfGemMax());s.gold-=cash;s.premium-=gems;let icons=pfShuffle([...pfIcons]).slice(0,6);f.round={cards:pfShuffle([...icons,...icons]),matched:[],open:[],hideAt:0,moves:0,done:false,prize:0,stakeCash:cash,stakeGems:gems,base:0,rules:16};note('Pfandimir mischt die Karten.');AudioGame.voice('pfStart');render()}
function pfMultiplier(m,rules=16){return rules===16?(m<=7?1.75:m<=9?1.25:m<=11?1:m<=13?.5:0):(m<=8?2:m<=10?1.5:m<=12?1:m<=14?.5:0)}
function pfFinish(r,complete){if(r.done)return;let f=pfState(),legacy=r.stakeCash===undefined;let factor=complete?pfMultiplier(r.moves,r.rules||12):0;r.done=true;r.complete=complete;r.hideAt=0;r.open=[];r.factor=factor;r.prize=legacy&&complete?Math.round(r.base*(1+Math.max(0,12-r.moves)/12)):Math.floor((r.stakeCash||0)*factor);r.gemPrize=Math.floor((r.stakeGems||0)*factor);s.gold+=r.prize;s.premium+=r.gemPrize;f.played++;f.earned+=r.prize;f.netCash+=r.prize-(r.stakeCash||0);f.netGems+=r.gemPrize-(r.stakeGems||0);if(complete){kwActivityTick();f.wins++;f.best=f.best===null?r.moves:Math.min(f.best,r.moves)}if(!complete||factor<1&&!legacy)f.losses++;note(complete?'Pfandspiel abgeschlossen.':'Pfandspiel verloren.');AudioGame.fx(complete&&factor>=1?'win':'lose');AudioGame.voice(complete&&factor>=1?'pfWin':'pfLose');save()}
function pfAbort(){let r=pfState().round;if(!r||r.done||!confirm('Runde abbrechen? Der Einsatz verfällt.'))return;pfFinish(r,false);render()}
function pfFlip(i){let f=pfState(),r=f.round;if(page!=='Pfandspiel'||battle?.running||!r||r.done||!Number.isInteger(i)||i<0||i>=12||r.matched.includes(i)||r.open.includes(i)||r.hideAt)return;r.open.push(i);if(r.open.length===2){r.moves++;let [a,b]=r.open;if(r.cards[a]===r.cards[b]){r.matched.push(a,b);r.open=[];AudioGame.fx('loot2');if(r.matched.length===12)pfFinish(r,true);else if(r.stakeCash!==undefined&&r.moves>=pfMaxMoves)pfFinish(r,false);else AudioGame.voice('pfMatch')}else{if(r.stakeCash!==undefined&&r.moves>=pfMaxMoves){pfFinish(r,false);render();return}AudioGame.voice('pfMiss');r.hideAt=Date.now()+gmTime('memory',850);let current=r;setTimeout(()=>{let f=pfState();if(f.round!==current||current.done)return;if(current.stakeCash!==undefined&&current.moves>=pfMaxMoves)pfFinish(current,false);save();if(page==='Pfandspiel'&&!battle?.running)render()},gmTime('memory',900))}}save();render()}
function pfView(){let f=pfState(),r=f.round;if(r&&!r.done&&r.stakeCash!==undefined&&r.moves>=pfMaxMoves&&!r.hideAt)pfFinish(r,false);let host=`<div class="panel pfHost"><img src="${pfArt}" alt="Onkel Pfandimir"><div><b>Onkel Pfandimir</b><p>Pfandbon-Paare · ${f.played} Runden</p><small>Rekord: ${f.best===null?'—':f.best+' Züge'} · Kein Echtgeld</small></div></div>`;if(!r||r.done){pfCash=pfBalance(pfCash,pfCashMax());pfGems=pfBalance(pfGems,pfGemMax());let controls=(kind,label,n,max)=>`<label class="pfStake"><span>${label} <small>Max. Einsatz: ${num(max)}</small></span><input id="${kind}Amount" type="number" min="0" max="${Math.floor(max)}" step="1" inputmode="numeric" value="${n}" oninput="pfSet('${kind}',this.value)"><input id="${kind}Range" aria-label="${label}" type="range" min="0" max="${Math.floor(max)}" step="1" value="${n}" oninput="pfSet('${kind}',this.value)"></label>`;let net=(n)=>`${n>0?'+':''}${fmt(n)}`,result=r?.done?`<div class="pfLast"><b>${r.complete===false?'Verloren':'Runde beendet'} · ${r.moves} Züge</b><small>Auszahlung: $${fmt(r.prize||0)} · ◆ ${fmt(r.gemPrize||0)}${r.stakeCash!==undefined?' · Netto: '+net((r.prize||0)-r.stakeCash)+' $ / '+net((r.gemPrize||0)-r.stakeGems)+' ◆':''}</small></div>`:'';return host+`<div class="panel pfSetup grow">${result}<b>Einsatz wählen</b>${controls('cash','Cash ($)',pfCash,pfCashMax())}${controls('gems','Kristalle (◆)',pfGems,pfGemMax())}<small>6 Paare · maximal 15 Züge · 0 Einsatz = Übungsrunde</small><div class="pfRates"><span>6–7 Züge <b>1,75×</b></span><span>8–9 <b>1,25×</b></span><span>10–11 <b>1×</b></span><span>12–13 <b>0,5×</b></span><span>14–15 / nicht fertig <b>0×</b></span></div><small>Auszahlung inklusive Einsatz, abgerundet. Bei 0× verfällt der Einsatz. Nur erspielte Währung. Einsatzlimit steigt mit deinem Level.</small></div><button id="pfStartBtn" class="primary" onclick="pfNew()">${pfCash||pfGems?'Runde starten':'Gratis üben'}</button>`}return host+`<div class="panel row pfInfo"><span>Paare <b>${r.matched.length/2}/6</b></span><span>Züge <b>${r.moves}${r.stakeCash===undefined?'':'/'+pfMaxMoves}</b></span><span>$${fmt(r.stakeCash||0)} · ◆ ${r.stakeGems||0}</span></div><div class="panel pfBoard">${r.cards.map((v,i)=>{let m=r.matched.includes(i),o=m||r.open.includes(i);return `<button class="pfCard ${m?'matched':o?'open':''}" aria-label="Karte ${i+1}${m?' gefunden':o?' aufgedeckt':' verdeckt'}" ${m||o||r.hideAt?'disabled':''} onclick="pfFlip(${i})">${o?`<img src="${sprites[v]}" alt="Gegenstand">${m?'<span class="pfCheck">✓</span>':''}`:'<span>?</span>'}</button>`}).join('')}</div><div class="row"><small class="pfHint">${r.hideAt?'Passt nicht!':r.open.length?'Finde das Gegenstück.':'Decke zwei Karten auf.'}</small><button onclick="pfAbort()">Aufgeben</button></div>`}


const hubArt="@@LOCAL:21736ef0bfffe633b265.webp@@";
function hubLabel(de,en,ru){return missionLabel(de,en,ru)}
function garageView(){let chars=[[npcArt[0],'Mopowitsch',hubLabel('Aufträge','Quests','Задания'),'Missionen', 'quest'],[npcArt[1],'Don Miau',hubLabel('Händler','Shop','Торговец'),'Händler','dealer'],[npcArt[2],'Babuschka',hubLabel('Tresen','Bar','Стойка'),'Kiosk','bar'],[pfArt,'Pfandimir',hubLabel('Pfandspiel','Memory','Пары'),'Pfandspiel','cards']];return `<div class="hubStage grow" style="background-image:url('${hubArt}')"><div class="hubTitle">OROKAI · KURWA SUPPLIES</div>${chars.map(n=>`<button class="hubNPC ${n[4]}" onclick="go('${n[3]}')"><img alt="${n[1]}" src="${n[0]}"><span>${n[1]}<small>${n[2]}</small></span></button>`).join('')}<button class="hubSpot toilet" onclick="go('Opferraum')">${hubLabel('WC · Opferraum','WC · Shrine','Туалет · Алтарь')}</button><button class="hubSpot exit" onclick="go('Nachtdienst')">${hubLabel('Ausgang · Nacht Schicht','Exit · Night shift','Выход · Ночная смена')}</button><button class="hubSpot loft" onclick="go('Ausbau')">${hubLabel('Ausbau','Upgrades','Улучшения')} · ${rooms.length}</button>${s.travel?`<button class="hubJourney" onclick="journeyShortcut()">${hubLabel('Reise','Journey','Поездка')} · <span class="journeyTag">${Date.now()>=s.travel.end?'Bereit':missionTime(s.travel.end-Date.now())}</span></button>`:''}</div><button onclick="go('Arena')">${hubLabel('⚔ Hinterhof-Arena','⚔ Backyard arena','⚔ Дворовая арена')}</button>`}

const SHRINE_SLOTS=5;
const SHRINE_MINUTES=[13,14,15,16,17,18,19,20,21];
const SHRINE_MANA=[12,18,25,40,55,75,90,105,125];
function shrineRarity(i){return Math.max(0,Math.min(SHRINE_MINUTES.length-1,rarity47(i)||0))}
function shrineDuration(tier){return gmTime('salvage',SHRINE_MINUTES[tier]*60000)}
function shrineState(){s.shrine??={mana:0,aura:0,last:0};s.shrine.jobs??=[];return s.shrine}
function shrineNeed(){return 100+shrineState().aura*25}
function settleShrine(){let sh=shrineState(),changed=false;for(let j of sh.jobs){if(!j.done&&Date.now()>=j.end){j.done=true;sh.mana+=j.mana;changed=true}}if(changed)save()}
function shrineRecipe(i){
 const tier=shrineRarity(i),pool=materialPool(i.l).filter(m=>m.id!=='scrap');
 const out={scrap:2+tier};
 if(pool.length)out[pick(pool).id]=1+Math.floor(tier/2);
 return out;
}
function sacrifice(id){
 if(s.level<10||battle?.running)return false;
 const sh=shrineState(),k=s.bag.findIndex(i=>i.id===id),item=s.bag[k];
 if(!item||isMaterial(item)||item.locked||sh.jobs.length>=SHRINE_SLOTS)return false;
 if(!confirm(hubLabel('Item samt eingesetzten Steinen unwiderruflich in die Toilette werfen?','Permanently throw item and socketed gems into the toilet?','Безвозвратно бросить предмет вместе с камнями в унитаз?')))return false;
 const tier=shrineRarity(item),duration=shrineDuration(tier);
 const start=Math.max(Date.now(),...sh.jobs.filter(j=>!j.done).map(j=>j.end));
 const job={id:uid(),item,start,end:start+duration,materials:shrineRecipe(item),mana:Math.floor(SHRINE_MANA[tier]*(1+roomBonus(9))),done:false};
 s.bag.splice(k,1);
 sh.jobs.push(job);kwBoardRecord('sacrifices');
 sh.last=0;
 AudioGame.fx('shrineOffer');
 closeItem();save();render();
 return true;
}
function claimSalvage(id){if(s.level<10)return false;settleShrine();let sh=shrineState(),j=sh.jobs.find(x=>x.id===id);if(!j?.done||battle?.running)return false;for(let [k,n] of Object.entries(j.materials))j.materials[k]-=addMaterial(k,n);if(Object.values(j.materials).every(n=>!n))sh.jobs=sh.jobs.filter(x=>x!==j);AudioGame.fx('shrineCollect');save();render();return true}
function flushShrine(){if(s.level<10)return false;settleShrine();let sh=shrineState(),need=shrineNeed();if(sh.mana<need||bagFull()||battle?.running)return false;let drop=make(regularBase(),Math.max(1,s.level),Math.max(3,rarity(s.level)));sh.mana-=need;sh.aura++;AudioGame.fx('shrineFlush');rememberItem(drop);let dest=inventoryReceiveGear(drop,true);if(dest==='sell'){render();return true}AudioGame.fx('loot'+drop.r);note((dest==='store'?hubLabel('Auto-Einlagern: ','Auto-stored: ','На склад: '):hubLabel('Die heilige Spülung: ','The sacred flush: ','Священный смыв: '))+name(drop));render();return true}
function shrineView(){settleShrine();let sh=shrineState();return `<div class="panel shrinePanel"><h3>${hubLabel('WC der heiligen Spülung','Toilet of Sacred Flushing','Туалет священного смыва')}</h3><b>Aura ${sh.aura} · ${sh.mana}/${shrineNeed()} Mana</b><div class="bar"><i style="width:${Math.min(100,100*sh.mana/shrineNeed())}%"></i></div><button class="primary" onclick="flushShrine()" ${sh.mana<shrineNeed()||bagFull()?'disabled':''}>${hubLabel('Heilige Spülung · Item abholen','Sacred flush · Claim item','Священный смыв · Получить предмет')}</button></div><div class="salvageJobs">${Array.from({length:SHRINE_SLOTS},(_,k)=>{let j=sh.jobs[k];return j?`<div class="panel salvageJob"><img src="${itemArt(j.item)}"><div><b>${j.done?hubLabel('Fertig','Ready','Готово'):j.start>Date.now()?hubLabel('Warteschlange','Queued','В очереди'):hubLabel('Wird verwertet','Processing','Переработка')}</b><small id="salvageClock${k}">${j.done?hubLabel('Materialien abholen','Collect materials','Забрать материалы'):longTime(j.end-Date.now())}</small><small>${Object.entries(j.materials).filter(([k,n])=>n).map(([k,n])=>materialName(k)+' ×'+n).join(' · ')}</small></div><button onclick="claimSalvage('${j.id}')" ${j.done?'':'disabled'}>${hubLabel('Abholen','Collect','Забрать')}</button></div>`:`<div class="panel salvageJob empty"><small>${hubLabel('Freier Toilettenplatz','Free toilet slot','Свободное место в туалете')}</small></div>`}).join('')}</div><small>${hubLabel('Rucksack · Item antippen, um es in die Toilette zu werfen','Backpack · Tap an item to throw it into the toilet','Рюкзак · Нажми на предмет, чтобы бросить его в унитаз')} · ${longTime(shrineDuration(0))}–${longTime(shrineDuration(SHRINE_MINUTES.length-1))}</small><div class="shrineGrid grow">${Array.from({length:BAG_CAP},(_,k)=>{let i=bagAt(k);return i&&!isMaterial(i)?slot(i,sh.jobs.length<SHRINE_SLOTS?`sacrifice('${i.id}')`:''):slot(null,'')}).join('')}</div>`}
function updateShrineClock(){let sh=shrineState(),before=sh.jobs.filter(j=>j.done).length;settleShrine();if(page!=='Opferraum')return;if(before!==sh.jobs.filter(j=>j.done).length){render();return}sh.jobs.forEach((j,k)=>{let c=$('salvageClock'+k);if(c&&!j.done)c.textContent=longTime(j.end-Date.now())})}

function roomsView(){let pages=Math.ceil(rooms.length/4);roomPage=clamp(roomPage,0,pages-1);return `<div class="panel buildInfo">${jobUI()}</div><div class="roomgrid grow">${rooms.slice(roomPage*4,roomPage*4+4).map((r,k)=>{let i=roomPage*4+k;return `<div class="panel roomcard"><img src="${roomArt[i]}" alt=""><div><b>${r[0]} · St. ${s.rooms[i]}</b><small>${r[2]}: ${bonusText(i)} → ${bonusText(i,s.rooms[i]+1)}</small><small>${s.roomJob?.i===i?'Im Ausbau':longTime(roomDuration(i))+' · $'+num(roomCost(i))}</small><button onclick="roomDetail(${i})">${s.roomJob?.i===i?'Bau läuft':hubLabel('Material & Ausbau','Materials & upgrade','Материалы и улучшение')}</button></div></div>`}).join('')}</div><div class="row"><button ${roomPage===0?'disabled':''} onclick="roomPage--;render()">‹</button><small>Projekte ${roomPage+1}/${pages}</small><button ${roomPage===pages-1?'disabled':''} onclick="roomPage++;render()">›</button></div>`}
function codexView(){let c=codexCount(),isItem=codexTab==='items',entries=isItem?catalog.map((a,i)=>({name:a[0],type:i,key:a[0],group:slots[a[1]]})):foeCatalog,known=e=>!!s.codex[isItem?'items':'foes'][e.key],list=codexFilter?entries.filter(e=>known(e)):entries,per=12,pages=Math.max(1,Math.ceil(list.length/per));codexPage=clamp(codexPage,0,pages-1);return `<div class="panel codexTop"><div class="row"><b>Chronik der fragwürdigen Taten</b><strong class="gold">${(c.ratio*100).toFixed(1)} %</strong></div><div class="bar"><i style="width:${100*c.ratio}%"></i></div><div class="row"><small>${c.found}/${c.total} entdeckt</small><b class="gold">+${(c.ratio*100).toFixed(1)} % XP</b></div></div><div class="row mode"><button class="${isItem?'active':''}" onclick="setCodex('items')">Items ${c.items}/${catalog.length}</button><button class="${!isItem?'active':''}" onclick="setCodex('foes')">Gegner ${c.foes}/${foeCatalog.length}</button></div><div class="row"><small>${isItem?'Jeder Grundgegenstand zählt einmal.':'Abenteuer, Bosse und Turmtypen.'}</small><button onclick="codexFilter=!codexFilter;codexPage=0;render()">${codexFilter?'Alle zeigen':'Nur entdeckt'}</button></div><div class="codexGrid grow">${list.slice(codexPage*per,(codexPage+1)*per).map(e=>`<button class="codexEntry ${known(e)?'':'unknown'}" onclick="codexDetail('${isItem?'items':'foes'}',${entries.indexOf(e)})"><img alt="" src="${isItem?itemArt({a:e.type}):codexPortrait(e)}"><span>${known(e)?e.name:'???'}</span></button>`).join('')}${!list.length?'<small>Noch keine Einträge entdeckt.</small>':''}</div><div class="row kwDungeonPager kwCodexPager"><button aria-label="${hubLabel('Vorige Seite','Previous page','Предыдущая страница')}" onclick="codexPage--;render()" ${codexPage===0?'disabled':''}>‹</button><div class="kwDungeonPagerCenter"><small>${hubLabel('Seite','Page','Страница')} ${codexPage+1}/${pages}</small></div><button aria-label="${hubLabel('Nächste Seite','Next page','Следующая страница')}" onclick="codexPage++;render()" ${codexPage===pages-1?'disabled':''}>›</button></div>`}
function setCodex(t){codexTab=t;codexPage=0;render()}
function codexDetail(t,i){let item=t==='items',e=item?{key:catalog[i][0],name:catalog[i][0],type:i,group:slots[catalog[i][1]]}:foeCatalog[i];if(!e)return;let k=!!s.codex[t][e.key];$('modal').hidden=false;$('modal').innerHTML=`<div class="sheet"><div class="row"><b>${k?e.name:'Unentdeckter Eintrag'}</b><button class="close" onclick="closeItem()">×</button></div><img class="codexBig ${k?'':'unknownImg'}" src="${item?itemArt({a:e.type}):codexPortrait(e)}"><small>${e.group} · ${k?'Entdeckt':'Noch nicht '+(item?'gefunden':'besiegt')}</small>${k&&item?`<p class="tagline">${flavor({a:i})}</p>`:''}${k&&!item&&e.key.startsWith('mob:')&&(kwHorrorFoe(e.type)||KW_ANIMAL26_FOES[e.type-KW_ANIMAL26_START])?`<p class="tagline">${logEscape(dungeonBossFlavor(e.type,s.lang))}</p>`:''}${item&&isUniqueBase(i)&&i>=UNIQUE_BASE+6?`<small class="gold">${uniqueWindowText(i-UNIQUE_BASE)}</small>`:''}<button onclick="closeItem()">Schließen</button></div>`}
function kioskCost(){return Math.max(1,Math.ceil((40+s.level*10)*(1-roomBonus(10))))}function snack(){regen();let cost=kioskCost();if(s.energy>=100||s.gold<cost)return;let gain=Math.min(20,100-s.energy);s.gold-=cost;s.energy+=gain;if(s.energy===100)s.last=Date.now();AudioGame.fx('snackRefill');AudioGame.voice('kioskSnack');note('Babuschka: Noch '+gain+' Ausdauer für den Weg!');render()}
function kioskView(){return `<div class="panel scene kiosk"><img src="${npcArt[2]}" alt="Babuschka"><h3>Babuschkas Kiosk</h3><p>„Du kämpfst nicht auf leeren Magen!“</p><small>Kein Cooldown. Kein Gemecker. Na gut, ein bisschen Gemecker.</small></div><div class="panel stack"><div class="row"><b>Ausdauer</b><span id="kenergy">${s.energy}/100</span></div><div class="bar"><i id="kbar" style="width:${s.energy}%"></i></div><button class="primary" onclick="snack()" ${s.energy===100||s.gold<kioskCost()?'disabled':''}>Pfandbrot XXL · +20 Ausdauer · ${kioskCost()} $</button><button class="primary" onclick="refill()" ${s.energy===100||s.premium<3?'disabled':''}>Kurwa-Energy · Voll auffüllen · 3 ◆</button><small>Natürlich: +1 Ausdauer alle ${(regenStep()/1000).toFixed(1)} Sekunden.</small></div>`}
const badgeDefs=[['Hinterhof-Diplom','Erreiche Stufe 5',()=>s.level>=5,15],['Pfandbaron','Erreiche Stufe 20',()=>s.level>=20,13],['Klobürsten-Examen','10 Grunditems entdecken',()=>codexCount().items>=10,0],['Inventararchäologe','50 Grunditems entdecken',()=>codexCount().items>=50,15],['Hausordnung besiegt','25 Siege',()=>s.wins>=25,23],['Garagenabitur','Ersten Dungeon abschließen',()=>s.d[0]>=zones[0][2].length,18],['Lift kaputt','10 Turmetagen abschließen',()=>s.tower>=10,33],['Gewerbe angemeldet','5 Garagenstufen ausbauen',()=>s.rooms.reduce((a,b)=>a+b,0)>=5,16],['Nachts auf Strunz','Ersten Nachtdienst abschließen',()=>s.shifts>=1,28],['Schichtlegende','10 Nachtdienste abschließen',()=>s.shifts>=10,32],['Akademie der Ahnungslosen','Kodex zu 50 % füllen',()=>codexCount().ratio>=.5,15],['Bürokratischer Endboss','Alle Storybosse besiegen',()=>s.d.every((n,i)=>n>=zones[i][2].length),5],['Pfandbon-Genie','Erstes Pfandspiel abschließen',()=> (s.pf?.wins||0)>=1,34],['Gedächtnis aus Stahl','Alle sechs Paare in höchstens acht Zügen finden',()=>s.pf?.best!=null&&s.pf.best<=8,15],['Pfandmillionär in Ausbildung','10 Pfandspiele abschließen',()=> (s.pf?.wins||0)>=10,13]];
function checkBadges(){for(let [n,d,ok] of badgeDefs)if(ok()&&!s.badges[n]){s.badges[n]=true;AudioGame.fx('badge')}}function badgeCount(){return badgeDefs.filter(b=>s.badges[b[0]]).length}function badgeView(){return `<div class="panel codexTop"><b>Ruhmeswand der fragwürdigen Leistungen</b><small>${badgeCount()}/${badgeDefs.length} freigeschaltet · rein kosmetisch</small><div class="bar"><i style="width:${100*badgeCount()/badgeDefs.length}%"></i></div></div><div class="codexGrid grow">${badgeDefs.map(b=>`<button class="codexEntry ${s.badges[b[0]]?'':'unknown'}" onclick="badgeDetail(${badgeDefs.indexOf(b)})"><img src="${sprites[b[3]]}"><span>${b[0]}</span></button>`).join('')}</div>`}function badgeDetail(i){let b=badgeDefs[i];$('modal').hidden=false;$('modal').innerHTML=`<div class="sheet"><div class="row"><b>${b[0]}</b><button onclick="closeItem()">×</button></div><img class="codexBig ${s.badges[b[0]]?'':'unknownImg'}" src="${sprites[b[3]]}"><p>${b[1]}</p><small>${s.badges[b[0]]?'Freigeschaltet':'Noch gesperrt'}</small></div>`}
function shiftHourly(){return (65+s.level*12+3*Math.pow(Math.max(0,s.level-20),1.4))*(1+roomBonus(8))}function shiftPay(h){return Math.floor(clamp(Math.round(Number(h)||1),1,24)*shiftHourly())}function setShiftHours(v){shiftHours=clamp(Math.round(Number(v)||1),1,24);let label=$('shiftDuration'),pay=$('shiftPreview');if(label)label.textContent=shiftHours+' h';if(pay)pay.textContent='$'+fmt(shiftPay(shiftHours));let slider=$('shiftSlider');if(slider)slider.value=shiftHours;}function beginShift(){if(s.shift||s.travel||battle?.running)return;shiftHours=clamp(Math.round(Number(shiftHours)||1),1,24);let now=Date.now();s.shift={start:now,end:now+gmTime('shift',shiftHours*3600000),pay:shiftPay(shiftHours),hours:shiftHours};note(hubLabel('Nacht Schicht angetreten.','Night shift started.','Ночная смена началась.'));render()}function claimShift(){if(!s.shift||Date.now()<s.shift.end)return;let pay=s.shift.pay;s.shift=null;s.gold+=pay;kwActivityTick();s.shifts++;s.earnedShift+=pay;AudioGame.fx('cash');AudioGame.voice('shift');note('Feierabend! $'+fmt(pay)+' Cash erhalten.');render()}function cancelShift(){if(!s.shift)return;if(confirm(hubLabel('Nacht Schicht abbrechen? Kein Lohn für diese Schicht.','Cancel night shift? No pay for this shift.','Отменить ночную смену? Оплаты за смену не будет.'))){s.shift=null;note('Schicht abgebrochen.');render()}}
function shiftView(){let j=s.shift,left=j?Math.max(0,j.end-Date.now()):0;return `<div class="panel scene nightScene"><img src="${enemyArt(6)}"><h3>${hubLabel('Nacht Schicht – Auf Strunz','Night shift – Auf Strunz','Ночная смена – Auf Strunz')}</h3><small>„Kontrolliere die Garagen. Der letzte Pfandbon darf nicht entkommen.“</small>${j?`<p class="gold">Schichtlohn: $${fmt(j.pay)}</p><div class="travelClock" id="shiftClock">${left?longTime(left):'Feierabend!'}</div><div class="bar travelBar"><i id="shiftBar" style="width:${clamp(100*(Date.now()-j.start)/Math.max(1,j.end-j.start),0,100)}%"></i></div>`:'<p>Verdiene Cash auch wenn du offline bist.</p><small>Während der Schicht sind Abenteuer gesperrt. Dungeons bleiben möglich.</small>'}</div>${j?`<button class="primary" id="claimShift" onclick="claimShift()" ${left?'disabled':''}>${left?'Schicht läuft …':'Lohn abholen'}</button><button onclick="cancelShift()">Schicht abbrechen</button>`:`<div class="panel shiftPicker"><div class="row"><b>${hubLabel('Arbeitszeit','Shift duration','Длительность смены')}</b><b class="gold" id="shiftDuration">${shiftHours} h</b></div><input id="shiftSlider" type="range" min="1" max="24" step="1" value="${shiftHours}" aria-label="${hubLabel('Arbeitszeit in Stunden','Shift hours','Часы смены')}" oninput="setShiftHours(this.value)"><div class="row"><small>1 h</small><small>24 h</small></div><div class="row shiftPresets">${[1,4,8,12,24].map(h=>`<button onclick="setShiftHours(${h})">${h} h</button>`).join('')}</div><div class="row"><small>${hubLabel('Schichtlohn','Shift pay','Оплата смены')}</small><strong class="gold" id="shiftPreview">$${fmt(shiftPay(shiftHours))}</strong></div></div><button class="primary" onclick="beginShift()" ${s.travel?'disabled':''}>${s.travel?'Abenteuer läuft':hubLabel('Nacht Schicht antreten','Start night shift','Начать ночную смену')}</button>`}`}
function rankView(){return `<div class="panel scene"><h3>Rangliste</h3><p>Dein Profil: Stufe ${s.level} · ${s.wins} Siege · Turm ${s.tower}</p><small>Online-Rangliste folgt erst mit Serveranbindung. Kein fiktiver Rang.</small></div>`}

