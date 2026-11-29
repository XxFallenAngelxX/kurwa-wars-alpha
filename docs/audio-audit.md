# Audio-Audit

Der Browser verwendet einen gemeinsamen Sample-Mixer. Kampf, Werkstatt und lootrelevante Aktionen beziehen ihre Aufnahmen aus `src/host/audio-bank.js`. Der Service Worker speichert dieselben 35 OGG-Effekte und die zwei Original-Musikstücke. Der Audio-Cache erhält eine neue Version, sobald sich die Soundbank oder eine ihrer Dateien ändert.

- Kampf: Metall zum Einstieg, materialabhängige Treffer, Schritte beim Ausweichen, ein kurzer Block, Glas für passende Frost- und Spiegeleffekte sowie der Gong für „Letzter Gong“.
- Welt: Werkzeuge, Holz, Stein, Schritte und Verschlüsse für konkrete Aktionen. Standardnavigation, Dialoge, Laser, Glitch-Geräusche, Sci-Fi-Motoren und die meisten magischen Effekte bleiben still.
- Der Mixer begrenzt gleichzeitige Stimmen, variiert Aufnahmen, synchronisiert Treffer zur Animation und verwirft verspätete Effekte. Mute, Lautstärke null, ein versteckter Tab oder ein gewechselter Kampf stoppen die jeweils betroffenen Stimmen. Musik ist optional und für neue Profile stumm.
- Prüfläufe: `node scripts/test-combat-audio.mjs` und `npm run test:offline-audio`. Die Browser-QA prüft OGG-Dekodierung und die Auslösung der Wiedergabe. Für eine Abnahme der subjektiven Klangwirkung und Lautheit ist ein Hörtest auf den Zielgeräten offen.
