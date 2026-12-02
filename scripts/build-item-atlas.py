#!/usr/bin/env python3
"""Build a deterministic, lossless item atlas candidate; no runtime activation."""
import argparse
import hashlib
import json
from pathlib import Path
from PIL import Image, ImageChops, __version__ as PILLOW_VERSION, features

ROOT = Path(__file__).resolve().parents[1]
LAYOUT = ROOT / "assets" / "atlas-layout-items.json"

def require(ok, message):
    if not ok:
        raise ValueError(message)

def sha(data):
    return hashlib.sha256(data).hexdigest()

def blob(data):
    return hashlib.sha1(f"blob {len(data)}\0".encode() + data).hexdigest()

def json_bytes(value):
    return (json.dumps(value, ensure_ascii=False, indent=2, sort_keys=True) + "\n").encode()

def write_changed(path, data):
    if not path.exists() or path.read_bytes() != data:
        tmp = path.with_suffix(path.suffix + ".tmp")
        tmp.write_bytes(data)
        tmp.replace(path)

def extend_layout(layout, keys, update=False):
    require(layout.get("schema") == 1 and layout.get("category") == "items", "Invalid item atlas layout")
    require((layout["columns"], layout["rows"], layout["cell"], layout["gutter"]) == (4, 4, 256, 2), "Layout geometry changed without migration")
    old = layout["keys"]
    require(isinstance(old, list) and all(isinstance(k, str) for k in old) and len(old) == len(set(old)), "Duplicate or invalid locked keys")
    missing = set(old) - keys
    require(not missing, "Locked items missing from inventory: " + ", ".join(sorted(missing)))
    new = sorted(keys - set(old))
    require(update or not new, "New item keys require explicit --update-layout: " + ", ".join(new))
    return {**layout, "keys": old + new}

def load_item(root, entry, max_side):
    path = (root / entry["path"]).resolve()
    require(path.is_relative_to(root.resolve()) and path.is_file(), "Missing or unsafe source: " + entry["path"])
    data = path.read_bytes()
    require(blob(data) == entry["hash"], "Source blob mismatch: " + entry["key"])
    with Image.open(path) as im:
        im.load()
        w,h = im.size
        if getattr(im, "n_frames", 1) != 1:
            return None, "animated", (w,h)
        if max(w,h) > max_side:
            return None, "oversize", (w,h)
        if im.info.get("icc_profile") or im.getexif().get(274,1) != 1:
            return None, "color-profile-or-orientation", (w,h)
        return im.convert("RGBA"), None, (w,h)

def paste_with_gutter(atlas, sprite, x, y, gutter):
    w,h = sprite.size
    atlas.paste(sprite, (x,y))
    atlas.paste(sprite.crop((0,0,w,1)).resize((w,gutter)), (x,y-gutter))
    atlas.paste(sprite.crop((0,h-1,w,h)).resize((w,gutter)), (x,y+h))
    atlas.paste(sprite.crop((0,0,1,h)).resize((gutter,h)), (x-gutter,y))
    atlas.paste(sprite.crop((w-1,0,w,h)).resize((gutter,h)), (x+w,y))
    for sx,sy,dx,dy in [(0,0,x-gutter,y-gutter),(w-1,0,x+w,y-gutter),(0,h-1,x-gutter,y+h),(w-1,h-1,x+w,y+h)]:
        atlas.paste(sprite.crop((sx,sy,sx+1,sy+1)).resize((gutter,gutter)),(dx,dy))

def verify_page(path, atlas, sprites):
    with Image.open(path) as decoded:
        decoded.load()
        actual = decoded.convert("RGBA")
    require(actual.size == atlas.size, "Atlas size changed: " + path.name)
    # Lossless must preserve all visible pixels and exact alpha. Hidden RGB
    # beneath alpha=0 is not a displayed pixel and may be normalized by codecs.
    for key, rect, source in sprites:
        tile = actual.crop(rect)
        require(tile.getchannel("A").tobytes() == source.getchannel("A").tobytes(), "Alpha changed: " + key)
        mask = source.getchannel("A").point(lambda a: 255 if a else 0)
        diff = ImageChops.difference(tile.convert("RGB"),source.convert("RGB"))
        require(not Image.composite(diff, Image.new("RGB", source.size), mask).getbbox(), "Visible RGB changed: " + key)

