# Menyusun butir try out TKA Projek Kreatif dan Kewirausahaan SMA dari soal-mentah.json (halaman daya serap, kode KPKWP). Tanpa gambar.
#   python3 docs/tryout-tka-sma-projek-kreatif/bangun.py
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
 1: (1, F, 'Alat yang dipakai: laptop, perangkat lunak desain grafis, dan mesin laser cutting. Akrilik, cincin, dan lem adalah bahan; desain digital adalah hasil kerja.'),
 2: ([2, 4], T, 'Kemasan: terkena mata dibilas air bersih (C) dan jauhkan dari anak-anak (E). A salah (setengah sendok per gelas air, bukan mangkok), D salah (kedaluwarsa 2026). PERIKSA: B ("tidak boleh digunakan langsung") hanya tersirat dari cara pakai.'),
 3: ([0, 1, 3], T, 'Mencegah dan mengatasi benturan: melatih petugas (A), pelindung tambahan (B), dan memperbaiki prosedur pemindahan (D). C membatasi pemindahan tanpa menyelesaikan penyebab. PERIKSA: E (inspeksi) hanya mendeteksi, tidak mencegah.'),
 4: (4, F, 'Benang terlalu tipis untuk kanvas tebal: ganti dengan benang yang lebih tebal dan kuat.'),
 5: (1, F, 'Produk alami dan ramah lingkungan: beeswax, bubuk kayu manis, dan minyak esensial. Parafin berasal dari minyak bumi dan pewarna/pengharum bersifat sintetis.'),
 6: (3, F, 'Cookies remuk dan melempem: plastik OPP dengan silica gel menjaga kekedapan dan menyerap kelembapan.'),
 7: (0, F, 'Masalah kemasan tidak kekinian, merek kurang jelas, dan tanggal kedaluwarsa kecil: desain ulang dengan warna dan ilustrasi menarik serta informasi lebih besar.'),
 8: (0, F, 'Target 500 pcs dalam 4 hari, hari pertama hanya 90, sehingga sisa 410 dalam 3 hari (sekitar 137 pcs per hari). Menambah jam kerja membuat fermentasi dan pemanggangan lebih fleksibel tanpa mengubah produk atau target.'),
 9: (0, F, 'Biaya tetap 12.000.000 + 16.000.000 = 28.000.000; biaya variabel per jersey 22.000 + 6.000 + 7.000 + 5.000 = 40.000, sehingga 10.000 x 40.000 = 400.000.000. Total = 428.000.000.'),
 10: ([F, F, T], T, 'Media sosial dengan konten rutin menjangkau pasar di luar sekolah (3 Benar); menunggu bazar tidak meningkatkan penjualan (1 Salah). PERIKSA: grup chat murid (2) hanya menjangkau lingkup sekolah.'),
 11: ([0, 1, 2], F, 'Konten edukatif (A), artikel blog yang dioptimalkan untuk mesin pencari (B), dan kampanye testimoni (C) relevan untuk target 20-40 tahun yang peduli produk alami. D (broadcast acak) dan E (tren bisnis global) tidak relevan.'),
 12: (2, F, 'Aplikasi hanya diunduh 57 kali karena promosi digital yang relevan dengan target pasar jarang dilakukan.'),
 13: (2, F, 'Kelemahan produk: belum dikenal di luar sekolah; video testimoni dan penjualan di media sosial memperluas jangkauan target 30-50 tahun yang peduli kesehatan.'),
 14: (0, F, 'Label pada bagian tengah botol mudah terlihat oleh konsumen dan memuat merek, komposisi, dan tanggal kedaluwarsa.'),
 15: ([1, 2, 4], F, 'Perbaikan prototipe: ukuran dan proporsi lebih ergonomis (B), bahan dan sambungan lebih stabil (C), dan mekanisme ganti fungsi lebih ringan (E). A dan D tidak menjawab temuan uji coba.'),
 16: (1, F, 'Masalah: terlihat jadul, sulit dibawa, rawan pecah. Kemasan plastik fleksibel dengan desain kekinian menjawab ketiganya. Kartu kedua soal ini identik dan tidak dipakai.'),
 17: ([0, 3, 4], F, 'Perbaikan mutu: penyimpanan bahan kering (A), uji kualitas berkala (D), dan kemasan kedap udara (E). B dan C memperburuk masalah.'),
 18: (4, F, 'Pengendalian mutu: evaluasi dan perbaikan prosedur produksi berdasarkan hasil inspeksi cacat.'),
 19: (0, T, 'Penjualan lewat marketplace dan media sosial langsung ke konsumen dengan ekspedisi dianggap distribusi langsung (tanpa perantara pedagang). PERIKSA: marketplace bisa dianggap perantara.'),
 20: (2, F, 'Sumber peluang usaha dianalisis dari kebutuhan pelanggan dan tren pasar lokal.'),
 21: ([0, 1, 2], T, 'Dari BMC: bahan buah lokal segar adalah kekuatan (A), ketergantungan pada saluran daring adalah kelemahan (B), dan saluran media sosial/marketplace adalah peluang (C). D dan E salah. PERIKSA: B bergantung penafsiran saluran tunggal.'),
 22: ([0, 2, 3], F, 'SWOT SegarKu: promosi media sosial (peluang, A), alat manual kurang efisien (kelemahan, C), branding nama unik (kekuatan, D). B salah (izin yang belum ada adalah kelemahan, bukan ancaman); E salah (lokasi strategis adalah kekuatan).'),
 23: (2, F, 'Proposal belum memuat rincian kebutuhan modal dan analisis keuangan yang dibutuhkan investor.'),
 24: (3, F, 'Alat penyaring air adalah penemuan (invensi) teknologi: dilindungi paten.'),
 25: ([T, F, T], T, 'Hak cipta menjamin karya (1 Benar); merek melindungi nama dan logo, bukan teknik produksi (2 Salah); desain industri melindungi tampilan luar (3 Benar). PERIKSA: karya lukisan digital lebih tepat hak cipta.'),
 26: ([T, F, F], F, 'Memakai lagu tanpa izin dan tanpa mencantumkan pencipta melanggar hak cipta; mengedit atau memakai untuk teman sendiri tidak menghilangkan pelanggaran.'),
 27: ([2, 3], F, 'Total biaya = 4.000.000 + 1.200.000 + 2.000.000 + 800.000 = 8.000.000 untuk 800 botol = 10.000 per botol. Laba 30-40% memberi harga jual 13.000-14.000; pilihan yang masuk rentang: 13.700 dan 14.000.'),
 28: ([2, 4], T, 'Persediaan bahan menumpuk dan margin kecil: optimalkan persediaan (C) dan evaluasi harga jual/efisiensi (E). B dan D keliru. PERIKSA: A (menambah promosi) juga mungkin dipertimbangkan.'),
 29: (3, F, 'Kas: +15.000.000 - 1.500.000 + 6.000.000 - 1.000.000 - 2.000.000 + 2.000.000 = 18.500.000 (jasa kredit 4.000.000 belum menambah kas, pelunasan 2.000.000 masuk).'),
 30: (1, F, 'HPP = 1.000.000 + 3.000.000 - 500.000 = 3.500.000; laba kotor = 7.500.000 - 3.500.000 = 4.000.000; laba bersih = 4.000.000 - 2.000.000 = 2.000.000.'),
}
def gambar(k, teks):
    for i, u in enumerate(k['imgs']):
        f = PETA_G[u]; dipakai.add(f); teks = teks.replace(f'[IMG{i}]', f'[gambar: @@{f}@@]')
    return teks
