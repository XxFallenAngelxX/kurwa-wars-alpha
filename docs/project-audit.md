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

## 2026-12-09 – P1 Surgical Precision Integration

Basis: 4472b65, erfolgreich ausgelieferter Build #368 (0.6.2 Alpha). Kein Versionsbump. Freigegeben: Kodex/Identitäten/Lokalisierung und redundante Aktivitäten-Titel. Kein HQ-, Gathering-, Opferraum-, Audio-, Rarity- oder Kampfrework.

- Vorhandene 15 individuelle Gegnerportrait-Overrides und Boss-Portraits bleiben erhalten. Die vollständige Auflösung ergab vor der Korrektur 903 Kodex-Einträge, 404 Basis-Portraits, 39 Bildgruppen mit verschiedenen Namen und 99 zusätzliche visuelle Identitäten. Nach der Korrektur: 503 Bild-/Paletten-Kombinationen, 126 Verweise auf farbliche Varianten, null fehlende Quellen und null Kollisionen zwischen verschiedenen kanonischen Namen. 506 Dungeon-Identitäten wurden zusätzlich gegen Kampf- und Dungeon-Portraits abgeglichen. Gleiche Namen dürfen dieselbe Identität über mehrere Modi behalten.
- Deterministische Paletten werden ausschließlich auf markierte Bild-URLs angewandt; keine neue Datei, keine neue Cache-Architektur. Fog-of-war und Marker-Filter bleiben erhalten. Keine Änderung der Foe-/Boss-Keys, Kodex-Anzahl, XP-Bonusformel oder vorhandener Entdeckungen.
- Kodex nutzt direkt lokalisierte UI-Texte und bestehende Item-/Gegner-/Dungeon-Namensresolver. Cross-Foe-Namen, die im bestehenden Resolver absichtlich unverändert bleiben, werden nicht isoliert im Kodex umbenannt. Vollständige Inhalts-/Übersetzungsabnahme aller anderen Screens bleibt ein eigener QA-Punkt.
- Vier historische Turm-Einträge bleiben für alte Saves/XP erhalten und werden als Meilensteine gekennzeichnet. Die Synchronisierung erfolgt bei regulärem Turmsieg statt erst nach erneutem Laden; keine Änderung von Gegnerwahl, Etagenfortschritt oder Belohnungsformeln. NPC-Simulation wurde nicht angefasst.
- Redundante h3-Titel der vier Aktivitäten entfernt; die bestehende h2-Überschrift bleibt. Keine Änderung von Energie, Loot, Gegnerchance, Progression oder Interaktionspfaden. Leere Markt-Header bei Begegnungen werden nicht erzeugt.
- Isoliert ausgeführter Quellcode-Test des vollständigen Rosters einschließlich Dungeon-Key-Regeln, Portrait-Konsistenz und Palettenabdeckung: PASS. Erweiterte Browser-Regression prüft offline geladene Portrait-Varianten, Silhouetten, DE/EN/RU, Turm-Meilensteine und Aktivitäten-Titel. Vollständige CI-/Geräte-/Live-Abnahme ist separat anhand des konkreten Workflow-SHA nachzuweisen; kein vorweggenommenes PASS.

### Offene, getrennt zu bearbeitende Befunde

- CP/Sockel: socketGem() addiert den Steinwert einmal in item.v; totals() und cpDelta() verwenden diese Werte. Bestätigte Lücke: combatPower() nutzt p.dodge nicht. Bei einer isolierten Level-600-CP-Fixture bleibt CP bei 268095 trotz Dodge-Änderung von 5% auf 45%; HP/Angriff verändern CP. NPC-Ausrüstungs- und Enchant-Auswahl nutzen dieselbe Formel. Keine doppelte Socket-Anrechnung, keine reine UI-Kosmetik. Separater P1-Fix mit Vergleichs-/Ranking-/NPC-Regressionsvertrag und repräsentativem Spielstand.
- Gegner-Equipment: Nicht-VIP kwEnemyProfile() seedet Ausrüstung deterministisch aus Typ, Level und Floor/BossIndex. Elite-/Boss-Sets sind an primäre Fähigkeit und feste Set-Basen gekoppelt. Wiederholte gleichartige Begegnungen können daher identische Ausrüstung liefern. VIP-Loadout-Pfad ist bereits getrennt. Keine Änderungen ohne Encounter- und Balancing-Konzept.
- Spielerbefund Level 600: Mythic dominiert Legendary, Set und Unique. Noch keine bestätigte Ursachenverteilung oder Änderung von Seltenheitsstufen. Repräsentativen anonymisierten Gear-Snapshot und kontrollierte Vergleichsfixtures über Level, Slots, Affixe, Sockets, Enchants und Set-Breakpoints prüfen.
- HQ-Raster und Hintergrund sind ausdrücklich beabsichtigt und bleiben unverändert. Bedienungsflow getrennt analysieren; kein Karten-Architekturwechsel.
- Mine, Schrottplatz, Opferraum/Toilette, Sound-Zuordnung und HQ-Reworks nur als eigene Planungs-/Freigabepakete. Geschlossene Alpha vor Store-Veröffentlichung; keine Behauptung nativer Google-Play-Buildbereitschaft.

