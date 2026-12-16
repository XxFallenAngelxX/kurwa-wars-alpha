// Stable gem family IDs and tiers. Gems are stackable bag entries, but not ordinary material drops or shop stock.
const GEM_FAMILIES=[
 {id:'ruby',stat:0,color:'#e85b58',n:['Rubin','Ruby','Рубин']},
 {id:'emerald',stat:1,color:'#49cb82',n:['Smaragd','Emerald','Изумруд']},
 {id:'sapphire',stat:2,color:'#548ff4',n:['Saphir','Sapphire','Сапфир']},
 {id:'amethyst',stat:3,color:'#b275eb',n:['Amethyst','Amethyst','Аметист']},
 {id:'topaz',stat:4,color:'#efbd4d',n:['Topas','Topaz','Топаз']}
];
const GEM_CACHE=new Map();
roomArt.push('@@LOCAL:kw_gem_workbench.webp@@');
function gemId(f,t){return 'gem:'+f+':'+t}
function gemData(k){if(typeof k!=='string')return null;let m=/^gem:([a-z]+):([1-9]\d*)$/.exec(k);if(!m)return null;let family=GEM_FAMILIES.find(f=>f.id===m[1]),tier=Number(m[2]);return family&&Number.isSafeInteger(tier)&&tier<=100?{family,tier}:null}
function gemPower(t){return Math.round(6*Math.pow(t,1.8))}
const GEM_ART=Object.freeze({"ruby":"@@LOCAL:kw_gem_ruby.webp@@","emerald":"@@LOCAL:kw_gem_emerald.webp@@","sapphire":"@@LOCAL:kw_gem_sapphire.webp@@","amethyst":"@@LOCAL:kw_gem_amethyst.webp@@","topaz":"@@LOCAL:kw_gem_topaz.webp@@"});
function gemArt(f){return GEM_ART[f.id]??''}
const baseMaterialDef=materialDef;
materialDef=function(k){let g=gemData(k);if(!g)return baseMaterialDef(k);if(!GEM_CACHE.has(k)){let {family:f,tier:t}=g;GEM_CACHE.set(k,{id:k,art:gemArt(f),n:f.n.map((n,j)=>n+' · '+['Stufe','Tier','Уровень'][j]+' '+t),d:['Drei gleiche Steine ergeben einen besseren. Einmal eingesetzt, bleibt der Stein im Item.','Fuse three matching gems into a higher tier. Socketing is permanent.','Три одинаковых камня дают один лучшего уровня. Вставка необратима.']})}return GEM_CACHE.get(k)};
const baseIsMaterial=isMaterial;isMaterial=function(i){return baseIsMaterial(i)||!!gemData(i?.material)};
function gemStat(g){return attrs[g.family.stat]}
function gemItem(id){return s.bag.find(i=>i.id===id&&!isMaterial(i))||s.eq.find(i=>i?.id===id)}
function socketList(i){if(!i||isMaterial(i))return [];if(!Array.isArray(i.sockets)){let h=0;for(let c of String(i.id))h=(Math.imul(h,31)+c.charCodeAt(0))>>>0;i.sockets=h%100<(i.r>=3?55:35)?Array(i.r>=4&&h%5===0?2:1).fill(null):[];}return i.sockets}
const gemMake=make;make=function(...a){let i=gemMake(...a);socketList(i);return i};
const gemPrice=price;price=function(i){return gemPrice(i)+socketList(i).reduce((n,k)=>{let g=gemData(k);return n+(g?Math.round(25*gemPower(g.tier)):0)},0)};
function socketGem(id,index,k){if(s.level<20)return false;let i=gemItem(id),g=gemData(k);if(battle?.running||!i||!g||!Number.isInteger(index)||index<0||index>=socketList(i).length||i.sockets[index]!==null||materialCount(k)<1)return false;if(!confirm(hubLabel('Stein dauerhaft einsetzen? Aussockeln ist nicht möglich.','Socket permanently? Removal is not possible.','Вставить навсегда? Извлечение невозможно.')))return false;if(!consumeMaterials({[k]:1}))return false;i.sockets[index]=k;i.v[g.family.stat]+=gemPower(g.tier);AudioGame.fx('equip');save();render();showItem(id,false);return true}
function socketMarkup(i,editable){if(s.level<20)return '';let list=socketList(i);if(!list.length)return '';return `<div class="socketPanel"><b>${hubLabel('Sockel','Sockets','Гнёзда')} · ${list.filter(Boolean).length}/${list.length}</b>${list.map((k,j)=>{let g=gemData(k);return g?`<div class="row socketLine"><img src="${materialArt(k)}"><span>${materialName(k)}</span><b class="gain">+${fmt(gemPower(g.tier))} ${gemStat(g)}</b></div>`:`<div class="row socketLine"><span class="emptySocket">◇</span><span>${hubLabel('Freier Sockel','Empty socket','Свободное гнездо')}</span>${editable?`<button onclick="chooseSocket('${i.id}',${j})">${hubLabel('Einsetzen','Socket','Вставить')}</button>`:''}</div>`}).join('')}</div>`}
function chooseSocket(id,index){if(s.level<20)return;let i=gemItem(id);if(!i||socketList(i)[index]!==null)return;let keys=[...new Set(craftingEntries().filter(x=>gemData(x.material)).map(x=>x.material))];$('modal').hidden=false;$('modal').innerHTML=`<div class="sheet"><div class="row"><b>${hubLabel('Stein auswählen','Choose gem','Выбрать камень')}</b><button onclick="showItem('${id}',false)">‹</button></div><small>${hubLabel('Dauerhaft. Keine Entnahme möglich.','Permanent. Cannot be removed.','Навсегда. Нельзя извлечь.')}</small>${keys.map(k=>{let g=gemData(k);return `<button class="row gemPick" onclick="socketGem('${id}',${index},'${k}')"><img src="${materialArt(k)}"><span>${materialName(k)} ×${materialCount(k)}</span><b>+${fmt(gemPower(g.tier))} ${gemStat(g)}</b></button>`}).join('')||`<p>${hubLabel('Keine Edelsteine im Edelsteinlager, Rucksack oder Lager.','No gems in gem stash, backpack or warehouse.','Нет камней в хранилище, рюкзаке или на складе.')}</p>`}</div>`}


