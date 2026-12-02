# Menyusun butir try out TKA Fisika SMA dari soal-mentah.json (halaman daya serap, kode AFISP). 
#   python3 docs/tryout-tka-sma-fisika/bangun.py
# Urutan soal = urutan halaman Kementerian (mengikuti hierarki). Nomor indikator disimpan di peta kompetensi.
# Teks soal apa adanya dari situs. Kunci dibuat Claude; situs tidak menampilkan kunci.
import json, re, os
os.chdir(os.path.dirname(os.path.abspath(__file__)))
data = {o['urutan']: o for o in json.load(open('soal-mentah.json'))}
T, F = True, False
PETA_G = {l.split()[0]: l.split()[1] for l in open('peta-gambar-sumber.txt') if l.strip()}
dipakai = set()
import hashlib
SUMBER_GAMBAR = '../tka-kemendikdasmen/smasmk-AFISP/gambar/'
_h = {}
for _f in sorted(set(PETA_G.values())):   # gambar kembar (isi sama) dipetakan ke satu berkas; 
    _h.setdefault(hashlib.sha1(open(SUMBER_GAMBAR + _f, 'rb').read()).hexdigest(), _f)
_asli = {f: hashlib.sha1(open(SUMBER_GAMBAR + f, 'rb').read()).hexdigest() for f in set(PETA_G.values())}
def KANON(f):
    if not f: return None
    f = _h[_asli[f]]
    return f[:-4] + '.jpg' if os.path.exists('gambar/' + f[:-4] + '.jpg') else f
