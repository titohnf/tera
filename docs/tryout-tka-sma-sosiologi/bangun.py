# Menyusun butir try out TKA Sosiologi SMA dari soal-mentah.json (halaman daya serap, kode ASOSP). Tanpa gambar.
#   python3 docs/tryout-tka-sma-sosiologi/bangun.py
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
 1: (2, F, 'Hilangnya gotong royong adalah perubahan nilai sosial yang memengaruhi interaksi antarwarga.'),
 2: (1, F, 'Interaksi tetap terjadi karena komunikasi masih terjalin lewat media daring.'),
 3: (3, F, 'Sumpah Pemuda bersifat inklusif dan terbuka bagi semua etnik, ciri multikulturalisme (bukan asimilasi atau penghapusan identitas).'),
 4: (4, F, 'Kedua kelompok meredakan ketegangan lewat kesepakatan dan kerja sama, tetap mempertahankan budaya masing-masing: akomodasi.'),
 5: ([T, T, F], F, 'Kekerasan berulang (lima kasus serupa) yang meresahkan dan menyimpang dari norma adalah gejala sosial; pernyataan 3 bertentangan dengan teks.'),
 6: (3, F, 'Infografis menyebut pedesaan sebagai penghasil utama pangan; bila urbanisasi berlanjut lahan tak tergarap, pasokan pangan turun dan harga naik.'),
 7: ([0, 1, 3], F, 'Tujuan penelitian kualitatif studi kasus: mengidentifikasi peran, memahami kontribusi, dan mengetahui kesetaraan gender dalam partai. C dan E mengukur korelasi/pengaruh, ciri kuantitatif.'),
 8: (1, T, 'Tahap pelaksanaan: pengumpulan data lalu pengolahan dan analisis data. Landasan teori dan latar belakang adalah tahap persiapan. PERIKSA: C (kesimpulan dan rekomendasi) juga bisa dianggap tahap pelaksanaan/pelaporan.'),
 9: (2, F, 'Kuesioner kepada 150 remaja untuk mengukur dua variabel adalah penelitian kuantitatif dengan sampel acak.'),
 10: ([0, 1, 2], F, 'Kontribusi penelitian sosial: menambah wawasan (A), dasar kebijakan (B), dan referensi penelitian lanjutan (C). D dan E bukan dampak langsung penelitian.'),
 11: (1, F, 'Grafik: bersih sungai 120, penanaman pohon 80, daur ulang 50; paling populer adalah bersih sungai.'),
 12: (2, F, 'Sampel dari tiga jenjang kelas (strata) memakai stratified random sampling.'),
 13: (0, T, 'Tabel tema, subtema, dan kutipan informan adalah hasil wawancara: panduan wawancara dari rumusan masalah, pengumpulan data, pengecekan, lalu pengelompokan ke kategori. PERIKSA: D juga memuat panduan wawancara.'),
 14: (1, F, 'Pedagang pasar tradisional dan pengelola mal berbeda kepentingan ekonomi: konflik antarkelompok kepentingan.'),
 15: (1, F, 'Mediasi awal gagal; dialog multipihak (pemerintah, akademisi, LSM) membangun pemahaman bersama untuk damai berkelanjutan.'),
 16: (4, T, 'Penyebab utama: benturan kepentingan perusahaan dan hak masyarakat adat atas lahan. PERIKSA: D (kurang komunikasi dan partisipasi) juga muncul di teks.'),
 17: (1, F, 'Kesepakatan inklusif dicapai lewat dialog yang difasilitasi tim perdamaian.'),
 18: (0, T, 'Pemicu awal: kelompok lain jarang dilibatkan dalam musyawarah. PERIKSA: A dan D hampir sama, B juga dapat dipertahankan.'),
 19: (0, T, 'Ketidakpuasan masyarakat miskin berdampak pada aksi protes menyuarakan pendapat. PERIKSA: B, C, dan E juga dapat dipertahankan.'),
 20: (0, F, 'Beasiswa mempertimbangkan latar belakang ekonomi dan akses: kesetaraan kesempatan.'),
 21: (4, F, 'Infografis: kelompok sekunder bersifat formal dan berorientasi tujuan, contohnya organisasi sekolah (OSIS). Pilihan lain menukar jenis kelompoknya.'),
 22: (3, F, 'Ketimpangan meningkatkan kemiskinan karena akses layanan dasar tidak merata dan kebijakan tidak berpihak.'),
 23: (2, T, 'Pembangunan terpusat dan upah rendah dibiarkan: kurangnya perencanaan dan peran pemerintah. PERIKSA: B (alienasi) juga mungkin dimaksud.'),
 24: (2, F, 'Dampak ekonomi paling menonjol: meningkatnya jual beli lewat platform digital.'),
 25: (3, F, 'Globalisasi mempercepat penyebaran informasi, termasuk hoaks, melintasi batas geografis.'),
 26: (1, T, 'Siswa terbiasa dengan informasi global dan membuka diri pada nilai baru: pola pikir terbuka. PERIKSA: semua pilihan masuk akal, kunci bergantung penafsiran.'),
 27: (2, T, 'Dampak jangka panjang: rasa memiliki terhadap komunitas terkikis karena kurang terlibat. PERIKSA: A dan B juga dapat dipertahankan.'),
 28: (2, F, 'Menanamkan rasa bangga budaya lokal sambil membuka ruang eksplorasi budaya luar.'),
 29: (2, F, 'Institusi pendidikan tinggi berkontribusi lewat pusat riset lingkungan untuk strategi dan pembangunan berkelanjutan.'),
 30: (0, F, 'Pemuda menjaga nilai budaya dengan mengampanyekan gaya hidup lokal lewat media sosial. Pilihan lain mengomersialkan atau menggeser makna tradisi.'),
}
def gambar(k, teks):
    for i, u in enumerate(k['imgs']):
        f = PETA_G[u]; dipakai.add(f); teks = teks.replace(f'[IMG{i}]', f'[gambar: @@{f}@@]')
    return teks
