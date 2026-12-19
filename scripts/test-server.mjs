import assert from 'node:assert/strict';
import {createServer} from 'node:http';
import {mkdtemp,mkdir,writeFile,rm,symlink} from 'node:fs/promises';
import {tmpdir} from 'node:os';
import {join} from 'node:path';
import {serverConfig} from './server/config.mjs';
import {staticHandler} from './server/static.mjs';
import {root} from './engine-build.mjs';
import {readFileSync} from 'node:fs';
import {runInNewContext} from 'node:vm';
import {startServer} from './server/start.mjs';

assert.equal(serverConfig([],{}).host,'127.0.0.1');
assert.equal(serverConfig(['--mode','server'],{}).host,'0.0.0.0');
assert.equal(serverConfig(['--mode','server','--host','192.168.1.25','--port','9090'],{}).port,9090);
assert.equal(serverConfig([],{KW_MODE:'server',KW_HOST:'::1',KW_PORT:'8443'}).host,'::1');
for(const args of [['--mode','other'],['--host','0.0.0.0'],['--port','0'],['--port','65536'],['--port','8e3'],['--unknown','x'],['--port']])assert.throws(()=>serverConfig(args,{}));
assert.throws(()=>serverConfig([],{KW_TLS_KEY:'private.pem'}));

const server=createServer(staticHandler({root}));
await new Promise(resolve=>server.listen(0,'127.0.0.1',resolve));
const base='http://127.0.0.1:'+server.address().port;
try{
 for(const path of ['/','/gm.html','/sw.js','/generated/sw-version.js','/src/host/register-sw.js','/assets/registry.js','/manifest.webmanifest'])assert.equal((await fetch(base+path)).status,200,path);
 for(const path of ['/.git/config','/.env','/package.json','/scripts/dev.mjs','/docs/project-audit.md','/src/engine/core/03-profiles-saves-gm.js','/assets/../.env','/assets/%2e%2e%5c.env'])assert.equal((await fetch(base+path)).status,403,path);
 assert.equal((await fetch(base+'/%zz')).status,400);
 assert.equal((await fetch(base+'/assets/no-such-file.webp')).status,404);
 assert.equal((await fetch(base+'/',{method:'POST'})).status,405);
 const head=await fetch(base+'/',{method:'HEAD'});assert.equal(head.status,200);assert.equal(await head.text(),'');assert(Number(head.headers.get('content-length'))>0);
 assert.equal(head.headers.get('x-content-type-options'),'nosniff');
 // The tightened public routes must still serve every PWA and active audio file.
 const manifest={self:{}};
 runInNewContext(readFileSync(join(root,'generated/sw-version.js'),'utf8'),manifest);
 const audio=runInNewContext(readFileSync(join(root,'src/host/audio-bank.js'),'utf8')+';KW_AUDIO_BANK.files');
 const paths=[...new Set([...manifest.self.KW_OFFLINE_FILES,...manifest.self.KW_OPTIONAL_FILES].map(([path])=>path).concat(Array.from(audio)))];
 for(let i=0;i<paths.length;i+=30)await Promise.all(paths.slice(i,i+30).map(async path=>assert.equal((await fetch(base+'/'+path,{method:'HEAD'})).status,200,path)));
 console.log('OK: '+paths.length+' PWA, optional and audio paths remain accessible');
}finally{await new Promise(resolve=>server.close(resolve))}

// Ensure allowed filenames cannot escape through a linked directory.
const fixture=await mkdtemp(join(tmpdir(),'kw-server-'));
let linkedServer;
try{
 await mkdir(join(fixture,'public'));await mkdir(join(fixture,'outside'));
 await writeFile(join(fixture,'outside','secret.webp'),'private');
 await symlink(join(fixture,'outside'),join(fixture,'public','assets'),process.platform==='win32'?'junction':'dir');
 linkedServer=createServer(staticHandler({root:join(fixture,'public')}));
 await new Promise(resolve=>linkedServer.listen(0,'127.0.0.1',resolve));
 assert.equal((await fetch('http://127.0.0.1:'+linkedServer.address().port+'/assets/secret.webp')).status,403);
}finally{
 if(linkedServer)await new Promise(resolve=>linkedServer.close(resolve));
 await rm(fixture,{recursive:true,force:true});
}
console.log('OK: local/server configuration, public routes, methods, errors and symlink containment');

for(const mode of ['local','server']){
 const app=await startServer({config:{mode,host:'127.0.0.1',port:0},log:()=>{}});
 const url='http://127.0.0.1:'+app.address().port;
 try{
  assert.equal((await fetch(url+'/')).status,200);
  const bundle=await fetch(url+'/generated/engine-template.js');
  assert.equal(bundle.status,200);assert((await bundle.text()).length>100000);
  assert.equal((await fetch(url+'/api/dialogue')).status,mode==='local'?405:404);
  assert.equal((await fetch(url+'/api/dialogue',{method:'POST',headers:{'Content-Type':'application/json',Origin:'http://untrusted.invalid'},body:'{}'})).status,mode==='local'?403:404);
 }finally{await new Promise(resolve=>app.close(resolve))}
}
console.log('OK: real local/server startup, bundle and dialogue isolation');
