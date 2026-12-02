# Menyusun butir try out TKA Bahasa Indonesia Lanjut SMA dari soal-mentah.json (halaman daya serap, kode ABINP). 
#   python3 docs/tryout-tka-sma-bahasa-indonesia-lanjut/bangun.py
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
 1: ([2, 3], T, 'Persamaan nilai sosial: kepedulian pada keadilan sosial (D) dan keyakinan moral pribadi (C). PERIKSA: pada wacana 1 kakek justru menghindari urusan sosial, jadi hanya D yang jelas sama.'),
 2: ([1], T, 'Persamaan: kehilangan adalah bagian dari proses pendewasaan (B). Pilihan lain tidak ada di kedua wacana. PERIKSA: soal pilihan ganda kompleks tetapi hanya satu pilihan yang tampak sesuai.'),
 3: (2, F, 'Setelah ditolong, Raja Ikan Todak berjanji memenuhi permintaan Datu Mabrur.'),
 4: (2, F, 'Larik tersebut menggambarkan pengorbanan untuk tanah air, bukan untuk orang tertentu.'),
 5: ([0, 2, 4], F, 'Repetisi di bait awal dan akhir menguatkan gambaran pahlawan tertembak (A), gugur demi tanah air (C), dan pengorbanan tanpa tanda jasa (E).'),
 6: (1, F, 'Merangkai karangan bunga melambangkan penghormatan atas jasa pahlawan yang gugur.'),
 7: (4, F, 'Konjungsi korelatif "tidak hanya ..., tetapi juga ..." menghubungkan dua manfaat (melestarikan budaya dan langkah konkret menjaga bumi).'),
 8: (3, F, 'Frasa "urbanisasi yang terjadi secara masif" adalah frasa nomina yang berperan sebagai pelaku (subjek).'),
 9: (0, T, '"Melepaskan" adalah verba transitif yang menuntut objek langsung (mis. "melepaskan diri"). PERIKSA: pilihan B juga memuat penalaran yang mirip.'),
 10: (1, F, '"Tekanan inflasi" frasa nomina; "dari kejutan" dan "di sisi pasokan" frasa preposisional.'),
 11: (2, F, 'Penurunan 2023 ke 2024: 25,90 - 24,06 = 1,84 juta jiwa, terbesar dari semua pasangan tahun.'),
 12: (1, T, 'PERIKSA: di situs sumber pilihan D dan E identik, E diganti pengecoh baru (Jakarta + Surabaya = 28,96%). Jakarta 22,49% lebih dari tiga kali Surabaya 6,47% (3 x 6,47 = 19,41). C salah (gabungan kota lain 47,23%), D dan E (sama) tidak ada di tabel.'),
 13: ([2, 4], F, 'Tabel: tiket Rp10.000/orang sudah termasuk parkir, banana boat Rp200.000 untuk 5 orang, perahu kayu Rp20.000/orang. Paragraf C dan E sesuai; A (4 orang), B (belum termasuk parkir), D (Rp25.000) tidak sesuai.'),
 14: (1, F, 'Semua fasilitas dan wahana di tabel memiliki tarif: berbayar semua.'),
 15: ([T, T, F], T, 'Tindakan Atticus mencerminkan keberanian dan nilai antirasisme; pernyataan 3 menyebut risiko, bukan alasan relevansinya. PERIKSA.'),
 16: ([T, F, T], F, 'Balas budi dan pandai berterima kasih sesuai; menolong semua orang tidak tergambar (janji timbal balik).'),
 17: ([T, F, T], F, 'Ruang pribadi dan penghargaan pilihan individu relevan; tidak harus selalu terbuka di media sosial.'),
 18: ([2], T, 'Tokoh Aku bersimpati pada kakek sekaligus mempertanyakan sikapnya (C). PERIKSA: soal pilihan ganda kompleks tetapi hanya satu pilihan yang jelas sesuai.'),
 19: (2, F, 'Tokoh Aku sedih dan mulai merenungkan peran manusia membantu sesama.'),
 20: ([2], F, 'Liesel tenang dan mencoba menemukan keheningan.'),
 21: ([0, 4], T, 'Tokoh Hujan Bulan Juni merasakan hampa tetapi menerimanya secara reflektif (A dan E). PERIKSA: pilihan A dan E bergantung penafsiran.'),
 22: ([0, 2, 3], F, 'Urbanisasi berarti bertambahnya penduduk kota (A), menyebabkan tantangan pangan (C), dan memicu inovasi seperti pertanian vertikal (D).'),
 23: ([0, 1, 2], T, 'Bantuan sosial belum menurunkan kemiskinan secara signifikan (A), tidak menyentuh akar masalah (B), dan perlu dikombinasikan dengan akses sumber daya (C). D dan E tidak ada atau berlawanan dengan teks. PERIKSA: B hanya tersirat.'),
 24: ([T, F, F], F, 'Batik ringan mengurangi kebutuhan pendingin (Benar); jas tidak perlu dipertahankan; batik berdampak juga pada lingkungan.'),
 25: ([0, 2, 3], F, 'Sesuai teks: pentingnya kajian persistensi (A), bobot Jakarta 22,49% (C), dan kebijakan moneter tidak cukup untuk tekanan sisi pasokan (D).'),
 26: ([F, T, T], T, 'Ulasan: tidak ada kewajiban mencoba semua wahana; pantai favorit keluarga; tiket terjangkau. PERIKSA: pernyataan 3 adalah inferensi.'),
 27: (1, F, 'Kedua wacana menggambarkan pantai asri dengan fasilitas memadai untuk bersantai bersama keluarga.'),
 28: (0, T, 'Urutan: Todak muncul menyerang, berkelahi dengan Datu, menyerah, lalu perjanjian disepakati. PERIKSA: C mirip tetapi menaruh pengepungan sebelum serangan.'),
 29: (1, F, 'Pemecahan masalah: ketergantungan pasokan luar dikurangi dengan pertanian vertikal.'),
 30: (0, F, 'Tanggapan yang sesuai norma sosial dan budaya adalah ajakan menjadikan batik pakaian resmi.'),
}
GAGAL = []
def gambar(k, teks):
    for i, u in enumerate(k['imgs']):
        if u not in PETA_G: teks = teks.replace(f'[IMG{i}]', ''); GAGAL.append(u); continue   # gambar sumber 404
        f = PETA_G[u]; dipakai.add(f); teks = teks.replace(f'[IMG{i}]', f'[gambar: @@{f}@@]')
    return teks
