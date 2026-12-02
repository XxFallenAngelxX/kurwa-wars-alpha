# Portraits, WebP und Asset-Pipeline

Stand: 02.12.2026. Kanonische Grafiken liegen in assets/raw/images/ und assets/portraits/. assets/portrait-index.json ordnet historische Keys physischen Portrait-Dateien zu. assets/raw-index.json ordnet die 234 bestehenden Item-Grafikschlüssel sprechenden Dateinamen unter assets/raw/images/items/ zu. @@LOCAL:...@@ bleibt stabil; keine Foe-IDs, Avatar-Indizes oder Save-Keys für eine Umbenennung ändern.

## Asset Intelligence – Item-Identitäten

Die 327 vorhandenen Item-Katalogeinträge nutzen 234 physische Item-Grafiken. Mehrere Item-Namen können bewusst denselben Sprite verwenden. Der Dateiname verwendet in diesem Fall den ersten Katalognamen; die Zuordnung aller Namen und IDs steht im Audit. Die ursprünglichen Blob-Inhalte wurden unverändert verschoben. Alte @@LOCAL-Schlüssel, Sprite-Indizes und Item-IDs bleiben bestehen. Die Baseline in scripts/fixtures/item-art-baseline.json wird durch npm run check geprüft; neue Items können ergänzt werden, bestehende Identitäten nicht versehentlich umsortiert werden.

Bei einem Bildersatz den semantischen Pfad und alten Key erhalten. Neue Grafiken mit sprechendem Dateinamen hinzufügen; bei Namenskollisionen einen explizit eindeutigen Namen verwenden. Die Registry und Engine werden aus dem Alias-Index gebaut. Unklassifizierte Raw-Grafiken bleiben unangetastet und erscheinen als raw-review im Bericht. Eine Kategorie ist keine automatische visuelle Freigabe.

Bei jedem validierten CI-Lauf entstehen quellbezogene Audit-Artefakte mit Katalogzuordnung, Byte-Größen und Bilddaten zu Decoding, Alpha und Maßen. Lokal: npm run build; node scripts/item-art-audit.mjs > asset-inventory.json; python scripts/audit-art.py > image-audit.json. Die Berichte bleiben außerhalb des Runtime-Caches. Die CI übernimmt die geprüften UASTC-Seiten für den experimentellen Renderer. Der ursprüngliche WebP-Atlas dient weiterhin dem separaten Audit.

## Format und Produktion

WebP ist das bevorzugte Rasterformat für Spielgrafiken (gute Kompression, Alpha möglich). PNG bleibt für PWA-Icons und gegebenenfalls Quellgrafiken. Keine Base64-Bildpakete. Nicht jede Grafik benötigt dasselbe Seitenverhältnis. Bei neuen Portraits/Items quadratische Referenz und konsistente sichtbare Motivfläche bevorzugen; 240×240 ist ein verbreitetes Zielmaß der Einzelbilder, keine Pflicht für Szenen oder Karten. Für Portraits eindeutige beschreibende Dateinamen mit genau einer .webp-Endung, Kleinbuchstaben/Ziffern/Bindestriche. Bei transparenten Motiven Ränder und Alpha prüfen; Szenen dürfen vollständig deckend sein.

Beispiel für lokale Konvertierung mit Pillow (Motiv/Qualität visuell kontrollieren; keine pauschale Rekodierung vorhandener Assets):

```python
from PIL import Image, ImageOps
im = Image.open("source.png").convert("RGBA")
im = ImageOps.contain(im, (240, 240), Image.Resampling.LANCZOS)
canvas = Image.new("RGBA", (240, 240))
canvas.paste(im, ((240-im.width)//2, (240-im.height)//2))
canvas.save("portrait.webp", "WEBP", quality=87, method=6)
```

Dies ist eine Empfehlung für neue Portraits, kein vorhandener automatischer Import aller Texturen. Für full-bleed Szenen das passende Zielseitenverhältnis wählen; nicht unnötig beschneiden oder strecken.

## Atlanten und Spezialgrafiken

