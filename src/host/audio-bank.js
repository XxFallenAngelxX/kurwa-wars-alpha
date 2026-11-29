const KW_AUDIO_BANK = (() => {
 const cue = (gain, cutoff, duration, cooldown, ...takes) => ({
  gain, cutoff, duration, cooldown, files:takes.map(take => 'assets/audio/sfx/'+take+'.ogg')
 });
 // Keep the selection limited to material sounds and the two original tracks.
 const cues = {
  fight:cue(.19,2400,.38,.5,'impactMetal_heavy_000','impactMetal_heavy_002'),
  blunt:cue(.22,4200,.23,.10,'impactPunch_medium_000','impactPunch_medium_001','impactPunch_medium_003'),
  heavy:cue(.30,3600,.32,.12,'impactPunch_heavy_000','impactPunch_heavy_003','impactPunch_heavy_004'),
  metal:cue(.21,4400,.26,.10,'impactMetal_medium_001','impactMetal_medium_003','impactPlate_heavy_002'),
  soft:cue(.17,4000,.23,.11,'impactSoft_heavy_001','impactSoft_heavy_003'),
  step:cue(.10,3800,.28,.17,'footstep_concrete_001','footstep_concrete_003'),
  block:cue(.16,3700,.26,.39,'impactPlate_medium_000','impactPlate_medium_002'),
  glass:cue(.13,3900,.30,.6,'impactGlass_medium_001','impactGlass_medium_003'),
  bell:cue(.17,2800,1.0,1.5,'impactBell_heavy_000','impactBell_heavy_002'),
  stone:cue(.20,4600,.38,.23,'impactMining_001','impactMining_003'),
  tool:cue(.16,3900,.32,.23,'impactMetal_medium_002','impactMetal_medium_004'),
  wood:cue(.12,3500,.28,.23,'impactWood_medium_001','impactWood_medium_003'),
  latch:cue(.10,3600,.23,.21,'impactTin_medium_001','impactTin_medium_003'),
  safe:cue(.14,3500,.33,.4,'impactMetal_heavy_001','impactMetal_heavy_003'),
  equip:cue(.12,4000,.25,.20,'impactMetal_light_001','impactMetal_light_003'),
  win:cue(.15,3400,.35,.7,'impactWood_heavy_002'),
  lose:cue(.13,3000,.32,.7,'impactSoft_heavy_004')
 };
 const music = [
  'assets/audio/music/Kurwa Wars - Rise of the Underground.mp3',
  'assets/audio/music/Kurwa Wars - Unnamed song.mp3'
 ];
 return {cues,music,files:[...new Set([...music,...Object.values(cues).flatMap(c => c.files)])]};
})();
