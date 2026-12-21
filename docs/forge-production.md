# Schmiede und Materialproduktion

Die Schmiede öffnet über den Button in der Kristallmine ab Level 50. Sie verwendet die bestehenden Materialstapel in Rucksack und Lager, einschließlich Sperren, Stapelgrenze und Auto-Einlagern. Bestehende Beutequellen bleiben für die frühe Progression erhalten; neue Erze bleiben minenexklusiv und Barren werden ausschließlich hergestellt.

Die Mengen, Gebühren und Zeiten sind Spielwerte. Die Prozessketten unterscheiden Schmelzen, Raffinieren, Elektrolyse, Legieren und mechanische beziehungsweise organische Aufbereitung; sie sind keine industrielle Betriebsanleitung.

| Ziel | Produktionskette |
| --- | --- |
| Schrauben & Muttern | Kohle → Koks; Eisenerz + Koks → Eisen; Eisen + Koks → Stahl; Stahl → Schrauben & Muttern |
| Kabel | Kupfererz → Kupfer; Naturlatex + Schwefel → Gummi; Kupfer + Gummi → Kabel |
| Elektronikbauteile | Zinnerz → Zinn → Lötzinn; Quarz → Glas und Silizium; Kabel + Lötzinn + Silizium + Glas → Elektronik |
| Präzisionsteile | Kupfer + Zinn → Bronze; Stahl + Bronze + Motoröl → Präzisionsteile |
| Leichte Präzisionsteile | Bauxit → Tonerde → Aluminium; Kupfer + Zink → Messing; Aluminium + Messing + Motoröl → Präzisionsteile |
| Panzertape | Pflanzenfasern → Gewebe; Naturharz → Klebstoff; Gewebe + Klebstoff → Tape |
| Motoröl | Altöl → Basisöl; Basisöl + Öladditive → Motoröl |
| Metallschrott | Eisen → zugeschnittene Metallreste |

Pflanzliche Ausgangsstoffe, Schwefel, gesammeltes Altöl und Öladditive sind im Reiter **Rohstoffe** gegen Gold erhältlich. Erze, Kohle und fertige Barren können dort nicht gekauft werden. Die Rezeptdaten stehen in `forge-model.js`; alle acht bisherigen Handwerksmaterialien sind herstellbar. Edelsteine behalten ihre eigene Werkbank.

Es gibt einen Werkbankauftrag mit 1–99 Durchläufen. Zutaten und Gebühren werden beim Start atomar abgebucht. Die feste Endzeit liegt im Profil unter `forge`; die Arbeit läuft offline weiter. Die Abholung erfolgt genau einmal. Bei vollem Lager oder einem fehlgeschlagenen Speichervorgang werden Teilbuchungen vollständig zurückgerollt und die fertige Arbeit bleibt erhalten. Kein paralleler zweiter Auftrag und keine automatische Auszahlung bei einem Reload.

Prüfungen: `npm run test:forge`, `npm run test:forge-browser`, `npm run test:mine`, `npm run test:mine-production`, `npm run build`, `npm run check`. Der Browser-Test unterstützt `KW_TEST_PORT` (in Cloud einen freien Port wie 3002 wählen), `CHROME_PATH` und optional `KW_FORGE_SCREENSHOT_DIR`.

## Materialgrafiken und Aktualisierungskosten

Die 22 neuen Materialien verwenden eigenständige transparente WebP-Grafiken mit 240×240 Pixeln. Die generierte Bildquelle liegt unter `art-source/forge-materials.png`; `python scripts/import-forge-art.py` importiert die festen Zellen reproduzierbar. Die große Quelle wird weder ins Pages-Artefakt noch in den Offline-Pflichtcache übernommen. SVG-Platzhalter werden nicht mehr ausgeliefert.

Die Schmiede erfasst entsperrte Materialstapel einmal pro Aktualisierung in einer flüchtigen Bestandstabelle. Die Tabelle wird zwischen Aktionen nicht wiederverwendet; Sperren, Einlagern, Abholen und Verbrauch bleiben sofort wirksam. Unveränderte Texte, Klassen und Buttonzustände werden nicht erneut geschrieben. Im Hintergrund pausiert die Anzeigeaktualisierung; die gespeicherten Produktionszeiten laufen weiter.

Die Minenkarte aktualisiert sichtbare Kacheln anhand ihrer stabilen Knoten-ID. Bilder, Fokus und laufende SVG-Animationen bleiben dabei bestehen; nur neue beziehungsweise verlassene Knoten werden eingefügt oder entfernt. Bewegungsmöglichkeiten werden für die direkten Nachbarn statt für jede Kachel des Kartenausschnitts geprüft. Browserregressionen überprüfen die DOM-Identität, begrenzte Bewegungsprüfungen und weiterhin einen großen Spielstand mit 50.000 entfernten Knoten.
