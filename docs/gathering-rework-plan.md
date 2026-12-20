# RPG-Reworks für Mine und Schrottsuche

Entwurfsstand: 19.12.2026. Gesucht sind neue Spielmechaniken, die auf dem bestehenden Charakter-RPG aufbauen. Die Mine ist gemäß dem bestätigten Kartenentwurf umgesetzt. Die Schrottsuche bleibt ein gesonderter künftiger Rework.

## Verbindlicher Maßstab für den Rework

Ein Rework muss verändern, was der Spieler tut, welches Ziel er verfolgt und wie das Ergebnis zustande kommt. Neue Auswahlkarten, mehr Zufallsereignisse oder zusätzliche Schritte vor derselben Fundberechnung erfüllen das nicht.

Figur, echte Ausrüstung, Attribute, Gegner, automatische Kämpfe, Werkzeuge, Garage und Fuhrpark tragen die neuen Abläufe. Keine fremden Brett-, Farben-, Match- oder Geschicklichkeitspuzzles. Die beiden Aktivitäten dürfen ihre Oberfläche und gemeinsame Infrastruktur teilen; ihre Hauptentscheidungen und Erfolgsbedingungen müssen verschieden sein.

## Mine: interaktive Karte und dauerhafte Lager

Umgesetzt als eigenständige Mine ab Charakterlevel 50. Auch die Edelsteinwerkbank wird ab Level 50 freigeschaltet. Der visuelle Entwurf mit dunklem Fels, kaltem Kristalllicht und Metallrahmen ist die Grundlage.

### Spielablauf

1. Einen der drei verbundenen Wege wählen. Auswahl betrachtet einen Knoten; der separate Geh-Befehl kostet 2 Ausdauer. Die Figur kann nicht durch die Karte teleportieren.
2. Die aktuelle Ader für 10 Ausdauer abbauen. Die Grundzeit beträgt drei Minuten. Werkzeug und das wirksamste aktive Lager verkürzen diese Zeit. Der aktuelle Knoten muss gesichert werden, bevor die Figur weiter absteigt; bereits besuchte Vorgängerknoten bleiben als Rückweg verfügbar.
3. Während des Abbaus treten drei gespeicherte Begegnungen auf. Einige Gegner verschwinden im Seitengang, andere müssen mit der tatsächlichen Figur und vorhandenen Kampfregeln besiegt werden. Offline-Zeit überspringt keine ausstehenden Kämpfe.
4. Nach Ablauf der Förderzeit und Sicherung aller Begegnungen die zu Beginn des bezahlten Abbaus einmal gewürfelte und versiegelte Beute genau einmal einsammeln. Ein Abbruch oder eine Niederlage verliert die aktuelle Förderung, nicht bestehende Ausrüstung oder Lager.
5. Auf erschöpften Adern Lager errichten. Miner, Verteidigung und Verarbeitung sind jeweils bis Stufe 10 ausbaubar. Ihre Gesamtstufe erhöht die Lagereffizienz bis maximal +50 %. Es wirkt das stärkste sichere Lager; mehrere Lager stapeln den Bonus nicht unbegrenzt. Verteidigung verlängert außerdem das Intervall bis zum nächsten Überfall.
6. Überfallene Lager innerhalb des Verteidigungsfensters verteidigen oder später zurückerobern. Bei Besetzung ruht ihr Bonus; sämtliche Ausbaustufen bleiben erhalten.

Felswände sperren einzelne Wege, ohne alle drei Wege gleichzeitig zu blockieren. Sprengladungen öffnen die Wand dauerhaft. Zwei Startladungen gehören zum neuen Minenstand; zusätzliche Ladungen werden gegen bestehende Materialien und Cash hergestellt.

### Interaktive und erweiterbare Karte