| Kategorie | Pfad / Verfahren |
| --- | --- |
| Kanonische Einzelbilder | assets/raw/images/, assets/portraits/; Registry automatisch |
| Achievements | assets/achievements/atlas.webp, 10×10, CSS-Sprite-Positionen, 100 Erfolge |
| VIP-Karten | assets/vip/signature/; einzelne Portraitformat-WebPs, bestehende Kartenlayouts erhalten |
| VIP-Status | assets/vip/icons/; gemeinsamer 6×5-Atlas (96 px pro Tile, 576×480, 29 befüllte Tiles), zusätzliche Standalone-Icons |
| VIP-Szenen | assets/vip/; eigene Backdrops und Nicole-Portrait, separate Runtime-Referenzen |
| Branding | assets/branding/; Import erzeugt Ladebild, Headergrafik, 192/512 PNG-Icons |
| Andere Spezialbilder | assets/activities/, assets/codex/, assets/ui/, assets/icons/; separate Offline-Liste |

Der bestehende Atlas-Generator scripts/build-vip-icons.py liest 29 vorhandene Karten, schneidet einen motivzentrierten Bereich aus, skaliert auf 96×96 und speichert signature-icons.webp mit quality=87/method=6. Zusätzliche Karten können einzelne Icons verwenden, ohne bestehende Atlas-Koordinaten zu verschieben. Nicht alle Bilder sind Teil eines Atlas; keine neue Atlas-Pipeline ohne eigenständige Designentscheidung.

## Einbindung und Prüfung

1. Neue Grafik als kanonische Datei speichern. Bestehende Keys bei Ersatz beibehalten; bei historischen Portrait-Keys portrait-index.json anpassen.
2. Referenz in der zuständigen Content-Datei oder Spezial-Registry hinzufügen; keine unnötigen Duplikate oder alten Produktionskopien behalten.
3. Für VIP-Atlas bei betroffenen Karten python scripts/build-vip-icons.py.
4. npm run build erzeugt assets/registry.js, löst URLs in generated/engine-template.js auf und aktualisiert generated/sw-version.js. npm run check kontrolliert Existenz, Registry, Hashes und Offline-Abdeckung.
5. Optional `python scripts/audit-art.py > art-audit.json` (Pillow). Read-only: Decode, Maße, Alpha, sichtbarer Begrenzungsrahmen, identische SHA-256-Gruppen, fehlende Referenzen und SVG-Fundstellen. Flags für undurchsichtige/nichtquadratische Bilder sind Prüfhinweise, nicht automatisch Platzhalter. Report nicht ungeprüft als Produktionsasset committen.

Die Runtime verwendet einzelne versionierte URLs und den Service Worker. Registry und Offline-Liste werden nicht von Hand bearbeitet. Bei Grafikänderungen gleiche Spielversion, neuer Inhalts-Hash. Vor Veröffentlichung auf Zielgeräten prüfen: Motivgröße, Crop, Transparenz, Lesbarkeit, Decoding, Offline-Verfügbarkeit. Herkunft und Nutzungsrechte separat dokumentieren.

## Item-Atlas-Kandidat (Paket 03)

`assets/atlas-layout-items.json` ist der dauerhafte Slot-Lock. 4×4 Zellen à 256 px, 2 px extrudierte Ränder, maximal 252 px unveränderte Sprite-Kantenlänge. 1024×1024 RGBA entsprechen 4 MiB je dekodierter Seite. Die 234 ursprünglichen Item-Keys bleiben in stabilen Slots; neue Keys werden nur angehängt. Animierte, zu große oder mit Farbprofil/EXIF-Orientierung versehene Bilder bleiben Einzeldateien. Kein Resampling und keine Änderung der Quellen. Lossless WebP; sichtbares RGB und vollständiger Alpha-Kanal werden pro Sprite überprüft. Die Datei-Hashes, Byte-Größen und Fallback-Gründe stehen im generierten Index und Audit. Unveränderte Seiten können lokal anhand des Eingabe-Fingerprints und Ausgabe-Hashes wiederverwendet werden. CI generiert aus einem sauberen Arbeitsverzeichnis. Der Kandidat ist noch nicht im Runtime-Cache oder Pages-Artefakt aktiv.

Lokal nach `npm run build`:

```sh
node scripts/item-art-audit.mjs > asset-inventory.json
python scripts/test-item-atlas.py
python scripts/build-item-atlas.py --inventory asset-inventory.json --output atlas-preview
```

Neue Item-Grafiken: nach Registry-Build und aktualisiertem Inventar einmal den Generator mit `--update-layout` ausführen und den erweiterten Slot-Lock mit dem Content-Commit speichern. CI verweigert ungeklärte neue oder verschwundene Keys, damit bestehende Slots nicht stillschweigend neu sortiert werden. Die generierten Preview-Dateien nicht in den Quellbaum committen. Eine spätere Runtime-Aktivierung hängt von tatsächlichen Größen- und Rendering-Messungen ab.
