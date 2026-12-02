# Asset Pipeline 2.0 – Integrationsstand

Spielversion 0.6.2 Alpha, ausschließlich main. Keine Gameplay-, Audio- oder Save-Migration.

- Paket 01: Validierter Actions-Direktdeploy; erfolgreich abgenommen in Run 46898238331 (90a31d3).
- Paket 02: Item-Asset-Identitäten, semantische Pfade und automatisch erzeugte Audits. 327 Katalogeinträge, 234 Item-Quellgrafiken. Andere Raw-Dateien bleiben bis zur gesicherten Kategorisierung erhalten. CI-Abnahme dieses Pakets erforderlich.
- Paket 03: Deterministische Atlas-Erzeugung mit stabilen Positionen, Qualitäts- und Speicherbenchmarks.
- Paket 04: Gemeinsamer Sprite-Renderer; alle Item-Oberflächen und Kampf-FX prüfen.
- Paket 05: Core/Background/Optional-Cache; Audio-Inhalte unverändert.
- Paket 06: Performance- und Regressionsabnahme.

Verbindlich: bestehende Schlüssel, Item-IDs, Sprite-Indizes, Save-Schemata und Bildinhalte erhalten. Pro Integrationspaket ein aussagekräftiger Commit, keine Versionsbump-Automatik. Audit-Reports werden pro erfolgreichem Build anhand des tatsächlichen Quell-SHA erzeugt, nicht als alte statische Zahlen ausgegeben.
