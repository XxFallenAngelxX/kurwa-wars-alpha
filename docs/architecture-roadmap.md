# Architecture and content roadmap

Status: 2026-12-04. Starting point: e75d2d0, Alpha 0.6.2. The current gameplay is stable according to play feedback; no standalone performance or economy audit. No version bump, additional branch, new currency or duplicated progression system.

## Delivery order

1. **Architecture, incremental:** separate domain logic, content, presentation and initialization, starting with activities. Keep the existing classic-script build, global contracts and manifest order until an explicit migration proves safe. Consolidate legacy wrappers into single implementations as each domain is touched. Extract shared logic only when responsibilities genuinely overlap; avoid speculative frameworks.
2. **Content registry:** establish stable item, enemy, VIP, mission and region IDs and adapters to legacy numerical indices. Keep save keys, codex discoveries, equipment, IDs, atlas art keys and existing content intact. Existing consumers (loot, inspection, combat, world, translation, assets) read the same definitions. Validate references, translations and uniqueness at build time. Migrate one content family at a time; no parallel permanent registries.
3. **Dialogue for ALL characters:** one offline director for normal enemies, VIPs, rivals and player dialogue, while preserving character-specific signatures and multi-speaker scenes. Replace deterministic prompt rotation and repetitive priority paths with weighted context selection, bounded history across encounters and natural follow-up chains. Respect speaker identity, combat phase, result, repeated meetings, active bubbles, cooldowns and localization. Momo is one persona, not the scope limit. Dialogue must never consume combat RNG or change combat outcomes. Keep log and speech presentation synchronized; local provider remains optional, not a runtime dependency.
4. **Resource activities:** reconsider whether scrap hunting and crystal mining merit separate screens. Prefer one exploration/resource acquisition experience using existing energy, combat, loot, inventory, codex, daily tasks and material rules. Distinct locations must offer meaningful choices, not duplicate energy buttons. Decide interaction design before replacing the current activities; preserve saved tool levels, counters and pending rewards. No balance changes outside the approved rework.
5. **Content:** add new adventure missions, areas, enemies and items through the consolidated registry; complete DE/EN/RU and artwork, use current item stats, effects, combat and atlas rules. Candidate regions: abandoned industrial complex, underground transit, apartment-block syndicate, research facility 404. Treat these as proposals, not already implemented content.
6. **Cleanup:** remove obsolete functions, wrappers, assets and CSS only after checking callers, runtime registrations and saves. Keep historical migration adapters where needed. Update docs alongside code.

## Mandatory per-package gates

- Pin current main SHA. Inspect direct callers, manifest order, scripts reading source sections, save schema, asset references and existing tests before edits. No unrelated changes or new branches.
- Run targeted regressions, npm run build and npm run check before pushing where a complete checkout is available; preserve the full CI workflow and its browser, offline, save, GPU and asset gates. Do not waive tests or claim unrun tests passed.
- Commit to main in small coherent packages; verify actual CI run matches exact SHA and deploy job succeeds. Independently compare live release.json sourceCommit and workflowRun with the deployed commit, and check homepage/runtime manifest. If live HTTP or local execution is unavailable, state that explicitly; do not claim independent verification.
- Stop on failure, diagnose root cause and fix before proceeding. No changes to published save format without compatible migration.

## Package 01a: activity source separation

Scope only: split existing activity source into shared state/encounter functions, gathering, daily board, and market/view/runtime. Manifest keeps original evaluation order. Joining these source segments with the existing generated-build separator reproduces the previous activity source exactly; the first three segments intentionally omit their terminal separator because the compiler inserts one. The template's separator-free assembly also parses. The activity test reads the ordered manifest group; the virtual-player test reads market offers from their new location. No mechanics, assets, save changes or runtime output changes intended. This is a prerequisite for the later activity design decision, not a claim that the activities have been reworked.

## Package: procedural VIP loadouts and exact equipped loot

VIP encounters pin a fresh seed on accepted attempts; eight real Legendary+ items, independent attribute weights, mixed 2/4/6/8-piece set plans, Relic/Mythic/Unique rolls and slot-valid enchants. Character cards and inherent abilities are unchanged. Existing non-VIP profiles and normal loot stay unchanged. One extra rare equipped-item roll per victory (replaces normal gear only on success); per selected candidate maximum chance: Legendary 0.8%, Relic 0.4%, Set 0.3%, Mythic 0.08%, Unique 0.06%, reduced with sell value and enchantment. The candidate must meet the existing VIP player-level +5 drop cap; exact rolls and effects are cloned with a fresh inventory ID. No quality normalization. Shared foe-passive hook applies all three Mythic effects in live combat and simulation. Tests exercise 1,000 seeds per VIP.

