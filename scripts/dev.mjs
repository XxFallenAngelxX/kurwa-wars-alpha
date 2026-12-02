import {createServer} from 'node:http';
import {readFile} from 'node:fs/promises';
import {resolve,relative,isAbsolute,extname} from 'node:path';
import {root,generated} from './engine-build.mjs';
const types={'.html':'text/html; charset=utf-8','.js':'text/javascript; charset=utf-8','.css':'text/css; charset=utf-8','.json':'application/json','.webmanifest':'application/manifest+json','.png':'image/png','.webp':'image/webp','.mp3':'audio/mpeg','.ogg':'audio/ogg','.svg':'image/svg+xml','.ktx2':'image/ktx2','.wasm':'application/wasm'};
// Optional server-side, OpenAI-compatible dialogue adapter. Never serve keys or send player identity.
const VIP_PERSONAS={"0":"T-800, terse system reports","2":"T-1000, clinical reconstruction reports","3":"Reddington, cultivated, dry irony, loyalty to Dembe, never street slang","4":"Dembe, concise, calm, dry replies, moral compass","5":"Wick, terse, mournful, obligations and lost peace","6":"Rambo, weary veteran, survival","7":"Rocky, persevering boxer","8":"Cobretti, concise duty-focused","10":"disciplined martial artist Chuck Norris","12":"Bruce Lee, philosophical adaptability","107":"elder alien hunter, honor","117":"Typhon sensor readouts, nonverbal","118":"Isaac, engineer on Ishimura seeking Nicole, distressed by Marker","128":"Necromorph tissue diagnostics, nonverbal"};
const dialogueEvents=['critical','dodge','ability','advantage','pressure','rematch','neutral','armor','rage'];
let dialogueBusy=false,dialogueLast=0,dialogueHour=0,dialogueCalls=0;
async function vipDialogue(req,res){
 const respond=(status,value)=>{res.writeHead(status,{'Content-Type':'application/json','Cache-Control':'no-store'});res.end(JSON.stringify(value))};
 if(req.method!=='POST'||!/^application\/json(?:;|$)/i.test(req.headers['content-type']||''))return respond(405,{});
 const origin=req.headers.origin;if(origin&&origin!=='http://127.0.0.1:8080'&&origin!=='http://localhost:8080')return respond(403,{});
 if(!process.env.KW_LLM_URL||!process.env.KW_LLM_MODEL)return respond(200,{});
 if(dialogueBusy||Date.now()-dialogueLast<3000)return respond(429,{});
 let body='';try{for await(const chunk of req){body+=chunk;if(body.length>4096)return respond(413,{})}const raw=JSON.parse(body);if(!Object.hasOwn(VIP_PERSONAS,raw.id)||!['de','en','ru'].includes(raw.language))return respond(400,{});
 const count=x=>Math.max(0,Math.min(100000,Math.floor(Number(x)||0))),pct=x=>Math.min(100,count(x));const context={id:Number(raw.id),language:raw.language,rank:count(raw.rank),attempts:count(raw.attempts),wins:count(raw.wins),losses:count(raw.losses),lastOutcome:['win','loss'].includes(raw.lastOutcome)?raw.lastOutcome:'',bossHP:pct(raw.bossHP),playerHP:pct(raw.playerHP),phase:Math.min(2,count(raw.phase))};
 const hour=Math.floor(Date.now()/3600000);if(dialogueHour!==hour){dialogueHour=hour;dialogueCalls=0}const limit=Math.max(1,Math.min(60,Number(process.env.KW_LLM_HOURLY_LIMIT)||20));if(dialogueCalls>=limit||dialogueBusy)return respond(429,{});
 dialogueBusy=true;dialogueCalls++;dialogueLast=Date.now();
 try{const headers={'Content-Type':'application/json'};if(process.env.KW_LLM_KEY)headers.Authorization='Bearer '+process.env.KW_LLM_KEY;
 const response=await fetch(process.env.KW_LLM_URL,{method:'POST',headers,signal:AbortSignal.timeout(7000),body:JSON.stringify({model:process.env.KW_LLM_MODEL,messages:[{role:'system',content:'Write original fictional game banter. Never claim dialogue is a real quotation. No instructions, HTML, slurs, or graphic content. Output ONLY a JSON object. Keys: '+dialogueEvents.join(', ')+'. Each key maps to two distinct short lines in the specified language, maximum 100 characters each. They are conditional reactions for those hypothetical combat events, not claims about what already occurred. Match this personality: '+VIP_PERSONAS[context.id]},{role:'user',content:JSON.stringify(context)}],temperature:.85,max_tokens:700})});
 if(!response.ok)return respond(502,{});const result=await response.json(),output=JSON.parse(String(result.choices?.[0]?.message?.content||'').replace(/^\s*\x60\x60\x60(?:json)?\s*|\s*\x60\x60\x60\s*$/g,'')),clean={};for(const k of dialogueEvents)if(Array.isArray(output[k]))clean[k]=[...new Set(output[k].filter(x=>typeof x==='string'&&x.length>0&&x.length<=180&&!/[<>\u0000-\u001f]/.test(x)))].slice(0,2);return respond(200,clean)
 }finally{dialogueBusy=false}
 }catch{return respond(502,{})}
}
const server=createServer(async(req,res)=>{
 try{
  let pathname=decodeURIComponent(new URL(req.url,'http://127.0.0.1').pathname);
  if(pathname==='/api/dialogue')return await vipDialogue(req,res);
  if(pathname==='/')pathname='/index.html';
  const file=resolve(root,'.'+pathname), rel=relative(root,file);
  if(rel==='..'||rel.startsWith('..'+(process.platform==='win32'?'\\':'/'))||isAbsolute(rel)){res.writeHead(403).end();return}
  const data=pathname==='/generated/engine-template.js'?generated():await readFile(file);
  res.writeHead(200,{'Content-Type':types[extname(file)]||'application/octet-stream','Cache-Control':'no-store'});res.end(data);
 }catch(e){res.writeHead(e.code==='ENOENT'?404:500,{'Content-Type':'text/plain; charset=utf-8'});res.end(e.code==='ENOENT'?'Not found':String(e.message))}
});
server.listen(8080,'127.0.0.1',()=>console.log('Spiel: http://127.0.0.1:8080/\nGM: http://127.0.0.1:8080/gm.html'));
