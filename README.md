# KURVFLICT – Modular Browser Alpha

## Starten und entwickeln (Node.js 18+)

```sh
npm run dev
```

- Spieler: http://127.0.0.1:8080/
- GM: http://127.0.0.1:8080/gm.html
- Live Spieler: https://xxfallenangelxx.github.io/kurwa-wars-alpha/
- Live GM: https://xxfallenangelxx.github.io/kurwa-wars-alpha/gm.html

Keine npm-Pakete und kein Build-Server nötig. Der Dev-Server baut den Engine-HTML-String bei jeder Anforderung aus den lesbaren Quellen neu. Browser neu laden, um Änderungen zu sehen.

## Struktur

| Pfad | Aufgabe |
|---|---|
| index.html / gm.html | Separate kurze Startseiten, gemeinsamer Spielkern |
| src/engine/core/ | Grundsysteme, Inhalte, Items, Spielstände, Kampf, HQ, Expeditionen |
| src/engine/features/ | Quests, Lokalisierung, Chat, Loot, Tutorial, Placement |
| src/engine/frame.html / manifest.json | Exakte Reihenfolge der Engine-Script- und CSS-Blöcke |
| src/host/ | Browser-Bridge, Audio, GM-Zugang, Eingabe/Oberfläche, Desktop |
| src/styles/ | UI-Stylesheets |
| assets/packs/ | Bestehende, unveränderte Laufzeit-Asset-Pakete |
| assets/icons/ | App- und Startbildschirm-Icons in 192 und 512 Pixeln |
| assets/audio/ | Separates Audio-Datenpaket |
| assets/raw/ | Einzelne bearbeitbare Bild-/Audio-Dateien nach Unpack |
| generated/engine-template.js | Generiertes Laufzeit-Bundle, nicht manuell bearbeiten |
| world-layout.js | Veröffentlichtes Layout für alle Spieler |
| scripts/ | Build, Checks, Dev-Server, Asset-Tools |
| backup/legacy-root/ | Archivierte Dateien aus der alten Projektwurzel; nicht Teil der aktuellen Laufzeit |

In der Projektwurzel bleiben die Einstiegspunkte `index.html` und `gm.html`, das Web-App-Manifest und der Service Worker. `world-layout.js` bleibt dort, weil die GM-Veröffentlichung diesen Pfad verwendet. `.nojekyll` gehört für GitHub Pages in das veröffentlichte Wurzelverzeichnis; `.gitignore`, `package.json` und `README.md` sind Projektdateien.

## Assets einzeln bearbeiten

```sh
npm run assets:unpack
```

Entpackt die bestehenden Pakete verlustfrei in echte WebP-/Audio-Dateien unter assets/raw. Bereits entpackte/bearbeitete Dateien werden nicht überschrieben. Die Zuordnung zu den alten IDs steht in assets/raw/manifest.json. Nach Medienänderungen:

```sh
npm run assets:pack
npm run check
```

Die aktuellen Startseiten laden die Pakete aus `assets/packs/`. Die früheren Kopien aus der Projektwurzel liegen unter `backup/legacy-root/` und werden beim Packen nicht mehr aktualisiert. Alte Installationen, die noch die früheren Pfade benötigen, müssen auf die aktuelle Version wechseln. Die Assets im Manifest behalten ihre ursprünglichen IDs; die Extraktion verändert keine Bilddaten.

## Offline und Installation

Die veröffentlichte HTTPS-Seite kann in unterstützten Browsern als Web-App installiert werden. Das Spiel zunächst online öffnen, das Laden abwarten und einmal neu laden, damit der Service Worker die Startdateien erfassen kann. Beim Installieren des Service Workers werden die zwei Musikstücke, die Level-Stimmen und die verwendeten Soundeffekte für Offline-Nutzung heruntergeladen. Schlägt ein einzelner Download fehl oder räumt der Browser den Speicher auf, muss die Datei erneut online geladen werden. Die Audiowiedergabe muss nach Browser-Vorgabe durch eine Nutzeraktion aktiviert werden.

`npm run test:offline-audio` prüft die gespeicherten Audiodateien sowie vollständige und partielle Offline-Antworten. Ein Android-Store-Paket oder ein eigenständiger Steam-Build wird dadurch noch nicht erstellt. Lokale Spielstände sind an Browser und Origin gebunden und werden nicht automatisch zwischen Plattformen übertragen.

## Source-Code ändern und veröffentlichen

