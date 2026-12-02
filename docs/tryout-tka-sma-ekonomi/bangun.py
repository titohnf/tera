# Menyusun butir try out TKA Ekonomi SMA dari soal-mentah.json (halaman daya serap, kode AEKOP). Tanpa gambar.
#   python3 docs/tryout-tka-sma-ekonomi/bangun.py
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
 1: (2, F, 'Alih fungsi lahan terjadi karena pembangunan gedung terus bertambah sementara tanah terbatas; solusi yang tepat adalah menetapkan zona perlindungan lahan pertanian.'),
 2: (3, T, 'Biaya peluang = nilai alternatif terbaik berikutnya yang dikorbankan, yaitu gaji Rp10.000.000. PERIKSA: C (Rp12.000.000, jumlah kedua alternatif lain) berlaku bila biaya peluang diartikan jumlah semua alternatif yang dilepas.'),
 3: (0, F, 'Prinsip ekonomi: mencari bahan alami alternatif dengan harga lebih kompetitif menjaga kualitas dan biaya sekaligus.'),
 4: (1, F, 'Biaya produksi naik menggeser kurva penawaran ke kiri: harga naik, jumlah keseimbangan turun.'),
 5: (0, F, 'Harga naik Rp3.000: tepung Rp18.000 -> Qs = -1250 + 0,25(18.000) = 3.250; telur Rp33.000 -> 500 + 0,04(33.000) = 1.820; gula Rp23.000 -> -1200 + 0,3(23.000) = 5.700.'),
 6: ([2, 3, 4], T, 'Sebelum pajak: 500 - 20P = 5P + 100 -> P = 16, Q = 180. Pilihan C (harga naik Rp3), D (kuantitas turun 60), dan E (harga 16 menjadi 19) cocok bila pajaknya Rp15 per unit (P = 19, Q = 120). PERIKSA: soal menyebut pajak Rp25, yang menghasilkan P = 21 dan Q = 80 sehingga tidak ada pilihan yang tepat; kemungkinan salah ketik pada soal sumber.'),
 7: (1, F, 'BBM dan sepeda motor komplementer: harga BBM naik menurunkan permintaan sepeda motor, kurva permintaan bergeser ke kiri/bawah (D3).'),
 8: (2, F, 'PNB = 1.200.000 + 80.000 = 1.280.000; PNN = 1.280.000 - 15.000 = 1.265.000; NI = 1.265.000 - 10.000 = 1.255.000; PI = 1.255.000 - 8.000 - 9.000 - 30.000 + 12.000 = 1.220.000; DI = 1.220.000 - 30.000 = 1.190.000.'),
 9: ([0, 1, 2], T, 'Inovasi dan teknologi (A), pendidikan (B), dan akses kredit usaha (C) mendorong pertumbuhan. PERIKSA: E (stabilitas harga) juga bisa dianggap faktor pendukung; D (bantuan sosial) lebih terkait pemerataan.'),
 10: ([T, T, F], T, 'Dari data: pertumbuhan 3,70 (2021) menjadi 5,05 (2023) dengan Gini 0,384 menjadi 0,388 (pernyataan 1 Benar); Gini turun ke 0,379 di 2024 saat pertumbuhan stabil (pernyataan 2 Benar); pernyataan 3 Salah karena 2021-2022 Gini tidak turun. PERIKSA: pertumbuhan 2023 sedikit di bawah 2022, jadi pernyataan 1 bergantung penafsiran.'),
 11: ([0, 3, 4], T, 'IPM kedua negara 0,766 dan 0,750 (kategori tinggi) (A); IPM Vietnam lebih tinggi, jadi kesejahteraan Vietnam lebih tinggi (D); produksi pesat mencerminkan pembangunan ekonomi (E). B salah (Vietnam tumbuh 7,09% vs 5,03%). PERIKSA: C menyebut kesejahteraan Indonesia lebih tinggi (pendapatan per kapita memang lebih tinggi).'),
 12: ([F, T, F], T, 'Mely lulusan baru mencari kerja pertama dan Bagas menolak upah rendah: friksional (pernyataan 2 Benar). Yoga tidak memenuhi kualifikasi (struktural) dan Andi PHK akibat turunnya permintaan (siklis), sehingga pernyataan 1 dan 3 Salah. PERIKSA: Bagas sering digolongkan pengangguran sukarela.'),
 13: (4, F, 'Masalah ketidaksesuaian keterampilan lulusan muda diatasi dengan pelatihan keterampilan dan kewirausahaan yang terintegrasi dalam pendidikan.'),
 14: (4, F, 'Permintaan meningkat menjelang Ramadan lebih cepat daripada pasokan (hasil panen turun): inflasi tarikan permintaan.'),
 15: (0, F, 'IHK agregatif sederhana = jumlah harga 2025 / jumlah harga 2024 x 100 = (45.000 + 26.000 + 25.000 + 19.000) / (40.000 + 24.000 + 22.000 + 14.000) x 100 = 115.000 / 100.000 x 100 = 115%.'),
 16: (4, F, 'Selama 2022-2025 sektor kesehatan naik paling tinggi (118) dibanding pariwisata (117) dan transportasi (116).'),
 17: ([0, 2, 4], F, 'Bank Indonesia menetapkan suku bunga acuan, mengawasi sistem pembayaran, dan menjaga stabilitas sistem keuangan. B dan D adalah fungsi bank umum.'),
 18: ([0, 1], F, 'Inflasi akibat konsumsi tinggi diatasi dengan kebijakan moneter kontraktif: menaikkan suku bunga simpanan (A) dan menjual surat berharga (B). C, D, E bersifat ekspansif.'),
 19: ([0, 1, 2], T, 'Penurunan GWM memperluas likuiditas (A), tetapi efektivitasnya bergantung permintaan dan kehati-hatian bank (B, C). D keliru (tidak otomatis). PERIKSA: E bernada ganjil ("dengan pengawasan alokasi kredit") sehingga tidak dipilih.'),
 20: (1, F, 'Pajak regulasi mengubah preferensi konsumen ke barang yang lebih sehat dan ramah lingkungan.'),
 21: ([0, 1], T, 'Pak Andi PPh (langsung), Ibu Rani PPN (tidak langsung) dan keduanya mudah dibayar (A); pajak membiayai pengeluaran negara: fungsi budgeter (B). D keliru (itu fungsi budgeter/alokasi), C dan E salah jenis pajak. PERIKSA: bagian "prinsip kemudahan" di A bergantung penafsiran.'),
 22: ([1, 3], T, 'Menjamin pasokan lewat kerja sama peternak/industri kulit dan investor bagi hasil (B), serta riset bahan pengganti berkualitas (D). A, C, E merugikan atau berisiko. PERIKSA: D bertentangan dengan identitas produk tradisional.'),
 23: (3, F, 'Masalah: arus kas tak terencana dan dana proyek bercampur; solusinya sistem pengelolaan arus kas terencana dan pemisahan dana per proyek.'),
 24: (3, F, 'SHU Rp200.000.000: jasa usaha 50% = 100 juta / penjualan 250 juta x 2 juta = 800.000; jasa modal 30% = 60 juta / simpanan 80 juta x 1 juta = 750.000; jasa pengurus 15% = 30 juta / 20 = 1.500.000. Total 3.050.000.'),
 25: (4, F, 'ASEAN: regional; perjanjian Indonesia-Korea Selatan: bilateral; organisasi perdagangan global (WTO): multilateral.'),
 26: (2, F, 'Defisit neraca dagang diatasi dengan subsidi dan insentif industri lokal serta diversifikasi produk agar berdaya saing.'),
 27: ([1, 2, 4], F, 'Tarif tambahan menurunkan kepercayaan pembeli (B), menuntut sertifikasi lebih baik (C), dan dapat memicu penyelidikan serupa negara lain (E). A dan D salah (bea masuk membuat harga lebih tinggi, daya saing turun).'),
 28: ([0, 2, 3, 4], T, 'Transaksi 1 menambah kas (aset), 3 menambah aset dan kewajiban, 4 menambah aset (modal), 5 menambah kewajiban. Transaksi 2 hanya memindahkan kas ke sewa dibayar di muka (total aset tetap). PERIKSA: arti "aset maupun kewajiban" bergantung penafsiran.'),
 29: (1, F, 'Awal: harta 31.500.000, utang 8.000.000, modal 23.500.000. Bayar utang 2.000.000 mengurangi kas dan utang; biaya bunga 50.000 mengurangi kas dan modal. Hasil: harta 29.450.000, utang 6.000.000, modal 23.450.000.'),
 30: (2, F, 'Laba = 93.000.000 + 300.000 - 17.950.000 - 3.050.000 = 72.300.000. Modal akhir = modal awal + laba - prive, sehingga modal awal = 195.000.000 - 72.300.000 + 2.500.000 = 125.200.000.'),
}
def gambar(k, teks):
    for i, u in enumerate(k['imgs']):
        f = PETA_G[u]; dipakai.add(f); teks = teks.replace(f'[IMG{i}]', f'[gambar: @@{f}@@]')
    return teks
