#!/usr/bin/env bash
# Build-only dependencies. Runtime uses local, self-hosted JS/WASM and one KTX2.
set -euo pipefail
basis="$1"
preview="$2"
out="$3"
mkdir -p "$out"
emcc -O2 -c "$basis/zstd/zstddeclib.c" -o "$out/zstd.o"
em++ -std=c++17 -O2 -fno-strict-aliasing -DNDEBUG -DBASISD_SUPPORT_KTX2=1 -DBASISD_SUPPORT_KTX2_ZSTD=1 \
  -I"$basis/transcoder" scripts/gpu/basis-wrapper.cpp "$basis/transcoder/basisu_transcoder.cpp" "$out/zstd.o" \
  --no-entry -sMODULARIZE=1 -sEXPORT_ES6=1 -sEXPORT_NAME=createBasis -sDYNAMIC_EXECUTION=0 \
  -sENVIRONMENT=worker -sFILESYSTEM=0 -sALLOW_MEMORY_GROWTH=1 -sINITIAL_MEMORY=33554432 -sMAXIMUM_MEMORY=134217728 \
  -sEXPORTED_FUNCTIONS='["_malloc","_free","_kw_transcode"]' -o "$out/basis.js"
rm "$out/zstd.o"
cp "$basis/LICENSE" "$out/BASIS-LICENSE.txt"
if [ -d "$basis/LICENSES" ]; then cp -a "$basis/LICENSES" "$out/LICENSES"; fi
cp "$preview/items-uastc.ktx2" "$out/items-uastc.ktx2"
python - "$preview" "$out" <<'PY'
import hashlib,json,sys
from pathlib import Path
src,out=map(Path,sys.argv[1:])
m=json.loads((src/"manifest.json").read_text())
raw=json.loads(Path("assets/raw-index.json").read_text())
data=(out/"items-uastc.ktx2").read_bytes()
result={"schema":1,"width":m["width"],"height":m["height"],"file":"items-uastc.ktx2","bytes":len(data),"sha256":hashlib.sha256(data).hexdigest(),"sprites":{key:{**rect,"source":raw[key]} for key,rect in m["sprites"].items()}}
(out/"manifest.json").write_text(json.dumps(result,sort_keys=True,indent=2)+"\n")
PY