Die Engine verwendet bewusst klassische Scripts mit gemeinsamem globalem Scope. Die Manifest-Reihenfolge und die bisherigen Script-Grenzen bleiben erhalten; kein ungeprüfter ES-Modul-Umbau. Dadurch bleiben Hoisting, überschreibende Feature-Patches und Save-Keys erhalten. Einheiten innerhalb eines ursprünglichen Script-Blocks werden beim Build exakt zusammengefügt. Änderungen in src/host werden direkt geladen.

```sh
npm run build
npm run check
```

Der Build erzeugt auch `generated/sw-version.js` aus den Laufzeitdateien. Diese Datei zusammen mit den übrigen Änderungen einchecken: Bei neuer Version aktualisiert sich der Service Worker; offene Spieltabs laden nach einem sicheren Zeitpunkt neu. Ein laufender Kampf oder ein offener Dialog wird zunächst nicht unterbrochen. Nach der erstmaligen Einführung dieser Aktualisierungslogik muss ein bereits seit vorher geöffnetes Spiel gegebenenfalls einmal manuell neu geladen werden.

In GitHub Desktop Quelländerungen und generiertes Bundle gemeinsam committen und auf main pushen. GitHub Pages veröffentlicht weiterhin die Projektwurzel; der Build ist bereits eingecheckt. Bei reinem Placement-Update reicht die Änderung an world-layout.js. Normale Spielstände und GM-Entwürfe bleiben im lokalen Browser getrennt. Der GM-Modus ist ein lokaler Testmodus, keine serverseitige Authentifizierung.

## Bisherige Hosting- und Alpha-Hinweise

# KURVFLICT – Browser Alpha v0.52

## GitHub Desktop + GitHub Pages
1. ZIP komplett entpacken. Ordner `kurwa-wars-alpha` in GitHub Desktop ziehen (File > Add local repository). Das Git-Repository ist bereits initialisiert und hat einen ersten Commit.
2. Publish repository: Name `kurwa-wars-alpha`. Für kostenloses GitHub Pages auf GitHub Free muss das Repository öffentlich sein (Keep this code private deaktivieren). Wenn privat gewünscht: stattdessen Cloudflare Pages Git-Integration nutzen.
3. Auf GitHub: Repository > Settings > Pages > Build and deployment > Source: Deploy from a branch > main / (root) > Save. Die dort angezeigte URL teilen, sobald der Build erfolgreich ist.
4. Spätere Updates: Dateien im gleichen Repo ersetzen, Commit und Push in GitHub Desktop. Bei Änderungen an den Spieldateien die CACHE-Version in sw.js erhöhen.

## Cloudflare Pages (privates Repo möglich)
Workers & Pages > Create application > Pages > Connect to Git; dieses Repo auswählen. Framework preset: None; Build command leer; Build output directory: / (Projektwurzel). Die erzeugte pages.dev-URL teilen. Alternativ separate Web-Upload-ZIP über Direct Upload veröffentlichen; Direct Upload und Git-Integration sind unterschiedliche Projekttypen.

## Lokal testen
Ordner in VS Code Insiders öffnen. Terminal: `python -m http.server 8080 --bind 127.0.0.1` (Windows ggf. `py` statt `python`). Im Browser http://127.0.0.1:8080 öffnen. Kein LAN-Zugriff nötig.

## Alpha-Hinweise
Einmal online laden, Offline-Cache benötigt erfolgreichen Service-Worker-Install. Spielstände bleiben lokal pro Browser/Origin, keine Synchronisierung. Browserdaten nicht löschen. Keine echten Zahlungen, kein globales PvP, kein Anti-Cheat. GM-Menü in dieser Spielerversion deaktiviert, clientseitig nicht manipulationssicher. Safari/iPhone auf echtem Gerät noch zu testen. Keine bestehenden Deep-Frontier-Repositories verändert.

## Achievement-System (v0.58)

`src/engine/features/07-achievements.js` erweitert die bisherigen 18 Erfolge auf 100 kosmetische Erfolge. Die alten Save-Keys bleiben unverändert; neue IDs sind stabil. Das Modul wird vom Engine-Bridge nach den bisherigen klassischen Scripts geladen. Die Bilder liegen in einem 10×10-Atlas (`assets/achievements/atlas.webp`, 1280×1280). Die Karten verwenden positionsgenaue CSS-Sprites; bei fehlendem Atlas bleiben sie mit Symbol-Fallback spielbar. Der Atlas wird bei erfolgreichem Abruf vom Service Worker zur Offline-Nutzung gecacht. Die neue Liste scrollt separat, ihre Position bleibt bei UI-Updates erhalten.

