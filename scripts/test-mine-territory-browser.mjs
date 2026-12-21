import assert from 'node:assert/strict';
import {spawn} from 'node:child_process';
import {existsSync,mkdirSync} from 'node:fs';
import {join} from 'node:path';
import {chromium} from 'playwright-core';
const port=process.env.KW_TEST_PORT||'8080',base='http://127.0.0.1:'+port,server=spawn(process.execPath,['scripts/dev.mjs','--port',port],{stdio:'inherit'});
let browser;
try{
 for(let i=0;i<100;i++){try{if((await fetch(base+'/')).ok)break}catch{}await new Promise(r=>setTimeout(r,100))}
 const executablePath=process.env.CHROME_PATH||['/usr/bin/google-chrome','/usr/bin/chromium','/usr/bin/chromium-browser'].find(existsSync);assert(executablePath);
 browser=await chromium.launch({executablePath,headless:true,args:['--no-sandbox','--disable-dev-shm-usage']});
 const context=await browser.newContext({viewport:{width:390,height:844},isMobile:true,hasTouch:true}),page=await context.newPage(),errors=[];page.on('pageerror',e=>errors.push(e.message));
 const ready=()=>page.waitForFunction(()=>window.kwBoot?.finished===true,{},{timeout:90000});await page.goto(base+'/');await ready();
 await page.evaluate(()=>{const p=profileCreate('Territory Test',0);profileSelect(p.id)});await page.waitForFunction(()=>typeof activeProfile!=='undefined'&&activeProfile.name==='Territory Test'&&window.kwBoot?.finished===true);
 const fixture=await page.evaluate(()=>{
  s.level=80;s.stats=[100000,100000,100000,100000,100000];s.tutorial55=99;onboard52=false;closeItem();s.mine=null;const m=kwMineState();m.seed=1234;let chosen;
  for(let row=1;row<20&&!chosen;row++)for(let col=-row;col<row;col++){
   const ids=[];for(let d=row*4;d<row*4+4;d++)for(let l=col*4-2;l<col*4+2;l++)if(kwMineCoords(d+':'+l))ids.push(d+':'+l);
   const nodes=ids.map(id=>kwMineTerrain(m,id));if(nodes.length===16&&nodes.every(n=>n.influence)&&nodes.some(n=>n.kind==='outpost')&&nodes.filter(n=>!['empty','outpost','entrance'].includes(n.kind)).length>=2){chosen=nodes;break}
  }
  if(!chosen)throw Error('Missing city fixture');for(const n of chosen)m.nodes[n.id]={visited:true,cleared:n.kind!=='outpost',opened:true};
  const sites=chosen.filter(n=>!['empty','outpost','entrance'].includes(n.kind)),owned=sites[0].id,enemy=sites[1].id;
  for(const [id,status] of [[owned,'safe'],[enemy,'occupied']]){m.camps[id]={miners:2,processing:2,defence:2,status,stock:{stone:10,iron_ore:5},productionLast:Date.now(),nextRaid:Date.now()+36000000,raidEnd:0};kwMineProductionNormalize(m.camps[id],Date.now(),m,id)}
  m.position=owned;m.selected=owned;m.deepest=Math.max(...chosen.map(n=>n.depth));kwMineZoom=.85;kwMineViewport=owned;kwMineCameraAnchor=null;save();go('Kristallmine');kwMineClosePanel();
  return {owned,enemy,region:chosen[0].influence.id};
 });
 assert(await page.locator('.kwMineLocalTerritory.is-player').count()>0);assert(await page.locator('.kwMineLocalTerritory.is-enemy').count()>0);
 const city=page.locator(`[data-mine-city="${fixture.region}"]`);assert.equal(await city.getAttribute('data-mine-control'),'contested');
 assert.equal(await page.locator(`[data-mine-node="${fixture.owned}"]`).getAttribute('data-mine-state'),'owned');assert.equal(await page.locator(`[data-mine-node="${fixture.enemy}"]`).getAttribute('data-mine-state'),'occupied');
 const collect=page.locator(`[data-mine-collect="${fixture.owned}"]`);assert(await collect.isVisible());assert((await collect.locator('img').getAttribute('src')).includes('kw_mine_collect.webp'));assert(!(await collect.innerText()).includes('◆'));
 await page.locator('.kwMineLegend summary').click();assert(await page.getByText('Dein Lager',{exact:true}).isVisible());await page.locator('.kwMineLegend summary').click();
 await page.evaluate(id=>kwMineFocus(id),fixture.owned);assert((await page.locator('.kwMineDetails').innerText()).includes('+35 %'));await page.evaluate(()=>kwMineClosePanel());
 const parallax=await page.evaluate(()=>{const old=$('kwMineMapLayer').style.getPropertyValue('--mine-parallax-x');kwMineShiftCamera(kwMineCamera.depth+.3,kwMineCamera.lane+.3);return {old,value:$('kwMineMapLayer').style.getPropertyValue('--mine-parallax-x')}});assert.notEqual(parallax.value,parallax.old);assert.notEqual(parallax.value,'0px');
 await page.evaluate(()=>{kwMinePaintMap()});
 const retained=await page.evaluate(region=>{const el=document.querySelector('[data-mine-city="'+region+'"]'),img=el.querySelector('img');for(const [id,n] of Object.entries(s.mine.nodes))if(kwMineTerrain(s.mine,id).influence?.id===region)n.cleared=true;for(const c of Object.values(s.mine.camps))c.status='safe';kwMinePaintMap();return {same:document.querySelector('[data-mine-city="'+region+'"]')===el&&el.querySelector('img')===img,state:el.dataset.mineControl}},fixture.region);
 assert(retained.same);assert.equal(retained.state,'player');
 // All component and mineral icons now have transparent backgrounds, not only ingots.
 const icons=await page.evaluate(async()=>Promise.all(MATERIALS.filter(m=>['mine','forge'].includes(m.source)||['scrap','bolts','rubber','tape','wire','oil','electronics','precision'].includes(m.id)).map(m=>new Promise((resolve,reject)=>{const img=new Image();img.onload=()=>{const c=document.createElement('canvas');c.width=img.width;c.height=img.height;const g=c.getContext('2d');g.drawImage(img,0,0);const a=g.getImageData(0,0,img.width,img.height).data;let empty=0;for(let i=3;i<a.length;i+=4)if(a[i]<16)empty++;resolve({id:m.id,empty:empty/(img.width*img.height)})};img.onerror=()=>reject(Error(m.id));img.src=materialArt(m.id)}))));
 assert.equal(icons.length,38);assert(icons.every(i=>i.empty>.03),JSON.stringify(icons));
 await page.emulateMedia({reducedMotion:'reduce'});await page.evaluate(()=>{kwMinePaintMap();kwMineShiftCamera(kwMineCamera.depth+.2,kwMineCamera.lane+.2)});assert.equal(await page.locator('#kwMineMapLayer').evaluate(el=>el.style.getPropertyValue('--mine-parallax-x')),'0px');await page.emulateMedia({reducedMotion:'no-preference'});await page.evaluate(()=>kwMinePaintMap());
 for(const width of [320,390,736]){await page.setViewportSize({width,height:844});await page.evaluate(()=>kwMinePaintMap());assert(await page.locator('.kwMinePage').evaluate(el=>el.scrollWidth<=el.clientWidth+1))}
 await page.setViewportSize({width:390,height:844});await page.evaluate(()=>kwMineCenter());
 if(process.env.KW_MINE_SCREENSHOT_DIR){mkdirSync(process.env.KW_MINE_SCREENSHOT_DIR,{recursive:true});await page.screenshot({path:join(process.env.KW_MINE_SCREENSHOT_DIR,'mine-player-influence.png')});await page.getByRole('button',{name:'Schmiede',exact:true}).click();await page.screenshot({path:join(process.env.KW_MINE_SCREENSHOT_DIR,'forge-transparent-materials.png')})}
 assert.deepEqual(errors,[]);console.log('OK: 38 transparent materials, real collection icon, player/enemy/secured states, derived city control, territory fog, retained city DOM, parallax/reduced-motion, bonus details and mobile layouts');
}finally{await browser?.close();server.kill()}
