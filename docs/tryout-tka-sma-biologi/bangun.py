# Menyusun butir try out TKA Biologi SMA dari soal-mentah.json (halaman daya serap, kode ABIOP). Tanpa gambar.
#   python3 docs/tryout-tka-sma-biologi/bangun.py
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
 1: ([0, 1, 4], F, 'Faktor penurunan populasi: perburuan/perdagangan cula (A), hilangnya habitat akibat pembangunan (B), dan keragaman genetik rendah (E). C dan D tidak disebut dalam teks.'),
 2: (0, F, 'Lantana mendominasi padang savana, menggantikan rumput asli, dan menurunkan serangga penyerbuk: keragaman flora dan fauna turun.'),
 3: (1, F, 'Clostridium botulinum menghasilkan toksin botulinum yang menghambat pelepasan asetilkolin sehingga sinyal saraf dan kontraksi otot terganggu (penglihatan kabur, otot lemah).'),
 4: (1, F, 'Lintah adalah parasit yang memanfaatkan tubuh inang sebagai sumber nutrisi (darah).'),
 5: (2, F, 'Kenaikan CO2 meningkatkan produksi biomassa pada tumbuhan yang toleran; komposisi semak berubah karena tidak semua jenis beradaptasi.'),
 6: (4, T, 'Tahap A adalah glikolisis (glukosa menjadi asam piruvat) yang menambahkan gugus fosfat ke gula dan menghasilkan ATP. Pilihan B salah karena glikolisis tidak menambahkan oksigen. PERIKSA: pilihan E hanya menyebut sebagian peristiwa glikolisis.'),
 7: (1, F, 'Tabung B (HCl, asam) paling bening, tabung C (NaOH) keruh: faktor yang dibandingkan adalah pH.'),
 8: (0, F, 'Bagian daun yang terkena cahaya mengandung amilum, bagian tertutup foil tidak: cahaya memengaruhi fotosintesis.'),
 9: (2, F, 'Hambatan piruvat dehidrogenase mengurangi asetil-KoA sehingga siklus Krebs terganggu dan ATP turun.'),
 10: (0, F, 'Henti napas saat tidur (OSA) menurunkan oksigen darah dan meningkatkan risiko aritmia.'),
 11: (0, F, 'Infeksi pencernaan menyebabkan gangguan metabolisme (dehidrasi, ketidakseimbangan ion) sehingga kerja pernapasan meningkat meski paru normal.'),
 12: (3, F, 'B adalah leukosit dan C adalah trombosit; keduanya berbentuk tidak beraturan dan dibentuk di sumsum tulang.'),
 13: ([F, T, F], F, 'Trombokinase mengaktifkan protrombin menjadi trombin; bila berkurang pembekuan lambat (pernyataan 2 Benar). Vitamin K tidak diubah menjadi fibrin (1 Salah), dan pembekuan tidak dipercepat (3 Salah).'),
 14: ([T, F, T], T, 'Data lab: LDL 195 dan tekanan darah 190/120. Makanan lemak jenuh menaikkan LDL (1 Sesuai); stres dan kurang tidur kronis memengaruhi tekanan darah (3 Sesuai). Yoga hanya "terkadang", jadi bukan kebiasaan yang menjelaskan keluhan (2 Tidak Sesuai). PERIKSA: pernyataan 2 bergantung penafsiran.'),
 15: (0, F, 'Heat stroke: dehidrasi menghentikan keringat sehingga pembuangan panas gagal.'),
 16: (2, F, 'Label X menunjuk kelenjar keringat (gulungan di dermis) yang membuang air dan zat sisa lewat keringat.'),
 17: (0, F, 'Menahan urine membuat urine tertahan di kandung kemih sehingga bakteri E. coli berkembang dan memicu infeksi saluran kemih.'),
 18: ([T, F, T], F, 'Alzheimer merusak hippocampus dan area terkait memori spasial (1 Benar); plak amiloid menghalangi komunikasi antarsel saraf sehingga memori dan bahasa menurun (3 Benar). Protein abnormal tidak berpusat di hipotalamus (2 Salah).'),
 19: (0, T, 'Adrenalin menyempitkan pembuluh darah tertentu sehingga tekanan darah naik. PERIKSA: pilihan lain keliru (adrenalin melebarkan saluran napas dan menguatkan jantung), tetapi rumusan A juga tidak sepenuhnya lengkap.'),
 20: (2, F, 'Cahaya gawai pada malam hari menekan melatonin yang mengatur tidur.'),
 21: (1, F, 'Bagian bulat di tengah badan sel adalah nukleus yang mengatur aktivitas sel termasuk sintesis protein.'),
 22: (3, F, 'Diabetes tipe 1: sel T sitotoksik merusak sel beta pankreas penghasil insulin.'),
 23: (0, F, 'Alergi melibatkan IgE terhadap alergen tertentu: respons imun spesifik.'),
 24: ([2, 3, 4], F, 'PCOS ditangani dengan gaya hidup sehat (C), stimulasi ovulasi dengan hormon FSH/LH (D), dan bayi tabung (E). A dan B salah.'),
 25: (1, F, 'Hemoglobin rendah membuat janin kekurangan oksigen sehingga perkembangan otak dan organ terganggu.'),
 26: ([T, T, F], T, 'Nasi biru kehitaman (amilum), pisang berwarna ungu muda (amilum lebih sedikit), tahu tidak berubah. Pertanyaan 1 dan 2 dapat dikembangkan dari hasil; lugol tidak menguji protein sehingga 3 Salah. PERIKSA.'),
 27: ([1, 2], T, 'Praktikum membandingkan urine istirahat (sedikit, pekat) dan setelah olahraga plus minum banyak (banyak, lebih bening): pertanyaan yang tepat tentang pengaruh cairan yang diminum (B) dan hubungan keringat dengan urine (C). D bertentangan dengan gambar (sampel B justru lebih encer). PERIKSA.'),
 28: (1, F, 'Langkah pertama pengumpulan data: menentukan lokasi pengamatan yang konsisten dan mencatat suhu di tiap lokasi.'),
 29: (2, F, 'Data tidak konsisten antarulangan: B2 = 5,5 dan D2 = 1,5 menyimpang dari ulangan lain, sehingga hubungan konsentrasi dan zona bening kurang jelas.'),
 30: (0, F, 'Tanaman di media tanah paling tinggi (3,7 cm), pasir 2 cm, tanah liat mati: data mendukung hipotesis.'),
}
def gambar(k, teks):
    for i, u in enumerate(k['imgs']):
        f = PETA_G[u]; dipakai.add(f); teks = teks.replace(f'[IMG{i}]', f'[gambar: @@{f}@@]')
    return teks