- Die Karte bewegt sich während des Ziehens kontinuierlich. Ziehen, Touch, Shift+Mausrad und Pfeiltasten verschieben den Kartenausschnitt; das Mausrad zoomt; Richtungsbuttons entfallen. Standort zentriert die eigene Figur.
- Koordinaten und ein gespeicherter Kartenseed bestimmen Lagerstätten und Wände. Reload, Sprachwechsel und erneutes Betrachten würfeln weder Gelände noch Beute neu aus.
- Gespeichert werden entdeckte Knoten und ihre Veränderungen. Der sichtbare Ausschnitt fragt eine begrenzte, an Zoom und Fenstergröße angepasste Zahl von Koordinaten einschließlich Bewegungsreserve ab, auch wenn bereits Tausende Knoten erkundet wurden. Die Karte wird nicht als riesiges DOM erzeugt.
- Getrennte Module: `mine-model.js` enthält Graph und Abbau; `mine-production.js` berechnet Lagerförderung, Geologie und Edelsteinqualität; `mine-runtime.js` verwaltet Transaktionen, Begegnungen und NPC-Anbindung; `mine-view.js` und `mine-stock-view.js` zeigen Karte, Details und Vorräte. `core/05-mine-materials.js` registriert die Rohstoffe im vorhandenen Materialsystem. Die Gestaltung liegt in `17-mine-map.css`.
- Neue Ressourcenarten werden über die Ressourcen-/Geländeregeln und ihre Darstellung ergänzt. Stein, Erze, passive Lagerproduktion und Abholung sind umgesetzt. Die spätere Schmiede verarbeitet diese Rohstoffe zu Zwischenprodukten und bestehenden Komponenten.
- Kartenversion, gespeicherte Knoten und Lager sind profilgebunden. Bestehende Werkzeugstufen 0–10, Abbauzähler und alte Aktivitätsfunde bleiben erhalten.

### Edelsteinquellen und Wirtschaft

Frische Attribut-Edelsteine stammen ausschließlich aus der Mine. Normale Kämpfe und simulierte Gegner vergeben sie nicht mehr. Frühere Edelsteinangebote am Schwarzmarkt sind gesperrt und ausgeblendet; ihre Slotnummern bleiben erhalten, damit heutige Kaufzähler nicht auf andere Angebote verschoben werden. Bereits vorhandene Edelsteine, Sockel und Fusionsjobs werden nicht gelöscht. Fusion bleibt der Weg, bestehende Edelsteine weiterzuverarbeiten. Premium-Kristalle bleiben eine getrennte Währung.

Edelsteinadern geben keine Familie vor. Beim bezahlten Abbaustart werden eine der fünf Familien und ein Tier zufällig gewürfelt; das Ergebnis bleibt bis zum Einsammeln versiegelt und über Reloads erhalten. Tiefe, Werkzeug sowie Miner und Verarbeitung verbessern den möglichen Tier-Bereich und die Gewichtung zugunsten höherer Tiers. Das Charakterlevel begrenzt den maximalen Tier weiterhin; T100 bleibt langfristig erreichbar. Die UI zeigt mögliche Tiers und die tatsächliche Chance auf das höchste Tier, ohne den konkreten Fund zu verraten. Verteidigungskämpfe vergeben keine zusätzliche gewöhnliche Kampfbeute, XP oder Cash. NPCs nutzen dieselben Graph-, Zeit-, Energie-, Fund- und Begegnungsregeln über ihre vorhandenen Materialadapter.

### Absicherung

Abbau, Beute, Ausbau, Ladungen und Fortschrittsänderungen werden gemeinsam gespeichert. Schlägt die Speicherung fehl, wird die Aktion zurückgerollt. Ein bezahlter Job enthält feste Zeitpunkte, festen Ertrag und feste Begegnungen. Ein neu geladenes laufendes Minengefecht stellt den wartenden Gegner wieder her; ein neuer kostenfreier Fund entsteht dabei nicht.

Tests: deterministisches Gelände, unerlaubte Bewegung, drei Minuten Förderzeit, Reload und Offline, ausstehende Kämpfe, einmalige Auszahlung, Save-Rollback, Lager-/Bonusgrenze, Überfälle und Rückeroberung, Sprengwände, Niederlage, Profiltrennung, 20.000-Knoten-Ausschnitt und NPC-Zeitregeln. Der Browserdurchlauf verwendet echte Kämpfe und prüft die Oberfläche von 320 bis 1280 Pixeln.

## Schrottsuche: Gegner gezielt zur Bergung ausschalten

### Der neue Kern

Die Schrottsuche wird eine Bergungsjagd. Der Spieler sucht eine bestimmte Maschine oder Komponente und kämpft mit dem Ziel, sie brauchbar zu erhalten. Der Zustand der Bauteile folgt aus dem tatsächlichen Kampfverlauf.

