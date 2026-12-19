# KURVFLICT – Legendary Bullshit

**Entwicklungsphase: fortgeschrittene Alpha · Spielversion 0.6.2**

KurvFlict ist ein lokal spielbares Browser-RPG mit Charakterprogression, taktischen automatisierten Kämpfen, Ausrüstung, Wirtschaft, Dungeons und einzigartigen VIP-Begegnungen. Das Spiel unterstützt Deutsch, Englisch und Russisch. Es ist kein veröffentlichtes 1.0-Produkt und befindet sich noch nicht in der Beta.

- [Spiel öffnen](https://xxfallenangelxx.github.io/kurwa-wars-alpha/)
- [GM-Testmodus öffnen](https://xxfallenangelxx.github.io/kurwa-wars-alpha/gm.html)
- [Build- und Testpipeline](https://github.com/XxFallenAngelxX/kurwa-wars-alpha/actions)

## Entwicklungsstand und Versionskontrolle

Die Spielversion folgt Entwicklungsmeilensteinen, nicht der Anzahl der Commits. Die Alpha-Einstufung berücksichtigt den vorhandenen Funktionsumfang und die noch offenen Integrations-, Balancing-, Geräte- und Freigabeprüfungen. `0.6.2` ist die vereinheitlichte Spielversion; die vorherige Nummer `0.62.12` entstammt der früheren Zählweise. Versionsbestandteile sind ganze Zahlen und keine Dezimalstellen: `0.62.12` ist nicht dasselbe wie `0.6.2`.

| Ebene | Regel |
| --- | --- |
| Spielversion | `package.json` ist die einzige Quelle der sichtbaren Spielversion. Format MAJOR.MINOR.PATCH; Änderung nur für einen ausdrücklich freigegebenen Versionsmeilenstein. |
| Entwicklungsphase | Alpha, Beta, Release Candidate oder Release; entscheidet sich nach den Abnahmekriterien, nicht automatisch anhand einer Zahl. |
| Build-Revision | Git-Commit (SHA) für den Quellstand; `KW_RELEASE` für die tatsächlich ausgelieferten Inhalte. |
| Audio-Revision | `KW_AUDIO_RELEASE` wird separat aus der aktiven Soundbank und ihren Dateien berechnet. |
| Save-Schema | Separate interne Felder `version`, `balanceVersion`, `contentVersion`; derzeit 9/13/14. Keine Änderung allein wegen einer Spielversionsnummer. |

Bugfixes, CSS, einzelne Karten, Dokumentation und Asset-Korrekturen dürfen ohne Änderung der Spielversion committed und ausgeliefert werden. Der Build erzeugt Inhalts-Hashes automatisch. Keine künstliche Erhöhung auf `0.6.3` bei jedem Push. Historische Commits und Tags werden nicht umgeschrieben.

**Projektinterne Phasen:** 0.1–0.3 frühe Alpha (Kernschleife), 0.4–0.6 fortgeschrittene Alpha (Systeme, Content, Integration); Beta erst nach definiertem Feature-/Content-Freeze und Freigabe (als Zielbereich 0.7–0.8), Release Candidate als Zielbereich 0.9; 1.0.0 erst beim offiziell freigegebenen Release. Diese Bereiche sind ein Projektkonzept, kein universeller Industriestandard. Die ausführlichen Kriterien und aktuellen Befunde stehen im [Projektaudit](docs/project-audit.md).

## Schnellstart für Entwickler

Empfohlen: Node.js 22 (CI-Version), Git, Python 3 mit Pillow 11.3.0 für Grafikwerkzeuge. Kein npm-Laufzeitpaket, kein Framework und kein separater Produktionsserver erforderlich.

```sh
npm run dev
```

Spiel: http://127.0.0.1:8080/ · GM: http://127.0.0.1:8080/gm.html

Der Dev-Server bindet standardmäßig an Loopback (Port 8080). Er kompiliert die Engine bei Anfragen an das Bundle neu. Für konsistente Offline-Manifeste auch nach Asset-, Host- oder Codeänderungen den regulären Build ausführen. Kein Hot-Module-Replacement. Ein statischer Test ist nach dem Build auch mit `python -m http.server 8080 --bind 127.0.0.1` möglich. Nicht über file:// starten.

Lokal/Server ist beim Start umschaltbar: `npm run serve:local` oder `npm run serve:server -- --host 192.168.1.25 --port 8080`. Der Servermodus baut vor dem Start, bindet standardmäßig an `0.0.0.0` und liefert das fertige Bundle aus. Für den Spielstart per Netzwerk-IP ist HTTPS mit einem vom Browser akzeptierten Zertifikat erforderlich; TLS über `KW_TLS_CERT`/`KW_TLS_KEY` oder einen HTTPS-Reverse-Proxy konfigurieren. Die Modi ändern die Auslieferung, Spielstände bleiben lokal im Browser. Anleitung: [Serverbetrieb](docs/server-operation.md). Befunde und nächste Umbaupakete: [Audit Dezember 2026](docs/audit-server-cosmetics-combat.md).

```sh
python -m pip install Pillow==11.3.0
python scripts/build-vip-icons.py
npm run build
npm run check
```

Bei einer reinen Textänderung ist keine neue Grafikproduktion erforderlich. Für einen vollständigen Chromium-Regressionstest zusätzlich `npm install --no-save --package-lock=false playwright-core` und `node scripts/test-browser-runtime.mjs` (Chromium vorhanden; optional CHROME_PATH). Der Browser-Test startet den Dev-Server selbst; Port 8080 muss frei sein.

## Architektur und Verzeichnisstruktur

| Pfad | Zweck |
| --- | --- |
| `index.html`, `gm.html` | Spieler- und GM-Einstieg mit gemeinsamer Engine, Ladeanzeige und PWA-Registrierung |
| `src/engine/frame.html`, `src/engine/manifest.json` | Mount-Markup und verbindliche Reihenfolge der klassischen Skripte und Engine-CSS |
| `src/engine/core/` | Inhalte/Items, Profile/Saves, Progression, Kampf, Inventar, Edelsteine, HQ, Expeditionen, NPC-Simulation |
| `src/engine/features/` | Quests, Lokalisierung, Fuhrpark, Dialog/Chat, Spezialloot, Aktivitäten, Tutorial, Placement, Erfolge |
| `src/host/` | Boot/Cache, Audio, GM-Zugang, Browser-/Desktop-UI, Combat-/World-FX, Feedback |
| `src/styles/engine/`, `src/styles/shell.css` | Engine- und Host-Styles; responsive Layouts |
| `assets/raw/images/`, `assets/portraits/`, `assets/portrait-index.json` | Kanonische Einzelbilder und stabile Portrait-Aliase |
| `assets/vip/`, `assets/achievements/`, `assets/audio/` | Spezialgrafiken, Atlanten, Audio und Quellen |
| `assets/registry.js`, `generated/` | Generierte Asset-Registry, Engine und Offline-Manifest; nicht manuell bearbeiten |
| `world-layout.js` | Veröffentlichtes Welt-Placement, vom GM-Editor editierbar |
| `sw.js`, `manifest.webmanifest` | Service Worker und installierbare Web-App |
| `scripts/`, `.github/workflows/`, `docs/` | Build, Prüfungen, Asset-Tools, CI und Dokumentation |

Die Engine wird direkt in den Haupt-DOM (`#mount`) eingebunden. Es gibt keinen unsichtbaren Engine-Iframe und keine zweite geklonte Spieloberfläche. `scripts/engine-build.mjs` erzeugt ein klassisches Script mit gemeinsamem globalem Scope, setzt CSS/Markup und löst Asset-IDs in versionierte URLs auf. Die Manifest-Reihenfolge ist verbindlich, einschließlich Feature-Wrappern. Kein ungeprüfter ES-Modul-Umbau. Host-Skripte bleiben separate Dateien.

## Build, GitHub Actions und Deployment

```text
Quellen / Assets
    -> optionaler Asset-Import bzw. VIP-Icon-Atlas
    -> npm run build
       -> generated/engine-template.js
       -> assets/registry.js
       -> generated/sw-version.js
    -> automatisierte Tests + npm run check + Chromium
    -> geprüftes Pages-Artefakt hochladen
    -> GitHub Pages (Actions-Deploy, nur nach Erfolg)
    -> Service Worker lädt und prüft neue Inhaltsrevision
```

Die CI-Datei `.github/workflows/validate-progression.yml` baut und prüft bei Push auf `main` oder manuellem Lauf auf `main` mit Ubuntu, Node 22 und Pillow. Sie führt die vorhandenen Spielregressionen sowie Browser-, GPU-, Bildqualitäts- und Offline-Tests aus. Der Build prüft das Pages-Artefakt gegen die Manifeste. Der Deploy-Job benötigt einen erfolgreichen Build und prüft den aktuellen main-HEAD. Produktionsläufe werden serialisiert und GitHub Pages verwendet GitHub Actions als Veröffentlichungsquelle.

Der Workflow schreibt keine generierten Dateien mehr ins Repository zurück. Für lokale statische Builds `npm run build` ausführen. Die Live-Datei `release.json` nennt Quell-SHA, Release-Hash und den Workflow-Lauf. Änderungen an `world-layout.js` benötigen ebenfalls einen Build. LF für Text, Binärdateien gemäß .gitattributes.

Weitere Details: [Build und Betrieb](docs/build-pipeline.md).

## WebP, Assets und Offline-Auslieferung

Ein Asset-Key verweist auf genau eine kanonische Datei. Historische Portrait-Schlüssel bleiben über `assets/portrait-index.json` stabil; Item-Schlüssel über `assets/raw-index.json`. Die 234 vorhandenen Item-Grafiken liegen unter sprechenden Namen in `assets/raw/images/items/`. Der CI-Lauf erzeugt commitbezogene Asset-Audits. Einzelbilder werden nicht als Base64-Grafikpakete ausgeliefert. Der Build erstellt die Registry und die Inhalts-Hashes. Spezialbilder unter VIP, UI, Aktivitäten, Codex, Achievements, Icons sowie Ladebild haben eigene Offline-Einträge; optionale Verzeichnisse sind nicht automatisch offline.

WebP-Produktion, Größen, Atlas-Konventionen und Read-only-Audit: [Portraits und Grafik-Workflow](docs/portrait-assets.md). Optionale Reisekulissen: [Forge](docs/forge-assets.md). Branding: [Import](assets/branding/README.md).

Der Pages-Build liefert Itemgrafiken über 18 KTX2-Seiten und einen lokal gecachten WASM-Transcoder aus. Auf Geräten ohne WebGL2 zeichnet Canvas 2D die RGBA-Ausschnitte. Architektur und Abnahme stehen im [Integrationsstand](docs/asset-pipeline-2.md).

Die PWA benötigt HTTPS (oder localhost) und einen Service Worker. Beim Start wartet die Engine auf Cache-Freigabe; unvollständige Erstinstallationen werden nicht freigegeben. Ein vollständiger älterer Stand kann bei fehlender Verbindung weiterlaufen. Shell-Dateien werden nach Hashprüfung wiederverwendet, Bilder nach Inhaltsversion, Audio nach eigener Bank-Version. Neue Releases werden ohne Unterbrechung laufender Kämpfe, Modals, Eingaben oder GM-Editor-Sitzungen übernommen; Reload setzt erfolgreichen Save voraus. Der vollständige Cache und Startgrafik-Decoding sind Startbedingungen. Browser können Cache bei Speicherdruck entfernen; keine Browserdaten löschen, um einen Patch zu laden.

## Spielsysteme (implementierter Alpha-Umfang)

- Sieben exklusive Spielerporträts: vier Menschen, zwei Elfen, ein Zwerg; kostenlose Auswahl im vorhandenen kompakten Raster, eigene Gegnerbilder für NPC-Rivalen.
- SHOP mit Kristallpaketen sowie eigenen Bereichen für neun Namensbanner und sieben Porträtrahmen; nur Klassisch als freies Standardbanner, weitere Banner ab 100 Kristallen freischaltbar. Vorschau und dauerhaftes Ausrüsten pro Charakter.
- Höhere progressive Spieler-XP- und VIP-Anforderungen; bestehende Level, VIP-Ränge und anteiliger Fortschritt bleiben kompatibel erhalten. Details: [Progression](docs/progression-balance.md).
- Charakter, fünf Attribute, acht Ausrüstungsslots, Training, Händler, Loot, Affixe, Sets, Talente, Elementar-/Waffeneffekte, Wiederbelebung und Edelsteine.
- Drei Abenteuerangebote mit Energie und Reisezeit, Dungeons, Turm/Event/Märchen, VIP-Lounge mit 15 skalierenden Bossen und eigenen Signaturmechaniken. Die VIP-Reihenfolge und IDs sind stabil. [VIP-Mechaniken](docs/vip-annihilation.md).
- HQ, Ausbau, Lager, Fuhrpark (fünf Fahrzeuge, Verträge und permanente Ausbaustufen), Tagesaufträge, Schrottplatz, Kristallmine, Expeditionen, Schwarzmarkt, Nachtdienst und Opferraum.
- 100 kosmetische Erfolge mit 10×10-WebP-Atlas; vorhandene IDs und Save-Keys bleiben erhalten.
- DE/EN/RU, Chat und Kampfprotokoll mit gespeicherten Mehrfachfiltern. Auto-Scroll nur exakt am unteren Rand; keine LP-Vorher-/Nachher-Zeilen. Effekte nutzen das vorhandene Protokollformat.

Balancing-Regeln und überprüfte Formeln: [Progression](docs/progression-balance.md). Dialogsystem: [Living VIP Dialogue](docs/living-vip-dialogue.md).

## Lokale Spielstände, GM und NPC-Simulation

Spielstände liegen lokal pro Origin/Browser und Profil. Aktuelle Save-Schemata werden validiert. Ungültige Spielstände werden vor einem Neustart unter einem Recovery-Key gesichert und verifiziert; falls das nicht gelingt, ist das neue Spiel nicht speicherbar und der ursprüngliche Stand bleibt unverändert. Neuere Änderungen anderer Tabs dürfen nicht überschrieben werden. Keine automatische Cloud-Synchronisierung oder Migration beliebiger alter Speicherformate.

GM ist ein separater lokaler Testmodus (kein serverseitiges Anti-Cheat oder Admin-Backend). Der Welt-Editor kann Entwürfe exportieren; zur Veröffentlichung `world-layout.js` kontrolliert auf main committen. Der optionale GitHub-Schreibpfad erfordert eine echte, berechtigte GitHub-Anmeldung; keine Tokens in Dateien oder öffentlichen Logs speichern. GM- und Spielerprofile/Entwürfe sind getrennt.

Die Rangliste umfasst standardmäßig 100 gekennzeichnete NPCs, die ab Level 1 mit sechs Spielstilen und eigenem Fortschritt simuliert werden. Arena ab Level 1. GM-Testpool getrennt mit 50/100/500/1000 NPCs, Reset und Zeitsprüngen von 1/7/30/60/90 Tagen. Simulationsschritte entsprechen 15 Minuten; normaler Pool holt höchstens vier Schritte je Batch nach, solange das Spiel geöffnet ist. Kein Serverprozess bei geschlossenem Browser. Arena nutzt den letzten vollständig gespeicherten Snapshot. NPCs bilden zahlreiche Progressionssysteme ab, aber der Aktivitätsplaner plant keine VIP-Herausforderungen. Das GM-JSON-Audit erfasst u. a. Level-Perzentile, Freischaltungen, Siegquoten und Ressourcenflüsse; das sind Modellwerte, keine gemessenen Retention-Daten. `node scripts/test-virtual-players.mjs`.

## Hosting, Feedback und Grenzen

Veröffentlichung: GitHub Pages über den validierten Actions-Workflow auf main, keine serverseitigen Spielfunktionen. Cloudflare Pages oder ein anderer statischer HTTPS-Host sind mögliche Alternativen, sofern der vollständige generierte Stand einschließlich .nojekyll/Service Worker und relativer Pfade bereitgestellt wird. Ein anderer Origin hat eigene Saves und Cache.

Feedback öffnet einen öffentlichen GitHub-Issue-Entwurf (Anmeldung/Absenden durch Nutzer); kopieren oder herunterladen ist offline möglich. Technische Angaben optional, keine automatische Übertragung von Save-Dateien oder Konto-IDs. Kein privater Feedback-Endpunkt konfiguriert. Sponsorflächen für breite Desktop-Ansichten sind vorbereitet, standardmäßig leer; kein Tracking, Werbenetzwerk, Echtgeldkauf oder native Anzeigen-SDK aktiv. Konfiguration: `src/host/commercial-config.js`. Vor kommerzieller Aktivierung Hosting-Bedingungen, Datenschutz, Rechte und Plattformvorgaben prüfen.

Die PWA ist kein signiertes Android-, iOS- oder Steam-Paket. Native Plattformerkennung ist vorbereitet, ein nativer Build, Store-Veröffentlichung und geräteübergreifende Saves sind nicht implementiert. Rechte an Drittanbieter-Assets und Anspielungen müssen vor kommerzieller Veröffentlichung separat geklärt werden; umbenannte oder stilisierte Figuren sind keine automatische Lizenzfreigabe. Kein echtes Online-PvP, serverseitiges Anti-Cheat oder globaler Spielerbestand.

## Dokumentation

- [Aktive Architektur- und Content-Roadmap](docs/architecture-roadmap.md)
- [Geplanter neuer Gameplay-Loop für Mine und Schrottsuche](docs/gathering-rework-plan.md)
- [Projektstatus, Alpha-/Beta-/Release-Gates](docs/project-audit.md)
- [Build, Tests, PWA und Veröffentlichung](docs/build-pipeline.md)
- [Grafik/WebP/Atlas](docs/portrait-assets.md) · [Branding](assets/branding/README.md) · [Forge](docs/forge-assets.md)
- [Audio-Audit](docs/audio-audit.md)
- [Progression und Wirtschaft](docs/progression-balance.md)
- [VIP-Decks und Encounter](docs/vip-annihilation.md) · [Dialoge](docs/living-vip-dialogue.md)

Dokumentation basiert auf dem geprüften Quellstand `df6971d` (02.12.2026) und der anschließenden Versionsnormalisierung auf 0.6.2. Bei Abweichungen ist der ausführbare Quellcode maßgeblich; Fehler in der Dokumentation korrigieren, nicht stillschweigend Gameplay an die Dokumentation anpassen.
