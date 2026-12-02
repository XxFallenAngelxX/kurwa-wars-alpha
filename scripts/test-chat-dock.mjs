import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
const read=p=>readFileSync(new URL('../'+p,import.meta.url),'utf8');
const chat=read('src/engine/features/02-chat-dialogue.js'),ui=read('src/host/browser-ui.js'),css=read('src/styles/engine/07-chat.css');
const part=(s,a,b)=>s.slice(s.indexOf(a),s.indexOf(b,s.indexOf(a)+1));
const combatSource=read('src/engine/core/06-combat-world-ui.js');const normalize=new Function(part(combatSource,'function kwCombatLogText(','function kwCombatLogName(')+'return kwCombatLogText')();const {filtered,compact}=new Function('kwCombatLogText',part(chat,'function chat46Routine(','function chat46Dock(')+'return {filtered:chat46Filtered,compact:chat46Compact}')(normalize);
const rows=[{kind:'loot',t:'a'},{kind:'dialogue',scope:'combat',t:'b'},{kind:'private',t:'c'},{kind:'combat',t:'d'}];
assert.deepEqual(filtered(rows,'all'),rows);
assert.deepEqual(filtered(rows,'combat').map(r=>r.t),['d']);
const mixed=[{kind:'combat',t:'Red greift an → Held: 100 Schaden'},{kind:'dialogue',who:'Dembe',t:'Ich bin hier.'},{kind:'combat',t:'Red trifft Held: 200 Schaden (Krit)'},{kind:'combat',t:'Dembe · Letzte Rettung'}];assert.deepEqual(filtered(mixed,'overview'),mixed);assert.deepEqual(filtered(mixed,'all'),mixed);assert.equal(compact(mixed[0].t),'Red trifft Held: 100 Schaden');assert.equal(compact('Red attacks → Hero: 20 damage · CRITICAL!'),'Red hits Hero: 20 damage (Crit)');
assert.deepEqual(filtered(rows,'private').map(r=>r.t),['c']);
assert.equal(filtered(Array.from({length:200},(_,i)=>({kind:'system',i})),'all')[0].i,50);
assert(chat.includes('history.scrollTop=follow?history.scrollHeight:oldTop'));
assert.match(chat,/\$\('app'\)\.append\(el\)/);
assert.ok(!part(chat,'function chat46Open()','const world45BattleLog=').includes("modal').innerHTML"));
assert.match(chat,/panel\.inert=!chat46Expanded/);
assert(!ui.includes('kwPatchChatDock'));
assert.match(css,/#app>#kwChatDock\[hidden\]\{display:none\}/);
assert.match(css,/visibility:hidden; pointer-events:none/);
console.log('OK chat dock: filters, ordering, scroll follow, isolated overlay');

const combat=read('src/engine/core/06-combat-world-ui.js'),render=read('src/engine/core/12-milestones-profiles.js');assert.match(render,/class="kwNavStrip"/);assert.match(render,/id="kwChatToggle"/);assert(!combat.includes('kwDungeonChatToggle')&&!render.includes('kwDungeonChatToggle')&&!chat.includes('kwDungeonChatToggle'));assert.match(css,/overflow-x:auto/);assert.match(read('src/engine/features/06-placement-tutorial-runtime.js'),/strip.scrollLeft=navLeft/);assert.match(combat,/onclick="codexPage--;render\(\)"/);assert.match(combat,/onclick="codexPage\+\+;render\(\)"/);assert(render.includes('id="kwChatToggle" onclick="chat46Toggle()" aria-controls="kwChatPanel"></button></div>'));assert(!css.includes('#app>nav #kwChatToggle')&&!css.includes('#app #kwChatToggle'));assert.match(css,/\.kwNavStrip>button\{position:relative;flex:1 0 64px/);console.log('OK chat is an ordinary button inside the shared scrollable navigation');

const frame=read('src/engine/frame.html'),adventureCSS=read('src/styles/engine/12-adventure-bar.css');assert(!frame.includes('id="adventureBar"'));assert(render.includes('<button id="adventureBar"'));assert(render.indexOf('id="adventureBar"')<render.indexOf('id="kwChatToggle"'));assert(!adventureCSS.includes('#app>.adventureBar')&&!adventureCSS.includes('padding-right:calc(33.333%'));assert(adventureCSS.includes('grid-area:3/1/4/2'));console.log('OK Adventure and Chat share one full-width navigation row');

assert(!chat.includes('recent.replaceChildren(el)'));assert(!chat.includes('kwDuoDialogue'));assert(!read('src/styles/shell.css').includes('kwDuoDialogue'));assert.match(combatSource,/\(b.records\|\|\[\]\)\.map\(logRow\)/);assert.equal(normalize('Red greift an -> Held: 123 Schaden'),'Red trifft Held: 123 Schaden');assert.equal(normalize('Dembe -> Red → Schutz: 50'),'Dembe · Red · Schutz: 50');assert.match(read('src/engine/features/06-placement-tutorial-runtime.js'),/nextLog.scrollTop=follow/);const arenaCss=read('src/styles/engine/04-arena.css');assert.match(arenaCss,/\.fightSpeechSlot \{[^}]*height:var\(--speech-height\)/);assert.match(arenaCss,/\.kwFightSpeechText \{[^}]*-webkit-line-clamp:2[^}]*overflow:hidden/);assert.match(chat,/speechText\.textContent=[^;]+;el\.replaceChildren\(speechText\);el\.title=d\.text/);console.log('OK full combat log, bounded portrait-safe visual dialogue and full text title');

const fightLayout=read('src/styles/engine/12-adventure-bar.css'),fightShell=read('src/styles/shell.css');
const runningPanel=fightLayout.match(/#app #screen>\.raidLog:not\(\.raidLogFinished\) \{([^}]+)\}/)[1],runningLog=fightLayout.match(/#app #screen>\.raidLog:not\(\.raidLogFinished\)>\.raidRecentRunning \{([^}]+)\}/)[1];
assert.match(runningPanel,/grid-template-rows:auto minmax\(0,1fr\)/);assert.match(runningPanel,/overflow:hidden/);assert.match(runningLog,/height:auto/);assert.match(runningLog,/min-height:0/);assert.match(runningLog,/max-height:100%/);assert.match(runningLog,/overflow-y:auto/);assert.match(runningLog,/flex-direction:column;/);assert(!fightLayout.includes('flex-direction:column-reverse;')||!runningLog.includes('column-reverse'));assert(!/html #app \.raidRecent\{[^}]*height:/.test(fightShell));assert.match(combatSource,/\(b.records\|\|\[\]\)\.map\(logRow\)/);
console.log('OK combat log viewport fits its grid track and retains all chronological rows');

const speech=new Function(part(chat,'function kwFightSpeechDuration(','function world45QueueFightSpeech(')+'return {kwFightSpeechDuration,kwFightSpeechLine}')();
const greeting='Wie schön, Sie wiederzusehen. Unsere Geschichte war offenbar noch nicht zu Ende.';
assert(speech.kwFightSpeechDuration(greeting)>5000);
const redFight={foe:{redGuard:true},dialogue45:{enemy:{text:greeting,until:6000}}};
assert.deepEqual(speech.kwFightSpeechLine(redFight,'enemy',4000),{text:greeting,speaker:'red'});
redFight.redCompanionSpeech={red:'Dembe, du hast genug getan.',text:'Ich bleibe, Raymond.',switchAt:9000,until:12000};
assert.equal(speech.kwFightSpeechLine(redFight,'enemy',8000).speaker,'red');assert.equal(speech.kwFightSpeechLine(redFight,'enemy',9000).speaker,'dembe');assert.equal(speech.kwFightSpeechLine(redFight,'enemy',12000),null);
assert.match(chat,/el.dataset.speaker=d.speaker/);assert.match(chat,/f.querySelector\('\.fightSpeechSlot'\)/);assert(!/\.arena \.fightSpeech\s*\{[^}]*max-height:50px/.test(fightLayout));console.log('OK full greeting reading time and dedicated speech slot');

// Context selection is event-driven and uses stable foe IDs, not names or translated combat logs.
const reactionSource=chat.slice(chat.indexOf('// Contextual dialogue:'),chat.indexOf('const chat46OldBoss='));
const spoken=[];const reaction=new Function('hubLabel','world45PlayerSpeech','battleLog','bossText','chat46Pick','kwVipSpeakPrompt',reactionSource+'return {kwReactionBegin,kwReactionMark,kwReactionFlush,kwReactionLine,kwReactionPhase,KW_COMBAT_REACTION_POOLS,KW_COMBAT_REACTION_PROFILES}')((...x)=>x[0],(b,t)=>spoken.push(['player',t]),(b,t)=>spoken.push(['enemy',t]),()=> 'VIP phase',()=> 'fallback',()=>{});
const rb={o:{type:161,enemy:'Renamed boss'},running:true,h:100,e:100,turn:6};
reaction.kwReactionBegin(rb);assert.equal(reaction.kwReactionFlush(rb),false);reaction.kwReactionMark(rb,'enemy','hurtCrit');assert.equal(reaction.kwReactionFlush(rb),true);assert.match(spoken.at(-1)[1],/Verkehrssicherung/);
rb.turn=7;reaction.kwReactionBegin(rb);reaction.kwReactionMark(rb,'enemy','curse');assert.equal(reaction.kwReactionFlush(rb),false);rb.turn=12;reaction.kwReactionBegin(rb);reaction.kwReactionMark(rb,'enemy','curse');assert.equal(reaction.kwReactionFlush(rb),true);assert.match(spoken.at(-1)[1],/Reparaturarbeiten/);
rb.turn=13;reaction.kwReactionBegin(rb);reaction.kwReactionMark(rb,'player','heal');assert.match(reaction.kwReactionPhase(rb,1),/doppelte Absperrung/);assert.equal(reaction.kwReactionFlush(rb),false);
rb.turn=19;reaction.kwReactionBegin(rb);reaction.kwReactionMark(rb,'enemy','dodge');assert.equal(reaction.kwReactionFlush(rb),true);assert.match(spoken.at(-1)[1],/falsche Spur/);
rb.turn=25;rb.h=0;reaction.kwReactionBegin(rb);reaction.kwReactionMark(rb,'player','hurtCrit');assert.equal(reaction.kwReactionFlush(rb),false);
const vip={o:{vip:true,type:161},running:true,h:100,e:100,turn:9};reaction.kwReactionMark(vip,'enemy','crit');assert.equal(reaction.kwReactionFlush(vip),false);assert.equal(reaction.kwReactionPhase(vip,2),'VIP phase');
for(const row of [...Object.values(reaction.KW_COMBAT_REACTION_POOLS).flat(),...Object.values(reaction.KW_COMBAT_REACTION_PROFILES).flatMap(Object.values)])assert(row.length===3&&row.every(x=>typeof x==='string'&&x.trim()));
console.log('OK contextual reactions: event, actor, cooldown, phase priority, stable ID and VIP isolation');

// Exercise actual VIP speech scheduling, not merely the isolated ordinary reaction adapter.
const vipSpeechSource=chat.slice(chat.indexOf('const KW_UNDERWORLD_SPEECH='),chat.indexOf('const chat46OldBoss='));
const vipWords=[];const vipTiming=new Function('hubLabel','kwVipRecord','skippingBattle','kwFightSpeechLine','world45PlayerSpeech','battleLog',vipSpeechSource+'return {kwVipMaybeSpeak,kwVipBrain,kwVipEvent}')((...a)=>a[0],()=>({attempts:2,wins:0}),false,()=>null,(b,t)=>vipWords.push(t),(b,t)=>vipWords.push(t));
const quietVip={o:{vip:true,vipId:3,enemy:'Red Raymond'},running:true,h:100,e:100,eh:100,p:{hp:100},phase:0,turn:11};
vipTiming.kwVipBrain(quietVip).lastTurn=0;vipTiming.kwVipEvent(quietVip,'critical');vipTiming.kwVipMaybeSpeak(quietVip);assert.equal(vipWords.length,0);
quietVip.turn=12;vipTiming.kwVipMaybeSpeak(quietVip);assert.equal(vipWords.length,2);
quietVip.turn=35;vipTiming.kwVipMaybeSpeak(quietVip);assert.equal(vipWords.length,2);
quietVip.turn=36;vipTiming.kwVipMaybeSpeak(quietVip);assert.equal(vipWords.length,3);
console.log('OK reduced VIP cadence and actual paired speech scheduling');

const legacyNameFn=new Function(part(chat,'function chat46LegacyName(','function chat46Draw(')+'return chat46LegacyName')();
assert.equal(legacyNameFn('Dembe: Ich bin hier.'),'Demba: Ich bin hier.');
assert.equal(legacyNameFn('Дембе · Защита'),'Демба · Защита');
assert.equal(legacyNameFn('Demba bleibt.'),'Demba bleibt.');
assert.match(chat,/who=\(kind==='combat'\|\|r.scope==='combat'\)\?chat46LegacyName\(r.who\)/);
console.log('OK legacy combat display name migration');

const groups=new Function(part(combatSource,'function kwFightLogGroup(','function kwFightLogFilter(')+'return kwFightLogGroup')();
assert.equal(groups({kind:'speech',t:'Nicole: hi'}),'dialogue');
assert.equal(groups({kind:'critical',t:'Isaac trifft Held: 20346 Schaden (Krit)'}),'combat');
assert.equal(groups({kind:'critical',t:'Marker · Stase-Folgeangriff · −9898 LP'}),'effects');
assert.equal(groups({kind:'healing',t:'Regeneration: +200 LP'}),'healing');
assert.equal(groups({kind:'critical',t:'any',group:'combat'}),'combat');
assert.equal(groups({kind:'incoming',t:'Isaac trifft Held'}),'combat');
const pveTick=part(combatSource,'function tick(){','function speed(){');
assert(pveTick.indexOf("battleLog(b,actor+hubLabel(' trifft '")<pveTick.indexOf("kwEpicLive(b,player,'hit',damage,crit)"));
assert.match(combatSource,/follow=kwFightLogAtEnd\(old\)/);
assert.match(read('src/engine/features/06-placement-tutorial-runtime.js'),/follow=kwFightLogAtEnd\(log\)/);
assert.match(chat,/follow=kwFightLogAtEnd\(history\)/);assert.match(chat,/world45BattleLog\(b,t,kind,reward,meta\)/);
assert.match(combatSource,/data-log-group="\$\{kwFightLogGroup\(r\)\}"/);
assert.match(arenaCss,/data-log-filter~="dialogue"/);
console.log('OK combat log: filters, chronological direct hit before hit effects, manual scroll lock');

const exactEnd=new Function(part(combatSource,'function kwFightLogAtEnd(','function kwFightLogSetFilter(')+'return kwFightLogAtEnd')();
assert(exactEnd(null));assert(exactEnd({scrollTop:100,scrollHeight:150,clientHeight:50}));for(const gap of [.25,1,8,20])assert(!exactEnd({scrollTop:100-gap,scrollHeight:150,clientHeight:50}));
assert(!combatSource.includes('kwLogSnapshot')&&!combatSource.includes('kwLogReconcile')&&!combatSource.includes('kwLogHP'));console.log('OK exact bottom only, no LP before/after');