Ein besiegter Gegner erfüllt den Auftrag nicht automatisch. Ein zerstörter Generator gibt gewöhnlichen Schrott; ein intakt geborgener Generator gibt die dafür vorgesehenen Elektronik-/Präzisionsmaterialien oder Fortschritt für das passende Projekt. Es gibt keinen zusätzlichen versteckten Fundwurf, der eine erfolgreiche Bergung nachträglich wieder entwertet.

### Ablauf einer Bergungsjagd

1. **Bergungsziel festlegen:** Der Bedarf eines echten Bau-/Fuhrparkprojekts oder ein Bergungsauftrag bestimmt das gesuchte Material. Das Spiel zeigt geeignete Gegnertypen und die wichtige Komponente.
2. **Gegner aufklären:** Sichtbare Module erklären Funktion und Zusammenhänge. Beispiele: Greifarm verursacht hohen Schaden und verhindert Bergung; Kühler hält den Generator brauchbar; Reparaturdrohne setzt ausgeschaltete Systeme wieder instand.
3. **Angriffsplan wählen:** Die Figur priorisiert konkrete Systeme. Vorhandene Ausrüstung und Waffeneffekte beeinflussen, welcher Plan funktioniert. Keine vorgeschaltete Zerlege-Minispieltafel.
4. **Gezielt kämpfen:** Ausgeschaltete Module ändern das Verhalten des Gegners während desselben Gefechts. Ein funktionsloser Greifarm senkt seine Bedrohung. Ein zerstörter Kühler lässt dagegen den gesuchten Generator verfallen. Manche Systeme sollen getroffen werden, andere ausdrücklich erhalten bleiben.
5. **Bergungsfenster nutzen:** Ist der Zugang frei, kann die Figur für einige Kampfrunden bergen. In dieser Phase greift sie nicht weiter an und muss den verbleibenden Druck aushalten. Zu frühes Bergen ist gefährlich; zu langes Weiterkämpfen kann die Komponente zerstören.
6. **Wrack verwerten:** Erhaltene Komponenten werden in vorhandene Materialien und Projektfortschritt überführt. Der Fuhrpark kann größere Wracks statt einzelner Bauteile transportierbar machen. Keine zusätzliche Schrottwährung oder neue normale Inventarkategorie ist dafür im ersten Paket nötig.

**Konkrete Spielsituation:** Gesucht wird der Generator eines Schrottgreifers. Zuerst den Greifarm ausschalten öffnet die Bergung und reduziert eingehenden Schaden. Wer stattdessen den Kühler zerstört, muss mit sinkendem Generatorzustand weiterkämpfen. Direkter Schaden am Generator kann den Kampf schneller beenden, verfehlt aber das Bergungsziel.

### Was dauerhaft besser wird

Neue Gegnerkombinationen erfordern andere Prioritäten. Ein Reparatursystem, ein zweiter Angreifer oder ein geschützter Zugang dürfen nicht immer denselben optimalen Plan zulassen. Höherwertige Bergungen erweitern gezielt die Möglichkeiten für Werkzeuge, Garage und Fuhrpark.

Nah- und Fernkampf müssen beide alle Grundaufträge lösen können. Ein späteres Waffen-Rework kann unterschiedliche Wege zum Bergungsfenster schaffen. Konkrete neue Waffenregeln gehören in das gesonderte Kampfregelpaket; ein erforderlicher Klassenwechsel ist hier nicht vorgesehen.

## Nächste Ausbaustufen

Die Schrottsuche oben bleibt ein Konzept und wird durch die Umsetzung der Mine nicht automatisch verändert. Stein, Eisen und weitere Rohstoffe werden bereits passiv gefördert und eingesammelt. Danach: Verarbeitungsschritte und Schmiederezepte auf diesen Vorräten und vorhandenen Knoten aufbauen. Der Kartengraph und Lagerzustand müssen dafür erhalten bleiben.

## Minengrafiken

Die zwei neuen Grafiken wurden mit dem eingebauten Bildwerkzeug erzeugt und als 384 × 384 WebP in die vorhandene Registry-/Offline-Pipeline übernommen:

- `assets/raw/images/kw_mine_camp.webp`
- `assets/raw/images/kw_mine_wall.webp`

Verwendete Produktionsprompts:

