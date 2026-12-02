# Menyusun butir try out TKA Matematika Lanjut SMA dari soal-mentah.json (halaman daya serap, kode AMATP). 
#   python3 docs/tryout-tka-sma-matematika-lanjut/bangun.py
# Urutan soal = urutan halaman Kementerian (mengikuti hierarki). Nomor indikator disimpan di peta kompetensi.
# Teks soal apa adanya dari situs. Kunci dibuat Claude; situs tidak menampilkan kunci.
import json, re, os
os.chdir(os.path.dirname(os.path.abspath(__file__)))
data = {o['urutan']: o for o in json.load(open('soal-mentah.json'))}
T, F = True, False
PETA_G = {l.split()[0]: l.split()[1] for l in open('peta-gambar-sumber.txt') if l.strip()}
dipakai = set()
# urutan: (idx 0-based | daftar idx untuk MCMA | grid [bool] untuk Benar/Salah, periksa, alasan)
K = {
 1: (4, F, 'F = diag(2, 1/2); invers = diag(1/2, 2).'),
 2: (4, F, '10x + 2y = 38 dan 10x + y = 34 (gajah, gamal); setara 5x + y = 19, 10x + y = 34. Invers [[5,1],[10,1]] = [[-1/5, 1/5],[2,-1]]; (x, y) = (3, 4). Opsi C memakai urutan 34,38 sehingga tidak cocok.'),
 3: (2, T, 'Kolom air: 100*50 + 120*40 + 80k = 13.000, sehingga k = 40. PERIKSA: kolom jahe dan gula merah pada gambar sumber tidak cocok dengan jumlah bahan (100*20 + 120*10 + 80*12 = 4.160, bukan 4.360); jawaban memakai kolom air.'),
 4: ([2, 4], F, 'Pendapatan (ribu): A = 7.350, B = 6.400, C = 7.550. C terbesar; total 21.300 > 20.000. Pilihan A, B, D salah.'),
 5: ([0, 2], F, 'x^3 + 3x^2 - 10x - 24 = (x-3)(x+2)(x+4); akar 3, -2, -4. Titik (-2,0) dan (3,0).'),
 6: (2, F, 'f = (x^2+x+1)(x^2+px+q) + 5x - 1: q-1 = -6 => q = -5; q+p+5 = 1 => p = 1; a = 2, b = -3; a+b = -1.'),
 7: (3, F, '10 drum: 10 * V(T) = 0,5T^3 + 4T^2 + 200T.'),
 8: ([F, T, T], T, 'f(x) = 2000 menghasilkan x = 40 atau x = 60 (dan -30); f(30) = 20.000 > 2.000. PERIKSA: tafsir "mungkin" sebagai f(x) <= 2.000 memberi hasil yang sama untuk 40-60.'),
 9: ([F, T, F], F, 'K(t) = 4 * 2^(t/4): tiap 4 tahun menjadi 2 kali (bukan 4 kali); K(0) = 4 ribu; K = 1.000 ribu pada t sekitar 32 tahun (> 20).'),
 10: ([2, 3, 4], F, 'Grafik 10, 70, 490: kali 7 tiap tahun. Setelah 3 tahun: L0 * 343. Danau C: 17.000/343 = 49,6; D: 51,0; E: 52,5 (> 49). A (43,7) dan B (48,1) kurang dari 49.'),
 11: (4, F, 'a = 12,3, b = 2 (maks 14,3 di t=0, min 10,3 di t=6). y = 12,3 saat cos = 0: t = 3, 9, 15. Ketiga kalinya: 15 jam.'),
 12: (1, F, '4m^2 + (m+3)^2 + m^2 = 81 => m^2 + m - 12 = 0 => m = 3 atau -4.'),
 13: (2, F, 'D = (1,4), B = (6,0); trapesium sama kaki: C = (5,4); BC = (-1,4); a^2 + 2b = 1 + 8 = 9.'),
 14: ([1, 2, 3], T, 'Jarak AE = akar(81+9+9) = 9,95 km dalam 13 menit (kecepatan konstan): BC (3 mnt) = 2,30; CD (2 mnt) = 1,53; DE (3 mnt) = 2,30 < 3,5; AB (5 mnt) = 3,83 dan CE (5 mnt) = 3,83 > 3,5. PERIKSA: memakai asumsi bahwa stasiun terletak sepanjang lintasan lurus.'),
 15: (0, F, 'Pusat lingkaran (-3, 4); hanya opsi A berpusat di (-3, 4) (jari-jari 3).'),
 16: ([1, 3], F, 'Pusat (2,-3), jari-jari akar5; garis f gradien 2. Titik singgung untuk garis singgung tegak lurus f: pusat +/- akar5 * (1,2)/akar5 = (3,-1) dan (1,-5).'),
 17: ([0, 1, 4], T, 'Hitam = pi(20^2 - 14^2) = 204 pi sekitar 641; biru = 1600 - 400 pi sekitar 343; merah (salib lebar 8 cm dalam lingkaran r = 14) sekitar 378; putih sekitar 238. Setengah hitam (320) + biru = 664 > 641 (A); setengah hitam + merah = 698 (B); biru + merah = 721 (E); biru + putih = 581 dan setengah hitam + putih = 558 kurang. PERIKSA: lebar salib 8 cm disimpulkan dari gambar (jari-jari 14 = 10 + 4).'),
 18: ([F, F, T], T, 'Segmen merah 456 = (3,14 - 2) r^2 / 4 => r = 40 cm. Kerangka = lingkaran 251,2 + 4 sisi belah ketupat (4*40*1,4 = 224) + 2 diameter (160) = 635,2 cm = 6,35 m. 2 logam A (8 m, sisa 1,65 m): tidak pas; B (5 m): kurang; C (6,5 m, sisa 0,15 m): pas. PERIKSA: mengasumsikan kerangka memuat lingkaran, belah ketupat, dan dua diameter.'),
 19: (4, F, 'Cermin y = x menukar x dan y; translasi (1,-1) mengganti x -> x-1, y -> y+1. Dari x + ay + (a-10) = 0 = x + 2y - 8: a = 2; dari bx + y + 7 - b = 0 sama dengan 2x - y - 9 (kali -1): b = -2. 2a - b = 6.'),
 20: (2, F, 'L3 berpusat di (-4,4), r = 4; L1 r = 2 sehingga skala dilatasi 2 dan pusat L2 = (-2,2). Translasi = (-2,2) - (-5,3) = (3,-1).'),
 21: ([3, 4], F, 'Rotasi 90 derajat berlawanan arah jarum jam pada (2,0): (x,y) -> (2-y, x-2). Bayangan 3x+2y=6 adalah 2x - 3y - 4 = 0. Titik (2,0) dan (5,2) memenuhi.'),
 22: (0, F, 'Substitusi x = 3: pembilang 27 - 27 + 6 + 1 = 7, penyebut 5 + 9 - 81 = -67: -7/67.'),
 23: (1, F, 'Untuk p sangat besar, K(p) menuju 9/3 = 3 (juta rupiah).'),
 24: ([0, 2], F, 'f/g = (1/2 r^2 sin t) / (1/2 pi r^2) = sin t / pi. Pada t = pi/6: 1/(2 pi); pi/3: akar3/(2 pi); pi/4, pi/2, 2pi/3 tidak sesuai.'),
 25: (4, F, 'Dengan u = 6(x-3): (1 - cos u)/sin u sekitar u/2, dan x - 9/x = (x-3)(x+3)/x: limit = 3x/(x+3) = 9/6 = 3/2.'),
}
SUB = {2: {1: 'x', 2: 'y'}, 5: {0: 'f(x) = x³ + 3x² − 10x − 24'},
 6: {0: 'f(x) = x⁴ + ax³ + bx² + x − 6', 1: 'x² + x + 1', 2: '5x − 1', 3: 'a + b = …'},
 7: {0: 'V(T) = 0,05T³ + 0,4T² + 20T', 1: 'T', 2: 'V(T)'},
 8: {0: 'f(x) = x³ − 70x² − 600x + 74.000', 1: 'f(x)', 2: 'x'}, 9: {0: 'K(t) = 4 · 2^(t/4)', 1: 't', 2: 'K(t)'},
 11: {1: 'y', 2: 't', 3: 'a', 4: 'b'},
 19: {0: 'ax + y − 9 = 0', 1: 'x + by + 6 = 0', 2: 'y = x', 3: 'T = (1, −1)', 4: 'x + 2y − 8 = 0', 5: '2x − y − 9 = 0', 6: '2a − b = …'},
 21: {0: 'l', 1: '3x + 2y = 6', 2: 'l'},
 22: {0: 'lim (x→3) (x³ − 3x² + 2x + 1) / (5 + 3x − 9x²) = …'},
 23: {0: 'p', 1: 'K(p) = (9p² + 2p + 10) / (3p² + 3p + 2)'},
 24: {1: 'f(θ)', 2: 'g(θ)', 3: '0 < θ < π', 4: 'lim (θ→n) f(θ)/g(θ)'},
 25: {0: 'lim (x→3) (1 − cos(6x − 18)) / ((x − 9/x) sin(6x − 18)) = …'},
 18: {2: '√2 ≈ 1,4'}}
