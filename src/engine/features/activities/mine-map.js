/* Continuous view camera. Drag/wheel/keyboard never move the character or save
 * game state. Overscan keeps the DOM bounded and refills while the map moves. */
let kwMineCamera={depth:0,lane:0},kwMineCameraAnchor=null,kwMineMapFrame=null,kwMineDrag=null,kwMineSuppressClickUntil=0,kwMineZoom=1,kwMinePinch=null,kwMineResizeObserver=null,kwMinePaintRequest=0;
const kwMinePointers=new Map();
function kwMineMapMetrics(){
 const board=$('kwMineBoard'),screen=$('screen'),width=board?.clientWidth||Math.max(220,screen.clientWidth-16),height=board?.clientHeight||Math.max(220,screen.clientHeight-16);
 return {width,height,step:Math.max(Math.max(72,Math.min(115,width/4))*kwMineZoom,width/24,height/24)};
}
function kwMineWorldPoint(x,y){const board=$('kwMineBoard'),r=board.getBoundingClientRect(),v=kwMineMapMetrics();return {lane:kwMineCamera.lane+(x-r.left-v.width/2)/v.step,depth:kwMineCamera.depth+(y-r.top-v.height/2)/v.step}}
function kwMineCameraSync(m){
 if(kwMineViewportState!==m){kwMineViewportState=m;kwMineViewport=m.position;kwMineCameraAnchor=null}
 if(kwMineCameraAnchor!==kwMineViewport){const p=kwMineCoords(kwMineViewport)||kwMineCoords(m.position);kwMineCamera={...p};kwMineCameraAnchor=kwMineViewport}
}
function kwMineMapContent(m){
 const L=hubLabel,size=kwMineMapMetrics(),columns=Math.min(29,Math.ceil(size.width/size.step)+4)|1,rows=Math.min(29,Math.ceil(size.height/size.step)+4)|1,v=kwMineMapSlice(m,kwMineCamera,columns,rows),coords=p=>({x:50+(p.lane-kwMineCamera.lane)*size.step/size.width*100,y:50+(p.depth-kwMineCamera.depth)*size.step/size.height*100}),shown=new Map(v.nodes.map(n=>[n.id,coords(n)]));
 kwMineMapFrame={...kwMineCamera,step:size.step};
 const planned=kwMineRoute(m,m.selected),routeEdges=new Set([m.position,...planned].slice(0,-1).map((id,i)=>id+'>'+planned[i]));
 const routes=v.links.map(edge=>{const a=shown.get(edge.from),b=shown.get(edge.to);return `<path class="kwMineTunnel ${routeEdges.has(edge.from+'>'+edge.to)||routeEdges.has(edge.to+'>'+edge.from)?'isPlanned':edge.from===m.position?'isNext':''}" d="M${a.x} ${a.y} L${b.x} ${b.y}"/>`}).join('');
 const nodes=v.nodes.map(n=>{
  const c=m.camps[n.id],record=m.nodes[n.id],p=shown.get(n.id),here=n.id===m.position,wall=n.wall&&!record.opened,name=kwMineNodeName(m,n.id);
  const products=c?Object.keys(kwMineProductionRates(m,n.id)):[];
  const picture=n.kind==='gem'&&!c&&!wall?'<span class="kwMineRareGems">'+GEM_FAMILIES.slice(0,3).map(f=>'<img src="'+gemArt(f)+'" alt="" draggable="false">').join('')+'</span>':'<img src="'+kwMineNodeArt(m,n.id)+'" alt="" draggable="false">';
  return `<button type="button" class="kwMineNode ${here?'isHere':''} ${m.selected===n.id?'isSelected':''} ${record.cleared?'isCleared':''} ${c?'isCamp':''} ${n.kind==='empty'&&!c?'isEmpty':''} ${n.kind==='outpost'&&!record.cleared&&!c?'isHostile':''} ${planned.includes(n.id)?'isRoute':''} ${c&&c.status!=='safe'?'isThreatened':''} ${wall?'isWall':''}" style="left:${p.x}%;top:${p.y}%" onclick="kwMineSelect('${n.id}')" data-mine-node="${n.id}" aria-pressed="${m.selected===n.id}" aria-label="${logEscape(name+' · '+L('Tiefe','Depth','Глубина')+' '+n.depth)}">${picture}${n.kind==='outpost'&&!record.cleared&&!c?'<img class="kwMineGarrison" src="'+enemyArt(KW_ACTIVITY_FOES.Kristallmine[kwMineHash(m.seed,n.depth,n.lane,262)%KW_ACTIVITY_FOES.Kristallmine.length])+'" alt="" draggable="false">':''}${here?`<img class="kwMinePlayer" src="${profileArt()}" alt="${L('Dein Standort','Your position','Твоё положение')}" draggable="false">`:''}${c&&c.status!=='safe'?'<span class="kwMineNodeFlag">'+L('Angriff','Attack','Атака')+'</span>':''}${products.length?'<span class="kwMineCampProducts" aria-label="'+logEscape(products.map(materialName).join(', '))+'">'+products.map(k=>'<img src="'+materialArt(k)+'" alt="'+logEscape(materialName(k))+'">').join('')+'</span>':''}</button>`;
 }).join('');
 const bubbles=v.nodes.filter(n=>m.camps[n.id]).map(n=>{const p=shown.get(n.id);return kwMineBubbleMarkup(m,n.id,p.x,p.y)}).join('');
 return `${kwMineInfluenceMarkup(m,v.nodes,coords)}<svg class="kwMineRoutes" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">${routes.replaceAll('class="kwMineTunnel','class="kwMineTunnelBase')}${routes}</svg>${nodes}${bubbles}`;
}
function kwMineBoardMarkup(m){
 kwMineCameraSync(m);const L=hubLabel;
 requestAnimationFrame(kwMineObserveBoard);
 return `<div class="kwMineMapStage"><div class="kwMineBoard" id="kwMineBoard" role="group" tabindex="0" aria-label="${L('Minenkarte: ziehen zum Verschieben, Mausrad oder zwei Finger zum Zoomen.','Mine map: drag to pan, mouse wheel or two fingers to zoom.','Карта шахты: перетаскивай для перемещения, колесо или два пальца для масштаба.')}"><img class="kwMineRock" src="${kwActivityArt('mine')}" alt="" draggable="false"><div class="kwMineMist"></div><div class="kwMineMapLayer" id="kwMineMapLayer">${kwMineMapContent(m)}</div></div>${kwMineHudMarkup(m)}${kwMineNodeOverlayMarkup(m)}</div>`;
}
function kwMineObserveBoard(){
 kwMineResizeObserver?.disconnect();const board=$('kwMineBoard');if(!board)return;
 if(typeof ResizeObserver==='function'){kwMineResizeObserver=new ResizeObserver(()=>{if(!kwMineIsPanning())kwMineSchedulePaint()});kwMineResizeObserver.observe(board)}
 kwMinePaintMap();
}
function kwMineUpdateMapHud(){
 const label=$('kwMineMapDepth'),v=kwMineMapMetrics(),half=v.height/v.step/2;
 if(label)label.textContent=hubLabel('Tiefe','Depth','Глубина')+' '+Math.max(0,Math.floor(kwMineCamera.depth-half))+'–'+Math.ceil(kwMineCamera.depth+half);
 const zoom=$('kwMineZoomLabel');if(zoom)zoom.textContent=Math.round(kwMineZoom*100)+' %';
}
function kwMineRefreshSelection(){
 const stage=document.querySelector('.kwMineMapStage');if(!stage)return;const m=kwMineState();kwMineCameraSync(m);
 stage.querySelector('.kwMineNodeOverlay')?.remove();stage.insertAdjacentHTML('beforeend',kwMineNodeOverlayMarkup(m));kwMinePaintMap();
}
function kwMineSchedulePaint(){if(kwMinePaintRequest)return;kwMinePaintRequest=requestAnimationFrame(()=>{kwMinePaintRequest=0;kwMinePaintMap()})}
function kwMinePaintMap(){
 const layer=$('kwMineMapLayer');if(!layer||page!=='Kristallmine')return;
 layer.innerHTML=kwMineMapContent(kwMineState());layer.style.transform='';
 const board=$('kwMineBoard');board.style.setProperty('--mine-node-size',Math.max(24,Math.round(46*kwMineZoom))+'px');board.style.setProperty('--mine-camp-size',Math.max(24,Math.round(52*kwMineZoom))+'px');board.style.setProperty('--mine-node-radius',Math.max(18,26*kwMineZoom+8)+'px');board.classList.toggle('isZoomedOut',kwMineZoom<.85);board.classList.toggle('isFarZoom',kwMineZoom<.6);kwMineUpdateMapHud();
}
function kwMineShiftCamera(depth,lane){
 if(!kwActivityAccess('Kristallmine'))return;
 const m=kwMineState(),board=$('kwMineBoard'),layer=$('kwMineMapLayer');if(!board||!layer)return;
 kwMineCamera.depth=clamp(depth,0,m.deepest+2);kwMineCamera.lane=clamp(lane,-m.deepest-2,m.deepest+2);
 const size=kwMineMapMetrics();if(!kwMineMapFrame||kwMineMapFrame.step!==size.step||Math.abs(kwMineCamera.depth-kwMineMapFrame.depth)>=1.5||Math.abs(kwMineCamera.lane-kwMineMapFrame.lane)>=1.5)kwMineSchedulePaint();
 layer.style.transform=`translate(${(kwMineMapFrame.lane-kwMineCamera.lane)*size.step}px,${(kwMineMapFrame.depth-kwMineCamera.depth)*size.step}px)`;
 kwMineUpdateMapHud();
}
function kwMineRevealSelection(id){const p=kwMineCoords(id);if(!p)return;kwMineCameraSync(kwMineState());const size=kwMineMapMetrics();kwMineCamera={lane:p.lane,depth:Math.min(kwMineState().deepest+2,p.depth+size.height*.16/size.step)}}
function kwMineIsPanning(){return !!kwMineDrag?.moved||!!kwMinePinch}
function kwMineApplyZoom(value,x,y,anchor=kwMineWorldPoint(x,y)){
 if(!kwActivityAccess('Kristallmine'))return;const board=$('kwMineBoard');if(!board)return;
 kwMineZoom=clamp(value,.35,1.8);const r=board.getBoundingClientRect(),size=kwMineMapMetrics(),m=kwMineState();
 kwMineCamera.lane=clamp(anchor.lane-(x-r.left-size.width/2)/size.step,-m.deepest-2,m.deepest+2);kwMineCamera.depth=clamp(anchor.depth-(y-r.top-size.height/2)/size.step,0,m.deepest+2);kwMineSchedulePaint();
}
document.addEventListener('pointerdown',event=>{
 const board=event.target.closest('#kwMineBoard');if(!board||event.button!==0)return;
 if(kwMineDrag&&!kwMineDrag.board.isConnected){kwMinePointers.clear();kwMineDrag=null;kwMinePinch=null}
 kwMinePointers.set(event.pointerId,{x:event.clientX,y:event.clientY});
 if(kwMinePointers.size===1)kwMineDrag={id:event.pointerId,x:event.clientX,y:event.clientY,camera:{...kwMineCamera},board,moved:false};
 if(kwMinePointers.size===2){const [a,b]=[...kwMinePointers.values()],x=(a.x+b.x)/2,y=(a.y+b.y)/2;kwMinePinch={distance:Math.max(1,Math.hypot(a.x-b.x,a.y-b.y)),zoom:kwMineZoom,anchor:kwMineWorldPoint(x,y)};kwMineDrag.moved=true;for(const id of kwMinePointers.keys())board.setPointerCapture?.(id)}
});
document.addEventListener('pointermove',event=>{
 const d=kwMineDrag;if(!d||!kwMinePointers.has(event.pointerId)||!d.board.isConnected)return;
 kwMinePointers.set(event.pointerId,{x:event.clientX,y:event.clientY});
 if(kwMinePinch&&kwMinePointers.size>=2){const [a,b]=[...kwMinePointers.values()];if(event.cancelable)event.preventDefault();kwMineApplyZoom(kwMinePinch.zoom*Math.hypot(a.x-b.x,a.y-b.y)/kwMinePinch.distance,(a.x+b.x)/2,(a.y+b.y)/2,kwMinePinch.anchor);return}
 const dx=event.clientX-d.x,dy=event.clientY-d.y;if(!d.moved&&Math.hypot(dx,dy)<6)return;
 if(!d.moved){d.moved=true;d.board.setPointerCapture?.(event.pointerId);d.board.classList.add('isPanning')}
 if(event.cancelable)event.preventDefault();const step=kwMineMapMetrics().step;kwMineShiftCamera(d.camera.depth-dy/step,d.camera.lane-dx/step);
},{passive:false});
function kwMineEndPan(event){
 const d=kwMineDrag;if(!d||!kwMinePointers.has(event.pointerId))return;kwMinePointers.delete(event.pointerId);
 if(d.board.hasPointerCapture?.(event.pointerId))d.board.releasePointerCapture(event.pointerId);
 if(kwMinePointers.size){const [id,p]=[...kwMinePointers][0];kwMinePinch=null;kwMineDrag={id,x:p.x,y:p.y,camera:{...kwMineCamera},board:d.board,moved:true};return}
 kwMineDrag=null;kwMinePinch=null;d.board.classList.remove('isPanning');if(d.moved){kwMineSuppressClickUntil=Date.now()+80;kwMinePaintMap()}
}
document.addEventListener('pointerup',kwMineEndPan);document.addEventListener('pointercancel',kwMineEndPan);
document.addEventListener('click',event=>{
 if(!event.target.closest('#kwMineBoard'))return;
 if(Date.now()<kwMineSuppressClickUntil){event.preventDefault();event.stopPropagation();return}
 if(!event.target.closest('button'))kwMineClosePanel();
},true);
document.addEventListener('wheel',event=>{
 if(!event.target.closest('#kwMineBoard'))return;event.preventDefault();const scale=event.deltaMode===1?16:event.deltaMode===2?$('kwMineBoard').clientHeight:1;
 if(event.shiftKey){const step=kwMineMapMetrics().step;kwMineShiftCamera(kwMineCamera.depth+event.deltaX*scale/step,kwMineCamera.lane+event.deltaY*scale/step)}
 else kwMineApplyZoom(kwMineZoom*Math.exp(-event.deltaY*scale*.0015),event.clientX,event.clientY);
},{passive:false});
document.addEventListener('keydown',event=>{
 if(event.key==='Escape'&&page==='Kristallmine'&&(kwMinePanelOpen||kwMineReportsOpen)){kwMineClosePanel();return}
 if(event.target.id!=='kwMineBoard')return;const offset={ArrowUp:[-.5,0],ArrowDown:[.5,0],ArrowLeft:[0,-.5],ArrowRight:[0,.5]}[event.key];
 if(offset){event.preventDefault();kwMineShiftCamera(kwMineCamera.depth+offset[0],kwMineCamera.lane+offset[1])}
});