**Lager:** Use case: stylized-concept. Production game map node artwork for existing gritty humorous fantasy scrapyard RPG. One small underground mining outpost: timber shacks and rough bronze machinery, lantern, fortified gateway, stacks of rock and a few luminous cyan blue crystals. Hand-painted polished RPG inventory/map illustration, dark fantasy mine mood inspired by underground exploration and magical blue ore, original design, no existing game branding. Three-quarter isometric view. Single isolated coherent cluster centered filling 85% of square image. Dark slate backdrop. Strong readable silhouette when reduced to 64px. Warm gold lamp light against cool blue crystals. No characters, no text, no numbers, no UI frame, no symbols, no watermark. This is the actual camp node art, not a mockup.

**Felswand:** Use case: stylized-concept. Production game map node artwork for existing gritty hand-painted fantasy mining RPG. A single obstructing rock wall / collapsed tunnel of heavy angular dark slate boulders, a few sharply glowing cyan mineral seams inside cracks, two battered timber supports at its edges. Actual environment game illustration, NOT an icon symbol and NOT a UI. Square close-up, simple strong silhouette readable at 64px. Restrained bronze and cyan light, dark blue-black background. Same painted aesthetic as underground mining camp art, rich mineral texture, deliberately original. No characters, no text, no frame, no arrows, no glyphs, no logos. Wall occupies 90 percent of square. No floating crystals.

## Rohstoffförderung und spätere Produktionsketten

Alle Lager fördern Stein und Eisenerz. Je nach Tiefe entstehen bis zu zwei zusätzliche Erzadern. Die Geologie eines errichteten Lagers wird gespeichert, sodass weitere Rohstofftypen in späteren Updates bestehende Lager nicht neu auswürfeln. Höhere Miner-Stufen erschließen die vorhandenen Spezialadern.

| Rohstoff | Erste mögliche Tiefe | Miner-Stufe | Grundlage für spätere Produktion |
| --- | ---: | ---: | --- |
| Stein | 1 | 1 | Baumaterial und Lagerausbau |
| Eisenerz | 1 | 1 | Eisen/Stahl, Schrauben und mechanische Präzisionsteile |
| Kupfererz | 4 | 2 | Kupfer, Kabel und elektrische Bauteile |
| Kohle | 8 | 3 | Brennstoff sowie Koks als Grundlage der Stahlherstellung |
| Zinnerz | 12 | 4 | Zinn für Lötmetall und Bronze |
| Quarz | 16 | 5 | Glas und aufbereitetes Silizium für Elektronik |
| Zinkerz | 20 | 6 | Korrosionsschutz und Messing |
| Bauxit | 28 | 8 | Aluminium für leichte Gehäuse und Fahrzeugteile |

