// Canonical-source development builds can still opt into an installed atlas.
const kwRequiresItemAtlas=typeof KW_ITEM_ATLAS_REQUIRED!=='undefined'&&KW_ITEM_ATLAS_REQUIRED;
if(kwRequiresItemAtlas||new URLSearchParams(location.search).get('gpu')==='1'){
 window.kwGpuInventory={state:'loading',rendered:0};
 const ready=import('./renderer/inventory-gpu.js').then(m=>m.startInventoryGpu());
 if(kwRequiresItemAtlas)window.kwItemArtReady=ready;
 ready.catch(e=>{
  window.kwGpuInventory={state:'fallback',rendered:0,error:String(e.message||e)};
 });
}