# urutan: (idx 0-based | daftar idx untuk MCMA | grid [bool] untuk Benar/Salah, periksa, alasan)
K = {
 1: ([0, 1], T, 'Diameter luar = 10,5 + 0,45 = 10,95 mm; tebal dinding = 0,5 + 0,30 = 0,80 mm; diameter dalam = 10,95 − 2 × 0,80 = 9,35 mm. Manik-manik yang muat: 8,80 mm dan 9,30 mm. PERIKSA: bergantung pembacaan skala mikrometer pada gambar.'),
 2: (4, F, 'Resultan harus 10 km/jam ke timur (10 km dalam 1 jam). Arus 2 km/jam ke timur membantu, sehingga kapal cukup bergerak ke timur dengan 8 km/jam relatif terhadap air.'),
 3: (3, F, 'Kedua grafik berpotongan pada t = 5 s dengan v = 25 m/s: kecepatan sama pada detik ke-5 (posisi belum tentu sama; percepatan A = 5 m/s², B = 2 m/s²).'),
 4: (2, F, 'A: v = 5t, s = 2,5t²; B: v = 15 + 2t, s = 15t + t². Sama bila 1,5t² = 15t, t = 10 s, s = 2,5 × 100 = 250 m.'),
 5: (0, F, 'h = v₀t − 5t²: A = 40(3) − 45 = 75 m; B = 50(3) − 45 = 105 m; selisih 30 m.'),
 6: (0, F, 'Setelah ωA = 6 rad/s: vA = ωr = 6 × 4 = 24 m/s, vB = 3 × 2 = 6 m/s, jadi vA = 4 vB. Percepatan sentripetal A : B = 144 : 18 = 8 kali (D salah).'),
 7: (2, T, 'Dengan v₀ = 6,5 m/s dan 50°: vx = 4,18 m/s, t = 0,72 s menuju x = 3 m, y = 2 + 4,98(0,72) − 5(0,72)² ≈ 3,0 m < 3,05 m: bola Bisma jatuh sedikit sebelum ring dan gagal masuk. PERIKSA: dengan v₀ = 7,5 m/s hitungan saya menghasilkan y ≈ 3,6 m di atas ring, tidak persis "masuk"; data soal kurang konsisten, tetapi pilihan C paling sesuai.'),
 8: (2, F, 'Penumpang terdorong ke depan saat mobil mengerem: Hukum I Newton (kelembaman). Buku tetap diam sebelum ada gaya: Hukum I.'),
 9: (0, F, 'a = F/m = 300/150 = 2 m/s²; setelah 4 s, vx = 8 m/s. Resultan = √(6² + 8²) = 10 m/s, arah tan θ = 8/6 sehingga 53° ke timur dari utara; setelah gaya hilang bergerak lurus dengan kecepatan konstan.'),
 10: (1, F, 'Impuls F·Δt = Δp: waktu sentuh sangat singkat menghasilkan gaya sangat besar sehingga batu bata pecah.'),
 11: (1, T, 'τ = F sin 37° × L = 15 × 0,6 × 0,2 = 1,8 N·m. Kunci pas sebagai batang berputar pada ujung (baut): I = ⅓mL² = ⅓(0,5)(0,2)² = 0,00667 kg·m². α = τ/I = 270 rad/s². PERIKSA: bila poros dianggap di pusat batang hasilnya 1.080 (pilihan D).'),
 12: (0, F, 'Hukum Pascal: F₁/A₁ = F₂/A₂ dengan A ∝ d²: F₁ = 540 × (0,5/3)² = 540/36 = 15 N.'),
 13: (0, F, 'V kapal = 200.000/1.250 = 160 m³. Agar terapung, ρ rata-rata 1.000 kg/m³ sehingga V = 200 m³: perubahan volume 40 m³.'),
 14: ([0, 2, 4], F, 'Aliran udara lebih cepat di atas sayap sehingga tekanan di atas lebih rendah (Bernoulli); beda tekanan menghasilkan gaya angkat; bentuk sayap berubah mengubah gaya angkat. B terbalik (kecepatan rendah = tekanan lebih tinggi) dan D salah.'),
 15: (0, F, 'Kolom udara terbuka di satu ujung (pipa tertutup sebelah): f₁ = v/4L = 340/(4 × 0,4) = 212,5 Hz.'),
 16: (3, F, 'Fatamorgana: udara panas di atas permukaan memiliki kerapatan berbeda dengan udara di atasnya sehingga cahaya dibiaskan.'),
 17: ([T, T, F], T, 'Titik dekat 50 cm: P = 100/25 − 100/50 = +2 dioptri (Tepat). Membaca lebih dari 50 cm adalah cara sementara yang masih dapat memberi bayangan jelas (Tepat). Lensa cekung untuk rabun jauh (miopi) dan memperburuk hipermetropi (Tidak Tepat). PERIKSA: pernyataan 2 dapat dinilai sebaliknya.'),
 18: (2, F, 'Variabel kontrol: jenis logam; bebas: jarak lilin dari sumber panas (panjang logam); terikat: waktu melelehnya lilin.'),
 19: (0, T, 'Kelemahan yang menurunkan akurasi: lilin yang jenis dan ukurannya tidak seragam mengubah waktu leleh. PERIKSA: pilihan lain juga dapat dinilai sebagai kekurangan.'),
 20: (3, F, 'P₁V₁/T₁ = P₂V₂/T₂: (1 × 2)/300 = (P × 1)/600, P = 4 atm.'),
 21: (1, F, 'Qin awal = W/η = 600/0,3 = 2.000 J; Qin akhir = 600/0,5 = 1.200 J: 40% lebih sedikit.'),
 22: ([0, 2, 3, 4], T, 'Kenaikan suhu bersama aktivitas manusia (A), hilangnya pendinginan transpirasi/evaporasi (C), ketidakseimbangan energi serap dan pancar (D), suhu berkaitan dengan energi kinetik rata-rata partikel (E). B salah (kalor laten tidak mengurangi efek rumah kaca). PERIKSA: A dan D tumpang tindih.'),
 23: (1, F, 'Kedua muatan sejenis: medan nol di antara keduanya. kQ₁/x² = kQ₂/(8 − x)²: 2/x = 3/(8 − x), x = 3,2 cm dari Q₁ (di sebelah kanan Q₁).'),
 24: (2, F, 'Rangkaian A: R = 12 Ω, I = 1 A. B: R = 1,5 Ω, I = 4 A. Bila resistor B dibuat seri (6 Ω): I = 6/6 = 1 A.'),
 25: (0, F, 'Energi per bulan: AC 240 kWh, kulkas 108, TV 15, setrika 3,6, mesin cuci 2,8 = 369,4 kWh (Rp554.100). Target < 250 kWh: kurangi ≥ 119,4 kWh. AC 4 jam/hari menghemat 120 kWh (total 249,4 kWh, Rp374.100).'),
}
QS = {1: 'Berdasarkan hasil pengukuran tersebut', 2: 'Jika saat itu arus', 3: 'Berdasarkan grafik, kondisi', 4: 'Mobil A akan menyusul', 5: 'Berapakah perbedaan ketinggian', 6: 'Apabila kecepatan sudut',
 7: 'Berdasarkan perubahan tersebut', 8: 'Diantara beberapa fenomena', 9: 'Setelah 4 detik gaya arus', 10: 'Penjelasan yang paling tepat', 11: 'Agar kunci pas dapat berfungsi', 12: 'Pada sistem hidrolik ini',
 13: 'Agar kapal selam dapat terapung', 14: 'Berdasarkan fenomena tersebut, bagaimana', 15: 'Jika pada saat itu pipa', 16: 'Sesuai prinsip sifat-sifat cahaya', 17: 'Bagaimana strategi yang tepat',
 18: 'Berdasarkan rancangan percobaan, apa variabel', 19: 'Dari rancangan percobaan, apa salah satu', 20: 'Jika gas dimampatkan', 21: 'Agar mesin ini tetap', 22: 'Berdasarkan data di atas, pilihlah',
 23: 'Dimanakah letak suatu titik', 24: 'Agar besar arus listrik', 25: 'Jika tarif listrik'}
