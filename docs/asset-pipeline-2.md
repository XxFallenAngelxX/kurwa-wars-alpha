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

Die auflösungsgruppierte Slot-Liste deckt alle 234 Item-Grafiken ab. Der isolierte Kandidat erzeugt 18 Seiten (einschließlich der zuvor zu großen 256px-Grafiken). Lokal auf den Originaldateien aus dem veröffentlichten Artefakt 67239d7 zweimal geprüft: vollständige SHA-1-Blob-Parität, unveränderte RGBA-Pixel, identische Index-Metadaten. Die vollständige UASTC-Kodierung und Qualitäts-/Runtime-Abnahme erfolgen separat in CI. Die Einseiten-Inventarregression muss zuerst grün sein. Keine WebP-Quellen oder Runtime-Pfade entfernt.
