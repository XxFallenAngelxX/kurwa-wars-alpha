# Afterworld – technische Nacharbeiten

Nicht Teil des aktuellen Offline-Alpha-Migrationsumfangs. Kein Server vorausgesetzt; keine Netzwerkabhängigkeit für Spielstände, Rendering oder Texture-Streaming hinzufügen.

- Native Android-WebView/Steam-Wrapper: GPU-Treiber-, WASM-, CSP- und Secure-Context-Kompatibilität auf realen Geräten; Context-Loss bei Suspend/Resume; Speicher- und Akkumessungen.
- Optionaler nativer Renderer erst nach Vergleich WebGL2/WebGPU; kein paralleler Engine-Rewrite.
- Asset-Kategorien außer Item-Sprites vollständig klassifizieren, Artwork-Herkunft/Nutzungsrechte und reproduzierbare Comic-Artwork-Produktion dokumentieren.
- GPU-Qualität und Performance auf Zielgeräten: ASTC/ETC2 auf realen Mobilgeräten, vollständige Spielframes, Langzeit-RSS, physischer VRAM und Akkubelastung. Browser-Mikrobenchmark und BC7/RGBA-Qualitätsmessung stehen im [Integrationsstand](asset-pipeline-2.md).
- Serverarchitektur später separat entwerfen: Authentifizierung, Datenmodell, autoritative Spiellogik, lokale/Online-Spielstandmigration, Synchronisation, Konfliktlösung, Anti-Cheat, Datenschutz, Betriebskosten; bis dahin keine Serverabhängigkeit oder Änderung des Save-Schemas.
- CI: Dependency-Pins, Lizenzhinweise, Buildzeit und Artefaktgröße überwachen; Produktionsasset- und Debug-/Preview-Artefakte trennen.

Die plattformübergreifende Abnahme verfolgt Paket 06. Der [Integrationsstand](asset-pipeline-2.md) dokumentiert GPU-, Canvas-2D- und Cache-Regressionen sowie ausstehende Hardwaremessungen.

- GitHub meldet für `actions/checkout@v4`, `actions/setup-node@v4` und `actions/upload-artifact@v4` die erzwungene Umstellung ihrer Node-20-Action-Runtime auf Node 24. Action-Versionen in einer eigenen Pipeline-Wartung prüfen. [CI-Hinweis in Run 46944681028](https://github.com/XxFallenAngelxX/kurwa-wars-alpha/actions/runs/46944681028)
- Beim Live-Kaltstart wurde vor dem Offline-Download kurz „Programmdateien 16/15 geladen“ angezeigt. Die angezeigte Gesamtzahl der Boot-Skripte aus den tatsächlichen Tags ableiten.

- Vor Entfernen von Item-WebP aus dem Runtime-Artefakt: vollständiger Verbraucheraudit (direkte URLs, dynamische itemArt()/sprites[]-Aufrufe, Material-Fallback), visuelle Parität aller Oberflächen, vollständiger Offline-Start und Kontextwiederherstellung ohne Netzwerk. Diese Abnahme ist Teil der aktuellen Migration, nicht vom späteren Server abhängig.