const gemMaterialSlot=materialSlot;materialSlot=function(i,fn){let g=gemData(i.material);return g?gemMaterialSlot(i,fn).replace('--r:#b9a77e','--r:'+g.family.color).replace('>M</span>','>'+g.tier+'</span>'):gemMaterialSlot(i,fn)};
const gemMaterialDetail=materialDetail;materialDetail=function(i){let g=gemData(i.material);if(!g)return gemMaterialDetail(i);$('modal').hidden=false;$('modal').innerHTML=`<div class="sheet"><div class="row"><b>${hubLabel('Edelstein','Gem','Самоцвет')}</b><button onclick="closeItem()">×</button></div><div class="itemintro"><img src="${materialArt(i.material)}"><h3>${materialName(i.material)}</h3></div><b class="gain">+${fmt(gemPower(g.tier))} ${gemStat(g)}</b><p>${hubLabel(...materialDef(i.material).d)}</p><small>${hubLabel('Im Stapel','In stack','В стопке')}: ${i.qty}/${STACK_CAP}</small><button class="primary" onclick="go('Edelsteinwerkbank')">${hubLabel('Zur Werkbank','To workbench','К верстаку')}</button>${inventoryItemActions(i)}</div>`};
function gemDropTier(l,rng=Math.random){let max=Math.min(100,1+Math.floor(Math.max(0,l-1)/20));return rng()<.55?max:1+Math.min(max-1,Math.floor(rng()*max));}
function grantBattleGem(b){if(s.level<20||!b.win||b.o.arena)return;let chance=b.o.d!==undefined?.25:b.o.tower?.10:b.o.cost===15?.16:b.o.cost===10?.10:.06;if(!battleDropRoll(chance,b))return;let tier=gemDropTier(Math.min(b.o.l||1,b.playerLevel??s.level)),k=gemId(pick(GEM_FAMILIES).id,Math.min(100,tier));if(addMaterial(k,1)){b.gemDrop=k;battleLog(b,hubLabel('Edelstein gefunden: ','Gem found: ','Найден камень: ')+materialName(k),'outgoing',true)}}
const GEM_FUSION_SLOTS=5;
// Preserve a running legacy job with its original output and deadlines.
function gemLab(state=s){
 let lab=state.gemLab;
 if(!lab||typeof lab!=='object'||Array.isArray(lab))lab=state.gemLab={};
 const validJob=j=>!!j&&typeof j==='object'&&!Array.isArray(j)&&gemData(j.out)&&Number.isSafeInteger(j.start)&&j.start>=0&&Number.isSafeInteger(j.end)&&j.end>=j.start;
 if(!Array.isArray(lab.jobs)){lab.jobs=Array(GEM_FUSION_SLOTS).fill(null);if(validJob(lab.job))lab.jobs[0]=lab.job;}
 delete lab.job;
 if(lab.jobs.length>GEM_FUSION_SLOTS)lab.jobs.length=GEM_FUSION_SLOTS;
 for(let i=0;i<lab.jobs.length;i++)if(!validJob(lab.jobs[i]))lab.jobs[i]=null;
 while(lab.jobs.length<GEM_FUSION_SLOTS)lab.jobs.push(null);
 return lab;
}

 // Dedicated gem storage. No physical inventory slots and no 999-unit stack split.