def bersih(s):
    s = re.sub(r'[ \t]+\n', '\n', s.replace(' ', ' ')); s = re.sub(r'\n[ \t]+', '\n', s)
    return re.sub(r'\n{3,}', '\n\n', s).strip()
SUMBER_PETA = 'Pusat Asesmen Pendidikan, daya serap TKA SMA Biologi 2025/2026 (nasional)'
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
json.dump({'format': 'tera/butir-impor@1', 'catatan': 'Try out TKA Biologi SMA, 30 contoh soal resmi Pusat Asesmen Pendidikan (daya serap TKA 2025/2026, Biologi SMA/SMK), urutan = urutan halaman daya serap. Kunci buatan Claude, perlu ditinjau guru Biologi.', 'butir': butir},
          open('butir-impor-tryout-sma-biologi.json', 'w'), ensure_ascii=False, indent=1)
json.dump(petaU, open('peta-kompetensi.json', 'w'), ensure_ascii=False, indent=1)
json.dump({'catatan': 'Kunci dikerjakan Claude; situs tidak menampilkan kunci.', 'kunci': {str(u): {'indikator': n, 'jenis': t, 'jawaban': j, 'alasan': a, 'periksa': p} for u, n, t, j, a, p, q in tinjau}}, open('kunci-buatan-claude.json', 'w'), ensure_ascii=False, indent=1)
md = ['# Tinjauan kunci: Try Out TKA Biologi SMA', '', 'Kunci dibuat Claude (situs sumber tidak menampilkan kunci), hasil penalaran. Mohon tinjau yang bertanda **PERIKSA**, idealnya oleh guru Biologi.', '', '| No | Indikator | Jenis | Pertanyaan | Kunci | Alasan | |', '|---|---|---|---|---|---|---|']
for u, n, t, j, a, p, q in sorted(tinjau, key=lambda x: (not x[5], x[0])):
    md.append(f"| {u} | {n} | {t} | {q[:70].replace('|', '/')} | {', '.join(j) if isinstance(j, list) else j} | {a.replace('|', '/')} | {'**PERIKSA**' if p else ''} |")
open('tinjauan-kunci.md', 'w').write('\n'.join(md) + '\n')
print('butir', len(butir), 'periksa', sum(1 for x in tinjau if x[5]))
