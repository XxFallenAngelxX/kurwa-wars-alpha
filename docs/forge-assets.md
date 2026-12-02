# Optionale Reisegrafik von Arcade UI Forge

Stand 02.12.2026. src/host/forge-assets.js kann ein optionales assets/forge/manifest.json (version:1, scenes) laden. Sechs Szenenschlüssel: night_city, forest, sunset_mountains, desert, winter, tropical_beach. Der Loader teilt eine Fetch-Anfrage und liefert bei fehlendem Manifest keine Ebenen; reguläre Reisegrafiken bleiben verfügbar. Im geprüften Produktionsbaum ist das Forge-Manifest nicht enthalten. Daher ist es kein verpflichtender Bestandteil des veröffentlichten Spiels.

Bei späterer Integration die tatsächliche Layer-Struktur des Manifests verwenden, Referenzen und Rechte überprüfen. Die aktuelle Offline-Dateiliste nimmt assets/forge nicht automatisch auf; eine Offline-Garantie für zusätzliche Ebenen erfordert eigene geprüfte Einbindung. Audio läuft über die zentrale aktive Soundbank.

Test: node scripts/test-forge-assets.mjs (synthetisches Manifest, sechs Szenen, optionale lokale Dateiexistenz). Credit für das optionale Overlay: Arcade UI Forge (arcadeuiforge.itch.io); Nutzungsbedingungen des tatsächlich verwendeten Pakets separat prüfen.
