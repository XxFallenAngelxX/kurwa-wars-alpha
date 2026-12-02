# VIP-Lounge – Decks, Begegnungen und Marker

Stand 02.12.2026. Ist-Zustand in src/engine/core/06-combat-world-ui.js und src/engine/features/02-chat-dialogue.js; Mechaniken werden nicht durch dieses Dokument verändert.

## Roster

15 einzigartige VIPs, in der tatsächlichen Freischaltreihenfolge (stabile IDs):

| Rang | ID | Name |
| --- | --- | --- |
| 1 | 200 | Momo Doublé |
| 2 | 8 | Marius Cobran |
| 3 | 6 | Ron Ramlow |
| 4 | 7 | Rocco Balbon |
| 5 | 128 | Restkörper |
| 6 | 0 | B-800 |
| 7 | 107 | Kodexjäger |
| 8 | 10 | Charles Nuss |
| 9 | 2 | B-1000 |
| 10 | 12 | Bruce Lenz |
| 11 | 117 | Dunkelphasenwesen |
| 12 | 118 | Isaac Klempke |
| 13 | 4 | Demba Zuno |
| 14 | 5 | John Slick |
| 15 | 3 | Red Raymond |

VIP-Lounge ab Spielerlevel 50. Ein Sieg schaltet den nächsten Rang frei; bisherige Freischaltungen bleiben erhalten. Cooldown regulär zehn Minuten nach Abschluss, GM-Zeitfaktor separat. Bosslevel skaliert mit eigenen Siegen (65 + 8w + 4w^1.2, gerundet). Kein Austausch von IDs/Save-Records für Art- oder Namensänderungen.

## Signaturen und visuelle Darstellung

KW_VIP_SIGNATURES enthält 54 registrierte Karten mit eigenen Art-Pfaden (20 universelle, 34 native). KW_VIP_SIGNATURE_ROSTER weist jedem VIP fünf Karten zu, einschließlich John und Momo. Die ersten fünf Slots werden höchstens einmal je Kampf in Reihenfolge aktiviert; keine normalen Kartenrecasts. Keine zweite gleichzeitige Signaturkarte; Marker oder aktive Gäste blockieren neue Aktivierung. Regulär zwei Runden Erholung; Prediction-Beschleunigung und Isaacs kürzere Zwischenfenster gemäß Hook. Isaac: eine Runde zwischen noch nicht ausgeschöpften Karten, danach normaler Recovery-Mechanismus; Momo-Finalkarte bei höchstens 30% LP, Isaac-Finalkarte bei höchstens 25%. Auslösezeit/HP-Gates werden im Quellcode geprüft.

John besitzt zusätzlich Continental Ground, Rage und Overdrive; 54 Karten zählen diese drei separaten Mechaniken nicht mit. Kartenbeschreibungen, Tooltips und Guide werden aus denselben Runtime-Registern gespeist. Kartenart liegt als einzelne WebP vor; gemeinsame Statusicons im 6×5-Atlas (29 Tiles), weitere Standalone-Icons. Keine Spieler-Karteninventarmechanik.

Host-Kompositor: unabhängige pointer-transparente Ebene über dem Porträtband; keine zusätzliche Kampf-Grid-Zeile. Reguläre Kartenanimation 3,4 s normal/2,1 s schnell, 7 s Acknowledgement-Deadline; Marker-Encounter-Karte 2,0/1,2 s. Die Halluzinationssequenz ist davon getrennt. Skip und reduzierte Bewegung unterstützt. Technische Details/Visuals siehe [Asset-Pipeline](portrait-assets.md).

## Dynamic Encounter

KW_VIP_DYNAMIC: John würfelt nach 3–5 Runden (sofern keine Signatur aktiv) 45% Continental, 55% Overdrive; kein Crossover-Gast und keine 40%-Leerrunde mehr. Continental fünf Runden, normale John-Aktionen pausieren, reflektiert 65% des eingehenden Schadens, Heilung = 20% der Reflexion (LP-begrenzt). Overdrive ermöglicht einmal sechs statt drei Rage-Zusatztreffer.

Temporäre Verstärkung einmal pro Kampf, zwischen Signaturen: B-800/B-1000 gegenseitig; Demba kann Red ohne Bodyguard rufen; Kodexjäger Kundschafter/Ehrenwache, Dunkelphasenwesen Mimic/Phantom/Weber, Restkörper Slasher/Infektor. Auslösefenster 4–6 Runden (Demba 5–7); Gastdauer 3–5 Runden oder bis Gast besiegt wird. Gastwerte begrenzt; keine Gastkette und keine separate Sieg-/Lootabrechnung. Während Rückzug regeneriert ursprünglicher VIP 10% seiner Max-LP pro vollendeter Runde, gedeckelt; Rückkehr stellt dessen gespeicherten Zustand einschließlich Regeneration wieder her. Red allein besitzt das permanente Demba-Leibwächter-System. Isaac besitzt keinen echten Begleiter.

