# Afterworld – technische Nacharbeiten

Nicht Teil des aktuellen Offline-Alpha-Migrationsumfangs. Kein Server vorausgesetzt; keine Netzwerkabhängigkeit für Spielstände, Rendering oder Texture-Streaming hinzufügen.

- Native Android-WebView/Steam-Wrapper: GPU-Treiber-, WASM-, CSP- und Secure-Context-Kompatibilität auf realen Geräten; Context-Loss bei Suspend/Resume; Speicher- und Akkumessungen.
- Optionaler nativer Renderer erst nach Vergleich WebGL2/WebGPU; kein paralleler Engine-Rewrite.
- Asset-Kategorien außer Item-Sprites vollständig klassifizieren, Artwork-Herkunft/Nutzungsrechte und reproduzierbare Comic-Artwork-Produktion dokumentieren.
- GPU-Qualität: Alpha, Farbraum, Premultiplication, Block-Kompressionsartefakte, hochauflösende Tooltips, VIP-Szenen; tatsächliche Draw-Call-/Frame-Time-/RAM-Messung.
- Serverarchitektur später separat entwerfen: Authentifizierung, Datenmodell, autoritative Spiellogik, lokale/Online-Spielstandmigration, Synchronisation, Konfliktlösung, Anti-Cheat, Datenschutz, Betriebskosten; bis dahin keine Serverabhängigkeit oder Änderung des Save-Schemas.
- CI: Dependency-Pins, Lizenzhinweise, Buildzeit und Artefaktgröße überwachen; Produktionsasset- und Debug-/Preview-Artefakte trennen.

Die plattformübergreifende Abnahme verfolgt Paket 06. Der [Integrationsstand](asset-pipeline-2.md) dokumentiert GPU-, Canvas-2D- und Cache-Regressionen sowie ausstehende Hardwaremessungen.

- Vor Entfernen von Item-WebP aus dem Runtime-Artefakt: vollständiger Verbraucheraudit (direkte URLs, dynamische itemArt()/sprites[]-Aufrufe, Material-Fallback), visuelle Parität aller Oberflächen, vollständiger Offline-Start und Kontextwiederherstellung ohne Netzwerk. Diese Abnahme ist Teil der aktuellen Migration, nicht vom späteren Server abhängig.
