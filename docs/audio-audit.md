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
