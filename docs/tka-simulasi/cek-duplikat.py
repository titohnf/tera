# Cek awal duplikat sebelum menyusun kunci: kunci sementara -> bangun -> unggah -> cocokkan prompt ke bank.
#   python3 docs/tka-simulasi/cek-duplikat.py sma-pilihan-4     (jalankan dari akar repo; butuh .env.local)
import json, re, sys, os, subprocess, urllib.request
slug = sys.argv[1]; akar = os.getcwd(); base = os.path.join(akar, 'docs/tka-simulasi')
d = json.load(open(f'{base}/mentah/simulasi2-{slug}.json')); os.makedirs(f'{base}/paket/{slug}', exist_ok=True)
kunci = {}
for s in d['soal']:
    h = s['html']; i = h.find('isi-soal'); kanan = h[i:]; fi = kanan.find('<input'); tb = kanan.rfind('<table', 0, fi) if fi > 0 else kanan.find('<table')
    tab = kanan[tb:] if tb >= 0 else ''; baris = re.findall(r'<tr[^>]*>(.*?)</tr>', tab, re.S)
    if baris and 'name="pkk_"' in tab or (baris and 'name="pkk_' in tab): kunci[str(s['no'])] = [[True] * (len(baris) - 1), 0, 'sementara']
    else:
        n = sum(1 for r in baris if re.findall(r'<td[^>]*>', r))
        multi = bool(re.search(r'lebih dari satu|Pilih semua', re.sub('<[^>]+>', ' ', h)))
        kunci[str(s['no'])] = [[0, 1] if multi else 0, 0, 'sementara']
p = f'{base}/paket/{slug}/kunci.json'
if os.path.exists(p): print('kunci.json sudah ada, tidak ditimpa'); sys.exit(1)
json.dump({'judul': d.get('judul', slug), 'deskripsi': 'sementara', 'kunci': kunci}, open(p, 'w'))
subprocess.run(['python3', f'{base}/bangun-paket.py', slug], check=True)
subprocess.run(['node', '--env-file=.env.local', f'{base}/unggah.mjs', slug], check=True)
env = dict(l.strip().split('=', 1) for l in open('.env.local') if '=' in l and not l.startswith('#'))
dd = f'{base}/paket/{slug}/'; u = json.load(open(dd + 'url-gambar.json')); s = open(dd + 'butir-impor.json').read()
for f, url in u.items(): s = s.replace('@@' + f + '@@', url)
j = json.loads(s); key = env['SUPABASE_SERVICE_ROLE_KEY'].strip('"'); H = {'apikey': key, 'Authorization': 'Bearer ' + key}
rows = []; off = 0
while True:
    r = urllib.request.Request(env['NEXT_PUBLIC_SUPABASE_URL'].strip('"') + f'/rest/v1/question_bank_items?select=prompt&order=created_at&limit=1000&offset={off}', headers=H)
    b = json.loads(urllib.request.urlopen(r).read()); rows += b; off += 1000
    if len(b) < 1000: break
def strip(t):
    k = re.sub(r'\W+', '', re.sub(r'\[gambar:[^\]]*\]', '', t).lower())
    return k if len(k) > 25 else re.sub(r'\s+', '', t)  # prompt hanya gambar: pakai URL-nya
have = {strip(x['prompt']) for x in rows}
nos = [x['no'] for x in d['soal']]
dup = [nos[i] for i, x in enumerate(j['butir']) if strip(x['prompt']) in have]
print('DUPLIKAT', dup, '| baru', len(j['butir']) - len(dup))
os.remove(p)
