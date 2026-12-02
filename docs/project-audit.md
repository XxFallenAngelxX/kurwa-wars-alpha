# Projektaudit und Entwicklungsreife

Stand 02.12.2026, geprüft gegen df6971d. Empfohlener und normalisierter Meilenstein: 0.6.2 Alpha. Keine Prozentangabe zur Fertigstellung: Es fehlt ein verabschiedeter vollständiger 1.0-Scope, gegen den sie gemessen werden könnte.

## Reifegrad

| Bereich | Befund | Abnahme vor Beta |
| --- | --- | --- |
| Kernspiel | Spielbarer Progressionsloop, acht Gear-Slots, fünf Attribute, Loot, Handel, Energie, Reisen, Talente/Set- und Waffeneffekte | Vollständige Spielpfade über längere Progression, Save-Kompatibilität |
| Content | Dungeons, Tower/Event/Märchen, 15 VIPs, 54 Signaturkarten, 100 kosmetische Erfolge | Endgültiger Content-Scope, Rechteprüfung, vollständige Texte/Assets |
| Wirtschaft | HQ, fünf Fahrzeuge, Crafting, Aktivitäten, Expeditionen, Materialien | Langzeit-Balance, Engpässe, skalierende Preise und Belohnungen |
| NPC-Simulation | Lokale persistente Rivalen und separater GM-Pool | Modellvalidierung gegen reale Testspieler; keine Retention-Prognose als Tatsache |
| UI/UX | Mobile und Desktop, direkte DOM-Engine, Tooltips, Filter | Reale Geräte, kleine Viewports, Querformat, Touch/Lesbarkeit, Accessibility |
| Technik | Deterministischer Build, PWA, Hash-Caching, Tests, GM-Werkzeuge | Update-/Recovery-Tests auf Zielgeräten, Performance/Downloadgröße, sichere Veröffentlichung |
| Audio | Kuratierte aktive Bank; weitere Produktionsaufnahmen vorhanden | Zuordnung, Hörtest, Lautheit und Lizenzinventar |
| Veröffentlichung | Statische Web-Alpha, lokale Saves; keine native Store-Pipeline, kein echter Multiplayer | Zielplattformen und 1.0-Umfang entscheiden; Datenschutz, Rechte, Store-Anforderungen falls relevant |

0.4 wäre für einen bereits integrierten, spielbaren Funktionsumfang konservativ; 0.6.2 beschreibt eine fortgeschrittene Alpha angemessen. Eine höhere Patch-Zahl misst nicht automatisch Fortschritt.

## Versionierungs- und Phasen-Gates

- Frühe Alpha (Zielbereich 0.1–0.3): Kernschleife und grundlegende Technik.
- Fortgeschrittene Alpha (0.4–0.6): Systeme, Inhalte, Integrations- und Balancing-Arbeit; Änderungen noch möglich.
- Beta (Zielbereich 0.7–0.8): explizit verabschiedeter 1.0-Scope, Feature-/Content-Freeze für diesen Scope, stabile Saves/Updates, reproduzierbarer Build, keine bekannten blockierenden Fehler, systematische Spielertests. Kein automatischer Eintritt anhand der Nummer.
- Release Candidate (Zielbereich 0.9): freigabefähiger Stand, keine offenen Release-Blocker; finale Regression, Geräte-, Rechts- und Distributionsabnahme.
- 1.0.0: ausdrückliche Release-Freigabe. Danach PATCH für freigegebene Wartungsreleases, MINOR für kompatible Funktions-/Content-Meilensteine, MAJOR für bedeutende inkompatible Änderungen. Kein Pflichtbump je Commit, auch nach Release nicht.

Die Nummernbereiche sind eine vorgeschlagene Projektkonvention und kein allgemeines Gesetz der Spieleindustrie. Der aktuelle Alpha-Status ist unabhängig vom Label der Entwicklungsbranch. Git-SHA/Hash-Builds sind keine Spielversion. Kein Zurücksetzen von Saves durch die Normalisierung 0.62.12 → 0.6.2.

## Korrigierte historische Auditbefunde

- LF-Zeilenenden sind über .gitattributes geregelt.
- Kein Engine-Iframe mehr: klassisches Script im Haupt-DOM. Manifest-Reihenfolge und Wrapper bleiben verbindlich. DOM-Regionen können bei Render weiterhin ersetzt werden; Layout/Leseposition müssen getestet werden.
- Kampfporträts, Dialogslots, Kartencompositor und Lootkarten wurden stabilisiert. Automatische Tests sind keine visuelle Freigabe aller Geräte. Fuhrpark-Geometrie wird über fünf Fahrzeuge, drei Sprachen, drei Vertragszustände und vier Viewports geprüft.
- Combat-Log: kombinierbare lokal gespeicherte Filter; exakt unterer Rand für Auto-Scroll, keine LP-Vorher-/Nachher-Zeilen. Die aktuelle Regression prüft das Verhalten einschließlich eines Pixels Abstand.
- Save-Recovery: aktuelle Schemata validieren; ungültige Daten vor Neustart gesichert, bei gescheitertem Backup keine Schreibfreigabe. Konfliktschutz für andere Tabs.
- Einzeldateien/Registry statt Legacy-Grafikpacks. Grafik-Audit ist read-only; kein Nachweis, dass jede einzelne Grafik bereits visuell oder lizenzrechtlich abgenommen wurde.
- Aktive Audiobank ist nicht identisch mit allen importierten Aufnahmen. [Audio-Audit](audio-audit.md).

## Offene technische Punkte

- CI-Konfiguration: Pages-Artefakt erst nach erfolgreicher Validierung; Marker-Spezialtest explizit enthalten. Die erstmalige erfolgreiche Ausführung und Pages-Quelle GitHub Actions prüfen. Historische Auditbasis df6971d bleibt für unveränderte Spielsysteme maßgeblich.
- Keine vollständige Playwright-/Geräteabnahme auf iOS/Safari oder allen Android-WebViews behaupten. Nativer Store-Build nicht vorhanden.
- Kein echter Server-Multiplayer, Cloud-Save, Anti-Cheat, bezahlter Shop oder Werbenetzwerk. Solche Features sind nur Release-Blocker, wenn sie Teil des verabschiedeten 1.0-Scope werden.
- Aktive Sound-Zuordnung, visuelle Asset-Konsistenz, Lizenzrechte an Drittmaterial und Referenzfiguren, Performance und Balance anhand echter Tests prüfen.
- Der GM-Modus ist ein lokales Testwerkzeug; GitHub-Schreibzugriff für Placement unterliegt realen GitHub-Rechten.

Auditbasis: [Buildpipeline](build-pipeline.md), Quellcode, registrierte Assets und Tests am genannten Commit. Keine neue Gameplay- oder UI-Änderung in diesem Audit.

## Nachtrag zur Asset-Pipeline

Der Produktionstest deckt die 18 KTX2-Seiten, 234 Itemgrafiken, den WebGL2- und Canvas-2D-Pfad sowie den Offline-Cache und die Spielstandintegrität ab. Desktop- und Mobile-Viewports sind in Chromium geprüft. Die Grafikabnahme umfasst getrennte Messungen unter SwiftShader und auf einer Radeon RX Vega. Für reale Android-WebViews und Steam-Wrapper steht die Abnahme aus. Die Messdaten, Quell-SHAs und Deployment-Nachweise stehen im [Integrationsstand](asset-pipeline-2.md).
