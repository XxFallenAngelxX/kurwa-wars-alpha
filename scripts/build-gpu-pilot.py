#!/usr/bin/env python3
"""Build a one-page native KTX2 pilot from the verified item atlas; no game cache changes."""
import argparse, hashlib, json, subprocess
from pathlib import Path
from PIL import Image

def main():
    p=argparse.ArgumentParser()
    p.add_argument("--atlas",type=Path,required=True)
    p.add_argument("--output",type=Path,required=True)
    p.add_argument("--ktx",required=True)
    args=p.parse_args()
    args.output.mkdir(parents=True,exist_ok=True)
    index=json.loads((args.atlas/"atlas-index.json").read_text())
    page=index["pages"][0]
    source=args.atlas/page["file"]
    assert hashlib.sha256(source.read_bytes()).hexdigest()==page["sha256"]
    png=args.output/"source.png"
    with Image.open(source) as im:
        im.convert("RGBA").save(png)
    universal=args.output/"items-uastc.ktx2"
    def run(*cmd):
        subprocess.run([args.ktx,*map(str,cmd)],check=True)
    run("create","--format","R8G8B8A8_SRGB","--encode","uastc","--zstd","9","--threads","1",png,universal)
    run("validate",universal)
    outputs={}
    for name,target in (("bc7","bc7"),("astc","astc"),("etc2","etc-rgba"),("rgba","rgba8")):
        path=args.output/("items-"+name+".ktx2")
        run("transcode","--target",target,universal,path)
        run("validate",path)
        outputs[name]={"file":path.name,"bytes":path.stat().st_size,"sha256":hashlib.sha256(path.read_bytes()).hexdigest()}
    png.unlink()
    sprites={k:v for k,v in index["sprites"].items() if v["file"]==page["file"]}
    manifest={"schema":1,"width":page["width"],"height":page["height"],"sourcePage":page["file"],"sourceBytes":source.stat().st_size,"uastcBytes":universal.stat().st_size,"formats":outputs,"sprites":sprites}
    (args.output/"manifest.json").write_text(json.dumps(manifest,indent=2,sort_keys=True)+"\n")
    print(json.dumps({"uastcBytes":manifest["uastcBytes"],"formats":outputs,"sprites":len(sprites)}))
if __name__=="__main__":
    main()