## Fast startup v0.60

The initial engine starts with stable image placeholders. Four legacy image packs load asynchronously after the first interactive screen; only referenced images in visible markup and styles are converted to object URLs. Host music is loaded on demand when audio is activated. Versioned assets use a cache-first service worker; HTML and the world layout stay network-first. Offline files are cached as they are requested, not eagerly precached on every release. This is pack-level deferred loading, not individual-image network loading.

## Asset integrity v0.60.2

All 541 referenced engine assets were checked against the original four packs. Each view resolves its image references before being displayed. Only required packs are requested, with an original root-path fallback and a timeout. Audio stays deferred. No image placeholder is intentionally exposed in the visible UI. The old pack files, saves, world layout and engine are unchanged.

## Virtuelle Rivalen und Progressionssimulation (lokal)

Arena ist ab Level 1 verfügbar. Die lokale Rangliste enthält persistente, als NPC gekennzeichnete Rivalen (standardmäßig 100). Normale Spieler-NPCs und der GM-Testpool verwenden denselben Simulationskern in `src/engine/core/13-virtual-players.js`, aber getrennte Spielstände. NPCs beginnen auf Level 1 und entwickeln sich durch eigene Aktivitäten, Ausrüstung und Ressourcen; sie werden nicht automatisch auf das Level des menschlichen Spielers gesetzt.

- Sechs Spielstile: Casual, Active, Hardcore, PvP, Farmer, Collector. Modellierte Login-Zeiten, Energie, Reise-/Kampfzeiten, adaptive Abenteuerwahl, Attributtraining, Arena und Ausrüstungswechsel.
- Simulierte Systeme: Dungeon-Fortschritt, Turm-/Event-/Märchenkämpfe, HQ-Produktion, Ausbau, Fahrzeugmiete und -ausbau, Tagesaufträge, Schrottplatz, Kristallmine, Expeditionen, Recycling/Opferraum, Spezialloot, Verzauberungen, Edelsteine und Fusionen, Schwarzmarkt und Pfandspiel.
- NPC-PvE verwendet gemeinsame Gegner-, Progressions- und Beuteregeln; die Entscheidungsheuristiken und der Simulationsablauf sind Modellannahmen. VIP-Lounge und eine vollständige 1:1-Abbildung jedes Live-Spielsystems sind nicht implementiert. Keine echten Online-Spieler, keine serverweite Synchronisierung und keine gemessene Spielerretention.
- Der normale Pool holt verstrichene Zeit in kleinen Batches von maximal vier 15-Minuten-Schritten nach, solange das Spiel geöffnet ist; bei Rückstand folgt der nächste Batch mit kurzer Pause. Keine Hintergrundberechnung bei geschlossenem Browser. Arena und Rangliste verwenden persistente NPC-Zustände, nicht frei erfundene Kampfwerte. Eine Arena-Anfrage kann laufende Zeitnachholung abbrechen und verwendet den letzten vollständig gespeicherten NPC-Zustand; unfertige Snapshots werden verworfen.
- GM: separater Pool mit 50/100/500/1000 NPCs, Reset und Zeitsprünge von 1/7/30/60/90 Tagen. Anzeige von Level, Missionen, Siegquoten, Aktivität und Systemzählern. Das optionale GM-Progressionsaudit exportiert JSON mit Perzentilen, erstmals beobachteten Level-Freischaltungen (15-Minuten-Auflösung), Aktivität, Abenteuer-Siegquoten nach Schwierigkeit, Cash-Einnahmen/Ausgaben, Materialflüssen, Engpassversuchen und Arena-Levelverteilung. Checkpoints nach 1/7/14/30/60/90 Tagen; für vollständige Erstfreischaltzeiten vorher den GM-Pool zurücksetzen. Material-Engpässe zählen fehlgeschlagene Rezeptprüfungen, nicht eindeutige Spieler oder Wartezeiten. Tests: `node scripts/test-virtual-players.mjs`.

## VIP-Lounge: Dynamic Encounter Events

John Wick is the first configured encounter. After 3–5 rounds one event is drawn: Continental Ground (25%, five rounds, John immune and inactive, optional guest), Tag-Team Intervention (20%, temporary crossover guest), Talent Overdrive (15%, one six-hit rage proc instead of three), or no event (40%). Guest stats are bounded and original VIP HP/effects are restored on return; no separate loot or win. Core event state is shared with headless PvE; the NPC activity planner does not yet schedule VIP challenges. The optional dialogue provider can return original player/reply lines for intro and event exchanges; local DE/EN/RU fallback is always available. Named crossovers are fictional fan interpretations, not canonical relationships. No new remote service or licensed artwork is included.

