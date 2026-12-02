# KURVFLICT-Branding

Ausgewähltes Artwork als kurvflict-source.webp in diesem Verzeichnis ablegen. Python/Pillow-Import:

```sh
python -m pip install Pillow==11.3.0
python scripts/import-branding.py
npm run build
npm run check
```

Erzeugt kurvflict-loading.webp (max. 1024×576, WebP quality 87), den Header unter assets/raw/images/7f9218e42db9bb1204b1.webp (max. 512×288, quality 86) und quadratische PNG-App-Icons 192/512 mit vollständigem Logo. Kein generatives Redraw oder Stretching. Der vorhandene Branding-Sonderbranch fix/kurvflict-branding führt den Import in CI aus; andere Branches nutzen den normalen Build. Registry und Cache-Hashes aktualisieren sich automatisch, die Spielversion bleibt unverändert. Repository-URLs, Storage-Keys, Manifest-ID und Gameplay-IDs bleiben stabil. Rechte/visuelle Abnahme der Quelle prüfen.
