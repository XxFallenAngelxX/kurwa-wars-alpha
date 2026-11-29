# VIP Annihilation signature cards

26 standalone signature card slots (338 × 550). All 26 signature slots use ImageGen WebP artwork. Reddington's two cards were generated individually; the other 24 were separated from an ImageGen card sheet and resized to 338 × 550. The original sheet has lower native per-card resolution than the two individual generations. No Base64 embedding or runtime generation. Card titles in English, descriptions and original event dialogue in DE/EN/RU. Existing John assets remain unchanged. Signature status displays full rounds, prediction progress (up to 3), and pending cosmic echo damage in the tooltip. WebP signatures participate in release-version hashing.

Two once-per-encounter signature events per non-John VIP. First from round 4, second from round 7 when below 35% HP or from round 10 regardless of HP; never overlap. The shared live/headless mechanic uses guard, reflect, prediction, ramp, recovery, extra hits, delayed echo and existing control effects. Durations are full rounds (two actions); tooltip uses remaining rounds. A queued echo expires with its card. Prediction is a 35% roll per direct hit; it is a game mechanic, not player input. This is the first mechanical pass; full encounter-specific adaptations, additional cinematic backgrounds, balance simulation and expanded dialogue across rematches remain follow-up work.

| VIP ID | Card | Effect | Rounds |
|---|---|---|---|
| 3 | The Blacklist | Own hits seal opposing special procs for one action. | 3 |
| 3 | Contingency | Incoming direct damage −45%. | 3 |
| 4 | Absolute Discipline | Incoming direct damage −50%. | 3 |
| 4 | Unbroken Oath | 35% of direct hit damage is reflected. | 3 |
| 0 | System Override | Extra damage increases 12% per round, capped at 60%. | 4 |
| 0 | Cold Reboot | At each own action start heal 6% maximum HP. | 3 |
| 8 | No Compromise | Own hits seal opposing special procs for one action. | 3 |
| 8 | Cobra Focus | Own direct hits deal 60% extra damage. | 3 |
| 10 | Prediction Gigachad | 35% prediction chance per direct hit: 90% damage reduction. Three predictions accelerate Reality Override. | 4 |
| 10 | Reality Override | Own direct hits deal 75% extra damage and cannot be dodged. | 3 |
| 118 | Make Us Whole | Own hits halve the opponent's healing received for two actions. | 4 |
| 118 | Stasis Overload | Own hits slow the opponent for one action. | 3 |
| 2 | Mimetic Alloy | Incoming direct damage −45%. | 3 |
| 2 | Liquid Reform | At each own action start heal 8% maximum HP. | 3 |
| 6 | Survival Instinct | Incoming direct damage −40%. | 3 |
| 6 | Last Resolve | At each own action start heal 5% maximum HP. | 4 |
| 7 | Heart of a Champion | At each own action start heal 5% maximum HP. | 4 |
| 7 | The Last Bell | Own direct hits deal 55% extra damage. | 3 |
| 12 | Be Water | Incoming direct damage −40%. | 3 |
| 12 | Formless Flow | Own direct hits deal 50% extra damage. | 3 |
| 107 | Trial of Honor | Incoming direct damage −35%. | 3 |
| 107 | The Final Hunt | Own direct hits deal 80% extra damage. | 3 |
| 117 | Cosmic Annihilation | Own hits echo 45% damage at the start of the next own action and halve received healing for two actions. | 4 |
| 117 | Null Field | Own hits halve the opponent's healing received for two actions. | 3 |
| 128 | Necrotic Evolution | At each own action start heal 7% maximum HP. | 3 |
| 128 | Mutation Surge | Extra damage increases 15% per round, capped at 60%. | 4 |

Validation: run `npm run build && npm run check && npm run test:vip-signatures` before merging. GitHub Actions now runs the signature test as well. Generated engine and release version must be rebuilt locally/CI.

Game Guide: dedicated VIP action-card section with 29 expandable entries, boss grouping, shared localized mechanics, duration, and full card art. The 29-tile 6×5 WebP atlas is built by `python scripts/build-vip-icons.py` from the actual 26 signature cards and three unchanged John cards; the same tile registry is used for combat and guide. This atlas uses cropped motifs, not separately generated icon illustrations. CI builds and verifies the atlas before the release build.