## 2026-12-09 – Freigabegrenzen und nächste QA-Pakete

Surgical Precision Integration: ein Fehler/ein klarer Vertrag, Aufrufer und Abhängigkeiten prüfen, vorhandenen Pfad korrigieren, keine parallele Dauerarchitektur oder ungefragte Reworks. P1-Paket Kodex/Locale/Aktivitäten-Titel siehe project-audit.md. Änderungen in einem zusammenhängenden main-Update veröffentlichen; temporäre Staging-Branch nur zur Vermeidung mehrerer konkurrierender Deployments. Bestehende CI-Schutzgates nicht abschwächen.

| Priorität | Paket | Planung / Abnahme |
| --- | --- | --- |
| P1 | CP/Sockel | Reproduzieren mit tatsächlichen Items und relevanten Gems; gemeinsamen combatPower-Vertrag (Dodge, Stat-Relevanz, Caps, Setwechsel) spezifizieren; Vergleich vor/nach tatsächlichem Equip sowie Rangliste/NPC-Entscheidungen regressionsprüfen. Kein separater CP-UI-Hack. |
| P1 | Rest-QA | Konkrete Repro, betroffene Funktion, Ursache, Test und Scope je Befund; keine pauschalen Bugfixes. Nutzer übernimmt reale Spiel-/Geräteabnahme; Build-Artefakt und Release-Identität belegen. |
| P2 | Mine / Schrottplatz | Erst gemeinsames Gathering-Vertragsaudit: gespeicherte Werkzeugstufen, Rang, Fund-/Encounter-Pending, Tagesaufträge, Energie-/Loot-Ökonomie; danach getrennte Gameplay-Ziele und Entscheidungsmatrix. Rework erst nach Freigabe; keine neue Währung oder doppelte Aktivitätslogik. |
| P2 | Opferraum / Toilette | Verwertungs-/Verzauberungs-/Job-Pfade und Saves analysieren; Ziele, Interaktion, Ressourcenbalance und Migration getrennt definieren. Keine spontane Neuimplementierung. |
| P2 | HQ | Gewolltes Raster und Grafik erhalten. Einstieg, Navigation, Rücksprung, Produktions- und Bauaktionen anhand echter Gerätetests untersuchen; Architekturänderung nur ausdrücklich freigegeben. |
| P2 | Normalgegner-Gear | Deterministische Seed-/Set-/Rarity-Regeln und bestehende VIP-Sonderlogik vergleichen. Definiertes Variation-/Snapshot-Konzept, keine unbeabsichtigte Änderung an Boss-Signaturen, Loot, RNG oder Schwierigkeitskurve. |
| P2 | Seltenheiten / Skalierung | Level-600-Befund mit kontrollierten Fixtures und echten Items über Legendary/Relic/Set/Mythic/Unique auswerten. Rollen, individuelle Effekte, Budgets, Set-Meilensteine und Progression zuerst definieren; zusätzliche Seltenheit ist eine offene Designentscheidung, keine beschlossene Lösung. |
| P2 | Audio | Aktive Bank vs. importierte Produktionsquellen, Zuordnung, Trigger, Lautheit, Offline-Verfügbarkeit, Zielgeräte und Rechte prüfen; siehe audio-audit.md. |
| Release | Closed Alpha / Google Play | Scope-Freeze für erste Tester, keine offenen P0/P1-Blocker, Save-/Update-/Geräteprüfung; Android-Wrapper, reproduzierbarer signierter AAB, getrennte Test-/Produktionskanäle, Store- und Datenschutzanforderungen separat planen. Web-Pages-Erfolg ist kein nativer Store-Build. |

Keine P2-Implementierung in diesem Paket. Reihenfolge nach konkreten Repros und QA-Abnahme, nicht nach Anzahl neuer Features.

## Präzisierung der Scope-Grenzen

