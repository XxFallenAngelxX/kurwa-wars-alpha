# Portraits and VIP artwork

`assets/portraits/` contains descriptive, single-extension WebP filenames. `assets/portrait-index.json` maps stable historical asset keys to their physical files. Existing `@@LOCAL:...@@` references remain valid. New portraits use a unique descriptive `.webp` basename; no repeated image extensions. The build and asset registry share the same index. Do not change foe IDs or profile avatar indices to rename artwork.

`assets/vip/signature/` contains full-size signature cards; `assets/vip/icons/` contains individual status icons and the generated shared atlas. `scripts/build-vip-icons.py` generates the atlas in the existing validation workflow. No separate pipeline.
