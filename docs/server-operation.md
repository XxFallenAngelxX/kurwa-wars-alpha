# Lokal und Server starten

Stand: 19.12.2026. Dieser Modus stellt die Web-App bereit. Konten, Cloud-Saves, serverautoritatives Inventar und Online-PvP sind noch nicht implementiert. Die vorhandenen Server-Save-Funktionen sind Platzhalter.

## Umschalten

```powershell
npm run serve:local
```

Lokal: `http://127.0.0.1:8080/`, nur auf dem eigenen Rechner erreichbar. Entspricht weiterhin `npm run dev`. Die Engine wird bei Bundle-Anfragen aus den Quellen kompiliert.

```powershell
npm run serve:server -- --host 192.168.1.25 --port 8080
```

Die Beispiel-IP durch die eigene Server-IP ersetzen. Alternativ `npm run serve:server`: bindet an alle IPv4-Schnittstellen (`0.0.0.0`) und gibt die gefundenen lokalen IPv4-Adressen aus. Der Servermodus führt zuerst den Build aus und liest danach ausschließlich das fertige Bundle. Nach Änderungen Server stoppen und erneut starten. Erforderlichen Port in der eigenen Firewall freigeben. Dieses Paket ändert keine Firewall- oder Routereinstellungen.

Die Umschaltung ist ein Startparameter, kein Schalter im laufenden Spiel. Das Browser-Spiel kann die Bindeadresse des Node-Prozesses nicht ändern.

## HTTPS für den Spielstart per IP

Die PWA setzt einen Service Worker voraus. Direktes HTTP auf einer Netzwerk-IP reicht für den Spielstart nicht aus. HTTP über localhost ist für lokale Entwicklung möglich.

Mit vorhandenem, vom Browser akzeptiertem Zertifikat für die verwendete IP bzw. Domain:

```powershell
$env:KW_TLS_CERT = 'C:\certs\game-cert.pem'
$env:KW_TLS_KEY = 'C:\certs\game-key.pem'
npm run serve:server -- --host 192.168.1.25 --port 8443
```

Danach `https://192.168.1.25:8443/` öffnen. Das Zertifikat muss zur Adresse passen und auf den Zielgeräten vertrauenswürdig sein. Es wird kein Zertifikat erzeugt oder installiert. Zertifikatsdateien außerhalb des Projekts aufbewahren.

Alternativ terminiert ein HTTPS-Reverse-Proxy TLS und leitet zur lokalen Node-Instanz weiter:

```powershell
npm run serve:server -- --host 127.0.0.1 --port 8080
```

Der Browser öffnet dann die HTTPS-Adresse des Proxys. Bei bereits gebautem Stand kann ohne erneuten Build `node scripts/dev.mjs --mode server --host 127.0.0.1 --port 8080` verwendet werden.

## Konfiguration

| Parameter | Umgebungsvariable | Standard |
| --- | --- | --- |
| `--mode local` / `--mode server` | `KW_MODE` | `local` |
| `--host IP` | `KW_HOST` | lokal `127.0.0.1`, Server `0.0.0.0` |
| `--port PORT` | `KW_PORT` | `8080` |
| Zertifikatsdatei | `KW_TLS_CERT` | aus |
| Private Schlüsseldatei | `KW_TLS_KEY` | aus |

CLI-Parameter haben Vorrang. Netzwerk-Bindung ist nur im Servermodus zulässig. TLS-Zertifikat und Schlüssel müssen zusammen angegeben werden. Zum Rückwechsel TLS-Variablen bei Bedarf mit `Remove-Item Env:KW_TLS_CERT, Env:KW_TLS_KEY -ErrorAction SilentlyContinue` entfernen.

## Auslieferung und Daten

- Öffentliche Spielressourcen sind freigegeben; `.git`, `.env`, Skripte, Dokumentation und Engine-Quellmodule sind gesperrt. Aufgelöste Dateipfade bleiben auch bei Verzeichnisverknüpfungen innerhalb des Projekts. Fehlerantworten enthalten keine internen Dateipfade.
- `GET` und `HEAD` sind für statische Dateien zulässig. Der optionale `/api/dialogue`-Dienst bleibt lokal und ist im Servermodus deaktiviert. Sein Origin-Abgleich berücksichtigt den konfigurierten Port.
- `gm.html` bleibt als bestehende lokale Testoberfläche auslieferbar und Teil des PWA-Manifests. Das ist keine Server-Administration oder Berechtigung für ein künftiges Backend.
- Spielstände gehören weiterhin zum Browser-Origin. Wechsel zwischen localhost, IP, Port, HTTP und HTTPS öffnet jeweils einen anderen Speicherbereich. Es findet keine automatische Übertragung statt; der bisherige Stand bleibt am bisherigen Origin erhalten.
- Die ausgegebenen IP-Adressen sind lokale Schnittstellenadressen; daraus folgt keine Internet-Erreichbarkeit.

## Prüfung

`npm run test:server` prüft Konfiguration, echte Starts beider Modi, Bundle-Auslieferung, Methodengrenzen, Fehlerantworten, Pfad-/Verknüpfungsgrenzen, Dialog-Isolation und sämtliche Dateien des erzeugten PWA-/Optional-/Audio-Manifests. Zusätzlich `npm run build` und `npm run check` ausführen.

TLS mit einem echten Zertifikat, externe Erreichbarkeit, Reverse-Proxy und Zielgeräte separat prüfen. Diese Prüfungen benötigen die tatsächliche Serverumgebung.