Mine und Schrottplatz sind spätere **Gameplay-Reworks**, keine UI-Reworks. Orokai Complex: funktionaler Ausbau und Erreichbarkeit getrennt besprechen; Integration in die Hauptleiste ist eine offene Option, kein beschlossener Umbau. HQ-Raster, Bildausschnitt/Seitenverhältnis und Hauptnavigation bleiben bis zur gesonderten Freigabe unverändert. Aktuelle Arbeiten beschränken sich auf Lokalisierungsfehler, redundante Überschriften, inkonsistente Gegnerdarstellungen und reproduzierte Funktionsfehler. P1-Folge-QA zu Set-Vorschau, Expeditionsbutton und Encounter-Lokalisierung siehe project-audit.md. Keine Änderung der Balance oder Save-Architektur.

## Aufgaben- und Reputation-Paket (0.6.2 Alpha)

Freigabe: grafischer Rework des bestehenden Schwarzen Bretts, erweiterte tägliche Ziele, neue Wochenaufgaben, manuelle Daily-Login-Abholung und Reputation-Visualisierung. Kein zusätzlicher Shop, keine neue Hauptnavigation. Mine, Schrottplatz, Orokai Complex und Toilette bleiben unverändert.

- Tagesaufgaben: bisherige 10 rotierende Einzelaufgaben samt gespeicherter Auswahl und Belohnungen bleiben; 3 zusätzliche kombinierte Ziele nutzen dieselben Counter. Wochenaufgaben: 8 ab Level 5, bis 13 ab Level 30; mehrere Teilziele pro Aufgabe. Freischaltungen und Level werden beim Periodenstart fixiert. Wochenstart Montag 00:00 UTC; Tagesstart 00:00 UTC. Bestehende Tagesbasis bleibt, Wochenbasis startet bei erstmaliger Initialisierung. Keine rückwirkenden Wochenbelohnungen. Claim-Keys sind pro Periode getrennt.
- Aufgaben-Grafik: drei Tabs (Täglich/Wöchentlich/Login), Fortschritt pro Teilziel, abholbare Aufgaben zuerst. Normale Tagesbelohnung für kombinierte Tagesziele; Wochenbelohnung vorläufig 4x bestehende Tagesbelohnung pro Aufgabe. Ziele und Reward-Multiplikator sind initiale Alpha-Testwerte, keine finale Balance-Abnahme.
- Reputation: exakt 1 RC pro manuell bestätigtem UTC-Tag, unabhängig von Cash, XP und Kristallen. Keine automatische Vergabe, kein Nachholen versäumter Tage, kein Streak-Zwang. Profilbezogener Save-Zustand reputation={coins,total,lastDay}. coins ist künftig ausgebbares Guthaben; total bleibt für den Rang permanent. Vorläufige rein visuelle Rangschwellen 0/7/30/90/180/365. Sichtbar als Coin-/Rang-Badge am bestehenden Spielerportrait, Login-Panel im vorhandenen Brett und per Badge-Modal. Kein separater Shop oder Kaufpfad. Fehlgeschlagene Speicherung rollt den Claim zurück.
- Lokaler Offline-Spielstand nutzt UTC-Systemzeit; Rückdatierung vor letzten Claim wird abgelehnt. Kein serverautoritatives Zeit-/Währungssystem in dieser Alpha. Vor einem verifizierten Online-Shop sind autoritative Zeit, Claims und Transaktionen erforderlich.
- Grafischer Shop-Rework bleibt separat geplant (Händler/Kristallshop/GM-Shop-Scope vorab klären). Kein Shop-Rework in diesem Paket. Weitere Gameplay-Reworks erst nach gesonderter Freigabe.

## Shop-Präsentation und gemeinsamer CP-Vertrag

Freigegebener grafischer Shop-Rework umgesetzt: gemeinsame Karten für Händler/GM, sechs Plätze ohne neue Kaufpfade, Kristallshop bleibt eine nicht kaufbare Vorschau. Reputationsshop weiter ausstehend. CP-P1-Ausweichlücke im bestehenden gemeinsamen Score korrigiert; keine zusätzliche Sockeladdition oder Änderung der tatsächlichen Kampfformeln. NPC-Auswahl und Ranglisten-CP nutzen denselben korrigierten Score. Folge-QA: unmöglicher Itemwechsel zeigt keine irreführende CP-Projektion. Isolierte Tests bestanden, CI-/Geräte-Abnahme separat. Rarity-Individualisierung/Level-600-Balance und übrige Reworks nicht Teil dieses Pakets. Details siehe project-audit.md.

## Schwarzmarkt und Präsentations-Folgepaket (0.6.2 Alpha)

