// WC label is rendered independently of the route ID.
// Search is a view filter, never a loot-routing rule or destructive action.
let search47='',cat47=0,rar47=-1,type47=-1,tier47=0,material47=-1,family47=-1;
function warehouseSearch47(v){search47=String(v).slice(0,100);warehousePage=0;render()}
function warehouseFilter47(k,v){v=Number(v);if(!Number.isInteger(v))return; if(k==='cat'){cat47=clamp(v,0,3);rar47=type47=-1;tier47=0;material47=family47=-1;}if(k==='material')material47=clamp(v,-1,MATERIALS.length-1);if(k==='family')family47=clamp(v,-1,GEM_FAMILIES.length-1);if(k==='rar')rar47=clamp(v,-1,8);if(k==='type')type47=clamp(v,-1,5);if(k==='tier')tier47=clamp(v,0,100);warehousePage=0;render()}
function warehouseReset47(){search47='';cat47=0;rar47=type47=material47=family47=-1;tier47=0;warehousePage=0;render()}
function warehouseMatches47(i){let m=isMaterial(i),g=m&&gemData(i.material),n=(inventoryName(i)+' '+(m?i.material:catalog[i.a]?.[0]+' '+rarity47Text(rarity47(i))+' '+slots[i.slot])).normalize('NFKC').toLocaleLowerCase();if(search47.trim()&&!search47.normalize('NFKC').toLocaleLowerCase().trim().split(/\s+/).every(x=>n.includes(x)))return false;if(cat47===1&&m||cat47===2&&(!m||g)||cat47===3&&!g)return false;if(cat47===0||cat47===1){if(rar47>=0&&(m||rarity47(i)!==rar47))return false;if(type47>=0&&(m||i.slot!==type47))return false}if(cat47===2&&material47>=0&&i.material!==MATERIALS[material47].id)return false;if(cat47===3&&(tier47>0&&g?.tier!==tier47||family47>=0&&g?.family.id!==GEM_FAMILIES[family47].id))return false;return true}
function warehouseSelect47(k,v,rows){return `<select aria-label="${logEscape(rows[0][1])}" onchange="warehouseFilter47('${k}',this.value)">${rows.map(([id,n])=>`<option value="${id}" ${id===v?'selected':''}>${logEscape(n)}</option>`).join('')}</select>`}
warehouseView=function(){let q=hqState(),raw=warehouseSide==='bag'?s.bag:q.warehouse,arr=raw.filter(warehouseMatches47),pages=Math.max(1,Math.ceil(arr.length/12));warehousePage=clamp(warehousePage,0,pages-1);let L=hubLabel,all=L('Alle','All','Все');return `<button onclick="go('Hauptquartier')">‹ OROKAI COMPLEX</button><div class="row mode"><button class="${warehouseSide==='bag'?'active':''}" onclick="warehouseSwitch('bag')">${L('Rucksack','Backpack','Рюкзак')} ${s.bag.length}/${BAG_CAP}</button><button class="${warehouseSide==='store'?'active':''}" onclick="warehouseSwitch('store')">${L('Lager','Warehouse','Склад')} ${q.warehouse.length}/${warehouseCap()}</button></div><div class="kw47Filters"><div class="row"><input id="warehouseSearch47" type="search" maxlength="100" value="${logEscape(search47)}" placeholder="${L('Name suchen …','Search name …','Поиск имени …')}" onchange="warehouseSearch47(this.value)"><button onclick="warehouseReset47()">${L('Reset','Reset','Сброс')}</button></div><div class="row">${warehouseSelect47('cat',cat47,[[0,L('Alle Kategorien','All categories','Все категории')],[1,L('Ausrüstung','Gear','Экипировка')],[2,L('Material','Materials','Материалы')],[3,L('Edelsteine','Gems','Самоцветы')]])}${cat47<2?warehouseSelect47('rar',rar47,[[-1,L('Alle Seltenheiten','All rarities','Все редкости')],...Array.from({length:9},(_,k)=>[k,rarity47Text(k)])]):cat47===3?warehouseSelect47('tier',tier47,[[0,L('Alle Stufen','All tiers','Все уровни')],...Array.from({length:100},(_,k)=>[k+1,'T'+(k+1)])]):''}</div>${cat47<2?warehouseSelect47('type',type47,[[-1,L('Alle Slots','All slots','Все слоты')],...slots.map((n,k)=>[k,n])]):cat47===2?warehouseSelect47('material',material47,[[-1,L('Alle Materialien','All materials','Все материалы')],...MATERIALS.map((m,k)=>[k,materialName(m.id)])]):warehouseSelect47('family',family47,[[-1,L('Alle Edelsteinarten','All gem types','Все типы самоцветов')],...GEM_FAMILIES.map((g,k)=>[k,hubLabel(...g.n)])])}<small>${arr.length}/${raw.length} ${L('Treffer','matches','совпадений')} · ${L('Suche ändert keine Auto-Filter.','Search does not change auto-filters.','Поиск не меняет автофильтры.')}</small></div><div class="row"><button onclick="${warehouseSide==='bag'?'sortBag()':'sortWarehouse()'}">${L('Sortieren / Stapeln','Sort / stack','Сортировать / объединить')}</button><button onclick="warehouseSweep()" ${inventoryAutoMove().enabled?'':'disabled'}>${L('Filter einlagern','Store matches','Перенести по фильтрам')}</button></div><div class="hqInventory grow">${Array.from({length:12},(_,j)=>{let i=arr[warehousePage*12+j];return `<div class="hqInventoryCell">${i?slot(i,`warehouseMove('${i.id}')`):'<div class="slot empty">·</div>'}<small${i?'':' aria-hidden="true"'}>${i?logEscape(inventoryName(i)):'&nbsp;'}</small></div>`}).join('')}</div><div class="row"><button onclick="warehousePage--;render()" ${warehousePage===0?'disabled':''}>‹</button><small>${warehousePage+1}/${pages}</small><button onclick="warehousePage++;render()" ${warehousePage+1>=pages?'disabled':''}>›</button></div>`};
function gmSpecial47(kind,k=0){if(!gmAllowed()||!gmState().enabled||battle?.running)return false;let need=kind==='set'?GEAR_SLOTS:3;if(s.bag.length+need>BAG_CAP){note(hubLabel('Nicht genug freie Rucksackplätze.','Not enough free backpack slots.','Недостаточно места в рюкзаке.'));render();return false}for(let j=0;j<need;j++){let slotId=kind==='set'?j:j*2,a=kind==='set'&&SET47_BASES[k]?.[slotId]>=0?SET47_BASES[k][slotId]:pick(REGULAR_POOL.filter(a=>catalog[a][1]===slotId)),i=make(a,s.level,kind==='set'?4:5);special47(i,kind,kind==='set'?k:j);s.bag.push(i);rememberItem(i)}save();render();return true}
const old47GMView=gmView;gmView=function(){return old47GMView().replace('<div class="gmActions">','<div class="gmActions">'+SET47.map((x,k)=>`<button onclick="gmSpecial47('set',${k})" ${gmState().enabled?'':'disabled'}>Set · ${hubLabel(...x.n)}</button>`).join('')+`<button onclick="gmSpecial47('myth')" ${gmState().enabled?'':'disabled'}>${hubLabel('Mythische Testitems','Mythic test gear','Мифические тестовые предметы')}</button>`)};