## 2026-12-09 – P1 Folge-QA

Build #369 (bf70a6c) ist laut GitHub erfolgreich gebaut und deployed. Unabhängige HTTP-/Geräteabnahme nicht durchgeführt.

- Itemvergleich: Setanzeige zeigte 1/8 statt 2/8 beim geplanten Wechsel auf das zweite Setteil. Reproduziert an Originalfunktionen. Die vorhandene Setdarstellung akzeptiert nun die hypothetische Ausrüstung; alte Seite zeigt den Ist-Stand, neue Seite den Zustand nach Wechsel. Level-Malus schließt inaktive Teile wie im bisherigen Bonusvertrag aus. Keine Änderungen an Setwerten, CP-Formel, Itemgenerierung oder tatsächlicher Ausrüstung.
- Expedition: Startbutton war bei vollem Rucksack aktiv, obwohl der gemeinsame Kampfstart blockiert. Bestehende Sperre und lokalisierte Beschriftung jetzt auch in der Vorschau. Kein neues Inventar-/Kampfverhalten.
- Aktivitäten: Bereits gespeicherte Begegnungen verwendeten den beim Erzeugen hinterlegten deutschen Gegnernamen. Anzeige und Kampfstart verwenden denselben vorhandenen sprachabhängigen Basisnamen-Resolver wie der Kodex; gespeicherte Begegnung und Gegneridentität bleiben unverändert.
- Validierung: 56 Aktivitäts-Regressionsfälle aus dem produktiven Quellcode mit vorhandenen Test-Fixtures ausgeführt, PASS. Sieben isolierte Setdarstellungs-Prüfungen (Ist-/Soll-Zähler, Bonusanzeige, Malus, Unveränderlichkeit und Setwechsel), PASS. Browser-Regression ergänzt; vollständige CI und Live-Abnahme des Folgepakets separat nachweisen.

Weiterhin offen: vollständiger Sprach-/Content-Audit, CP/Sockel-Vertrag und weitere reproduzierte Fehler. Keine neuen UI-/Gameplay-Reworks in diesem Paket. Portraitpaletten aus #369 färben das Bild selbst, nicht nur den Rahmen; keine neu gezeichneten Portraits.

## Aufgaben-/Reputation-Integration und QA

Basis: 33ebd88, Build #370 laut GitHub erfolgreich. Neue Aufgaben verwenden vorhandene Counter und Reward-Funktionen; drei kombinierte Tagesziele, 8–13 Wochenaufgaben, separate Perioden-Claims, manuelle Daily-Login-Währung. Bestehende Tagesaufgaben/Save-Keys unverändert. Kein Reputationsshop, keine Mine-/Schrottplatz-/HQ-/Toiletten-/Hauptleisten-Änderung. Händler-Materialbestand heißt korrekt „Verfügbar“ statt „Im Rucksack“; Meldung bei abgelaufenen Angeboten ist DE/EN/RU lokalisiert.

74 isoliert ausgeführte Aktivitäts-Regressionsprüfungen PASS, einschließlich 18 neuer Fälle zu Wochenwechsel, Mehrfachzielen, Claim-Idempotenz, Profiltrennung, Save-Rollback und lokaler Zeitrückdatierung. Browser-Regression ergänzt (Portraitbadge, echte manuelle Abholung, Offline-Speicherung, Daily/Weekly/Login-Tabs). Gesamte CI-/Live-/Geräteabnahme steht noch aus. CP-/Sockel-Formel bleibt separates offenes QA-Paket; keine pauschale Balanceänderung. Siehe architecture-roadmap.md für konkrete Alpha-Defaults und Einschränkungen.

