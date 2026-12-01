#!/usr/bin/env python3
"""Create the fixed 6x5 VIP icon atlas from the actual full-size game cards."""
from pathlib import Path
from PIL import Image, ImageOps
ROOT = Path(__file__).resolve().parents[1] / "assets" / "vip"
KEYS = ["blacklist","contingency","discipline","oath","override","reboot","no-compromise","cobra-focus","prediction-gigachad","reality-override","make-us-whole","stasis-overload","mimetic-alloy","liquid-reform","survival-instinct","last-resolve","champion-heart","last-bell","be-water","formless-flow","honor-trial","final-hunt","cosmic-annihilation","null-field","necrotic-evolution","mutation-surge","continental","wickRageCard","wickOverdrive"]
JOHN = {"continental": "continental-card.webp", "wickRageCard": "rage-card.webp", "wickOverdrive": "overdrive-card.webp"}
TILE = 96
atlas = Image.new("RGB", (6*TILE, 5*TILE), (17, 14, 21))
for i, key in enumerate(KEYS):
    src = ROOT / JOHN[key] if key in JOHN else ROOT / "signature" / (key + ".webp")
    with Image.open(src) as img:
        img = img.convert("RGB")
        w,h = img.size
        side = round(w*.86)
        center_x,center_y = w*.5,h*(.27 if key not in ("blacklist","contingency") else .30)
        left = max(0,min(w-side,round(center_x-side/2)))
        top = max(0,min(h-side,round(center_y-side/2)))
        icon = img.crop((left,top,left+side,top+side)).resize((TILE,TILE),Image.Resampling.LANCZOS)
        atlas.paste(icon,((i%6)*TILE,(i//6)*TILE))
out = ROOT / "icons" / "signature-icons.webp"
out.parent.mkdir(parents=True, exist_ok=True)
atlas.save(out, "WEBP", quality=87, method=6)
print(f"VIP icon atlas: {len(KEYS)} icons, {atlas.size}, {out.stat().st_size} bytes")
