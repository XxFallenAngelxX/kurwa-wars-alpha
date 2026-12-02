#!/usr/bin/env python3
"""Pack native-size item sprites into resolution groups; audit UASTC candidates only."""
import argparse
import hashlib
import json
import subprocess
import tempfile
from pathlib import Path
from PIL import Image

ROOT = Path(__file__).resolve().parents[1]
GUTTER = 2
SIDE = 4

def require(condition, message):
    if not condition:
        raise ValueError(message)

def sha(data):
    return hashlib.sha256(data).hexdigest()

def blob(data):
    return hashlib.sha1(f"blob {len(data)}\0".encode() + data).hexdigest()

def load(root, entry, group):
    path = (root / entry["path"]).resolve()
    require(path.is_relative_to(root.resolve()) and path.is_file(), "Invalid source: " + entry["key"])
    data = path.read_bytes()
    require(blob(data) == entry["hash"], "Source hash mismatch: " + entry["key"])
    with Image.open(path) as image:
        image.load()
        require(getattr(image, "n_frames", 1) == 1 and not image.info.get("icc_profile") and image.getexif().get(274,1) == 1, "Special source requires explicit review: " + entry["key"])
        require(max(image.size) == group, "Resolution group changed: " + entry["key"])
        return image.convert("RGBA")

def paste(atlas, sprite, x, y):
    w,h = sprite.size
    atlas.paste(sprite, (x,y))
    # Nearest-neighbor extrusion copies edge texels without resampling the sprite.
    for box, size, pos in [((0,0,w,1),(w,GUTTER),(x,y-GUTTER)),((0,h-1,w,h),(w,GUTTER),(x,y+h)),((0,0,1,h),(GUTTER,h),(x-GUTTER,y)),((w-1,0,w,h),(GUTTER,h),(x+w,y))]:
        atlas.paste(sprite.crop(box).resize(size,Image.Resampling.NEAREST),pos)
    for sx,sy,dx,dy in [(0,0,x-GUTTER,y-GUTTER),(w-1,0,x+w,y-GUTTER),(0,h-1,x-GUTTER,y+h),(w-1,h-1,x+w,y+h)]:
        atlas.paste(sprite.crop((sx,sy,sx+1,sy+1)).resize((GUTTER,GUTTER),Image.Resampling.NEAREST),(dx,dy))

def build(root, inventory, layout, output, ktx=None):
    require(layout.get("schema")==1, "Unknown layout version")
    items=[e for e in inventory["entries"] if e["category"]=="item"]
    entries={e["key"]:e for e in items}
    groups=layout["groups"]
    locked=[k for keys in groups.values() for k in keys]
    require(len(entries)==len(items) and len(locked)==len(set(locked)) and set(locked)==set(entries), "Item layout coverage mismatch; update lock explicitly")
    output.mkdir(parents=True,exist_ok=True)
    pages,sprites=[],{}
    with tempfile.TemporaryDirectory() as work:
        png=Path(work)/"page.png"
        for group_text,keys in sorted(groups.items(),key=lambda kv:int(kv[0])):
            group=int(group_text)
            require(1<=group<=508 and keys,"Unsupported resolution group")
            cell=((group+2*GUTTER+3)//4)*4
            for start in range(0,len(keys),SIDE*SIDE):
                batch=keys[start:start+SIDE*SIDE]
                cols=min(SIDE,len(batch)); rows=(len(batch)+SIDE-1)//SIDE
                width,height=cols*cell,rows*cell
                name=f"items-{group}-{start//(SIDE*SIDE)+1:03d}.ktx2"
                atlas=Image.new("RGBA",(width,height))
                originals=[]
                for i,key in enumerate(batch):
                    sprite=load(root,entries[key],group)
                    x,y=(i%SIDE)*cell+GUTTER,(i//SIDE)*cell+GUTTER
                    w,h=sprite.size
                    paste(atlas,sprite,x,y)
                    originals.append((key,(x,y,x+w,y+h),sprite))
                    sprites[key]={"page":name,"slot":start+i,"x":x,"y":y,"width":w,"height":h,"source":entries[key]["path"],"sourceHash":entries[key]["hash"]}
                atlas.save(png,format="PNG")
                with Image.open(png) as decoded:
                    decoded.load()
                    for key,rect,sprite in originals:
                        require(decoded.crop(rect).tobytes()==sprite.tobytes(),"Atlas packing changed pixels: "+key)
                page={"file":name,"width":width,"height":height,"sprites":len(batch),"rgbaBytes":width*height*4,"blockBytes":width*height,"pixelSha256":sha(atlas.tobytes())}
                if ktx:
                    path=output/name
                    subprocess.run([ktx,"create","--format","R8G8B8A8_SRGB","--encode","uastc","--zstd","9","--threads","1",str(png),str(path)],check=True)
                    subprocess.run([ktx,"validate",str(path)],check=True)
                    data=path.read_bytes()
                    page.update(bytes=len(data),sha256=sha(data))
                pages.append(page)
    require(set(sprites)==set(entries),"Incomplete sprite coverage")
    report={"schema":1,"sourceCommit":inventory["sourceCommit"],"sourceFiles":len(entries),"sourceBytes":sum(e["bytes"] for e in items),"packedSprites":len(sprites),"pageCount":len(pages),"rgbaBytes":sum(p["rgbaBytes"] for p in pages),"blockBytes":sum(p["blockBytes"] for p in pages),"maxDecodedPageBytes":max(p["rgbaBytes"] for p in pages),"uastcBytes":sum(p["bytes"] for p in pages) if ktx else None,"runtimeActivated":False,"packingPixelExact":True,"encodingQualityValidated":False}
    (output/"atlas-index.json").write_text(json.dumps({"schema":1,"pages":pages,"sprites":sprites},sort_keys=True,indent=2)+"\n")
    (output/"atlas-audit.json").write_text(json.dumps(report,sort_keys=True,indent=2)+"\n")
    return report

def main():
    p=argparse.ArgumentParser(description=__doc__)
    p.add_argument("--root",type=Path,default=ROOT)
    p.add_argument("--inventory",type=Path,required=True)
    p.add_argument("--layout",type=Path,default=ROOT/"assets/gpu-atlas-layout-items.json")
    p.add_argument("--output",type=Path,required=True)
    p.add_argument("--ktx")
    args=p.parse_args()
    print(json.dumps(build(args.root,json.loads(args.inventory.read_text()),json.loads(args.layout.read_text()),args.output,args.ktx),sort_keys=True))
if __name__=="__main__":
    main()
