# Audit: Server, Shop, VIP, Banner und Spieleridentität

Stand: 19.12.2026. Ausgangsrevision `c69fb4c`, Arbeitsbaum vor Beginn sauber. Quellcode-Audit mit gezielten Funktionsregressionen; keine vollständige Performance-Messung, Geräteabnahme oder Prüfung eines entfernten Servers. Keine Änderung der Spielversion oder des Save-Schemas.

## Befunde und Bearbeitungsstand

| Priorität | Befund / Beleg | Auswirkung | Stand |
| --- | --- | --- | --- |
| P1 | `scripts/dev.mjs` lieferte beliebige lesbare Dateien innerhalb des Projektverzeichnisses aus. | Bei Netzwerkfreigabe konnten Repository-Metadaten oder dort abgelegte Konfigurationen zugänglich werden. | Öffentliche Pfade begrenzt; reale Pfadauflösung prüft zusätzlich Verzeichnisverknüpfungen. HTTP-Regressionsprüfungen vorhanden. |
| P1 | Dev-Server fest auf `127.0.0.1:8080`; Origin des optionalen Dialogdienstes ebenfalls fest auf Port 8080. | Kein konfigurierbarer IP-Betrieb; anderer Port brach den Origin-Vertrag. | Modi lokal/Server, validierte IP/Port-Konfiguration, TLS und dynamischer lokaler Origin. Dialogdienst im Servermodus gesperrt. |
| P1 | `src/host/register-sw.js` lehnt den Start ohne sicheren Kontext und Service Worker ab. | Eine normale HTTP-LAN-Adresse lädt die Seite, startet das Spiel aber nicht. | TLS-Betrieb vorbereitet und dokumentiert. Tatsächliches Zertifikat/Proxy muss beim Zielserver eingerichtet werden. |
| P1, offen | `serverSave`, `serverFlush`, `serverPortal` in `04-progression.js` sind Platzhalter; `save()` delegiert bei `KW_SERVER_BOOT` an `serverSave()`, das `false` zurückgibt. | Die vorhandenen Hooks sind kein funktionsfähiges Konten-/Cloud-Save-System. | Kein künstliches Aktivieren von `KW_SERVER_BOOT`. Hosting und späteres autoritatives Backend getrennt behandeln. |
| P1 vor Online-Wirtschaft, offen | `premiumPurchase()` in `08-inventory-loot.js`: jedes der sechs Pakete kostet 1 Gold; das größte gewährt 6.500 Kristalle und 65 RC. | 10.000 Kristalle sind so bereits durch zwei Käufe für 2 Gold erreichbar. RC beeinflusst den VIP-Rang. Ein kosmetischer Preis allein erzeugt keine belastbare Ökonomie. | Vorläufigen Testkauf und spätere reguläre Kristallquellen ausdrücklich festlegen; keine eigenmächtige Preisänderung in diesem Audit. |
| P2 | Das eingecheckte generierte Engine-Bundle enthielt ältere Material-/Inventarbehandlung als die aktuellen Quellen. | Direkte statische Auslieferung ohne Build konnte einen älteren Funktionsstand verwenden. | Generierte Engine und Release-Manifest neu gebaut; Server-Startbefehl baut vor Auslieferung. |
| P2 | Ursprünglich nur drei kostenlose Namensrahmen ohne Besitz-/Kaufmodell. | Banner und Porträtrahmen waren nicht separat kaufbar. | Separates Kosmetikmodul mit 9 Bannern und 7 Porträtrahmen; eigener Bereich im Kristall-SHOP mit drei Reitern, Kauf, Vorschau und Ausrüsten. |
| P2 | Spieler und simulierte Rivalen verwendeten denselben Pool mit zehn Bildern. | Spielerbilder kamen auch bei Arena-Gegnern vor. | Sieben neue exklusive Spielerporträts (vier Menschen, zwei Elfen, ein Zwerg), eigener NPC-Pool, kompakte Bildauswahl und kompatible Zuordnung alter Profile umgesetzt. |
| P2, offen | `weaponClass()` und `totals()` in `04-progression.js` skalieren Nahkampf mit Attribut 0 und Fernkampf mit Attribut 2, jeweils Faktor 2,2. Der reguläre Trefferablauf in `tick()` verwendet denselben Schadens-/Ausweichpfad. | Attribut- und Animationseffekt existieren, aber keine grundlegende Distanz-, Annäherungs- oder Angriffsrhythmus-Mechanik. Der Eindruck ähnlicher Kämpfe ist nachvollziehbar. | Gemeinsames waffenabhängiges Regelpaket für Livekampf und Simulation entwickeln. |

