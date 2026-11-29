/* Combat presentation only. Engine events never wait for this renderer. */
(function(){
 'use strict';
 const palette={poison:'#80ef42',fire:'#ff8a38',frost:'#83dcff',lightning:'#b6baff',holy:'#ffe19b',shadow:'#a16aff',arcane:'#779dff',bleed:'#e75a67',leech:'#c7609b',weaken:'#c5b47b',fury:'#ff6550',rage:'#ff4b33',armor:'#d3b78c',wound:'#b77cf3'};
 const reduced=window.matchMedia?.('(prefers-reduced-motion: reduce)');
 const limit=24, maxAge=1100;
 let canvas=null,ctx=null,frame=0,queue=[],bars=[],labels=[],encounter=null,last=null,sequence=0,labelSerial=0;
 const rotations=new Map(), portraitRadii=new WeakMap();
 const profiles={blade:['crescent','cross','vertical','spin','rake'],heavy:['crush','quake','star','hammer'],rubber:['bounce','whip','pop'],projectile:['tracer','comet','burst','fan'],energy:['beam','pulse','plasma'],arcane:['orb','spiral','rune','rift']};
 function profileGroup(hit){return hit.sound==='arcane'?'arcane':hit.sound==='energy'?'energy':hit.ranged?'projectile':hit.sound==='rubber'?'rubber':hit.sound==='metal'?'blade':'heavy'}
 function profile(hit,serial=0){const variants=profiles[profileGroup(hit)];const index=((Math.floor(Number(serial)||0)%variants.length)+variants.length)%variants.length;return variants[index]}
 function random(seed){const x=Math.sin(seed*127.1+311.7)*43758.5453;return x-Math.floor(x)}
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
 function clear(){queue=[];bars=[];labels=[];last=null;document.documentElement?.classList?.remove?.('kwFloatingCombatText');if(frame)cancelAnimationFrame(frame);frame=0;if(canvas){canvas.hidden=true;ctx?.clearRect(0,0,canvas.width,canvas.height)}}
 function schedule(){if(!frame&&ensure())frame=requestAnimationFrame(draw)}
 function push(ev){if(blocked())return;queue.push(ev);if(queue.length>limit)queue.splice(0,queue.length-limit);schedule()}
 function attack(hit){if(!hit||(!hit.damage&&!hit.dodge))return;const t=timing(hit),key=String(!!hit.player)+':'+profileGroup(hit),serial=rotations.get(key)||0;rotations.set(key,serial+1);const at=performance.now();push({...hit,kind:'attack',at,...t,variant:profile(hit,serial),seed:++sequence});addLabel(hit,hit.player?1:0,'attack',hit.dodge?0:-hit.damage,at+t.travel)}
 function cue(ev){if(!ev||!['heal','counter','proc','phase','dot','leech','double','flush','ward','revive','recoup','regen','epic'].includes(ev.kind))return;if(typeof AudioGame!=='undefined')AudioGame.combatCue(ev);const at=performance.now()+clamp(Number(ev.delay)||0,0,250);cueLabels(ev,at);push({...ev,at,travel:0,impact:ev.fast?(ev.kind==='revive'?300:160):ev.kind==='revive'?720:ev.kind==='phase'||ev.kind==='epic'?520:ev.kind==='double'||ev.kind==='flush'?390:360})}
 function sync(){
  const a=arena();if(!a||blocked()){clear();encounter=null;return}
  const id=a.dataset.kwFxEncounter;
  if(id!==encounter){queue=queue.filter(e=>String(e.encounter)===id);bars=[];labels=labels.filter(e=>String(e.encounter)===id);last=null;encounter=id}
  if(!a.classList.contains('battleActive')&&!queue.length&&!bars.length&&!labels.length){clear();return}
  schedule();
 }
 function rgba(hex,a){const n=parseInt(hex.slice(1),16);return 'rgba('+[(n>>16)&255,(n>>8)&255,n&255,clamp(a,0,1)].join(',')+')'}
 function stroke(color,width,alpha){ctx.strokeStyle=rgba(color,alpha);ctx.lineWidth=width;ctx.lineCap='round';ctx.lineJoin='round'}
 function line(x,y,x2,y2,color,w,a){stroke(color,w,a);ctx.beginPath();ctx.moveTo(x,y);ctx.lineTo(x2,y2);ctx.stroke()}
 function glow(x,y,r,color,a){if(r<=0)return;const g=ctx.createRadialGradient(x,y,0,x,y,r);g.addColorStop(0,rgba(color,a));g.addColorStop(.28,rgba(color,a*.45));g.addColorStop(1,rgba(color,0));ctx.fillStyle=g;ctx.fillRect(x-r,y-r,r*2,r*2)}
 function ring(x,y,r,color,w,a){if(r<=0)return;stroke(color,w,a);ctx.beginPath();ctx.arc(x,y,r,0,Math.PI*2);ctx.stroke()}
 function slash(x,y,r,angle,color,alpha,phase,stretch=.56){
  if(alpha<=0||r<=0)return;
  ctx.save();ctx.translate(x,y);ctx.rotate(angle);const a=-1.48+phase*.92,b=a+2.35;
  // Tapered ribbon instead of a uniform arc: a bright edge, colored body and thin trailing glow.
  ctx.beginPath();ctx.ellipse(0,0,r,r*stretch,0,a,b);
  for(let i=18;i>=0;i--){const p=i/18,t=a+(b-a)*p,k=1-.29*Math.sin(Math.PI*p)**.75;ctx.lineTo(Math.cos(t)*r*k,Math.sin(t)*r*stretch*k)}
  ctx.closePath();const g=ctx.createLinearGradient(-r,-r*.4,r,r*.4);g.addColorStop(0,rgba(color,0));g.addColorStop(.42,rgba(color,alpha*.65));g.addColorStop(.85,rgba('#fff4dc',alpha*.96));g.addColorStop(1,rgba(color,alpha*.15));ctx.fillStyle=g;ctx.fill();
  stroke(color,Math.max(3,r*.12),alpha*.16);ctx.beginPath();ctx.ellipse(0,0,r,r*stretch,0,a,b);ctx.stroke();
  stroke('#fff4dc',Math.max(.8,r*.021),alpha*.92);ctx.beginPath();ctx.ellipse(0,0,r,r*stretch,0,a+.18,b-.13);ctx.stroke();ctx.restore();
 }
 function diamond(x,y,r,color,a,angle=0){ctx.save();ctx.translate(x,y);ctx.rotate(angle);ctx.fillStyle=rgba(color,a);ctx.beginPath();ctx.moveTo(0,-r);ctx.lineTo(r*.45,0);ctx.lineTo(0,r);ctx.lineTo(-r*.45,0);ctx.closePath();ctx.fill();ctx.restore()}
 function bolt(x,y,x2,y2,color,a,seed,w=2){if(a<=0)return;const dx=x2-x,dy=y2-y,len=Math.hypot(dx,dy)||1,nx=-dy/len,ny=dx/len;for(const [c,width,opacity] of [[color,w*3,a*.19],[color,w,a],['#fff4dc',.8,a*.85]]){stroke(c,width,opacity);ctx.beginPath();ctx.moveTo(x,y);for(let i=1;i<7;i++){const p=i/7,off=(random(seed+i)-.5)*Math.min(16,len*.24);ctx.lineTo(x+dx*p+nx*off,y+dy*p+ny*off)}ctx.lineTo(x2,y2);ctx.stroke()}}
 function sparks(x,y,r,color,p,count,seed,shape='spark'){
  const fade=1-p;for(let i=0;i<count;i++){const a=i*2.39996+seed,d=r*(.24+.85*random(seed+i))*ease(p),sx=x+Math.cos(a)*d,sy=y+Math.sin(a)*d+p*p*r*.24,s=(1+random(seed+i*7)*3)*fade;
  if(shape==='shard')diamond(sx,sy,s*1.65,color,fade*.9,a);
  else if(shape==='ember'||shape==='mote')glow(sx,sy,s*2.3,color,fade*.6);
  else line(sx,sy,sx-Math.cos(a)*r*.17*fade,sy-Math.sin(a)*r*.17*fade,i%4===0?'#fff1ca':color,1+(i%3===0?1:0),fade*.9)}
 }
 function burst(x,y,r,color,p,seed,n=8){for(let i=0;i<n;i++){const a=i*Math.PI*2/n+seed;const d=r*(.35+ease(p));line(x+Math.cos(a)*d*.24,y+Math.sin(a)*d*.24,x+Math.cos(a)*d,y+Math.sin(a)*d,color,Math.max(.8,(1-p)*2.4),(1-p)*.72)}}
 function glyph(x,y,r,color,a,t){ring(x,y,r,color,1.3,a);ring(x,y,r*.78,color,.8,a*.55);for(let i=0;i<6;i++){const angle=i*Math.PI/3+t;diamond(x+Math.cos(angle)*r,y+Math.sin(angle)*r,Math.max(1,r*.085),color,a,angle+Math.PI/2)}}
 function edge(r,fraction){
  const radius=clamp(r.radius||0,0,Math.min(r.w,r.h)/2);
  const horizontal=r.w-radius*2,vertical=r.h-radius*2,arc=Math.PI*radius/2;
  const perimeter=2*horizontal+2*vertical+4*arc;
  let distance=((fraction%1+1)%1)*perimeter;
  const corner=(x,y,start)=>{
   const angle=start+distance/radius;
   return [x+Math.cos(angle)*radius,y+Math.sin(angle)*radius];
  };
  if(distance<horizontal)return [r.x+radius+distance,r.y];
  distance-=horizontal;
  if(distance<arc)return corner(r.x+r.w-radius,r.y+radius,-Math.PI/2);
  distance-=arc;
  if(distance<vertical)return [r.x+r.w,r.y+radius+distance];
  distance-=vertical;
  if(distance<arc)return corner(r.x+r.w-radius,r.y+r.h-radius,0);
  distance-=arc;
  if(distance<horizontal)return [r.x+r.w-radius-distance,r.y+r.h];
  distance-=horizontal;
  if(distance<arc)return corner(r.x+radius,r.y+r.h-radius,Math.PI/2);
  distance-=arc;
  if(distance<vertical)return [r.x,r.y+r.h-radius-distance];
  distance-=vertical;
  return radius ? corner(r.x+radius,r.y+radius,Math.PI) : [r.x,r.y];
 }
 function flameAnchor(r,i,count=9){return edge(r,.28+.66*i/Math.max(1,count-1))}
 function outline(r,inset,color,width,alpha){
  stroke(color,width,alpha);
  ctx.beginPath();
  ctx.roundRect(r.x+inset,r.y+inset,r.w-inset*2,r.h-inset*2,Math.max(0,(r.radius||0)-inset));
  ctx.stroke();
 }
 function flame(x,y,h,w,lean,color,core,a,phase=0){
  const g=ctx.createLinearGradient(x,y,x+lean,y-h);
  g.addColorStop(0,rgba('#8f2c13',a*.93));g.addColorStop(.18,rgba(color,a));g.addColorStop(.50,rgba(core,a*.92));g.addColorStop(.83,rgba(color,a*.55));g.addColorStop(1,rgba(color,0));
  ctx.fillStyle=g;ctx.beginPath();ctx.moveTo(x-w,y);
  ctx.quadraticCurveTo(x-w*1.6+lean*.22,y-h*.26,x+lean*.47-w*.28,y-h*.50);
  ctx.quadraticCurveTo(x+lean*.74-w*.7,y-h*.73,x+lean,y-h);
  ctx.quadraticCurveTo(x+lean*.9+w*.2,y-h*.65,x+lean*.24+w*.82,y-h*.37);
  ctx.quadraticCurveTo(x+w*1.25,y-h*.13,x+w,y);ctx.closePath();ctx.fill();
 }
 function rim(r,color,pulse,opacity,heated=false){
  const w=clamp(Math.min(r.w,r.h)*.021,1.2,2.7);
  outline(r,-2,heated?'#67331e':'#21151b',w*2,.72*opacity);
  outline(r,0,color,w,(.48+pulse*.24)*opacity);
  outline(r,1.5,heated?'#ffe0a7':'#efe1d8',.7,.38*opacity);
 }
 function flameRim(r,now,seed,scale,opacity,id){
  const t=now*.001,color=palette[id],core='#ffdb89',count=9;
  for(let i=0;i<count;i++){
   const [x,y]=flameAnchor(r,i,count),side=x<r.x+r.w*.16?-1:x>r.x+r.w*.84?1:0;
   const phase=t*(2.6+random(i+seed)*1.4)+i*2.41+seed;
   const f=.5+.5*Math.sin(phase),q=.5+.5*Math.sin(phase*1.71+i);
   const h=(7+f*11)*scale,w=(1.5+q*1.7)*scale,lean=(side*(7+q*5)+Math.sin(phase)*2)*scale;
   // Anchor the side tongues outside the frame and lean away from the art.
   const ax=x+side*w*1.45,ay=y+(side?0:2);
   flame(ax,ay,h,w,lean,color,core,.87*opacity,phase);
   flame(ax+lean*.08,ay,h*.67,w*.43,lean*.53,'#ffb149','#fff0b4',.92*opacity,phase);
   const life=(t*(.52+random(i)*.24)+i*.137+seed)%1,alpha=Math.sin(Math.PI*life)*opacity;
   if(i%2===0){const ex=ax+lean*life+Math.sin(life*5+i)*3*scale,ey=ay-life*36*scale;
    line(ex,ey,ex-lean*.08,ey+3*scale,'#ffb357',1.2*scale,alpha*.8);
    if(i%4===0)glow(ex+side*3,ey-5*scale,6*scale,'#73504b',alpha*.13);
   }
  }
 }
 // Physical debris has directional velocity, drag and gravity; it is not a magical particle cloud.
 function impactDebris(x,y,r,p,dir,seed,count){
  const fade=(1-p)*(1-p),q=ease(p);
  for(let i=0;i<count;i++){
   const v=random(seed+i*3.17),u=random(seed+i*7.51),vx=dir*(.34+v*1.23)*r,vy=(u-.72)*r*1.36;
   const px=x+vx*q,py=y+vy*q+r*.84*p*p,sz=(2+random(seed+i*5.4)*4)*Math.min(1,r/38);
   ctx.save();ctx.translate(px,py);ctx.rotate(i+p*(3+v*6));ctx.fillStyle=rgba(i%3===0?'#817469':'#3f3433',fade*.92);
   ctx.beginPath();ctx.moveTo(-sz,-sz*.34);ctx.lineTo(sz*.5,-sz*.8);ctx.lineTo(sz,sz*.4);ctx.lineTo(-sz*.25,sz);ctx.closePath();ctx.fill();ctx.restore();
   if(i%2===0)line(px,py,px-vx*.11,py-vy*.11,'#ffd294',1.3,fade*.8);
  }
 }
 function physicalImpact(x,y,r,p,dir,seed,major,fast,heavy=false){
  const f=1-p,q=ease(p),flash=Math.max(0,1-p*6),gold='#ffc584';
  if(flash){glow(x,y,r*.55,'#fff0cd',flash*.68);burst(x,y,r*.58,gold,1-flash,seed,major?9:5)}
  // Narrow directional streaks at the point of contact, then dark falling fragments.
  for(let i=0;i<(fast?4:major?10:7);i++){
   const a=(random(seed+i*1.7)-.5)*2.2,dx=dir*Math.cos(a),dy=Math.sin(a),d=r*(.22+q*(.5+random(seed+i*4)));
   line(x+dx*d*.45,y+dy*d*.45,x+dx*d,y+dy*d,i%3===0?'#fff0d2':gold,(major?2.2:1.4)*Math.max(.35,f),f*.86);
  }
  impactDebris(x,y,r,p,dir,seed,fast?4:major?10:6);
  if(heavy){
   // Ground contact and dissipating dust, aligned with the impact direction.
   if(!fast){for(let i=0;i<3;i++){const q2=ease(clamp(p*1.25-i*.12,0,1));if(q2>0){const dx=dir*(i+1)*r*.16+dir*r*q2*.4;glow(x+dx,y+r*.45-r*q2*.11,r*(.13+q2*.25),'#9b846d',(1-q2)*.24)}}}
   ctx.save();ctx.translate(x+dir*r*.18,y+r*.34);ctx.scale(1,.36);
   ring(0,0,r*(.22+q*1.12),'#aa8d78',major?2.4:1.4,f*.61);ctx.restore();
   glow(x+dir*q*r*.42,y+r*.42,r*(.38+q*.49),'#766053',f*.20);
  }
 }
 function aura(r,id,now,seed,secondary=false){
  const color=palette[id];if(!color)return;
  const t=now*.001,pulse=.5+.5*Math.sin(t*2.6+seed),m=Math.min(r.w,r.h),scale=clamp(m/100,.55,1.3);
  if(m<8)return;ctx.save();
  const fire=['fire','rage','fury'].includes(id),electric=id==='lightning'||id==='arcane',cold=id==='frost',dark=id==='shadow'||id==='wound',light=id==='holy';
  const opacity=secondary?.5:1;
  outline(r,2,color,(secondary?2:4)*scale,(.12+.06*pulse)*opacity);
  if(secondary)outline(r,1,color,1.1,(.42+.16*pulse)*opacity);
  if(!secondary)rim(r,color,pulse,opacity,fire);
  if(fire){flameRim(r,now,seed,scale,opacity,id);ctx.restore();return}
  for(let i=0;i<8;i++){
   const k=(t*(electric?.11:.035)+i/8+seed*.17)%1,[x,y]=edge(r,k),v=(Math.sin(t*5+i*4+seed)+1)*.5;
   if(electric){if(v>.56){const [x2,y2]=edge(r,k+.032);bolt(x,y,x2,y2,color,v*.65*opacity,Math.floor(t*9)+i,1.1*scale)}if(id==='arcane'&&i%3===0)diamond(x,y,3*scale,color,.65*opacity,t)}
   else if(cold){diamond(x,y,(2+v*3)*scale,color,.7*opacity,i*.7);if(i%2===0)glow(x,y,6*scale,color,.2*opacity)}
   else if(dark){const wave=Math.sin(t*1.6+i)*3*scale;glow(x+wave,y-wave,8*scale,color,(.13+v*.18)*opacity)}
   else if(light){diamond(x,y,2.8*scale,'#fff4c0',(.4+v*.4)*opacity,t+i);if(i%2===0)glow(x,y,6*scale,color,.3*opacity)}
   else{glow(x,y,4*scale,color,(.26+v*.2)*opacity)}
  }ctx.restore();
 }
 function styles(f){return [...new Set(Array.from(f.classList).filter(x=>x.startsWith('kwStatus-')||x.startsWith('kwAura-')||x.startsWith('kwFrame-')).map(x=>x.replace(/^kw(?:Status|Aura|Frame)-/,'')).filter(x=>palette[x]))]}
 // Persistent portrait-local compositing; the card geometry never changes.
 const statusColors={...palette,epicFreeze:'#a9eaff',epicSlow:'#75aaff',epicStun:'#ffdf70',epicSilence:'#bb8ae7',epicCurse:'#b958e8'};
 function portraitStatus(r,id,now,seed){
  const c=statusColors[id];if(!c||r.w<8||r.h<8)return;
  const t=now*.001,m=Math.min(r.w,r.h),pulse=.5+.5*Math.sin(t*2.8+seed),{x,y,w,h}=r;
  ctx.save();ctx.beginPath();ctx.roundRect(x,y,w,h,r.radius||0);ctx.clip();
  if(id==='bleed'){
   const g=ctx.createLinearGradient(x,y,x,y+h);g.addColorStop(0,rgba('#640d24',.08));g.addColorStop(1,rgba('#8d1429',.34+pulse*.14));ctx.fillStyle=g;ctx.fillRect(x,y,w,h);
   for(let i=0;i<5;i++){const p=(t*.32+i*.22)%1,xx=x+w*(.12+random(seed+i*11)*.76),yy=y+h*p;line(xx,yy-h*.12,xx,yy,'#a62139',Math.max(1,m*.022),.65);glow(xx,yy,m*.035,'#c53948',.52)}
  }else if(id==='frost'||id==='epicFreeze'){
   const g=ctx.createLinearGradient(x,y,x+w,y+h);g.addColorStop(0,rgba('#b4efff',id==='epicFreeze'?.5:.28));g.addColorStop(.48,rgba('#508bc4',.12));g.addColorStop(1,rgba('#c4f8ff',.36));ctx.fillStyle=g;ctx.fillRect(x,y,w,h);
   for(let i=0;i<9;i++){const side=i%2?1:-1,xx=side<0?x:x+w,yy=y+h*(i+.5)/9,len=m*(.12+random(seed+i)*.18);line(xx,yy,xx-side*len,yy-len*.54,'#c4f3ff',1.4,.72);line(xx-side*len*.45,yy-len*.24,xx-side*len*.72,yy+len*.15,'#81ceff',1,.55);diamond(xx-side*len*.56,yy-len*.28,m*.045,'#e0fbff',.64,side*.8)}
  }else if(id==='poison'){
   ctx.fillStyle=rgba('#315d16',.17);ctx.fillRect(x,y,w,h);
   for(let i=0;i<7;i++){const p=(t*.18+i*.147)%1,xx=x+w*(.16+.68*random(seed+i)),yy=y+h*(1-p);glow(xx+Math.sin(t+i)*m*.1,yy,m*.27,c,.26*Math.sin(Math.PI*p));ring(xx,yy,m*(.018+random(seed+i*2)*.035),c,1.2,.63*Math.sin(Math.PI*p))}
  }else if(id==='fire'){
   const g=ctx.createLinearGradient(x,y+h,x,y);g.addColorStop(0,rgba('#ff6b21',.36+pulse*.13));g.addColorStop(.6,rgba('#e94025',.08));g.addColorStop(1,rgba('#ffac47',.09));ctx.fillStyle=g;ctx.fillRect(x,y,w,h);
   for(let i=0;i<8;i++){const p=(t*.55+i*.127)%1,xx=x+w*random(seed+i)+Math.sin(t*3+i)*m*.07,yy=y+h*(1-p);glow(xx,yy,m*.06,'#ffa14b',.64*(1-p));line(xx,yy,xx-m*.018,yy+m*.065,'#ffe0a0',1.3,.65*(1-p))}
  }else if(['shadow','wound','epicCurse','epicSilence'].includes(id)){
   ctx.fillStyle=rgba('#26112e',.25);ctx.fillRect(x,y,w,h);
   for(let i=0;i<5;i++){const p=(t*.18+i*.2)%1;glow(x+w*p,y+h*(.26+.4*Math.sin(t+i)),m*.34,c,.24);stroke(c,Math.max(1,m*.018),.42);ctx.beginPath();ctx.moveTo(x+w*p,y+h);ctx.quadraticCurveTo(x+w*(p-.2),y+h*.45,x+w*(p+.12),y);ctx.stroke()}
  }else if(id==='epicStun'){
   for(let i=0;i<4;i++){const a=t*3+i*Math.PI/2;diamond(r.cx+Math.cos(a)*w*.32,y+h*.13+Math.sin(a)*h*.045,m*.045,c,.85,a)}
  }else if(id==='epicSlow'){
   ctx.fillStyle=rgba(c,.10);ctx.fillRect(x,y,w,h);for(let i=0;i<3;i++)line(x,y+h*((t*.13+i/3)%1),x+w,y+h*((t*.13+i/3)%1),c,1.2,.36);
  }else{ctx.fillStyle=rgba(c,.10+pulse*.05);ctx.fillRect(x,y,w,h);glow(r.cx,y+h*.8,m*.54,c,.22)}
  ctx.restore();
 }
 function paintAttack(e,rs,now){
  const a=rs[e.player?0:1],b=rs[e.player?1:0],dir=e.player?1:-1,dt=now-e.at,r=clamp(Math.min(b.w,b.h)*.48,14,68),v=e.variant,seed=e.seed||1;
  const magical=e.sound==='arcane'||e.sound==='energy',color=(magical?palette[e.aura]:null)||(e.sound==='arcane'?'#b68aff':e.sound==='energy'?'#7aeaff':e.sound==='rubber'?'#ffd16d':e.sound==='metal'?'#d9ecff':'#f5ddbc'),gold='#ffc56a',major=e.crit||e.finisher,angle=dir*(random(seed)*1.5-.75),ranged=e.ranged||['orb','spiral','rune','rift','beam','pulse','plasma'].includes(v);
  if(dt<0)return true;
  if(dt<e.travel){
   const p=clamp(dt/Math.max(1,e.travel),0,1),q=p*p*(2-p),x=lerp(a.cx+dir*a.w*.19,b.cx,q),y=lerp(a.cy,b.cy,q)-Math.sin(Math.PI*q)*(ranged?r*.12:r*.26),fade=Math.sin(Math.PI*p);
   if(ranged){
     if(['fire','frost','poison','holy','shadow'].includes(e.aura)){
      const c=palette[e.aura];for(let i=1;i<=5;i++){const tx=x-dir*r*i*.16,ty=y+Math.sin(i+p*8)*r*.12;glow(tx,ty,r*(.22-i*.025),c,.65-i*.09);if(e.aura==='frost')diamond(tx,ty,r*.10,c,.75,dir*Math.PI/2);if(e.aura==='poison')ring(tx,ty,r*.065,c,1.2,.55)}
      glow(x,y,r*.32,c,.88);if(e.aura==='frost'||e.aura==='holy')diamond(x,y,r*.22,'#fff4dc',.9,Math.PI/2);else glow(x,y,r*.13,'#fff4dc',.8);return true;
     }

    const tail=r*(v==='beam'?1.55:.8);for(let i=3;i>=0;i--){const q=clamp(p-i*.055,0,1),tx=lerp(a.cx,b.cx,q),ty=lerp(a.cy,b.cy,q)-Math.sin(Math.PI*q)*r*.12;glow(tx,ty,r*(.24-i*.035),color,.46-i*.07)}
    if(v==='beam'||v==='plasma'){line(x-dir*tail,y,x,y,color,4.5,.82);line(x-dir*tail*.7,y,x,y,'#fff4dc',1.4,.92)}
    else if(v==='spiral'||v==='rift'||v==='rune'){glyph(x,y,r*.32,color,.84,p*7*dir);if(v==='rift')bolt(x-dir*tail,y,x,y,color,.75,seed)}
    else if(v==='fan'||v==='burst'){for(let i=-1;i<=1;i++)line(x-dir*tail,y+i*r*(v==='fan'?.28:.10),x,y+i*r*.08,color,1.8,.9)}
    else if(v==='comet'){for(let i=1;i<=4;i++)glow(x-dir*tail*i/5,y+Math.sin(i*.8+p*5)*r*.09,r*(.2-i*.026),color,.65-i*.11);glow(x,y,r*.20,'#fff4dc',.9)}
    else{line(x-dir*tail,y,x,y,color,2.8,.9);diamond(x,y,r*.12,'#fff4dc',.9,Math.PI/2);if(v==='orb'||v==='pulse')ring(x,y,r*.24,color,1.4,.9)}
   }else{
    if(['crush','quake','star','hammer','bounce','pop'].includes(v)){const len=r*.62;for(let i=0;i<3;i++)line(x-dir*len*(1+i*.2),y+(i-1)*r*.13,x,y+(i-1)*r*.13,'#e2d0b7',2-i*.45,fade*(.72-i*.13));}else slash(x,y,r*(v==='spin'?1.12:.93),angle+(v==='vertical'?Math.PI/2:0),color,fade*.96,p,v==='vertical'?.38:.56);
    if(!['crush','quake','star','hammer','bounce','pop'].includes(v))for(let i=1;i<=2;i++){const trail=clamp(q-i*.13,0,1);slash(lerp(a.cx+dir*a.w*.19,b.cx,trail),y,r*(.75-i*.09),angle-i*.18,color,fade*(.20-i*.045),p)}
    if(v==='cross'||v==='rake')slash(x,y,r*.65,-angle+.9,color,fade*.65,p);
    if(v==='whip'||v==='bounce')ring(x,y,r*.24,color,1.8,fade);
    if(v==='crush'||v==='hammer')burst(x,y,r*.43,color,1-p,angle,5);
   }return true;
  }
  const p=(dt-e.travel)/e.impact;if(p>=1)return false;const f=1-p,x=b.cx,y=b.cy,amp=e.finisher?1.3:e.crit?1.15:1;
  if(e.dodge){for(let i=0;i<5;i++)line(x+dir*(i*4+ease(p)*r*.7),y-r*.42+i*5,x-dir*r*.3+ease(p)*r*.55,y-r*.42+i*5,'#bceaff',1.2,f*.65);return true}
  if(!magical)physicalImpact(x-dir*r*.24,y,r,p,dir,seed,major,e.fast,['crush','quake','hammer','star','bounce','pop'].includes(v));
  else glow(x,y,r*(.8+p*.8),color,f*f*(major?.51:.30));
  // A compact impact star gives an immediate point of contact before the slower debris.
  const flash=Math.max(0,1-p*5);if(flash){burst(x,y,r*.7,color,1-flash,angle,major?8:5);diamond(x,y,r*.22,'#fff4dc',flash*.85,angle);diamond(x,y,r*.15,'#fff4dc',flash*.8,angle+Math.PI/2)}
  if(major&&magical)glow(x,y,r*.8,gold,f*f*.35);
  if(['crescent','cross','vertical','spin','rake','whip'].includes(v)){
   slash(x,y,r*amp*(.85+p*.36),angle+(v==='vertical'?Math.PI/2:0)+(v==='spin'?p*1.8:0),color,f,p,v==='vertical'?.35:.58);
   if(v==='cross'||v==='rake'||major)slash(x,y,r*.83*amp,-angle+1.08,major?gold:color,f*.76,p);
   if(v==='rake')for(let i=0;i<3;i++)line(x-r*.32+i*5,y+r*.34,x+r*.38+i*5,y-r*.38,color,1.4,f*.62);
  }else if(['crush','quake','hammer','star','bounce','pop'].includes(v)){
   burst(x,y,r*.82*amp,color,p,angle,v==='star'?6:9);
   if(v==='quake'||v==='hammer'){ctx.save();ctx.translate(x,y+r*.35);ctx.scale(1,.38);ring(0,0,r*(.4+ease(p)*1.45),color,2,f*.8);ctx.restore()}
   if(v==='bounce'||v==='pop'){ring(x,y,r*(.18+ease(p)*.8),color,2,f*.82);ring(x,y,r*(.13+ease(p)*.47),'#fff1c0',1,f*.7)}
  }else if(['beam','plasma','rift','spiral','rune','orb','pulse'].includes(v)){
   if(v==='beam'||v==='plasma'||v==='rift')bolt(x-dir*r*.85,y-r*.26,x+dir*r*.35,y+r*.22,color,f*.85,seed,2);
   else if(v==='pulse'){ring(x,y,r*(.3+ease(p)*1.2),color,3,f*.8);ring(x,y,r*(.15+ease(p)*.6),'#e2fbff',1.4,f*.8)}
   else if(v==='orb')glow(x,y,r*(.45+p*.7),color,f*.6);
   else glyph(x,y,r*(.4+ease(p)*.68),color,f*.83,p*3);
   if(v==='spiral'||v==='plasma')slash(x,y,r*.72,-angle+p*2,color,f*.72,p);
  }else{burst(x,y,r*.82,color,p,angle,v==='fan'?7:5);if(v==='comet')slash(x,y,r*.9,angle,color,f*.7,p);if(v==='tracer')line(x-dir*r*.6,y,x+dir*r*.4,y,'#fff4dc',1.4,f*.85)}
  if(magical&&(major||['pulse','orb'].includes(v)))ring(x,y,r*(.28+ease(p)*(major?1.55:.95)),major?gold:color,major?2.2:1.1,f*.62);
  if(major&&magical){ring(x,y,r*(.24+ease(p)*.91),'#fff0bf',1.2,f*.75);burst(x,y,r*1.04,gold,p,angle,8)}
  const shape=e.aura==='frost'?'shard':e.aura==='fire'||e.aura==='poison'?'ember':e.aura==='holy'||e.aura==='shadow'?'mote':'spark';
  if(magical||e.aura)sparks(x,y,r*(major?1.4:1.12),palette[e.aura]||color,p,e.fast?4:major?10:6,seed,shape);
  if(e.aura==='lightning')bolt(x-r*.5,y-r*.7,x+r*.5,y+r*.65,color,f*.8,seed+Math.floor(p*3));
  return true;
 }
 // Floating combat text is independent of short impact animations and survives DOM patches.
 const shortEpic={...{"vip0":["Unaufhaltsame Direktive","Unstoppable Directive","Неумолимая директива"],"vip2":["Mimetische Rekonstruktion","Mimetic Reconstruction","Миметическая реконструкция"],"vip3":["Loyalität ohne Grenzen","Loyalty without limits","Безграничная верность"],"vip4":["Unerschütterlich","Unshakable","Непоколебимость"],"vip5":["Die letzte Rechnung","The Last Debt","Последний долг"],"vip6":["Überlebenswille","Survivor's Will","Воля к выживанию"],"vip7":["Eine letzte Runde","One Last Round","Последний раунд"],"vip8":["Keine Kompromisse","No Compromise","Без компромиссов"],"vip10":["Meister der Gegenwehr","Master of the Counter","Мастер контратаки"],"vip12":["Der formlose Weg","The Formless Way","Путь без формы"],"vip107":["Prüfung der Ehre","Trial of Honor","Испытание чести"],"vip117":["Psionische Resonanz","Psionic Resonance","Псионический резонанс"],"vip118":["Stase · Nicole","Stasis · Nicole","Стазис · Николь"],"vip128":["Unendliche Rekonstruktion","Endless Reconstruction","Бесконечная реконструкция"]},"wickRage":["BABA YAGA","BABA YAGA","БАБА-ЯГА"],"dembeRescue":["LOYALITÄT BIS ZUM ENDE","LOYALTY UNTIL THE END","ВЕРНОСТЬ ДО КОНЦА"],"dembeLast":["LETZTE WACHE","LAST GUARD","ПОСЛЕДНИЙ СТРАЖ"],"redArrival":["LOYALITÄT","LOYALTY","ВЕРНОСТЬ"],"isaacStasis":["STASE","STASIS","СТАЗИС"],"headHunter":["HEADHUNTER","HEADHUNTER","ОХОТНИК"],"epicEcho":["ZEITECHO","TIME ECHO","ЭХО ВРЕМЕНИ"],"epicReactor":["REAKTOR","REACTOR","РЕАКТОР"],"epicFate":["SCHICKSAL","FATE","СУДЬБА"],"epicMirror":["REFLEXION","REFLECT","ОТРАЖЕНИЕ"],"epicPhase":["PHASENSPRUNG","PHASE","ФАЗА"],"epicRewind":["ZEITUMKEHR","REWIND","ОТМОТКА"],"epicSoul":["SEELENPFAND","SOUL DEPOSIT","ЗАЛОГ ДУШИ"],"epicDebt":["ZEITSCHULD","TIME DEBT","ДОЛГ"],"epicEntropy":["ENTROPIE","ENTROPY","ЭНТРОПИЯ"],"epicChain":["KETTENBLITZ","CHAIN BOLT","ЦЕПНАЯ МОЛНИЯ"],"epicFreeze":["EINGEFROREN","FROZEN","ЗАМОРОЖЕН"],"epicStun":["BETÄUBT","STUNNED","ОГЛУШЁН"],"epicSlow":["SLOW","SLOWED","ЗАМЕДЛЕН"],"epicSilence":["VERSIEGELT","SILENCED","ЗАПЕЧАТАН"],"epicCurse":["VERFLUCHT","CURSED","ПРОКЛЯТ"],"epicPrayer":["LICHTSEELE","LIGHT SOUL","СВЕТ ДУШИ"],"epicSanctuary":["ZUFLUCHT","SANCTUARY","УБЕЖИЩЕ"],"epicCleanse":["GEREINIGT","CLEANSED","ОЧИЩЕН"]},labelColors={"epicEcho":"#b6c9ff","epicReactor":"#ff9a57","epicFate":"#dcadff","epicMirror":"#e3f5ff","epicPhase":"#75e8ff","epicRewind":"#ffdb99","epicSoul":"#ef8dc4","epicDebt":"#e6a06a","epicEntropy":"#84efb7","epicChain":"#ffe2a0","epicFreeze":"#a2e9ff","epicStun":"#ffdc75","epicSlow":"#a6bdff","epicSilence":"#d5b7ff","epicCurse":"#d29aff","epicPrayer":"#ffe8a0","epicSanctuary":"#8df2b3","epicCleanse":"#f4f5c8","heal":"#9dffac","leech":"#f995cf","counter":"#ffe0a0","double":"#ffe7a0","flush":"#d6df95","ward":"#d6df95","revive":"#ffe3a0","recoup":"#8edbff","regen":"#a0e888","attack":"#fff1dc"};
 const labelLife=(fast,major)=>fast?(major?1200:900):(major?1800:1400);
 function localText(v){const l=document.documentElement?.lang;return v?.[l==='en'?1:l==='ru'?2:0]||''}
 function addLabel(e,side,key,value,at){
  if(blocked()||!ensure())return;
  const major=key==='revive'||key==='counter'||key==='double'||key==='flush'||key==='epic'||!!e.crit||!!e.finisher;
  const title=key==='attack'?(e.dodge?localText(['AUSGEWICHEN','DODGED','УКЛОНЕНИЕ']):''):key==='epic'?localText(shortEpic[e.element]):key==='proc'||key==='dot'||key==='phase'?localText(({fire:['BRAND','BURN','ГОРЕНИЕ'],poison:['GIFT','POISON','ЯД'],lightning:['BLITZ','LIGHTNING','МОЛНИЯ'],holy:['HEILIG','HOLY','СВЕТ'],frost:['FROST','FROST','МОРОЗ'],shadow:['SCHATTEN','SHADOW','ТЕНЬ'],arcane:['ARKAN','ARCANE','ТАЙНА'],bleed:['BLUTUNG','BLEED','КРОВОТЕЧЕНИЕ'],weaken:['SCHWÄCHUNG','WEAKEN','ОСЛАБЛЕНИЕ'],fury:['KRIT-RAUSCH','CRIT FRENZY','КРИТИЧЕСКИЙ РАЖ'],armor:['RÜSTUNG','ARMOR','БРОНЯ'],rage:['RASEREI','RAGE','ЯРОСТЬ'],wound:['HEILUNGSFLUCH','HEALING CURSE','ПРОКЛЯТИЕ']})[e.element]):key==='heal'?localText(['HEILUNG','HEAL','ЛЕЧЕНИЕ']):cueLabel(key);
  const color=key==='attack'?(e.crit?'#ffca74':e.dodge?'#bceaff':'#fff1dc'):labelColors[key==='epic'?e.element:key]||palette[e.element]||'#e5ccff';
  if(!title&&!value)return;
  // Combine rapid repeated heals/DoT on one side only, without hiding distinct procs.
  const merge=labels.find(l=>l.side===side&&l.key===key&&l.element===e.element&&l.encounter===e.encounter&&Math.abs(l.at-at)<(e.fast?480:320)&&['heal','regen','dot','leech','recoup'].includes(key));
  if(merge){merge.value+=value||0;merge.count++;return}
  const id=++labelSerial;
  labels.push({id,side,key,element:e.element,encounter:e.encounter,at,life:labelLife(e.fast,major),title,color,value:value||0,crit:!!e.crit,major,count:1,seed:random(id*3.7),drift:random(id*7.9)<.5?-1:1});
  const own=labels.filter(l=>l.side===side);if(own.length>18){const drop=own.find(l=>l.key==='attack'&&!l.major)||own.find(l=>!l.major)||own[0];labels.splice(labels.indexOf(drop),1)}
  document.documentElement?.classList?.add?.('kwFloatingCombatText');schedule();
 }
 function cueLabels(e,at){
  const side=e.player?0:1,n=Number(e.value)||0;
  if(['counter','double','flush'].includes(e.kind)){addLabel(e,side,e.kind,0,at);if(n)addLabel(e,1-side,'attack',-Math.abs(n),at+70);return}
  addLabel(e,side,e.kind,e.kind==='dot'?-Math.abs(n):e.kind==='proc'&&e.element==='lightning'?-Math.abs(n):n,at);
 }
 function labelLayout(entries,rs,base,now){
  const placed=[],gap=3;
  for(const side of [0,1]){
   const r=rs[side],lo=side===0?4:base.width/2+2,hi=side===0?base.width/2-2:base.width-4,area=Math.max(12,hi-lo),top=Math.max(3,r.y-9),bottom=Math.min(base.height-3,r.y+r.h+8);
   const candidates=entries.filter(l=>l.side===side&&now>=l.at&&now-l.at<l.life).sort((a,b)=>Number(b.major)-Number(a.major)||b.at-a.at||b.id-a.id);
   // Give each fighter an effect slot and a damage slot before filling remaining capacity.
   const firstEffect=candidates.find(l=>l.key!=='attack'),firstAttack=candidates.find(l=>l.key==='attack');
   const ordered=[...new Set([firstEffect,firstAttack,...candidates].filter(Boolean))];
   const occupied=[];
   for(const l of ordered){
    if(occupied.length>=4)break;
    const p=clamp((now-l.at)/l.life,0,1),value=l.value?(l.value>0?'+':'−')+Math.abs(Math.round(l.value)).toLocaleString()+(l.crit?'!':''):'',text=l.title+(l.title&&value?'  ':'')+value;
    const font=l.key==='attack'?(l.crit?20:16):11, width=Math.min(area,Math.max(20,text.length*font*.64+14)),height=font+8;
    const center=clamp(r.cx+(l.seed-.5)*r.w*.56+l.drift*(p-.4)*r.w*.24,lo+width/2,hi-width/2);
    const desired=clamp(r.cy+(l.seed-.5)*r.h*.75+(l.drift>0?-1:1)*p*r.h*.26,top+height/2,bottom-height/2);
    let pos=null;const count=Math.max(1,Math.floor((bottom-top)/(height+gap)));
    const choices=Array.from({length:count},(_,i)=>top+height/2+i*(height+gap)).sort((a,b)=>Math.abs(a-desired)-Math.abs(b-desired));
    for(const y of choices){const rect={left:center-width/2,right:center+width/2,top:y-height/2,bottom:y+height/2};if(!occupied.some(o=>rect.left<o.right+gap&&rect.right>o.left-gap&&rect.top<o.bottom+gap&&rect.bottom>o.top-gap)){pos={...rect,y};break}}
    if(!pos)continue;occupied.push(pos);placed.push({...pos,id:l.id,x:center,text,font,width,alpha:Math.min(1,p*14,(1-p)*4),color:l.color,side,kind:l.key,crit:l.crit});
   }
  }return placed;
 }
 function paintLabels(rs,base,now){
  labels=labels.filter(l=>now-l.at<l.life);
  for(const l of labelLayout(labels,rs,base,now)){ctx.save();ctx.globalAlpha=l.alpha;if(l.kind!=='attack'){ctx.fillStyle=rgba('#17121d',.84);ctx.beginPath();ctx.roundRect(l.left,l.top,l.right-l.left,l.bottom-l.top,6);ctx.fill();stroke(l.color,1,.66);ctx.stroke()}ctx.font=(l.kind==='attack'?'italic 900 ':'800 ')+l.font+'px system-ui';ctx.textAlign='center';ctx.textBaseline='middle';ctx.lineWidth=l.kind==='attack'?3.5:2;ctx.strokeStyle='#151119';ctx.fillStyle=l.color;ctx.strokeText(l.text,l.x,l.y,l.width-4);ctx.fillText(l.text,l.x,l.y,l.width-4);ctx.restore()}
 }
 function cueLabel(kind){const l=document.documentElement.lang;const labels={counter:['KONTER','COUNTER','КОНТРАТАКА'],leech:['LEBENSRAUB','LIFE LEECH','ВАМПИРИЗМ'],double:['DOPPELSCHLAG','DOUBLE STRIKE','ДВОЙНОЙ УДАР'],flush:['DREIFACHSPÜLUNG','TRIPLE FLUSH','ТРОЙНОЙ СМЫВ'],ward:['DICHTUNG','SEAL','ПРОКЛАДКА'],revive:['GERETTET!','SAVED!','СПАСЁН!'],recoup:['RÜCKGEWINNUNG','RECOVERY','ВОЗМЕЩЕНИЕ'],regen:['REGENERATION','REGENERATION','РЕГЕНЕРАЦИЯ']};return labels[kind]?.[l==='en'?1:l==='ru'?2:0]||''}
 function spiral(x,y,r,color,alpha,p,arms=2){
  ctx.save();ctx.translate(x,y);ctx.scale(1,.54);for(let a=0;a<arms;a++){stroke(color,2.1,alpha);ctx.beginPath();for(let i=0;i<=44;i++){const t=i/44,k=r*(.16+.84*t),q=t*Math.PI*2.1+p*Math.PI*3+a*Math.PI*2/arms;const sx=Math.cos(q)*k,sy=Math.sin(q)*k;i?ctx.lineTo(sx,sy):ctx.moveTo(sx,sy)}ctx.stroke()}ctx.restore();
 }
 function bubbles(r,size,p,color,seed){for(let i=0;i<8;i++){const t=clamp(p*1.3-i*.045,0,1),x=r.cx+Math.sin(i*2.4+t*2)*size*.85,y=r.cy+size*.9-t*size*2.3;const q=(2+random(seed+i)*3)*(1-t*.6),alpha=Math.sin(Math.PI*t)*.85;ring(x,y,q,color,1.1,alpha);glow(x-q*.3,y-q*.3,q*.6,'#fff4d2',alpha*.5)}}
 function paintCue(e,rs,now){
  const p=(now-e.at)/e.impact;if(p<0)return true;if(p>=1)return false;
  const r=rs[e.player?0:1],other=rs[e.player?1:0],size=Math.min(r.w,r.h)*.41,f=1-p,dir=e.player?1:-1,seed=e.at*.015;
  const gold='#ffe0a0',moss='#a9b859',cream='#eee0b3';
  if(e.kind==='epic'){
   const type=e.element,colors={wickRage:'#ff5144',redArrival:'#ffe19c',isaacStasis:'#50ddff',epicEcho:'#a2baff',epicReactor:'#ff903b',epicFate:'#d2a1ff',epicMirror:'#e3f5ff',epicPhase:'#75e8ff',epicRewind:'#ffd889',epicSoul:'#ef73c4',epicDebt:'#e6a06a',epicEntropy:'#84efb7',epicChain:'#ffe2a0',epicFreeze:'#a2e9ff',epicStun:'#ffdc75',epicSlow:'#8eb4ff',epicSilence:'#c4a0eb',epicCurse:'#b958e8',epicPrayer:'#ffe8a0',epicSanctuary:'#8df2b3',epicCleanse:'#f4f5c8'},c=colors[type]||gold;
   const x=r.cx,y=r.cy,alpha=Math.min(1,p*9)*f;
   if(/^vip\d+$/.test(type)){const color=({vip4:'#f1d28e',vip0:'#ff7a56',vip8:'#e4a67b',vip10:'#fff0ba',vip2:'#b7e6ff',vip6:'#a1bc87',vip7:'#ffd16a',vip12:'#a4e5ff',vip107:'#88e7ad',vip117:'#c08dff',vip118:'#50ddff',vip128:'#f09da2'})[type]||gold;glow(x,y,size*1.45,color,alpha*.55);
    if(type==='vip0'){for(let i=0;i<3;i++){const yy=y-size*.7+size*.7*i;line(x-size*.85,yy,x+size*.85,yy,color,2,alpha)}burst(x,y,size,color,p,seed,10)}
    else if(type==='vip2'){for(let i=0;i<8;i++){const t=i*Math.PI/4+p*2;diamond(x+Math.cos(t)*size*(1-p*.65),y+Math.sin(t)*size*(1-p*.65),size*.14,color,alpha,t)}ring(x,y,size*(1-p*.5),color,2,alpha)}
    else if(type==='vip4'){for(let i=0;i<3;i++)ring(x,y,size*(.5+i*.2+ease(p)*.2),color,2.1,alpha);if(e.value<0)slash(x,y,size,1,color,alpha,p)}
    else if(type==='vip6'){for(let i=0;i<3;i++)ring(x,y,size*(.35+i*.28+ease(p)*.4),color,2,alpha*(1-i*.18));if(e.value<0)burst(x,y,size,color,p,seed,6)}
    else if(type==='vip7'){for(let i=0;i<5;i++)line(x+(i-2)*size*.25,y+size*.7,x+(i-2)*size*.25,y-size*p,color,2,alpha);glow(x,y,size*1.3,color,alpha*.8)}
    else if(type==='vip8'){for(let i=0;i<2;i++)slash(x,y,size*(.85+i*.25),-.6+i*1.2,color,alpha,p);sparks(x,y,size,color,p,12,seed)}
    else if(type==='vip10'){physicalImpact(x,y,size,p,1,seed,true,e.fast,true);burst(x,y,size*1.2,color,p,seed,9)}
    else if(type==='vip12'){spiral(x,y,size*1.2,color,alpha,p,2);for(let i=0;i<3;i++)ring(x,y,size*(.45+i*.25+p*.2),color,1.4,alpha)}
    else if(type==='vip107'){glyph(x,y,size*1.1,color,alpha,p*2);for(let i=0;i<3;i++)slash(x,y,size*(.7+i*.15),i*1.3,color,alpha,p)}
    else if(type==='vip117'){spiral(x,y,size*1.5,color,alpha,-p,3);bolt(other.cx,other.cy,x,y,color,alpha,seed,2.5)}
    else if(type==='vip118'){for(let i=0;i<4;i++)ring(x,y,size*(.4+i*.2+ease(p)*.2),color,1.6,alpha);burst(x,y,size,color,p,seed,8)}
    else if(type==='vip128'){for(let i=0;i<6;i++){const t=i*Math.PI/3;line(x+Math.cos(t)*size,y+Math.sin(t)*size,x+Math.cos(t+.5)*size*(1-p),y+Math.sin(t+.5)*size*(1-p),color,2.4,alpha)}spiral(x,y,size,color,alpha,p,2)}
    else glyph(x,y,size*.8,color,alpha,p)
   }else if(type==='wickRage'){glow(x,y,size*1.65,c,alpha*.65);for(let i=0;i<3;i++)slash(x,y,size*(.75+i*.16),-1+i*.8,c,alpha,p);sparks(x,y,size*1.4,c,p,15,seed,'ember')}else if(type==='dembeRescue'||type==='dembeLast'){const d=r.companion;glow(x,y,size*1.6,'#fff0b8',alpha*.8);for(let i=0;i<3;i++)ring(x,y,size*(.5+i*.25+ease(p)*.6),'#fff0b8',2.1,alpha);if(d)glow(d.cx,d.cy,Math.max(d.w,d.h)*.8,'#fff0b8',alpha*.7);glyph(x,y,size,'#f8d78a',alpha,p)}else if(type==='redArrival'){if(r.companion){const d=r.companion;glow(d.cx,d.cy,Math.max(d.w,d.h)*.85,c,alpha*.9);bolt(x,y,d.cx,d.cy,c,alpha*.85,seed,1.6);ring(d.cx,d.cy,d.w*(.3+ease(p)*.5),c,2,alpha);sparks(d.cx,d.cy,d.w*.66,c,p,7,seed)}glow(x,y,size*1.7,c,alpha*.7);for(let i=0;i<3;i++)ring(x,y,size*(.55+i*.3+ease(p)*.45),c,2,alpha);glyph(x,y,size,c,alpha,p)}else if(type==='isaacStasis'){for(let i=0;i<4;i++)ring(x,y,size*(.45+i*.23+ease(p)*.3),c,1.6,alpha);glow(x,y,size*1.25,c,alpha*.5)}else if(type==='epicEcho'||type==='epicRewind'){glyph(x,y,size*(.85+p*.45),c,alpha,p*(type==='epicRewind'?-5:5));for(let i=0;i<3;i++)slash(x,y,size*(.65+i*.25),p*2+i*.7,c,alpha*(1-i*.22),p)}
   else if(type==='epicReactor'){glow(x,y,size*1.7,c,alpha*.75);burst(x,y,size*1.5,c,p,seed,12);sparks(x,y,size*1.5,c,p,16,seed,'ember')}
   else if(type==='epicFate'){glyph(x,y,size*1.1,c,alpha,p*3);diamond(x,y,size*.35,c,alpha,Math.PI/2)}
   else if(type==='epicMirror'){for(let i=0;i<5;i++)diamond(x+(i-2)*size*.34,y+Math.sin(i*2)*size*.3,size*.37,c,alpha,i*.25);if(e.value<0)bolt(other.cx,other.cy,x,y,c,alpha,seed)}
   else if(type==='epicPhase'){for(let i=0;i<3;i++)ring(x,y,size*(.5+i*.25+ease(p)*.4),c,1.4,alpha);for(let i=0;i<6;i++)line(x-size,y+i*size*.28-size*.8,x+size,y+i*size*.28-size*.8,c,1,alpha*.7)}
   else if(type==='epicSoul'){spiral(x,y,size*1.2,c,alpha,p,3);glow(x,y,size,c,alpha*.6);for(let i=0;i<5;i++)diamond(x+Math.cos(i*1.26+p*4)*size*.8,y+Math.sin(i*1.26+p*4)*size*.8,4,c,alpha)}
   else if(type==='epicDebt'){glyph(x,y,size,c,alpha,-p*4);for(let i=0;i<3;i++)diamond(x+(i-1)*size*.4,y-size*.8,5,c,alpha,i*.2)}
   else if(type==='epicEntropy'){spiral(x,y,size*1.2,c,alpha,-p,3);bubbles(r,size,p,c,seed);glow(x,y,size,c,alpha*.5)}
   else if(type==='epicChain'){bolt(other.cx,other.cy,x,y,c,alpha,seed);burst(x,y,size,c,p,seed,8);sparks(x,y,size,c,p,9,seed)}
   else if(type==='epicFreeze'){glow(x,y,size*1.4,c,alpha*.5);for(let i=0;i<9;i++){const a=i*Math.PI*2/9;diamond(x+Math.cos(a)*size*.8,y+Math.sin(a)*size*.8,size*.36,c,alpha,a+Math.PI/2)}sparks(x,y,size*1.45,c,p,12,seed,'shard')}
   else if(type==='epicStun'){for(let i=0;i<5;i++){const a=i*Math.PI*2/5+p*4;diamond(x+Math.cos(a)*size*.8,y-size*.75+Math.sin(a)*size*.25,5,c,alpha,a)}ring(x,y-size*.65,size*.8,c,2,alpha)}
   else if(type==='epicSlow'){glyph(x,y,size*(1+p*.2),c,alpha,-p*2);line(x,y,x+Math.cos(p*2)*size*.7,y+Math.sin(p*2)*size*.7,c,2.5,alpha);line(x,y,x,y-size*.5,c,2,alpha)}
   else if(type==='epicSilence'){ring(x,y,size,c,3,alpha);line(x-size*.7,y-size*.7,x+size*.7,y+size*.7,c,3,alpha);glyph(x,y,size*.8,c,alpha,p)}
   else if(type==='epicCurse'){spiral(x,y,size*1.3,c,alpha,-p,3);for(let i=0;i<5;i++)glow(x+Math.sin(i*2.4+p)*size,y+size*.7-p*size*1.4,5,c,alpha*.7)}
   else if(type==='epicPrayer'||type==='epicSanctuary'||type==='epicCleanse'){glow(x,y,size*1.6,c,alpha*.6);glyph(x,y,size*(.65+p*.65),c,alpha,p*2);for(let i=0;i<8;i++){const a=i*2.4;diamond(x+Math.sin(a+p)*size*.8,y+size*.75-p*size*1.6,3,c,alpha,a)}if(type==='epicCleanse')burst(x,y,size,c,p,seed,10)}
   if(e.value)return true;
  }
  if(e.kind==='counter'){
   if(e.element==='dembeCounter'&&r.companion){const d=r.companion,q=clamp((p-.15)/.85,0,1);glow(d.cx,d.cy,size*.55,gold,f*.8);if(p>.15){physicalImpact(other.cx,other.cy,size,q,dir,seed,true,e.fast,true);sparks(other.cx,other.cy,size,gold,q,8,seed)}return true}
   const q=clamp((p-.55)/.45,0,1);ring(r.cx,r.cy,size*(.65+ease(p)*.65),gold,2.4,f*.94);burst(r.cx,r.cy,size*.76,gold,p,seed,6);
   if(p<.55){const k=ease(p/.55),x=lerp(r.cx,other.cx,k),y=lerp(r.cy,other.cy,k)-Math.sin(k*Math.PI)*size*.22,c=palette[e.aura]||gold;if(e.ranged||e.element==='reflection'){line(x-dir*size*.65,y,x,y,c,3,.9);glow(x,y,size*.22,c,.85);diamond(x,y,size*.12,'#fff4dc',.9,Math.PI/2)}else{slash(x,y,size*.9,-dir*.65,c,.95,k);glow(x,y,size*.34,gold,.38)}}
    if(p>.55){physicalImpact(other.cx-dir*size*.23,other.cy,size,q,dir,seed,true,e.fast,false);slash(other.cx,other.cy,size*1.05,-dir*.8,gold,1-q,q);slash(other.cx,other.cy,size*.8,dir*.8,'#fff4dc',(1-q)*.78,q);sparks(other.cx,other.cy,size*1.3,gold,q,9,seed);void 0}

  }else if(e.kind==='leech'){
   const color='#f06fbb';stroke(color,2.6,f*.65);ctx.beginPath();ctx.moveTo(other.cx,other.cy);ctx.quadraticCurveTo((r.cx+other.cx)/2,r.cy-size*.8,r.cx,r.cy);ctx.stroke();
   for(let i=0;i<10;i++){const t=clamp(p*1.4-i*.045,0,1),x=lerp(other.cx,r.cx,t),y=lerp(other.cy,r.cy,t)-Math.sin(Math.PI*t)*size*.65;glow(x,y,3.5,color,Math.sin(Math.PI*t)*.9*f)}
   ring(r.cx,r.cy,size*(.4+ease(p)*.7),color,2,f*.7);
  }else if(e.kind==='double'||e.kind==='flush'){
   const color=e.element==='toilet'?moss:gold;ring(r.cx,r.cy,size*(.72+ease(p)*.5),color,2.5,f*.8);spiral(r.cx,r.cy+size*.65,size,color,f,p);
   const q=clamp((p-.15)/.85,0,1);if(p>.15){physicalImpact(other.cx-dir*size*.23,other.cy,size,q,dir,seed,true,e.fast,true);slash(other.cx,other.cy,size*1.25,-dir*.8,color,1-q,q);slash(other.cx,other.cy,size*.86,dir*.65,cream,(1-q)*.88,q);sparks(other.cx,other.cy,size*1.35,color,q,12,seed);void 0}
   if(e.kind==='flush')bubbles(other,size,p,cream,seed);
  }else if(e.kind==='revive'){
   const alpha=Math.min(1,p*8)*f;glow(r.cx,r.cy,size*1.7,moss,alpha*.58);spiral(r.cx,r.cy+size*.66,size*(.7+ease(p)*.85),moss,alpha,p,3);
   glyph(r.cx,r.cy,size*(.7+ease(p)*.55),cream,alpha*.88,p*3);bubbles(r,size,p,cream,seed);
   for(let i=0;i<5;i++){const x=r.cx+(i-2)*size*.34;line(x,r.cy+size*.7,x,r.cy-size*p,moss,1.8,alpha*.65)}
   if(e.element==='cross'){
    const y=r.cy-size*.08,scale=size*(.65+ease(p)*.4);
    glow(r.cx,y,scale*1.1,'#ffdb76',alpha*.65);
    ctx.save();ctx.translate(r.cx,y);ctx.fillStyle=rgba('#fff1ba',alpha*.94);ctx.fillRect(-scale*.12,-scale*.62,scale*.24,scale*1.24);ctx.fillRect(-scale*.43,-scale*.26,scale*.86,scale*.24);ctx.restore();
    glyph(r.cx,y,scale*1.18,'#ffc76a',alpha*.9,p*2);burst(r.cx,y,scale,'#ffe4a5',p,seed,8);
   }

  }else if(e.kind==='ward'){
   glyph(r.cx,r.cy,size*1.05,moss,f*.95,p);ring(r.cx,r.cy,size*(1+ease(p)*.35),cream,2.4,f*.9);bubbles(r,size*.7,p,cream,seed);
  }else if(e.kind==='recoup'||e.kind==='regen'){
   const color=e.kind==='recoup'?'#75cfff':'#99ed7b';ring(r.cx,r.cy,size*(.55+p*.5),color,1.8,f*.8);
   for(let i=0;i<5;i++){const x=r.cx+Math.sin(i*2.4+p)*size*.8,y=r.cy+size*.7-p*size*1.5;diamond(x,y,3,color,f)}

  }else if(e.kind==='phase'){const color=palette[e.element]||'#ff6544';glyph(r.cx,r.cy,size*(.65+ease(p)*.9),color,f*.9,p*2);burst(r.cx,r.cy,size*1.4,color,p,1,10)}
  else if(e.kind==='proc'||e.kind==='dot'){const color=palette[e.element]||'#d6a8ff';glow(r.cx,r.cy,size*(.9+p*.5),color,f*.5);if(e.element==='lightning')bolt(r.cx-size*.5,r.cy-size,r.cx+size*.3,r.cy+size*.6,color,f,Math.floor(e.at));else if(e.element==='arcane'||e.element==='shadow')glyph(r.cx,r.cy,size*(.65+p*.5),color,f,p*2);else sparks(r.cx,r.cy,size*1.35,color,p,7,e.at,e.element==='frost'?'shard':'ember')}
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
  const id=a.dataset.kwFxEncounter;if(id!==encounter){queue=queue.filter(e=>String(e.encounter)===id);bars=[];labels=labels.filter(e=>String(e.encounter)===id);last=null;encounter=id}
  const fighters=[...a.querySelectorAll('.fighter')],portraits=fighters.map(f=>f.querySelector('.fightart'));
  if(portraits.length!==2||portraits.some(x=>!x)){clear();return}
  const base=a.getBoundingClientRect();if(base.width<1||base.height<1){clear();return}
  const dpr=Math.min(window.devicePixelRatio||1,1.5),w=Math.ceil(base.width*dpr),h=Math.ceil(base.height*dpr);
  if(canvas.width!==w||canvas.height!==h){canvas.width=w;canvas.height=h}
  const pos={left:base.left+'px',top:base.top+'px',width:base.width+'px',height:base.height+'px'};for(const [k,v] of Object.entries(pos))if(canvas.style[k]!==v)canvas.style[k]=v;canvas.hidden=false;
  ctx.setTransform(dpr,0,0,dpr,0,0);ctx.clearRect(0,0,base.width,base.height);
  const rs=portraits.map(el=>{
   if(!portraitRadii.has(el))portraitRadii.set(el,parseFloat(window.getComputedStyle?.(el).borderTopLeftRadius)||0);
   return {...rect(el,base),radius:portraitRadii.get(el)};
  });
  ctx.save();
  const screen=a.closest?.('#screen')?.getBoundingClientRect();
  if(screen){ctx.beginPath();ctx.rect(screen.left-base.left,screen.top-base.top,screen.width,screen.height);ctx.clip()}
  ctx.beginPath();
  ctx.roundRect(0,0,base.width,base.height,14);
  ctx.clip();
  const dembe=fighters[1].querySelector('.kwRedCompanion img');
  if(dembe&&dembe.getBoundingClientRect().width>0)rs[1].companion=rect(dembe,base);
  let active=false;
  if(a.classList.contains('battleActive'))fighters.forEach((f,i)=>{
   const ids=styles(f),status=[...new Set(Array.from(f.classList).filter(x=>x.startsWith('kwStatus-')).map(x=>x.slice(9)).filter(x=>statusColors[x]))];
   if(ids.length||status.length){active=true;status.forEach((key,j)=>portraitStatus(rs[i],key,now,i+j*13));ids.forEach((key,j)=>aura(rs[i],key,now,i+j*.7,j>0));}
  });
  queue=queue.filter(e=>String(e.encounter)===id&&now-e.at<maxAge&&(e.kind==='attack'?paintAttack(e,rs,now):paintCue(e,rs,now)));
  health(a,base,now);
  paintLabels(rs,base,now);ctx.restore();if(active||queue.length||bars.length||labels.length)schedule();else canvas.hidden=true;
 }
 document.addEventListener('visibilitychange',()=>{if(document.hidden)clear();else sync()});
 reduced?.addEventListener?.('change',()=>{clear();if(!reduced.matches)sync()});
 window.kwCombatFX={attack,cue,sync,clear,timing,profile,flameAnchor,labelLayout,labelLife};
})();