## Shop- und CP-Folge-QA (0.6.2 Alpha)

Basis: 40e976d, Build #371 laut GitHub erfolgreich. Shop-Rework umfasst regulären Händler, dessen GM-Ansicht und die bereits deaktivierte Kristallshop-Vorschau. Gemeinsame Präsentation für sechs Angebote, vorhandene Detail-/Kauf-/Refresh-Pfade und GM-Filter bleiben erhalten. Neue Farbzuordnung nutzt die bestehende tatsächliche Itemqualität (Set/Mythic etc.), Händler-Timer und Refresh-Beschriftung sind DE/EN/RU. Kristallpakete bleiben 80/250/600/1500, sämtliche Kaufbuttons deaktiviert. Kein neuer Preis, keine Zahlung, kein Reputationsshop.

CP: gemeinsamer combatPower()-Score verwendet jetzt die bestehende gleichstufige Ausweichformel kwDodgeAgainst(). Erwarteter eingehender Schaden wird mit Trefferwahrscheinlichkeit multipliziert, effektive HP durch diese Wahrscheinlichkeit dividiert; bestehender Rüstungs-/Recovery-Vertrag und Mythic-Wrapper bleiben. Bei 0 Dodge entspricht dies der früheren Formel. Attribute und bereits in item.v gespeicherte Socketwerte werden nicht doppelt addiert. Beide Waffenklassen behalten ihre Primärattribute; nicht relevante Attribute und bereits erreichte Caps können weiterhin 0 Delta ergeben. Rangliste, Itemvergleich und NPC-Gearwahl nutzen den gemeinsamen Score; NPC-Auswahl kann sich dadurch erwartungsgemäß ändern, Kampfrunden-/Stat-/Loot-/Preisformeln bleiben unverändert.

Vergleich bei mehr als 5 Level Differenz zeigt keinen fiktiven Wechsel-CP/Charakterdelta mehr; bestehende Equip-Sperre bleibt. Set-Vorschau nutzt bei gesperrtem Wechsel den aktuellen Ausrüstungsstand. Equip-/Unequip-Meldungen lokalisiert.

34 isolierte CP-Fälle (5 Gemfamilien × 2 Waffenklassen, exakte Swap-Deltas, Caps, nicht mutierende Vorschau), 16 Shop-Präsentationsfälle (6 Plätze, korrekte Aktionen/Währung, GM- und Kristallvorschau ohne Guthaben-/Bestandsmutation), bestehende GM-Shop-Regressionssuite und JS-Syntaxprüfungen: PASS. Browser-Regression ergänzt (tatsächliches Socketing und Equip, gesperrter Wechsel, sechs Shopplätze, Detailpfad und nicht kaufbare Kristallpakete). Vollständige CI-/Geräte-/Live-Abnahme separat nachweisen; kein visueller Browser-Test lokal ausgeführt. Weitere allgemeine QA und Seltenheits-Balance-Audit bleiben offen. Mine, Schrottplatz, Toilette, HQ und Hauptnavigation nicht angefasst.

## UI-/Markt-Folge-QA

Basis: 04fe16b; Build #372 laut GitHub erfolgreich. Vorherige CP-/Sockel-Korrekturen bleiben erhalten. Freigegebene UI-Arbeiten: redundante h2 von Brett/Schwarzmarkt/Kristallshop ausgeblendet, kompaktere Aufgabenkarten mit vorhandener Art und Fortschrittsindikatoren, RC-SVG-Coin und 7-Abholungen-Visualisierung, Badge unten links am Portrait mit unverändertem XP-/Inventarraster, wiederverwendbarer Nameplate-Hook, überarbeitete deaktivierte Kristallshop-Vorschau. Gemeinsame alte Aktivitätsmeldung wird nicht mehr fälschlich unter Brett/Markt angezeigt. Keine Bildgenerierung und keine zusätzlichen Kauf-/Shop-Previews.

