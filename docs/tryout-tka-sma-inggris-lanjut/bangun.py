# Menyusun butir try out TKA Bahasa Inggris Lanjut SMA dari soal-mentah.json (halaman daya serap, kode ABIGP). Tanpa gambar.
#   python3 docs/tryout-tka-sma-inggris-lanjut/bangun.py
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
 1: ([1, 3, 4], F, 'Efek negatif pada kesehatan mental menurut teks: stres, kecemasan, dan harga diri rendah (B, D, E). A dan C adalah dampak pada hubungan dan kejujuran, bukan kesehatan mental.'),
 2: (0, F, 'Orang lebih mudah belajar dari finfluencer karena kontennya pendek dan mereka merasa punya kesamaan (relatable).'),
 3: (0, F, 'Kemudahan pembayaran BNPL mendorong pembelian impulsif, sesuai hasil studi.'),
 4: (0, F, 'Teks: EV mengurangi polusi udara (nol emisi knalpot) dan kebisingan.'),
 5: (0, T, 'Tambahan bukti yang paling selaras dengan pokok teks (finfluencer berpengaruh): banyak kanal media sosial mengundang finfluencer. PERIKSA: pilihan lain lemah atau melemahkan argumen.'),
 6: (1, F, 'Kekurangan utama pertanian vertikal: butuh banyak listrik (teks menyebut penggunaan listrik signifikan).'),
 7: ([F, F, T], F, 'Fokus utama teks: potensi manfaat dan tantangan pertanian vertikal.'),
 8: (2, F, 'Teks: industri fesyen menyumbang sekitar 20% pencemaran air industri.'),
 9: ([0, 1, 4], T, 'A (8-10% emisi), B (ekonomi sirkular: produk dipakai ulang atau didaur ulang), dan E (pakaian bergaya, cepat, murah) sesuai teks. D salah. PERIKSA: C ("dibuat untuk dipakai beberapa kali") menyiratkan niat yang tidak ada di teks.'),
 10: (0, F, 'Struktur teks: pengantar fast fashion dan daya tariknya, manfaat (aksesibilitas, langkah awal keberlanjutan), dampak lingkungan dan konsumsi berlebih, lalu ajakan sadar konsumen dan perubahan sistem.'),
 11: (0, T, 'Teks hanya menyoroti efek negatif media sosial (dissonansi digital) sebagai satu sudut pandang. PERIKSA: teks juga menawarkan solusi (kesadaran digital).'),
 12: ([F, T, F], F, 'Membandingkan diri dengan unggahan orang lain meningkatkan stres; persona ideal dan menyembunyikan perasaan merusak keaslian.'),
 13: ([F, T, T], T, 'Fokus utama teks: EV menawarkan solusi lingkungan tetapi keberhasilannya bergantung pada tantangan yang ada; pernyataan 1 hanya satu sisi. PERIKSA: pernyataan 1 benar secara fakta teks tetapi bukan topik utama.'),
 14: ([2, 4], F, 'Fakta yang memperkuat kesulitan perjalanan jauh: stasiun pengisian sedikit per 100 km (C) dan jarak lebih dari 50 km ke stasiun (E).'),
 15: (0, F, 'Penulis mengajak pembaca mengikuti finfluencer untuk memperbaiki kondisi keuangan.'),
 16: ([0, 2, 4], F, 'Alasan penulis: kontennya mudah dicerna (A), melindungi pengikut dari keputusan keuangan ceroboh (C), dan menjangkau audiens luas lewat media sosial (E).'),
 17: ([1, 3, 4], T, 'Tujuan tersirat: menjelaskan mengapa pertanian vertikal cocok untuk lahan terbatas (B), menyoroti manfaat dan tantangan (D), dan menunjukkan kontribusinya bagi pangan berkelanjutan (E). PERIKSA: A juga bisa dianggap tujuan.'),
 18: ([1, 2, 4], F, 'Nilai penting: dampak lingkungan besar (B), membeli lebih sedikit dengan kualitas lebih baik (C), dan ekonomi sirkular produsen (E).'),
 19: (0, F, 'Penulis menyajikan manfaat dan kerugian BNPL untuk menganalisis dan menginformasikan dampak ganda sistem ini.'),
 20: ([2, 3], F, 'Tujuan keseluruhan: menginformasikan pro dan kontra EV (C) dan mendorong cara pandang seimbang (D).'),
 21: ([T, F, F], F, 'Kalimat 1 adalah klaim (argumen); kalimat 2 dan 3 menjelaskan alasan atau akibat (penjelasan).'),
 22: ([1, 2], F, 'Teks: perempuan lebih sering berbelanja dan lebih responsif pada promosi, dan BNPL mempermudah (B); faktor usia, gender, strategi pemasaran, dan teknologi berkaitan (C).'),
 23: ([0, 1, 2], T, 'Pendukung argumen: hama jarang (A), energi surya/angin mengatasi kelemahan listrik (B), konsumen perkotaan menyukai produk lokal (C). E melemahkan. PERIKSA: D menyebut 95%, berbeda dari "up to 90%" di teks.'),
 24: (3, T, 'Gagasan yang memperkuat argumen sebelum kesimpulan: pergeseran budaya konsumen dan kebiasaan keuangan. PERIKSA: pilihan lain tidak terkait argumen, tetapi D bergantung penafsiran.'),
 25: ([0, 2], F, 'Klaim bahwa fakta tidak sepenuhnya akurat didukung oleh informasi yang tak dapat diverifikasi (A) dan kurang bukti terverifikasi (C).'),
 26: ([F, F, T], F, 'Berpikir sebelum memposting dan membangun hubungan autentik: perilaku digital yang sadar. Bertingkah berbeda daring untuk menyembunyikan perasaan: dissonansi digital.'),
 27: ([F, T, F], T, 'Pemerintah memberi insentif (sebab); orang terdorong membeli EV (akibat). PERIKSA: pernyataan 1 dan 3 mirip sehingga pembedaannya bergantung penafsiran.'),
 28: ([T, F, T], F, 'Finfluencer menyederhanakan materi keuangan dan keterbukaan membangun kepercayaan (Sesuai). Fokus "terutama pada peringatan investasi berisiko" tidak sesuai teks.'),
 29: (0, T, 'Fakta yang mendukung "keren tetapi adil dan berkelanjutan": bisnis memakai ulang bahan dan menjual pakaian bekas. PERIKSA: E (pemerintah) juga mendukung.'),
 30: ([T, F, T], T, 'Argumen penulis logis dan didukung data penelitian (1 dan 3 Setuju); teks tidak membujuk pembaca 18-21 tahun memakai BNPL (2 Tidak Setuju). PERIKSA: soal opini.'),
}
def gambar(k, teks):
    for i, u in enumerate(k['imgs']):
        f = PETA_G[u]; dipakai.add(f); teks = teks.replace(f'[IMG{i}]', f'[gambar: @@{f}@@]')
    return teks
