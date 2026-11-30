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
| assets/registry.js | Generiertes Verzeichnis der einzelnen Laufzeitgrafiken |
| assets/icons/ | App- und Startbildschirm-Icons in 192 und 512 Pixeln |
| assets/audio/ | Separates Audio-Datenpaket |
| assets/raw/images/ und assets/portraits/ | Kanonische Einzelgrafiken; je Asset-ID genau eine Datei |
| generated/engine-template.js | Generiertes Laufzeit-Bundle, nicht manuell bearbeiten |
| world-layout.js | Veröffentlichtes Layout für alle Spieler |
| scripts/ | Build, Checks, Dev-Server, Asset-Tools |

In der Projektwurzel bleiben die Einstiegspunkte `index.html` und `gm.html`, das Web-App-Manifest und der Service Worker. `world-layout.js` bleibt dort, weil die GM-Veröffentlichung diesen Pfad verwendet. `.nojekyll` gehört für GitHub Pages in das veröffentlichte Wurzelverzeichnis; `.gitignore`, `package.json` und `README.md` sind Projektdateien.

## Assets bearbeiten

Die kanonischen Einzelbilder liegen in `assets/raw/images/` und `assets/portraits/`. Pro Asset-ID gibt es genau eine Datei. Optimierte Porträts ersetzen das Original im Produktionsbaum; frühere Originale bleiben über die Git-Historie verfügbar. Neue oder geänderte Grafiken werden über `npm run build` automatisch in das Asset-Verzeichnis und die Offline-Liste aufgenommen. `npm run check` prüft die Referenzen. Keine Base64-Grafikpakete, kein Entpacken oder Repacken.

## Offline und Installation

Die veröffentlichte HTTPS-Seite funktioniert auch im normalen Browser offline. Einmal online öffnen und die vollständige Service-Worker-Installation abwarten. Sie speichert die Startseiten, Engine, Host-Code, alle zur Laufzeit benötigten Einzelgrafiken sowie die aktive Soundbank. Eine unvollständige Installation wird nicht aktiviert. Offline bleiben Navigation, Neuladen und lokale Spielstände ohne Server möglich; optionale externe GM-/Feedback-Dienste benötigen weiterhin Internet. Der Browser kann gespeicherte Dateien bei Speicherknappheit entfernen; Browserdaten nicht löschen. Die Audiowiedergabe benötigt eine Nutzeraktion.

`npm run test:offline-audio` prüft jetzt auch den vollständigen Release-Cache, Offline-Navigation, fehlgeschlagene Installationen und Reloads. Ein Android-Store-Paket oder eigenständiger Steam-Build wird dadurch nicht erstellt. Lokale Spielstände sind an Browser und Origin gebunden und werden nicht automatisch zwischen Plattformen übertragen.

## Source-Code ändern und veröffentlichen

Die Engine verwendet bewusst klassische Scripts mit gemeinsamem globalem Scope. Die Manifest-Reihenfolge und die bisherigen Script-Grenzen bleiben erhalten; kein ungeprüfter ES-Modul-Umbau. Dadurch bleiben Hoisting, überschreibende Feature-Patches und Save-Keys erhalten. Einheiten innerhalb eines ursprünglichen Script-Blocks werden beim Build exakt zusammengefügt. Änderungen in src/host werden direkt geladen.

```sh
npm run build
npm run check
```

Die sichtbare Spielversion stammt ausschließlich aus `package.json`; der Build setzt sie in die Engine ein. `generated/sw-version.js` enthält die Inhaltsversionen aller Offline-Ressourcen. Beide generierten Dateien zusammen mit den übrigen Änderungen einchecken. Beim Online-Reload wird zuerst nach einem neuen Service Worker gesucht (bis zu 12 Sekunden für die Release-Erkennung); eine erkannte Installation muss vollständig vorbereitet sein. Bei nicht erreichbarem Server bleibt die vorhandene vollständige Offline-Version nutzbar. Neue Releases übernehmen unveränderte Texturen aus dem inhaltsadressierten Cache und unveränderte Programmdateien aus dem vorherigen Shell-Cache nach Hashprüfung. Bei Texturen und Programmdateien werden nur fehlende oder veränderte Dateien geladen; die Audiobank bleibt bei unveränderter Audioversion vollständig erhalten. Offene Spieltabs laden weiterhin erst an einem sicheren Zeitpunkt neu. Der vollständige Cache-Gate und die Dekodierung der Startgrafiken bleiben vor der Spielstartfreigabe verbindlich.

