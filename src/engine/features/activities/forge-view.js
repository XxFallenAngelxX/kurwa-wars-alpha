let kwForgeTab='smelt',kwForgeBatches=1,kwForgeNotice='';
const KW_FORGE_TABS=Object.freeze({smelt:['Schmelzen','Smelting','Плавка'],alloy:['Legierungen','Alloys','Сплавы'],parts:['Bauteile','Components','Детали'],process:['Aufbereitung','Processing','Обработка'],supplies:['Rohstoffe','Supplies','Сырьё']});
function kwForgeAmountChange(value){const n=Number(value);kwForgeBatches=Number.isSafeInteger(n)?clamp(n,1,99):1;kwMineForgeOpen(false)}
function kwForgeSetTab(tab){if(!Object.hasOwn(KW_FORGE_TABS,tab))return;kwForgeTab=tab;kwForgeNotice='';kwMineForgeOpen(false)}
function kwForgeJobMarkup(){
 const L=hubLabel,j=kwForgeState().job;if(!j)return '<div class="kwForgeIdle">'+L('Werkbank frei','Workbench available','Верстак свободен')+'</div>';
 const r=kwForgeRecipe(j.recipe),left=Math.max(0,j.end-Date.now());
 return `<section class="kwForgeJob"><img src="${materialArt(r.out)}" alt=""><div><b>${logEscape(materialName(r.out))} ×${r.qty*j.batches}</b><small id="kwForgeClock">${left?longTime(left):L('Fertig zur Abholung','Ready to collect','Готово к получению')}</small><div class="kwMineProgress"><i id="kwForgeProgress" style="width:${clamp((Date.now()-j.start)/(j.end-j.start)*100,0,100)}%"></i></div></div><button type="button" class="primary" id="kwForgeClaim" onclick="kwForgeCollect()" ${left?'disabled':''}>${L('Abholen','Collect','Забрать')}</button></section>`;
}
function kwForgeRecipeMarkup(r,counts){
 const count=k=>counts.get(k)||0,L=hubLabel,cost=kwForgeCost(r,kwForgeBatches);
 return `<article class="kwForgeRecipe" data-forge-card="${r.id}"><img class="kwForgeOutputArt" src="${materialArt(r.out)}" alt=""><div class="kwForgeRecipeTitle"><b>${logEscape(materialName(r.out))}${r.id==='precision_light'?' · '+L('Leichtmetall','Light alloy','Лёгкий сплав'):''}</b><small>×${r.qty*kwForgeBatches} · ${longTime(r.ms*kwForgeBatches)} · $${fmt(cost.gold)}</small></div><div class="kwForgeIngredients">${Object.entries(cost.req).map(([k,n])=>`<span class="${count(k)>=n?'isEnough':'isMissing'}" title="${logEscape(materialName(k))}"><img src="${materialArt(k)}" alt=""><span>${logEscape(materialName(k))} <b data-forge-count="${k}" data-forge-needed="${n}">${count(k)}/${n}</b></span></span>`).join('')}</div><button type="button" class="primary kwForgeStart" data-forge-recipe="${r.id}" aria-label="${L('Herstellen','Craft','Создать')}: ${logEscape(materialName(r.out))}" onclick="kwForgeProduce('${r.id}')" ${kwForgeCanStart(r.id,kwForgeBatches,counts)?'':'disabled'}>${L('Herstellen','Craft','Создать')}</button></article>`;
}
function kwForgeSuppliesMarkup(counts){
 const count=k=>counts.get(k)||0,L=hubLabel;
 return '<p class="kwForgeSupplyHint">'+L('Erze und Kohle findest du in der Mine. Pflanzliche Rohstoffe, Altöl und Zusätze erhältst du hier.','Find ores and coal in the mine. Plant feedstocks, used oil and additives are available here.','Руды и уголь добываются в шахте. Растительное сырьё, отработанное масло и добавки доступны здесь.')+'</p>'+Object.entries(KW_FORGE_SUPPLIES).map(([id,price])=>`<article class="kwForgeSupply"><img src="${materialArt(id)}" alt=""><div><b>${logEscape(materialName(id))}</b><small>${L('Vorrat','Stock','Запас')}: <span data-forge-stock="${id}">${count(id)}</span> · $${fmt(price*kwForgeBatches)} / ×${kwForgeBatches}</small></div><button type="button" class="kwForgeBuy" data-forge-supply="${id}" onclick="kwForgePurchase('${id}')" ${s.gold>=price*kwForgeBatches&&!kwMineBusy()?'':'disabled'}>${L('Kaufen','Buy','Купить')}</button></article>`).join('');
}
function kwMineForgeOpen(focus=true){
 if(!kwActivityAccess('Kristallmine')||!kwFeatureAllowed('Kristallmine'))return false;
 const L=hubLabel,modal=$('modal'),counts=kwForgeInventoryCounts();if(focus)kwMineClosePanel();modal.hidden=false;
 modal.innerHTML=`<section class="sheet kwMineForgeSheet" role="dialog" aria-modal="true" aria-labelledby="kwMineForgeTitle"><div class="kwForgeHead"><div><h3 id="kwMineForgeTitle">${L('Schmiede','Forge','Кузница')}</h3><small>${L('Erz → Barren → Bauteile','Ore → Ingots → Components','Руда → Слитки → Детали')}</small></div><button type="button" onclick="closeItem()">${L('Schließen','Close','Закрыть')}</button></div>${kwForgeJobMarkup()}<div class="kwForgeTabs" role="tablist" aria-label="${L('Produktionsbereich','Production category','Категория производства')}">${Object.entries(KW_FORGE_TABS).map(([key,name])=>`<button type="button" id="kwForgeTab-${key}" role="tab" aria-selected="${kwForgeTab===key}" aria-controls="kwForgeRecipes" onclick="kwForgeSetTab('${key}')">${L(...name)}</button>`).join('')}</div><label class="kwForgeBatch">${L('Aufträge','Batches','Партии')} <input id="kwForgeBatch" aria-label="${L('Anzahl der Aufträge','Number of batches','Число партий')}" type="number" min="1" max="99" step="1" value="${kwForgeBatches}" onchange="kwForgeAmountChange(this.value)"><span>${L('Zutaten aus Rucksack und Lager','Ingredients from bag and warehouse','Сырьё из рюкзака и склада')}</span></label><p class="kwForgeNotice" role="status">${logEscape(kwForgeNotice)}</p><div class="kwForgeRecipes" id="kwForgeRecipes" role="tabpanel" aria-labelledby="kwForgeTab-${kwForgeTab}">${kwForgeTab==='supplies'?kwForgeSuppliesMarkup(counts):KW_FORGE_RECIPES.filter(r=>r.group===kwForgeTab).map(r=>kwForgeRecipeMarkup(r,counts)).join('')}</div></section>`;
 if(focus)modal.querySelector('.kwForgeHead button').focus();return true;
}
function kwForgeResult(ok){
 kwForgeNotice=ok?'':hubLabel('Aktion nicht möglich. Prüfe Zutaten, Lagerplatz und Speicherstatus.','Action unavailable. Check ingredients, storage space and save status.','Действие недоступно. Проверь сырьё, место и сохранение.');
 const res=$('res');if(res)res.innerHTML=resUI();kwMineForgeOpen(false);return ok;
}
function kwForgeProduce(id){return kwForgeResult(kwForgeStart(id,kwForgeBatches))}
function kwForgeCollect(){return kwForgeResult(kwForgeClaim())}
function kwForgePurchase(id){return kwForgeResult(kwForgeBuy(id,kwForgeBatches))}
function kwForgeSetText(el,value){if(el&&el.textContent!==value)el.textContent=value}
function kwForgeSetDisabled(el,value){if(el&&el.disabled!==value)el.disabled=value}
function kwForgeClock(){
 const sheet=document.querySelector('.kwMineForgeSheet');if(document.hidden||!sheet)return;
 const counts=kwForgeInventoryCounts(),j=kwForgeState().job,clock=$('kwForgeClock'),claim=$('kwForgeClaim'),progress=$('kwForgeProgress');
 if(j){
  const left=Math.max(0,j.end-Date.now());kwForgeSetText(clock,left?longTime(left):hubLabel('Fertig zur Abholung','Ready to collect','Готово к получению'));kwForgeSetDisabled(claim,left>0||kwMineBusy());
  const width=clamp((Date.now()-j.start)/(j.end-j.start)*100,0,100)+'%';if(progress&&progress.style.width!==width)progress.style.width=width;
 }
 for(const el of sheet.querySelectorAll('[data-forge-count]')){
  const count=counts.get(el.dataset.forgeCount)||0,need=Number(el.dataset.forgeNeeded),host=el.parentElement.parentElement,enough=count>=need;
  kwForgeSetText(el,count+'/'+need);if(host.classList.contains('isEnough')!==enough)host.classList.toggle('isEnough',enough);if(host.classList.contains('isMissing')===enough)host.classList.toggle('isMissing',!enough);
 }
 for(const button of sheet.querySelectorAll('[data-forge-recipe]'))kwForgeSetDisabled(button,!kwForgeCanStart(button.dataset.forgeRecipe,kwForgeBatches,counts));
 for(const el of sheet.querySelectorAll('[data-forge-stock]'))kwForgeSetText(el,String(counts.get(el.dataset.forgeStock)||0));
 for(const button of sheet.querySelectorAll('[data-forge-supply]'))kwForgeSetDisabled(button,!!kwMineBusy()||s.gold<KW_FORGE_SUPPLIES[button.dataset.forgeSupply]*kwForgeBatches);
}
setInterval(kwForgeClock,1000);
if(typeof document!=='undefined')document.addEventListener('visibilitychange',()=>{if(!document.hidden)kwForgeClock()});
