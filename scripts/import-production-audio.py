"""Import original CC0 OGG bytes, verify ZIP or individual selected file checksums."""
import argparse, hashlib, io, json, pathlib, re, subprocess, tempfile, urllib.parse, zipfile
ROOT=pathlib.Path(__file__).resolve().parents[1]
OUT=ROOT/'assets/audio/production'
MAGIC={"arcane":["magic-spell-cast"],"ice":["ice-spell-freeze"],"heal":["healing-spell"],"regen":["healing-spell"],"recoup":["magic-shimmer-swell"],"ward":["magic-shield"],"curse":["dark-magic-curse"],"holy":["holy-light-spell"],"revive":["summoning-spell","magical-transformation"],"leech":["magic-vortex-swirl"],"time":["magic-vortex-swirl","teleport-out"],"phase":["teleport-out","teleport-in-arrival"],"silence":["magic-vanish-disappear"],"cleanse":["holy-light-spell"],"shrineMagic":["magic-spell-cast"],"shrineEnchant":["magic-wand-sparkle"],"shrineEpic":["magical-transformation"],"fusionStart":["magic-vortex-swirl"],"fusionCollect":["magical-transformation"],"portalOpen":["magic-portal-open"],"portalClose":["magic-portal-close"],"loot3":["twinkle-star-sparkle"],"loot4":["sparkle-burst"],"loot5":["magical-transformation"],"gem":["twinkle-star-sparkle"],"magicHum":["magic-portal-hum"]}
SCI={"energy":["laserSmall_000","laserSmall_002","laserSmall_004"],"lightning":["laserLarge_000","laserLarge_002"],"fire":["explosionCrunch_000","explosionCrunch_002"],"reactor":["lowFrequency_explosion_000","lowFrequency_explosion_001"],"poison":["slime_000","slime_001"],"flush":["slime_000","slime_001"],"engineScooter":["engineCircular_000"],"engineMoped":["engineCircular_002"],"engineLada":["spaceEngineLow_000"],"engineBenz":["spaceEngineLow_003"],"engineHeli":["engineCircular_004","spaceEngineLarge_001"]}
HASHES={'magic':'2f79f9651246a2c06c96b6593cb74f28330426b730db71060fe11badf0cfb460','sci':'119340f351a5098ad814f78719438c0da355a9ce8a4c8a3af6a8d48aa3d49e04'}
ITCH='https://qvantor.itch.io/magic-sfx-spells-sparkles-teleports-portals'
KENNEY='https://kenney.nl/media/pages/assets/sci-fi-sounds/6b296f9ecf-1677589334/kenney_sci-fi-sounds.zip'
def download_magic():
    import requests
    from bs4 import BeautifulSoup
    with requests.Session() as sess:
        sess.headers.update({'User-Agent':'Mozilla/5.0 (compatible; KURVFLICT CC0 asset importer)'})
        def get(url):
            r=sess.get(url,timeout=30);r.raise_for_status();return r
        def post(url,html,referer):
            doc=BeautifulSoup(html,'html.parser')
            e=doc.find('meta',attrs={'name':'csrf_token'}) or doc.find('input',attrs={'name':'csrf_token'})
            csrf=(e.get('content') or e.get('value')) if e else ''
            r=sess.post(url,data={'csrf_token':csrf},headers={'Referer':referer,'X-Requested-With':'XMLHttpRequest'},timeout=30);r.raise_for_status();return r.json()
        page=get(ITCH)
        d=post(ITCH+'/download_url',page.text,ITCH)
        dest=urllib.parse.urljoin(ITCH,d['url']);page=get(dest)
        doc=BeautifulSoup(page.text,'html.parser')
        ids=[]
        for e in doc.select('[data-upload_id],[data-upload-id]'):
            uid=e.get('data-upload_id') or e.get('data-upload-id')
            if uid and uid.isdigit() and uid not in ids:ids.append(uid)
        for uid in ids:
            try:
                url=urllib.parse.urljoin(dest,post(ITCH+'/file/'+uid,page.text,dest)['url'])
                data=get(url).content
                if hashlib.sha256(data).hexdigest()==HASHES['magic']:return data
            except (ValueError,KeyError,requests.RequestException):pass
        raise RuntimeError('Official free itch download did not match the supplied magic ZIP')