def bersih(s):
    s = re.sub(r'[ \t]+\n', '\n', s.replace(' ', ' ')); s = re.sub(r'\n[ \t]+', '\n', s)
    return re.sub(r'\n{3,}', '\n\n', s).strip()
SUMBER_PETA = 'Pusat Asesmen Pendidikan, daya serap TKA SMA Projek Kreatif dan Kewirausahaan 2025/2026 (nasional)'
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
    teks = gambar(k, bersih(k['stem']))
    if False:
        pass
    else:
        bagian = teks.rsplit('\n\n', 1)
    if len(bagian) < 2:   # tanpa baris kosong: pertanyaan = kalimat terakhir
        potong = [m.end() for m in re.finditer(r'(?<=[.?!])\s+(?=[A-Z])', teks)]
        assert potong, u
        bagian = [teks[:potong[-1]].strip(), teks[potong[-1]:]]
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
json.dump({'format': 'tera/butir-impor@1', 'catatan': 'Try out TKA Projek Kreatif dan Kewirausahaan SMA, 30 contoh soal resmi Pusat Asesmen Pendidikan (daya serap TKA 2025/2026, Projek Kreatif dan Kewirausahaan SMA/SMK), urutan = urutan halaman daya serap. Kunci buatan Claude, perlu ditinjau guru Projek Kreatif dan Kewirausahaan.', 'butir': butir},
          open('butir-impor-tryout-sma-projek-kreatif.json', 'w'), ensure_ascii=False, indent=1)
json.dump(petaU, open('peta-kompetensi.json', 'w'), ensure_ascii=False, indent=1)
json.dump({'catatan': 'Kunci dikerjakan Claude; situs tidak menampilkan kunci.', 'kunci': {str(u): {'indikator': n, 'jenis': t, 'jawaban': j, 'alasan': a, 'periksa': p} for u, n, t, j, a, p, q in tinjau}}, open('kunci-buatan-claude.json', 'w'), ensure_ascii=False, indent=1)
md = ['# Tinjauan kunci: Try Out TKA Projek Kreatif dan Kewirausahaan SMA', '', 'Kunci dibuat Claude (situs sumber tidak menampilkan kunci), hasil penalaran. Mohon tinjau yang bertanda **PERIKSA**, idealnya oleh guru Projek Kreatif dan Kewirausahaan.', '', '| No | Indikator | Jenis | Pertanyaan | Kunci | Alasan | |', '|---|---|---|---|---|---|---|']
for u, n, t, j, a, p, q in sorted(tinjau, key=lambda x: (not x[5], x[0])):
    md.append(f"| {u} | {n} | {t} | {q[:70].replace('|', '/')} | {', '.join(j) if isinstance(j, list) else j} | {a.replace('|', '/')} | {'**PERIKSA**' if p else ''} |")
open('tinjauan-kunci.md', 'w').write('\n'.join(md) + '\n')
print('butir', len(butir), 'periksa', sum(1 for x in tinjau if x[5]))
