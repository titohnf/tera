# Menyusun butir try out TKA Geografi SMA dari soal-mentah.json (halaman daya serap, kode AGEOP). Tanpa gambar.
#   python3 docs/tryout-tka-sma-geografi/bangun.py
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
 1: ([F, T, T], F, 'Matoa adalah flora Papua (zona Australia), bukan Pulau Bangka (zona Asia); sagu cocok di Kepulauan Aru; rotan cocok di Jambi (zona Asia).'),
 2: (1, F, 'Citra 2007 didominasi sawah; citra 2024 menampilkan bangunan (pabrik dan permukiman) di lahan yang sama: sawah menjadi bangunan.'),
 3: (2, F, 'Meningkatnya bangunan di kawasan vegetatif mencerminkan tekanan penduduk pada lingkungan.'),
 4: ([T, T, F], T, 'Pusat gempa di darat kedalaman 10 km adalah fakta; guncangan lebih kuat di batuan sedimen lunak adalah fakta; klaim hanya berdampak bila M>6,0 adalah opini (keliru). PERIKSA: pernyataan 2 bisa dianggap interpretasi.'),
 5: (0, T, 'Episenter berada di zona intensitas 6 MMI (kuning): kerusakan ringan pada bangunan. PERIKSA: 6 MMI kadang dideskripsikan sebagai kerusakan ringan hingga sedang.'),
 6: (1, F, 'Makassar unggul pendidikan, air minum, dan tenaga kesehatan tetapi pengangguran lebih tinggi.'),
 7: (1, F, 'Suhu air stabil di bawah panel menurunkan risiko blooming alga (manfaat langsung yang tertulis). A salah angka dan sektor; C dan E tidak didukung teks.'),
 8: ([T, F, T], F, 'Revegetasi adalah restorasi (Benar); audit lingkungan berkaitan dengan konservasi (Salah); zonasi wilayah adat melindungi wilayah hidup dan lingkungan (Benar).'),
 9: (3, F, 'Menyeimbangkan ekonomi dan pelestarian gambut: pertanian ramah gambut dan hasil hutan bukan kayu.'),
 10: (1, F, 'Pada peta SPI Februari 2025, kekeringan sangat parah (merah) terlihat di Papua bagian selatan dan Kalimantan Tengah/Selatan; di pilihan hanya Papua Selatan.'),
 11: (2, F, 'Labuan Bajo dan Likupang dekat jalur laut/udara internasional dan punya karakter geografis khas (tabel).'),
 12: ([F, T, T], T, 'Selatan Binjai berupa R3 berkepadatan rendah dengan botanical garden, pertanian, wisata: bukan arah perkembangan signifikan. Barat (perdagangan/jasa, pemerintahan, jalur transportasi) dan utara (industri regional, perdagangan/jasa) sesuai peta. PERIKSA: bergantung penafsiran peta.'),
 13: ([T, T, F], F, 'Polusi udara jangka panjang menurunkan kualitas vegetasi dan memicu hujan asam; tidak menyebabkan kekeringan total.'),
 14: ([T, F, T], T, 'Lokasi X di Binjai Barat, berdekatan kawasan perdagangan/jasa dan permukiman padat (R1): apartemen dan mal sesuai; peternakan tidak. PERIKSA: bergantung penafsiran posisi X.'),
 15: ([0, 1, 2], T, 'Rona gelap pada sungai menandakan pencemaran (A), sungai berkelok khas wilayah landai (B), tekstur kasar menandakan vegetasi lebat (C). D salah (persegi gelap pada citra adalah tambak) dan E salah (bayangan memberi informasi). PERIKSA: C dan D bergantung citra.'),
 16: ([0, 4], T, 'Piramida penduduk didominasi usia produktif muda (15-34): vokasi/magang (A) dan investasi/lapangan kerja di sektor unggulan (E). PERIKSA: B (pendidikan tinggi) juga mungkin.'),
 17: ([0, 2], T, 'Penduduk usia produktif dominan (bonus demografi), perlu fokus kualitas tenaga kerja dan pendidikan. B dan D salah. PERIKSA: E tidak dapat dinilai dari piramida.'),
 18: ([0, 2, 3, 4], T, 'Perlindungan sosial (A), lingkungan ramah lansia (C), budaya hidup sehat (D), dan perpanjangan usia pensiun (E) sesuai teks. PERIKSA: B (menambah belanja negara) terlalu umum.'),
 19: ([F, T, F], T, 'Lokasi C adalah hutan (bukan sumber pakan), A adalah lahan pertanian (irigasi tetes sesuai), terasering tidak untuk semua wilayah. PERIKSA: penafsiran citra.'),
 20: (2, F, 'Dari citra satelit pesisir: tutupan lahan, kekeruhan perairan, dan perubahan garis pantai.'),
 21: ([T, F, T], F, 'Jalan konservasi mengikuti kontur (Benar); tambang terbuka di hutan lindung tidak sesuai (Salah); menara pemantau kebakaran di hutan produksi terbatas (Benar).'),
 22: ([T, F, T], F, 'A adalah kawasan hutan kota; C adalah perairan (situ), bukan hutan; B adalah permukiman.'),
 23: (1, F, 'Windy menyajikan informasi spasial dan temporal kondisi atmosfer secara visual.'),
 24: ([T, F, T], F, 'PLTS terapung memakai perairan buatan tanpa mengurangi lahan; tidak mengendalikan banjir; mengurangi emisi dan mendukung transisi energi.'),
 25: ([0, 1, 4], T, 'Jalan baru di pedalaman membuka isolasi (A), jaringan jalan di pusat ekonomi berkelayakan tinggi (B), peningkatan jalan yang sudah ada lebih efisien (E). PERIKSA: C dan D juga bernada penilaian yang wajar.'),
 26: (3, F, 'Keteraturan terjadinya bencana pada musim yang sama setiap tahun adalah konsep pola.'),
 27: ([F, T, T], F, 'Klaim kesuburan sepenuhnya bergantung pada letusan tahunan adalah opini; dua pernyataan lain adalah fakta ilmiah.'),
 28: ([T, T, F], F, 'Tumbukan Indo-Australia dengan Eurasia memicu gempa di Sumatera dan Jawa; subduksi selatan Jawa dan Nusa Tenggara berpotensi tsunami; Kalimantan relatif jauh dari batas lempeng sehingga cenderung aman (pernyataan 3 Salah).'),
 29: (0, T, 'Adaptasi struktural: bangunan tahan gempa. PERIKSA: C (mikrozonasi) lebih bersifat perencanaan, dan A menyebut pondasi beton berat.'),
 30: (3, T, 'Deforestasi hutan primer mempercepat emisi karbon dan pemanasan global. PERIKSA: A, C, dan E juga benar sebagian.'),
}
def gambar(k, teks):
    for i, u in enumerate(k['imgs']):
        f = PETA_G[u]; dipakai.add(f); teks = teks.replace(f'[IMG{i}]', f'[gambar: @@{f}@@]')
    return teks
