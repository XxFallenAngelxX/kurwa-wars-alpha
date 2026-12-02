# Asset Pipeline 2.0 – Integrationsstand

Spielversion 0.6.2 Alpha, ausschließlich main. Keine Gameplay-, Audio- oder Save-Migration.

- Paket 01: Validierter Actions-Direktdeploy; erfolgreich abgenommen in Run 46898238331 (90a31d3).
- Paket 02: Item-Asset-Identitäten, semantische Pfade und automatisch erzeugte Audits. 327 Katalogeinträge, 234 Item-Quellgrafiken. Andere Raw-Dateien bleiben bis zur gesicherten Kategorisierung erhalten. Erfolgreich abgenommen in Run 46899414859 (630ab9a).
- Paket 03: Item-Atlas-Kandidat mit stabilen 4×4-Slots, pixelgetreuer WebP-Kodierung, Hash-/Alpha-/RGB-Prüfungen und Byte-/RAM-Audit. Erfolgreich abgenommen in Run 46911014589 (67239d7). Lossless: 12.56 MB statt 3.69 MB Originale; nicht für Produktivbetrieb aktiviert.
- Paket 04a: WebGL2-Sprite-Backend und isolierte Online-KTX2-Preview mit echten Item-Sprites. Native BC7/ASTC/ETC2/RGBA-Pilotdateien aus einer UASTC-Quelle, keine Änderung der Spiel-UI oder des Offline-Caches. Erfolgreich abgenommen in Run 46919521574 (a31d979). Paket 04b: lokaler WASM-Transcoder mit fest versionierter Toolchain, offline gecachte UASTC-Pilotseite und experimenteller Inventarpfad (?gpu=1) für geeignete normale Slots. Erster Lauf 46921063859: WASM-Build, bisherige Tests und nativer GPU-Pilot erfolgreich; Inventar-Test blockiert (frischer Kontext ohne Profil, Held-Navigation gesperrt). Korrektur nutzt echte Profilerstellung und prüft Slot-Layering. Erneute CI-Abnahme erforderlich. Vollständige Atlas-Gruppierung, Multi-Page-Batching und weitere Oberflächen nach Qualität/Performance-Tests.
- Paket 05: Core/Background/Optional-Cache; Audio-Inhalte unverändert.
- Paket 06: Performance- und Regressionsabnahme.

Verbindlich: bestehende Schlüssel, Item-IDs, Sprite-Indizes, Save-Schemata und Bildinhalte erhalten. Pro Integrationspaket ein aussagekräftiger Commit, keine Versionsbump-Automatik. Audit-Reports werden pro erfolgreichem Build anhand des tatsächlichen Quell-SHA erzeugt, nicht als alte statische Zahlen ausgegeben.

### Vollständiger GPU-Atlas-Kandidat

Die auflösungsgruppierte Slot-Liste deckt 234 Grafiken für 327 Katalogeinträge ab. Der Generator erzeugt 18 Seiten einschließlich der 256px-Grafiken. Der Build in Run 46928626309 kodierte 7.547.939 Byte UASTC bei 3.689.704 Byte Original-WebP. Die RGBA-Flächen ergeben 44.067.456 Byte und die Blockformate 11.016.864 Byte. Die größte RGBA-Seite belegt 4.326.400 Byte. Pixelparität ist für das Packen vor der verlustbehafteten Kodierung geprüft.

### Multi-Page-Runtime

Der Offline-Build übernimmt die 18 geprüften Seiten. Aktive Dialoge und sichtbare Itemgrafiken bestimmen die Ladepriorität. Eine aktive, zeitbegrenzte Worker-Anfrage dekodiert jeweils eine Seite. Der Worker bleibt für weitere Aufträge bis zu drei Sekunden verfügbar. Der gemeinsame SpriteDevice lädt eine Seite pro Kontext höchstens einmal, solange sie resident bleibt. Zugriff aktualisiert die LRU-Reihenfolge. Aktuell benötigte Seiten sind gepinnt. Das Texturbudget beträgt 16 MiB für Blockformate oder 48 MiB für RGBA. Ungenutzte GPU-Seiten werden nach 30 Sekunden freigegeben. Bei Kontextverlust verwirft der Renderer die GPU-Handles und baut aktuell benötigte Seiten nach der Wiederherstellung wieder auf.