In GitHub Desktop Quelländerungen und generiertes Bundle gemeinsam committen und auf main pushen. GitHub Pages veröffentlicht weiterhin die Projektwurzel; der Build ist bereits eingecheckt. Auch Placement-Updates an world-layout.js benötigen einen neuen Release-Build. Normale Spielstände und GM-Entwürfe bleiben im lokalen Browser getrennt. Der GM-Modus ist ein lokaler Testmodus, keine serverseitige Authentifizierung.

## Hosting und Alpha-Hinweise

## GitHub Desktop + GitHub Pages
1. ZIP komplett entpacken. Ordner `kurwa-wars-alpha` in GitHub Desktop ziehen (File > Add local repository). Das Git-Repository ist bereits initialisiert und hat einen ersten Commit.
2. Publish repository: Name `kurwa-wars-alpha`. Für kostenloses GitHub Pages auf GitHub Free muss das Repository öffentlich sein (Keep this code private deaktivieren). Wenn privat gewünscht: stattdessen Cloudflare Pages Git-Integration nutzen.
3. Auf GitHub: Repository > Settings > Pages > Build and deployment > Source: Deploy from a branch > main / (root) > Save. Die dort angezeigte URL teilen, sobald der Build erfolgreich ist.
4. Spätere Updates: Dateien im gleichen Repo ersetzen, Commit und Push in GitHub Desktop. Der Build aktualisiert die Versionsdatei für den Service Worker.

## Cloudflare Pages (privates Repo möglich)
Workers & Pages > Create application > Pages > Connect to Git; dieses Repo auswählen. Framework preset: None; Build command leer; Build output directory: / (Projektwurzel). Die erzeugte pages.dev-URL teilen. Alternativ separate Web-Upload-ZIP über Direct Upload veröffentlichen; Direct Upload und Git-Integration sind unterschiedliche Projekttypen.

## Lokal testen
Ordner in VS Code Insiders öffnen. Terminal: `python -m http.server 8080 --bind 127.0.0.1` (Windows ggf. `py` statt `python`). Im Browser http://127.0.0.1:8080 öffnen. Kein LAN-Zugriff nötig.

## Alpha-Hinweise
Einmal online laden, Offline-Cache benötigt erfolgreichen Service-Worker-Install. Spielstände bleiben lokal pro Browser/Origin, keine Synchronisierung. Browserdaten nicht löschen. Keine echten Zahlungen, kein globales PvP, kein Anti-Cheat. GM-Menü in dieser Spielerversion deaktiviert, clientseitig nicht manipulationssicher. Safari/iPhone auf echtem Gerät noch zu testen. Keine bestehenden Deep-Frontier-Repositories verändert.

Die aktuelle Bereinigung und die Befunde für den Release stehen im [Projektaudit](docs/project-audit.md) und im [Audio-Audit](docs/audio-audit.md). Git verwendet für Text im Projekt LF, auch auf Windows.

## Achievement-System (v0.58)

`src/engine/features/07-achievements.js` erweitert die bisherigen 18 Erfolge auf 100 kosmetische Erfolge. Die alten Save-Keys bleiben unverändert; neue IDs sind stabil. Das Modul wird vom Engine-Bridge nach den bisherigen klassischen Scripts geladen. Die Bilder liegen in einem 10×10-Atlas (`assets/achievements/atlas.webp`, 1280×1280). Die Karten verwenden positionsgenaue CSS-Sprites; bei fehlendem Atlas bleiben sie mit Symbol-Fallback spielbar. Der Atlas wird bei erfolgreichem Abruf vom Service Worker zur Offline-Nutzung gecacht. Die neue Liste scrollt separat, ihre Position bleibt bei UI-Updates erhalten.

## Laufzeit und Spielstände

Der Spielstart löst die Asset-IDs einmal direkt in versionierte Einzelbild-URLs auf. Der Service Worker speichert die vollständige Laufzeitversion. Spielstände werden nur aus ihrem aktuellen Profil-Key geladen. Fehlerhafte oder inkompatible Daten stoppen den Start, statt durch einen neuen Stand ersetzt zu werden. Ältere Speicherformate werden nicht automatisch importiert. Die Engine-Bridge bleibt für bestehende Aktionen und Ansichten erhalten; die Aktionsvalidierung erstellt keine zusätzliche DOM-Kopie.