window.__events=[];
for(const k of ['scene','fx']){AudioGame[k]=function(v,delay){if(skippingBattle&&k==='fx'&&!['win','lose','level','loot0','loot1','loot2','loot3','loot4','loot5','gem','key'].includes(v))return;if(k==='fx'&&delay&&window.kwCombatFx){window.kwCombatFx(v,delay);return;}if(k==='fx')window.__events.push([k,v]);if(window.__events.length>60)window.__events.shift();};}
AudioGame.unlock=()=>window.kwAudioControls.unlock();
AudioGame.set=(key,value)=>{window.kwAudioControls.set(key,value);const label=$('audioVal_'+key);if(label)label.textContent=value+' %'};
AudioGame.toggle=()=>{window.kwAudioControls.toggle();render()};
AudioGame.status=()=>window.localAudioStatus();
window.__canReloadForUpdate=()=>page!=='Kampf'&&!battle?.running&&$('modal').hidden;
function updateAdventureBar(){
 const bar=$('adventureBar');if(!bar)return;
 const blocked=onboard52||page==='Profile'||page==='Kampf'||!!battle?.running;
 const trip=s.travel,left=trip?Math.max(0,trip.end-Date.now()):0;
 const progress=trip?clamp(100*(Date.now()-trip.start)/Math.max(1,trip.end-trip.start),0,100):0;
 const title=trip?(trip.o?.name||missionLabel('Abenteuer','Adventure','Приключение')):missionLabel('Abenteuer','Adventure','Приключение');
 let state=page==='Kampf'?(battle?.running?missionLabel('Kampf läuft','In combat','Идёт бой'):missionLabel('Kampf beendet','Combat finished','Бой окончен')):trip?(left?missionTime(left):missionLabel('Bereit','Ready','Готово')):missionLabel('Aufträge öffnen','Open quests','Открыть задания');
 if(trip&&!left&&bagFull()&&page!=='Kampf')state=missionLabel('Rucksack voll','Backpack full','Рюкзак полон');
 bar.disabled=blocked;bar.classList.toggle('ready',!!trip&&!left&&page!=='Kampf');bar.classList.toggle('idle',!trip);
 bar.style.setProperty('--kw-adventure-progress',progress+'%');
 bar.classList.toggle('active',page==='Missionen');
 bar.title=title+' · '+state;
 bar.setAttribute('aria-label',title+' · '+state);
}