## Branding
KURVFLICT – Legendary Bullshit · Gang Shit. Original repository URLs, localStorage keys, manifest ID and gameplay IDs are intentionally retained for existing saves and installations. Artwork import: place the selected image at `assets/branding/kurvflict-source.webp`, then run `python scripts/import-branding.py` (Pillow), `npm run build`, `npm run check`. The import updates the existing header asset in pack 2, the loading art and both PWA icons; only the affected pack version is invalidated.


## Commercial / feedback foundation (no external API)
- Public web: at 1200px and above with fine pointer, two 160px sponsor rails outside the game. Phones/tablets and native apps retain the full gameplay viewport. GM has no ad rails.
- Settings → Feedback & contact: bugs, ideas, balancing, general feedback and business contact. Optional rating and opt-in technical context; no account IDs, personal details or save files included automatically. GitHub button opens a PUBLIC issue draft requiring the player to sign in and submit; copy/download are offline alternatives. No private endpoint is configured yet. Set `privateFeedbackUrl` to a real HTTPS contact-form URL after the owner has created it. Do not include sensitive information in public issues.
- Direct sponsor configuration: edit `src/host/commercial-config.js` slots and add an approved local image under `assets/sponsors/`. Slots are vacant by default; actual ads are labeled and use HTTPS links. No impression tracking, network ads, payments or revenue are enabled. Use suitable commercial hosting and review applicable privacy/advertising obligations before activating paid ads.
- Android preparation: platform detection supports a future Capacitor native host. The game is still a browser/PWA; no Android package, AdMob SDK, ad account, consent SDK, signing keys or Google Play registration has been created. The mobile layout reserves no banner space until a native placement is deliberately implemented. Native ads remain disabled.
- Play release: recruit at least 12 eligible testers for a new personal account (target extra testers for dropouts), verify current Play Console requirements, complete closed testing, store listing, privacy and content rating before public release.

### VIP cinematic presentation

John's Continental Ground and Talent Overdrive use original dedicated WebP banners and scene backdrops under `assets/vip/`. The absolute, non-interactive event layer is confined to the battle panel; it never adds a combat-grid row. Banner reveal, flash and shockwave start when the visible browser has decoded the artwork. The presentation holds combat turns for 3.4 seconds at normal speed or 2.1 seconds at fast speed, then removes the overlay completely. A seven-second acknowledgement deadline prevents a stuck battle. The active scene remains until its combat state ends. Normal Rage uses the red scene without claiming Overdrive. Skip and reduced-motion support remain active. No combat parameters changed.

Action cards are separate portrait-format transparent WebP sprites, emerge from the measured enemy portrait position, and fade out completely. Overdrive and its subsequent Rage scene do not replay a second card. Persistent phase state is signaled by the arena artwork and portrait glow, never a floating text badge. The swap event uses a neutral reusable action-card face; the guest is shown only in the enemy portrait.

VIP action cards now use one independent, pointer-transparent body-level compositor, restricted to the portrait band above the name and HP rows. The engine emits a hidden descriptor, never a second visible card. The Tag-Team card uses a dedicated typographic swap design rather than duplicating the guest portrait. The host measures the actual portrait band, reserves clearance by temporarily scaling the image buttons, suppresses the independent combat canvas during the card reveal, and preserves HUD and log positions. Existing artwork and gameplay rules are unchanged.

### Audio: recorded-asset playback

Browser SFX no longer use procedural oscillators, synthesized percussion or generated noise. UI and HQ actions use the bundled material recordings, combat/magic uses the production sound bank, and decoded recorded loops are used for supported vehicle and magic environments. Unmapped or unavailable sounds are silent instead of using synthetic fallbacks. Music and voice routing remain unchanged. Optional external forge/extended manifests are not required; built-in recordings and the production manifest provide the available assets.

### VIP status and guide

VIP action cards leave clickable icons in the existing status row. Continental/Tag-Team display remaining rounds, Overdrive and Dembe guard/rescue show actual charges, and Rage/Watch persist without a countdown. Dembe interference appears on the player side. A separate VIP action-card guide category is available in DE/EN/RU. Long dialogue bubbles reserve a measured shared band above both portraits; unusually long text can scroll and remains in the combat log. No combat rules, balance or player card acquisition changed.
