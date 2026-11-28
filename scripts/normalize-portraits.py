#!/usr/bin/env python3
"""Normalize only referenced combat portraits; retain every original asset and pack."""
import argparse
import hashlib
import json
import re
import subprocess
from pathlib import Path
from PIL import Image, ImageOps, ImageStat, ImageDraw

ROOT = Path(__file__).resolve().parents[1]
SOURCE = ROOT / "assets/raw/images"
OUTPUT = ROOT / "assets/portraits"
LOADER = ROOT / "src/host/asset-loader.js"
TARGET = 512

# Use the actual game resolver, not filename heuristics; old hashed PNGs are included.
INVENTORY = r"""
import {readFileSync} from 'node:fs';
const read=p=>readFileSync(p,'utf8');
const items=read('src/engine/core/02-content-items.js');
const enemies=read('src/engine/core/05-materials-enemies.js');
const combat=read('src/engine/core/06-combat-world-ui.js');
const profiles=read('src/engine/core/03-profiles-saves-gm.js');
const code=items.slice(items.indexOf('const zones='),items.indexOf('const npcArt='))+enemies.slice(enemies.indexOf('const enemyImages='));
const world=new Function(code+';return foeTypes.map((_,i)=>enemyArt(i));')();
const extract=s=>[...s.matchAll(/@@LOCAL:([^@]+)@@/g)].map(m=>m[1]);
const boss=combat.match(/const bossIdentityArt=\{[^\n]+?\};/)[0];
const avatars=profiles.match(/const PROFILE_AVATARS=\[[^\n]+?\];/)[0];
const player=items.match(/const portrait='[^']+';/)[0];
const all=[...world.flatMap(extract),...extract(boss),...extract(avatars),...extract(player)];
if(world.length<300||world.some(x=>!x||!extract(x).length))throw Error('Incomplete portrait inventory');
console.log(JSON.stringify([...new Set(all)].sort()));
"""

def portrait_keys():
    result = subprocess.check_output(["node", "--input-type=module", "-e", INVENTORY], cwd=ROOT, text=True)
    keys = json.loads(result)
    if any(not re.fullmatch(r"[A-Za-z0-9_.-]+\.(webp|png|jpe?g|gif)", k, re.I) for k in keys):
        raise ValueError("Unexpected portrait asset path")
    return keys

def flat_band(im, vertical=False):
    """Only remove paired, near-solid, matching matte bands; dark detail is retained."""
    if vertical:
        im = im.transpose(Image.Transpose.TRANSPOSE)
    w, h = im.size
    # Use a compact sample for variance while keeping row boundaries in original pixels.
    sample = im.resize((min(w, 96), h), Image.Resampling.BOX)
    def row(y):
        st = ImageStat.Stat(sample.crop((0, y, sample.width, y+1)))
        rgb, sd = st.mean, st.stddev
        return rgb, max(sd)
    a, sa = row(0)
    b, sb = row(h-1)
    if max(sa, sb) > 5 or max(abs(x-y) for x,y in zip(a,b)) > 12:
        return 0, 0
    if not (max(a) < 80 or min(a) > 220):
        return 0, 0
    def count(start, delta, color):
        n = 0
        for i in range(int(h*.36)):
            v, sd = row(start+i*delta)
            if sd > 7 or max(abs(x-y) for x,y in zip(v,color)) > 14:
                break
            n += 1
        return n
    top, bottom = count(0,1,a), count(h-1,-1,b)
    minimum = max(5, round(h*.035))
    if min(top,bottom) < minimum or abs(top-bottom) > max(8,h*.10):
        return 0, 0
    if top >= int(h*.36) or bottom >= int(h*.36) or h-top-bottom < h*.4:
        return 0, 0
    return top,bottom

def crop_box(im):
    rgb = Image.new("RGB",im.size,(24,20,29))
    rgb.paste(im,mask=im.getchannel("A"))
    top,bottom = flat_band(rgb)
    left,right = flat_band(rgb,True)
    w,h=im.size
    return (left,top,w-right,h-bottom)

def normalize(im, box):
    # Preserve aspect ratio and original colors/alpha; use center crop rather than stretching.
    cropped=im.crop(box)
    return ImageOps.fit(cropped,(TARGET,TARGET),method=Image.Resampling.LANCZOS,centering=(.5,.45))

def selftest():
    im=Image.new("RGBA",(256,256),(30,25,40,255))
    draw=ImageDraw.Draw(im)
    for x in range(256):
        draw.line((x,53,x,199),fill=(x,100+(x%90),180,255))
    assert crop_box(im)==(0,53,256,200),crop_box(im)
    assert normalize(im,crop_box(im)).size==(512,512)
    clean=Image.new("RGBA",(256,256),(0,0,0,255))
    draw=ImageDraw.Draw(clean)
    for x in range(256):
        draw.line((x,0,x,255),fill=(x,100+(x%90),180,255))
    assert crop_box(clean)==(0,0,256,256)
    assert normalize(Image.new("RGBA",(320,200)),(0,0,320,200)).size==(512,512)

def run(write):
    selftest()
    keys=portrait_keys()
    versions={}
    changed=[]
    for key in keys:
        source=SOURCE/key
        with Image.open(source) as raw:
            im=ImageOps.exif_transpose(raw).convert("RGBA")
        w,h=im.size
        box=crop_box(im)
        if w==h and w>=256 and box==(0,0,w,h):
            continue
        dst=OUTPUT/(key+".webp")
        if write:
            OUTPUT.mkdir(parents=True,exist_ok=True)
            normalized=normalize(im,box)
            # Preserve alpha; no conversion or lossy recompression of the source.
            normalized.save(dst,"WEBP",quality=92,method=5)
        with Image.open(dst) as check:
            assert check.format=="WEBP" and check.size==(TARGET,TARGET),f"Invalid derivative: {key}"
        versions[key]=hashlib.sha256(dst.read_bytes()).hexdigest()[:16]
        changed.append((key,(w,h),box))
    # Explicit regression: this square legacy PNG contains baked-in top/bottom bars.
    wizard="be5dce0ad0bf2101aff5.png"
    assert wizard in versions,"Wizard matte was not normalized"
    text=LOADER.read_text(encoding="utf-8")
    replacement="const kwPortraitVersions="+json.dumps(versions,separators=(",",":"),sort_keys=True)+";"
    updated,n=re.subn(r"const kwPortraitVersions=\{[^\n]*\};",lambda _:replacement,text)
    assert n==1,"Missing generated portrait index"
    if write:
        LOADER.write_text(updated,encoding="utf-8")
        for old in OUTPUT.glob("*.webp"):
            if old.name[:-5] not in versions:
                old.unlink()
    else:
        assert updated==text,"Portrait cache index stale"
        assert {p.name for p in OUTPUT.glob("*.webp")}=={key+".webp" for key in versions},"Unexpected portrait derivatives"
    for key,dim,box in changed:
        print(f"{key}: {dim} crop={box} -> {TARGET}x{TARGET}")
    print(f"OK: {len(keys)} referenced portraits; {len(changed)} normalized; {len(keys)-len(changed)} original square portraits retained.")

if __name__=="__main__":
    parser=argparse.ArgumentParser()
    mode=parser.add_mutually_exclusive_group(required=True)
    mode.add_argument("--write",action="store_true")
    mode.add_argument("--check",action="store_true")
    run(parser.parse_args().write)
