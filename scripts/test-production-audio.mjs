import assert from 'node:assert/strict';import {readFileSync,existsSync} from 'node:fs';import {runInNewContext} from 'node:vm';
const read=p=>readFileSync(new URL('../'+p,import.meta.url),'utf8'),src=read('src/host/forge-assets.js'),window={};
runInNewContext(src,{window,fetch:async()=>({ok:false})});await window.kwForgeAssets.load();
for(const files of Object.values(window.kwForgeAssets.builtIn))for(const p of files)assert(existsSync(new URL('../assets/audio/sfx/'+p+'.ogg',import.meta.url)),p);
const m='assets/audio/production/manifest.json';if(existsSync(new URL('../'+m,import.meta.url))){const j=JSON.parse(read(m));for(const p of Object.values(j.groups).flat()){assert(existsSync(new URL('../'+p,import.meta.url)),p);assert.equal(readFileSync(new URL('../'+p,import.meta.url)).subarray(0,4).toString(),'OggS')}console.log('Verified imported source banks:',Object.keys(j.sources))}
const audio=read('src/host/audio.js'),rides=read('src/engine/features/quests-localization.js');
for(const k of ['rideStart','ridePreview','rideUpgrade','rideDone','travelRide'])assert(rides.includes("'"+k+"'"));
assert(audio.includes('syncVehicleAmbient()'));assert(audio.includes("Original uploaded spell recordings only"));console.log('OK: built-in material sounds, source bank integrity and vehicle routes');