def bersih(s):
    s = re.sub(r'[ \t]+\n', '\n', s.replace(' ', ' ')); s = re.sub(r'\n[ \t]+', '\n', s)
    return re.sub(r'\n{3,}', '\n\n', s).strip()
SUMBER_PETA = 'Pusat Asesmen Pendidikan, daya serap TKA SMA Bahasa Indonesia Lanjut 2025/2026 (nasional)'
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
    tinjau.append((u, o['nomor'], tipe, jawab, alasan, periksa, bagian[1].strip().split('\n')[0]))
json.dump(sorted(dipakai), open('gambar-dipakai.json', 'w'), indent=1)
json.dump({'format': 'tera/butir-impor@1', 'catatan': 'Try out TKA Bahasa Indonesia Lanjut SMA, 30 contoh soal resmi Pusat Asesmen Pendidikan (daya serap TKA 2025/2026, Bahasa Indonesia Lanjut SMA/SMK), urutan = urutan halaman daya serap. Kunci buatan Claude, perlu ditinjau guru Bahasa Indonesia.', 'butir': butir},
          open('butir-impor-tryout-sma-bahasa-indonesia-lanjut.json', 'w'), ensure_ascii=False, indent=1)
json.dump(petaU, open('peta-kompetensi.json', 'w'), ensure_ascii=False, indent=1)
json.dump({'catatan': 'Kunci dikerjakan Claude; situs tidak menampilkan kunci.', 'kunci': {str(u): {'indikator': n, 'jenis': t, 'jawaban': j, 'alasan': a, 'periksa': p} for u, n, t, j, a, p, q in tinjau}}, open('kunci-buatan-claude.json', 'w'), ensure_ascii=False, indent=1)
md = ['# Tinjauan kunci: Try Out TKA Bahasa Indonesia Lanjut SMA', '', 'Kunci dibuat Claude (situs sumber tidak menampilkan kunci), hasil penalaran. Mohon tinjau yang bertanda **PERIKSA**, idealnya oleh guru Bahasa Indonesia.', '', '| No | Indikator | Jenis | Pertanyaan | Kunci | Alasan | |', '|---|---|---|---|---|---|---|']
for u, n, t, j, a, p, q in sorted(tinjau, key=lambda x: (not x[5], x[0])):
    md.append(f"| {u} | {n} | {t} | {q[:70].replace('|', '/')} | {', '.join(j) if isinstance(j, list) else j} | {a.replace('|', '/')} | {'**PERIKSA**' if p else ''} |")
open('tinjauan-kunci.md', 'w').write('\n'.join(md) + '\n')
print('butir', len(butir), 'periksa', sum(1 for x in tinjau if x[5]))