SUB = dict(zip('0123456789+-', '₀₁₂₃₄₅₆₇₈₉₊₋')); SUP = dict(zip('0123456789+-', '⁰¹²³⁴⁵⁶⁷⁸⁹⁺⁻'))
def uni(s):
    s = s.replace('\xa0', ' ')
    s = re.sub(r'\^\(\s*o\s*\)', '°', s)
    s = re.sub(r'\^\(\s*[—–−]\s*\)\^\(\s*(\d+)\s*\)', r'^(-\1)', s)
    def f(tabel):
        def g(m):
            t = m.group(1).replace(' ', '').replace('—', '-').replace('−', '-').replace('–', '-')
            return ''.join(tabel.get(c, c) for c in t)
        return g
    s = re.sub(r'_\(([^)]*)\)', f(SUB), s); s = re.sub(r'\^\(([^)]*)\)', f(SUP), s)
    s = s.replace('mol⁻K⁻', 'mol⁻¹ K⁻¹').replace('mol⁻ K⁻', 'mol⁻¹ K⁻¹').replace('H₂O ⁺', 'H₂O⁺')
    s = re.sub(r'([₀-₉⁺⁻⁰-⁹¹²³])dan\b', r'\1 dan', s)
    return re.sub(r'(?m)^₃O⁺', 'H₃O⁺', s)
def gambar(k, teks):
    for i, u in enumerate(k['imgs']):
        f = KANON(PETA_G.get(u)); 
        teks = teks.replace(f'[IMG{i}]', f'[gambar: @@{f}@@]' if f else '')
        if f: dipakai.add(f)
    return teks
def bersih(s):
    s = s.replace('\r', '')
    s = re.sub(r'[ \t]+\n', '\n', s.replace(' ', ' ')); s = re.sub(r'\n[ \t]+', '\n', s)
    return re.sub(r'\n{3,}', '\n\n', s).strip()
