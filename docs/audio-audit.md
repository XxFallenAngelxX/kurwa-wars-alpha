# Audio audit – dark sample-only pass
Base: 68096d859aed64d892ffb0a30a8b85f9b5cb68b4. Static repository inventory: 281 bundled SFX OGGs, 36 production OGGs, 48 voice recordings and two music MP3s; no Forge or extended OGG files at this revision. These are file counts, not measurements of use or perceived loudness. No listening/browser test was possible from the GitHub connector.

## Verified routing and changes
- Fight entry previously fell through generic forge/open logic. It now has two dedicated existing metal-impact takes, short duration, 1.15 kHz low-pass and reduced pitch. Unknown events are silent.
- UI: dry wood/soft samples for explicit navigation, select, toggle, modal, confirm/cancel; unknown button actions silent. No bright generic click.
- Combat: direct physical samples for attack/crit/metal/projectile/dodge and explicit recordings for elemental, heal, shield, control, resurrection and signature cues. Unknown epic/proc IDs silent. Periodic damage ticks intentionally silent. No substitute material when a sound is missing.
- Music starts at zero for new settings; saved explicit volumes preserved. Music bus coefficient .12 in combat, .23 elsewhere. OPA and Russian level-up speech disabled in both host and engine; level-up still has a quiet recorded confirmation. All audio test buttons and voice slider removed.
- HQ, upgrade, construction, mining, refill, shrine, fusion, expedition and vehicles use explicit recorded routes; no generic backup sample. Ambient loops only for vehicles and shrine/magic. Other location ambience remains intentionally absent; no verified dedicated environmental loops assigned.
- Offline precache now covers 78 actual music/SFX files, not removed level voices. No new audio generated or downloaded.
- Remaining gaps: no dedicated sounds for every individual card activation, boss-specific voice/foley, environmental loops in garage, market, mine, arena, dungeon etc.; DOT ticks intentionally silent. Subjective listening and device balance still require a live playtest.

## Second pass – retirement and explicit VIP sound routing
- Host is the only playback engine; frame preserves existing text dialogue and forwards events. Legacy level-up generation, 48 level-up MP3s, model cards, manifests, embedded host audio module and duplicate host-track raw copies removed. Five legacy MP3 pack entries removed deterministically during CI; original four instrumental raw tracks and two current playlist tracks are retained. Git history/legacy backups untouched.
- Every signature card and John card event has an explicit sound route or intentional silence (Be Water: no genuine water-flow sample). Boss passive abilities and signature proc events route separately. Audio-only event field preserves the visual phase. Existing thematic recordings are reused; they are not unique recordings for every card.
- Missing assets for a true individualized mix: natural flowing water and splash; real thunder/electrical crackle rather than sci-fi zap; deep machine servo/power-down; textured flesh regeneration; martial arts cloth swoosh/footwork; dark cosmic low drone; real ambience loops for garage, city/market, mine, dungeon and arena. No newly generated audio. Actual listening test remains outstanding.

The Last Bell uses the existing two heavy bell samples with a low-pass filter and reduced playback pitch. Fight entry files are first in the preload order. Unknown phase IDs remain silent.