let kwPresentPending=false,kwSpeechStamp='',kwSpeechAnchor=null,kwCrystalRoots=new WeakMap();
function kwDecorateCrystals(root){
 if(!root)return;
 // Only text nodes containing a literal currency glyph are transformed.
 const walker=document.createTreeWalker(root,NodeFilter.SHOW_TEXT),nodes=[];
 while(walker.nextNode()){const n=walker.currentNode;if(n.nodeValue.includes('◆'))nodes.push(n)}
 for(const node of nodes){const fragment=document.createDocumentFragment();node.nodeValue.split('◆').forEach((v,i)=>{if(i){const img=document.createElement('img');img.className='crystal52Icon';img.src='@@LOCAL:kw52_crystal.webp@@';img.alt=hubLabel('Kristalle','Crystals','Кристаллы');fragment.append(img)}fragment.append(document.createTextNode(v))});node.replaceWith(fragment)}
}
function kwPresent(){
 const app=$('app');if(!app)return;
 chat46Sync();updateAdventureBar();
 if(typeof kwBattleInspectSync==='function')kwBattleInspectSync();
 const sub=$('npcSubtitle'),anchor=app.querySelector('.arena,.shophead,.kiosk,.pfHost,.missionScene');
 const speech=page==='Kampf'&&battle?['player','enemy'].map(k=>kwFightSpeechLine(battle,k)):sub&&!sub.hidden?sub.textContent:'';
 const stamp=JSON.stringify([page,!!battle?.running,speech,s.lang]);
 if(anchor!==kwSpeechAnchor||stamp!==kwSpeechStamp){
  app.querySelectorAll('.fightSpeech,.npcSpeech,.questDialogue').forEach(e=>e.remove());
  world45Dialogues(app);kwSpeechAnchor=anchor;kwSpeechStamp=stamp;
 }
 for(const root of [$('res'),$('screen'),$('modal')])if(root&&kwCrystalRoots.get(root)!==root.firstChild){kwDecorateCrystals(root);kwCrystalRoots.set(root,root.firstChild)}
 const audioStatus=$('audioStatus');if(audioStatus)audioStatus.textContent=AudioGame.status();
 document.documentElement.lang=s.lang||'de';
 const editor=kwEdit55&&kwCanEdit55()&&page==='Garage'?{selected:kwSelected55,layout:kwLayout55,items:kwMap55.map(r=>({id:r[0],name:r[4]||hubLabel(...r[5])}))}:null;
 window.kwPresentGame?.({scene:audioScene(),events:window.__events.splice(0),tour55:kwTourMeta55(),editor55:editor});
}
window.kwRequestPresentation=function(){
 if(kwPresentPending)return;kwPresentPending=true;
 requestAnimationFrame(()=>{kwPresentPending=false;kwPresent()});
};
function migrateMyth52(){let changed=false;for(let i of [...s.eq,...s.bag,...(hqState().warehouse||[]),...(s.shop||[]).map(o=>o.i)])if(myth47(i)&&Array.isArray(i.mods)&&i.mods.length<8){let n=i.mods.length;extendMyth52(i);if(i.mods.length!==n)changed=true}if(changed)save();return changed}