def bersih(s):
    s = re.sub(r'[ \t]+\n', '\n', s.replace(' ', ' ')); s = re.sub(r'\n[ \t]+', '\n', s)
    return re.sub(r'\n{3,}', '\n\n', s).strip()
SUMBER_PETA = 'Pusat Asesmen Pendidikan, daya serap TKA SMA Bahasa Inggris Lanjut 2025/2026 (nasional)'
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
        pil = []
        for x in k['opsi']:
            if x['imgs']:
                f = PETA_G[x['imgs'][0]]; dipakai.add(f); pil.append(f'[gambar: @@{f}@@]')
            else: pil.append(bersih(x['teks']))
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
json.dump({'format': 'tera/butir-impor@1', 'catatan': 'Try out TKA Bahasa Inggris Lanjut SMA, 30 contoh soal resmi Pusat Asesmen Pendidikan (daya serap TKA 2025/2026, Bahasa Inggris Lanjut SMA/SMK), urutan = urutan halaman daya serap. Kunci buatan Claude, perlu ditinjau guru Bahasa Inggris Lanjut.', 'butir': butir},
          open('butir-impor-tryout-sma-inggris-lanjut.json', 'w'), ensure_ascii=False, indent=1)
json.dump(petaU, open('peta-kompetensi.json', 'w'), ensure_ascii=False, indent=1)
json.dump({'catatan': 'Kunci dikerjakan Claude; situs tidak menampilkan kunci.', 'kunci': {str(u): {'indikator': n, 'jenis': t, 'jawaban': j, 'alasan': a, 'periksa': p} for u, n, t, j, a, p, q in tinjau}}, open('kunci-buatan-claude.json', 'w'), ensure_ascii=False, indent=1)
md = ['# Tinjauan kunci: Try Out TKA Bahasa Inggris Lanjut SMA', '', 'Kunci dibuat Claude (situs sumber tidak menampilkan kunci), hasil penalaran. Mohon tinjau yang bertanda **PERIKSA**, idealnya oleh guru Bahasa Inggris Lanjut.', '', '| No | Indikator | Jenis | Pertanyaan | Kunci | Alasan | |', '|---|---|---|---|---|---|---|']
for u, n, t, j, a, p, q in sorted(tinjau, key=lambda x: (not x[5], x[0])):
    md.append(f"| {u} | {n} | {t} | {q[:70].replace('|', '/')} | {', '.join(j) if isinstance(j, list) else j} | {a.replace('|', '/')} | {'**PERIKSA**' if p else ''} |")
open('tinjauan-kunci.md', 'w').write('\n'.join(md) + '\n')
print('butir', len(butir), 'periksa', sum(1 for x in tinjau if x[5]))
