#!/usr/bin/env bash
# Build-only dependencies. Runtime uses local, self-hosted JS/WASM and KTX2 pages.
set -euo pipefail
basis="$1"
atlas="$2"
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
python - "$atlas" "$out" <<'PY'
import hashlib,json,shutil,sys
from pathlib import Path
src,out=map(Path,sys.argv[1:])
m=json.loads((src/"atlas-index.json").read_text())
for stale in out.glob("*.ktx2"):
    stale.unlink()
for page in m["pages"]:
    file=src/page["file"]
    data=file.read_bytes()
    if len(data)!=page["bytes"] or hashlib.sha256(data).hexdigest()!=page["sha256"]:
        raise ValueError(f"Atlas integrity mismatch: {file}")
    page["blobHash"]=hashlib.sha1(f"blob {len(data)}\0".encode()+data).hexdigest()
    shutil.copyfile(file,out/file.name)
result={"schema":2,"pages":m["pages"],"sprites":m["sprites"]}
(out/"manifest.json").write_text(json.dumps(result,sort_keys=True,indent=2)+"\n")
PY