function gemStash(){
 const lab=gemLab();
 if(Array.isArray(lab.stash)){
  const normalized=[],byMaterial=new Map();let changed=false;
  for(const item of lab.stash){
   if(!item||!gemData(item.material)||!Number.isSafeInteger(item.qty)||item.qty<1){changed=true;continue}
   const existing=byMaterial.get(item.material);
   if(existing){const total=existing.qty+item.qty;if(Number.isSafeInteger(total))existing.qty=total;changed=true;continue}
   byMaterial.set(item.material,item);normalized.push(item);
  }
  if(changed)lab.stash=normalized;
  return lab.stash;
 }
 const entries=lab.stash=[];
 // One-time migration: deliberately withdrawn and locked gems are never auto-moved again.
 for(const arr of [s.bag,s.hq?.warehouse]){
  if(!Array.isArray(arr))continue;
  for(let i=arr.length-1;i>=0;i--){
   const item=arr[i];
   if(!item||item.locked||!gemData(item.material)||!Number.isSafeInteger(item.qty)||item.qty<1)continue;
   if(gemStashStore(item.material,item.qty,entries))arr.splice(i,1);
  }
 }
 return entries;
}
function gemStashCount(k){return gemStash().find(x=>x.material===k)?.qty||0}
function gemStashStore(k,n,entries=gemStash()){
 if(!gemData(k)||!Number.isSafeInteger(n)||n<1)return false;
 const item=entries.find(x=>x.material===k);
 const total=(item?.qty||0)+n;
 if(!Number.isSafeInteger(total))return false;
 if(item)item.qty=total;else entries.push({material:k,qty:n});
 return true;
}
const gemBaseCraftingEntries=craftingEntries;
craftingEntries=function(){const entries=gemStash();return [...entries.filter(x=>x.qty>0),...gemBaseCraftingEntries()]};
const gemBaseAddMaterial=addMaterial;
addMaterial=function(k,n){if(!gemData(k))return gemBaseAddMaterial(k,n);return s.level>=20&&gemStashStore(k,n)?n:0};
const gemBaseCanAddOneMaterial=canAddOneMaterial;
canAddOneMaterial=function(k){return gemData(k)?s.level>=20&&gemStashCount(k)<Number.MAX_SAFE_INTEGER:gemBaseCanAddOneMaterial(k)};
const gemBaseConsumeMaterials=consumeMaterials;
consumeMaterials=function(req){if(!gemBaseConsumeMaterials(req))return false;const entries=gemStash();for(let i=entries.length-1;i>=0;i--)if(entries[i].qty===0)entries.splice(i,1);return true};
function gemOutsideCount(k){return gemBaseCraftingEntries().reduce((n,i)=>n+(i.material===k?i.qty:0),0)}
function gemTransferMax(k,mode){
 if(!gemData(k))return 0;
 if(mode==='deposit')return Math.min(gemOutsideCount(k),Number.MAX_SAFE_INTEGER-gemStashCount(k));
 if(mode==='withdraw')return Math.min(gemStashCount(k),inventoryStoreRoom({material:k},s.bag,BAG_CAP));
 return 0;
}
function gemStashTransfer(k,mode,n){
 if(battle?.running||s.level<20||!Number.isSafeInteger(n)||n<1||n>gemTransferMax(k,mode))return false;
 const entries=gemStash();
 if(mode==='withdraw'){
  const item=entries.find(x=>x.material===k);
  // Capacity checked before changing either inventory.
  if(inventoryInsertStack(s.bag,BAG_CAP,k,n)!==n)return false;
  item.qty-=n;if(!item.qty)entries.splice(entries.indexOf(item),1);
 }else if(mode==='deposit'){
  if(!gemStashStore(k,n,entries))return false;
  let left=n;
  for(const arr of [s.bag,s.hq?.warehouse]){
   if(!Array.isArray(arr))continue;
   for(let i=arr.length-1;i>=0&&left>0;i--){
    const item=arr[i];if(item.locked||item.material!==k)continue;
    const take=Math.min(left,item.qty);item.qty-=take;left-=take;
    if(!item.qty)arr.splice(i,1);
   }
  }
 }else return false;
 return true;
}
function gemTransferDialog(k,mode){
 if(s.level<20||battle?.running||!gemData(k)||!['deposit','withdraw'].includes(mode))return;
 const L=hubLabel,max=gemTransferMax(k,mode),deposit=mode==='deposit';
 const heading=deposit?L('Einlagern','Deposit','Внести'):L('Entnehmen','Withdraw','Забрать');
 $('modal').hidden=false;
 $('modal').innerHTML='<div class="sheet"><div class="row"><b>'+heading+'</b><button onclick="closeItem()">×</button></div><div class="itemintro"><img src="'+materialArt(k)+'" alt=""><h3>'+materialName(k)+'</h3></div><small>'+L('Edelsteinlager','Gem stash','Хранилище самоцветов')+': '+gemStashCount(k)+'</small>'+
 (max?'<label for="gemTransferQty">'+L('Menge','Quantity','Количество')+' (1–'+max+')</label><input id="gemTransferQty" type="number" min="1" max="'+max+'" step="1" value="1"><div class="row"><button onclick="gemTransferCommit(\''+k+'\',\''+mode+'\',1)">1</button><button onclick="gemTransferCommit(\''+k+'\',\''+mode+'\','+max+')">'+L('Alles','All','Всё')+'</button></div><button class="primary" onclick="gemTransferCommit(\''+k+'\',\''+mode+'\',Number($(\'gemTransferQty\').value))">'+heading+'</button><small id="gemTransferError"></small>':'<small>'+L('Keine Menge verfügbar oder Rucksack voll.','No quantity available or backpack full.','Нет доступного количества или рюкзак заполнен.')+'</small>')+'</div>';
}
function gemTransferCommit(k,mode,n){
 if(!gemStashTransfer(k,mode,n)){const e=$('gemTransferError');if(e)e.textContent=hubLabel('Ungültige Menge oder kein Platz.','Invalid quantity or no space.','Неверное количество или нет места.');return false}
 closeItem();save();render();return true;
}
function fusionRecipe(k,state=s,normalTime=false){let g=gemData(k);if(!g||g.tier>=100)return null;let t=g.tier,ms=Math.round(180000*t**1.15*(1-roomBonus(12,state.rooms[12])));return {req:{[k]:3,scrap:Math.ceil(t*1.5),bolts:t},cash:Math.ceil(250*t**1.7),duration:normalTime?ms:gmTime('fusion',ms),out:gemId(g.family.id,t+1)}}
function canFuse(k){if(s.level<20)return false;let r=fusionRecipe(k);return !!r&&!battle?.running&&gemLab().jobs.some(j=>!j)&&s.gold>=r.cash&&Object.entries(r.req).every(([k,n])=>materialCount(k)>=n)}
function startFusion(k){if(!canFuse(k))return false;const r=fusionRecipe(k),jobs=gemLab().jobs,index=jobs.findIndex(j=>!j);if(index<0||!consumeMaterials(r.req))return false;s.gold-=r.cash;const now=Date.now();jobs[index]={out:r.out,start:now,end:now+r.duration};AudioGame.fx?.('fusionStart');save();render();return true}
function collectFusion(index){if(s.level<20||!Number.isInteger(index)||index<0||index>=GEM_FUSION_SLOTS||battle?.running)return false;const jobs=gemLab().jobs,j=jobs[index];if(!j||Date.now()<j.end||addMaterial(j.out,1)!==1)return false;jobs[index]=null;AudioGame.fx?.('fusionCollect');save();render();return true}
let selectedGem=null,gemLabFilter='all',gemLabStatusStamp='';
function gemLabRecipeKeys(){
 const keys=new Set(craftingEntries().filter(x=>gemData(x.material)&&x.qty>0).map(x=>x.material));
 return [...keys].sort((a,b)=>gemData(a).tier-gemData(b).tier||GEM_FAMILIES.indexOf(gemData(a).family)-GEM_FAMILIES.indexOf(gemData(b).family))
}
function setGemLabFilter(mode){if(!['all','craftable'].includes(mode)||mode===gemLabFilter)return;gemLabFilter=mode;render()}
function chooseFusion(k){if(s.level>=20&&gemLabRecipeKeys().includes(k)){selectedGem=k;render()}}
function gemLabStatus(keys=gemLabRecipeKeys()){return JSON.stringify([s.gold,gemLab().jobs.map(j=>j?.out||null),materialCount('scrap'),materialCount('bolts'),keys.map(k=>[k,gemStashCount(k),gemOutsideCount(k)])])}

