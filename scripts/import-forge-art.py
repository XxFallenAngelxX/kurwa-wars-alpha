#!/usr/bin/env python3
"""Import the fixed 6x4 generated source sheet into 22 standalone WebP icons.
Only crops/resizes/encodes cells; never alters the artwork or synthesizes masks.
Requires Pillow 11.3.0. Source remains outside the runtime/offline registry.
"""
from pathlib import Path
from PIL import Image

ROOT = Path(__file__).resolve().parents[1]
KEYS = [
    'coke', 'iron_ingot', 'steel_ingot', 'copper_ingot', 'tin_ingot', 'zinc_ingot',
    'alumina', 'aluminium_ingot', 'bronze_ingot', 'brass_ingot', 'solder', 'glass',
    'silicon', 'cloth', 'adhesive', 'base_oil', 'latex', 'sulfur',
    'plant_fiber', 'natural_resin', 'used_oil', 'lubricant_additives',
]
with Image.open(ROOT / 'art-source/forge-materials.png') as source:
    assert source.size == (1536, 1024) and source.mode == 'RGBA'
    for i, key in enumerate(KEYS):
        x, y = (i % 6) * 256, (i // 6) * 256
        cell = source.crop((x, y, x + 256, y + 256))
        assert cell.getchannel('A').getextrema()[0] == 0, key
        cell = cell.resize((240, 240), Image.Resampling.LANCZOS)
        cell.save(ROOT / f'assets/raw/images/kw_forge_{key}.webp',
                  'WEBP', quality=88, method=6, exact=True)
print(f'Imported {len(KEYS)} isolated forge icons at 240×240')
