// GM-only, level-scaled equipment gambling. The ordinary merchant stock is untouched.
let kwGmShopFilter='standard',kwGmShopSlot=-1,kwGmShopLevel=-1;
const kwGmShopStock=new Map();
const KW_GM_SHOP_FILTERS=['standard','all','myth','set','unique','relic'];
function kwGmShopActive(){return gmAllowed()&&kwGmShopFilter!=='standard'}
function kwGmShopUniquePool(slot,level){return UNIQUES.map((u,k)=>({u,k})).filter(({u})=>(slot===-1||u[1]===slot)&&level>=u[3]).map(({k})=>k)}
function kwGmShopCategories(slot,level){
 const out=[];
 if(level>=50&&MYTH47.length)out.push('myth');
 if(level>=30&&SET47.length)out.push('set');
 if(kwGmShopUniquePool(slot,level).length)out.push('unique');
 if(relicGate(level))out.push('relic');
 return out.length?out:['legendary'];
}
function kwGmShopCost(i){
 // Set and mythic items keep their original base rarity for pricing. Unique items
 // use the existing relic shop tariff, extended by the unique/relic resale ratio.
 return i.r===6?Math.round(shopPrice({...i,r:5},false)*10/7.5):shopPrice(i,false);
}
function kwGmShopGenerate(filter,selectedSlot,level){
 const available=kwGmShopCategories(selectedSlot,level);
 let kind=filter==='all'?pick(available):filter;
 if(!available.includes(kind))return null;
 let i;
 if(kind==='unique'){
  const pool=kwGmShopUniquePool(selectedSlot,level);
  if(!pool.length)return null;
  i=makeUnique(pick(pool),level);
 }else{
  const slotId=selectedSlot===-1?range(0,GEAR_SLOTS-1):selectedSlot;
  if(kind==='set'){
   const k=range(0,SET47.length-1);
   i=special47(make(SET47_BASES[k][slotId],level,4,null,7),'set',k);
  }else{
   const pool=REGULAR_POOL.filter(a=>catalog[a][1]===slotId);
   if(!pool.length)return null;
   const a=pick(pool);
   i=kind==='myth'?special47(make(a,level,5,null,8),'myth',range(0,MYTH47.length-1)):make(a,level,kind==='relic'?5:4);
  }
 }
 const cost=kwGmShopCost(i);
 return Number.isSafeInteger(cost)&&cost>0?{i,cost,premium:false,sold:false}:null;
}
function kwGmShopOffers(refresh=false){
 if(!kwGmShopActive())return [];
 if(kwGmShopLevel!==s.level){kwGmShopLevel=s.level;kwGmShopStock.clear()}
 const key=kwGmShopFilter+':'+kwGmShopSlot;
 if(refresh||!kwGmShopStock.has(key))kwGmShopStock.set(key,Array.from({length:6},()=>kwGmShopGenerate(kwGmShopFilter,kwGmShopSlot,s.level)));
 return kwGmShopStock.get(key);
}
function kwGmShopSelect(filter){
 if(!gmAllowed()||battle?.running||page!=='Händler'||!KW_GM_SHOP_FILTERS.includes(filter))return false;
 kwGmShopFilter=filter;render();return true;
}
function kwGmShopSelectSlot(value){
 const n=Number(value);
 if(!kwGmShopActive()||battle?.running||page!=='Händler'||!Number.isInteger(n)||n< -1||n>=GEAR_SLOTS)return false;
 kwGmShopSlot=n;render();return true;
}
function kwGmShopRefresh(){
 if(!kwGmShopActive()||battle?.running||page!=='Händler')return false;
 kwGmShopOffers(true);AudioGame.fx('reroll');AudioGame.npcText('merchantRoll');render();return true;
}
function kwGmShopBuy(k,expectedId){
 if(!kwGmShopActive()||page!=='Händler'||battle?.running||!Number.isInteger(k)||k<0||k>=6)return false;
 const offers=kwGmShopOffers(),o=offers[k];
 if(!o||o.i.id!==expectedId||!Number.isSafeInteger(o.cost)||o.cost<=0||!shopCanBuy(o))return false;
 const label=shopOfferName(o);
 if(!inventoryReceiveGear(o.i))return false;
 rememberItem(o.i);s.gold-=o.cost;kwBoardRecord('purchases');
 offers[k]=kwGmShopGenerate(kwGmShopFilter,kwGmShopSlot,s.level);
 AudioGame.fx('cash');AudioGame.npcText('merchantBuy');note(label+' '+hubLabel('gekauft','purchased','куплено'));closeItem();render();return true;
}
function kwGmShopDetail(k,compare){
 if(!kwGmShopActive()||page!=='Händler'||battle?.running||!Number.isInteger(k))return;
 const o=kwGmShopOffers()[k];if(!o||o.sold)return;
 const i=o.i;compare=!!s.eq[i.slot]&&(compare??true);
 $('modal').hidden=false;
 $('modal').innerHTML=kwItemPanel(i,{kind:'gm-shop',key:k,compare,footer:'<button class="primary" onclick="kwGmShopBuy('+k+',\''+i.id+'\')" '+(shopCanBuy(o)?'':'disabled')+'>'+hubLabel('Kaufen','Buy','Купить')+' · '+fmt(o.cost)+' $</button>'});
}
function kwGmShopControls(){
 if(!gmAllowed())return '';
 const L=hubLabel,labels=[L('Standard','Standard','Обычный'),L('Alle','All','Все'),'Mythic',L('Sets','Sets','Комплекты'),L('Unikate','Uniques','Уникальные'),L('Relikte','Relics','Реликты')];
 const filters=KW_GM_SHOP_FILTERS.map((f,k)=>'<button type="button" class="'+(kwGmShopFilter===f?'active':'')+'" onclick="kwGmShopSelect(\''+f+'\')">'+labels[k]+'</button>').join('');
 const names=[L('Alle Slots','All slots','Все слоты'),L('Waffe','Weapon','Оружие'),L('Kopf','Head','Голова'),L('Schuhe','Shoes','Обувь'),L('Talisman','Talisman','Талисман'),L('Jacke','Jacket','Куртка'),L('Hände','Gloves','Перчатки'),L('Schmuck','Jewelry','Украшения'),L('Gadget','Gadget','Гаджет')];
 return '<div class="kwGmShopControls"><div class="kwGmShopFilters">'+filters+'</div>'+(kwGmShopActive()?'<div class="kwGmShopSlot"><label for="kwGmShopSlot">GM · iLvl '+s.level+'</label><select id="kwGmShopSlot" onchange="kwGmShopSelectSlot(this.value)">'+names.map((n,k)=>'<option value="'+(k-1)+'" '+(kwGmShopSlot===k-1?'selected':'')+'>'+n+'</option>').join('')+'</select></div>':'')+'</div>';
}
function kwGmShopView(){
 const offers=kwGmShopOffers();
 const cells=offers.map((o,k)=>o?'<div class="shopcell">'+slot(o.i,'kwGmShopDetail('+k+')')+'<small style="color:'+qualityColor52(o.i)+'">'+logEscape(name(o.i))+'</small><button onclick="kwGmShopDetail('+k+')">'+num(o.cost)+' $</button></div>':'<div class="shopcell sold"><div class="slot empty">·</div><small>'+hubLabel('Nicht verfügbar','Unavailable','Недоступно')+'</small><button disabled>—</button></div>').join('');
 return '<div class="shopgrid grow">'+cells+'</div><button class="primary" onclick="kwGmShopRefresh()" '+(offers.some(Boolean)?'':'disabled')+'>'+hubLabel('Alle 6 GM-Angebote neu würfeln','Reroll all 6 GM offers','Обновить все 6 предложений GM')+'</button>';
}
