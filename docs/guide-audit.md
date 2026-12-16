# Spielguide-Audit

Stand: 16.12.2026 · geprüft gegen `main` vor dem Rework: `125c1873015007c08ba2febd44d6a7d3a6c8d25d`.

## Ergebnis

Der Guide hatte 27 Themen in fünf Kategorien. Die Themen- und Artwork-Zuordnung war technisch vollständig, aber mehrere Texte waren nicht mehr deckungsgleich mit dem aktuellen Spielstand. Der RC-/VIP-Bereich fehlte als eigenes Thema vollständig.

## Korrigiert

| Bereich | Befund | Korrektur |
| --- | --- | --- |
| RC / VIP | Fehlendes Guide-Thema; konkrete Rangvorteile und RC-Quellen waren nicht erklärt. | Eigenes Thema mit RC-Quellen, 20 Rängen, Rangfaktor, Garagen-Meilensteinen, Login-Serie, Kistenmultiplikator und Schwarzmarkt-Ausgabe ergänzt. |
| Rangvorschau | Das RC-Panel zeigte fast nur Login-Bonus und Regeltexte. | Panel zeigt Guthaben, Lifetime-Fortschritt, durchschaltbare Vorschau aller 20 Ränge und tatsächlich implementierte Gameplay-Vorteile. |
| Ausrüstung | Die geführte Tour behauptete sechs Ausrüstungsplätze; das aktuelle Ausrüstungssystem führt acht. | Tourtext auf acht Plätze korrigiert. |
| Schwarzes Brett | Guide behauptete zehn Tagesaufträge und einmalige Auszahlung derselben Aufgabe. Tatsächlich rotieren Aufgaben nach Abschluss nach; Tages- und Wochenaufträge zählen zu Etappenkisten. | Text auf bis zu 15 Abschlüsse, nachrückende Aufgaben, Kombi-Aufträge, fünf Kistenstufen und deren Belohnungen aktualisiert. |
| Schwarzmarkt | Aussage „jedes Angebot dreimal“ war falsch. | Pro Angebot gilt abhängig vom Angebot ein Limit von einem oder drei Käufen pro UTC-Tag. |
| Kristallshop | RC-Bonus und die Abgrenzung „kein separater RC-Kauf“ fehlten. | 1-Gold-Paketpreis, 1-%-RC-Bonus (gerundet) und keine separate RC-Verkaufsoption dokumentiert. |

## Verifizierte Spielmechaniken hinter den neuen VIP-Angaben

- Der Rang wird aus `reputation.total` und 20 Schwellenwerten berechnet; das ausgebbare Guthaben ist `reputation.coins`.
- XP- und Cash-Belohnungen verwenden den Rangfaktor.
- Der Drop-/Seltenheitsfaktor beeinflusst die Gear-Erzeugung.
- Der Rangfaktor verkürzt Garage- und HQ-Bauzeiten.
- Garagenkapazität: 1 paralleles Projekt auf Rang 1–5, 2 ab Rang 6, 3 ab Rang 14 und 4 ab Rang 20.
- Login-RC steigt bis maximal 100; der Tagesbonus multipliziert RC aus Aktivitätskisten bis ×10.
- RC kann am Schwarzmarkt ausgegeben werden; die Lifetime-Summe und damit der VIP-Rang sinken dabei nicht.

## Weiterhin korrekt / strukturell bestätigt

- 27 bisherige Guide-Themen hatten eine eindeutige Kategoriezuordnung und ein gültiges Icon-/Asset-Mapping; nach Ergänzung sind es 28.
- Der Kampf-Guide rendert seine Effekttexte direkt aus dem Effektregister. Der Artwork-Test prüft 77 registrierte Kampfeffekte und zusätzliche VIP-Action-Karten.
- Die fünf Guide-Kategorien und separaten VIP-Action-Karten bleiben erhalten.
- Der Guide bleibt dreisprachig (DE/EN/RU).

## Auditgrenze

Dies ist ein Quellcode-Abgleich der Guide-Texte mit den aktuellen Implementierungen, kein vollständiger visueller Geräte- oder Accessibility-Test jeder einzelnen Guide-Seite. Bei Themen ohne eindeutigen Widerspruch wurde kein Text nur zur Umformulierung geändert. Die korrigierten und ergänzten Inhalte werden durch die Guide- und Aktivitäten-Regressionen abgesichert.