def bersih(s):
    s = re.sub(r'[ \t]+\n', '\n', s.replace(' ', ' ')); s = re.sub(r'\n[ \t]+', '\n', s)
    return re.sub(r'\n{3,}', '\n\n', s).strip()
SUMBER_PETA = 'Pusat Asesmen Pendidikan, daya serap TKA SMA Geografi 2025/2026 (nasional)'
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
json.dump({'format': 'tera/butir-impor@1', 'catatan': 'Try out TKA Geografi SMA, 30 contoh soal resmi Pusat Asesmen Pendidikan (daya serap TKA 2025/2026, Geografi SMA/SMK), urutan = urutan halaman daya serap. Kunci buatan Claude, perlu ditinjau guru Geografi.', 'butir': butir},
          open('butir-impor-tryout-sma-geografi.json', 'w'), ensure_ascii=False, indent=1)
json.dump(petaU, open('peta-kompetensi.json', 'w'), ensure_ascii=False, indent=1)
json.dump({'catatan': 'Kunci dikerjakan Claude; situs tidak menampilkan kunci.', 'kunci': {str(u): {'indikator': n, 'jenis': t, 'jawaban': j, 'alasan': a, 'periksa': p} for u, n, t, j, a, p, q in tinjau}}, open('kunci-buatan-claude.json', 'w'), ensure_ascii=False, indent=1)
md = ['# Tinjauan kunci: Try Out TKA Geografi SMA', '', 'Kunci dibuat Claude (situs sumber tidak menampilkan kunci), hasil penalaran. Mohon tinjau yang bertanda **PERIKSA**, idealnya oleh guru Geografi.', '', '| No | Indikator | Jenis | Pertanyaan | Kunci | Alasan | |', '|---|---|---|---|---|---|---|']
for u, n, t, j, a, p, q in sorted(tinjau, key=lambda x: (not x[5], x[0])):
    md.append(f"| {u} | {n} | {t} | {q[:70].replace('|', '/')} | {', '.join(j) if isinstance(j, list) else j} | {a.replace('|', '/')} | {'**PERIKSA**' if p else ''} |")
open('tinjauan-kunci.md', 'w').write('\n'.join(md) + '\n')
print('butir', len(butir), 'periksa', sum(1 for x in tinjau if x[5]))
