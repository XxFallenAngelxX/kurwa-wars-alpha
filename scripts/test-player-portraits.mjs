import assert from 'node:assert/strict';
import {readFileSync,existsSync} from 'node:fs';
import {runInNewContext} from 'node:vm';

const read=p=>readFileSync(new URL('../'+p,import.meta.url),'utf8');
const catalog=read('src/engine/core/03-player-portraits.js'),profiles=read('src/engine/core/03-profiles-saves-gm.js');
let sequence=0;
function fixture(){
 const memory=new Map(),context={parent:{},window:{},portrait:'gm-art',uid:()=> 'new_'+(++sequence),hubLabel:(...x)=>x[0],localStorage:{getItem:k=>memory.get(k)??null,setItem:(k,v)=>memory.set(k,v)},document:{querySelector:()=>null},avatarPick:0};
 runInNewContext(catalog+'\n'+profiles.slice(0,profiles.indexOf('// Duration multipliers'))+';this.api={portraits:KW_PLAYER_PORTRAITS,races:KW_PLAYER_RACES,playerArt:PROFILE_AVATARS,npcArt:NPC_AVATARS,legacy:KW_LEGACY_PLAYER_PORTRAITS,profileArt,profileCreate,kwPlayerPortrait,kwPlayerPortraitIndex,kwChoosePortraitRace,kwPlayerPortraitPickerContent};',context);
 return {context,memory,api:context.api};
}
const {api,context,memory}=fixture();
assert.equal(api.portraits.length,7);assert.equal(api.races.length,3);
assert.equal(new Set(api.portraits.map(x=>x.id)).size,7);
assert.equal(api.portraits.filter(x=>x.race==='human').length,4);
for(const race of api.races){assert(race.n.length===3&&race.n.every(Boolean));assert(api.portraits.filter(x=>x.race===race.id).length>=1)}
assert(api.portraits.every(x=>x.n.length===3&&x.n.every(Boolean)&&api.races.some(r=>r.id===x.race)));
assert(!api.playerArt.some(art=>api.npcArt.includes(art)));
for(const item of api.portraits){
 const key=item.art.match(/@@LOCAL:([^@]+)@@/)[1];assert(key.startsWith('player-'));
 assert(existsSync(new URL('../assets/portraits/'+key,import.meta.url)),'Missing player portrait '+key);
 for(const path of ['src/engine/core/02-content-items.js','src/engine/core/05-materials-enemies.js','src/engine/core/13-virtual-players.js'])assert(!read(path).includes(item.art),'Player art reused for foes: '+path);
}
for(let avatar=0;avatar<10;avatar++){
 const p={id:'legacy',avatar,role:'player'},raw=JSON.stringify(p);
 assert.equal(api.kwPlayerPortrait(p).id,api.legacy[avatar]);assert(api.playerArt.includes(api.profileArt(p)));assert.equal(JSON.stringify(p),raw,'Reading legacy portraits must not rewrite profile metadata');
 assert.equal(api.profileArt({...p,id:'npc_'+avatar}),api.npcArt[avatar]);
 assert.equal(api.profileArt({...p,simulated:true}),api.npcArt[avatar]);
}
for(let avatar=0;avatar<7;avatar++){
 const p=api.profileCreate('Player '+avatar,avatar);assert(p);assert.equal(p.portraitId,api.portraits[avatar].id);assert.equal(api.profileArt(p),api.portraits[avatar].art);
 assert.equal(api.kwPlayerPortraitIndex({...p,avatar:999}),avatar,'Stable ID wins over legacy number');
}
assert.equal(JSON.parse(memory.get('kwars_profiles_v1')).filter(p=>p.portraitId).length,7);
for(const avatar of [-1,7,1.5,NaN,'2'])assert.equal(api.profileCreate('Invalid '+(++sequence),avatar),null);
assert.equal(api.kwPlayerPortrait({portraitId:'unknown',avatar:0}).id,'human-01');
assert.equal(api.kwPlayerPortrait({avatar:-999}).id,'human-01');
assert(!api.kwChoosePortraitRace('missing'));
for(let lang=0;lang<3;lang++){
 context.hubLabel=(...x)=>x[lang];
 for(const race of api.races){assert(api.kwChoosePortraitRace(race.id));const html=api.kwPlayerPortraitPickerContent('create');assert(!html.includes('undefined'));assert.equal((html.match(/data-avatar52=/g)||[]).length,api.portraits.filter(x=>x.race===race.id).length)}
}
assert.match(read('src/engine/core/13-virtual-players.js'),/avatar:i%NPC_AVATARS.length/);
assert.match(read('src/engine/core/13-virtual-players.js'),/rival=\{[^\n]*simulated:true/);
// First edit of a legacy profile must fully roll back the added stable ID on save failure.
const rollback=fixture(),input={value:'Legacy Player'},error={textContent:''};
Object.assign(rollback.context,{s:{premium:12},battle:null,avatarPick:4,kwNameplatePick:'Royal',KW_NAMEPLATE_STYLES:['Classic','Royal','Neon'],kwNameplateStyle:()=> 'Royal',kwCosmeticState:()=>({owned:[],banner:null,frame:'Plain'}),kwCosmeticOwned:()=>true,save:()=>false,$:id=>id==='profileInput'?input:error,closeItem(){},render(){}});
const submit=read('src/engine/core/12-milestones-profiles.js').split('\n').find(line=>line.startsWith('function submitEdit52('));
runInNewContext("profiles=[{id:'legacy',name:'Legacy Player',avatar:9,role:'player'}];activeProfile=profiles[0];onboard52=false;"+submit+';this.result=submitEdit52();this.restored={...activeProfile};',rollback.context);
assert.equal(rollback.context.result,false);assert.equal(rollback.context.restored.avatar,9);assert.equal(Object.hasOwn(rollback.context.restored,'portraitId'),false);assert.equal(rollback.context.s.cosmetics,undefined);assert.equal(rollback.context.s.premium,12);
console.log('OK: 7 player-only portraits, three ancestries, independent NPC pool, fixed legacy mapping, stable IDs, creation and DE/EN/RU filtering');
