// Explicit, session-local experimental opt-in. Normal boot remains independent.
if(new URLSearchParams(location.search).get('gpu')==='1'){
 window.kwGpuInventory={state:'loading',rendered:0};
 import('./renderer/inventory-gpu.js').then(m=>m.startInventoryGpu()).catch(e=>{
  window.kwGpuInventory={state:'fallback',rendered:0,error:String(e.message||e)};
 });
}
