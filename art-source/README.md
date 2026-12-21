# Source artwork

`forge-materials.png` is the generated, transparent 6-column × 4-row source for the forge material artwork. The first 22 cells are used in row-major order; the final two cells are empty. It was generated for this project and refined to remove the canvas background.

Import with `python scripts/import-forge-art.py` using Pillow 11.3.0. The importer only extracts the fixed cells, resizes them to 240×240, and encodes the runtime WebP files. Retain the source for reproducibility. This directory is outside the static server's public routes, Pages staging paths and offline manifest.

`legacy-materials.png` is the background-cleaned 4×4 sheet of the eight original components and eight mine minerals; `legacy-materials.json` maps cells to the existing stable paths. `mine-collect.png` and `mine-city.png` are the original transparent collection satchel and city landmark. The same importer regenerates the runtime WebP cutouts without changing identities or inventing pixel masks.
