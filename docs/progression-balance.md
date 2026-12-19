# Progression, Wirtschaft und Balancing

Historischer Grundstand 02.12.2026. Die folgende Ergänzung vom 19.12.2026 beschreibt die ausdrücklich freigegebene Erhöhung der Spieler-XP- und VIP-Anforderungen; die anschließenden älteren Abschnitte dokumentieren weitere bestehende Systeme.

## 19.12.2026: anspruchsvollere XP- und VIP-Kurven

Freigabe: mehr benötigte XP/RC und dadurch langsamerer, zunehmend anspruchsvoller Aufstieg. Die Belohnungsquellen werden dafür nicht erhöht. Keine Änderung der sichtbaren Spielversion oder der bestehenden Schemafelder 9/13/14.

Die gemeinsame Quelle `src/engine/core/02-progression-curves.js` wird vor Inhalt, Saves und Simulation geladen. Die bisherige XP-Anforderung wird mit `1.25 + 0.5 × log2(1 + (Level−1)/24)` multipliziert und gerundet. Die sanft logarithmisch steigende Zusatzanforderung bleibt auch nach Level 1000 definiert. Spieler und NPCs verwenden weiterhin denselben Level-up-Pfad.

| Aktuelles Level | Bisher XP bis zum nächsten Level | Neu | Faktor |
| --- | ---: | ---: | ---: |
| 1 | 280 | 350 | 1,25 |
| 10 | 2.579 | 3.816 | 1,48 |
| 25 | 8.525 | 14.919 | 1,75 |
| 50 | 20.727 | 42.541 | 2,05 |
| 100 | 50.772 | 123.314 | 2,43 |
| 250 | 166.676 | 500.678 | 3,00 |
| 500 | 410.142 | 1.424.363 | 3,47 |
| 1000 | 1.009.624 | 3.994.894 | 3,96 |

Die 20 VIP-Ränge erhalten ebenfalls höhere, zunehmend größere Abstände:

| VIP-Rang | Bisher kumulativ RC | Neu kumulativer VIP-Fortschritt |
| --- | ---: | ---: |
| 1 | 0 | 0 |
| 2 | 25 | 50 |
| 5 | 300 | 650 |
| 6 | 550 | 1.200 |
| 10 | 3.000 | 8.200 |
| 14 | 10.300 | 32.000 |
| 20 | 42.500 | 150.000 |

Die bisherigen Boni pro VIP-Rang, Bauarbeiter-Gates, Login-/Kisten-/Paketbeträge und ausgebbaren RC bleiben erhalten. Eine künftige reguläre Wirtschaft muss die aktuellen 1-Gold-Testpakete gesondert ablösen; eine verlässliche Aussage „VIP 20 dauert X Tage“ ist mit diesem Testzugang nicht möglich.

### Bestehender Fortschritt

Alte Saves werden einmalig auf `progressionRevision: 1` umgestellt. Das Spielerlevel bleibt bestehen; die bisherigen XP innerhalb dieses Levels werden auf denselben Prozentstand der neuen Anforderung umgerechnet, mit Abrundung um weniger als einen neuen XP-Punkt. Attribute, Ausrüstung, Währungen, Energie, Baujobs und Aufgabenstände werden dadurch nicht neu berechnet.

Für vorhandene VIP-Daten bleibt der bisherige Rang samt anteiligem Stufenfortschritt erhalten. Das zusätzliche optionale Feld `reputation.curveCredit` enthält ausschließlich den nicht ausgebbaren Übertrag auf die neue Kurve. `reputation.coins` und `reputation.total` bleiben unverändert: Es werden keine RC geprägt und kein bereits ausgegebenes Guthaben wiederhergestellt. Neue RC bewegen den übertragenen Fortschritt genau um ihren tatsächlichen Betrag weiter. Die VIP-Ansicht bezeichnet die Summe als VIP-Fortschritt und erklärt bei Altprofilen den Übertrag; Shop-Vorschauen berücksichtigen ihn ebenfalls.

