# Build, CI, Auslieferung und PWA

Stand: 02.12.2026, Quellenbasis df6971d; anschließende Versionsnormalisierung auf 0.6.2. Keine zusätzliche Pipeline oder Laufzeitabhängigkeit.

## Entwicklungsumgebung

Node 22 ist die CI-Referenz. Python 3 + Pillow 11.3.0 nur für Bildwerkzeuge, Chromium + playwright-core nur für Browser-Tests. Keine npm-Produktionsdependencies. Start: npm run dev; Loopback 127.0.0.1:8080, Spieler /, GM /gm.html. Der Server liefert engine-template.js dynamisch aus Quellen, andere Dateien statisch mit no-store. Nach Änderungen den Build erneuern, damit Inhaltsmanifest und Engine zusammenpassen. Lokaler optionaler LLM-Endpunkt siehe [Dialoge](living-vip-dialogue.md).

## Artefakte und Datenfluss

1. src/engine/manifest.json definiert die Reihenfolge. engine-build.mjs setzt package.json.version in @@KW_VERSION@@ ein, liest frame.html und CSS/JS, löst @@LOCAL:...@@ auf, prüft Syntax mit Node VM und erstellt den direkt im Haupt-DOM startenden klassischen Engine-Code.
2. scripts/build.mjs erzeugt generated/engine-template.js; release-version.mjs erstellt assets/registry.js und generated/sw-version.js. Der Registry-Key ist stabil, der Pfad verweist auf eine kanonische Datei. Der Git-Blob-SHA-1 umfasst die Dateibytes und den Blob-Header; die URL nutzt die ersten 16 Hexzeichen. Der Release-Hash umfasst Offline-Dateiliste, sw.js und separaten Audio-Hash. Nicht jede Datei im Repo ist Laufzeitinhalt.
3. scripts/check.mjs vergleicht generierte Dateien mit der deterministischen Neuberechnung, prüft Referenzen, Syntax, Version, Asset- und Gameplay-Invarianten.
4. Der Service Worker prüft die Shell und Inhalts-Revisionen, liefert die aktive Version und verwaltet getrennte Shell-, Art- und Audio-Caches. Details unten.

Spielversion (0.6.2), Git-Commit, KW_RELEASE und KW_AUDIO_RELEASE sind vier unterschiedliche Identitäten. Kein Versionsbump erforderlich, wenn Inhalte geändert werden. Dokumentation-only Änderungen ändern den Laufzeit-Hash normalerweise nicht. Save-Schema ist separat.

## CI-Pipeline und Deployment-Gate

Datei: .github/workflows/validate-progression.yml; Workflow „Validate and deploy KurvFlict“. Push auf main oder manuelle Ausführung auf main. Ubuntu-latest, Node 22, 25-Minuten-Timeout für den Build, contents:read; separate Pages-/OIDC-Berechtigungen für den Deploy-Job. Kein generierter Bot-Commit.

| Reihenfolge | Schritt |
| --- | --- |
| 1 | Checkout, Node-Setup, Pillow 11.3.0 |
| 2 | scripts/build-vip-icons.py und npm run build |
| 3 | Item-Atlas-Regression, WebP-Audit-Atlas, KTX2-Encoding und WASM-Build, anschließend finaler Runtime-Build |
| 4 | Nicht-Browser-Suiten und npm run check |
| 5 | Temporäres playwright-core; Browser-Regression, native GPU-Preview und WASM-Atlas-Regression mit Chromium |
| 6 | Erneuter Build-Check, commitbezogene Audits, Staging, Offline-Manifest-Hashprüfung, Audio-Existenzprüfung und release.json |
| 7 | Geprüftes Pages-Artefakt hochladen |
| 8 | Deploy-Job nur nach Build-Erfolg und aktuellem main-HEAD |

Wenn die Actions-Liste hinterherhinkt, liefert `gh api repos/OWNER/REPO/commits/SHA/check-runs --jq '.check_runs[].details_url'` häufig bereits die URL des Build-Jobs. Die Run-ID aus dieser URL lässt sich anschließend mit `gh run view ID` direkt prüfen.

