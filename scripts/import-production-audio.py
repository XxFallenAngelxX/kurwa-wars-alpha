"""Import only the exact original uploaded CC0 ZIPs; no runtime internet dependencies."""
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
def import_bank(kind,data,groups):
    if hashlib.sha256(data).hexdigest()!=HASHES[kind]:raise ValueError(kind+' ZIP hash differs from uploaded original')
    z=zipfile.ZipFile(io.BytesIO(data)); names={pathlib.PurePosixPath(n).stem:n for n in z.namelist() if n.lower().endswith('.ogg')}
    out=OUT/kind;out.mkdir(parents=True,exist_ok=True)
    with tempfile.TemporaryDirectory() as tmp:
        for name in sorted({n for g in groups.values() for n in g}):
            source=pathlib.Path(tmp)/'in.ogg';source.write_bytes(z.read(names[name]));dest=out/(name+'.ogg')
            subprocess.run(['ffmpeg','-nostdin','-v','error','-y','-i',str(source),'-ac','1','-ar','32000','-c:a','libvorbis','-q:a','4',str(dest)],check=True)
    for n in z.namelist():
        if pathlib.PurePosixPath(n).name.lower()=='license.txt':
            (out/'LICENSE.txt').write_bytes(z.read(n));break
    return {k:[f'assets/audio/production/{kind}/{n}.ogg' for n in v] for k,v in groups.items()}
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
                else:
                    import urllib.request
                    with urllib.request.urlopen(KENNEY,timeout=30) as res:data=res.read()
            else:continue
            result['groups'].update(import_bank(kind,data,groups));result['sources'][kind]=HASHES[kind]
            print('Imported exact '+kind+' ZIP: '+str(len(groups))+' sample routes')
        except Exception as e:errors.append(kind+': '+str(e))
    if result['sources']:
        OUT.mkdir(parents=True,exist_ok=True);manifest.write_text(json.dumps(result,indent=2)+'\n')
    for e in errors:print('::warning::'+e)
    if errors:raise SystemExit(1)
if __name__=='__main__':main()
