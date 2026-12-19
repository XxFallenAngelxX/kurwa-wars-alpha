import {isIP} from 'node:net';

export function serverConfig(args=process.argv.slice(2),env=process.env){
 const options={};
 for(let i=0;i<args.length;i++){
  const key=args[i];
  if(!['--mode','--host','--port'].includes(key)||!args[i+1]||args[i+1].startsWith('--'))throw Error('Usage: --mode local|server --host IP --port 8080');
  options[key.slice(2)]=args[++i];
 }
 const mode=options.mode??env.KW_MODE??'local';
 if(!['local','server'].includes(mode))throw Error('KW_MODE muss local oder server sein.');
 const host=options.host??env.KW_HOST??(mode==='local'?'127.0.0.1':'0.0.0.0');
 if(!isIP(host)&&host!=='localhost')throw Error('KW_HOST muss eine IP-Adresse oder localhost sein.');
 if(mode==='local'&&!['localhost','127.0.0.1','::1'].includes(host))throw Error('Netzwerk-IP benötigt --mode server.');
 const rawPort=String(options.port??env.KW_PORT??'8080');
 const port=Number(rawPort);
 if(!/^\d+$/.test(rawPort)||!Number.isInteger(port)||port<1||port>65535)throw Error('KW_PORT muss zwischen 1 und 65535 liegen.');
 const cert=env.KW_TLS_CERT,key=env.KW_TLS_KEY;
 if(Boolean(cert)!==Boolean(key))throw Error('KW_TLS_CERT und KW_TLS_KEY gemeinsam angeben.');
 return {mode,host,port,cert,key};
}