SUMBER_PETA = 'Pusat Asesmen Pendidikan, daya serap TKA SMA Fisika 2025/2026 (nasional)'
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
    o = data[u]; k = o['kartu'][0]; kunci, periksa, alasan = K[u]  # kartu pertama
    teks = uni(gambar(k, bersih(k['stem'])))
    i0 = teks.index(QS[u]); assert i0 > 0, u; bagian = [teks[:i0].strip(), teks[i0:]]
    prompt = bagian[0].strip() + '\n\n[pertanyaan]\n\n' + bagian[1].strip()
    bentuk = k['bentuk']
    if 'Kategori' in bentuk:
        pern = [re.sub(r'^\|\s*|\s*\|$', '', r).split(' | ')[0].strip() for r in k['tabel'].split('\n')[1:]]
        pern = [uni(x) for x in pern]
        assert len(pern) == 3 and len(kunci) == 3, u
        h = [c.strip() for c in k['tabel'].split('\n')[0].strip('| ').split(' | ')]; lab = [h[1], h[2]]
        tipe = 'statement_grid'; opt = {'statements': pern, 'answer_labels': lab, 'statement_label': 'Pernyataan'}
        benar = {'answers': kunci, 'grading_mode': 'proportional'}; jawab = [lab[0] if a else lab[1] for a in kunci]
    else:
        pil = []
        for x in k['opsi']:
            if x['imgs']:
                f = KANON(PETA_G[x['imgs'][0]]); dipakai.add(f); pil.append(f'[gambar: @@{f}@@]')
            else: pil.append(re.sub(r'(?<=\S)(variabel (?:bebas|terikat))', r', \1', uni(bersih(x['teks']))) if u == 18 else uni(bersih(x['teks'])))
        assert len(pil) == 5 and len(set(pil)) == 5, (u, pil)
        opt = {'choices': pil}
        if 'MCMA' in bentuk:
            tipe = 'mcq_multi'; benar = [pil[j] for j in kunci]; jawab = benar
        else:
            tipe = 'mcq_single'; benar = pil[kunci]; jawab = benar
    expl = alasan + (' [Kunci buatan Claude; PERIKSA.]' if periksa else ' [Kunci buatan Claude.]')
    butir.append({'type': tipe, 'prompt': prompt, 'options': opt, 'correct_answer': benar, 'weight': 1, 'sumber_pembuatan': 'manual', 'status_verifikasi': 'draf', 'explanation': expl})
    petaU[str(u)] = peta[o['nomor']]
    tinjau.append((u, o['nomor'], tipe, jawab, alasan, periksa, bagian[1].strip().split('\n')[0]))
json.dump(sorted(dipakai), open('gambar-dipakai.json', 'w'), indent=1)
json.dump({'format': 'tera/butir-impor@1', 'catatan': 'Try out TKA Fisika SMA, 25 contoh soal resmi Pusat Asesmen Pendidikan (daya serap TKA 2025/2026, Fisika SMA/SMK), urutan = urutan halaman daya serap. Kunci buatan Claude, perlu ditinjau guru Fisika.', 'butir': butir},
          open('butir-impor-tryout-sma-fisika.json', 'w'), ensure_ascii=False, indent=1)
json.dump(petaU, open('peta-kompetensi.json', 'w'), ensure_ascii=False, indent=1)
json.dump({'catatan': 'Kunci dikerjakan Claude; situs tidak menampilkan kunci.', 'kunci': {str(u): {'indikator': n, 'jenis': t, 'jawaban': j, 'alasan': a, 'periksa': p} for u, n, t, j, a, p, q in tinjau}}, open('kunci-buatan-claude.json', 'w'), ensure_ascii=False, indent=1)
md = ['# Tinjauan kunci: Try Out TKA Fisika SMA', '', 'Kunci dibuat Claude (situs sumber tidak menampilkan kunci), hasil penalaran. Mohon tinjau yang bertanda **PERIKSA**, idealnya oleh guru Fisika.', '', '| No | Indikator | Jenis | Pertanyaan | Kunci | Alasan | |', '|---|---|---|---|---|---|---|']
for u, n, t, j, a, p, q in sorted(tinjau, key=lambda x: (not x[5], x[0])):
    md.append(f"| {u} | {n} | {t} | {q[:70].replace('|', '/')} | {', '.join(j) if isinstance(j, list) else j} | {a.replace('|', '/')} | {'**PERIKSA**' if p else ''} |")
open('tinjauan-kunci.md', 'w').write('\n'.join(md) + '\n')
print('butir', len(butir), 'periksa', sum(1 for x in tinjau if x[5]))