Headless PvE nutzt dieselben Kampf-Hooks; der NPC-Planer plant VIP-Herausforderungen nicht als Aktivität. Visuelle Abnahme und Endgame-Balance separat.

## Isaac Klempke – fünf reguläre Signaturen

| Karte | Dauer | Regel |
| --- | --- | --- |
| Make Us Whole | 4 Runden | Treffer halbieren gegnerische Heilung für zwei Aktionen, +30% Zusatzschaden, Isaac heilt 3,5% Max-LP |
| Stasis Overload | 3 Runden | Jeder zweite Treffer versucht Freeze (eine Aktion), sonst Slow; Treffer +45% Schaden, Kontrollimmunität gilt |
| RIG Emergency Protocol | 3 Runden | 55% weniger direkter Schaden, 8% Max-LP Heilung je eigener Aktion, einmalige Entfernung von Waffen-DOT und Kontroll-Debuffs unter Erhalt der Immunität |
| Kinesis – Return to Sender | 4 Runden | Speichert bis 40% eingehenden direkten Schadens, maximal Basisangriff bzw. 150% ab 50 Resonanz; nur gespeicherten Schaden verhindern; Entladung auf erfolgreichem eigenen Treffer, Verfall am Kartenende |
| Marker – Convergence | 5 Runden | Einmalig nach vorigen Karten bei ≤25% LP: Runde 1/4 Heilungsfluch und Treffer-Echo speichern (60% bzw. 90% ab 75 Resonanz); 2/5 Echo; 3 Staseversuch |

## Separater Marker-Encounter

Marker Resonance 0–100 ist kampfintern, unabhängig vom regulären Deck. +4 erfolgreicher eigener Treffer, zusätzlich +8 eigener Krit, +5 empfangener direkter Krit, +15 erfolgreiche Stase und +10 bei Kinesis-Entladung. Ab 25% regulärer Stase-Folgeangriff +25 Prozentpunkte (90→115%), ab 50% Speicherkapazität 150% statt 100% Basisangriff, ab 75% reguläres Echo +30 Prozentpunkte und Isaacs LP ausschließlich visuell verschleiert.

Bei 100% vor der nächsten Aktion Nicole-Halluzination (5,15 s nominal in fünf Stufen: 500/1300/1500/1250/600 ms, abhängig vom Render-Tick). Beide Kämpfer pausieren, keine Kampfaktionen oder RNG; eigenes Nicole-WebP ersetzt temporär das Spielerporträt, ohne Profiländerung. Dedicated Nicole-Portrait statt früherem Karten-Crop; bestehende Industrial-Horror-Szene wird weiterverwendet und bleibt fünf Overload-Runden aktiv. Die separaten Overlays, Resonanzleiste, Stase, Phasenzähler und verzerrte LP-Darstellung ändern keine Kampfwerte.

Nach Cinematic startet Make Us Whole (Encounter, nicht gleichnamige reguläre Karte). Reguläre Signatur wird für zehn Aktionen suspendiert. Infektion fünf Runden: Spielerangriff ×0.75, Heilung ×0.50, Ausweichen relativ ×0.70, erlittener Schaden ×1.15. Runde 1 Infektion; 2 Staseversuch und +60% Zusatzschaden auf erfolgreichen direkten Treffer; 3 bis 40% direkter Schaden gespeichert, Cap 150% Basisangriff; 4 Entladung auf erfolgreichen direkten Treffer (bei Miss ungenutzt); 5 +90% Schadensecho. Keine rekursiven Procs. Danach Resonanz auf 0, acht Runden Cooldown, suspendierte Karte wieder aufnehmen. Bestehende Revive-Regeln bleiben. Headless/Skip überspringen nur Präsentation. Protokoll meldet Infektion, Phasen, Stase und Ende im bestehenden Format; keine LP-Vorher-/Nachher-Zeilen.

Tests: node scripts/test-vip-signatures.mjs, node scripts/test-marker-encounter.mjs, node scripts/test-epic-mechanics.mjs, node scripts/test-virtual-players.mjs, Browser-Regression. Marker-Spezialtest ist aktuell nicht separat in CI eingetragen. Die alte ZIP-Installationsanleitung und veraltete Release-Pending-Hinweise sind nicht mehr der aktuelle Arbeitsablauf; bestehende Build-/Deploy-Pipeline verwenden. Spielbalance und visuelle Abnahme bleiben Alpha-Aufgaben.