Freigabe nach Nutzer-Gerätetest: Schwarzes Brett/RC/Kristallshop/Schwarzmarkt optisch konsolidieren; RC unten links im Spielerportrait. Keine neuen generierten Bilder; die Entwürfe dienen lediglich als visuelle Referenz. Bestehende Art-Assets und wiederverwendbares inline-SVG-Coin-Sprite, CSS-Nameplate und isolierte Karten-/Rahmen-/Hintergrundstile. Keine neuen kosmetischen Einstellungen; die Stilklassen sind spätere Erweiterungspunkte. Inventar-, Ausrüstungs- und XP-Geometrie bleiben unverändert.

Schwarzmarkt: täglich deterministisches Sortiment mit 20–30 verschiedenen Material-/Edelsteinangeboten (8 reguläre Ressourcen und fünf vorhandene Edelsteinfamilien, T1–5). Auswahl aus existierenden Ressourcen-IDs; keine neue Itemklasse. Vier Zahlungsarten getrennt: Cash, Materialtausch, RC, Kristalle. Gleiche Angebote und Limits über Reload/Filter/Sprachwechsel; alte erste vier Kaufzähler bleiben erhalten. Preis-/Mengenwerte sind vorläufige Alpha-Defaults; kein Echtgeld und keine direkte Umwandlung von RC in eine andere Währung. Ausgaben reduzieren nur RC-Guthaben, nicht Lifetime-Rang. Kaufpfad prüft Zugriff, Tagesidentität, Limit, Zahlungsfähigkeit, offenen Fund/Encounter und Platz; nutzt bestehende Materiallieferung inkl. Pending-Rest und rollt den Zustand bei Save-Fehler zurück. Kein eigener Reputationsshop. Lokale UTC-Zeit und Client-Saves weiterhin nicht serverautoritativ.

Kristallshop: vier bestehende Paketmengen (80/250/600/1500) bleiben unverändert; eine statt wiederholter Kristallgrafiken pro Karte, differenzierte Kartenakzente. Weiterhin ausschließlich deaktivierte Vorschau, keine Preise/Zahlungslogik. Aufgabenmechanik, Belohnungen, Hauptnavigation, Mine, Schrottplatz, Toilette und HQ bleiben unverändert.

## Universelle Zeitverkürzung und Händlerrotation

Regulärer Händler: sechs Angebote, kostenlose Rotation nach 15 Minuten, laufende Anzeige in mm:ss und dynamisches Refresh-Angebot. Kaufbedingung, Einzelslot-Nachfüllung und GM-Shop bleiben unverändert. Gemeinsame Funktion kwTimeSkipCost(remainingMs) = ceil(3 * sqrt(remainingMs / 900000)) für positive endliche Restzeiten, 0 bei abgelaufenen Timern. Preisreferenz ist unabhängig vom Händlerintervall. Kein Preisdeckel für lange Timer. Beispiele 1 min = 1, 5 min = 2, 15 min = 3, 1 h = 6, 24 h = 30 Kristalle. Preise sind initiale Alpha-Werte.

Dieselbe Funktion ist für Bau-, HQ-, Fuhrpark- und Reisezeiten vorgesehen. In diesem Paket wird ausschließlich der Händler angeschlossen; neue Beschleunigungsaktionen, deren Abschluss-/Save-/Reward-Verträge und UI werden gesondert integriert. Keine Änderung der Bau- und Reisezeit selbst. NPC-Kaufplanung bleibt unverändert. Bestehende GM-Zeitfaktoren werden berücksichtigt, GM-Kostenlosmodus bleibt kostenlos.

## Kristallshop – freigegebene Mockup-Revision

Ersetzt die bisherige Vierer-Vorschau ausdrücklich durch sechs Paketmengen (80/250/600/1500/3000/6500) in einem mobilfreundlichen Drei-Spalten-Raster. Hero-Banner mit echtem Guthaben, drei Benefit-Zellen, sechs eigene Bildausschnitte und City-Footer gemäß Referenz 33104.png. Alle statischen UI-Texte werden DE/EN/RU gerendert, keine eingebrannten Zahlen oder Bedienelemente. Der lokale WebP-Atlas ist über die bestehende Asset-Registry und Offline-Pipeline eingebunden. Keine Zahlungsintegration; alle sechs Kaufbuttons bleiben deaktiviert. „Größtes Paket“ statt ungeprüfter Preis-Leistungs-Auszeichnung. Keine Änderungen anderer Bereiche oder der Version.