function gemLabDetails(k,r,can,used){
 if(!k)return '';
 const L=hubLabel,stored=gemStashCount(k),outside=gemOutsideCount(k);
 const transfer='<div class="kwGemTransfer"><button onclick="gemTransferDialog(\''+k+'\',\'deposit\')" '+(outside?'':'disabled')+'>'+L('Einlagern','Deposit','Внести')+' · '+fmt(outside)+'</button><button onclick="gemTransferDialog(\''+k+'\',\'withdraw\')" '+(gemTransferMax(k,'withdraw')?'':'disabled')+'>'+L('Entnehmen','Withdraw','Забрать')+' · '+fmt(stored)+'</button></div>';
 if(!r)return '<div class="panel stack kwFusionDetails"><b>'+materialName(k)+' · '+L('Maximale Stufe','Maximum tier','Максимальный уровень')+'</b>'+transfer+'</div>';
 return '<div class="panel stack kwFusionDetails"><div class="row"><b>3 × '+materialName(k)+'</b><span>→</span><b>'+materialName(r.out)+'</b></div><div class="kwFusionRequirements"><small class="'+(materialCount(k)>=3?'gain':'loss')+'">'+L('Steine','Gems','Камни')+' '+fmt(materialCount(k))+'/3</small><small class="'+(materialCount('scrap')>=r.req.scrap?'gain':'loss')+'">'+materialName('scrap')+' '+materialCount('scrap')+'/'+r.req.scrap+'</small><small class="'+(materialCount('bolts')>=r.req.bolts?'gain':'loss')+'">'+materialName('bolts')+' '+materialCount('bolts')+'/'+r.req.bolts+'</small><small class="'+(s.gold>=r.cash?'gain':'loss')+'">$ '+fmt(r.cash)+'</small></div><small>'+longTime(r.duration)+' · +'+fmt(gemPower(gemData(r.out).tier))+' '+gemStat(gemData(r.out))+'</small><button class="primary" id="fusionStart" onclick="startFusion(\''+k+'\')" '+(can?'':'disabled')+'>'+(used===GEM_FUSION_SLOTS?L('Alle Slots belegt','All slots occupied','Все ячейки заняты'):L('Fusion starten','Start fusion','Начать слияние'))+'</button>'+transfer+'</div>';
}
function gemLabView(){
 const L=hubLabel,jobs=gemLab().jobs,all=gemLabRecipeKeys(),available=all.filter(canFuse),keys=gemLabFilter==='craftable'?available:all,used=jobs.filter(Boolean).length,now=Date.now();
 gemLabStatusStamp=gemLabStatus(all);
 if(!keys.includes(selectedGem))selectedGem=keys[0]||null;
 const r=fusionRecipe(selectedGem),can=!!r&&canFuse(selectedGem);
 return `<button onclick="go('Ausbau')">‹ ${L('Ausbau','Upgrades','Улучшения')}</button>
 <div class="panel row kwFusionHeader"><img class="labArt" src="${roomArt[12]}" alt=""><div><h3>${L('Edelsteinwerkbank','Gem workbench','Верстак самоцветов')}</h3><small>${L('Stufe','Level','Уровень')} ${s.rooms[12]} · ${L('Kürzere Fusionszeit','Shorter fusion time','Меньше времени слияния')}</small></div><button onclick="roomDetail(12)">↑</button></div>
 <div class="panel kwFusionQueue"><div class="row"><b>${L('Crafting-Slots','Crafting slots','Ячейки слияния')}</b><small>${used}/${GEM_FUSION_SLOTS}</small></div>
 <div class="kwFusionSlots">${jobs.map((j,i)=>j?`<div class="kwFusionSlot ${now>=j.end?'isReady':'isBusy'}" data-fusion-slot="${i}"><small>#${i+1}</small><img src="${materialArt(j.out)}" alt="${materialName(j.out)}" title="${materialName(j.out)}"><small class="kwFusionTier">T${gemData(j.out).tier}</small><small id="fusionClock${i}">${now>=j.end?L('Fertig','Ready','Готово'):longTime(j.end-now)}</small><div class="kwFusionProgress"><i id="fusionProgress${i}" style="width:${clamp((now-j.start)/Math.max(1,j.end-j.start)*100,0,100)}%"></i></div><button id="fusionCollect${i}" onclick="collectFusion(${i})" ${now<j.end||!canAddOneMaterial(j.out)?'disabled':''}>${L('Abholen','Collect','Забрать')}</button></div>`:`<div class="kwFusionSlot isEmpty" data-fusion-slot="${i}"><small>#${i+1}</small><span aria-hidden="true">◇</span><small>${L('Frei','Free','Свободно')}</small></div>`).join('')}</div></div>
 <div class="kwFusionFilters" role="group" aria-label="${L('Edelsteinlager','Gem stash','Хранилище самоцветов')}"><button class="${gemLabFilter==='all'?'active':''}" aria-pressed="${gemLabFilter==='all'}" onclick="setGemLabFilter('all')">${L('Alle','All','Все')} (${all.length})</button><button class="${gemLabFilter==='craftable'?'active':''}" aria-pressed="${gemLabFilter==='craftable'}" onclick="setGemLabFilter('craftable')">${L('Nur craftbar','Craftable only','Только доступные')} (${available.length})</button></div>
 <div class="gemChoices grow" id="kwFusionRecipes">${keys.map(k=>{const ok=canFuse(k);return `<button class="gemChoice ${ok?'isCraftable':'isBlocked'} ${k===selectedGem?'isSelected':''}" data-recipe="${k}" aria-pressed="${k===selectedGem}" onclick="chooseFusion('${k}')"><img src="${materialArt(k)}" alt=""><small>${materialName(k)} · ×${fmt(gemStashCount(k))}${gemOutsideCount(k)?` <span class="kwGemOutside">(+${fmt(gemOutsideCount(k))})</span>`:''}</small><small class="kwFusionRecipeState">${ok?L('Craftbar','Craftable','Доступно'):L('Nicht craftbar','Unavailable','Недоступно')}</small></button>`}).join('')||`<small class="kwFusionEmpty">${used===GEM_FUSION_SLOTS?L('Alle Crafting-Slots belegt.','All crafting slots occupied.','Все ячейки заняты.'):L('Keine passenden Edelsteine vorhanden.','No matching gems available.','Нет подходящих самоцветов.')}</small>`}</div>
 ${gemLabDetails(selectedGem,r,can,used)}`;
}
function updateGemLabClock(){
 if(page!=='Edelsteinwerkbank')return;
 const jobs=gemLab().jobs,now=Date.now();
 for(let i=0;i<jobs.length;i++){const j=jobs[i];if(!j)continue;const c=$('fusionClock'+i),b=$('fusionCollect'+i),p=$('fusionProgress'+i),ready=now>=j.end;
 if(c)c.textContent=ready?hubLabel('Fertig','Ready','Готово'):longTime(j.end-now);
 if(b)b.disabled=!ready||!canAddOneMaterial(j.out);
 if(p)p.style.width=clamp((now-j.start)/Math.max(1,j.end-j.start)*100,0,100)+'%';
 if(c){const card=c.closest('.kwFusionSlot');card?.classList.toggle('isReady',ready);card?.classList.toggle('isBusy',!ready)}
 }
 if($('kwFusionRecipes')&&$('modal').hidden&&gemLabStatus()!==gemLabStatusStamp)render();
}
const baseRoomsView=roomsView;roomsView=function(){return baseRoomsView()+`<button onclick="go('Edelsteinwerkbank')">◇ ${hubLabel('Edelsteinwerkbank','Gem workbench','Верстак самоцветов')}${s.level<20?' · '+kwLock54(20):''}</button>`};
const baseRoomDetail=roomDetail;roomDetail=function(i){baseRoomDetail(i);if(i===12&&s.level>=20)$('modal').querySelector('.sheet')?.insertAdjacentHTML('beforeend',`<button onclick="go('Edelsteinwerkbank')">${hubLabel('Werkbank öffnen','Open workbench','Открыть верстак')}</button>`)};

const socketSlot=slot;slot=function(i,...args){let html=socketSlot(i,...args);if(i?.locked)html=html.replace('</button>',`<span class="invLockBadge" title="${hubLabel('Gesperrt','Locked','Заблокирован')}">🔒</span></button>`);if(s.level<20||!i||isMaterial(i)||!socketList(i).length)return html;return html.replace('</button>',`<span class="socketBadge" title="${hubLabel('Sockel','Sockets','Гнёзда')}">${socketList(i).map(k=>`<i style="background:${gemData(k)?.family.color||'transparent'}"></i>`).join('')}</span></button>`)};

const HQ_ART=["@@LOCAL:f62b4c724185210162fa.webp@@", "@@LOCAL:a1837b31e4f77aa4ac1d.webp@@", "@@LOCAL:4c1ccd8837213a331990.webp@@", "@@LOCAL:b4bcd2dd3546c4c4a2d4.webp@@", "@@LOCAL:a0e242a2919b37749b15.webp@@", "@@LOCAL:661e351954484bc512e2.webp@@", "@@LOCAL:54ab36fa96d65b085db7.webp@@"];
