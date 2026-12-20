function kwMineNumber(n,decimals=0){return Number(n||0).toLocaleString(s.lang==='en'?'en-US':s.lang==='ru'?'ru-RU':'de-DE',{minimumFractionDigits:0,maximumFractionDigits:decimals})}
function kwMineBubbleState(m,id){
 const c=kwMineProjectedCamp(m,id),items=c?KW_MINE_MINERALS.map(r=>({key:r.id,qty:Math.floor(c.stock[r.id]||0)})).filter(r=>r.qty>0):[];
 return {items,total:items.reduce((sum,r)=>sum+r.qty,0),ready:!!c&&c.status!=='occupied'&&items.length>0};
}
function kwMineBubbleMarkup(m,id,x,y){
 const camp=m.camps[id];
 if(camp&&camp.status!=='safe')return `<button type="button" class="kwMineCollectBubble isAttack" data-mine-attack="${id}" style="left:${x}%;top:${y}%" onclick="event.stopPropagation();kwMineAttack('${id}')" aria-label="${hubLabel('Posten verteidigen','Defend outpost','Защитить аванпост')} · ${logEscape(kwMineNodeName(m,id))}"><span class="kwMineBubbleArt"><img src="${enemyArt(kwMineCampEnemy(m,id).type)}" alt=""></span><b>${hubLabel(camp.status==='occupied'?'Besetzt':'Angriff',camp.status==='occupied'?'Occupied':'Attack',camp.status==='occupied'?'Захвачен':'Атака')}</b><small>${hubLabel('Kämpfen','Fight','В бой')}</small></button>`;
 const L=hubLabel,b=kwMineBubbleState(m,id),art=b.items.length?b.items:kwMineDeposits(m,id).map(r=>({key:r.id}));
 return `<button type="button" class="kwMineCollectBubble" data-mine-collect="${id}" style="left:${x}%;top:${y}%" onclick="event.stopPropagation();kwMineCollect('${id}')" aria-label="${L('Vorräte einsammeln','Collect supplies','Забрать запасы')} · ${logEscape(kwMineNodeName(m,id))}" ${b.ready?'':'hidden'}><span class="kwMineBubbleArt">${art.slice(0,2).map(r=>'<img src="'+materialArt(r.key)+'" alt="'+logEscape(materialName(r.key))+'">').join('')}</span><b data-bubble-count>${kwMineNumber(b.total)}</b><small>${L('Einsammeln','Collect','Забрать')}</small></button>`;
}
function kwMineProductionMarkup(m,id){
 const L=hubLabel,c=kwMineProjectedCamp(m,id),preview={...m,camps:{[id]:c}},rates=kwMineProductionRates(preview,id),deposits=kwMineDeposits(m,id),available=Object.values(c.stock).reduce((sum,n)=>sum+Math.floor(n),0),blocked=c.status==='occupied';
 return `<section class="kwMineProduction" data-mine-production="${id}"><div class="kwMineInfo"><b>${L('Automatische Förderung','Automatic extraction','Автоматическая добыча')}</b><small>${kwMineStorageHours(c)} h ${L('Kapazität','capacity','ёмкость')}</small></div>${deposits.map(r=>{
  const rate=rates[r.id]||0,stock=c.stock[r.id]||0,cap=rate*kwMineStorageHours(c),locked=c.miners<r.miners;
  return `<div class="kwMineStockRow"><img src="${materialArt(r.id)}" alt=""><div><b>${logEscape(materialName(r.id))}</b><small>${locked?L('Benötigt Miner ','Requires miners ','Нужны шахтёры ')+r.miners:blocked?L('Förderung gestoppt','Extraction stopped','Добыча остановлена'):kwMineNumber(rate,1)+' /h'}</small><div class="kwMineStockTrack"><i data-stock-bar="${r.id}" style="width:${cap?Math.min(100,stock/cap*100):0}%"></i></div></div><span data-stock-qty="${r.id}">${kwMineNumber(Math.floor(stock))}${cap?' / '+kwMineNumber(Math.floor(cap)):''}</span></div>`;
 }).join('')}<div class="kwMineActions"><button type="button" class="primary" data-stock-collect onclick="kwMineCollect('${id}')" ${available<1||blocked?'disabled':''}>${L('Rohstoffe einsammeln','Collect raw materials','Забрать сырьё')}</button></div><small>${L('Ganze Einheiten gehen in Rucksack oder automatisches Lager. Nicht zustellbare Mengen bleiben hier.','Whole units go to your backpack or automatic storage. Undelivered quantities stay here.','Целые единицы идут в рюкзак или автоматическое хранилище. Остаток остаётся здесь.')}</small></section>`;
}
function kwMineAllStock(m,now=Date.now()){
 let count=0;for(const id of Object.keys(m.camps)){const c=kwMineProjectedCamp(m,id,now);if(c.status!=='occupied')count+=Object.values(c.stock).reduce((sum,n)=>sum+Math.floor(n),0)}return count;
}
function kwMineCollectionMarkup(m){
 if(!Object.keys(m.camps).length)return '';
 const L=hubLabel,total=kwMineAllStock(m);
 return `<div class="kwMineSupply"><div><b>${L('Lager-Vorräte','Camp supplies','Запасы лагерей')}</b><small>${L('Gesicherte Lager automatisch fördern lassen','Let secured camps extract automatically','Защищённые лагеря добывают автоматически')}</small></div><button type="button" id="kwMineCollectAll" onclick="kwMineCollect()" ${total<1?'disabled':''}>${L('Alle einsammeln','Collect all','Забрать всё')} · <span>${kwMineNumber(total)}</span></button></div>`;
}
function kwMineGeologyMarkup(m,id){
 const L=hubLabel,deposits=kwMineDeposits(m,id);if(!deposits.length)return '';
 return `<div class="kwMineGeology"><small>${L('Vorkommen für ein künftiges Lager','Deposits for a future camp','Залежи для будущего лагеря')}</small><div>${deposits.map(r=>`<span><img src="${materialArt(r.id)}" alt="">${logEscape(materialName(r.id))}${r.miners>1?' · '+L('Miner','Miners','Шахтёры')+' '+r.miners:''}</span>`).join('')}</div></div>`;
}
function kwMineGemPreview(m,id){
 const p=kwMineGemProfile(m,id,s.level,kwActivityState().tool),L=hubLabel,chance=kwMineTerrain(m,id).kind==='gem'?1:p.gemChance;
 return `<div class="kwMineInfo"><span>${L('Edelsteinchance','Gem chance','Шанс самоцвета')}</span><b>${kwMineNumber(chance*100,1)} %</b></div><div class="kwMineInfo"><span>${L('Mögliche Tiers','Possible tiers','Возможные уровни')}</span><b>T1${p.maxTier>1?'–T'+p.maxTier:''}</b></div><div class="kwMineInfo"><span>${L('Chance auf T','Chance of T','Шанс T')}${p.maxTier}</span><b>${kwMineNumber(p.topChance*chance*100,1)} %</b></div><small>${L('Edelsteine sind einmalige Funde beim Abbau. Familie und Tier sind zufällig; die Lager fördern ausschließlich Rohstoffe. Werkzeug, Tiefe sowie Miner und Verarbeitung verbessern die Fundqualität.','Gems are one-time extraction finds. Family and tier are random; camps extract only raw materials. Tools, depth, miners and processing improve find quality.','Самоцветы — разовые находки при добыче. Тип и уровень случайны; лагерь добывает только сырьё. Инструмент, глубина, шахтёры и переработка улучшают качество находок.')}</small>`;
}
function kwMineUpdateProduction(m){
 const now=Date.now();
 for(const section of document.querySelectorAll('[data-mine-production]')){
  const id=section.dataset.mineProduction,c=kwMineProjectedCamp(m,id,now);if(!c)continue;
  const rates=kwMineProductionRates({...m,camps:{[id]:c}},id);
  for(const qty of section.querySelectorAll('[data-stock-qty]')){const key=qty.dataset.stockQty,cap=(rates[key]||0)*kwMineStorageHours(c);qty.textContent=kwMineNumber(Math.floor(c.stock[key]||0))+(cap?' / '+kwMineNumber(Math.floor(cap)):'')}
  for(const bar of section.querySelectorAll('[data-stock-bar]')){const key=bar.dataset.stockBar,cap=(rates[key]||0)*kwMineStorageHours(c);bar.style.width=(cap?Math.min(100,(c.stock[key]||0)/cap*100):0)+'%'}
  const button=section.querySelector('[data-stock-collect]');if(button)button.disabled=c.status==='occupied'||!Object.values(c.stock).some(n=>n>=1);
 }
 const all=$('kwMineCollectAll');if(all){const total=kwMineAllStock(m,now);all.disabled=total<1;all.querySelector('span').textContent=kwMineNumber(total)}
 for(const button of document.querySelectorAll('[data-mine-collect]')){const b=kwMineBubbleState(m,button.dataset.mineCollect);button.hidden=!b.ready;button.querySelector('[data-bubble-count]').textContent=kwMineNumber(b.total)}
}
