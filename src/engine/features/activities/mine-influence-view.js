/* One flowing region spans a group of map coordinates. It belongs to the
 * panned map layer, so zooming never leaves a screen-fixed halo behind. */
function kwMineInfluenceMarkup(m,nodes,coords){
 const regions=new Map();for(const n of nodes)if(n.influence)regions.set(n.influence.id,n.influence);
 if(!regions.size)return '';
 const flow=(typeof kwMineZoom==='number'&&kwMineZoom<.6)||typeof matchMedia==='function'&&matchMedia('(prefers-reduced-motion: reduce)').matches?'':'<animateTransform attributeName="patternTransform" type="translate" from="0 0" to="13 13" dur="14s" repeatCount="indefinite"/>';
 const shapes=[...regions.values()].map(z=>{
  const a=coords({depth:z.row*4-.65,lane:z.col*4-2.65}),b=coords({depth:z.row*4+3.65,lane:z.col*4+1.65}),w=b.x-a.x,h=b.y-a.y,x=a.x,y=a.y;
  const d=`M${x+w*.15} ${y+h*.04} Q${x+w*.45} ${y-h*.06} ${x+w*.72} ${y+h*.05} Q${x+w*1.04} ${y+h*.02} ${x+w*.95} ${y+h*.38} Q${x+w*1.08} ${y+h*.70} ${x+w*.83} ${y+h*.92} Q${x+w*.54} ${y+h*1.05} ${x+w*.29} ${y+h*.94} Q${x-w*.06} ${y+h*.99} ${x+w*.04} ${y+h*.61} Q${x-w*.08} ${y+h*.24} ${x+w*.15} ${y+h*.04} Z`;
  return `<g class="kwMineInfluenceRegion" data-mine-influence="${z.id}"><path class="kwMineInfluenceBody" d="${d}"/><path class="kwMineInfluenceFlow" d="${d}" fill="url(#kwMineVioletFlow)"/><path class="kwMineInfluenceEdge" d="${d}"/></g>`;
 }).join('');
 return `<svg class="kwMineInfluence" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true"><defs><radialGradient id="kwMineVioletMist"><stop stop-color="#6c3294" stop-opacity=".68"/><stop offset=".65" stop-color="#46205d" stop-opacity=".62"/><stop offset="1" stop-color="#2e193f" stop-opacity=".42"/></radialGradient><filter id="kwMineRiftEdge" x="-15%" y="-15%" width="130%" height="130%"><feTurbulence type="fractalNoise" baseFrequency=".17 .22" numOctaves="2" seed="7" result="riftNoise"/><feDisplacementMap in="SourceGraphic" in2="riftNoise" scale="2.3" xChannelSelector="R" yChannelSelector="G"/></filter><pattern id="kwMineVioletFlow" patternUnits="userSpaceOnUse" width="13" height="13" patternTransform="rotate(-22)">${flow}<path d="M-13 2 C-6 8 -2 -5 3 2 S9 9 13 3 S20 -2 26 4 M-13 10 C-8 3 -2 15 3 9 S8 4 13 10 S20 15 26 8" fill="none" stroke="#c29bff" stroke-width=".10" opacity=".4"/><path d="M-13 6 C-8 -1 -3 13 4 6 S8 1 13 7 S20 12 26 4" fill="none" stroke="#8c54ff" stroke-width="1.6" opacity=".16"/></pattern></defs>${shapes}</svg>`;
}
