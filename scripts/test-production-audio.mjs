import assert from 'node:assert/strict';import {readFileSync,existsSync} from 'node:fs';import {runInNewContext} from 'node:vm';
const read=p=>readFileSync(new URL('../'+p,import.meta.url),'utf8');
const m='assets/audio/production/manifest.json';if(existsSync(new URL('../'+m,import.meta.url))){const j=JSON.parse(read(m));for(const p of Object.values(j.groups).flat()){assert(existsSync(new URL('../'+p,import.meta.url)),p);assert.equal(readFileSync(new URL('../'+p,import.meta.url)).subarray(0,4).toString(),'OggS')}console.log('Verified imported source banks:',Object.keys(j.sources))}
const rides=read('src/engine/features/quests-localization.js');
for(const k of ['rideStart','ridePreview','rideUpgrade','rideDone','travelRide'])assert(rides.includes("'"+k+"'"));
