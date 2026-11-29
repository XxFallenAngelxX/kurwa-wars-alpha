import assert from 'node:assert/strict';
import {readFileSync,existsSync} from 'node:fs';
import {runInNewContext} from 'node:vm';

const source = readFileSync(new URL('../src/host/forge-assets.js',import.meta.url),'utf8');
const window = {}, calls = [];
const path = 'assets/forge/night_city/1_sky.png';
const manifest = {version:1,scenes:{night_city:[{path,speed:0}]}};
runInNewContext(source,{window,fetch:async url => {
 calls.push(url);
 return {ok:true,json:async () => manifest};
}});
const art = window.kwForgeAssets;
assert.equal(art.layers('night_city').length,0);
await Promise.all([art.load(),art.load()]);
assert.deepEqual(calls,['./assets/forge/manifest.json']);
assert.equal(art.layers(art.scene(0))[0].path,path);
assert.equal(new Set(Array.from({length:6},(_,i) => art.scene(i))).size,6);

const localManifest = new URL('../assets/forge/manifest.json',import.meta.url);
if (existsSync(localManifest)) {
 for (const layer of Object.values(JSON.parse(readFileSync(localManifest,'utf8')).scenes).flat()) {
  assert(existsSync(new URL('../'+layer.path,import.meta.url)),layer.path);
 }
}
console.log('OK: optional artwork manifest, shared fetch and six travel scenes');
