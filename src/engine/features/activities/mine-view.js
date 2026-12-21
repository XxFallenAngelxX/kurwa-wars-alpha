const KW_MINE_ART=Object.freeze({camp:'@@LOCAL:kw_mine_camp.webp@@',city:'@@LOCAL:kw_mine_city.webp@@',collect:'@@LOCAL:kw_mine_collect.webp@@',wall:'@@LOCAL:kw_mine_wall.webp@@',gem:'@@LOCAL:kw_mine_gem_seam.webp@@',crystal:'@@LOCAL:kw52_crystal.webp@@'});
function kwMineNodeState(m,id){
 const c=m.camps[id],n=m.nodes[id],t=kwMineTerrain(m,id);
 if(c)return c.status==='occupied'?'occupied':c.status==='raid'?'contested':'owned';
 if(t.kind==='entrance')return 'entrance';
 if(t.kind==='outpost'&&!n.cleared)return 'hostile';
 return n.cleared?'secured':n.visited?'visited':'frontier';
}
function kwMineStateLabel(state){
 const names={owned:['Dein Lager','Your camp','Твой лагерь'],secured:['Gesichert','Secured','Зачищено'],contested:['Lager unter Angriff','Camp under attack','Лагерь атакован'],occupied:['Feindlich besetzt','Enemy occupied','Захвачено врагом'],hostile:['Feindlicher Posten','Hostile outpost','Вражеский пост'],visited:['Erkundet, noch nicht gesichert','Explored, not secured','Разведано, не зачищено'],frontier:['Noch nicht betreten','Not yet visited','Ещё не посещено'],entrance:['Minenzugang','Mine entrance','Вход в шахту']};return hubLabel(...names[state]);
}
function kwMineStateIcon(state){
 const paths={owned:'<path d="M5 21V3l14 2v10L5 13"/><path d="m9 8 2 2 4-4"/>',secured:'<path d="m5 12 4 4L20 5"/>',contested:'<path d="m12 2 8 4v6c0 5-8 10-8 10S4 17 4 12V6Z"/><path d="M12 6v7m0 3v1"/>',occupied:'<path d="M5 21V3l14 2v10L5 13"/><path d="m10 6 5 5m0-5-5 5"/>',hostile:'<path d="m4 3 16 17M20 3 4 20M3 16l5 5m8-18 5 5M3 3l1 5 4-4m13-1-1 5-4-4"/>',frontier:'<path d="M8 3H4v4m12-4h4v4M4 17v4h4m12-4v4h-4"/>'};
 return '<svg viewBox="0 0 24 24" aria-hidden="true">'+(paths[state]||paths.frontier)+'</svg>';
}
function kwMineInfluenceInfo(m,id){
 const region=kwMineTerrain(m,id).influence;if(!region)return '';
 const control=kwMineRegionControl(m,region);return '<div class="kwMineInfluenceInfo"><b>'+kwMineRegionTitle(m,region)+' · '+kwMineRegionControlLabel(control.state)+'</b><small>'+hubLabel('Rohstoffbeute ×2 · Lagerförderung +35 % · stärkere Gegner','Raw haul ×2 · camp output +35% · stronger enemies','Сырьё ×2 · добыча лагеря +35% · враги сильнее')+'</small></div>';
}
function kwMineLegendMarkup(){
 const L=hubLabel;return '<details class="kwMineLegend"><summary>'+L('Legende','Legend','Легенда')+'</summary><div>'+['owned','secured','hostile','contested','frontier'].map(state=>'<span class="kwMineLegendEntry is-'+state+'">'+kwMineStateIcon(state)+'<span>'+kwMineStateLabel(state)+'</span></span>').join('')+'<span class="kwMineLegendEntry is-influence"><i></i><span>'+L('Stadtgebiet · mehr Beute, stärkere Gegner','City area · more loot, stronger foes','Город · больше добычи, сильнее враги')+'</span></span></div></details>';
}
function kwMineNodeName(m,id){
 const L=hubLabel,p=kwMineTerrain(m,id),c=m.camps[id];
 if(c)return L('Lager','Camp','Лагерь')+' '+p.depth+'/'+(p.lane+1);
 if(p.kind==='empty')return L('Leerer Stollen','Empty tunnel','Пустой штрек');
 if(p.kind==='outpost')return L('Feindlicher Außenposten','Hostile outpost','Вражеский аванпост');
 if(p.kind==='entrance')return L('Minenzugang','Mine entrance','Вход в шахту');
 return p.kind==='crystal'?L('Kristallkammer','Crystal chamber','Кристальная камера'):p.kind==='gem'?L('Seltenes Edelsteinvorkommen','Rare gem deposit','Редкая залежь самоцветов'):materialName(p.kind)+' · '+L('Vorkommen','Deposit','Залежь');
}
function kwMineNodeArt(m,id){const p=kwMineTerrain(m,id);return m.camps[id]||p.kind==='entrance'?KW_MINE_ART.camp:p.wall&&!m.nodes[id].opened?KW_MINE_ART.wall:p.kind==='outpost'?KW_MINE_ART.camp:p.kind==='empty'?kwActivityArt('mine'):p.kind==='crystal'?KW_MINE_ART.crystal:p.kind==='gem'?KW_MINE_ART.gem:materialArt(p.kind)}
function kwMineButton(label,action,disabled=false,primary=false){return `<button type="button" class="${primary?'primary':''}" onclick="${action}" ${disabled?'disabled':''}>${label}</button>`}
function kwMinePriceLabel(p){return '$'+fmt(p.gold)+' · '+Object.entries(p.req).map(([k,n])=>materialName(k)+' '+materialCount(k)+'/'+n).join(' · ')}
function kwMineAffordable(p){return s.gold>=p.gold&&Object.entries(p.req).every(([k,n])=>materialCount(k)>=n)}
function kwMineEncounterMarkup(m){
 const e=kwActivityState().encounter,L=hubLabel;if(!e?.enemy.mineBoard)return '';
 return `<div class="kwMineEncounter"><img src="${enemyArt(e.enemy.type)}" alt=""><div><b>${logEscape(kwActivityEnemyName(e.enemy))}</b><small>${L('Blockiert den Zugang. Der Abbau bleibt gespeichert.','Blocking access. Mining progress is saved.','Преграждает путь. Добыча сохранена.')}</small></div>${kwMineButton(L('Verteidigen','Defend','Защитить'),"start('activity')",e.status!=='ready',true)}</div>`;
}
function kwMineCampMarkup(m,id){
 const c=m.camps[id],L=hubLabel,busy=kwMineBusy()||!!m.job;
 if(c.status!=='safe')return `<div class="kwMineDanger"><b>${c.status==='occupied'?L('Lager besetzt','Camp occupied','Лагерь захвачен'):L('Lager unter Angriff','Camp under attack','Атака на лагерь')}</b><small>${L('Ausbau bleibt erhalten. Der Effizienzbonus ruht bis zur Rückeroberung.','Upgrades remain. Efficiency is suspended until recapture.','Улучшения сохранены. Бонус эффективности приостановлен.')}</small>${c.status==='raid'?`<small>${L('Verteidigungsfenster','Defence window','Окно защиты')}: <span id="kwMineRaidClock">${longTime(c.raidEnd-Date.now())}</span></small>`:''}${kwMineButton(c.status==='occupied'?L('Zurückerobern','Recapture','Отбить'):L('Lager verteidigen','Defend camp','Защитить лагерь'),'kwMineDefend()',kwMineBusy(),true)}</div>`;
 const rows=[['miners',L('Miner','Miners','Шахтёры'),kwActivityArt('pickaxe')],['defence',L('Verteidigung','Defence','Защита'),KW_MINE_ART.camp],['processing',L('Verarbeitung','Processing','Переработка'),kwActivityArt('electronics')]];
 return `<div class="kwMineInfo"><span>${L('Überfallabstand','Raid interval','Интервал налётов')}</span><b>${longTime(kwMineRaidInterval(c,kwMineCoords(id).depth))}</b></div><div class="kwMineInfo"><span>${L('Gegnerlevel','Enemy level','Уровень врага')}</span><b>${kwMineCombatProfile(m,id,s.level,'camp',c.defence).l}</b></div><div class="kwMineCampSummary"><span>${L('Gesamtstufe','Total level','Общий уровень')} <b>${kwMineCampLevel(c)}</b></span><strong>+${Math.round(kwMineCampLevel(c)/60*100)} % ${L('Effizienz','Efficiency','Эффективность')}</strong></div>${rows.map(([part,name,art])=>{const price=kwMineCampPrice(m,id,part),max=c[part]>=KW_MINE_RULES.campMax;return `<div class="kwMineUpgrade"><img src="${art}" alt=""><div><b>${name} · ${c[part]}/${KW_MINE_RULES.campMax}</b><small>${max?L('Voll ausgebaut','Fully upgraded','Максимум'):logEscape(kwMinePriceLabel(price))}</small></div>${kwMineButton(max?'MAX':L('Ausbauen','Upgrade','Улучшить'),`kwMineUpgradeCamp('${part}')`,busy||max||!kwMineAffordable(price))}</div>`}).join('')}<small class="kwMineFuture">${L('Bis +50 % Effizienz. Verteidigung verlängert die Zeit bis zum nächsten Überfall. Miner erhöhen Förderung und erschließen weitere Erze. Verarbeitung erweitert den Puffer und verbessert Edelsteinfunde. Die Schmiede folgt später.','Up to +50% efficiency. Defence delays the next raid. Miners increase output and unlock more ores. Processing expands storage and improves gem finds. Forging follows later.','До +50% эффективности. Защита задерживает налёты. Шахтёры повышают добычу и открывают руды. Переработка расширяет склад и улучшает самоцветы. Кузница появится позже.')}</small>`;
}
function kwMineDetailMarkup(m){
 const L=hubLabel,id=m.selected,p=kwMineTerrain(m,id),n=m.nodes[id],c=m.camps[id],j=m.job,here=id===m.position,busy=kwMineBusy(),wall=p.wall&&!n.opened,heading=`<div class="kwMineDetailHead"><img src="${kwMineNodeArt(m,id)}" alt=""><div><h3>${logEscape(kwMineNodeName(m,id))}</h3><small>${L('Tiefe','Depth','Глубина')} ${p.depth} · ${kwMineStateLabel(kwMineNodeState(m,id))} · ${here?L('Dein Standort','Your position','Твоё положение'):n.visited?L('Erkundet','Explored','Разведано'):L('Nächster Weg','Next path','Следующий путь')}</small></div></div>`+kwMineInfluenceInfo(m,id);
 if(c)return heading+(!here?'<div class="kwMineActions">'+kwMineTravelButton(m,id,busy)+'</div>':'')+kwMineProductionMarkup(m,id)+(c.status==='safe'?'<details class="kwMineCampUpgrade"><summary>'+L('Lagerausbau','Camp upgrades','Улучшения лагеря')+' · '+kwMineCampLevel(c)+'</summary>'+kwMineCampMarkup(m,id)+'</details>':kwMineCampMarkup(m,id));
 if(j&&j.node===id){
  const remaining=Math.max(0,j.end-Date.now()),reward=j.reward.kind==='crystal'?L('Kristallfund versiegelt','Crystal find sealed','Находка кристаллов запечатана'):j.reward.kind==='gem'?L('Edelsteinfund versiegelt','Gem find sealed','Самоцвет запечатан'):L('Rohstoffabbau läuft','Extracting raw materials','Добыча сырья');
  return heading+`<div class="kwMineInfo"><span>${L('Förderung','Mining','Добыча')}</span><b id="kwMineClock">${remaining?longTime(remaining):L('Förderung fertig','Mining complete','Добыча завершена')}</b></div><div class="kwMineProgress"><i id="kwMineProgress" style="width:${clamp((Date.now()-j.start)/(j.end-j.start)*100,0,100)}%"></i></div><div class="kwMineInfo"><span>${L('Gesicherte Begegnungen','Encounters cleared','Пройдено встреч')}</span><b>${j.wave}/3</b></div><small>${logEscape(reward)} · ${L('Automatische Einlagerung nach gesichertem Zugang. Bei vollem Lager bleibt die Beute hier.','Automatically stored once access is secured. If storage is full, the haul stays here.','Автоматически на склад после зачистки пути. Если склад полон, добыча останется здесь.')}</small><div class="kwMineActions"><button type="button" class="primary" id="kwMineClaim" onclick="kwMineClaim()" ${remaining||j.wave!==3||busy?'disabled':''}>${L('Förderung einsammeln','Collect haul','Забрать добычу')}</button>${kwMineButton(L('Abbrechen','Cancel','Отмена'),'kwMineCancel()',busy)}</div>`;
 }
 if(p.kind==='entrance')return heading+`<small>${L('Erkunde die verzweigten Stollen. Leere Wege kannst du direkt durchqueren. Sichere Vorkommen und Außenposten, um weiterzugehen.','Explore the branching tunnels. Cross empty passages directly. Secure deposits and outposts to advance.','Исследуй разветвлённые штреки. Пустые проходы свободны. Зачищай залежи и аванпосты для продвижения.')}</small>`+(!here?'<div class="kwMineActions">'+kwMineTravelButton(m,id,busy)+'</div>':'');
 if(!here){
  const adjacent=kwMineNeighbours(m).includes(id),ready=m.nodes[m.position].cleared;
  return heading+`<small>${wall?L('Felswand. Mit einer Sprengladung öffnen.','Rock wall. Open using one blasting charge.','Каменная стена. Открой зарядом.'):L('Für einen Schritt werden 2 Ausdauer benötigt.','Each step costs 2 energy.','Шаг стоит 2 энергии.')}</small>${!ready?'<small>'+L('Sichere zuerst die Ader an deinem Standort.','Secure the vein at your position first.','Сначала зачисти жилу на своём узле.')+'</small>':''}<div class="kwMineActions">${wall?kwMineButton(L('Wand sprengen · 1 Ladung','Blast wall · 1 charge','Взорвать · 1 заряд'),'kwMineBlast()',busy||!!j||!adjacent||!ready||m.charges<1,true):kwMineTravelButton(m,id,busy,true)}</div>${!adjacent?'<small>'+L('Gehe über die verbundenen Knoten dorthin.','Travel there along connected nodes.','Иди туда по соединённым узлам.')+'</small>':''}`;
 }
 if(p.kind==='empty')return heading+`<small>${L('Leerer Verbindungsstollen. Kein Abbau und kein Lagerbau. Du kannst direkt weitergehen oder eine Route über mehrere bekannte Knoten wählen.','Empty connecting tunnel. No extraction or camp construction. Continue directly or choose a route over several known nodes.','Пустой соединительный штрек. Добыча и строительство недоступны. Иди дальше или выбери маршрут через известные узлы.')}</small>`;
 if(p.kind==='outpost'&&!n.cleared)return heading+`<div class="kwMineDanger"><b>${L('Der Außenposten blockiert den Weg.','The outpost blocks the route.','Аванпост преграждает путь.')}</b><small>${L('Besiege die Besatzung, um weiter vorzudringen. Rückzug bleibt möglich. Einmalige Geldbeute, keine Edelsteine.','Defeat the garrison to advance. Retreat remains possible. One-time cash reward, no gems.','Разбей гарнизон для продвижения. Можно отступить. Разовая денежная награда, без самоцветов.')}</small>${kwMineButton(L('Außenposten angreifen · 8 Ausdauer','Assault outpost · 8 energy','Атаковать аванпост · 8 энергии'),'kwMineAssault()',busy||!!j||!kwCanSpendEnergy(8),true)}</div>`;
 if(n.cleared){const price=kwMineCampPrice(m,id);return heading+`<small>${L('Einmaliger Abbau abgeschlossen. Hier ein Lager für dauerhafte Rohstoffförderung errichten.','One-time extraction complete. Establish a camp here for continuous raw-material production.','Разовая добыча завершена. Построй здесь лагерь для постоянной добычи сырья.')}</small>${kwMineGeologyMarkup(m,id)}<small>${logEscape(kwMinePriceLabel(price))}</small><div class="kwMineActions">${kwMineButton(L('Lager errichten','Establish camp','Построить лагерь'),'kwMineBuildCamp()',busy||!!j||!kwMineAffordable(price),true)}</div>`}
 const reward=p.kind==='crystal'?L('Kristalle · zufällige Menge','Crystals · random quantity','Кристаллы · случайное количество'):p.kind==='gem'?L('Zufälliger Attribut-Edelstein','Random attribute gem','Случайный самоцвет характеристик'):materialName(p.kind);
 return heading+`<div class="kwMineInfo"><span>${L('Vorkommen','Deposit','Залежь')}</span><b>${logEscape(reward)}</b></div>${p.kind!=='crystal'?kwMineGemPreview(m,id):''}<div class="kwMineInfo"><span>${L('Abbauzeit','Mining time','Время добычи')}</span><b>${longTime(kwMineNodeDuration(m,id,kwActivityState().tool))}</b></div><small>${L('Drei Begegnungen während des Abbaus. Gegner können fliehen; andere blockieren die Auszahlung bis zum Sieg.','Three encounters while mining. Enemies may flee; others block collection until defeated.','Три встречи во время добычи. Враги могут сбежать или блокировать добычу до победы.')}</small><div class="kwMineActions">${kwMineButton(L('Abbauen · 10 Ausdauer','Mine · 10 energy','Добывать · 10 энергии'),'kwMineStart()',busy||!!j||!kwCanSpendEnergy(KW_MINE_RULES.digEnergy),true)}</div>`;
}
function kwMineView(){
 if(!kwFeatureAllowed('Kristallmine'))return '<div class="panel stack"><b>'+hubLabel('Mine und Edelsteinwerkbank ab Level 50.','Mine and gem workbench unlock at level 50.','Шахта и верстак открываются с уровня 50.')+'</b>'+kwActivityPending()+'</div>';
 const firstVisit=!s.mine;kwMineSettle();const m=kwMineState(),L=hubLabel;
 // Persist the seed before presenting its deposits, even if the player only
 // looks at the initial map and immediately reloads.
 if(firstVisit&&!save()){delete s.mine;return '<div class="panel stack"><b>'+L('Die Minenkarte konnte nicht gespeichert werden.','The mine map could not be saved.','Не удалось сохранить карту шахты.')+'</b>'+kwMineButton(L('Erneut versuchen','Try again','Повторить'),'render()')+'</div>'}
 return `<div class="kwMinePage">${kwMineBoardMarkup(m)}</div>`;
}
function kwMineFocus(id){if(!kwActivityAccess('Kristallmine')||!kwMineState().nodes[id])return false;kwMineViewport=id;return kwMineSelect(id)}
function kwMineClosePanel(){kwMineReportsOpen=false;kwMinePanelOpen=false;document.querySelector('.kwMineNodeOverlay')?.remove();$('kwMineBoard')?.focus({preventScroll:true})}
function kwMineNodeOverlayMarkup(m){
 if(kwMineReportsOpen)return kwMineReportsMarkup(m);
 if(!kwMinePanelOpen)return '';
 return `<section class="kwMineNodeOverlay" role="dialog" aria-modal="false" aria-label="${hubLabel('Knotendetails','Node details','Подробности узла')}"><button type="button" class="kwMineCloseNode" onclick="kwMineClosePanel()">${hubLabel('Schließen','Close','Закрыть')}</button><div class="kwMineDetails" aria-live="polite">${kwMineDetailMarkup(m)}</div></section>`;
}
function kwMineHudMarkup(m){
 const L=hubLabel,a=kwActivityState(),j=m.job;
 const icon=(label,action,path)=>`<button type="button" class="kwMineHudIcon" aria-label="${label}" title="${label}" onclick="${action}"><svg viewBox="0 0 24 24" aria-hidden="true">${path}</svg></button>`;
 return `<div class="kwMineHud"><header class="kwMineHudHead"><div class="kwMineHudTitle"><h2>${L('KRISTALLMINE','CRYSTAL MINE','КРИСТАЛЬНАЯ ШАХТА')}</h2><small id="kwMineMapDepth">${L('Tiefe','Depth','Глубина')} ${kwMineCoords(m.position).depth}</small></div><div class="kwMineHudActions">${icon(L('Standort','Position','Позиция'),'kwMineCenter()','<path d="M12 22S5 14 5 8a7 7 0 1 1 14 0c0 6-7 14-7 14Z"/><circle cx="12" cy="8" r="2.5"/>')}${icon(L('Werkzeug','Equipment','Снаряжение'),'kwMineEquipmentOpen()','<path d="m5 21 9-12M3 5c7-4 14-2 18 5M12 3l4 8"/>')}<button type="button" class="kwMineForgeButton" onclick="kwMineForgeOpen()">${L('Schmiede','Forge','Кузница')}</button></div></header>${j?'<button type="button" class="kwMineHudJob" id="kwMineHudJob" onclick="kwMineFocus(\''+j.node+'\')">'+L('Abbau','Mining','Добыча')+' · '+longTime(j.end-Date.now())+'</button>':''}${a.pending?kwActivityPending():''}${a.encounter?(a.encounter.enemy.mineBoard?kwMineEncounterMarkup(m):kwActivityEncounterPanel('Kristallmine')):''}</div>`;
}
function kwMineBoardUpgradeTool(){return kwMineCommit(m=>{
 const a=kwActivityState(),p=kwMinePrice(a.tool),target=a.tool+1;
 if(kwMineBusy()||m.job||m.toolUpgrade||a.tool>=20||!kwMineToolReady(m,target,s.level)||!kwMineAffordable(p)||!consumeMaterials(p.req))return false;
 s.gold-=p.gold;m.toolUpgrade={target,start:Date.now(),end:Date.now()+kwMineToolRequirements(m,target).ms};
})}
function kwMineTravelButton(m,id,busy,primary=false){
 const L=hubLabel,route=kwMineRoute(m,id),energy=route.length*2;
 return kwMineButton(route.length<=1?L('Hierhin gehen · 2 Ausdauer','Move here · 2 energy','Перейти · 2 энергии'):L('Route laufen','Travel route','Пройти маршрут')+' · '+route.length+' '+L('Schritte','steps','шагов')+' · '+energy+' '+L('Ausdauer','energy','энергии'),`kwMineTravel('${id}')`,busy||!route.length||!kwCanSpendEnergy(energy),primary);
}

