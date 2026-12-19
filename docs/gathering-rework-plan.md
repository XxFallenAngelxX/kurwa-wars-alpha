# Mine und Schrottsuche: neuer Gameplay-Loop

Planungsstand: 19.12.2026. Auftrag: vollständigen Gameplay-Rework planen. Dieses Dokument setzt den Rework noch nicht um. Spieler-XP und VIP-Anforderungen werden im begleitenden Fortschrittspaket getrennt angepasst.

## Empfehlung

Zwei eigenständige kurze Aktivitäten statt des bisherigen Ablaufs „Ausdauer bezahlen → Fund/Leerwurf → eventuell Kampf“. Die Mine wird ein kontrollierbarer Vorstoß mit Beutesicherung; Schrottsuche wird gezielte Materialbeschaffung durch Sichten, Auswählen und Zerlegen. Die bestehenden Seiten, Materialien, Ausdauer, Kämpfe, Werkzeuge, Auftragszähler und WebP-Grafiken bleiben die Grundlage. Keine zusätzliche Währung, kein weiterer Shop, keine neue Hauptnavigation.

| | Mine: Vorstoß in eine Ader | Schrottsuche: gezieltes Bergen |
| --- | --- | --- |
| Spielerziel | Gute Ader finden, Ertrag erhöhen und den passenden Rückzug wählen | Benötigte Materialien in erkennbaren Fundstücken suchen |
| Zentrale Entscheidung | Weiterarbeiten, absichern oder Beute heimbringen? | Welches Objekt und welcher Bestandteil lohnen sich? |
| Rundenstruktur | Drei bis fünf kurze Entscheidungen | Fundstelle mit drei Objekten, danach ein bis drei Zerlegeschritte |
| Risiko | Höhere Belastung bei tieferen, ergiebigeren Schritten | Wichtige Komponenten gezielt retten oder breit ausschlachten |
| Hauptbelohnung | Kristalle und vorhandene Begleitmaterialien | Bestehende Crafting-Materialien nach erkennbarer Objektart |
| Rückkehrgrund | Andere Adern, kontrollierter Tiefenfortschritt, Werkzeugausbau | Andere Objektkombinationen und aktuelle Bau-/Crafting-Ziele |

## Befunde am bestehenden Code

| Befund | Quelle | Folgerung |
| --- | --- | --- |
| Beide Aktivitäten sind einzelne Zufallswürfe; ein Treffer kann anschließend durch eine 30-/45-%-Begegnung unterbrochen werden. | `08-activities.js`, `activities/gathering.js` | Entscheidungen und Vorschau müssen vor den nächsten Arbeitsschritt kommen. Standardkämpfe sollen keine zufällige Dauerunterbrechung sein. |
| Normale Schrottsuche kostet 5/8/12 Ausdauer, Mine 10/14/18; Riskant jeweils +2. | `KW_SCRAP_OPTIONS`, `KW_MINE_DEPTHS`, `kwGatherCost()` | Gesamtertrag je tatsächlich bezahlter Ausdauer ist die Vergleichsbasis, nicht Ertrag je neuem Knopf. |
| Rang 1–5 folgt aus gespeicherten `searches` bzw. `excavations`, jeweils zwölf Schritte. | `kwGatherRank()` | Existierende Such-/Abbauzähler und Rangfortschritt erhalten. |
| Werkzeug-Upgrades und UI reichen bis 10; `kwActivityState()` setzt Werte über 7 dagegen auf 0. | `08-activities.js`, `kwMineUpgrade()`, Mine-Ansicht | **P1 im begleitenden Fortschrittspaket korrigiert:** gültige Stufen 8–10 überleben jetzt Lesen/Speichern; bezahlte Upgrades 7→10 sind regressionsgeprüft. Ein bereits auf 0 gespeicherter Wert lässt sich ohne Backup nicht zuverlässig rekonstruieren. Keine frei erfundene Wiederherstellung. |
| Bei vollem Lager werden Funde teilweise geliefert und der Rest bleibt in `pending`. | `kwActivityApplyFind()`, `kwActivityDeliver()` | Keine neue, konkurrierende Materiallieferung implementieren. |
| Abgebrochene Kämpfe verlieren aktuell den offenen Fund; Reload darf nicht erneut auszahlen. | `kwActivityRecoverEncounter()` | Altbegegnungen vor dem neuen Loop nach ihrem bisherigen Vertrag abschließen. Neue Schritte müssen explizit gespeichert und einmalig auflösbar sein. |
| NPC-Gathering besitzt eigene Kosten-/Fundberechnungen und hält Werkzeugstufen im Simulationsmodell. | `kwSimGather()` in `13-virtual-players.js` | Neue Regeln für Spieler und Simulation gemeinsam definieren, nicht zwei Varianten dauerhaft weiterpflegen. Beide Werkzeugstände bei Migration erhalten. |
| Kristallpakete kosten in der Alpha noch 1 Gold und gewähren RC. | `premiumPurchase()` | Testkäufe verfälschen jede Aussage über langfristigen Kristall-/VIP-Erwerb. Reguläre Quellen und Testwirtschaft in Balance-Berichten getrennt ausweisen. |