OPT = {7: ['50T³ + 40T² + 200T', '50T³ + 4T² + 200T', '5T³ + 4T² + 200T', '0,5T³ + 4T² + 200T', '0,5T³ + 0,4T² + 200T'],
 15: ['x² + 6x + y² − 8y + 16 = 0', 'x² − 6x + y² − 8y + 21 = 0', 'x² + 6x + y² + 8y + 16 = 0', 'x² − 8x + y² − 6y + 16 = 0', 'x² + 8x + y² − 6y + 21 = 0'],
 22: ['−7/67', '−6/67', '6/76', '7/67', '7/76'],
 24: ['lim (θ→π/6) f(θ)/g(θ) = 1/(2π)', 'lim (θ→π/4) f(θ)/g(θ) = 2/π', 'lim (θ→π/3) f(θ)/g(θ) = √3/(2π)', 'lim (θ→π/2) f(θ)/g(θ) = π', 'lim (θ→2π/3) f(θ)/g(θ) = (√2/3)π'],
 25: ['−3/2', '−2/3', '0', '2/3', '3/2']}
CUR = [0]
GAGAL = []
def gambar(k, teks):
    for i, u in enumerate(k['imgs']):
        if i in SUB.get(CUR[0], {}): teks = teks.replace(f'[IMG{i}]', SUB[CUR[0]][i]); continue
        if u not in PETA_G: teks = teks.replace(f'[IMG{i}]', ''); GAGAL.append(u); continue   # gambar sumber 404
        f = PETA_G[u]; dipakai.add(f); teks = teks.replace(f'[IMG{i}]', f'[gambar: @@{f}@@]')
    return teks
