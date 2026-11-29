# Projektaudit zum Content Freeze

## Bereinigte Befunde

| Befund | Umsetzung |
| --- | --- |
| Windows-Git verwendete systemweit `core.autocrlf=true`. Textdateien im Arbeitsbaum hatten LF, CRLF und gemischte Zeilenenden. | `.gitattributes` legt LF für Text fest. Bild- und Audioformate sind als Binärdateien markiert. |
| Kampfrahmen, Porträtgrößen und Bildzuschnitt wurden von mehreren Stylesheets überschrieben. Dialoge, Dembe und VIP-Karten konnten die Porträts verschieben oder verkleinern. | Ein gemeinsames Kampf-Layout hält beide Porträts quadratisch und auf einer Höhe. Dialoge haben feste Slots. Dembe erscheint als Leibwächter mit eigener Porträtkarte neben Reddington und VIP-Karten erscheinen mittig über dem Kampf. |
| Beutekarten änderten je nach Beuteanzahl und Bildschirmhöhe Höhe, Breite und sichtbaren Text. | Abgerundete Karten haben eine einheitliche Höhe und ein responsives Raster. Auf Mobilgeräten bleibt die Kampfansicht fest im Display. Chat und Kampfprotokoll lassen sich in ihren Listen per Wischgeste bedienen. Im Querformat steht das Protokoll neben den Porträts. |
| Canvas-Auren zeichneten eckige Rahmen über runde Porträts. Dembes Dauerverbindung überlagerte Name und LP. | Der Canvas übernimmt den Radius des Porträts. Funken und Flammen folgen der Kontur. Beim Ruf hebt ein kurzer Effekt Dembes Eintritt hervor. Die Zeichenfläche bleibt innerhalb von Arena und sichtbarem Spielbereich. |
| Drei Wiedergabepfade, zwei optionale Soundbank-Manifeste und eine separate Offline-Dateiliste erschwerten die Kontrolle. | Ein Mixer und eine gemeinsame Soundbank geben Browser und Service Worker dieselbe Auswahl. Details stehen in [Audio-Audit](audio-audit.md). |
| Zwei alte Codex-Testseiten duplizierten Browsercode. Sieben Dateien im Legacy-Backup belegten rund 27 MiB. | Alte Kopien aus dem veröffentlichten Projektbaum entfernt. Sie bleiben in der Git-Historie verfügbar. Die automatisierten Codex-Tests bleiben Teil der Validierung. |

## Release-relevante Restbefunde

- Die Engine wird in Manifest-Reihenfolge als klassische Skripte mit gemeinsamem Scope zusammengesetzt. Ein Modulumbau würde den Ladepfad und die gegenseitigen Abhängigkeiten verändern. Der Audit behandelt ihn als Arbeit nach dem Release.
- Der Browser rendert Snapshots aus einem unsichtbaren Engine-Iframe. Aufwendige Kampfansichten können damit weiterhin komplette DOM-Teile ersetzen. Die Überarbeitung konzentriert sich auf die Stabilität der sichtbaren Rahmen, Karten und Effekte.
- Das Audioarchiv enthält weiterhin die ursprünglichen Quellen und Lizenzdateien. Die ausgelieferte Soundbank verweist auf die kuratierten Samples.

## Systemintegrität und Asset-Cleanup

- Nur das aktuelle Speicherformat wird geladen; vorhandene ungültige Daten werden nicht durch fresh() ersetzt. Unveränderte Daten werden nicht erneut geschrieben, ein erkannter neuerer Speicherstand eines anderen Tabs wird nicht überschrieben.
- Grafik-Packs, Base64-Resolver, Repacking und doppelte Originale der normierten Porträts sind aus dem Produktionsbaum entfernt. Der Build erzeugt ein einziges Verzeichnis kanonischer Einzeldateien und verwendet es für den Offline-Cache.
- Die Aktionsvalidierung baut weiterhin die Live-Control-Zuordnung auf, erzeugt aber keine zusätzliche geklonte DOM-Ansicht. Die bestehende Iframe-Bridge bleibt bewusst erhalten; eine vollständige Ein-DOM-Umstellung erfordert separate Browser-Regressionstests.
