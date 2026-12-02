# Audio-Audit

Stand 02.12.2026. Maßgeblich für tatsächliche Wiedergabe sind src/host/audio.js und src/host/audio-bank.js, nicht die Anzahl der Dateien im Audioordner.

## Aktive Soundbank

Ein gemeinsamer Sample-Mixer nutzt 35 kuratierte OGG-Aufnahmen und zwei MP3-Musikstücke (KW_AUDIO_BANK.files). Musik ist bei neuen Einstellungen aus, SFX standardmäßig 65%. Kampf nutzt Materialtreffer, Schritte, Block und ausgewählte Frost-/Spiegel-/Karten-Sounds. Weltaktionen nutzen Material-, Werkzeug-, Holz-, Stein- und Verschlussaufnahmen. Nicht zugeordnete oder fehlende Sounds bleiben still; keine prozeduralen Oszillatoren, synthetische Percussion oder generierte Geräusche als Ersatz. Nicht alle Magie-, Fahrzeug-, Sprach- oder UI-Events besitzen aktive Zuordnungen.

Der Mixer begrenzt gleichzeitige Stimmen, variiert vorhandene Takes, synchronisiert Treffer zur Animation und verwirft veraltete Effekte. Mute, Lautstärke null, versteckter Tab oder Kampfwechsel beeinflussen die Wiedergabe. Browser-Autoplay benötigt eine Nutzeraktion.

## Importierte Produktionsquellen

assets/audio/production/manifest.json listet 37 Gruppen mit 36 eindeutigen OGG-Pfaden für Magie und Sci-Fi, einschließlich Fahrzeuggruppen. scripts/import-production-audio.py ist das separate Importwerkzeug; Herkunft/Quellhashes stehen im Manifest, Lizenzdateien in den jeweiligen Ordnern. Diese Dateien sind vorhanden, aber die aktuelle Host-Audio-Runtime lädt das Produktionsmanifest nicht als aktive Bank. Der SW-Precache wird aus KW_AUDIO_BANK.files erzeugt und enthält nicht automatisch alle importierten Sounds. Entsprechend keine Behauptung, dass alle Motorloops oder Magieeffekte bereits aktiv/offline sind.

## Prüfung und Auslieferung

- node scripts/test-production-audio.mjs: prüft referenzierte importierte OGG-Dateien und erwartete Fahrzeug-Eventnamen, nicht die tatsächliche hörbare Zuordnung.
- node scripts/test-combat-audio.mjs: Mixer/Cue-Verhalten.
- npm run test:offline-audio: aktive Cache-Bank, vollständiger Offline-Release und Fehlerfälle.
- scripts/release-version.mjs berechnet KW_AUDIO_RELEASE aus aktiver Bank und Dateien. Soundbankänderung aktualisiert Audio-Cache ohne Spielversionsbump.

Offen: gezielter Hörtest auf Zielgeräten, subjektive Lautheit und Soundzuordnung, vollständiges Lizenzinventar vor Release. Keine automatische Soundänderung in diesem Audit.