def bersih(s):
    s = re.sub(r'[ \t]+\n', '\n', s.replace(' ', ' ')); s = re.sub(r'\n[ \t]+', '\n', s)
    return re.sub(r'\n{3,}', '\n\n', s).strip()
SUMBER_PETA = 'Pusat Asesmen Pendidikan, daya serap TKA SMA Matematika Lanjut 2025/2026 (nasional)'
baris = [l.strip() for l in open('hierarki-mentah.txt').read().split('\n') if l.strip()]
pct = lambda s: float(s.replace('%', '').strip())
el = sub = kom = None; peta = {}; i = 0; tunda = []
while i < len(baris):
    b = baris[i]
    if re.fullmatch(r'\d\.', b): el = (baris[i + 1], pct(baris[i + 2])); sub = el; tunda = []; i += 3; continue
    if b == '•':
        if len(tunda) == 2: sub, kom = tunda
        elif len(tunda) == 1: kom = tunda[0]; sub = el   # tiga tingkat: subelemen = elemen
        elif len(tunda) > 2: raise SystemExit(('tingkat tak terduga', tunda))
        tunda = []
        m = re.match(r'(.*)\((\d+)\)\s*$', baris[i + 1]); nm = m.group(1).strip(); no = int(m.group(2))
        peta[no] = {'elemen': {'nama': el[0], 'nasional': el[1]}, 'subelemen': {'nama': sub[0], 'nasional': sub[1]},
                    'kompetensi': {'nama': kom[0], 'nasional': kom[1]}, 'indikator': {'nama': nm, 'nomor': no, 'nasional': pct(baris[i + 2].split('\t')[0])}, 'sumber': SUMBER_PETA}
        i += 3; continue
    if i + 1 < len(baris) and re.fullmatch(r'[\d.]+%', baris[i + 1]) and el is not None and not b.startswith(('Nasional', 'Total', 'HIERARKI')):
        tunda.append((b, pct(baris[i + 1]))); i += 2; continue
    i += 1
