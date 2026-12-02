#!/usr/bin/env python3
"""Small real-image regression for the candidate atlas pipeline."""
import importlib.util
import tempfile
import unittest
from pathlib import Path
from PIL import Image

spec=importlib.util.spec_from_file_location("atlas",Path(__file__).with_name("build-item-atlas.py"))
atlas=importlib.util.module_from_spec(spec)
spec.loader.exec_module(atlas)

class AtlasTest(unittest.TestCase):
    def test_lossless_layout_incremental_and_fallback(self):
        with tempfile.TemporaryDirectory() as tmp:
            root=Path(tmp)
            def entry(key,size,color):
                path=root/(key+".webp")
                Image.new("RGBA",size,color).save(path,"WEBP",lossless=True,exact=True)
                data=path.read_bytes()
                return {"key":key,"path":path.name,"hash":atlas.blob(data),"bytes":len(data),"category":"item"}
            entries=[entry(f"k{i:02}",(5,7),(i*7,20,50,128)) for i in range(17)]
            entries.append(entry("oversize",(253,2),(4,5,6,255)))
            entries.append(entry("transparent",(2,2),(70,80,90,0)))
            layout={"schema":1,"category":"items","columns":4,"rows":4,"cell":256,"gutter":2,"keys":[e["key"] for e in entries]}
            inventory={"sourceCommit":"fixture","entries":entries}
            out=root/"output"
            first,report=atlas.build(root,inventory,layout,out)
            self.assertEqual(report["packedSprites"],18)
            self.assertEqual(report["fallbackFiles"],1)
            self.assertEqual(first["fallback"]["oversize"]["reason"],"oversize")
            self.assertEqual(first["sprites"]["k16"]["slot"],16)
            self.assertEqual(first["sprites"]["k00"]["x"],2)
            self.assertEqual(first["sprites"]["k01"]["x"],258)
            before={p.name:(p.read_bytes(),p.stat().st_mtime_ns) for p in out.iterdir()}
            second,_=atlas.build(root,inventory,layout,out)
            self.assertEqual(first,second)
            self.assertEqual(before,{p.name:(p.read_bytes(),p.stat().st_mtime_ns) for p in out.iterdir()})
            entries[0]=entry("k00",(5,7),(201,20,50,128))
            third,_=atlas.build(root,inventory,layout,out)
            self.assertNotEqual(first["pages"][0]["sha256"],third["pages"][0]["sha256"])
            self.assertEqual(first["pages"][1],third["pages"][1])
            self.assertEqual(before["items-002.webp"][1],(out/"items-002.webp").stat().st_mtime_ns)
            extended=atlas.extend_layout(layout,set(layout["keys"])|{"new"},True)
            self.assertEqual(extended["keys"],layout["keys"]+["new"])
            with self.assertRaises(ValueError):
                atlas.extend_layout(layout,set(layout["keys"])|{"new"})
            with self.assertRaises(ValueError):
                atlas.extend_layout(layout,set(layout["keys"][1:]),True)
            entries[0]["hash"]="bad"
            with self.assertRaises(ValueError):
                atlas.build(root,inventory,layout,out)

if __name__=="__main__":
    unittest.main()
