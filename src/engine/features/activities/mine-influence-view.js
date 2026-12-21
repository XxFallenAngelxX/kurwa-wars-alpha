/* World-attached ownership fog and rare city regions. Cities drift slightly
 * slower than the node layer; they never move the player or intercept input. */
const KW_MINE_REGION_THEMES=Object.freeze([
 {id:'violet',rgb:'164,91,224',name:['Schattenzitadelle','Shadow citadel','Теневая цитадель']},
 {id:'ember',rgb:'224,103,67',name:['Glutmetropole','Ember metropolis','Огненный город']},
 {id:'azure',rgb:'82,130,227',name:['Kristallfestung','Crystal stronghold','Кристальная крепость']}
]);
function kwMineRegionTheme(m,region){return KW_MINE_REGION_THEMES[kwMineHash(m.seed,region.row,region.col,379)%KW_MINE_REGION_THEMES.length]}
function kwMineRegionTitle(m,region){return hubLabel(...kwMineRegionTheme(m,region).name)}
function kwMineRegionControlLabel(state){return hubLabel(...(state==='player'?['Unter deiner Kontrolle','Under your control','Под твоим контролем']:state==='contested'?['Umkämpftes Gebiet','Contested territory','Оспариваемая территория']:['Feindliches Stadtgebiet','Hostile city territory','Вражеский город']))}
function kwMineRegionPath(a,b){
 const w=b.x-a.x,h=b.y-a.y,x=a.x,y=a.y;
 return `M${x+w*.15} ${y+h*.04} Q${x+w*.45} ${y-h*.06} ${x+w*.72} ${y+h*.05} Q${x+w*1.04} ${y+h*.02} ${x+w*.95} ${y+h*.38} Q${x+w*1.08} ${y+h*.70} ${x+w*.83} ${y+h*.92} Q${x+w*.54} ${y+h*1.05} ${x+w*.29} ${y+h*.94} Q${x-w*.06} ${y+h*.99} ${x+w*.04} ${y+h*.61} Q${x-w*.08} ${y+h*.24} ${x+w*.15} ${y+h*.04} Z`;
}
function kwMineInfluenceMarkup(m,nodes,coords,metrics){
 const regions=new Map();for(const n of nodes)if(n.influence)regions.set(n.influence.id,n.influence);
 const sites=nodes.filter(n=>m.camps[n.id]||n.kind==='outpost'&&!m.nodes[n.id].cleared);
 if(!regions.size&&!sites.length)return '';
 const reduced=typeof matchMedia==='function'&&matchMedia('(prefers-reduced-motion: reduce)').matches;
 const far=typeof kwMineZoom==='number'&&kwMineZoom<.6,flow=far||reduced?'':'<animateTransform attributeName="patternTransform" type="translate" from="0 0" to="13 13" dur="14s" repeatCount="indefinite"/>';
 const local=sites.map(n=>{
  const c=m.camps[n.id],state=c?(c.status==='safe'?'player':c.status==='raid'?'contested':'enemy'):'enemy',a=coords({depth:n.depth-1.15,lane:n.lane-1.15}),b=coords({depth:n.depth+1.15,lane:n.lane+1.15});
  return `<g class="kwMineLocalTerritory is-${state}" data-mine-territory="${n.id}"><path d="${kwMineRegionPath(a,b)}"/></g>`;
 }).join('');
 let cities='';
 const shapes=[...regions.values()].map(z=>{
  const theme=kwMineRegionTheme(m,z),control=kwMineRegionControl(m,z),rgb=control.state==='player'?'55,183,148':control.state==='contested'?'224,168,75':theme.rgb;
  const a=coords({depth:z.row*4-.65,lane:z.col*4-2.65}),b=coords({depth:z.row*4+3.65,lane:z.col*4+1.65}),d=kwMineRegionPath(a,b),center={depth:z.row*4+1.5,lane:z.col*4-.5},p=coords(center),step=metrics?.step||80,camera=typeof kwMineCamera==='object'?kwMineCamera:center;
  const dx=reduced?0:(camera.lane-center.lane)*step*.08,dy=reduced?0:(camera.depth-center.depth)*step*.08;
  cities+=`<div class="kwMineCity is-${control.state} is-${theme.id}" data-mine-city="${z.id}" data-mine-control="${control.state}" style="left:${p.x}%;top:${p.y}%;width:${step*3.4}px;height:${step*3.1}px;--city-drift-x:${dx}px;--city-drift-y:${dy}px;--mine-region-rgb:${rgb}" aria-hidden="true"><img src="${KW_MINE_ART.city}" alt="" draggable="false"><span>${logEscape(kwMineRegionTitle(m,z))}<small>${kwMineRegionControlLabel(control.state)}</small></span></div>`;
  return `<g class="kwMineInfluenceRegion is-${control.state}" data-mine-influence="${z.id}" style="--mine-region-rgb:${rgb}"><path class="kwMineInfluenceBody" d="${d}"/><path class="kwMineInfluenceFlow" d="${d}" fill="url(#kwMineVioletFlow)"/><path class="kwMineInfluenceEdge" d="${d}"/></g>`;
 }).join('');
 return `<svg class="kwMineInfluence" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true"><defs><filter id="kwMineRiftEdge" x="-15%" y="-15%" width="130%" height="130%"><feTurbulence type="fractalNoise" baseFrequency=".17 .22" numOctaves="2" seed="7" result="riftNoise"/><feDisplacementMap in="SourceGraphic" in2="riftNoise" scale="2.3" xChannelSelector="R" yChannelSelector="G"/></filter><pattern id="kwMineVioletFlow" patternUnits="userSpaceOnUse" width="13" height="13" patternTransform="rotate(-22)">${flow}<path d="M-13 2 C-6 8 -2 -5 3 2 S9 9 13 3 S20 -2 26 4 M-13 10 C-8 3 -2 15 3 9 S8 4 13 10 S20 15 26 8" fill="none" stroke="#e1cbff" stroke-width=".1" opacity=".4"/><path d="M-13 6 C-8 -1 -3 13 4 6 S8 1 13 7 S20 12 26 4" fill="none" stroke="#c8b3e8" stroke-width="1.6" opacity=".16"/></pattern></defs>${local}${shapes}</svg>${cities}`;
}
