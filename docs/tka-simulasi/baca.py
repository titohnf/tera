# Cetak ringkas satu paket mentah: bacaan hanya sekali bila sama dengan soal sebelumnya.  python3 baca.py <slug> [dari] [sampai]
import json, re, sys, importlib.util
sys.argv_ = sys.argv; slug = sys.argv[1]; a = int(sys.argv[2]) if len(sys.argv) > 2 else 1; b = int(sys.argv[3]) if len(sys.argv) > 3 else 999
spec = importlib.util.spec_from_file_location('u', 'ubah.py'); u = importlib.util.module_from_spec(spec); spec.loader.exec_module(u)
d = json.load(open(f'mentah/simulasi2-{slug}.json')); prev = None
print('#', d['judul'], len(d['soal']))
for s in d['soal']:
    if not a <= s['no'] <= b: continue
    kiri, kanan, tab = u.pecah(s)
    k = u.teks(kiri); ins = [i.split('|')[1] for i in s['inputs']]
    print('\n== %d [%dx]' % (s['no'], len(ins)))
    if k and k != prev: print('[TEKS]', k)
    elif k: print('[TEKS sama]')
    prev = k or prev
    print('[TANYA]', u.teks('<div' + kanan.split('>', 1)[1] if '>' in kanan else kanan))
    for r in re.findall(r'<tr[^>]*>(.*?)</tr>', tab, re.S): print('  -', u.teks(r).replace('\n', ' '))