Die Stoffauswahl orientiert sich an tatsächlichen Materialverwendungen: [USGS zu Kupfer und Legierungen](https://pubs.usgs.gov/fs/2009/3031/FS2009-3031.pdf), [USGS zu Zinn und Quarz/Silizium in Elektronik](https://pubs.usgs.gov/gip/0167/gip167.pdf), [USGS zu Eisen und Stahl](https://www.usgs.gov/centers/national-minerals-information-center/iron-and-steel-statistics-and-information) und [USGS zu Bauxit](https://www.usgs.gov/centers/national-minerals-information-center/bauxite-and-alumina-statistics-and-information). Das sind künftige Verarbeitungsketten; unverarbeitetes Erz ersetzt keine fertige Schraube oder Elektronikkomponente. Gummi, Öl und Klebeband bleiben eigene Stoffgruppen.

Die Grundraten vor Ausbau und Effizienz betragen 8 Stein und 4 Eisenerz pro Stunde. Miner erhöhen die Rate; die bestehende Lagereffizienz wirkt zusätzlich bis +50 %. Verarbeitung vergrößert den jeweiligen Förderpuffer von 12 bis 30 Stunden und verbessert zusammen mit den Minern Edelsteinfunde. Bestehende Lager beginnen mit diesem Update ohne rückwirkende Gratisvorräte.

Die Zeitrechnung erfolgt auch offline. Bis zum Ende des Verteidigungsfensters wird produziert; bei Besetzung pausiert die Förderung. Vorhandene Vorräte und Ausbaustufen bleiben erhalten, können aber erst nach Rückeroberung wieder eingesammelt werden. Abholung je Lager oder für alle erreichbaren Lager verwendet Rucksack und die vorhandene automatische Einlagerung. Nur tatsächlich zugestellte ganze Einheiten werden abgezogen; Restmengen und Bruchteile bleiben im Lager. Lagerfüllstand, Raten und Kapazität stehen direkt im Lagerdetail.

Vor Ausbau, Abholung und Rückeroberung wird die alte Zeitspanne abgerechnet. Neue Stufen gelten erst danach. Voller Speicher, ein größerer Puffer oder Rückeroberung erzeugen keine rückwirkenden Zusatzmengen. Die Hintergrundabrechnung speichert höchstens einmal pro Minute; die sichtbaren Vorräte werden ohne zusätzliche Schreibvorgänge laufend berechnet.

Zusätzlicher Test `npm run test:mine-production`: geteilte Zeitintervalle, alte/neue Raten, Puffergrenzen, Überfall-Fristen, Rückeroberung, Teilzustellung, Save-Rollback, Migration alter Lager, NPC-Förderung und zufällige Familien/Tiers samt Upgrade-Wirkung. Der Browserdurchlauf prüft echte Abholung und volle Inventare.

Die neun zusätzlichen Grafiken sind eigene, mit dem eingebauten Bildwerkzeug erzeugte WebP-Dateien (384 × 384). Dateipfade und vollständige Produktionsprompts stehen in [mine-resource-assets.json](mine-resource-assets.json).

## Vereinfachte Kartenbedienung und Knotentypen

Nur eine Minenüberschrift, keine unteren Status-/Protokollzeilen und kein allgemeiner Vorräte-Block. Werkzeug und Sprengladungen haben ein eigenes Fenster. Am Außenposten stehen Förderung und genaue Rohstoffraten zuerst; der Lagerausbau ist separat aufklappbar. Sobald ganze Vorräte vorliegen, erscheint direkt über dem Lager eine antippbare Sammelblase mit Rohstoffbildern und Menge. Die Lagerknoten selbst zeigen Außenpostengrafik und produzierte Stoffe.

Die Kartengenerierung unterscheidet ungefähr 86 % normale Rohstoffknoten, 10 % Kristallknoten und 4 % seltene Edelsteinvorkommen. Normale Knoten zeigen die tatsächlichen Stein-/Erzbilder und geben bei einmaligem aktivem Abbau Rohstoffe; zusätzlich besteht eine durch Ausbau verbesserte Edelsteinchance (8 % bis maximal 20 %). Seltene Edelsteinknoten verwenden die bestehenden Edelsteinbilder und geben einmalig einen Edelstein zufälliger Familie und Tier. Laufende bezahlte Funde aus früheren Versionen bleiben unverändert. Kein Außenposten fördert passive Edelsteine.

Minenbegegnungen starten automatisch, solange die Mine sichtbar geöffnet ist. Dialoge, laufende Kämpfe, volle Inventare und aktive Kartengesten verhindern einen konkurrierenden Start. Nach einem automatisch gestarteten Sieg geht es zurück zur Karte; Niederlagen bleiben sichtbar. Außerhalb der geöffneten Mine werden wartende Begegnungen nicht automatisch begonnen.

## Vollflächige Karte und Zoom

Die Mine verwendet eine feste Kartenfläche bis zum unteren Rand des Spielbereichs. Es gibt keinen darunter liegenden Detailbereich und keinen äußeren Seiten-Scrollbalken. Knotendetails, Lagerbau, Förderung und Ausbau erscheinen nach Antippen als schließbares Fenster über der Karte; nur längere Fensterinhalte können innerhalb dieser Karte gescrollt werden. Der Standort-Befehl schließt das Fenster und zentriert die Spielfigur.

Mausrad und Zwei-Finger-Gesten zoomen zwischen 65 und 180 Prozent; zusätzliche Plus-/Minus-Schaltflächen gibt es nicht. Ein Finger oder Ziehen verschiebt die Karte, Shift+Mausrad und Pfeiltasten bleiben zum Verschieben verfügbar. Der Punkt unter Maus oder Fingermitte bleibt beim Zoomen soweit möglich an derselben Stelle. Der gerenderte Ausschnitt richtet sich nach Zoom und Fenstergröße und lädt eine begrenzte Bewegungsreserve, ohne den gesamten Kartengraphen ins DOM zu schreiben.

HUD, Sammelblasen und Knotenfenster bleiben lesbar und skalieren nicht mit den Kartenabständen. Kontextfenster sind vom Karten-Gestenbereich getrennt, sodass ihre eigenen Inhalte bedienbar bleiben. Die vorhandenen Abbau-, Lager-, Inventar- und Kampfregeln ändern sich dadurch nicht. Browserprüfungen decken echten Mausrad-Zoom, Zwei-Finger-Pinch, Live-Verschieben, kleine Displays, Knotenfenster und eine bis unten ausgefüllte Kartenfläche ohne äußeres Scrollen ab.


### Hintergrundförderung und Verteidigungsberichte

Gestartete Abbauaufträge verarbeiten ihre fest gespeicherten Begegnungen auch außerhalb der Minenansicht. Die bestehende PvE-Simulation verwendet die normalen Charakter- und Gegnerwerte; ein eigener Zufallsstrom pro Begegnung verhindert neue Kampfwürfe durch bloßes Neuladen. Bei geschlossenem Spiel wird die vergangene Zeit beim nächsten Start nachgeholt. Sichtbare Minenkämpfe behalten ihre normale Darstellung. Andere Aktivitäten und deren Begegnungen werden dabei nicht überschrieben.

Nach drei erfolgreichen beziehungsweise geflohenen Begegnungen und Ablauf der Abbauzeit wird die einmalige Beute automatisch über den bestehenden Inventaradapter eingelagert. Wenn ein Bestandteil keinen Platz findet, wird die gesamte Zustellung zurückgesetzt und der fertige Auftrag bleibt abholbereit. Neue Knoten werden nicht automatisch betreten oder kostenpflichtig abgebaut. Die dauerhafte Lagerförderung und deren anklickbare Vorratsblasen bleiben bestehen.

Überfallene Posten zeigen statt der Vorratsblase eine Angriffsblase mit Gegnerbild. Ein Klick startet die Verteidigung oder Rückeroberung ohne weiteren Dialog. Da daraus keine normalen Kampfdrops entstehen, blockiert ein voller Rucksack die Verteidigung nicht. Nach dem bestehenden 30-Minuten-Fenster entscheidet die automatische Verteidigung den Angriff. Bei Erfolg läuft der nächste Überfallzyklus ab dem tatsächlichen Ereigniszeitpunkt weiter; bei Niederlage stoppt die Rohstoffproduktion genau dort. Ausbau und bisherige Vorräte bleiben erhalten. Die kleine Belohnung pro erfolgreicher Postenverteidigung beträgt 25 + 5 × Tiefe + 5 × Verteidigungsstufe Dollar, maximal 500 Dollar, ohne XP, Kristalle, Edelsteine oder Ausrüstungsdrops.

Bis zu 40 strukturierte Berichte halten verlorene beziehungsweise verteidigte Posten, Kämpfe beim Abbau und eingelagerte Förderungen fest. Die Karte zeigt die letzte ungelesene Posten-/Förderungsmeldung und einen Berichtezugang. Größere Offline-Zeiträume werden in höchstens 32 Postenkämpfen je Aktualisierung nachgeholt; ausstehende Berechnungen bleiben erhalten. Produktion wird zwischen den einzelnen Ereignissen mit Speicherlimit berechnet. Ergebnisse, Berichte und Belohnungen werden gemeinsam gespeichert und bei Speicherfehlern zurückgesetzt.


### Verbindungsstollen, Einflussgebiete, Außenposten und Werkzeugprogression

Neue Kartenteile enthalten neben den Adern ungefähr 28 Prozent leere Stollen und ab Tiefe 3 zehn Prozent feindliche Außenposten. Leere Stollen werden beim Betreten sofort als passierbar gesichert. Sie kosten die normale Bewegungsenergie, liefern keine Beute und erlauben keinen Lagerbau. Außenposten blockieren den weiteren Abstieg, bis ihre Besatzung besiegt ist; Rückzug bleibt möglich. Ein Angriff kostet acht Ausdauer. Der normale Minenkampf entscheidet den Ausgang, auch bei Hintergrundabwicklung. Ein Sieg sichert den Knoten einmalig und zahlt 75 + 10 × Tiefe Dollar, maximal 1.000 Dollar. Es entstehen keine Edelsteine oder normalen Kampfdrops. Nach der Eroberung kann hier ein Förderlager gebaut werden.

Violette Einflussgebiete erscheinen ab Tiefe 4 in seltenen zusammenhängenden Abschnitten von vier Tiefen und vier Spuren. Die Darstellung ist eine gemeinsame dunkellila, zerklüftete Fläche unter mehreren Knoten, mit bewegter Strömungsstruktur und leuchtender Randbewegung. Es gibt keine einzelnen Leuchtringe um die Knoten. Die Grafik bewegt und zoomt mit der Karte; die Einstellung für reduzierte Bewegung wird berücksichtigt. In solchen Gebieten verdoppelt sich die einmalige Rohstoffbeute, Lager fördern 35 Prozent schneller, der Abbau dauert 20 Prozent länger und Gegner haben einen höheren Schwierigkeitsfaktor. Die Edelsteinfamilie bleibt zufällig, und Edelsteine entstehen weiterhin ausschließlich durch einmaligen Abbau. Bereits bekannte Knoten alter Spielstände und ihre berührten Gebiete behalten ihre bisherige Geologie und Produktion.

Die Kartenauswahl berechnet eine kurze Route durch bekannte, gesicherte Knoten und leere Stollen. Die ausgewählte Strecke wird hervorgehoben. „Route laufen“ führt alle Schritte gemeinsam aus und zahlt zwei Ausdauer je Schritt. Ein ungesicherter Erz-/Außenpostenknoten kann Ziel, aber keine Abkürzung durch einen gesperrten Weg sein. Ungeöffnete Wände werden nicht übersprungen; unbekannte Knoten werden nicht automatisch betreten. Die Suche und die Routenzahl bleiben begrenzt, und fehlende Ausdauer oder Speicherfehler hinterlassen keine Teilbewegung.

Werkzeuge haben nun 20 Stufen. Bereits bezahlte alte Stufen bleiben erhalten. Für Zielstufe T gelten Spielerlevel 50 + 3 × (T−1), Tiefe 4 × (T−1) und 2 × (T−1)² abgeschlossene echte Förderungen. Leere Stollen und eroberte Außenposten zählen nicht als Förderungen. Die Kosten wachsen ab 5.000 Dollar exponentiell mit Faktor 1,65 je Stufe; hinzu kommen Komponenten und zunehmend die tatsächlich in der Mine geförderten Erze. Ein bezahlter Ausbau dauert T² Minuten und wird gespeichert. Er läuft auch außerhalb der Mine weiter; wiederholtes Anklicken kauft keine weiteren Stufen. Die Ansicht zeigt die konkreten Voraussetzungen, die Ausbauzeit und den verbleibenden Timer. Der alte Upgrade-Einstieg verwendet dieselbe geprüfte Aktion.


### Große Karten, Übersicht und Tiefenprogression

Die Kartengeometrie und die regionalen Einflussprüfungen verwenden begrenzte, nicht gespeicherte Caches: maximal 2.048 Knoten und 128 Regionen je aktivem Minenzustand. Ein anderer Seed oder eine andere Geologieversion verwirft den Cache. Die ausgewählte Route wird wiederverwendet, bis Position, Ziel oder Graphzustand wechseln. Werkzeug-Förderungszähler werden bis zum nächsten gesicherten Fund zwischengespeichert. Die Darstellung fragt weiterhin nur Koordinaten im sichtbaren Ausschnitt mit Bewegungsreserve ab; weit entfernte entdeckte Knoten erzeugen keine DOM-Elemente.

Knotenauswahl und Standortzentrierung aktualisieren Karte und Kontextfenster direkt. Sie lösen weder den allgemeinen Seitenrenderer mit dessen Speicher-/Profil-Snapshots noch Minen-Transaktionskopien aus. Passive Vorratsaktualisierungen erhalten die Karten-DOM-Elemente und ihre Animationen. Reine Lager-/Werkzeug-Zeitabrechnungen sichern ihre veränderlichen Daten ohne tiefe Kopie des Weltgraphen; Inventarzustellungen behalten ihre vollständige Transaktionssicherung. Bei vollem Ziel wird die automatische Zustellung frühestens nach 30 Sekunden erneut versucht, statt den Weltzustand jede Sekunde erneut zu kopieren; der manuelle Abholknopf bleibt sofort nutzbar. Der passive Produktions-Checkpoint liegt bei fünf Minuten, während angezeigte Vorräte und Einsammeln weiterhin aus der exakten verstrichenen Zeit berechnet werden. In der offenen Mine werden reine Leerlauf-Sicherungen höchstens einmal pro Minute geschrieben; Spielaktionen speichern weiterhin sofort.

Mausrad und Pinch werden höchstens einmal je Animationsframe neu gezeichnet. Der minimale Zoom beträgt 35 statt 65 Prozent. Eine an das Fenster angepasste Zelluntergrenze begrenzt die Übersicht auf höchstens 29 × 29 Koordinaten einschließlich Reserve. Entfernte Übersicht blendet kleine Beschriftungen, Strömungstextur und aufwendige Filter aus; beim Heranzoomen erscheinen die vollen Einflussanimationen wieder. Knoten behalten mindestens 24 Pixel, und es gibt weiterhin keine Plus-/Minus-Schaltflächen.

Die Basisbaukosten eines weiteren Lagers steigen mit (Anzahl + 1)^1,55 und zusätzlich mit seiner Tiefe. Ausbaukosten und Komponentenbedarf wachsen ebenfalls mit Tiefe beziehungsweise Lagernetz; ab dem zweiten Lager werden eigene Minenrohstoffe benötigt. Bereits errichtete Lager werden nicht nachträglich belastet. Für alle Minengegner gilt nun ein gemeinsames Tiefenprofil, auch für NPCs und Hintergrundkämpfe: zusätzliche Level wachsen mit Tiefe/6, der Schwierigkeitsfaktor wächst weiter über die alten Tiefenobergrenzen hinaus. Einflussgebiete erhöhen die Gefahr weiterhin zusätzlich. Tiefe Lager werden häufiger überfallen; Verteidigungsstufen verlängern weiterhin das Intervall, mindestens 45 Minuten plus das bestehende Verteidigungsfenster. Bestehende Angriffstermine bleiben gespeichert; neue Intervalle gelten beim nächsten regulären Planen.

Die Browserprüfung vergleicht denselben Kartenausschnitt mit und ohne 50.000 entfernte Knoten, prüft ausbleibende Speicherschreibvorgänge bei Auswahl, zusammengefasste Zoomframes, dichte Übersicht bei 35 Prozent und erhaltene DOM-Knoten bei passiver Förderung. Modelltests prüfen Cachegrenzen, ungültige Seed-Caches, höhere Kosten für ein wachsendes Lagernetz und tiefere Gegner-/Überfallprofile.

Textdateien im Arbeitsverzeichnis sind auf LF normalisiert. Die vorhandene .gitattributes-Regel bleibt maßgeblich; .editorconfig schreibt UTF-8 und LF auch für neue Editoränderungen vor. Die automatische CRLF-Erweiterung ist zusätzlich nur in der lokalen Repository-Konfiguration deaktiviert.


### Begrenzte Tunnelverbindungen

Abseits des Eingangs führen neue Knoten über einen Hauptweg und in etwa 35 Prozent der Fälle über genau eine seitliche Abzweigung weiter. Die Richtung der möglichen Seitenverbindung ist je Tiefenabschnitt festgelegt, sodass auch Zusammenführungen begrenzt bleiben. Der Eingang behält seine drei Startwege. Angezeigte Linien, Entdeckung, Bewegung und Mehrknoten-Routen verwenden dieselbe Verbindungsprüfung; rein benachbarte Koordinaten erzeugen keine automatisch begehbare Verbindung mehr.

Bereits bekannte alte Kartennetze werden einmalig zu einem zusammenhängenden Baum pro zuvor erreichbarer, gesicherter Komponente ausgedünnt. Ungesicherte besuchte Knoten und unerforschte Fronten bleiben als Endpunkte angeschlossen; ein Rückweg von einem noch umkämpften Knoten wird dadurch erhalten. Bestehende Lager und Fortschritt bleiben bestehen. Die Verbindung des Vorgängerknotens wird in den vorhandenen Knoten-Datensätzen gespeichert, und die Nachbarsuche liest weiterhin nur höchstens sechs geometrisch benachbarte Koordinaten statt die ganze Welt zu durchsuchen. Ein Migrationstest prüft 100 alte besuchte Knoten mit nur noch 99 Verbindungen und vollständiger Erreichbarkeit.