let kwMineReportsOpen=false;
function kwMineShowReports(){const ok=kwMineCommit(m=>{for(const r of m.reports)r.read=true},false);if(ok){kwMinePanelOpen=false;kwMineReportsOpen=true;render()}return ok}
function kwMineReportsMarkup(m){
 const L=hubLabel;
 return `<section class="kwMineNodeOverlay" role="dialog" aria-modal="false" aria-label="${L('Minenberichte','Mine reports','Отчёты шахты')}"><button type="button" class="kwMineCloseNode" onclick="kwMineClosePanel()">${L('Schließen','Close','Закрыть')}</button><div class="kwMineDetails kwMineReports"><h3>${L('Minenberichte','Mine reports','Отчёты шахты')}</h3>${m.reports.slice().reverse().map(r=>{
  const title=r.kind==='camp'?(r.won?L('Posten verteidigt','Outpost defended','Аванпост защищён'):L('Posten verloren · Gegner zu stark','Outpost lost · enemy too strong','Аванпост потерян · враг сильнее')):r.kind==='outpost'?(r.won?L('Feindlicher Außenposten geräumt','Hostile outpost cleared','Вражеский аванпост зачищен'):L('Außenposten hält stand','Outpost holds','Аванпост устоял')):r.kind==='haul'?L('Förderung eingelagert','Haul stored','Добыча на складе'):r.won?L('Angriff beim Abbau abgewehrt','Mining attack repelled','Атака при добыче отражена'):L('Abbau verloren · Gegner zu stark','Mining lost · enemy too strong','Добыча потеряна · враг сильнее');
  const reward=r.kind==='haul'&&kwMineValidReward(r.reward)?(r.reward.kind==='crystal'?L('Kristalle','Crystals','Кристаллы'):materialName(r.reward.key))+' ×'+r.reward.qty+(r.reward.gem?' + '+materialName(r.reward.gem):''):r.gold?'$'+fmt(r.gold):'';
  return `<article class="kwMineReport ${r.won?'isWin':'isLoss'}"><small>${logEscape(new Date(r.at).toLocaleString(s.lang==='en'?'en-GB':s.lang==='ru'?'ru-RU':'de-DE'))} · ${logEscape(r.node)}</small><b>${title}</b>${reward?'<span>'+logEscape(reward)+'</span>':''}${r.kind==='camp'?kwMineButton(L('Posten anzeigen','Show outpost','К аванпосту'),`kwMineReportsOpen=false;kwMineFocus('${r.node}')`):''}</article>`;
 }).join('')}</div></section>`;
}

function kwMineReportSummary(m){
 const r=m.reports?.filter(r=>!r.read).findLast(r=>r.kind==='camp'||r.kind==='haul'||r.kind==='outpost');if(!r)return '';
 const L=hubLabel,text=r.kind==='outpost'?(r.won?L('Feindlicher Außenposten geräumt','Hostile outpost cleared','Вражеский аванпост зачищен'):L('Außenposten hält stand','Outpost holds','Аванпост устоял')):r.kind==='haul'?L('Förderung eingelagert','Haul stored','Добыча на складе'):L('Posten','Outpost','Аванпост')+' '+r.node+' · '+(r.won?L('verteidigt','defended','защищён'):L('verloren · Gegner zu stark','lost · enemy too strong','потерян · враг сильнее'));
 return '<small class="kwMineReportSummary">'+logEscape(text)+(r.gold?' · $'+fmt(r.gold):'')+'</small>';
}