## Virtuelle Rivalen und Progressionssimulation (lokal)

Arena ist ab Level 1 verfügbar. Die lokale Rangliste enthält persistente, als NPC gekennzeichnete Rivalen (standardmäßig 100). Normale Spieler-NPCs und der GM-Testpool verwenden denselben Simulationskern in `src/engine/core/13-virtual-players.js`, aber getrennte Spielstände. NPCs beginnen auf Level 1 und entwickeln sich durch eigene Aktivitäten, Ausrüstung und Ressourcen; sie werden nicht automatisch auf das Level des menschlichen Spielers gesetzt.

- Sechs Spielstile: Casual, Active, Hardcore, PvP, Farmer, Collector. Modellierte Login-Zeiten, Energie, Reise-/Kampfzeiten, adaptive Abenteuerwahl, Attributtraining, Arena und Ausrüstungswechsel.
- Simulierte Systeme: Dungeon-Fortschritt, Turm-/Event-/Märchenkämpfe, HQ-Produktion, Ausbau, Fahrzeugmiete und -ausbau, Tagesaufträge, Schrottplatz, Kristallmine, Expeditionen, Recycling/Opferraum, Spezialloot, Verzauberungen, Edelsteine und Fusionen, Schwarzmarkt und Pfandspiel.
- NPC-PvE verwendet gemeinsame Gegner-, Progressions- und Beuteregeln; die Entscheidungsheuristiken und der Simulationsablauf sind Modellannahmen. VIP-Lounge und eine vollständige 1:1-Abbildung jedes Live-Spielsystems sind nicht implementiert. Keine echten Online-Spieler, keine serverweite Synchronisierung und keine gemessene Spielerretention.
- Der normale Pool holt verstrichene Zeit in kleinen Batches von maximal vier 15-Minuten-Schritten nach, solange das Spiel geöffnet ist; bei Rückstand folgt der nächste Batch mit kurzer Pause. Keine Hintergrundberechnung bei geschlossenem Browser. Arena und Rangliste verwenden persistente NPC-Zustände, nicht frei erfundene Kampfwerte. Eine Arena-Anfrage kann laufende Zeitnachholung abbrechen und verwendet den letzten vollständig gespeicherten NPC-Zustand; unfertige Snapshots werden verworfen.
- GM: separater Pool mit 50/100/500/1000 NPCs, Reset und Zeitsprünge von 1/7/30/60/90 Tagen. Anzeige von Level, Missionen, Siegquoten, Aktivität und Systemzählern. Das optionale GM-Progressionsaudit exportiert JSON mit Perzentilen, erstmals beobachteten Level-Freischaltungen (15-Minuten-Auflösung), Aktivität, Abenteuer-Siegquoten nach Schwierigkeit, Cash-Einnahmen/Ausgaben, Materialflüssen, Engpassversuchen und Arena-Levelverteilung. Checkpoints nach 1/7/14/30/60/90 Tagen; für vollständige Erstfreischaltzeiten vorher den GM-Pool zurücksetzen. Material-Engpässe zählen fehlgeschlagene Rezeptprüfungen, nicht eindeutige Spieler oder Wartezeiten. Tests: `node scripts/test-virtual-players.mjs`.

## VIP-Lounge: Dynamic Encounter Events

John Wick is the first configured encounter. After 3–5 rounds one event is drawn: Continental Ground (25%, five rounds, John takes hits, reflects 65% and heals for 20% of reflected damage, no normal attacks), Tag-Team Intervention (20%, temporary crossover guest), Talent Overdrive (15%, one six-hit rage proc instead of three), or no event (40%). Guest stats are bounded and original VIP HP/effects are restored on return; no separate loot or win. Core event state is shared with headless PvE; the NPC activity planner does not yet schedule VIP challenges. The optional dialogue provider can return original player/reply lines for intro and event exchanges; local DE/EN/RU fallback is always available. Named crossovers are fictional fan interpretations, not canonical relationships. No new remote service or licensed artwork is included.

## Branding
KURVFLICT – Legendary Bullshit · Gang Shit. Original repository URLs, localStorage keys, manifest ID and gameplay IDs are intentionally retained for existing saves and installations. Artwork import: place the selected image at `assets/branding/kurvflict-source.webp`, then run `python scripts/import-branding.py` (Pillow), `npm run build`, `npm run check`. The import updates the standalone header image, loading artwork and PWA icons.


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
