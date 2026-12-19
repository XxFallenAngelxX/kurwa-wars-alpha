# Exklusive Spielerporträts

Stand: 19.12.2026. Sieben neue, ausschließlich für Spieler verwendete Motive: vier Menschen, zwei Elfen und ein Zwerg. Ursprünglich waren zusätzliche Rassen vorgesehen; die eingebaute Bildgenerierung erreichte nach sieben fertigen Grafiken ihr Nutzungslimit. Unfertige Motive und Platzhalter werden nicht ausgeliefert.

## Bestehende Asset-Pipeline

Die Rastergrafiken wurden mit dem eingebauten Bildgenerierungswerkzeug erzeugt. Die Originaldateien bleiben im lokalen Codex-Grafikverzeichnis. Für das Spiel wurden sie nach dem bestehenden Verfahren aus `portrait-assets.md` in quadratische 240×240-WebP-Einzelbilder konvertiert: Pillow, LANCZOS, quality=87, method=6. Keine neue Importpipeline, keine neuen Laufzeitformate und kein zusätzlicher Atlas. Die sieben neuen Dateien belegen zusammen 125.664 Byte.

| Stabile ID | Kanonisches Asset |
| --- | --- |
| `human-01` | `assets/portraits/player-human-01.webp` |
| `human-02` | `assets/portraits/player-human-02.webp` |
| `human-03` | `assets/portraits/player-human-03.webp` |
| `human-04` | `assets/portraits/player-human-04.webp` |
| `elf-01` | `assets/portraits/player-elf-01.webp` |
| `elf-02` | `assets/portraits/player-elf-02.webp` |
| `dwarf-01` | `assets/portraits/player-dwarf-01.webp` |

`npm run build` nimmt die Dateien automatisch in Registry, Engine und Offline-Manifest auf. Die bisherigen Gegner-Assets und historischen Aliase bleiben erhalten. Sie werden in der Spieler-Auswahl nicht mehr angeboten.

## Profil-Kompatibilität und Trennung

`03-player-portraits.js` enthält die Spielerdefinitionen und die kompakte Bildauswahl. Die vorhandene Auswahl mit fünf Spalten und quadratischen Karten bleibt erhalten, ohne zusätzliche Vorschau-, Filter- oder Scrollbereiche. Die Herkunft ist kosmetisch; sie bindet keine Klasse und verändert keine Kampfwerte. Alle Porträts bleiben kostenlos.

Neue und bearbeitete Profile speichern die stabile `portraitId` zusätzlich zum bestehenden numerischen `avatar`. Beim Lesen hat eine bekannte ID Vorrang. Alte Profile ohne ID erhalten eine feste Zuordnung ihrer bisherigen Nummer auf eines der neuen Motive; das Lesen schreibt die Profildaten nicht um. Der erste erfolgreiche Profil-Edit speichert die stabile ID. Ein fehlgeschlagener Speichervorgang stellt auch das alte Avatarfeld und eine zuvor fehlende ID wieder her. Spielfortschritt und Profil-IDs bleiben bestehen.

Die zehn bisherigen Spielerbilder sind nun ausschließlich im separaten `NPC_AVATARS`-Pool für synthetische Rivalen. Die Simulation erzeugt NPCs aus diesem Pool. Bereits gespeicherte Arena-Snapshots werden anhand ihrer NPC-Identität ebenfalls daraus dargestellt. Spieler-, Ranglisten-, Inspektions-, Shop- und Kampfansichten lesen weiterhin die gemeinsame `profileArt()`-Funktion.

## Prüfungen

`test-player-portraits.mjs` prüft Katalog, Übersetzungen, feste Altzuordnung, stabile IDs, Gegnertrennung, Erstellung, kompaktes Raster und Speicher-Rollback. `test-player-portraits-browser.mjs` prüft die tatsächliche Auswahl, kostenlose Änderungen ohne Progressionsverlust, Darstellung auf kleinen und großen Viewports, 240px-WebP-Decoding, Offline-Laden, alte Arena-Snapshots und neue Profile. Beide sind Teil der bestehenden CI.

## Verwendete Prompts

Werkzeug: eingebautes `image_gen` (kein API-/CLI-Fallback). Die folgenden Texte sind die vollständigen Produktionsprompts der übernommenen Motive.

### human-01

```text
Use case: stylized-concept. Asset type: original player-only avatar for humorous fantasy browser RPG KURVFLICT. Create ONE finished square character portrait, no sheet. Original adult human male adventurer, warm medium-brown skin, short curly black hair, thick eyebrows, small eyebrow notch, friendly crooked confident grin, dark plum scarf over worn teal leather work jacket. Distinct from existing game characters, no celebrities. Expressive hand-painted comic fantasy illustration, thick dark ink contours, rich shaded shapes, subtly exaggerated appealing face, high-end browser RPG character artwork. Close head-and-shoulders composition, head large and completely visible including hair, facing viewer with slight three-quarter angle, shoulders fill lower corners, eyes near 42% height. Soft smoky deep violet backdrop, amber rim lighting, cohesive warm skin shadows, readable as 64px avatar. Clothing carries NO weapon or class identity. No props covering face, no cigarette, no text, no labels, no border, no UI, no logo, no watermark. Output square 1024x1024.
```

### human-02

