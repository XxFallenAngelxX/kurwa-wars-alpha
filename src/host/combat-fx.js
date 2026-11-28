/* Combat presentation only. Engine events never wait for this renderer. */
(function(){
 'use strict';
 const palette={poison:'#80ef42',fire:'#ff8a38',frost:'#83dcff',lightning:'#b6baff',holy:'#ffe19b',shadow:'#a16aff',arcane:'#779dff',bleed:'#e75a67',leech:'#c7609b',weaken:'#c5b47b',fury:'#ff6550',rage:'#ff4b33',armor:'#d3b78c',wound:'#b77cf3'};
 const reduced=window.matchMedia?.('(prefers-reduced-motion: reduce)');
 const limit=24, maxAge=700;
 let canvas=null,ctx=null,frame=0,queue=[],bars=[],encounter=null,last=null;
 const clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
 const lerp=(a,b,t)=>a+(b-a)*t;
 const ease=t=>1-Math.pow(1-clamp(t,0,1),3);
 function timing(hit){return {travel:clamp(Number(hit.travel)||0,0,250),impact:hit.fast?120:hit.finisher?430:hit.crit?330:230}}
 function arena(){return document.querySelector('#mount #app .arena[data-kw-fx-encounter]')}
 function blocked(){return document.hidden||reduced?.matches||!!document.querySelector('#mount #modal:not([hidden])')}
 function rect(el,base){const r=el.getBoundingClientRect();return {x:r.left-base.left,y:r.top-base.top,w:r.width,h:r.height,cx:r.left-base.left+r.width/2,cy:r.top-base.top+r.height/2}}
 function ensure(){
  if(ctx)return true;
  try{canvas=document.createElement('canvas');canvas.id='kwCombatFxCanvas';canvas.hidden=true;canvas.setAttribute('aria-hidden','true');ctx=canvas.getContext('2d',{alpha:true});if(!ctx){canvas=null;return false}document.body.appendChild(canvas);document.documentElement.classList.add('kwCombatFxOn');return true}catch{ctx=null;return false}
 }
 function clear(){queue=[];bars=[];last=null;if(frame)cancelAnimationFrame(frame);frame=0;if(canvas){canvas.hidden=true;ctx?.clearRect(0,0,canvas.width,canvas.height)}}
 function schedule(){if(!frame&&ensure())frame=requestAnimationFrame(draw)}
 function push(ev){if(blocked())return;queue.push(ev);if(queue.length>limit)queue.splice(0,queue.length-limit);schedule()}
 function attack(hit){if(!hit||(!hit.damage&&!hit.dodge))return;const t=timing(hit);push({...hit,kind:'attack',at:performance.now(),...t})}
 function cue(ev){if(!ev||!['heal','counter'].includes(ev.kind))return;push({...ev,at:performance.now()+clamp(Number(ev.delay)||0,0,250),travel:0,impact:ev.fast?125:300})}
 function sync(){
  const a=arena();if(!a||blocked()){clear();encounter=null;return}
  const id=a.dataset.kwFxEncounter;
  if(id!==encounter){queue=queue.filter(e=>String(e.encounter)===id);bars=[];last=null;encounter=id}
  if(!a.classList.contains('battleActive')&&!queue.length&&!bars.length){clear();return}
  schedule();
 }
 function rgba(hex,a){const n=parseInt(hex.slice(1),16);return 'rgba('+[(n>>16)&255,(n>>8)&255,n&255,clamp(a,0,1)].join(',')+')'}
 function stroke(color,width,alpha){ctx.strokeStyle=rgba(color,alpha);ctx.lineWidth=width;ctx.lineCap='round';ctx.lineJoin='round'}
 function line(x,y,x2,y2,color,w,a){stroke(color,w,a);ctx.beginPath();ctx.moveTo(x,y);ctx.lineTo(x2,y2);ctx.stroke()}
 function glow(x,y,r,color,a){if(r<=0)return;const g=ctx.createRadialGradient(x,y,0,x,y,r);g.addColorStop(0,rgba(color,a));g.addColorStop(.28,rgba(color,a*.45));g.addColorStop(1,rgba(color,0));ctx.fillStyle=g;ctx.fillRect(x-r,y-r,r*2,r*2)}
 function ring(x,y,r,color,w,a){if(r<=0)return;stroke(color,w,a);ctx.beginPath();ctx.arc(x,y,r,0,Math.PI*2);ctx.stroke()}
 function slash(x,y,r,angle,color,alpha,phase){
  if(alpha<=0)return;ctx.save();ctx.translate(x,y);ctx.rotate(angle);const start=-1.45+phase*.72,end=start+2.05;
  stroke(color,Math.max(4,r*.22),alpha*.21);ctx.beginPath();ctx.ellipse(0,0,r,r*.57,0,start,end);ctx.stroke();
  stroke(color,Math.max(2,r*.095),alpha*.87);ctx.beginPath();ctx.ellipse(0,0,r,r*.57,0,start,end);ctx.stroke();
  stroke('#fff4dc',Math.max(1,r*.027),alpha*.94);ctx.beginPath();ctx.ellipse(0,0,r,r*.57,0,start+.18,end-.16);ctx.stroke();ctx.restore();
 }
 function sparks(x,y,r,color,p,count,seed){
  const fade=1-p;for(let i=0;i<count;i++){const a=i*2.39996+seed,d=r*(.22+.65*((i*17%11)/10))*ease(p);const sx=x+Math.cos(a)*d,sy=y+Math.sin(a)*d+p*p*r*.22;line(sx,sy,sx-Math.cos(a)*r*.12*fade,sy-Math.sin(a)*r*.12*fade,color,1+(i%3===0?1:0),fade*.86)}
 }
 function edge(r,k){const n=((k%1)+1)%1*2*(r.w+r.h);if(n<r.w)return [r.x+n,r.y];if(n<r.w+r.h)return [r.x+r.w,r.y+n-r.w];if(n<2*r.w+r.h)return [r.x+2*r.w+r.h-n,r.y+r.h];return [r.x,r.y+2*(r.w+r.h)-n]}
 function aura(r,id,now,seed){
  const color=palette[id];if(!color)return;const t=now*.001, pulse=.5+.5*Math.sin(t*3.3+seed);
  ctx.save();stroke(color,4,.17+.09*pulse);ctx.strokeRect(r.x+2,r.y+2,r.w-4,r.h-4);stroke(color,1.5,.65+.2*pulse);ctx.strokeRect(r.x+1,r.y+1,r.w-2,r.h-2);
  const fire=id==='fire'||id==='poison'||id==='rage'||id==='fury',electric=id==='lightning'||id==='arcane';
  for(let i=0;i<8;i++){const k=(t*(electric? .22 : .055)+i/8+seed*.17)%1,[x,y]=edge(r,k),f=(Math.sin(t*7+i*4+seed)+1)*.5;
   if(fire){const h=5+f*10;glow(x,y,8+f*5,color,.28+f*.2);stroke(color,1.6,.45+f*.45);ctx.beginPath();ctx.moveTo(x,y);ctx.quadraticCurveTo(x+Math.sin(t*5+i)*5,y-h*.45,x+Math.sin(t*3+i)*3,y-h);ctx.stroke()}
   else if(electric&&f>.42){const [x2,y2]=edge(r,k+.026);stroke(color,1.5,.65);ctx.beginPath();ctx.moveTo(x,y);ctx.lineTo(lerp(x,x2,.45)+Math.sin(t*13+i)*4,lerp(y,y2,.45)-3);ctx.lineTo(x2,y2);ctx.stroke()}
   else{glow(x,y,6+f*5,color,.25+f*.22);if(id==='frost'||id==='holy')line(x-2,y,x+2,y,'#ffffff',1,.35+f*.5)}
  }ctx.restore();
 }
 function styles(f){return Array.from(f.classList).filter(x=>x.startsWith('kwStatus-')||x.startsWith('kwAura-')).map(x=>x.replace(/^kw(?:Status|Aura)-/,'')).filter(x=>palette[x])}
 function paintAttack(e,rs,now){
  const a=rs[e.player?0:1],b=rs[e.player?1:0],dir=e.player?1:-1,dt=now-e.at,r=clamp(Math.min(b.w,b.h)*.43,13,63);
  const color=e.crit||e.finisher?'#ffc56a':palette[e.aura]||(e.sound==='arcane'?'#b68aff':e.sound==='energy'?'#7aeaff':e.sound==='rubber'?'#ffd16d':'#f5ddbc');
  if(dt<0)return true;
  if(dt<e.travel){const p=clamp(dt/Math.max(1,e.travel),0,1),x=lerp(a.cx,b.cx,p),y=lerp(a.cy,b.cy,p)-Math.sin(Math.PI*p)*(e.ranged?1:r*.26);if(e.ranged){glow(x,y,r*.35,color,.6);line(x-dir*r*.72,y,x,y,color,3,.8);line(x-dir*r*.24,y,x,y,'#fff4dc',1.5,.92)}else{slash(x,y,r*.72,-dir*.65,color,Math.sin(Math.PI*p)*.95,p);line(x-dir*r*.5,y+r*.2,x,y,color,2,.42)}return true}
  const p=(dt-e.travel)/e.impact;if(p>=1)return false;
  const f=1-p;
  if(e.dodge){for(let i=0;i<3;i++)line(b.cx+dir*(i*5+ease(p)*r*.7),b.cy-r*.34+i*6,b.cx-dir*r*.28+ease(p)*r*.55,b.cy-r*.34+i*6,'#bceaff',2,f*.6);return true}
  glow(b.cx,b.cy,r*(.7+p*.7),color,f*f*((e.crit||e.finisher)? .85 : .52));
  if(!e.ranged)slash(b.cx,b.cy,r*(.85+p*.35),-dir*.8,color,f,p);
  ring(b.cx,b.cy,r*(.3+ease(p)*(e.crit||e.finisher?1.4:.85)),color,e.crit?2.4:1.3,f*.66);
  if(e.crit||e.finisher)ring(b.cx,b.cy,r*(.25+ease(p)*.8),'#fff0bf',1.4,f*.75);
  sparks(b.cx,b.cy,r*(e.finisher?1.6:1.25),color,p,e.fast?6:e.crit||e.finisher?15:9,e.at*.017);
  // The terminal engine view intentionally has no replayable hit markup.
  if(e.finisher){ctx.save();ctx.globalAlpha=Math.min(1,p*8)*f;ctx.font='900 '+clamp(r*.48,13,29)+'px system-ui';ctx.textAlign='center';ctx.textBaseline='middle';ctx.lineWidth=3;ctx.strokeStyle='#241512';ctx.fillStyle='#ffdf94';const text='−'+Math.round(e.damage).toLocaleString()+(e.crit?'!':'');ctx.strokeText(text,b.cx,b.cy-r*p*.6);ctx.fillText(text,b.cx,b.cy-r*p*.6);ctx.restore()}
  return true;
 }
 function paintCue(e,rs,now){const p=(now-e.at)/e.impact;if(p<0)return true;if(p>=1)return false;const r=rs[e.player?0:1],size=Math.min(r.w,r.h)*.35,f=1-p;
  if(e.kind==='counter'){const b=rs[e.player?1:0];slash(b.cx,b.cy,size,-.7,'#ffe09a',f,p);slash(b.cx,b.cy,size*.78,.7,'#fff1c1',f,p);sparks(b.cx,b.cy,size,'#ffd579',p,8,e.at)}
  else{glow(r.cx,r.cy,size*1.6,'#8dfd8b',f*.4);for(let i=0;i<6;i++){const x=r.cx+Math.sin(i*2.4+p)*size*.8,y=r.cy+size*.65-p*size*1.6;glow(x,y,4,'#c5ffac',f*.8)}}
  return true;
 }
 function health(a,base,now){
  const items=[...a.querySelectorAll('.fighter>.bar')];if(items.length!==2)return;
  const values=items.map(el=>clamp(parseFloat(el.querySelector('i')?.style.width)||0,0,100));
  if(last)values.forEach((v,i)=>{if(v<last[i])bars.push({i,from:last[i],to:v,at:now});});last=values;
  if(bars.length>8)bars.splice(0,bars.length-8);
  bars=bars.filter(e=>{const p=(now-e.at)/(a.dataset.kwFxSpeed==='3'?160:390);if(p>=1)return false;const r=rect(items[e.i],base),end=lerp(e.from,e.to,ease(p));ctx.fillStyle=rgba('#ffc26a',.64*(1-p));ctx.fillRect(r.x+r.w*e.to/100,r.y+2,Math.max(0,r.w*(end-e.to)/100),Math.max(1,r.h-4));return true});
 }
 function draw(now){
  frame=0;const a=arena();if(!a||blocked()){clear();return}
  const id=a.dataset.kwFxEncounter;if(id!==encounter){queue=queue.filter(e=>String(e.encounter)===id);bars=[];last=null;encounter=id}
  const fighters=[...a.querySelectorAll('.fighter')],portraits=fighters.map(f=>f.querySelector('.fightart'));
  if(portraits.length!==2||portraits.some(x=>!x)){clear();return}
  const base=a.getBoundingClientRect();if(base.width<1||base.height<1){clear();return}
  const dpr=Math.min(window.devicePixelRatio||1,1.5),w=Math.ceil(base.width*dpr),h=Math.ceil(base.height*dpr);
  if(canvas.width!==w||canvas.height!==h){canvas.width=w;canvas.height=h}
  Object.assign(canvas.style,{left:base.left+'px',top:base.top+'px',width:base.width+'px',height:base.height+'px'});canvas.hidden=false;
  ctx.setTransform(dpr,0,0,dpr,0,0);ctx.clearRect(0,0,base.width,base.height);
  const rs=portraits.map(el=>rect(el,base));let active=false;
  if(a.classList.contains('battleActive'))fighters.forEach((f,i)=>{const ids=styles(f);if(ids.length){active=true;ids.forEach((key,j)=>aura(rs[i],key,now,i+j*.7))}});
  queue=queue.filter(e=>String(e.encounter)===id&&now-e.at<maxAge&&(e.kind==='attack'?paintAttack(e,rs,now):paintCue(e,rs,now)));
  health(a,base,now);
  if(active||queue.length||bars.length)schedule();else canvas.hidden=true;
 }
 document.addEventListener('visibilitychange',()=>{if(document.hidden)clear();else sync()});
 reduced?.addEventListener?.('change',()=>{clear();if(!reduced.matches)sync()});
 window.kwCombatFX={attack,cue,sync,clear,timing};
})();
