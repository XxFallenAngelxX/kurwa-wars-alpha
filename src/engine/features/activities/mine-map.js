/* Continuous view camera. Drag/wheel/keyboard never move the character or save
 * game state. Overscan keeps the DOM bounded and refills while the map moves. */
let kwMineCamera={depth:0,lane:0},kwMineCameraAnchor=null,kwMineMapFrame=null,kwMineDrag=null,kwMineSuppressClickUntil=0;
function kwMineCameraSync(m){
 if(kwMineViewportState!==m){kwMineViewportState=m;kwMineViewport=m.position;kwMineCameraAnchor=null}
 if(kwMineCameraAnchor!==kwMineViewport){const p=kwMineCoords(kwMineViewport)||kwMineCoords(m.position);kwMineCamera={...p};kwMineCameraAnchor=kwMineViewport}
}
function kwMineMapContent(m){
 const L=hubLabel,v=kwMineMapSlice(m,kwMineCamera,9,9),coords=p=>({x:50+(p.lane-kwMineCamera.lane)*20,y:42+(p.depth-kwMineCamera.depth)*20}),shown=new Map(v.nodes.map(n=>[n.id,coords(n)]));
 kwMineMapFrame={...kwMineCamera};
 const routes=v.links.map(edge=>{const a=shown.get(edge.from),b=shown.get(edge.to);return `<path class="kwMineTunnel ${edge.from===m.position?'isNext':''}" d="M${a.x} ${a.y} L${b.x} ${b.y}"/>`}).join('');
 const nodes=v.nodes.map(n=>{
  const c=m.camps[n.id],record=m.nodes[n.id],p=shown.get(n.id),here=n.id===m.position,wall=n.wall&&!record.opened,name=kwMineNodeName(m,n.id);
  const products=c?Object.keys(kwMineProductionRates(m,n.id)):[];
  const picture=n.kind==='gem'&&!c&&!wall?'<span class="kwMineRareGems">'+GEM_FAMILIES.slice(0,3).map(f=>'<img src="'+gemArt(f)+'" alt="" draggable="false">').join('')+'</span>':'<img src="'+kwMineNodeArt(m,n.id)+'" alt="" draggable="false">';
  return `<button type="button" class="kwMineNode ${here?'isHere':''} ${m.selected===n.id?'isSelected':''} ${record.cleared?'isCleared':''} ${c?'isCamp':''} ${c&&c.status!=='safe'?'isThreatened':''} ${wall?'isWall':''}" style="left:${p.x}%;top:${p.y}%" onclick="kwMineSelect('${n.id}')" data-mine-node="${n.id}" aria-pressed="${m.selected===n.id}" aria-label="${logEscape(name+' · '+L('Tiefe','Depth','Глубина')+' '+n.depth)}">${picture}${here?`<img class="kwMinePlayer" src="${profileArt()}" alt="${L('Dein Standort','Your position','Твоё положение')}" draggable="false">`:''}${c&&c.status!=='safe'?'<span class="kwMineNodeFlag">'+L('Angriff','Attack','Атака')+'</span>':''}${products.length?'<span class="kwMineCampProducts" aria-label="'+logEscape(products.map(materialName).join(', '))+'">'+products.map(k=>'<img src="'+materialArt(k)+'" alt="'+logEscape(materialName(k))+'">').join('')+'</span>':''}</button>`;
 }).join('');
 const bubbles=v.nodes.filter(n=>m.camps[n.id]).map(n=>{const p=shown.get(n.id);return kwMineBubbleMarkup(m,n.id,p.x,p.y)}).join('');
 return `<svg class="kwMineRoutes" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">${routes.replaceAll('class="kwMineTunnel','class="kwMineTunnelBase')}${routes}</svg>${nodes}${bubbles}`;
}
function kwMineBoardMarkup(m){
 kwMineCameraSync(m);const L=hubLabel;
 return `<div class="kwMineMapTools"><span id="kwMineMapDepth">${L('Tiefe','Depth','Глубина')} ${Math.max(0,Math.floor(kwMineCamera.depth)-2)}–${Math.floor(kwMineCamera.depth)+2}</span><div>${kwMineButton(L('Standort','Position','Позиция'),'kwMineCenter()')}${kwMineButton(L('Werkzeug','Equipment','Снаряжение'),'kwMineEquipmentOpen()')}</div></div><div class="kwMineBoard" id="kwMineBoard" role="group" tabindex="0" aria-label="${L('Minenkarte: ziehen oder mit dem Mausrad verschieben. Pfeiltasten zum Navigieren.','Mine map: drag or use the mouse wheel. Arrow keys pan.','Карта шахты: перетаскивай или используй колесо мыши. Стрелки перемещают карту.')}"><img class="kwMineRock" src="${kwActivityArt('mine')}" alt="" draggable="false"><div class="kwMineMist"></div><div class="kwMineMapLayer" id="kwMineMapLayer">${kwMineMapContent(m)}</div></div>`;
}
function kwMinePaintMap(){
 const layer=$('kwMineMapLayer');if(!layer||page!=='Kristallmine')return;
 layer.innerHTML=kwMineMapContent(kwMineState());layer.style.transform='';
}
function kwMineShiftCamera(depth,lane){
 if(!kwActivityAccess('Kristallmine'))return;
 const m=kwMineState(),board=$('kwMineBoard'),layer=$('kwMineMapLayer');if(!board||!layer)return;
 kwMineCamera.depth=clamp(depth,0,m.deepest+2);kwMineCamera.lane=clamp(lane,-m.deepest-2,m.deepest+2);
 if(!kwMineMapFrame||Math.abs(kwMineCamera.depth-kwMineMapFrame.depth)>=1.5||Math.abs(kwMineCamera.lane-kwMineMapFrame.lane)>=1.5)kwMinePaintMap();
 else layer.style.transform=`translate(${(kwMineMapFrame.lane-kwMineCamera.lane)*board.clientWidth/5}px,${(kwMineMapFrame.depth-kwMineCamera.depth)*board.clientHeight/5}px)`;
 const label=$('kwMineMapDepth');if(label)label.textContent=hubLabel('Tiefe','Depth','Глубина')+' '+Math.max(0,Math.floor(kwMineCamera.depth)-2)+'–'+(Math.floor(kwMineCamera.depth)+2);
}
function kwMineIsPanning(){return !!kwMineDrag?.moved}
document.addEventListener('pointerdown',event=>{
 const board=event.target.closest('#kwMineBoard');if(!board||event.button!==0)return;
 kwMineDrag={id:event.pointerId,x:event.clientX,y:event.clientY,camera:{...kwMineCamera},board,moved:false};
});
document.addEventListener('pointermove',event=>{
 const d=kwMineDrag;if(!d||event.pointerId!==d.id||!d.board.isConnected)return;
 const dx=event.clientX-d.x,dy=event.clientY-d.y;if(!d.moved&&Math.hypot(dx,dy)<6)return;
 if(!d.moved){d.moved=true;d.board.setPointerCapture?.(event.pointerId);d.board.classList.add('isPanning')}
 if(event.cancelable)event.preventDefault();kwMineShiftCamera(d.camera.depth-dy/(d.board.clientHeight/5),d.camera.lane-dx/(d.board.clientWidth/5));
},{passive:false});
function kwMineEndPan(event){
 const d=kwMineDrag;if(!d||event.pointerId!==d.id)return;kwMineDrag=null;d.board.classList.remove('isPanning');
 if(d.board.hasPointerCapture?.(event.pointerId))d.board.releasePointerCapture(event.pointerId);
 if(d.moved){kwMineSuppressClickUntil=Date.now()+80;kwMinePaintMap()}
}
document.addEventListener('pointerup',kwMineEndPan);document.addEventListener('pointercancel',kwMineEndPan);
document.addEventListener('click',event=>{if(Date.now()<kwMineSuppressClickUntil&&event.target.closest('#kwMineBoard')){event.preventDefault();event.stopPropagation()}},true);
document.addEventListener('wheel',event=>{
 if(!event.target.closest('#kwMineBoard'))return;event.preventDefault();const board=$('kwMineBoard'),scale=event.deltaMode===1?16:event.deltaMode===2?board.clientHeight:1;
 kwMineShiftCamera(kwMineCamera.depth+(event.shiftKey?0:event.deltaY*scale)/(board.clientHeight/5),kwMineCamera.lane+(event.deltaX+(event.shiftKey?event.deltaY:0))*scale/(board.clientWidth/5));
},{passive:false});
document.addEventListener('keydown',event=>{
 if(event.target.id!=='kwMineBoard')return;const offset={ArrowUp:[-.5,0],ArrowDown:[.5,0],ArrowLeft:[0,-.5],ArrowRight:[0,.5]}[event.key];
 if(offset){event.preventDefault();kwMineShiftCamera(kwMineCamera.depth+offset[0],kwMineCamera.lane+offset[1])}
});