```text
Use case: stylized-concept. Asset type: original player-only avatar for humorous fantasy browser RPG KURVFLICT. Create ONE finished square character portrait, no sheet. Adult human woman adventurer, fair freckled skin, wavy copper-red hair tucked behind one ear, strong eyebrows, amused confident half-smile, moss-green linen collar and weathered brown work vest. No headdress. Original character, no celebrities or existing game characters. Expressive hand-painted comic fantasy illustration, thick dark ink contours, rich shaded shapes, subtly exaggerated appealing face, high-end browser RPG character artwork. Close head-and-shoulders composition, head large and completely visible including hair and ears or horns, facing viewer with slight three-quarter angle, shoulders fill lower corners, eyes near 42% height. Soft smoky deep violet backdrop, amber rim lighting, cohesive warm skin shadows, readable as 64px avatar. Clothing carries NO weapon or class identity. No props covering face, no cigarette, no text, no labels, no border, no UI, no logo, no watermark. Output square 1024x1024.
```

### human-03

```text
Use case: stylized-concept. Asset type: original player-only avatar for humorous fantasy browser RPG KURVFLICT. Create ONE finished square character portrait, no sheet. Adult human woman adventurer, deep dark-brown skin, neat short natural coils with shaved side, expressive brown eyes, bright self-assured grin, simple brass ear cuff, faded burgundy field jacket and golden ochre scarf. Original character, no celebrities or existing game characters. Expressive hand-painted comic fantasy illustration, thick dark ink contours, rich shaded shapes, subtly exaggerated appealing face, high-end browser RPG character artwork. Close head-and-shoulders composition, head large and completely visible including hair and ears or horns, facing viewer with slight three-quarter angle, shoulders fill lower corners, eyes near 42% height. Soft smoky deep violet backdrop, amber rim lighting, cohesive warm skin shadows, readable as 64px avatar. Clothing carries NO weapon or class identity. No props covering face, no cigarette, no text, no labels, no border, no UI, no logo, no watermark. Output square 1024x1024.
```

### human-04

```text
Use case: stylized-concept. Asset type: original player-only avatar for humorous fantasy browser RPG KURVFLICT. Create ONE finished square character portrait, no sheet. Mature adult human man adventurer, light olive East Asian appearance, straight black hair tied in a short loose topknot, a few silver strands, short goatee, witty raised eyebrow and relaxed smile, indigo travel coat with plain cream collar. Original character, no celebrities or existing game characters. Expressive hand-painted comic fantasy illustration, thick dark ink contours, rich shaded shapes, subtly exaggerated appealing face, high-end browser RPG character artwork. Close head-and-shoulders composition, head large and completely visible including hair and ears or horns, facing viewer with slight three-quarter angle, shoulders fill lower corners, eyes near 42% height. Soft smoky deep violet backdrop, amber rim lighting, cohesive warm skin shadows, readable as 64px avatar. Clothing carries NO weapon or class identity. No props covering face, no cigarette, no text, no labels, no border, no UI, no logo, no watermark. Output square 1024x1024.
```

### elf-01

```text
Use case: stylized-concept. Asset type: original player-only avatar for humorous fantasy browser RPG KURVFLICT. Create ONE finished square character portrait, no sheet. Adult male elf adventurer, unmistakably long pointed ears extending sideways but fully inside image, angular expressive face, golden-tan skin, loose dark chestnut hair with a narrow braid, mischievous amber eyes, slight confident smile, teal forest traveller's collar with small leaf-shaped clasp. No crown. Original character, no celebrities or existing game characters. Expressive hand-painted comic fantasy illustration, thick dark ink contours, rich shaded shapes, subtly exaggerated appealing face, high-end browser RPG character artwork. Close head-and-shoulders composition, head large and completely visible including hair and ears or horns, facing viewer with slight three-quarter angle, shoulders fill lower corners, eyes near 42% height. Soft smoky deep violet backdrop, amber rim lighting, cohesive warm skin shadows, readable as 64px avatar. Clothing carries NO weapon or class identity. No props covering face, no cigarette, no text, no labels, no border, no UI, no logo, no watermark. Output square 1024x1024.
```

### elf-02

```text
Use case: stylized-concept. Asset type: original player-only avatar for humorous fantasy browser RPG KURVFLICT. Create ONE finished square character portrait, no sheet. Adult female elf adventurer, unmistakably long pointed ears fully inside image, warm pale skin with freckles, silver-white hair in loose braids, green eyes, knowing cheerful grin, dark plum and muted sage travel clothes. No crown or tiara. Original character, no celebrities or existing game characters. Expressive hand-painted comic fantasy illustration, thick dark ink contours, rich shaded shapes, subtly exaggerated appealing face, high-end browser RPG character artwork. Close head-and-shoulders composition, head large and completely visible including hair and ears or horns, facing viewer with slight three-quarter angle, shoulders fill lower corners, eyes near 42% height. Soft smoky deep violet backdrop, amber rim lighting, cohesive warm skin shadows, readable as 64px avatar. Clothing carries NO weapon or class identity. No props covering face, no cigarette, no text, no labels, no border, no UI, no logo, no watermark. Output square 1024x1024.
```

### dwarf-01

```text
Use case: stylized-concept. Asset type: original player-only avatar for humorous fantasy browser RPG KURVFLICT. Create ONE finished square character portrait, no sheet. Adult male dwarf adventurer, broad squat face and big friendly nose, thick bushy copper beard with two small brass beard rings, eyebrows like brushes, swept-back short hair, warm hazel eyes, delighted stubborn grin, sturdy brown leather apron over blue work shirt. No helmet. Original character, no celebrities or existing game characters. Expressive hand-painted comic fantasy illustration, thick dark ink contours, rich shaded shapes, subtly exaggerated appealing face, high-end browser RPG character artwork. Close head-and-shoulders composition, head large and completely visible including hair and ears or horns, facing viewer with slight three-quarter angle, shoulders fill lower corners, eyes near 42% height. Soft smoky deep violet backdrop, amber rim lighting, cohesive warm skin shadows, readable as 64px avatar. Clothing carries NO weapon or class identity. No props covering face, no cigarette, no text, no labels, no border, no UI, no logo, no watermark. Output square 1024x1024.
```
