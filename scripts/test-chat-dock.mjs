import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
const read=p=>readFileSync(new URL('../'+p,import.meta.url),'utf8');
const chat=read('src/engine/features/02-chat-dialogue.js'),ui=read('src/host/browser-ui.js'),css=read('src/styles/engine/07-chat.css');
const part=(s,a,b)=>s.slice(s.indexOf(a),s.indexOf(b,s.indexOf(a)+1));
const {filtered,compact}=new Function(part(chat,'function chat46Routine(','function chat46Dock(')+'return {filtered:chat46Filtered,compact:chat46Compact}')();
const rows=[{kind:'loot',t:'a'},{kind:'dialogue',scope:'combat',t:'b'},{kind:'private',t:'c'},{kind:'combat',t:'d'}];
assert.deepEqual(filtered(rows,'all'),rows);
assert.deepEqual(filtered(rows,'combat').map(r=>r.t),['d']);
const mixed=[{kind:'combat',t:'Red greift an → Held: 100 Schaden'},{kind:'dialogue',who:'Dembe',t:'Ich bin hier.'},{kind:'combat',t:'Red trifft Held: 200 Schaden (Krit)'},{kind:'combat',t:'Dembe · Letzte Rettung'}];assert.deepEqual(filtered(mixed,'overview'),mixed.slice(1));assert.deepEqual(filtered(mixed,'all'),mixed);assert.equal(compact(mixed[0].t),'Red trifft Held: 100 Schaden');assert.equal(compact('Red attacks → Hero: 20 damage · CRITICAL!'),'Red hits Hero: 20 damage (Crit)');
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

assert.match(chat,/recent.replaceChildren\(el\)/);assert.match(chat,/duration=Math.max\(4500,Math.min\(9000/);assert.match(read('src/styles/shell.css'),/\.kwDuoDialogue span\{white-space:normal;overflow-wrap:anywhere/);console.log('OK clean chat overview and full-width companion subtitles');
