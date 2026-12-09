# Gabung beberapa paket mentah SMK jadi satu:  python3 gabung.py smk-g1 "Judul" 28,29,30,31
import json, sys, os
os.chdir(os.path.dirname(os.path.abspath(__file__)))
slug, judul, nos = sys.argv[1], sys.argv[2], sys.argv[3].split(',')
out = []; n = 0
for k in nos:
    d = json.load(open(f'mentah/simulasi2-sma-pilihan-{k}.json')); asal = d['judul'].replace('SMK - ', '')
    for s in d['soal']:
        n += 1; s = dict(s); s['no'] = n; s['asal'] = asal; out.append(s)
json.dump({'judul': judul, 'mapel': 'SMK', 'total': n, 'diambil': n, 'soal': out}, open(f'mentah/simulasi2-{slug}.json', 'w'), ensure_ascii=False)
print(slug, n, 'soal')
