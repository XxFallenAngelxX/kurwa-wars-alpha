# Living VIP Dialogue

Stand 02.12.2026. Der statische Build besitzt einen ereignisgesteuerten, lokalisierten Dialogregisseur (src/engine/features/02-chat-dialogue.js). Kritische Treffer, Ausweichen, Fähigkeiten, Druck, Phasen und Wiederbegegnungen beeinflussen die Auswahl. VIP-Records speichern Versuche, Siege, Niederlagen und letztes Ergebnis pro Profil. Die lokale Historie ist begrenzt; reguläre Reaktionsdialoge frühestens nach 12 Aktionen seit letzter Zeile, neutrale nach 24, zusätzlich abhängig von sichtbaren Sprechblasen. Besondere Signatur-, Duo- und Encounter-Dialoge folgen ihren eigenen Hooks. DE/EN/RU, keine kanonischen Zitate behaupten.

Nicole im Isaac-Kampf ist eine lokale, presentation-only Halluzination; keine zweite Kampfeinheit. Der Cinematic-Pause werden keine Kampfaktionen oder RNG-Verbräuche zugerechnet. Demba/Red besitzen getrennte Sprecher. Das Kampfprotokoll gruppiert Dialog, Kampf, Effekte und Heilung mit persistenten Mehrfachfiltern.

## Optionaler LLM-Adapter (nur lokale Entwicklung)

scripts/dev.mjs bietet POST /api/dialogue auf 127.0.0.1:8080; src/host/engine-bridge.js registriert den Provider nur für Loopback-Hosts. Umgebungsvariablen:

- KW_LLM_URL: vollständige OpenAI-kompatible Chat-Completions-URL
- KW_LLM_MODEL: Modell-ID
- KW_LLM_KEY: optionaler Provider-Key, ausschließlich serverseitig
- KW_LLM_HOURLY_LIMIT: Standard 20, begrenzt auf 1–60 pro Stunde

Async Prefetch; Kampf wartet nicht. Konfiguration fehlt, Antwort ungültig, Providerfehler, Timeout oder Rate-Limit: lokale Dialoge. Server validiert Sprache/ID, begrenzt Body auf 4096 Zeichen, erlaubt lokale Origins, eine Anfrage gleichzeitig und mindestens 3 Sekunden Abstand; Provider-Timeout 7 s, Browser 8 s. Übermittelt werden ausgewählte normalisierte Kontextwerte: Boss-ID, Sprache, Rang, Versuche/Siege/Niederlagen, letztes Ergebnis, LP-Prozente und Phase. Keine Profilnamen, freien Chattexte, Save-Inhalte, Accountdaten oder API-Keys im Browser-Request. Der externe Provider erhält diesen begrenzten Kontext bei aktivierter Konfiguration; seine Datenbedingungen separat prüfen.

Der Server unterstützt die in VIP_PERSONAS aufgeführten IDs; die neuere Momo-ID 200 fehlt dort und nutzt lokalen Fallback. Nicht öffentlich exponieren. GitHub Pages führt keinen Node-Endpunkt aus, benötigt keinen externen Dienst und bleibt offline-fähig. Ein öffentlicher Adapter erfordert separate Authentifizierung, Abuse-Schutz und Freigabe. Keine neue Serverfunktion in diesem Dokumentationspatch.
