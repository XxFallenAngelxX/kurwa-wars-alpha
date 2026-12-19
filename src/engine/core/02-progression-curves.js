// Shared player/NPC XP and VIP rank requirements. Currency rewards are independent.
const KW_PROGRESSION_REVISION=1;
const KW_LEGACY_VIP_RANKS=Object.freeze([0,25,75,150,300,550,900,1400,2100,3000,4200,5800,7800,10300,13400,17200,21800,27400,34200,42500]);
const KW_REPUTATION_RANKS=Object.freeze([0,50,150,300,650,1200,2100,3500,5500,8200,12000,17000,23500,32000,42500,56000,72500,93000,118000,150000]);
function kwLegacyXpNeed(level){const l=Math.max(1,level);return Math.round(180+100*Math.pow(l,1.38)*Math.pow(Math.max(1,l/20),-.08))}
function kwXpRequirementFactor(level){return 1.25+.5*Math.log2(1+(Math.max(1,level)-1)/24)}
function kwPlayerXpNeed(level){return Math.round(kwLegacyXpNeed(level)*kwXpRequirementFactor(level))}
function kwVipPoints(r){const total=r?.total??0,credit=r?.curveCredit??0;return Number.isSafeInteger(total)&&total>=0&&Number.isSafeInteger(credit)&&credit>=0&&total<=Number.MAX_SAFE_INTEGER-credit?total+credit:0}
function kwVipProgress(r){
 const points=kwVipPoints(r),rank=KW_REPUTATION_RANKS.filter(n=>points>=n).length||1;
 const base=KW_REPUTATION_RANKS[rank-1],next=KW_REPUTATION_RANKS[rank];
 return {rank,points,next,pct:next?Math.max(0,Math.min(100,100*(points-base)/(next-base))):100};
}
function kwMigrateProgressCurves(state){
 if(!state||state.progressionRevision===KW_PROGRESSION_REVISION)return state;
 if(state.progressionRevision!==undefined&&state.progressionRevision!==0)throw Error('Spielstand nutzt eine neuere Fortschrittskurve.');
 const xp=Math.floor(state.xp*kwPlayerXpNeed(state.level)/kwLegacyXpNeed(state.level));
 if(!Number.isFinite(xp)||xp<0||xp>Number.MAX_SAFE_INTEGER)throw Error('Spielstand enthält ungültigen XP-Fortschritt.');
 let reputation=state.reputation;
 if(reputation&&Number.isSafeInteger(reputation.total)&&reputation.total>=0){
  const total=reputation.total,index=Math.max(0,KW_LEGACY_VIP_RANKS.filter(n=>total>=n).length-1);
  const oldBase=KW_LEGACY_VIP_RANKS[index],oldNext=KW_LEGACY_VIP_RANKS[index+1];
  const mapped=oldNext?KW_REPUTATION_RANKS[index]+Math.floor((total-oldBase)*(KW_REPUTATION_RANKS[index+1]-KW_REPUTATION_RANKS[index])/(oldNext-oldBase)):KW_REPUTATION_RANKS[index]+total-oldBase;
  if(!Number.isSafeInteger(mapped))throw Error('Spielstand enthält ungültigen VIP-Fortschritt.');
  // Non-spendable transition credit preserves rank and in-rank progress; coins/total stay earned amounts.
  reputation={...reputation,curveCredit:mapped-total};
 }
 state.xp=xp;if(reputation!==undefined)state.reputation=reputation;state.progressionRevision=KW_PROGRESSION_REVISION;
 return state;
}
