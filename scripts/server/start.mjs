import {createServer as httpServer} from 'node:http';
import {createServer as httpsServer} from 'node:https';
import {readFile} from 'node:fs/promises';
import {networkInterfaces} from 'node:os';
import {root,generated} from '../engine-build.mjs';
import {serverConfig} from './config.mjs';
import {staticHandler} from './static.mjs';
import {vipDialogue} from './dialogue.mjs';

export async function startServer({config=serverConfig(),log=console.log}={}){
 const tls=config.cert?{cert:await readFile(config.cert),key:await readFile(config.key)}:null;
 const serve=staticHandler({root,compile:config.mode==='local'?generated:null});
 const handler=async(req,res)=>{
  try{
   if(new URL(req.url,'http://localhost').pathname==='/api/dialogue'){
    // Paid dialogue adapter remains local; no unauthenticated public proxy.
    if(config.mode!=='local'){res.writeHead(404).end();return}
    const port=server.address().port;
    const host=req.headers.host,allowed=new Set(['127.0.0.1','localhost','[::1]'].flatMap(h=>[h+':'+port,...(port===(tls?443:80)?[h]:[])]));
    if(!allowed.has(host)){res.writeHead(403).end();return}
    return await vipDialogue(req,res,(tls?'https':'http')+'://'+host);
   }
   return await serve(req,res);
  }catch{if(!res.headersSent)res.writeHead(400);res.end()}
 };
 const server=tls?httpsServer(tls,handler):httpServer(handler);
 server.requestTimeout=15000;server.headersTimeout=10000;
 await new Promise((resolve,reject)=>{server.once('error',reject);server.listen(config.port,config.host,resolve)});
 const hosts=['0.0.0.0','::'].includes(config.host)?['127.0.0.1',...Object.values(networkInterfaces()).flat().filter(x=>x&&x.family==='IPv4'&&!x.internal).map(x=>x.address)]:[config.host];
 log('Modus: '+config.mode+' · Spielstände bleiben im Browser.');
 for(const host of new Set(hosts))log('Spiel: '+(tls?'https':'http')+'://'+(host.includes(':')?'['+host+']':host)+':'+server.address().port+'/');
 if(config.mode==='server'&&!tls)log('IP-Spielstart benötigt HTTPS: TLS konfigurieren oder HTTPS-Reverse-Proxy verwenden. HTTP funktioniert direkt nur über localhost.');
 return server;
}
