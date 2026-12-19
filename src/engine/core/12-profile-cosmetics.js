// Stable cosmetic IDs; all purchases and equipment live in the character save.
const KW_COSMETICS=Object.freeze([
 {id:'Classic',kind:'banner',price:0,n:['Klassisch','Classic','Классика']},
 {id:'Royal',kind:'banner',price:100,n:['Krone & Lorbeer','Crown & laurel','Корона и лавры']},
 {id:'Neon',kind:'banner',price:150,n:['Neon','Neon','Неон']},
 {id:'Forge',kind:'banner',price:250,n:['Glut der Schmiede','Forge embers','Угли кузницы']},
 {id:'Grove',kind:'banner',price:500,n:['Waldpakt','Grove pact','Лесной союз']},
 {id:'Runes',kind:'banner',price:750,n:['Runenwacht','Rune watch','Рунный дозор']},
 {id:'Dusk',kind:'banner',price:1000,n:['Mitternacht','Midnight','Полночь']},
 {id:'Astral',kind:'banner',price:1500,n:['Sternenbund','Starbound','Звёздный союз']},
 {id:'Sovereign',kind:'banner',price:2500,n:['Sonnenkrone','Sun crown','Солнечная корона']},
 {id:'Plain',kind:'frame',price:0,n:['Ohne Rahmen','No frame','Без рамки']},
 {id:'CopperFrame',kind:'frame',price:100,n:['Kupferkante','Copper edge','Медная грань']},
 {id:'IronFrame',kind:'frame',price:250,n:['Eisenwacht','Iron guard','Железный страж']},
 {id:'GroveFrame',kind:'frame',price:500,n:['Dornenkranz','Thorn wreath','Терновый венок']},
 {id:'RuneFrame',kind:'frame',price:750,n:['Runensiegel','Rune seal','Рунная печать']},
 {id:'AuroraFrame',kind:'frame',price:1000,n:['Polarlicht','Aurora','Северное сияние']},
 {id:'RoyalFrame',kind:'frame',price:1500,n:['Goldene Garde','Golden guard','Золотая гвардия']}
].map(item=>Object.freeze({...item,n:Object.freeze(item.n)})));
const KW_NAMEPLATE_STYLES=KW_COSMETICS.filter(x=>x.kind==='banner'&&!x.price).map(x=>x.id);
let kwNameplatePick='Classic',kwShopTab='crystals';
function kwCosmeticDef(id){return KW_COSMETICS.find(x=>x.id===id)}
function kwCosmeticState(){
 const c=s.cosmetics;
 if(c===undefined)return {owned:[],banner:null,frame:'Plain'};
 if(!c||typeof c!=='object'||Array.isArray(c)||!Array.isArray(c.owned)||!c.owned.every(id=>typeof id==='string')||new Set(c.owned).size!==c.owned.length)return null;
 return c;
}
function kwCosmeticOwned(id){const item=kwCosmeticDef(id);return !!item&&(!item.price||!!kwCosmeticState()?.owned.includes(id))}
function kwNameplateStyle(p=activeProfile){
 const equipped=p===activeProfile?kwCosmeticState()?.banner:null;
 if(kwCosmeticDef(equipped)?.kind==='banner'&&kwCosmeticOwned(equipped))return equipped;
 return KW_NAMEPLATE_STYLES.includes(p.nameplate)?p.nameplate:'Classic';
}
function kwPortraitFrame(){const id=kwCosmeticState()?.frame;return kwCosmeticDef(id)?.kind==='frame'&&kwCosmeticOwned(id)?id:'Plain'}
function kwPortraitFrameClass(){const id=kwPortraitFrame();return id==='Plain'?'':' kwPortraitFrame kwPortraitFrame'+id}
function kwPortraitFrameOverlay(){const frame=kwPortraitFrameClass();return frame?'<span class="kwPortraitFrameOverlay'+frame+'" aria-hidden="true"></span>':''}
function kwNameplateLabel(k){const item=kwCosmeticDef(k);return item?hubLabel(...item.n):''}
function kwNameplateOptions(){return KW_COSMETICS.filter(x=>x.kind==='banner'&&kwCosmeticOwned(x.id)).map(x=>x.id)}
function kwNameplateMarkup(k,name){
 const item=kwCosmeticDef(k);k=item?.kind==='banner'?k:'Classic';
 const paths={Forge:'M12 2 21 12 12 22 3 12Z M8 12h8 M12 8v8',Grove:'M4 20 18 6 M5 16C1 7 11 2 20 4c0 10-5 16-13 13 M9 12v-5 M12 10h5',Runes:'M12 2v20 M5 7l7 5 7-5 M5 17l7-5 7 5',Dusk:'M18 3a9 9 0 1 0 3 15A10 10 0 0 1 18 3Z',Astral:'m12 2 3 7 7 3-7 3-3 7-3-7-7-3 7-3Z',Sovereign:'m3 6 5 5 4-8 4 8 5-5-3 14H6Z M7 16h10'};
 const ornament=paths[k]?'<svg class="kwBannerMark" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="'+paths[k]+'"/></svg>':'';
 return '<span class="kwNameplate kwNameplate'+k+'">'+ornament+'<span class="kwNameplateName">'+name+'</span>'+ornament+'</span>';
}
function kwChooseNameplate(k){if(kwCosmeticDef(k)?.kind!=='banner'||!kwCosmeticOwned(k))return false;kwNameplatePick=k;document.querySelectorAll('[data-nameplate]').forEach(b=>{b.classList.toggle('active',b.dataset.nameplate===k);b.setAttribute('aria-pressed',String(b.dataset.nameplate===k))});return true}
function kwCosmeticAllowed(){return !serverBoot&&!onboard52&&!battle?.running}
function kwCosmeticCommit(next,cost){
 const old=s.cosmetics,balance=s.premium;
 s.cosmetics=next;s.premium-=cost;
 if(save())return true;
 if(old===undefined)delete s.cosmetics;else s.cosmetics=old;
 s.premium=balance;return false;
}
function kwCosmeticBuy(id){
 const item=kwCosmeticDef(id),state=kwCosmeticState();
 if(!kwCosmeticAllowed()||!item||!state||!item.price||kwCosmeticOwned(id)||!Number.isSafeInteger(s.premium)||s.premium<item.price)return false;
 if(!kwCosmeticCommit({...state,owned:[...state.owned,id],[item.kind]:id},item.price))return false;
 AudioGame.fx('purchase');render();return true;
}
function kwCosmeticEquip(id){
 const item=kwCosmeticDef(id),state=kwCosmeticState();
 if(!kwCosmeticAllowed()||!item||!state||!kwCosmeticOwned(id))return false;
 if(!kwCosmeticCommit({...state,[item.kind]:id},0))return false;
 render();return true;
}
function kwCosmeticShopView(kind){
 if(!['banner','frame'].includes(kind))return '';
 const L=hubLabel,current=kind==='banner'?kwNameplateStyle():kwPortraitFrame();
 const cards=KW_COSMETICS.filter(x=>x.kind===kind).map(item=>{
  const owned=kwCosmeticOwned(item.id),active=current===item.id;
  const preview=kind==='banner'?kwNameplateMarkup(item.id,profileNameHtml()):'<div class="kwFramePreview'+(item.id==='Plain'?'':' kwPortraitFrame kwPortraitFrame'+item.id)+'"><img src="'+profileArt()+'" alt=""></div>';
  const label=active?L('Ausgerüstet','Equipped','Надето'):owned?L('Ausrüsten','Equip','Надеть'):L('Kaufen & ausrüsten','Buy & equip','Купить и надеть');
  return '<article class="kwCosmeticCard'+(active?' isEquipped':'')+'"><div class="kwCosmeticPreview">'+preview+'</div><b>'+kwNameplateLabel(item.id)+'</b><small>'+(!item.price?L('Kostenlos','Free','Бесплатно'):owned?L('In deinem Besitz','Owned','Куплено'):fmt(item.price)+' ◆')+'</small><button '+(active||!kwCosmeticState()||(!owned&&(!Number.isSafeInteger(s.premium)||s.premium<item.price))?'disabled':'')+' onclick="'+(owned?'kwCosmeticEquip':'kwCosmeticBuy')+'(\''+item.id+'\')">'+label+'</button></article>';
 }).join('');
 return '<section class="kwCosmeticStore grow"><p>'+L('Einmal kaufen, dauerhaft behalten. Nur dein Look – keine Kampfboni.','Buy once, keep forever. Visual style only, no combat bonuses.','Одна покупка навсегда. Только внешний вид, без боевых бонусов.')+'</p><div class="kwCosmeticGrid">'+cards+'</div></section>';
}
function kwShopSelect(kind){if(!kwCosmeticAllowed()||!['crystals','banner','frame'].includes(kind))return false;kwShopTab=kind;render();return true}
function kwShopNavigation(){
 const L=hubLabel;
 return '<div class="kwShopHeader"><div class="row"><b>SHOP</b><span class="gem">◆ '+fmt(s.premium)+'</span></div><div class="kwShopTabs" aria-label="'+L('Shop-Bereiche','Shop categories','Разделы магазина')+'">'+[['crystals',L('Kristalle','Crystals','Кристаллы')],['banner',L('Banner','Banners','Баннеры')],['frame',L('Rahmen','Frames','Рамки')]].map(([id,label])=>'<button class="'+(kwShopTab===id?'active':'')+'" aria-pressed="'+(kwShopTab===id)+'" onclick="kwShopSelect(\''+id+'\')">'+label+'</button>').join('')+'</div></div>';
}