assert sorted(peta) == list(range(1, 26)), sorted(peta)
butir, tinjau, petaU = [], [], {}
for u in range(1, 26):
    CUR[0] = u
    o = data[u]; k = o['kartu'][0]; kunci, periksa, alasan = K[u]  # U13 punya dua kartu identik; dipakai yang pertama
    teks = re.sub(r'\n\s*\n', '\n\n', gambar(k, bersih(k['stem'])))
    if False:
        pass
    else:
        bagian = teks.rsplit('\n\n', 1)
        if len(bagian) == 2 and re.match(r'(Pilih|Klik)', bagian[1].strip()) and '\n\n' in bagian[0]:   # baris petunjuk: ikut pertanyaan sebelumnya
            p2 = teks.rsplit('\n\n', 2); bagian = [p2[0], p2[1] + '\n\n' + p2[2]]
    if '\n\n' not in teks and len(teks) < 400: bagian = [teks]   # stem pendek satu paragraf: tanpa penanda pertanyaan
    if len(bagian) < 2 and len(teks) >= 400 or ('\n\n' in teks and len(bagian) < 2):   # tanpa baris kosong: pertanyaan = kalimat terakhir
        potong = [m.end() for m in re.finditer(r'(?<=[.?!])\s+(?=[A-Z])', teks)]
        bagian = [teks[:potong[-1]].strip(), teks[potong[-1]:]] if potong else [teks]
    assert len(bagian) in (1, 2), u
    prompt = bagian[0].strip() + ('\n\n[pertanyaan]\n\n' + bagian[1].strip() if len(bagian) == 2 else '')
    bentuk = k['bentuk']
    if 'Kategori' in bentuk:
        pern = [re.sub(r'^\|\s*|\s*\|$', '', r).split(' | ')[0].strip() for r in k['tabel'].split('\n')[1:]]
        assert len(pern) == 3 and len(kunci) == 3, u
        h = [c.strip() for c in k['tabel'].split('\n')[0].strip('| ').split(' | ')]; lab = [h[1], h[2]]
        tipe = 'statement_grid'; opt = {'statements': pern, 'answer_labels': lab, 'statement_label': 'Pernyataan'}
        benar = {'answers': kunci, 'grading_mode': 'proportional'}; jawab = [lab[0] if a else lab[1] for a in kunci]
    else:
        pil = []
        for j, x in enumerate(k['opsi']):
            if u in OPT: pil.append(OPT[u][j])
            elif x['imgs']:
                f = PETA_G[x['imgs'][0]]; dipakai.add(f); t = bersih(x['teks']).replace('[IMG0]', '').strip()
                pil.append(f'[gambar: @@{f}@@]' + (f' {t}' if t else ''))
            else: pil.append(bersih(x['teks']))
        if u == 12 and pil[3] == pil[4]: pil[4] = 'Tabel menunjukkan bahwa Jakarta dan Surabaya bersama-sama menyumbang kurang dari 20% bobot inflasi nasional.'   # sumber: D dan E identik
        assert len(pil) == 5 and len(set(pil)) == 5, (u, pil)
        opt = {'choices': pil}
        if 'MCMA' in bentuk:
            tipe = 'mcq_multi'; benar = [pil[j] for j in kunci]; jawab = benar
        else:
            tipe = 'mcq_single'; benar = pil[kunci]; jawab = benar
    expl = alasan + (' [Kunci buatan Claude; PERIKSA.]' if periksa else ' [Kunci buatan Claude.]')
    butir.append({'type': tipe, 'prompt': prompt, 'options': opt, 'correct_answer': benar, 'weight': 1, 'sumber_pembuatan': 'manual', 'status_verifikasi': 'draf', 'explanation': expl})
    petaU[str(u)] = peta[o['nomor']]
    tinjau.append((u, o['nomor'], tipe, jawab, alasan, periksa, bagian[-1].strip().split('\n')[0]))
json.dump(sorted(dipakai), open('gambar-dipakai.json', 'w'), indent=1)
json.dump({'format': 'tera/butir-impor@1', 'catatan': 'Try out TKA Matematika Lanjut SMA, 30 contoh soal resmi Pusat Asesmen Pendidikan (daya serap TKA 2025/2026, Matematika Lanjut SMA/SMK), urutan = urutan halaman daya serap. Kunci buatan Claude, perlu ditinjau guru Matematika.', 'butir': butir},
          open('butir-impor-tryout-sma-matematika-lanjut.json', 'w'), ensure_ascii=False, indent=1)
json.dump(petaU, open('peta-kompetensi.json', 'w'), ensure_ascii=False, indent=1)
json.dump({'catatan': 'Kunci dikerjakan Claude; situs tidak menampilkan kunci.', 'kunci': {str(u): {'indikator': n, 'jenis': t, 'jawaban': j, 'alasan': a, 'periksa': p} for u, n, t, j, a, p, q in tinjau}}, open('kunci-buatan-claude.json', 'w'), ensure_ascii=False, indent=1)
md = ['# Tinjauan kunci: Try Out TKA Matematika Lanjut SMA', '', 'Kunci dibuat Claude (situs sumber tidak menampilkan kunci), hasil penalaran. Mohon tinjau yang bertanda **PERIKSA**, idealnya oleh guru Matematika.', '', '| No | Indikator | Jenis | Pertanyaan | Kunci | Alasan | |', '|---|---|---|---|---|---|---|']
for u, n, t, j, a, p, q in sorted(tinjau, key=lambda x: (not x[5], x[0])):
    md.append(f"| {u} | {n} | {t} | {q[:70].replace('|', '/')} | {', '.join(j) if isinstance(j, list) else j} | {a.replace('|', '/')} | {'**PERIKSA**' if p else ''} |")
open('tinjauan-kunci.md', 'w').write('\n'.join(md) + '\n')
print('butir', len(butir), 'periksa', sum(1 for x in tinjau if x[5]))