Neue Charaktere starten direkt mit der neuen Kurve ohne Übertrag. Alte NPC-Saves und Inspektions-Snapshots werden kompatibel umgerechnet. Gespeicherte aktuelle Snapshots tragen den Marker, damit sie beim erneuten Anzeigen nicht ein zweites Mal skaliert werden. Höhere unbekannte Revisionen werden nicht still überschrieben.

### Prüfung und Gathering-Folgearbeit

`test-progression-curves.mjs` prüft 2.000 Level, steigende Anforderungen, alle 20 alten VIP-Ränge, anteiligen Fortschritt, Einmaligkeit, Währungsneutralität, neue Gewinne, Shop-Vorschauen und sichere Zahlenbereiche. `test-progression-curves-browser.mjs` prüft den echten Save-Neustart, NPCs, Inspektions-Snapshots, VIP-Anzeige und Offline-Wiederaufnahme. Bestehende Aktivitäten-/Bauarbeiter-/Shop-/Save-/Simulationsprüfungen lesen die gemeinsamen Kurven.

Mine und Schrottsuche werden in diesem Paket noch nicht umgebaut. Der konkrete Gameplay-Plan steht in [Gathering-Rework](gathering-rework-plan.md).

## Abenteuer und Training

- src/engine/core/02-content-items.js: gewöhnliche Abenteuer mit Kosten 5/10/15 und Difficulty erhalten HP ×1.15 und Angriff ×1.13. Andere Modi (Dungeon, Tower, Märchen, VIP, Arena, Aktivitäten, Expeditionen) sind ausgeschlossen. Produkt 1.2995 ist eine rechnerische Kombination, keine garantierte +30%-Siegwahrscheinlichkeit.
- src/engine/core/04-progression.js: Training +1 Attribut pro Kauf; UI-Mengen 1/5/10/100/Max. Kaufpreis vor Rundung = 0.70 × (90 + 12 × (Käufe+1)^1.45 + 16 × (Käufe+1)^1.65) × (1 − Garagebonus). Separater Kaufzähler; ältere Zähler werden soweit vorgesehen rekonstruiert. Keine nachträgliche Entfernung verdienter Attribute. Mengenangebote ändern nicht den Einzelgewinn.
- Normale Freischaltungen: Arena/Fuhrpark ab 1, Ausbau 3, Schwarzes Brett 5, Schrottplatz 7, Opferraum 10, HQ 12, Expedition 15, Edelsteinwerkbank 20, Turm 25, Kristallmine 30, Event 35, Schwarzmarkt 40, Märchen/VIP 50.

## HQ

src/engine/core/10-headquarters.js: Produktionsfaktor f = sqrt(Ausbaustufe) × 1.30. Schrauben/Muttern zusätzlich ×1.30, Elektronik und Präzision ×0.80. Schrott hat aktuell eine eigene Formel, nicht pauschal +30%: 10 × sqrt(Stufe/20). Pro Produktionsraten-Aufruf:
- Schrottplatz: scrap = 10 × sqrt(l/20), bolts = 0.12 × f × 1.30
- Cash: round((65 + 12 × Spielerlevel) × 0.24 × f)
- XP: round((180 + 100 × Spielerlevel^1.38) × 0.012 × f)
- Werkstoffe: wire = 0.18 × f, electronics = 0.10 × f × 0.80, precision = 0.035 × f × 0.80 ab Gebäudelevel 5
- Lager/sonstige Slots: keine Produktion aus hqRates.

Konstruktionszeit-Reduktion = 0.65 × l/(25+l). Gilt über die entsprechenden Bauzeit-Hooks für HQ/Garage; bestehende Jobs behalten ihre gespeicherten Endzeiten. Lagerkapazität getrennt von Produktionsrate.

## Material- und Fahrzeugregeln

src/engine/core/05-materials-enemies.js: gewöhnliche Abenteuer-Materialbasis 0.25/0.40/0.65 (Kosten 5/10/15), jeweils ×1.30 mit Basisdeckel 0.95; weitere Luck-Modifikatoren über gemeinsame Drop-Hooks. Öl, Elektronik und Präzision werden bei ausgewähltem Material nur mit Wahrscheinlichkeit 0.80 akzeptiert, ohne Umverteilung. Keine daraus abgeleitete pauschale Ausrüstungsdroprate.