## Architektur und Optimierung

Bereits umgesetzt: Der ehemalige Dev-Server ist ein Einstieg mit drei getrennten Zuständigkeiten: `server/config.mjs` validiert Startparameter, `server/static.mjs` liefert öffentliche Dateien aus, `server/dialogue.mjs` enthält den optionalen Dialogadapter. `server/start.mjs` verbindet HTTP/TLS und Routen. Im Servermodus entfällt das erneute Kompilieren bei jeder Bundle-Anfrage. Der klassische Engine-Build und seine Manifest-Reihenfolge bleiben erhalten.

Nächster sinnvoller Schnitt ist `06-combat-world-ui.js`: rund 320 KiB mit Kampfzustand, VIP-Karten, Effekten, Inspektion und vielen Seitenansichten. Zuerst statische VIP-Definitionen, dann Kampfregeln, dann Darstellung entlang bestehender Funktionsgrenzen trennen. Keine zweite Kampfberechnung und kein paralleles Save-System hinzufügen. Bereits vorhandene Tests extrahieren teilweise Quellabschnitte; diese beim Verschieben ausdrücklich anpassen.

Auch `02-chat-dialogue.js` (~234 KiB) und `quests-localization.js` (~200 KiB) enthalten große Datenblöcke. Dateigröße allein belegt keinen Laufzeitfehler. Erst Browserprofiling von Start, Kampf und Ansichtswechseln entscheidet über zusätzliche Laufzeitoptimierungen.

## Umgesetzter SHOP-Bereich

Der bestehende SHOP mit den Kristallkäufen besitzt nun drei Reiter: **Kristalle · Banner · Rahmen**. Beim Ausrüstungshändler wurde kein neuer Eintrag ergänzt. Sechs Kristallpakete bleiben erhalten. Nur Klassisch ist als Standardbanner kostenlos; alle weiteren Banner müssen im SHOP freigeschaltet werden. Alle Auswahltexte sind in DE/EN/RU verfügbar. Neue Ornamente bestehen aus SVG und CSS; keine zusätzlichen Bilddownloads.

| Bereich | Kostenlos | Kaufbare Auswahl und Kristallpreis |
| --- | --- | --- |
| Banner am Namen | Klassisch | Krone & Lorbeer 100; Neon 150; Glut der Schmiede 250; Waldpakt 500; Runenwacht 750; Mitternacht 1.000; Sternenbund 1.500; Sonnenkrone 2.500 |
| Porträtrahmen | Ohne Rahmen | Kupferkante 100; Eisenwacht 250; Dornenkranz 500; Runensiegel 750; Polarlicht 1.000; Goldene Garde 1.500 |

Preise sind bewusst niedrig angesetzte Alpha-Werte; keine 10.000-Kristall-Pflicht und keine künstlichen Streichpreise. Der Testkauf für 1 Gold bleibt ein separates offenes Wirtschaftsthema.

Stabile IDs, Besitz und beide Ausrüstungsplätze liegen unter dem optionalen Feld `s.cosmetics` im bestehenden Charakter-Save. Alte Saves brauchen keine Pflichtmigration und bekommen ohne Freischaltung ausschließlich das kostenlose Standardbanner Klassisch. Bisher kostenlos angelegte Royal-/Neon-Auswahlen werden nicht automatisch als gekaufter Besitz gewertet. Käufe ziehen einmalig Kristalle ab und rüsten direkt aus; vorhandene Stücke kosten beim Wechsel nichts. Ungültige IDs, fehlender Besitz, Doppelkauf und unzureichendes Guthaben werden abgelehnt. Fehlgeschlagene Speicherung stellt Guthaben und Kosmetikzustand wieder her. Banner und Rahmen geben keine Kampfboni. Der Banner ist auch im Profil-Editor auswählbar; ein Wechsel erhält den Porträtrahmen. Im Kampf nutzt der Rahmen eine eigene Overlay-Ebene neben den bestehenden Status-Effekten.

## Reihenfolge der anschließenden Umbauten