Schwarzmarkt: 20–30 deterministische, unterschiedliche Produkt-IDs pro UTC-Tag, Cash-/Material-/RC-/Kristallzahlungen getrennt und gefiltert, alte vier Kaufzähler erhalten; bestehender Material-/Gem-Stash- und Pending-Fund-Pfad. Keine neue Premium-Zahlungslogik. 88 isolierte Aktivitätsfälle bestanden (74 bestehende, 14 neue inkl. 365 Tage Sortiment, Wallet-Deltas, Limits, volle Tasche, Save-Rollback, Filter, stale day, RC-Rangerhalt). GM-Shop-Suite und 16 Shop-/Kristall-Präsentationsprüfungen bestanden. Browser-Regression erweitert; vollständige CI und visuelle Geräteabnahme des Pakets stehen bis zum konkreten erfolgreichen Workflow aus. Preise und Mengen sind neue initiale Testwerte, keine abgeschlossene Ökonomieabnahme. Weitere Rarity-/Balance-/Core-QA weiterhin offen.

## Händlerrotation / CI-Folgefix

Build #373 schlug in test-virtual-players.mjs fehl: der Fixture-Extractor las nur die erste Zeile der inzwischen mehrzeiligen kwMarketOffers-Funktion. Zusätzlich verwendete der NPC-Materialtausch noch die alte Cash+Material-Schnittstelle. Der vollständige Funktionsblock wird übernommen; NPCs behalten die vier bisherigen Tauschziele und zahlen nur Material entsprechend dem neuen Vertrag, ohne neue NPC-RC-/Kristallmechanik. 51 isolierte NPC-Regressionsprüfungen bestanden.

Regulärer Händler jetzt 15 Minuten statt sechs Stunden, Live-Timer, gemeinsamer degressiver Zeitpreis (kwTimeSkipCost), identitäts- und quotengeprüfter Refresh, Save-Rollback, keine Abbuchung bei unzureichendem Guthaben oder abgelaufener Warenrotation. Bestehende GM-Shop-Suite, 16 Präsentationsprüfungen und zusätzliche Preis-/Refresh-/Rollback-Prüfungen isoliert bestanden. Vollständige CI-/Browser-/Live-Abnahme noch ausstehend. Die universelle Formel ist für weitere Timer verfügbar; keine neuen Bau-/Reise-Abkürzungsaktionen in diesem Paket.

## Kristallshop – Mockup-Integration

Basis: 9bd81ac, Build #374 mit erfolgreicher CI und Deployment. Freigegeben ist ausschließlich der Kristallshop (Referenzbild 33104.png). Originale Artwork-Ausschnitte ohne statische Preis-, Guthaben- oder Buttontexte sind als lokaler, kompakter WebP-Atlas eingebunden. Dynamisches Guthaben, drei Benefit-Zellen, sechs Paketkarten (80/250/600/1500/3000/6500), 3×2 Raster, Sticker, Gold-Akzente und City-Footer. Der letzte Sticker bezeichnet die größte Paketmenge statt eines ungeprüften Preis-Leistungs-Vorteils. DE/EN/RU, bestehender Rückweg und deaktivierte Vorschau bleiben. Keine Echtgeldzahlung, keine neuen Guthabentransaktionen, keine Änderungen an Händler, Schwarzmarkt, Gameplay, Inventar oder Hauptnavigation. Artwork-Auflösung ist eine kompakte Alpha-Fassung; Geräteabnahme und vollständige CI folgen getrennt. Bestehende Browser- und Merchant-Regressionen auf sechs Pakete und korrektes Layout erweitert.

## Händlerportrait und Profilkosmetik – Folge-QA

Basis: b1e1b59, Build #375 erfolgreich gebaut und deployed. Händlerportrait verwendet contain statt cover; eigene responsive Header-Rasterzellen für Portrait, Identität und Sprechblase. Drei kostenlose Nameplate-Stile (Classic/Royal/Neon) werden über die bestehende Profilbearbeitung gespeichert und bei Save-Fehler zurückgerollt. Royal ist der Standard bei alten oder unbekannten Werten. Vollbreite RC-Leiste innerhalb des Portraitrahmens, XP als eigene unterste Zeile; keine Änderung am Inventarraster. Manuell abholbarer Tagesbonus jetzt 5 RC statt 1, keine rückwirkende Gutschrift, Rangschwellen unverändert. Sammelmarken zeigen kumulierte Coins statt behaupteter historischer Login-Tage. 88 Aktivitätsprüfungen, bestehende GM-/Händlerregressionen sowie neun isolierte Profilkosmetik-Prüfungen bestanden. Browserregression für drei gespeicherte Stile, RC-Geometrie und Händlerdialog erweitert. Vollständige CI und visuelle Geräteabnahme noch offen. Keine weiteren Gameplay-Reworks oder Versionsänderung.