Normale Rucksackplätze nutzen einen direkten Batch je benötigter Seite. Andere Bildflächen verwenden aus demselben GPU-Kontext gezeichnete Ausschnitte und behalten ihre ursprünglichen DOM-Elemente. So bleiben Bildfilter, CSS-Animationen, Slotrahmen, Itemlevel und Klickziele am jeweiligen Element. Der Renderer begrenzt die PNG-/Pixelcache-Zielgröße auf 16 MiB und hält URLs für aktive Bilder verfügbar. Der experimentelle Multi-Page-Build wurde in [Run 46939944912](https://github.com/XxFallenAngelxX/kurwa-wars-alpha/actions/runs/46939944912) veröffentlicht. Quell-SHA `7888e6e`, Release `a1923f6a48e7866be1bb` und alle 18 Seiten wurden direkt auf Pages geprüft.

| Quellpfad | Geprüfte Verwendung |
| --- | --- |
| `slot()` | Rucksack, Ausrüstung, Altbestand, Händler, Lagerhalle, Verwertung und Setteile |
| `kwItemHead()`, `inventoryQuantityView()` | Itemdetails, Vergleich, Händlerdetails, Mengenwahl beim Verkauf oder Einlagern |
| `kwLootEntries()`, `kwLootReveal()`, `kwInspectLoot()` | Kampfbeute, Karten und Beuteinspektion |
| `codexView()`, `codexDetail()` | Itemliste und Detail, einschließlich CSS-Filter für unentdeckte Einträge |
| `fightView()` | CSS-Projektil, wenn die prozeduralen Kampfanimationen des Hosts ausfallen |
| `pfView()` | Aufgedeckte Items über `sprites[]` |
| `shrineView()`, `enchantOpen47()`, `enchantPick47()` | Verwertungsjobs, Verzauberungsliste und Detail |
| `kwRankGearMarkup()` | Ranglisten- und Arena-Inspektion |
| `materialArt()` | Atlas-Item als Ersatz für fehlendes Materialbild bei allen Materialverbrauchern |

Die Badge-Zugriffe auf `sprites[]` wählen Badge-Art. Portraits, Rahmen, Spezialgrafiken und prozedurale Host-Kampfeffekte nutzen ihre eigenen Pfade. Die Browser-Regression prüft sichtbare Pixel für alle 234 Atlas-Sprites sowie die konkreten Oberflächen. SwiftShader liefert Software-Rendering und kann Messungen auf echter Hardware nicht ersetzen. Farb-, Alpha-, Framezeit- und Geräteabnahme bleiben offen.

### Item-Auslieferung aus KTX2

Ein Build mit vollständigem Atlas verwendet die KTX2-Quelle standardmäßig. Solange ein Ausschnitt lädt, reserviert ein transparenter Platzhalter die ursprünglichen Bildmaße. Ohne WebGL2 oder während eines Kontextverlusts transkodiert derselbe Worker nach RGBA32. Canvas 2D schneidet die Itemgrafik aus und übergibt sie an das vorhandene Bildelement. Die erzeugten Bild-URLs sind flüchtig. Das Pages-Staging prüft die Quell-Hashes und entfernt genau die 234 zugeordneten WebP-Dateien aus der Kopie. Die kanonischen Produktionsquellen bleiben im Repository. Lokale Builds ohne generierte Atlas-Artefakte verwenden die Einzelbilder.

Der lokale Desktop-Test deaktiviert WebGL2 vor der Spielinitialisierung und prüft tatsächliche RGBA-Pixel, die gespeicherte Item-ID und null Anfragen auf Item-WebP nach der Offline-Neuladung. Die mobile GPU-Regression prüft einen sichtbaren Canvas-2D-Ausschnitt während des Kontextverlusts sowie den Wiederaufbau des direkten Rucksack-Batches.

[Run 46941132596](https://github.com/XxFallenAngelxX/kurwa-wars-alpha/actions/runs/46941132596) veröffentlichte Commit `04b375c`, Release `a81d18bd53ac498eabda`. Live bestätigt wurden 692 Offline-Pfade, keine Item-WebP im Manifest, HTTP 404 für ein ehemaliges Item-WebP und HTTP 200 für dessen KTX2-Kategorie.

### Paket 05 – Texture Streaming und Cache

Der Offline-Build erzeugt Core-, Background- und Optional-Manifeste. Der Service Worker priorisiert die Shell und den Transcoder. Die vollständige Installation verlangt Core, Background einschließlich aller KTX2-Seiten sowie die aktive Audiobank. Die separate Vorschau und optionale Forge-Kulissen werden beim Abruf gecacht. Inhaltshashes erlauben die Wiederverwendung unveränderter Dateien. Gleichzeitige Abrufe desselben Cache-Eintrags teilen sich einen Download. Ein abgebrochener Installationsversuch behält verifizierte Downloads und lässt den bisherigen Release aktiv.

KTX2-URLs enthalten den Content-Hash der konkreten Seite. Ein Browser-Tab mit verzögerter Aktualisierung kann die vorige Seitenversion aus dem Cache nutzen. Beim nächsten Übergang werden ältere KTX2-Versionen bereinigt. Bei einem beschädigten Eintrag prüft der Worker den Hash und ersetzt ihn bei verfügbarer Verbindung. Der Chromium-Test prüft die Freigabe und erneute Nutzung der Rucksack-Texturen offline. Die Cache-Regression prüft Prioritäten, parallele Abrufe, beschädigte Seiten und versionsgenaue Abrufe beider Releases während eines Übergangs.