## Mine: „Noch eine Ader?“

```mermaid
flowchart LR
 A[Ader und Tiefe wählen] --> B[Arbeitsschritt bezahlen]
 B --> C[Fund und Stollenbelastung sehen]
 C --> D{Deine Entscheidung}
 D -->|Weiter| B
 D -->|Absichern| E[Ertrag begrenzen und Beute sichern]
 E --> D
 D -->|Heimbringen| F[Beute einmalig abliefern]
```

1. **Einstieg:** Zwei oder drei erreichbare Adern zeigen Schwerpunkt, Gesamtkostenrahmen und Risiko. Werkzeug und bisheriger Rang bestimmen die verfügbare Tiefe; keine neue Klassenbindung.
2. **Arbeit:** Ein bestätigter Arbeitsschritt kostet Ausdauer und deckt ein Ergebnis auf. Direkt sichtbar sind Fund, gesicherte/ungesicherte Beute und Stollenbelastung. Kein ergebnisloser Komplettlauf: Ein abgeschlossener Grundpfad liefert mindestens ein brauchbares bestehendes Material. Kristalle bleiben ein besonderer Fund.
3. **Entscheidung:** Weiter erhöht Chancen/Ertrag und Belastung. Absichern kostet eine klar angezeigte Aktion und reduziert die nächste Ertragsspitze; dafür wird ein Teil der Beute geschützt. Heimbringen beendet den Lauf jederzeit nach dem ersten bezahlten Schritt.
4. **Gefahren:** Brüchige Stütze, blockierter Zugang oder bewachte Kammer werden vorher angekündigt. Umgehen, Sichern oder eine Kampfbegegnung wählen. Kämpfe können wertvoll sein, sind aber nicht das zufällige Hindernis nach jedem Klick.
5. **Auszahlung:** Gesicherte Beute bleibt bestehen; nur ausdrücklich als ungesichert markierte Laufbeute steht auf dem Spiel. Persönliches Inventar und Ausrüstung werden nicht verwettet. Bei vollem Lager bleibt die Lieferung erhalten.

Beispiel: Oberer Gang → Materialfund → sichtbare Kristallader im instabilen Seitengang → entweder sichern und mit kleinem Ertrag aussteigen oder einen weiteren bezahlten Schritt riskieren. Der Spieler kennt den Einsatz vor der Entscheidung.

Werkzeugstufen 0–10 bleiben dauerhaft. Werkzeuge verbessern Freilegung und Risikokontrolle; keine Verschleißpflicht oder zusätzliche Reparaturwährung. Bereits gekaufte Upgrades werden nicht entwertet.

## Schrottsuche: „Finde, was du brauchst“

```mermaid
flowchart LR
 A[Materialbedarf ansehen] --> B[Fundstelle sichten]
 B --> C[Ein Fundstück wählen]
 C --> D{Bergen oder zerlegen?}
 D -->|Gezielt| E[Gewünschte Komponente retten]
 D -->|Ausschlachten| F[Mehr gewöhnliches Material bergen]
 E --> G[Beute abliefern]
 F --> G
 G --> A
```