1. **Banner und Shop – umgesetzt:** siehe Auswahl und Preise oben. Weitere Motive können dem zentralen Katalog ergänzt werden. Vor endgültigem Preisbalancing die regulären Kristallquellen festlegen.
2. **VIP:** Profil-/Reputationsrang und VIP-Gegnerbegegnungen unterscheiden. Bereits vorhandene 20 Reputationsränge und `kwReputationGameplayFactor()` inventarisieren, dann Texte, Fortschritt, Vorschau und Vorteile konsistent aus denselben Definitionen rendern. Keine zusätzliche VIP-Währung. NPC-Bosse und ihre Signaturkarten bleiben ein eigener bestehender Encounter-Pfad.
3. **Spielerporträts – umgesetzt:** sieben eigene WebP-Einzelbilder und drei Herkünfte; alte Bilder aus beiden Spieler-Auswahlen entfernt. Stabile Porträt-IDs, feste Zuordnung alter Avatarwerte und separater NPC-Pool. Weitere Rassen sind noch offen: Die Bildgenerierung erreichte nach sieben Grafiken ihr Nutzungslimit.
4. **Spürbarer Nah-/Fernkampf:** Waffen als Auslöser, keine feste Klassenbindung. Als erste Designvariante Nahkampf mit Druck/Deckungsbruch und Fernkampf mit Anvisieren/Präzision prüfen. Vor Umsetzung genaue Trigger, Dauer, Grenzen und Gegenmechanik festlegen; bloße unterschiedliche Schadensmultiplikatoren erfüllen das Ziel nicht. Dieselbe Regelberechnung muss Livekampf, Überspringen, Arena, NPC-Simulation und VIPs versorgen. Status, Animation und Protokoll müssen die Wirkung zeigen. Vergleichbare Ausrüstung und feste Seeds für beide Stile und gemischte Gegner prüfen.
5. **Echtes Server-Backend:** Identitäten, serverseitige Berechtigungen, versionierte Zustände, Konfliktbehandlung und autoritative Währungs-/Kauftransaktionen umsetzen. Browserprofile und GM-Schalter sind keine Serverberechtigungen. Erst danach globale Rangliste oder synchronisierte Käufe zusagen.

VIP-Rework, zusätzliche Rassen, neue Kampfregeln und Konten-Backend sind anschließende Pakete und noch nicht umgesetzt. Der jetzige Startmodus transportiert keine lokalen Saves zu einem anderen Origin.

## Verifikation dieses Pakets

- `node scripts/test-player-portraits.mjs` und `node scripts/test-player-portraits-browser.mjs`: sieben eigene Motive, drei Herkünfte, kostenlose Auswahl, Altprofil-/Speicherkompatibilität, kompaktes Fünf-Spalten-Raster ohne zusätzliche Scrollfläche, stabile IDs, Gegnertrennung und Offline-Decoding erfolgreich.
- `node scripts/test-cosmetics.mjs`: 16 Katalogeinträge, Besitz/Ausrüstung, alte Saves, Kaufgrenzen, Doppelkauf, Speicher-Rollback und DE/EN/RU erfolgreich.
- `node scripts/test-cosmetics-browser.mjs`: echte SHOP-Navigation, Käufe beider Kategorien, 320/390/1280-Pixel-Ansichten, Porträtrahmen, Profilwechsel des Banners, Neuladen, Offline und Händlertrennung erfolgreich.
- `node scripts/test-browser-runtime.mjs`: bestehende mobile/desktop Chromium-Regression einschließlich Offline-Start, Profile, Shop, Inventar und GM-Editor erfolgreich.
- `node scripts/test-server.mjs`: Konfiguration, Starts beider Modi, Bundle, Dialog-Isolation, Pfad-/Verknüpfungsgrenzen und 745 PWA-/Optional-/Audio-Dateien erfolgreich.
- `node scripts/test-combat-stats.mjs`: Attribute/Waffen, Ausweichen, Affixe, 15.000 VIP-Loadouts und 34 CP-Prüfungen erfolgreich.
- `node scripts/test-gm-shop.mjs`: Angebote, Zugriff, Kauf, Kristall-/RC-Testpakete und Speicher-Rollback erfolgreich.
- `node scripts/test-update-reload.mjs`: Update, Offline-Fallback, Speicherfehler, konkurrierende Tabs und Material-/Inventar-Recovery erfolgreich.
- `npm run build` und `npm run check`: erfolgreich, einschließlich 784 Asset-Keys und gemeinsamer Skriptsyntax.

Reale TLS-Verbindung, entfernte IP, Firewall, physische Mobilgeräte und CI/Deployment wurden in diesem Paket nicht geprüft. Die aufgeführten Ergebnisse sind lokale Prüfungen. CI/Pages-Veröffentlichung werden separat anhand der exakten Commit-SHA und der ausgelieferten release.json geprüft. Eine Serverinstallation gehört nicht zu diesem Paket.