def build(root, inventory, layout, output):
    output.mkdir(parents=True, exist_ok=True)
    items = [e for e in inventory["entries"] if e["category"] == "item"]
    entries = {e["key"]:e for e in items}
    require(len(entries)==len(items), "Duplicate item inventory keys")
    layout = extend_layout(layout, set(entries))
    cols,rows,cell,gutter = (layout[k] for k in ("columns","rows","cell","gutter"))
    capacity = cols*rows
    size = (cols*cell,rows*cell)
    encoder = {"pillow":PILLOW_VERSION,"libwebp":features.version("webp"),"lossless":True,"method":4,"exact":True}
    previous_path = output / "atlas-index.json"
    previous = json.loads(previous_path.read_text(encoding="utf-8")) if previous_path.exists() else {}
    old_pages = {p["file"]:p for p in previous.get("pages",[])}
    pages, sprites, fallback = [], {}, {}
    for page_number, start in enumerate(range(0,len(layout["keys"]),capacity),1):
        keys = layout["keys"][start:start+capacity]
        filename = f"items-{page_number:03d}.webp"
        page_path = output / filename
        atlas = Image.new("RGBA",size)
        crops = []
        for index,key in enumerate(keys):
            entry = entries[key]
            sprite,reason,dimensions = load_item(root,entry,cell-2*gutter)
            if sprite is None:
                fallback[key] = {"reason":reason,"source":entry["path"],"size":list(dimensions),"slot":start+index}
                continue
            x = (index%cols)*cell+gutter
            y = (index//cols)*cell+gutter
            w,h = sprite.size
            rect = (x,y,x+w,y+h)
            require(x-gutter >= 0 and y-gutter >= 0 and x+w+gutter <= size[0] and y+h+gutter <= size[1], "Sprite outside atlas: "+key)
            paste_with_gutter(atlas,sprite,x,y,gutter)
            crops.append((key,rect,sprite))
            sprites[key] = {"file":filename,"slot":start+index,"x":x,"y":y,"width":w,"height":h,"sourceHash":entry["hash"]}
        if not crops:
            continue
        fingerprint = sha(json_bytes({"geometry":[cols,rows,cell,gutter],"encoder":encoder,"keys":[[k,entries[k]["hash"]] for k in keys]}))
        prior=old_pages.get(filename,{})
        reused=page_path.is_file() and prior.get("fingerprint")==fingerprint and prior.get("sha256")==sha(page_path.read_bytes())
        if not reused:
            temp = page_path.with_suffix(".tmp")
            atlas.save(temp,format="WEBP",lossless=True,method=4,exact=True)
            verify_page(temp,atlas,crops)
            temp.replace(page_path)
        verify_page(page_path,atlas,crops)
        pages.append({"file":filename,"width":size[0],"height":size[1],"sha256":sha(page_path.read_bytes()),"fingerprint":fingerprint,"bytes":page_path.stat().st_size,"sprites":len(crops),"rgbaBytes":size[0]*size[1]*4})
    require(set(sprites).isdisjoint(fallback) and set(sprites)|set(fallback)==set(entries),"Incomplete atlas coverage")
    require(len({v["slot"] for v in sprites.values()}|{v["slot"] for v in fallback.values()})==len(entries),"Overlapping atlas slots")
    index = {"schema":1,"encoder":encoder,"geometry":{"columns":cols,"rows":rows,"cell":cell,"gutter":gutter},"pages":pages,"sprites":sprites,"fallback":fallback}
    write_changed(previous_path,json_bytes(index))
    source_bytes=sum(e["bytes"] for e in entries.values())
    fallback_bytes=sum(entries[k]["bytes"] for k in fallback)
    page_bytes=sum(p["bytes"] for p in pages)
    report = {"sourceCommit":inventory["sourceCommit"],"sourceFiles":len(entries),"atlasFiles":len(pages),"packedSprites":len(sprites),"fallbackFiles":len(fallback),"sourceBytes":source_bytes,"atlasBytes":page_bytes,"fallbackBytes":fallback_bytes,"candidateRuntimeBytes":page_bytes+fallback_bytes,"candidateRuntimeFiles":len(pages)+len(fallback),"maxDecodedPageBytes":max((p["rgbaBytes"] for p in pages),default=0),"runtimeActivated":False,"quality":"Exact alpha and RGB at all nontransparent pixels verified per sprite"}
    write_changed(output/"atlas-audit.json",json_bytes(report))
    return index,report

def main():
    parser=argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--inventory",type=Path,required=True)
    parser.add_argument("--output",type=Path,required=True)
    parser.add_argument("--update-layout",action="store_true")
    args=parser.parse_args()
    inventory=json.loads(args.inventory.read_text(encoding="utf-8"))
    layout=json.loads(LAYOUT.read_text(encoding="utf-8"))
    keys={e["key"] for e in inventory["entries"] if e["category"]=="item"}
    new=extend_layout(layout,keys,args.update_layout)
    if new!=layout:
        write_changed(LAYOUT,json_bytes(new))
    _,report=build(ROOT,inventory,new,args.output)
    print(json.dumps(report,ensure_ascii=False,sort_keys=True))

if __name__=="__main__":
    main()
