// Player-only artwork. IDs are stable; never use this catalog for simulated foes.
const KW_PLAYER_RACES=Object.freeze([
 {id:'human',n:['Menschen','Humans','Люди']},
 {id:'elf',n:['Elfen','Elves','Эльфы']},
 {id:'dwarf',n:['Zwerge','Dwarves','Дворфы']},
].map(x=>Object.freeze({...x,n:Object.freeze(x.n)})));
const KW_PLAYER_PORTRAITS=Object.freeze([
 {id:'human-01',race:'human',art:'@@LOCAL:player-human-01.webp@@',n:['Locken & Narbe','Curls & scar','Кудри и шрам']},
 {id:'human-02',race:'human',art:'@@LOCAL:player-human-02.webp@@',n:['Kupferhaar','Copper hair','Медные волосы']},
 {id:'human-03',race:'human',art:'@@LOCAL:player-human-03.webp@@',n:['Sonnengold','Sun gold','Солнечное золото']},
 {id:'human-04',race:'human',art:'@@LOCAL:player-human-04.webp@@',n:['Silbersträhne','Silver streak','Серебряная прядь']},
 {id:'elf-01',race:'elf',art:'@@LOCAL:player-elf-01.webp@@',n:['Waldlächeln','Forest smile','Лесная улыбка']},
 {id:'elf-02',race:'elf',art:'@@LOCAL:player-elf-02.webp@@',n:['Silberzopf','Silver braid','Серебряная коса']},
 {id:'dwarf-01',race:'dwarf',art:'@@LOCAL:player-dwarf-01.webp@@',n:['Kupferbart','Copper beard','Медная борода']},
].map(x=>Object.freeze({...x,n:Object.freeze(x.n)})));
const PROFILE_AVATARS=KW_PLAYER_PORTRAITS.map(x=>x.art);
// Old avatar numbers retain a fixed visual mapping, independent of future catalog order.
const KW_LEGACY_PLAYER_PORTRAITS=Object.freeze(['human-01','human-02','human-03','human-04','elf-01','elf-02','dwarf-01','human-01','elf-01','dwarf-01']);
function kwPlayerPortrait(p){
 const id=typeof p?.portraitId==='string'?p.portraitId:null;
 return KW_PLAYER_PORTRAITS.find(x=>x.id===id)||KW_PLAYER_PORTRAITS.find(x=>x.id===KW_LEGACY_PLAYER_PORTRAITS[p?.avatar])||KW_PLAYER_PORTRAITS[0];
}
function kwPlayerPortraitIndex(p){return KW_PLAYER_PORTRAITS.indexOf(kwPlayerPortrait(p))}
function kwPlayerRaceLabel(id){const race=KW_PLAYER_RACES.find(x=>x.id===id);return race?hubLabel(...race.n):''}
function kwPlayerPortraitLabel(item){return kwPlayerRaceLabel(item.race)+' · '+hubLabel(...item.n)}

function kwPlayerPortraitPicker(mode){
 const gm=mode==='edit'&&gmAllowed();
 const cards=KW_PLAYER_PORTRAITS.map((item,i)=>'<button type="button" data-avatar52="'+i+'" aria-label="'+kwPlayerPortraitLabel(item)+'" title="'+kwPlayerPortraitLabel(item)+'" aria-pressed="'+(i===avatarPick)+'" class="'+(i===avatarPick?'active':'')+'" onclick="'+(mode==='edit'?'chooseEditAvatar52':'chooseProfileAvatar')+'('+i+')"><img src="'+item.art+'" alt="" decoding="async"></button>').join('');
 const gmCard=gm?'<button type="button" data-avatar52="-1" class="'+(avatarPick===-1?'active':'')+'" aria-label="GM · DEV" aria-pressed="'+(avatarPick===-1)+'" onclick="chooseEditAvatar52(-1)"><img src="'+portrait+'" alt=""></button>':'';
 return '<div class="avatarPicker kwPlayerPortraitGrid" data-player-portraits="'+mode+'">'+cards+gmCard+'</div>';
}
function kwRefreshPlayerPortraitPicker(){const root=document.querySelector('[data-player-portraits]');if(root)root.outerHTML=kwPlayerPortraitPicker(root.dataset.playerPortraits)}