Fuhrpark (quests-localization.js): fünf Fahrzeuge, Verträge in 3-Tage-Einheiten, permanente Ausbaustufen mit effektiver Meisterschaft bis 100. Fahrzeug-Spezialisierungen erhöhen unterschiedliche Abenteuerwerte; Item-/Kristall-Fundboni sind zusätzliche Prozentpunkte, nicht relative Multiplikatoren. Passive Meilensteine 5/10/25/50/100. Keine Änderung an Fahrzeugwerten durch Layoutkorrekturen.

## Simulation und Prüfung

Virtuelle Rivalen nutzen gemeinsame Progressions-/PvE-Hooks und modellierte Aktivitätsentscheidungen. GM-Audit misst modellierte Einnahmen/Ausgaben, Materialerhalt/-verbrauch, fehlgeschlagene Rezeptprüfungen, HQ-Abholung, Level-Perzentile, Siegraten und beobachtete Freischaltzeit (15-Minuten-Auflösung). Engpasszählung ist keine Zahl eindeutiger betroffener Spieler. Zeitreihen sind keine reale Retention. Vor einem vollständigen Erstfreischalt-Audit GM-Pool zurücksetzen.

Tests: test-activities.mjs, test-gear-progression.mjs, test-combat-stats.mjs, test-virtual-players.mjs, test-dungeons.mjs und Browser-Regression. Balancing über representative echte Spielstände und Langzeit-Testspieler bleibt Alpha-Arbeit.

### 2026-12-09 – CP- und Item-Balancing-Befunde (offen)

Socketwerte werden im aktuellen Code direkt in item.v gespeichert und von totals() gelesen; keine zusätzliche pauschale Addition im Itemvergleich. combatPower() berücksichtigt Angriff, HP, Rüstung, Krit und ausgewählte Effekte, aber nicht p.dodge. Die Auslassung ist in einer isolierten Level-600-Fixture reproduziert; der gemeinsame Score beeinflusst auch NPC-Gear-/Enchant-Auswahl. Nicht alle Gemtypen erhöhen jeden Build-Score gleich (Primärattribut, Caps und Rundung). Fix als eigener P1-Vertrag mit allen fünf Gemfamilien, Waffenklassen, Caps, Altbestand, Set-/Mythic-Wechseln sowie vorhergesagter vs. tatsächlich ausgerüsteter CP.

Nicht-VIP-Gear nutzt kwEnemyProfile() mit deterministischem Seed aus Typ/Level/Floor bzw. BossIndex, feste Set-Basen und traitabhängige Setwahl. VIP-Gear hat einen eigenen Encounter-Seed-Pfad. Rarity-Dominanz von Mythic im Nutzerbericht auf Level 600 ist ein Balancing-Befund, noch kein durch Messung isolierter Ursachenbeweis. Für eine Rework-Entscheidung zuerst reproduzierbare Gear-Fixtures und Vergleichswerte über Progressionsstufen erstellen; keine Stat-, Drop-, Rarity- oder Gegner-Gear-Änderungen in diesem P1-Paket.

### CP-Folgekorrektur – implementiert, CI-Abnahme offen

Der gemeinsame Score berücksichtigt jetzt Dodge gegen einen Gegner desselben Levels, begrenzt durch die bestehende 50%-Cap-Regel. Erwarteter eingehender Schaden und effektive Überlebensfähigkeit verwenden dieselbe Trefferwahrscheinlichkeit; sonstige Heuristik und Mythic-Multiplikator unverändert. Kein Eingriff in Kampfmechanik, Statwerte oder Socket-Verbuchung. Isolierte Tests bestätigen exakte CP-Swap-Deltas für alle fünf Gemfamilien in Nah-/Fernkampf, inklusive null direktem Schadenszuwachs bei jeweils nicht relevantem Primärattribut. Die NPC-Auswahl und Rangliste übernehmen die gemeinsame Korrektur. Keine neue Seltenheitsstufe, keine Änderungen der Gear-Budgets. Allgemeines Item-Balancing bleibt ein eigenes Messpaket.
