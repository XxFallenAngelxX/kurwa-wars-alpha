(() => {
  const css = `
#app { -webkit-user-select:none; user-select:none; }
#app input,#app textarea,#app [contenteditable=true] { -webkit-user-select:text; user-select:text; }
#app img { -webkit-user-drag:none; }
.worldViewport { -webkit-user-select:none; user-select:none; }
.worldViewport:focus-visible { outline:2px solid #ffe6a5; outline-offset:-2px; }
@media (any-pointer:fine) { .worldViewport {cursor:grab} .worldViewport.kwDragging,.worldViewport.kwDragging * {cursor:grabbing!important} #app button:not(:disabled){cursor:pointer} }
/* Desktop presentation only. Mobile and native clients never receive this class. */
html.kwDesktop #app {width:100%;max-width:none;height:100dvh;min-height:0;grid-template-columns:minmax(0,1fr);grid-template-rows:58px minmax(0,1fr) 64px;}
html.kwDesktop #app.kwHeroNavCollapsed {grid-template-rows:58px minmax(0,1fr) 19px;}
html.kwDesktop #app>header:has(>#kwFullscreen) {grid-template-columns:minmax(0,140px) minmax(0,1fr) 40px 40px 40px;gap:4px;}
html.kwDesktop #app>header #res {max-width:none;min-width:0;}
html.kwDesktop #app #kwFullscreen {display:grid;place-items:center;min-height:0;width:40px;height:40px;padding:4px;font-size:23px;line-height:1;}
html.kwDesktop #app>#screen {min-width:0;min-height:0;overflow-y:auto;overflow-x:hidden;}
html.kwDesktop #app>#nav {min-width:0;min-height:0;padding:5px 8px;align-items:stretch;}
html.kwDesktop #app>#nav>.kwNavStrip {min-width:0;min-height:0;gap:6px;align-items:stretch;}
html.kwDesktop #app>#nav>.kwNavStrip>button {flex:1 0 64px;min-width:64px;min-height:0;display:flex;flex-direction:column;justify-content:center;align-items:center;gap:2px;font-size:12px;line-height:1.15;padding:2px 3px;}
html.kwDesktop #app>#nav>.kwNavStrip>button>span {font-size:20px;line-height:23px;}
html.kwDesktop #app.kwHeroNavCollapsed>#nav {padding:0 4px;}
html.kwDesktop #app #res .res52Line>span {cursor:help;outline-offset:3px;}
html.kwDesktop #kwDesktopTooltip {position:fixed;z-index:2147483647;pointer-events:none;max-width:calc(100vw - 16px);padding:7px 10px;border:1px solid #a47b47;border-radius:6px;background:#211923;color:#fff1d4;box-shadow:0 4px 14px #000a;font:13px system-ui;overflow-wrap:anywhere;}
html.kwDesktop #kwDesktopTooltip[hidden] {display:none;}
@media (min-width:800px) {
 html.kwDesktop #app {grid-template-rows:68px minmax(0,1fr) 68px;}
 html.kwDesktop #app.kwHeroNavCollapsed {grid-template-rows:68px minmax(0,1fr) 19px;}
 html.kwDesktop #app>header:has(>#kwFullscreen) {grid-template-columns:minmax(0,160px) minmax(0,1fr) 48px 48px 48px;gap:10px;padding:8px 16px;}
 html.kwDesktop #app>header #res {font-size:16px;}
 html.kwDesktop #app #kwFullscreen,html.kwDesktop #app .settings51Btn,html.kwDesktop #app .shop52Btn {width:48px;height:48px;}
 html.kwDesktop #app>#screen {padding:10px 16px;gap:8px;}
 html.kwDesktop #app>#nav {padding:5px 12px;}
 html.kwDesktop #app>#nav>.kwNavStrip>button {font-size:13px;}
 html.kwDesktop #app>#screen:has(>.hero) {display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr);grid-template-rows:auto minmax(160px,1fr) auto auto;gap:8px;align-items:stretch;overflow-y:auto;overflow-x:hidden;}
 html.kwDesktop #app>#screen:has(>.hero)>h2 {display:none;}
 html.kwDesktop #app>#screen:has(>.hero)>.hero {grid-column:1;grid-row:1/3;height:auto;min-height:160px;grid-template-columns:minmax(46px,1fr) minmax(0,2.2fr) minmax(46px,1fr);}
 html.kwDesktop #app>#screen:has(>.hero)>.stats {grid-column:1;grid-row:3;min-width:0;}
 html.kwDesktop #app>#screen:has(>.hero)>.baghead {grid-column:2;grid-row:1;min-width:0;}
 html.kwDesktop #app>#screen:has(>.hero)>.baggrid {grid-column:2;grid-row:2/4;min-height:0;min-width:0;max-height:none;grid-template-columns:repeat(6,minmax(0,104px));grid-template-rows:repeat(2,max-content);grid-auto-rows:max-content;justify-content:center;align-content:start;gap:6px;overflow-y:auto;overflow-x:hidden;}
 html.kwDesktop #app>#screen:has(>.hero)>.baggrid>.slot {width:100%;height:auto;aspect-ratio:1;min-height:0;}
 html.kwDesktop #app>#screen:has(>.hero)>.badgeStrip {grid-column:1/-1;grid-row:4;}
 html.kwDesktop #app .hero .gearpair .slot {max-width:106px;}
 html.kwDesktop #app .hero .gearpair label {font-size:12px;line-height:15px;}
 html.kwDesktop #app .baggrid .slot img {object-fit:contain;}
 html.kwDesktop #app .baghead {font-size:14px;}
 html.kwDesktop #app .baggrid .slot .il,html.kwDesktop #app .baggrid .slot .rank {font-size:12px;}
 html.kwDesktop #app .worldViewport {flex:1;min-height:0;}
 html.kwDesktop #app .world45Pin,html.kwDesktop #app .world45Npc span {font-size:13px;}
 html.kwDesktop #app .sheet {max-width:560px;}
 html.kwDesktop #app .kwChatSheet {max-width:760px;}
 html.kwDesktop #app .settings51Panel {max-width:850px;width:100%;align-self:center;}
}
@media(min-width:800px) and (max-height:650px) {
 html.kwDesktop #app {grid-template-rows:52px minmax(0,1fr) 56px;}
 html.kwDesktop #app.kwHeroNavCollapsed {grid-template-rows:52px minmax(0,1fr) 19px;}
 html.kwDesktop #app>header:has(>#kwFullscreen) {padding:3px 12px;grid-template-columns:minmax(0,140px) minmax(0,1fr) 40px 40px 40px;}
 html.kwDesktop #app>header>.kwHeaderBrand {height:40px;}
 html.kwDesktop #app #kwFullscreen,html.kwDesktop #app .settings51Btn,html.kwDesktop #app .shop52Btn {width:40px;height:40px;min-height:40px;}
 html.kwDesktop #app>#screen {padding:5px 10px;gap:5px;}
 html.kwDesktop #app>#screen:has(>.hero) {grid-template-rows:auto minmax(120px,1fr) auto auto;gap:5px;}
 html.kwDesktop #app>#screen:has(>.hero)>.hero {min-height:120px;}
 html.kwDesktop #app>#screen:has(>.hero)>.baggrid {grid-template-columns:repeat(6,minmax(0,82px));}
 html.kwDesktop #app>#nav>.kwNavStrip>button {font-size:11px;gap:0;}
}
@media(max-width:799px) {
 html.kwDesktop #app {max-width:550px;}
}
@media(max-width:420px) {
 html.kwDesktop #app>header:has(>#kwFullscreen) {grid-template-columns:minmax(0,1fr) minmax(0,max-content) 32px 32px 32px;gap:2px;padding-inline:3px;}
 html.kwDesktop #app #kwFullscreen,html.kwDesktop #app .settings51Btn,html.kwDesktop #app .shop52Btn {width:32px;height:38px;min-height:38px;}
 html.kwDesktop #app>header #res {font-size:10px;}
}
`;
  const style=document.createElement('style');style.textContent=css;document.head.append(style);
  const mount=document.getElementById('mount');

  const desktopInput=matchMedia('(hover:hover) and (pointer:fine)');
  function desktopClient(){
    let native=false;
    try{native=!!window.Capacitor?.isNativePlatform?.()}catch{}
    const ua=navigator.userAgent||'';
    return !native&&!navigator.userAgentData?.mobile&&!/Android|iPhone|iPad|iPod/i.test(ua)&&!( /Macintosh/i.test(ua)&&navigator.maxTouchPoints>1)&&desktopInput.matches;
  }
  const root=document.documentElement;
  const local=(de,en,ru)=>root.lang.startsWith('ru')?ru:root.lang.startsWith('en')?en:de;
  let tip=null,anchor=null;
  function hideTip(){if(tip)tip.hidden=true;anchor=null;}
  function showTip(el){
    const label=el?.dataset.kwDesktopCurrency;if(!label||!root.classList.contains('kwDesktop'))return;
    if(!tip){tip=document.createElement('div');tip.id='kwDesktopTooltip';tip.setAttribute('role','tooltip');tip.hidden=true;document.body.append(tip);}
    const name=label==='cash'?local('Cash (USD)','Cash (USD)','Деньги (USD)'):local('Kristalle','Crystals','Кристаллы');
    tip.textContent=name+': '+el.textContent.trim();tip.hidden=false;anchor=el;
    const r=el.getBoundingClientRect(),t=tip.getBoundingClientRect();
    tip.style.left=Math.max(8,Math.min(innerWidth-t.width-8,r.left+(r.width-t.width)/2))+'px';
    tip.style.top=Math.max(8,Math.min(innerHeight-t.height-8,r.bottom+8))+'px';
  }
  function fullscreenLabel(){
    const b=mount.querySelector('#kwFullscreen');if(!b)return;
    const active=!!document.fullscreenElement;
    const supported=!!document.fullscreenEnabled&&typeof root.requestFullscreen==='function';
    const title=!supported?local('Vollbild nicht verfügbar','Fullscreen unavailable','Полноэкранный режим недоступен'):active?local('Vollbild verlassen','Exit fullscreen','Выйти из полноэкранного режима'):local('Vollbild aktivieren','Enter fullscreen','Полноэкранный режим');
    b.disabled=!supported;b.title=title;b.setAttribute('aria-label',title);b.setAttribute('aria-pressed',String(active));
    const glyph=active?'↙':'⛶';if(b.textContent!==glyph)b.textContent=glyph;
  }
  function enhanceDesktop(){
    if(!root.classList.contains('kwDesktop'))return;
    const settings=mount.querySelector('#settings51');
    if(settings&&!mount.querySelector('#kwFullscreen')){
      const b=document.createElement('button');b.type='button';b.id='kwFullscreen';b.className='settings51Btn';
      b.addEventListener('click',async()=>{try{if(document.fullscreenElement)await document.exitFullscreen();else await root.requestFullscreen();}catch(e){console.warn('Fullscreen unavailable:',e.message);b.title=local('Vollbild nicht verfügbar','Fullscreen unavailable','Полноэкранный режим недоступен');}finally{fullscreenLabel();}});
      settings.before(b);
    }
    fullscreenLabel();
    const resources=mount.querySelectorAll('#res .res52Line>span');
    for(const el of resources){
      const kind=el.querySelector('.cashIcon')?'cash':el.querySelector('.crystal52Icon')?'crystals':'';
      if(!kind)continue;
      el.dataset.kwDesktopCurrency=kind;el.setAttribute('role','button');el.tabIndex=0;
      const name=kind==='cash'?local('Cash (USD)','Cash (USD)','Деньги (USD)'):local('Kristalle','Crystals','Кристаллы');
      el.setAttribute('aria-label',name+': '+el.textContent.trim());
    }
    if(anchor&&!anchor.isConnected)hideTip();
    for(const b of mount.querySelectorAll('#nav .kwNavStrip>button'))if(!b.title){const name=b.textContent.trim();if(name)b.title=name;}
  }
  function syncDesktop(){
    const enabled=desktopClient();
    root.classList.toggle('kwDesktop',enabled);
    if(enabled)enhanceDesktop();
    else{
      mount.querySelector('#kwFullscreen')?.remove();hideTip();
      for(const el of mount.querySelectorAll('[data-kw-desktop-currency]')){delete el.dataset.kwDesktopCurrency;el.removeAttribute('role');el.removeAttribute('tabindex');el.removeAttribute('aria-label');}
    }
  }
  const currency=e=>e.target.closest?.('[data-kw-desktop-currency]');
  mount.addEventListener('pointerover',e=>{const el=currency(e);if(el&&e.pointerType!=='touch'&&!el.contains(e.relatedTarget))showTip(el);});
  mount.addEventListener('pointerout',e=>{const el=currency(e);if(el&&!el.contains(e.relatedTarget))hideTip();});
  mount.addEventListener('focusin',e=>{const el=currency(e);if(el)showTip(el);});
  mount.addEventListener('focusout',e=>{if(currency(e))hideTip();});
  mount.addEventListener('click',e=>{const el=currency(e);if(el)showTip(el);else hideTip();});
  mount.addEventListener('keydown',e=>{const el=currency(e);if(el&&['Enter',' '].includes(e.key)){e.preventDefault();showTip(el);}if(e.key==='Escape')hideTip();});
  window.addEventListener('resize',hideTip);
  document.addEventListener('fullscreenchange',()=>{hideTip();fullscreenLabel();});
  desktopInput.addEventListener?.('change',syncDesktop);
  syncDesktop();

  const world=()=>mount.querySelector('.worldViewport');
  function enhance(){const el=world();if(!el)return;el.tabIndex=0;const hint=el.nextElementSibling;if(hint?.classList.contains('worldHint')||hint?.classList.contains('sceneHint')){if(matchMedia('(any-pointer:fine)').matches){const l=document.documentElement.lang;const msg=l==='ru'?'Перетаскивание мышью · колесо · ← →':l==='en'?'Drag with mouse · wheel · ← →':'Maus ziehen · Mausrad · ← →';if(hint.textContent!==msg)hint.textContent=msg;}}}
  let drag=null, suppressUntil=0;
  mount.addEventListener('pointerdown',e=>{const el=e.target.closest('.worldViewport');if(!el||e.pointerType==='touch'||e.button!==0||!e.isPrimary)return; if(e.target.closest('input,select,textarea'))return;suppressUntil=0;const r=el.getBoundingClientRect();if(e.clientY>=r.top+el.clientHeight&&e.clientY<=r.bottom)return;drag={el,id:e.pointerId,x:e.clientX,y:e.clientY,left:el.scrollLeft,moved:false};},true);
  document.addEventListener('pointermove',e=>{if(!drag||e.pointerId!==drag.id)return;if(!(e.buttons&1)){finish();return;}const dx=e.clientX-drag.x,dy=e.clientY-drag.y;if(!drag.moved&&Math.hypot(dx,dy)<6)return;if(!drag.moved){drag.moved=true;drag.el.classList.add('kwDragging');try{drag.el.setPointerCapture(e.pointerId)}catch{}window.getSelection()?.removeAllRanges();}drag.el.scrollLeft=drag.left-dx;e.preventDefault();},{capture:true,passive:false});
  function finish(){if(!drag)return;const d=drag;drag=null;d.el.classList.remove('kwDragging');if(d.moved){suppressUntil=performance.now()+350;try{if(d.el.hasPointerCapture(d.id))d.el.releasePointerCapture(d.id)}catch{}}}
  document.addEventListener('pointerup',finish,true);document.addEventListener('pointercancel',finish,true);window.addEventListener('blur',finish);
  mount.addEventListener('click',e=>{if(performance.now()<suppressUntil&&e.target.closest('.worldViewport')){e.preventDefault();e.stopImmediatePropagation();suppressUntil=0;}},true);
  mount.addEventListener('dragstart',e=>{if(e.target.closest('#app'))e.preventDefault();},true);
  mount.addEventListener('wheel',e=>{const el=e.target.closest('.worldViewport');if(!el||e.ctrlKey||Math.abs(e.deltaX)>=Math.abs(e.deltaY)||el.scrollWidth<=el.clientWidth)return;const unit=e.deltaMode===1?18:e.deltaMode===2?el.clientWidth:1;el.scrollLeft+=e.deltaY*unit;e.preventDefault();},{passive:false});
  mount.addEventListener('keydown',e=>{const el=e.target.closest('.worldViewport');if(!el||!['ArrowLeft','ArrowRight'].includes(e.key)||e.altKey||e.ctrlKey||e.metaKey)return;el.scrollLeft+=(e.key==='ArrowRight'?1:-1)*Math.max(80,el.clientWidth*.4);e.preventDefault();});
  new MutationObserver(()=>{enhance();enhanceDesktop();}).observe(mount,{childList:true,subtree:true});enhance();enhanceDesktop();
})();
