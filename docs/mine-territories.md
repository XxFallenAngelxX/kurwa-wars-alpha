# Minenkarte: Kontrolle und Stadtgebiete

Die Karte zeigt gesicherte Stollen mit einem Haken, eigene Lager mit einer grünen Flagge, feindliche oder besetzte Posten mit roten Markierungen und angegriffene Lager in Gold. Nicht betretene Wege haben gestrichelte Verbindungen. Die aufklappbare Legende erklärt die Zeichen; Knotendetails nennen den Zustand auch als Text.

Um sichtbare Lager und feindliche Posten liegt ein farbiger Kontrollbereich. Diese lokalen Bereiche markieren den Zustand des Stützpunkts; sie verleihen keinen zusätzlichen Förderbonus.

Seltene, deterministisch aus dem Minen-Seed erzeugte Stadtgebiete besitzen eine größere Stadtsilhouette und eine leicht langsamere Parallax-Bewegung hinter den Knoten. Drei feindliche Fraktionen unterscheiden sich durch Farbe und Namen: Schattenzitadelle, Glutmetropole und Kristallfestung. Die Mechanik bleibt für alle drei identisch:

- Rohstoffbeute beim manuellen Abbau ×2; Kristalle/Edelsteine werden dadurch nicht verdoppelt.
- Rohstoffförderung dort errichteter Lager ×1,35, einschließlich Offline-Zeiträumen und Speicherkapazität.
- Begegnungen erhalten den bestehenden zusätzlichen Schwierigkeitsfaktor von 0,25.

Ein sicheres eigenes Lager im Stadtgebiet macht den Bereich blaugrün, sofern keine bekannten feindlichen oder angegriffenen Stützpunkte verbleiben. Gemischte Kontrolle oder ein angegriffenes Lager wird gold dargestellt. Ohne eigenes Lager gilt die Fraktionsfarbe. Kontrolle wird aus den höchstens 16 Knoten des Gebiets abgeleitet und nicht separat gespeichert. Ein Farbwechsel gewährt keine zweite Beute und verändert keine laufenden Aufträge.

Die Stadtsilhouette ist eine Hintergrundebene; Kämpfe und Eroberung erfolgen über die verbundenen Knoten und bestehenden Außenposten, nicht per Teleport zur Grafik. Noch nicht erkundete Bereiche werden nicht automatisch offengelegt. Bereits migrierte alte Vorkommen behalten ihre ursprünglichen Werte. Die Einstellung für reduzierte Bewegung schaltet die Parallax-Bewegung und die animierte Strömung ab.

Grafiken: Das Einsammeln verwendet `kw_mine_collect.webp`. Alle acht bisherigen Bauteilmaterialien und acht Minenerze sind wie die 22 neuen Schmiedematerialien transparent. Die Quelldateien liegen außerhalb des veröffentlichten Spiels unter `art-source/`; `python scripts/import-forge-art.py` importiert sie reproduzierbar.

Validierung: `npm run test:mine-production` prüft Beute, Förderrate, Zeitfortschritt und Kampffaktor in einem echten generierten Stadtgebiet. `npm run test:mine-territory-browser` prüft Kontrollwechsel, Hintergrundebenen, Parallax, Bewegungsreduktion, Materialtransparenz, Einsammelgrafik und mobile Darstellung. Der normale Minen-Browsertest prüft weiterhin Reisen, Kämpfe, Abholung und Offline-Neustarts.
