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
const scroll=new Function(part(ui,'function kwChatScrollTarget(','function kwPatchChatDock(')+'return kwChatScrollTarget')();
assert.equal(scroll('all','all',100,500,200),100);
assert.equal(scroll('all','all',290,500,200),Infinity);
assert.equal(scroll('all','loot',100,500,200),Infinity);
assert.equal(scroll(null,'all',100,500,200),Infinity);
assert.match(chat,/\$\('app'\)\.append\(el\)/);
assert.ok(!part(chat,'function chat46Open()','const world45BattleLog=').includes("modal').innerHTML"));
assert.match(chat,/panel\.inert=!chat46Expanded/);
assert.match(ui,/!kwPatchChatDock\(old\[i\],parts\[i\]\)/);
assert.match(css,/#app>#kwChatDock\[hidden\]\{display:none\}/);
assert.match(css,/visibility:hidden; pointer-events:none/);
console.log('OK chat dock: filters, ordering, scroll follow, isolated overlay');

const combat=read('src/engine/core/06-combat-world-ui.js'),render=read('src/engine/core/12-milestones-profiles.js');assert.match(render,/class="kwNavStrip"/);assert.match(render,/id="kwChatToggle"/);assert(!combat.includes('kwDungeonChatToggle')&&!render.includes('kwDungeonChatToggle')&&!chat.includes('kwDungeonChatToggle'));assert.match(css,/overflow-x:auto/);assert.match(ui,/strip.scrollLeft=navLeft/);assert.match(combat,/onclick="codexPage--;render\(\)"/);assert.match(combat,/onclick="codexPage\+\+;render\(\)"/);assert(render.includes('id="kwChatToggle" onclick="chat46Toggle()" aria-controls="kwChatPanel"></button></div>'));assert(!css.includes('#app>nav #kwChatToggle')&&!css.includes('#app #kwChatToggle'));assert.match(css,/\.kwNavStrip>button\{position:relative;flex:1 0 64px/);console.log('OK chat is an ordinary button inside the shared scrollable navigation');

const frame=read('src/engine/frame.html'),adventureCSS=read('src/styles/engine/12-adventure-bar.css');assert(!frame.includes('id="adventureBar"'));assert(render.includes('<button id="adventureBar"'));assert(render.indexOf('id="adventureBar"')<render.indexOf('id="kwChatToggle"'));assert(!adventureCSS.includes('#app>.adventureBar')&&!adventureCSS.includes('padding-right:calc(33.333%'));assert(adventureCSS.includes('grid-area:3/1/4/2'));console.log('OK Adventure and Chat share one full-width navigation row');

assert(!chat.includes('recent.replaceChildren(el)'));assert(!chat.includes('kwDuoDialogue'));assert(!read('src/styles/shell.css').includes('kwDuoDialogue'));assert.match(combatSource,/\(b.records\|\|\[\]\)\.map\(logRow\)/);assert.equal(normalize('Red greift an -> Held: 123 Schaden'),'Red trifft Held: 123 Schaden');assert.equal(normalize('Dembe -> Red → Schutz: 50'),'Dembe · Red · Schutz: 50');assert.match(ui,/newFightLog.scrollTop=followFight/);assert.match(read('src/styles/shell.css'),/\.fighter \.fightSpeech\{[^}]*-webkit-line-clamp:unset/);console.log('OK unified full combat log, damage rows retained, no arrow separators, unclipped dialogue');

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
assert.match(chat,/el.dataset.speaker=d.speaker/);assert.match(fightShell,/data-speaker="red"\]\{--kw-speech-pin:27%\}/);assert.match(fightShell,/data-speaker="dembe"\]\{--kw-speech-pin:77%\}/);assert(!/\.arena \.fightSpeech\s*\{[^}]*max-height:50px/.test(fightLayout));console.log('OK full greeting reading time and shared bubble speaker pointer');

assert.match(chat,/kwFightSpeechText/);assert.match(ui,/kwSyncFightSpeechLayout\(\);\s*kwSyncVipCinematic\(\)/);assert.match(fightShell,/padding-top:var\(--kw-speech-space,58px\)!important/);assert.match(fightShell,/\.kwFightSpeechText\{[^}]*overflow-y:auto/);
const speechLayout=part(ui,'let kwSpeechArenaId=','window.addEventListener(\'resize\',()=>{kwSyncFightSpeechLayout');
let bubbleHeights=[28,72],reserve=0;const speechArena={dataset:{kwFxEncounter:'1'},querySelectorAll:()=>bubbleHeights.map(height=>({getBoundingClientRect:()=>({height})})),style:{setProperty:(k,v)=>{assert.equal(k,'--kw-speech-space');reserve=parseInt(v)}}};
const syncSpeech=new Function('mount',speechLayout+'return kwSyncFightSpeechLayout')({querySelector:()=>speechArena});syncSpeech();assert.equal(reserve,85);bubbleHeights=[24];syncSpeech();assert.equal(reserve,85);speechArena.dataset.kwFxEncounter='2';syncSpeech();assert.equal(reserve,58);console.log('OK measured shared speech band, stable reservation and reset');
