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

## Vorhandene CI-Pipeline

Datei: .github/workflows/validate-progression.yml; Workflow „Validate progression patch“. Push-Trigger main, fix/**. Ubuntu-latest, Node 22, 10-Minuten-Timeout, contents:write zum Rückschreiben des generierten Builds.

| Reihenfolge | Schritt |
| --- | --- |
| 1 | Checkout, Node-Setup |
| 2 | Branding-Import ausschließlich fix/kurvflict-branding (wenn der definierte Quellpfad existiert) |
| 3 | Pillow 11.3.0, scripts/build-vip-icons.py |
| 4 | npm run build |
| 5 | 20 automatisierte Testbefehle: Production-Audio, Activities, GM-Sandbox, Virtual Players, Combat Stats, Gear Progression, Combat FX, Combat Audio, Shrine Chamber, Forge Assets, Loot Reveal, Revive Set, Epic Mechanics, Dungeons, Codex Speed, Chat Dock, Guide Art, Offline Audio, Update Reload, VIP Signatures |
| 6 | npm run check |
| 7 | playwright-core temporär installieren; scripts/test-browser-runtime.mjs mit vorhandenem Chromium ausführen |
| 8 | Bei Erfolg geänderte Artefakte (Engine, SW-Version, Registry, VIP-Atlas; auf Branding-Branch zusätzliche Branding-Dateien) im selben Branch committen/pushen |

Die Marker-Encounter-Spezialsuite `node scripts/test-marker-encounter.mjs` existiert, ist aber im Workflow nicht als eigener Schritt eingetragen. Bei Isaac-Änderungen manuell ausführen. Das ist eine dokumentierte CI-Abdeckungslücke, keine in diesem Dokumentationspatch vorgenommene Pipelineänderung.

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

Aktuelle Pages-Veröffentlichung erfolgt aus main/root. GitHub Actions und Pages sind separate Läufe. Der Quellen-Push kann zuerst Pages auslösen, bevor der CI-Bot den neu generierten Stand committed. Deshalb den finalen Git-Stand, den erfolgreichen Validierungsrun und das Pages-Deployment des generierten Commits kontrollieren. Kein Build-Gate zwischen den beiden Workflows behaupten. Bei CI-Fehler Ursache beheben, Tests nicht zur Umgehung löschen. Branch nicht force-pushen. Bei konkurrierenden Commits neuen HEAD prüfen und Änderungen zusammenführen.

Alternativ statisch nach erfolgreichem Build auf HTTPS-Hosting ausliefern; keine Node-API auf Pages. Keine native Android-Paketpipeline im Repo.

## PWA und Offline-Cache

- index.html/gm.html laden Host-Skripte, Registry, Weltlayout; engine-bridge wartet auf kwOfflineReady und GM-Freigabe, lädt Engine einmal direkt, prüft Bootabschluss. manifest.webmanifest setzt Standalone, relative Scope/Start-URL und 192/512 PNG-Icons.
- SW-Registrierung mit updateViaCache:none. Online-Start prüft neue Version (Erkennung bis 12 s; bei bekanntem Worker bis 30 s auf Zustandswechsel), danach vollständiger Cache-Handshake. Ein verifizierter älterer Stand kann starten, wenn der neue noch nicht verfügbar ist.
- Shell: KW_RELEASE-spezifisch, bei Wiederverwendung Git-Blob-Hash prüfen. Art: Inhaltsversions-URLs, gemeinsame Art-Cache-Basis, unveränderte Bilder wiederverwenden. Audio: KW_AUDIO_RELEASE-spezifischer Cache für KW_AUDIO_BANK.files. SW unterstützt Byte-Range für Audio.
- Sechs parallele Download-Lanes; 30 s Inaktivitätslimit je Fetch, 120 s ohne Fortschritt beim Start-Handshake. Teilweise Downloads werden nicht als vollständiger Release freigegeben. Kein garantierter Schutz gegen Browser-Speicherbereinigung.
- Offene Spieltabs prüfen beim Online-/Sichtbarkeitswechsel und alle fünf Minuten. Reload erst bei sicherem Spielzustand und erfolgreichem Save; laufender Kampf, Eingabe oder Placement-Editor blockiert. Keine erzwungene Aktualisierung mitten im Kampf.
- Bei Fehler: Logs/Netzwerk/Cache-Manifest prüfen, Build und Veröffentlichung verifizieren; nicht pauschal LocalStorage löschen. Origin-Wechsel bedeutet getrennte Saves.

## Grafik und Audio im Build

Registry enthält im geprüften Stand 776 kanonische Grafik-Keys; Offline-Manifest 899 Shell-/Grafikpfade, zusätzlich 35 OGG und 2 MP3 in der aktiven Audiobank. Diese Zahlen sind ein Audit-Snapshot, keine festen Limits. Nicht alle 1.205 Asset-Dateien des Repos sind Laufzeitdateien. Weitere Audio-Quellen und optionales Forge-Material sind nicht automatisch im Release-Cache. [Grafikworkflow](portrait-assets.md), [Audio](audio-audit.md).

## Wartungsregeln

Quellcode/Assets ändern, nicht generated-Dateien von Hand. Versionsnummer nicht ohne freigegebenen Meilenstein ändern. Tests und Dokumentation bei konkretem Verhaltenswechsel aktualisieren. IDs, Save-Keys und Cache-Protokoll nur mit eigener Migration ändern. Rückwärtskompatibilität von gespeicherten Profilen und realen Geräten bleibt ein eigenes Abnahmethema.