def bersih(s):
    s = re.sub(r'[ \t]+\n', '\n', s.replace(' ', ' ')); s = re.sub(r'\n[ \t]+', '\n', s)
    return re.sub(r'\n{3,}', '\n\n', s).strip()
SUMBER_PETA = 'Pusat Asesmen Pendidikan, daya serap TKA SMA Sosiologi 2025/2026 (nasional)'
baris = [l.strip() for l in open('hierarki-mentah.txt').read().split('\n') if l.strip()]
pct = lambda s: float(s.replace('%', '').strip())
el = sub = kom = None; peta = {}; i = 0; tunda = []
while i < len(baris):
    b = baris[i]
    if re.fullmatch(r'\d\.', b): el = (baris[i + 1], pct(baris[i + 2])); tunda = []; i += 3; continue
    if b == '•':
        if len(tunda) == 2: sub, kom = tunda
        elif len(tunda) == 1: kom = tunda[0]
        elif len(tunda) > 2: raise SystemExit(('tingkat tak terduga', tunda))
        tunda = []
        m = re.match(r'(.*)\((\d+)\)\s*$', baris[i + 1]); nm = m.group(1).strip(); no = int(m.group(2))
        peta[no] = {'elemen': {'nama': el[0], 'nasional': el[1]}, 'subelemen': {'nama': sub[0], 'nasional': sub[1]},
                    'kompetensi': {'nama': kom[0], 'nasional': kom[1]}, 'indikator': {'nama': nm, 'nomor': no, 'nasional': pct(baris[i + 2].split('\t')[0])}, 'sumber': SUMBER_PETA}
        i += 3; continue
    if i + 1 < len(baris) and re.fullmatch(r'[\d.]+%', baris[i + 1]) and el is not None and not b.startswith(('Nasional', 'Total', 'HIERARKI')):
        tunda.append((b, pct(baris[i + 1]))); i += 2; continue
    i += 1
assert sorted(peta) == list(range(1, 31)), sorted(peta)
butir, tinjau, petaU = [], [], {}
for u in range(1, 31):
    o = data[u]; k = o['kartu'][0]; kunci, periksa, alasan = K[u]  # U13 punya dua kartu identik; dipakai yang pertama
    bagian = gambar(k, bersih(k['stem'])).rsplit('\n\n', 1)
    assert len(bagian) == 2, u
    prompt = bagian[0].strip() + '\n\n[pertanyaan]\n\n' + bagian[1].strip()
    bentuk = k['bentuk']
    if 'Kategori' in bentuk:
        pern = [re.sub(r'^\|\s*|\s*\|$', '', r).split(' | ')[0].strip() for r in k['tabel'].split('\n')[1:]]
        assert len(pern) == 3 and len(kunci) == 3, u
        h = [c.strip() for c in k['tabel'].split('\n')[0].strip('| ').split(' | ')]; lab = [h[1], h[2]]
        tipe = 'statement_grid'; opt = {'statements': pern, 'answer_labels': lab, 'statement_label': 'Pernyataan'}
        benar = {'answers': kunci, 'grading_mode': 'proportional'}; jawab = [lab[0] if a else lab[1] for a in kunci]
    else:
        pil = [bersih(x['teks']) for x in k['opsi']]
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
json.dump({'format': 'tera/butir-impor@1', 'catatan': 'Try out TKA Sosiologi SMA, 30 contoh soal resmi Pusat Asesmen Pendidikan (daya serap TKA 2025/2026, Sosiologi SMA/SMK), urutan = urutan halaman daya serap. Kunci buatan Claude, perlu ditinjau guru Sosiologi.', 'butir': butir},
          open('butir-impor-tryout-sma-sosiologi.json', 'w'), ensure_ascii=False, indent=1)
json.dump(petaU, open('peta-kompetensi.json', 'w'), ensure_ascii=False, indent=1)
json.dump({'catatan': 'Kunci dikerjakan Claude; situs tidak menampilkan kunci.', 'kunci': {str(u): {'indikator': n, 'jenis': t, 'jawaban': j, 'alasan': a, 'periksa': p} for u, n, t, j, a, p, q in tinjau}}, open('kunci-buatan-claude.json', 'w'), ensure_ascii=False, indent=1)
md = ['# Tinjauan kunci: Try Out TKA Sosiologi SMA', '', 'Kunci dibuat Claude (situs sumber tidak menampilkan kunci), hasil penalaran. Mohon tinjau yang bertanda **PERIKSA**, idealnya oleh guru Sosiologi.', '', '| No | Indikator | Jenis | Pertanyaan | Kunci | Alasan | |', '|---|---|---|---|---|---|---|']
for u, n, t, j, a, p, q in sorted(tinjau, key=lambda x: (not x[5], x[0])):
    md.append(f"| {u} | {n} | {t} | {q[:70].replace('|', '/')} | {', '.join(j) if isinstance(j, list) else j} | {a.replace('|', '/')} | {'**PERIKSA**' if p else ''} |")
open('tinjauan-kunci.md', 'w').write('\n'.join(md) + '\n')
print('butir', len(butir), 'periksa', sum(1 for x in tinjau if x[5]))
