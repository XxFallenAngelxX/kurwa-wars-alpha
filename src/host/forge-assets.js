/* Optional parallax artwork for the journey screen. */
(function(){
 const scenes = ['night_city','forest','sunset_mountains','desert','winter','tropical_beach'];
 let pending, manifest;
 function load(){
  pending ??= fetch('./assets/forge/manifest.json',{cache:'no-cache'})
   .then(response => response.ok ? response.json() : null)
   .then(data => { if(data?.version===1 && data.scenes) manifest = data; })
   .catch(() => {});
  return pending;
 }
 function scene(seed){return scenes[Math.abs(Math.floor(Number(seed)||0))%scenes.length]}
 function layers(id){return manifest?.scenes?.[id]||[]}
 window.kwForgeAssets = {load,scene,layers};
})();