Der verlustfreie WebP-Audit-Atlas liegt außerhalb des Pages-Stagings. Der UASTC-Atlas wird separat als CI-Audit aufbewahrt und geht nach Prüfung seiner Seiten-Hashes in den finalen Offline-Build ein. Produktionsläufe nutzen eine gemeinsame Concurrency-Gruppe ohne Abbruch eines laufenden Jobs. GitHub kann ältere wartende Läufe ersetzen.

Lokal vollständige Vorbereitung:

```sh
python -m pip install Pillow==11.3.0
python scripts/build-vip-icons.py
npm run build
npm run check
npm run test:offline-audio
npm run test:update
npm run test:vip-signatures
node scripts/test-marker-encounter.mjs
npm install --no-save --package-lock=false playwright-core
node scripts/test-browser-runtime.mjs
```

Für die übrigen Node-Suites siehe Workflow. Browser-Test startet selbst einen Server, benötigt freien Port 8080 und Chromium (CHROME_PATH optional). Die automatisierte Browser-Abnahme deckt u. a. mobile/desktop Geometrien, Offline-Neustart, Spielstände, GM-Editor, Fuhrpark und Combat-Log ab; echte Geräte-/Hör-/Langzeitabnahme bleibt erforderlich.

## GitHub Pages

Pages-Publishing-Source muss in Settings > Pages auf GitHub Actions stehen. Das Deployment nutzt das geprüfte Artefakt aus dem Build. Bei CI-Fehler bleibt der vorherige veröffentlichte Build aktiv. Der Deploy-Job verweigert einen bereits veralteten main-Stand beim HEAD-Check. Nach einem Push `release.json` und `generated/sw-version.js` auf Pages abrufen und Quell-SHA sowie Release-Hash mit Build- und Deploy-Job abgleichen. Wenn der Filter `actions/runs?head_sha=…` leer ist, den Run über die in `release.json` veröffentlichte ID direkt abrufen. Für `00920d5cd60b46b27acfc40895a67e7eb5ae4acd` meldete der Filter null Runs, während [Run 46928626309](https://github.com/XxFallenAngelxX/kurwa-wars-alpha/actions/runs/46928626309) erfolgreich war. Am 2. Dezember 2026 um 17:51 Uhr deutscher Zeit wurde Release `69f2072f6731d94e4b0a` mit 908 geprüften Offline-Dateien und 37 Audiodateien veröffentlicht.

Alternativ statisch nach erfolgreichem Build auf HTTPS-Hosting ausliefern; keine Node-API auf Pages. Keine native Android-Paketpipeline im Repo.

## PWA und Offline-Cache

- index.html/gm.html laden Host-Skripte, Registry, Weltlayout; engine-bridge wartet auf kwOfflineReady und GM-Freigabe, lädt Engine einmal direkt, prüft Bootabschluss. manifest.webmanifest setzt Standalone, relative Scope/Start-URL und 192/512 PNG-Icons.
- SW-Registrierung mit updateViaCache:none. Online-Start prüft neue Version (Erkennung bis 12 s; bei bekanntem Worker bis 30 s auf Zustandswechsel), danach vollständiger Cache-Handshake. Ein verifizierter älterer Stand kann starten, wenn der neue noch nicht verfügbar ist. Offline mit bereits kontrollierendem Worker startet der verifizierende Cache-Handshake sofort, unabhängig von der Registrierungsauflösung; ein Verbindungsverlust während der Discovery gibt denselben Prüfpfad frei. Ein unvollständiger Cache bleibt ein Startfehler.
- Core erhält Vorrang vor Background. Beide sind für den Offline-Start erforderlich. Optional-Dateien wie GPU-Preview und Forge-Kulissen werden beim Abruf separat gecacht. Shell: KW_RELEASE-spezifisch, bei Wiederverwendung Git-Blob-Hash prüfen. Art: Inhaltsversions-URLs und gemeinsame Art-Cache-Basis. Eine vorherige KTX2-Seitenversion bleibt über einen vollständigen Release-Übergang verfügbar. Audio: KW_AUDIO_RELEASE-spezifischer Cache für KW_AUDIO_BANK.files mit Byte-Range.
- Sechs parallele Download-Lanes; 30 s Inaktivitätslimit je Fetch, 120 s ohne Fortschritt beim Start-Handshake. Teilweise Downloads werden nicht als vollständiger Release freigegeben. Kein garantierter Schutz gegen Browser-Speicherbereinigung.
- Offene Spieltabs prüfen beim Online-/Sichtbarkeitswechsel und alle fünf Minuten. Reload erst bei sicherem Spielzustand und erfolgreichem Save; laufender Kampf, Eingabe oder Placement-Editor blockiert. Keine erzwungene Aktualisierung mitten im Kampf.
- Bei Fehler: Logs/Netzwerk/Cache-Manifest prüfen, Build und Veröffentlichung verifizieren; nicht pauschal LocalStorage löschen. Origin-Wechsel bedeutet getrennte Saves.

## Grafik und Audio im Build

Registry enthält im geprüften Stand 776 kanonische Grafik-Keys; Offline-Manifest 899 Shell-/Grafikpfade, zusätzlich 35 OGG und 2 MP3 in der aktiven Audiobank. Diese Zahlen sind ein Audit-Snapshot, keine festen Limits. Nicht alle 1.205 Asset-Dateien des Repos sind Laufzeitdateien. Weitere Audio-Quellen und optionales Forge-Material sind nicht automatisch im Release-Cache. [Grafikworkflow](portrait-assets.md), [Audio](audio-audit.md).

## Wartungsregeln

Quellcode/Assets ändern, nicht generated-Dateien von Hand. Versionsnummer nicht ohne freigegebenen Meilenstein ändern. Tests und Dokumentation bei konkretem Verhaltenswechsel aktualisieren. IDs, Save-Keys und Cache-Protokoll nur mit eigener Migration ändern. Rückwärtskompatibilität von gespeicherten Profilen und realen Geräten bleibt ein eigenes Abnahmethema.

## GPU-Pilot (Paket 04a)

Der optionale Einstieg `gpu-preview.html` nutzt einen gemeinsamen WebGL2-Kontext, native KTX2-Texturen, einen Sprite-Batch und normale DOM-Buttons. Er liest/schreibt keine Spielstände. Die bisherige Produktions-UI und das Offline-Protokoll bleiben unverändert. CI erzeugt eine UASTC-Datei aus der ersten geprüften Item-Atlas-Seite mit KTX-Software 4.4.2 (Release-Archiv per SHA-256 geprüft) und transkodiert diese beim Build in BC7, ASTC 4x4, ETC2 RGBA und RGBA8. Der Preview lädt anhand der WebGL-Fähigkeiten genau eine native Variante, prüft deren SHA-256 und gibt die temporäre CPU-Kopie nach Upload frei. Die Dateien werden nur im optionalen Online-Pilot genutzt, nicht im Pflichtcache. Kein allgemeines unsafe-eval und keine externe Browser-CDN-Abhängigkeit. Die UASTC-Datei ist noch kein clientseitig transkodierter Runtime-Pfad. Nächste Schritte: CSP-kompatibler WASM-Transcoder, vollständige GPU-Atlas-Benchmarks, Inventar-Anbindung und Context-Recovery-Abnahme. Keine Aussage über echte Android-/Steam-GPU-Performance aus einem SwiftShader-CI-Test ableiten.

## WASM/Inventar-Pilot (Paket 04b)

Offline bleibt verbindlich. CI baut den Basis-Transcoder aus v1_60 (Commit 323239a6a5ffa57d6570cfc403be99156e33a8b0) mit Emscripten 3.1.74 und DYNAMIC_EXECUTION=0, ohne Embind und ohne allgemeines unsafe-eval. Die CSP gibt lediglich wasm-unsafe-eval frei. Generierte Runtime-Dateien unter assets/gpu-runtime/ werden vor der endgültigen Manifest-Erzeugung gebaut und vollständig im bisherigen Offline-Gate gehasht/gecacht. Die vier nativen Preview-Dateien bleiben außerhalb des Pflichtcaches. Lokale Builds ohne die optionalen generierten WASM-Dateien funktionieren weiterhin als bisherige DOM-Version; die Produktions-CI verlangt die GPU-Artefakte.

Experimenteller Einstieg: index.html?gpu=1. Ein Worker transkodiert eine einzige gepackte Item-Seite aus UASTC in BC7/ASTC/ETC2/RGBA. Die Worker-Heap-Kopie wird durch Terminierung freigegeben. Ein GPU-Kontext rendert passende normale Rucksack-Slots, DOM-Buttons und Labels bleiben aktiv. Komplexe Set-/Mythic-/Sondereffekt-Slots und andere Texturen bleiben vorerst im Originalpfad. Bei Modal, Kontextverlust oder Fehler werden Originalbilder wieder angezeigt. Kein Save-Schema, keine Kampf- oder Audioänderung. Offline-Reload, Context-Recovery, vier Transcode-Formate und Item-Klicks werden im Browser getestet. Keine Aktivierung standardmäßig, keine Aussage über reale Geräteperformance. Vollständige Multi-Page-Integration und Streaming-Budgets sind noch offen.

### 04b Integritätskorrektur

Der erste WASM-Lauf (46921063859) kompilierte erfolgreich und erreichte die Inventar-Regression nach Prüfung aller vier Transcode-Formate. Der Test benutzte einen frischen Browser ohne Spielerprofil; `go('Held')` ist während `onboard52` gesperrt. Der korrigierte Test erstellt ein echtes Profil, prüft den Reload mit GPU-Opt-in und meldet die tatsächlich gemessenen Skip-Gründe. Slot-Isolation wird nur bei erfolgreich gezeichneten normalen Slots aufgehoben, damit Rang/Itemlevel und Rahmen oberhalb des gemeinsamen Canvas liegen; sie wird beim Verlassen, Modal und Kontextverlust wiederhergestellt. Erneute CI-Abnahme erforderlich.

WebP-Runtime-Entfernung erst nach vollständiger GPU-Abdeckung und Offline-Abnahme. Der aktuelle gemeinsame itemArt()-URL-Vertrag wird zusätzlich von Ausrüstung/Inventar, Händler, Itemvergleich, Beute, Codex, Pfandspiel, Verwertung, Ranglisten-Inspektion und Kampfprojektilen verwendet; Material-Fallback kann ebenfalls auf itemArt() zurückgreifen. Die kanonischen Quellen verbleiben stets im Repository. Keine Originaldateien aus dem Pflichtcache entfernen, solange eine aktive Oberfläche sie benötigt.

### Vollständige GPU-Atlas-Abdeckung

`assets/gpu-atlas-layout-items.json` fixiert Gruppen und Reihenfolge nach maximaler Originalkantenlänge (74/180/192/210/240/256). Der Generator `scripts/build-gpu-atlas-candidate.py` packt je 16 Sprites, extrudiert 2px-Ränder und richtet jede Zellgröße an 4px-Blockgrenzen aus. Teilseiten werden kompakt dimensioniert. Abweichende Quellgröße, fehlende Keys oder besondere Bildprofile blockieren den Build bis zur expliziten Prüfung. Originalpixel vor UASTC werden exakt über den PNG-Roundtrip geprüft. Die gepinnte Toolchain erzeugt und validiert alle 18 Seiten. Der WASM-Build übernimmt die Seiten nach SHA-256-Prüfung in `assets/gpu-runtime/`. Das bestehende Offline-Gate prüft alle bereitgestellten Dateien und schaltet den Release erst nach vollständiger Installation frei. Die KTX2-Kodierung ist verlustbehaftet. Gemessene Größen, Verbraucheraudit und offene Abnahme stehen im [Integrationsstand](asset-pipeline-2.md).

### Offline-Startup-Regression (CI #356)

Der GPU-Qualitätsvergleich scheiterte beim Offline-Neustart (90 s, noch vor der Bildmessung), obwohl die reguläre Browser- und GPU-Inventar-Abnahme bestand. Die vorherige CI #355 bestand. Eine konkrete Race-Bedingung im Cache-Gate wurde abgesichert: ein bereits kontrollierender Worker darf seine vollständige Release-Prüfung offline ohne wartende Registrierung durchführen. Regressionstests decken eine ausstehende Registrierung, Verbindungsverlust und die Ablehnung eines unvollständigen Caches ab. Der Benchmark protokolliert bei Startfehlern Phase, Bootstatus, Worker, GPU-Status und fehlgeschlagene Requests. Alle bestehenden Qualitätsgrenzen und Timeout-Werte bleiben unverändert. Ob diese Race-Bedingung den ursprünglichen CI-Timeout verursacht hat, bedarf der erneuten Browser-Abnahme.