def bersih(s):
    s = re.sub(r'[ \t]+\n', '\n', s.replace(' ', ' ')); s = re.sub(r'\n[ \t]+', '\n', s)
    return re.sub(r'\n{3,}', '\n\n', s).strip()
SUMBER_PETA = 'Pusat Asesmen Pendidikan, daya serap TKA SMA Ekonomi 2025/2026 (nasional)'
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
    if u == 6:   # pertanyaan dimulai dari "Manakah kesimpulan ..."
        i0 = teks.index('Manakah kesimpulan'); bagian = [teks[:i0].strip(), teks[i0:]]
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
json.dump({'format': 'tera/butir-impor@1', 'catatan': 'Try out TKA Ekonomi SMA, 30 contoh soal resmi Pusat Asesmen Pendidikan (daya serap TKA 2025/2026, Ekonomi SMA/SMK), urutan = urutan halaman daya serap. Kunci buatan Claude, perlu ditinjau guru Ekonomi.', 'butir': butir},
          open('butir-impor-tryout-sma-ekonomi.json', 'w'), ensure_ascii=False, indent=1)
json.dump(petaU, open('peta-kompetensi.json', 'w'), ensure_ascii=False, indent=1)
json.dump({'catatan': 'Kunci dikerjakan Claude; situs tidak menampilkan kunci.', 'kunci': {str(u): {'indikator': n, 'jenis': t, 'jawaban': j, 'alasan': a, 'periksa': p} for u, n, t, j, a, p, q in tinjau}}, open('kunci-buatan-claude.json', 'w'), ensure_ascii=False, indent=1)
md = ['# Tinjauan kunci: Try Out TKA Ekonomi SMA', '', 'Kunci dibuat Claude (situs sumber tidak menampilkan kunci), hasil penalaran. Mohon tinjau yang bertanda **PERIKSA**, idealnya oleh guru Ekonomi.', '', '| No | Indikator | Jenis | Pertanyaan | Kunci | Alasan | |', '|---|---|---|---|---|---|---|']
for u, n, t, j, a, p, q in sorted(tinjau, key=lambda x: (not x[5], x[0])):
    md.append(f"| {u} | {n} | {t} | {q[:70].replace('|', '/')} | {', '.join(j) if isinstance(j, list) else j} | {a.replace('|', '/')} | {'**PERIKSA**' if p else ''} |")
open('tinjauan-kunci.md', 'w').write('\n'.join(md) + '\n')
print('butir', len(butir), 'periksa', sum(1 for x in tinjau if x[5]))