SCI_FILE_HASHES={"laserSmall_000":"72b589eadd41781257ac859e4f4d030222e623390e4a1a83f6d05329a6e026f1","laserSmall_002":"e70139466c3e801358c9041ee17db7ff82c0e9a9cdf44647ad0ea6b9f8458f63","laserSmall_004":"a464e34436f3c2a09f0e3a03dc0658a9036148062bbf293722007df4cfd8ff08","laserLarge_000":"a56d95794cd732d6c2d66ce488c14cf557fe526c282897c9a77675c2bd9b77e6","laserLarge_002":"e5e0b6ccc4d5720c8174a3e5b7cc6f9be3057352a89cbb2e99a00efc6fe5cc11","explosionCrunch_000":"4b597d658d0ae101f0a030fbeea5fc3a4292ab85f017470a8254a8e7959cbd69","explosionCrunch_002":"be2b8ddc62e4a24c91e2e77793de98549ce216faf2f323a917e7d6f34321ff97","lowFrequency_explosion_000":"3cb48d86dab63140cfb9aaeea4d4a6846abaca5831d157d8adbec0490da26343","lowFrequency_explosion_001":"cdda50600a4928f2f1b8371224d53c171ac799c1cf2c30b11999508985250b3b","slime_000":"480ee82b690136ea9db6966a3c3033356b8274752795c4e37afd6b6defcfacff","slime_001":"822ca475d71e18ef6bba707dbe6bff2bd493d3457b2552f7473d23022c1257ca","engineCircular_000":"8ab85f9fa85e9e692287f98acb36b9ac3ba15313b007c039055e286b736f4e3a","engineCircular_002":"5f364bd42269e111df1d421fa2b45f0b2f0cc99a873ceae2d55b34898ad0d779","spaceEngineLow_000":"d7deee8d7217ce63aab802ad7365a59cacfd243392dc1bd03b0a9d454aa494df","spaceEngineLow_003":"e8f7ce4dbc20b5aeead35b94f1c8927b0baa416edaa5b39f1699703031111488","engineCircular_004":"ce286b2d637b0d71c230f0f12bc95c1d2a8cf0419aa13e66fcdde1f9096acae7","spaceEngineLarge_001":"fcf4aec5587aa29cdb82fd24801ebd37accd57d61eb67683de8c48cb73ba899e"}
def import_bank(kind,data,groups):
    archive_hash=hashlib.sha256(data).hexdigest()
    z=zipfile.ZipFile(io.BytesIO(data)); names={pathlib.PurePosixPath(n).stem:n for n in z.namelist() if n.lower().endswith('.ogg')}
    selected={n:z.read(names[n]) for n in sorted({n for g in groups.values() for n in g})}
    if archive_hash!=HASHES[kind]:
        if kind!='sci' or any(hashlib.sha256(v).hexdigest()!=SCI_FILE_HASHES.get(n) for n,v in selected.items()):
            raise ValueError(kind+' selected audio differs from uploaded original')
        print('Kenney archive repacked; all selected OGG bytes exactly match upload')
    if any(not v.startswith(b'OggS') for v in selected.values()):raise ValueError('Invalid OGG header')
    out=OUT/kind;out.mkdir(parents=True,exist_ok=True)
    for name,v in selected.items():(out/(name+'.ogg')).write_bytes(v)
    for n in z.namelist():
        if pathlib.PurePosixPath(n).name.lower()=='license.txt':
            (out/'LICENSE.txt').write_bytes(z.read(n));break
    return {k:[f'assets/audio/production/{kind}/{n}.ogg' for n in v] for k,v in groups.items()}
def download_sci():
    import urllib.request
    from concurrent.futures import ThreadPoolExecutor
    mirror='https://raw.githubusercontent.com/GeorgeQLe/assets-sfx-combat/9662dc1bed3b06ae753045915f9accfac044c7ce/'
    def fetch(path):
        req=urllib.request.Request(mirror+path,headers={'User-Agent':'KURVFLICT CC0 audio importer'})
        with urllib.request.urlopen(req,timeout=30) as res:return res.read()
    def read_one(n):
        v=fetch('assets/kenney/sci-fi-sounds/Audio/'+n+'.ogg')
        if hashlib.sha256(v).hexdigest()!=SCI_FILE_HASHES[n]:raise ValueError('Source mismatch: '+n)
        return n,v
    with ThreadPoolExecutor(max_workers=4) as pool:parts=list(pool.map(read_one,SCI_FILE_HASHES))
    buf=io.BytesIO()
    with zipfile.ZipFile(buf,'w') as z:
        for n,v in parts:z.writestr('Audio/'+n+'.ogg',v)
        z.writestr('License.txt',fetch('LICENSES/kenney-sci-fi-sounds-license.txt'))
    return buf.getvalue()
def main():
    p=argparse.ArgumentParser();p.add_argument('--magic',type=pathlib.Path);p.add_argument('--sci',type=pathlib.Path);p.add_argument('--download',action='store_true');args=p.parse_args()
    manifest=OUT/'manifest.json';result=json.loads(manifest.read_text()) if manifest.exists() else {'version':1,'groups':{},'sources':{}}
    errors=[]
    for kind,local,groups in [('sci',args.sci,SCI),('magic',args.magic,MAGIC)]:
        if kind in result['sources'] and not local:continue
        try:
            if local:data=local.read_bytes()
            elif args.download:
                if kind=='magic':data=download_magic()
                else:data=download_sci()
            else:continue
            result['groups'].update(import_bank(kind,data,groups));result['sources'][kind]=HASHES[kind]
            print('Imported exact '+kind+' ZIP: '+str(len(groups))+' sample routes')
        except Exception as e:errors.append(kind+': '+str(e))
    if result['sources']:
        OUT.mkdir(parents=True,exist_ok=True);manifest.write_text(json.dumps(result,indent=2)+'\n')
    for e in errors:print('::warning::'+e)
    if errors:raise SystemExit(1)
if __name__=='__main__':main()
