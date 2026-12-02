# Menyiapkan satu folder mapel untuk dibuat paket: unduh gambar, lembar kontak bernomor per soal, naskah baca.
#   python3 docs/tka-kemendikdasmen/siapkan.py <folder-mapel>      mis. smasmk-AMATW
# Keluaran di folder itu: gambar/g###.ext, peta-gambar-sumber.txt, lembar/sNN.png (NN = urutan di halaman), naskah.md
import json, os, sys, urllib.request
from PIL import Image, ImageDraw, ImageFont
d = sys.argv[1]
data = json.load(open(f'{d}/soal-mentah.json'))
os.makedirs(f'{d}/gambar', exist_ok=True); os.makedirs(f'{d}/lembar', exist_ok=True)
peta = {}
if os.path.exists(f'{d}/peta-gambar-sumber.txt'):
    peta = {l.split()[0]: l.split()[1] for l in open(f'{d}/peta-gambar-sumber.txt') if l.strip()}
def semua(o):
    for k in o['kartu']:
        yield from k['imgs']; yield from k['imgsTabel']
        for op in k['opsi']: yield from op['imgs']
gagal = []
for o in data:
    for u in semua(o):
        if u in peta: continue
        f = 'g%03d.%s' % (len(peta) + 1, u.rsplit('.', 1)[-1].lower())
        try:
            req = urllib.request.Request(u, headers={'User-Agent': 'Mozilla/5.0'})
            open(f'{d}/gambar/{f}', 'wb').write(urllib.request.urlopen(req, timeout=60).read()); peta[u] = f
        except Exception as e: gagal.append((u, str(e)))
open(f'{d}/peta-gambar-sumber.txt', 'w').write('\n'.join(f'{u} {f}' for u, f in peta.items()) + '\n')
try: F = ImageFont.truetype('/System/Library/Fonts/Helvetica.ttc', 16)
except Exception: F = ImageFont.load_default()
md = [f'# Naskah {d}', '']
for o in data:
    for ki, k in enumerate(o['kartu']):
        md += [f'## Urutan {o["urutan"]} · indikator {o["nomor"]} ({o["nasional"]}% nasional) · {k["bentuk"]}', 'Hierarki: ' + ' > '.join(f'{kk.strip(" :")}: {vv}' for kk, vv in o['hier'].items() if not kk.startswith('Bentuk') and kk != 'Indikator:'), f'Indikator: {o["indikator"]}', '', k['stem'].replace('[IMG', '[gambar-soal '), '']
        for oi, op in enumerate(k['opsi']): md.append(f'- {"ABCDEFGH"[oi]}. {op["teks"].replace("[IMG", "[gambar-opsi ")}' + (f'  (gambar: {", ".join(peta.get(u, "?") for u in op["imgs"])})' if op['imgs'] else ''))
        if k['tabel']: md += ['', k['tabel'].replace('[IMG', '[gambar-tabel ')]
        md.append('')
    items = []
    for ki, k in enumerate(o['kartu']):
        for i, u in enumerate(k['imgs']): items.append((f'k{ki+1} soal IMG{i}', peta.get(u)))
        for j, op in enumerate(k['opsi']):
            for i, u in enumerate(op['imgs']): items.append((f'k{ki+1} opsi {"ABCDEFGH"[j]} IMG{i}', peta.get(u)))
        for i, u in enumerate(k['imgsTabel']): items.append((f'k{ki+1} tabel IMG{i}', peta.get(u)))
    items = [(l, f) for l, f in items if f]
    if not items: continue
    W = 900; parts = []; y = 10
    for lab, f in items:
        try:
            im = Image.open(f'{d}/gambar/{f}').convert('RGBA'); bg = Image.new('RGBA', im.size, (255, 255, 255, 255)); bg.alpha_composite(im); im = bg.convert('RGB')
        except Exception: continue
        if im.width > W - 20: im = im.resize((W - 20, int(im.height * (W - 20) / im.width)))
        parts.append((f'{lab} [{f}]', im)); y += im.height + 34
    S = Image.new('RGB', (W, y + 10), 'white'); dr = ImageDraw.Draw(S); y = 10
    for lab, im in parts:
        dr.text((10, y), lab, fill=(200, 0, 0), font=F); y += 22; S.paste(im, (10, y)); y += im.height + 12
    S.save(f'{d}/lembar/s{o["urutan"]:02d}.png')
open(f'{d}/naskah.md', 'w').write('\n'.join(md) + '\n')
print(d, len(data), 'indikator,', len(peta), 'gambar,', len(os.listdir(f'{d}/lembar')), 'lembar', '| gagal unduh:', len(gagal))
for u, e in gagal[:5]: print('GAGAL', u, e)