1. **Bedarf statt Blindflug:** Die Seite kann das Material eines bereits ausgewählten HQ-/Garagenprojekts oder Rezepts hervorheben. Das ist eine Anzeigehilfe; kein neues Auftragssystem mit zusätzlicher Währung.
2. **Sichten:** Eine kleine Fundstelle zeigt drei Objekte, beispielsweise Kabelkiste, alter Schaltschrank und verbogener Motor. Objektart und Aufwand verraten die grobe Materialrichtung. Teure, unbekannte Ausbeute wird nicht als garantiert dargestellt.
3. **Auswählen:** Ein Objekt öffnen kostet die angezeigte Ausdauer. Danach stehen ein bis drei Komponenten zur Wahl. Beim Schaltschrank etwa Leitungen schonend bergen oder ihn schnell zu gewöhnlichem Schrott zerlegen.
4. **Abwägen:** Gezieltes Bergen liefert weniger, aber besser passende Ressourcen. Ausschlachten liefert mehr gewöhnliches Material und beendet das Objekt schneller. Verzicht auf eine Komponente ist vor Bestätigung sichtbar; keine nachträglich versteckte Strafe.
5. **Abschluss:** Liefere den Fund ab oder bearbeite ein weiteres sichtbares Objekt gegen neue Ausdauerkosten. Der Rucksack wird nicht mit einer neuen Gegenstandskategorie „Schrottobjekt“ gefüllt; diese Objekte existieren nur innerhalb der Runde.

Beispiel: Für einen HQ-Ausbau fehlen zwei Elektronikteile. Der Spieler wählt gezielt einen Schaltschrank und entscheidet sich zweimal für die Platine statt für den mengenmäßig größeren Schrotthaufen. Erfolg bleibt an freigeschaltete Materialien und vorhandene Material-Gates gebunden.

Seltene Fundstellen können einen bewachten Container anbieten. Der Kampf ist eine sichtbare Option mit erkennbarem Fundschwerpunkt; bereits gesicherte Materialien werden dabei nicht heimlich erneut riskiert.

## Gemeinsame Regeln und kleine Oberfläche

- Ein Kopfbereich, maximal drei Auswahlkarten, ein kompakter Bereich für Beute/Risiko und die aktuellen Aktionen. Vorhandene mobile Seitenbreite beibehalten; keine riesige Karte oder neue Hauptmenüs.
- Keine Reflex-/Timingpflicht, kein minutenlanges Dauertippen. Drei bis fünf bewusste Entscheidungen sollen eine kurze Runde tragen. Schließen pausiert einen gespeicherten Lauf und löst keine kostenlose Auszahlung oder unsichtbare Strafe aus.
- Ausdauer nur bei bestätigter Arbeit ausgeben. Kein doppelter Startpreis plus versteckte Schrittgebühren. Reines Betrachten und Beute-Abholen kosten keine zusätzliche Ausdauer.
- Ein neuer bezahlter Such-/Abbauschritt erhöht den bisherigen jeweiligen Counter genau einmal. Pfad anschauen, Sichern bestätigen und bereits geschuldete Beute abholen dürfen keine Auftragszähler farmen.
- Angezeigte Fundmöglichkeiten und gezogene Ergebnisse bleiben über Reload erhalten. Abbrechen vor dem ersten bezahlten Schritt darf keine kostenlose endlose Neuauswahl seltener Fundstellen ermöglichen.
- Gleichzeitige neue Gathering-Runden sperren, offene Materiallieferung zuerst abwickeln. Andere bestehende Systeme nicht pauschal durch eine neue globale Sperre blockieren.
- Vorhandene Hintergründe, Icons, WebP-Assets und Audios verwenden. Grafikproduktion ist keine Voraussetzung für den ersten spielbaren Prototyp.

## Wirtschaft und Abnahmeziele

Die folgenden Werte sind Ziele für den Prototyp, keine bereits bewiesene Balance:

| Messgröße | Ziel / Abnahme |
| --- | --- |
| Ausdauerpreis | Vor einer Entscheidung sichtbar; Gesamtkosten kurzer Runden mit bestehenden 5–20-Ausdauer-Aktionen vergleichbar. |
| Grundausbeute | Bei gleicher Freischaltung, Werkzeugstufe, Rang und Risikowahl höchstens etwa ±10 % erwarteter Gesamtressourcenwert je Ausdauer gegenüber dem jetzigen Stand, bis eine separate Wirtschaftsfreigabe etwas anderes vorsieht. |
| Materialsteuerung | Schrottsuche liefert häufiger das bewusst anvisierte Material; dafür fällt weniger unspezifischer Überschuss an. Kein gleichzeitiger kostenloser Mengen- und Qualitätsbonus. |
| Mine | Erwartete Kristalle je Ausdauer separat ausweisen. Keine 10-fache Inflation als Nebeneffekt von fünf kleinen Arbeitsschritten. |
| Pacing | Nicht nur Durchschnitt messen: vollständige Leerläufe, zehn schwache Runden in Folge, Maximalverlust und Abbruchquote getrennt auswerten. |
| XP | Abenteuer bleiben Hauptprogression. Neue Gathering-Schritte erzeugen keine zusätzliche unendliche XP-/RC-Quelle neben vorhandenen Tages-/Wochenaufgaben. |
| VIP | Wirkende VIP-Boni separat protokollieren. Neue höhere VIP-Schwellen nicht durch nebenbei erhöhte RC-Ausschüttungen aufheben. |

