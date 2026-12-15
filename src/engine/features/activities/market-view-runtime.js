
/* A UTC-day seed fixes stock across rendering, reloads and language changes.
 * First four slots preserve legacy per-slot purchase counts for current saves. */
const KW_MARKET_METHODS=['all','cash','material','rc','crystal'];
let kwMarketFilter='all';
function kwMarketOffers(day){
 let seed=(Math.trunc(day)^0x42c19e37)>>>0;
 const roll=n=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed%n};
 const targets=['oil','wire','electronics','precision'],sources=['scrap','bolts','rubber','tape'];
 const offers=targets.map((key,i)=>({key,source:sources[((day%4)+4+i)%4],qty:key==='precision'?5:3,amount:1,method:'material',limit:3}));
 const materials=['scrap','bolts','rubber','tape'];
 const pool=[...materials,...Array.from({length:6},(_,i)=>['ruby','emerald','sapphire','amethyst','topaz'].map(f=>'gem:'+f+':'+(i+1))).flat()];
 for(let i=pool.length-1;i>0;i--){const j=roll(i+1);[pool[i],pool[j]]=[pool[j],pool[i]]}
 const count=30+roll(9),methods=['cash','rc','crystal','material'];
 for(let i=0;i<count-4;i++){
  const key=pool[i],tier=key.startsWith('gem:')?Number(key.split(':')[2]):0,method=methods[i%4],amount=tier?1:2+roll(5),unit=tier?Math.pow(3,tier-1):amount;
  const source=sources.filter(x=>x!==key)[roll(sources.filter(x=>x!==key).length)];
  offers.push({key,amount,method,limit:tier||method==='rc'?1:3,source,qty:Math.max(1,unit*3),gold:unit*400,rc:Math.max(1,Math.ceil(unit/3)),crystals:Math.max(1,Math.ceil(unit/2))});
 }
 return offers;
}
function kwMarketCanBuy(o,m,index){
 if(!o||!m||kwActivityState().pending||kwActivityState().encounter||(m.bought[index]||0)>=o.limit||!canAddOneMaterial(o.key))return false;
 if(o.method==='cash')return s.gold>=o.gold;
 if(o.method==='material')return materialCount(o.source)>=o.qty;
 if(o.method==='crystal')return s.premium>=o.crystals;
 if(o.method==='rc'){const r=kwReputationState();return kwReputationValid(r)&&r.coins>=o.rc}
 return false;
}
function kwMarketTrade(index,expectedDay){
 if(!kwActivityAccess('Schwarzmarkt')||!Number.isInteger(index))return false;
 kwActivityTick();const a=kwActivityState(),m=a.market,o=kwMarketOffers(m.day)[index];
 if((expectedDay!==undefined&&expectedDay!==m.day)||!kwMarketCanBuy(o,m,index))return false;
 const snapshot=JSON.parse(JSON.stringify(s));
 if(o.method==='material'){if(!consumeMaterials({[o.source]:o.qty}))return false}
 else if(o.method==='cash')s.gold-=o.gold;
 else if(o.method==='crystal')s.premium-=o.crystals;
 else if(o.method==='rc')s.reputation={...kwReputationState(),coins:kwReputationState().coins-o.rc};
 a.pending={key:o.key,qty:o.amount};const delivered=kwActivityDeliver();
 if(!delivered){s=snapshot;return false}
 m.bought[index]=(m.bought[index]||0)+1;
 a.marketLast=materialName(o.key)+' ×'+delivered+(a.pending?' · '+hubLabel('Rest abholen','Collect remainder','Забрать остаток'):'');
 if(!save()){s=snapshot;return false}
 render();return true;
}
function kwMarketSetFilter(method){if(!KW_MARKET_METHODS.includes(method)||!kwActivityAccess('Schwarzmarkt'))return false;kwMarketFilter=method;render();return true}
function kwMarketPrice(o){
 if(o.method==='cash')return '<span class="kwPriceCash">$'+fmt(o.gold)+'</span>';
 if(o.method==='material')return '<img src="'+materialArt(o.source)+'" alt=""> <span>'+logEscape(materialName(o.source))+' ×'+o.qty+'</span>';
 if(o.method==='rc')return kwReputationCoin()+' <span class="gold">'+fmt(o.rc)+' RC</span>';
 return '<span class="gem">◆ '+fmt(o.crystals)+'</span>';
}
function kwMarketView(m){
 const L=hubLabel,offers=kwMarketOffers(m.day),labels=[L('Alle','All','Все'),'Cash',L('Material','Materials','Материалы'),'RC',L('Kristalle','Crystals','Кристаллы')],methodLabels={cash:L('Bargeld','Cash','Наличные'),material:L('Tauschware','Barter','Бартер'),rc:'Reputationsmünzen',crystal:L('Kristalle','Crystals','Кристаллы')};
 const rows=offers.map((o,i)=>({o,i})).filter(({o})=>kwMarketFilter==='all'||o.method===kwMarketFilter);
 const cards=rows.length?rows.map(({o,i})=>{
  const soldOut=(m.bought[i]||0)>=o.limit,remaining=Math.max(0,o.limit-(m.bought[i]||0));
  return '<div class="panel kwMarketOffer '+(soldOut?'isSoldOut':'')+'"><div class="kwMarketVisual"><img class="kwMarketArt" src="'+materialArt(o.key)+'" alt="">'+(soldOut?'<span class="kwMarketStamp">'+L('AUSVERKAUFT','SOLD OUT','РАСПРОДАНО')+'</span>':'')+'</div><div class="kwMarketInfo"><b>'+logEscape(materialName(o.key))+' ×'+o.amount+'</b><small class="kwMarketAvailability">'+(soldOut?L('Lagerbestand erschöpft','Stock depleted','Запас исчерпан'):L('Verfügbar','Available','Доступно')+' '+remaining+'/'+o.limit)+'</small><div class="kwMarketPrice"><span class="kwMarketMethod">'+methodLabels[o.method]+'</span>'+kwMarketPrice(o)+'</div></div><button onclick="kwMarketTrade('+i+','+m.day+')" '+(soldOut||!kwMarketCanBuy(o,m,i)?'disabled':'')+'>'+(soldOut?L('Leer','Empty','Пусто'):o.method==='material'?L('Tauschen','Trade','Обменять'):L('Kaufen','Buy','Купить'))+'</button></div>';
 }).join(''):'<div class="panel kwMarketOffer isUnavailable"><div class="kwMarketVisual"><span class="kwMarketEmptyArt">◇</span><span class="kwMarketStamp">'+L('LEERSTAND','EMPTY','ПУСТО')+'</span></div><div class="kwMarketInfo"><b>'+L('Keine Ware gelistet','No goods listed','Нет товаров')+'</b><small>'+L('In diesem Bereich ist derzeit nichts verfügbar.','Nothing is available in this section right now.','В этом разделе сейчас ничего нет.')+'</small></div><button disabled>'+L('Nicht verfügbar','Unavailable','Недоступно')+'</button></div>';
 return '<div class="panel kwMarketSummary"><div class="kwMarketBrand"><span class="kwMarketEmblem">◆</span><div><b>'+L('UNTERGRUNDBÖRSE','UNDERGROUND EXCHANGE','ПОДПОЛЬНАЯ БИРЖА')+'</b><small>'+L('Ware ohne Fragen. Keine Quittung.','Goods without questions. No receipts.','Товар без вопросов. Без чеков.')+'</small></div><span class="kwMarketSignal">LIVE</span></div><div class="row"><b>'+offers.length+' '+L('Angebote','Offers','Предложения')+'</b><small>'+L('Tagesrotation · 00:00 UTC','Daily rotation · 00:00 UTC','Обновление · 00:00 UTC')+'</small></div><div class="kwMarketWallet"><span class="kwPriceCash">function kwActivityPending(){let p=kwActivityState().pending;return p?'<div class="panel row"><b>'+materialName(p.key)+' ×'+p.qty+'</b><button onclick="kwActivityClaim()">'+hubLabel('Fund abholen','Collect find','Забрать находку')+'</button></div>':''}
function kwActivityView(id){let L=hubLabel,a=kwActivityState(),out='<div class="panel stack">';if(id==='Schrottplatz'||id==='Kristallmine')out+='<img style="width:100%;height:clamp(64px,15vh,115px);object-fit:cover;border-radius:8px" src="'+kwActivityArt(id==='Schrottplatz'?'scrapyard':'mine')+'" alt="">';kwActivityTick();if(a.encounter&&['Schrottplatz','Kristallmine','Schwarzmarkt'].includes(id))return (id==='Schwarzmarkt'?'':out+'</div>')+kwActivityPending()+kwActivityEncounterPanel(id);if(id==='Schrottplatz'){out+=kwGatherHeader(id)+'</div>'+kwActivityPending()+'<div class="grow stack kwGatherOptions">'+KW_SCRAP_OPTIONS.map((o,i)=>kwGatherOption(id,i)).join('')+'</div>'}
else if(id==='Kristallmine'){let p=kwMinePrice(a.tool);out+=kwGatherHeader(id)+'</div>'+kwActivityPending()+'<div class="grow stack kwGatherOptions">'+KW_MINE_DEPTHS.map((d,i)=>kwGatherOption(id,i)).join('')+'<div class="panel kwGatherOption"><img src="'+kwActivityArt('pickaxe')+'" alt=""><div><b>'+L('Werkzeug','Tool','Инструмент')+' '+a.tool+'/10</b><small>'+(a.tool>=10?L('Maximal ausgebaut','Fully upgraded','Максимальный уровень'):'$'+fmt(p.gold)+' · '+Object.entries(p.req).map(([k,n])=>materialName(k)+' '+materialCount(k)+'/'+n).join(' · '))+'</small></div><button onclick="kwMineUpgrade()" '+(a.tool>=10||a.pending||s.gold<p.gold||!Object.entries(p.req).every(([k,n])=>materialCount(k)>=n)?'disabled':'')+'>'+L('Ausbauen','Upgrade','Улучшить')+'</button></div></div>'}
else if(id==='SchwarzesBrett'){out=kwBoardView()}
else {out=kwMarketView(a.market)}
const feedback=id==='SchwarzesBrett'?'':id==='Schwarzmarkt'?a.marketLast:a.last;return out+(feedback?'<small class="gold">'+logEscape(feedback)+'</small>':'')}
kwActivityRecoverEncounter();
let kwActivityClockKey='';
setInterval(()=>{kwActivityTick();if(!KW_ACTIVITY_NAMES[page]||battle?.running||onboard52||!$('modal').hidden)return;const k=page+'|'+s.energy+'|'+kwActivityDay();if(k!==kwActivityClockKey){kwActivityClockKey=k;render()}},1000);
+fmt(s.gold)+'</span><span class="gem">◆ '+fmt(s.premium)+'</span><span>'+kwReputationCoin()+' '+fmt(kwReputationState().coins)+' RC</span></div></div><div class="kwMarketTabs">'+KW_MARKET_METHODS.map((method,i)=>'<button class="'+(kwMarketFilter===method?'active':'')+'" onclick="kwMarketSetFilter(\''+method+'\')">'+labels[i]+'</button>').join('')+'</div>'+kwActivityPending()+'<div class="grow stack kwMarketList" style="overflow-y:auto;overflow-x:hidden;touch-action:pan-y">'+cards+'</div>';
}
function kwActivityPending(){let p=kwActivityState().pending;return p?'<div class="panel row"><b>'+materialName(p.key)+' ×'+p.qty+'</b><button onclick="kwActivityClaim()">'+hubLabel('Fund abholen','Collect find','Забрать находку')+'</button></div>':''}
function kwActivityView(id){let L=hubLabel,a=kwActivityState(),out='<div class="panel stack">';if(id==='Schrottplatz'||id==='Kristallmine')out+='<img style="width:100%;height:clamp(64px,15vh,115px);object-fit:cover;border-radius:8px" src="'+kwActivityArt(id==='Schrottplatz'?'scrapyard':'mine')+'" alt="">';kwActivityTick();if(a.encounter&&['Schrottplatz','Kristallmine','Schwarzmarkt'].includes(id))return (id==='Schwarzmarkt'?'':out+'</div>')+kwActivityPending()+kwActivityEncounterPanel(id);if(id==='Schrottplatz'){out+=kwGatherHeader(id)+'</div>'+kwActivityPending()+'<div class="grow stack kwGatherOptions">'+KW_SCRAP_OPTIONS.map((o,i)=>kwGatherOption(id,i)).join('')+'</div>'}
else if(id==='Kristallmine'){let p=kwMinePrice(a.tool);out+=kwGatherHeader(id)+'</div>'+kwActivityPending()+'<div class="grow stack kwGatherOptions">'+KW_MINE_DEPTHS.map((d,i)=>kwGatherOption(id,i)).join('')+'<div class="panel kwGatherOption"><img src="'+kwActivityArt('pickaxe')+'" alt=""><div><b>'+L('Werkzeug','Tool','Инструмент')+' '+a.tool+'/10</b><small>'+(a.tool>=10?L('Maximal ausgebaut','Fully upgraded','Максимальный уровень'):'$'+fmt(p.gold)+' · '+Object.entries(p.req).map(([k,n])=>materialName(k)+' '+materialCount(k)+'/'+n).join(' · '))+'</small></div><button onclick="kwMineUpgrade()" '+(a.tool>=10||a.pending||s.gold<p.gold||!Object.entries(p.req).every(([k,n])=>materialCount(k)>=n)?'disabled':'')+'>'+L('Ausbauen','Upgrade','Улучшить')+'</button></div></div>'}
else if(id==='SchwarzesBrett'){out=kwBoardView()}
else {out=kwMarketView(a.market)}
const feedback=id==='SchwarzesBrett'?'':id==='Schwarzmarkt'?a.marketLast:a.last;return out+(feedback?'<small class="gold">'+logEscape(feedback)+'</small>':'')}
kwActivityRecoverEncounter();
let kwActivityClockKey='';
setInterval(()=>{kwActivityTick();if(!KW_ACTIVITY_NAMES[page]||battle?.running||onboard52||!$('modal').hidden)return;const k=page+'|'+s.energy+'|'+kwActivityDay();if(k!==kwActivityClockKey){kwActivityClockKey=k;render()}},1000);