Simulation mindestens für Spielerlevel 7/30/50/100, Werkzeug 0/3/7/10, Rang 1/3/5 und vorsichtige/riskante Entscheidungen. Alte und neue Berechnungen mit gleichem Ausdauerbudget vergleichen. Mehrere tausend vollständige Runden je repräsentativem Szenario liefern Mittelwert, Median, schlechte Serien und Extremwerte; sie ersetzen keine echte Spielerabnahme.

## Umsetzung in vier Paketen

1. **Bestand sichern und Regeln messen:** Bereits korrigierte Werkzeug-Validierung 8–10 beibehalten, Pending-/Encounter-Verträge abdecken, heutige Erträge messen. Material-IDs, Werkzeugkäufe und Auftragszähler als Regression festhalten. Noch keine neue Grafikoberfläche.
2. **Schrottsuche als erster Prototyp:** Gezielt eine Fundstelle mit drei Objektarten und den zwei Bergungsentscheidungen umsetzen. Vorhandene Seite ersetzen. Spieler und NPCs rufen dieselbe Ergebnis-/Kostenberechnung auf. Keine zweite dauerhaft aktive Schrottsuche.
3. **Mine darauf aufbauen:** Beutesicherung, Stollenbelastung, drei bis fünf Schritte und angekündigte Sonderkammern ergänzen. Gemeinsame Lieferung und Transaktionsregeln wiederverwenden, eigenständige Entscheidungen beibehalten.
4. **Abnahme und Feinschliff:** Erträge, Motivation und Bedienung mit echten Spielständen prüfen. Anschließend Texte, Effekte und eventuell neue passende Grafiken ergänzen. Erst danach weitere Fundstellen und seltene Ereignisse.

Jedes Paket erhält gezielte Tests, Build und die bestehenden Browser-/Offline-/GPU-Gates. Keine Abschwächung der Deployment-Prüfungen.

## Speicher- und Migrationsvertrag

- `activities62.searches`, `excavations`, `tool`, bestehende Ränge, Daily-/Weekly-Basen und Claims bleiben erhalten. NPC-Werkzeugstand aus dem bisherigen Simulationsmodell ebenfalls erhalten.
- Vorhandene `pending`-Lieferungen und `encounter`-Funde zuerst nach dem alten Vertrag abschließen. Ein Update darf sie nicht durch ein neues Startobjekt ersetzen.
- Der Laufzustand enthält nur die für Fortsetzung nötigen Informationen: Gebiet, bezahlte Schritte, bereits angezeigte Auswahl, gesicherte/ungesicherte Beute, Risiko und Abschlussstatus. Ein optionaler Rework-Marker genügt; keine neue Save-Datei oder zweite Profilverwaltung.
- Jede bezahlte Entscheidung prüft Zugriff, Zustand, Ausdauer und Material-Gates. Die Entscheidung samt Kosten, Countern und Ergebnis wird erfolgreich gespeichert, bevor die Ergebnisanimation läuft. Speicherfehler rollen alle betroffenen Änderungen zurück.
- Auszahlung bleibt genau einmalig. Kristalle/Cash dürfen nicht bei erneutem Öffnen einer noch ausstehenden Materiallieferung wiederholt gutgeschrieben werden. Mehrere Materialien nacheinander durch den vorhandenen Lieferpfad führen.
- Reload mitten im Kampf, volles Lager, Teilzustellung, Tageswechsel, Profilwechsel, Levelaufstieg während einer Pause und konkurrierende Tabs gehören zur Pflichtabnahme.

## Offene Entscheidung vor dem Prototyp

Empfehlung ist **zuerst gezielte Schrottsuche, danach Mine mit Beutesicherung**. Dazu reicht die Zustimmung zum beschriebenen Gameplay; konkrete Ertragswerte werden erst nach dem Vergleich mit dem Bestand festgelegt. Eine Umstellung von Echtgeld-/Testkäufen, Materialwirtschaft, HQ-Raster oder Hauptnavigation ist damit nicht automatisch beschlossen.
