# Menyusun butir try out TKA Bahasa Indonesia SMA dari soal-mentah.json (halaman daya serap, kode ABINW).
#   python3 docs/tryout-tka-sma-bin/bangun.py
# Urutan soal = urutan di halaman Kementerian (mengikuti hierarki), bukan nomor indikator. Nomor indikator disimpan di peta kompetensi.
# Teks soal diambil apa adanya dari situs (tanpa rumus), hanya dirapikan. Kunci dibuat Claude; situs tidak menampilkan kunci.
import json, re, os
os.chdir(os.path.dirname(os.path.abspath(__file__)))
data = {o['urutan']: o for o in json.load(open('soal-mentah.json'))}
PETA_G = {l.split()[0]: l.split()[1] for l in open('peta-gambar-sumber.txt') if l.strip()}
T, F = True, False
dipakai = set()
# (idx 0-based / grid, periksa, alasan)
K = {
 1: (4, F, 'Konteks: "tuan rumah mengadakan hajatan", yaitu acara penting seperti pernikahan atau khitanan. Maknanya acara atau pesta yang diadakan untuk memperingati hal penting.'),
 2: (1, F, 'Sesepuh desa disejajarkan dengan "orang-orang tua" yang kukuh mempertahankan tradisi, yaitu orang yang dituakan dan dijadikan pemimpin.'),
 3: (1, T, 'Layur cemas ("Jangan-jangan...") tetapi tetap tabah menunggu sambil berdoa. PERIKSA: "penuh harap dan kasih sayang" (C) juga masuk akal, tetapi pilihan B memuat dua sifat yang sama-sama ditunjukkan teks.'),
 4: (1, F, 'Teks menyebut kenaikan harga energi dan pangan sebagai pendorong inflasi. Inflasi = kenaikan harga barang dan jasa secara terus-menerus.'),
 5: (3, F, 'Tempat kejadian: belantara dengan pohon besar berlumut, sulur, semak, dan sinar matahari hampir tak tembus: hutan belantara yang lebat.'),
 6: (1, F, 'Urutan: turis berfoto dan membuat konten, lalu Pak Wayan memungut sampah, lalu petugas kebersihan datang. Kampanye pemerintah hanya latar awal, bukan bagian urutan peristiwa utama.'),
 7: (4, F, 'Ide pokok: buwuhan sebagai utang. Gagasan pendukung: bantuan diyakini akan kembali, penerima merasa harus mengembalikannya (utang tidak tertulis).'),
 8: (3, T, 'Layur kesal karena Bapak "sudah tiga hari telat pulang", yaitu tidak kunjung pulang setelah enam hari melaut. PERIKSA: pilihan E menyebut "janji" yang tidak ada di teks.'),
 9: (2, F, 'Dialog Pak Wayan dan petugas: kepedulian lingkungan hanya di caption media sosial. Pesan: kesadaran lingkungan harus dibuktikan lewat tindakan.'),
 10: (3, T, 'Tantangan ekonomi global dalam teks: kenaikan harga energi dan pangan (inflasi) menekan daya beli. PERIKSA: pilihan C menyebut resesi yang sudah terjadi, padahal teks hanya menyebut risiko resesi.'),
 11: (4, F, 'Konflik: tetua menganggap kelompok tokoh utama (pemasang patok, penanda pohon untuk ditebang) mengancam kelestarian hutan. Wisa dan peta adalah akibat/bukti, bukan sumber konflik.'),
 12: (3, F, 'Nilai positif belis: penghormatan kepada perempuan dan penyatuan kedua keluarga, bukan pengakuan sepihak atau syarat kaku.'),
 13: (1, T, 'Paragraf 2 menjelaskan belis sebagai utang/pertukaran; paragraf 3 menjelaskan tekanan psikologis yang berujung pada terbaginya pandangan. PERIKSA: hubungan sebab-akibat antarparagraf ini bergantung penafsiran.'),
 14: (4, F, 'Paragraf 2 dibuka dengan "Salah satu faktor penyebab dari permasalahan tersebut", jadi menguraikan penyebab permasalahan paragraf 1.'),
 15: (4, F, 'Paragraf ketiga dimulai dengan "Meskipun belis mengandung nilai-nilai yang positif, tantangannya...", yaitu dampak negatif meski maknanya baik seperti di paragraf kedua.'),
 16: (0, T, 'Cerita ditutup saat Bapak tiba dan Layur lega; penutup yang wajar: Bapak meminta maaf dan menceritakan penyebab terlambat. PERIKSA: pilihan C menyebut "putrinya", padahal jenis kelamin Layur tidak disebut.'),
 17: (2, T, 'Teks diakhiri dengan prospek yang bergantung pada evolusi inflasi, respons kebijakan, dan geopolitik, jadi kelanjutannya analisis hal itu. PERIKSA: pilihan C dan D hampir kembar (D menambah kata "global"); mohon dicek kunci resmi.'),
 18: (0, F, 'Tokoh utama berkata "izinkan aku tinggal di sini dan bersama kaummu menjaga tempat ini": ia akan bergabung dengan tetua melindungi hutan.'),
 19: (4, T, 'Kalimat penutup menawarkan jalan keluar (meluruskan pemahaman agar nilai tolong-menolong terjaga), yaitu solusi pelestarian. PERIKSA: pilihan E menyebut "seluruh wilayah Jawa", sedikit melebar dari teks.'),
 20: (0, F, '"Bahu-membahu" memperkuat makna kerja sama berbagai pihak untuk mencapai tujuan bersama.'),
 21: (4, F, 'Kalimat tersebut menawarkan jalan keluar konkret atas beban finansial belis, jadi menyimpulkan solusi.'),
 22: (2, F, 'Ledakan bondet melukai anak semata wayang; ini "titik balik yang amat disesali Bapak". Reaksinya terkejut dan menyesal, lalu ia berhenti membuat bondet.'),
 23: (1, F, 'Sindiran: turis membuat konten "ramah lingkungan" tetapi meninggalkan sampah, jadi hanya pencitraan.'),
 24: ([T, T, F], T, 'Pernyataan 1 dan 2 didukung data teks (sampah medis naik 30-50%; 96% paket berbungkus plastik tebal dan bubble wrap). Pernyataan 3 salah: kebakaran hutan tidak didukung data peringkat ke-2 penyumbang sampah laut. PERIKSA pernyataan 1: bergantung penafsiran kaitan data dengan klaim.'),
 25: ([T, F, F], F, 'Tokoh utama meminta tinggal menjaga hutan: sikap pedulinya sesuai perubahan pandangan (Benar). Ia tidak meninggalkan kewajiban (Salah), dan tidak berambisi memimpin proyek (Salah).'),
}
def bersih(s):
    s = re.sub(r'[ \t]+\n', '\n', s.replace(' ', ' ')); s = re.sub(r'\n[ \t]+', '\n', s)
    return re.sub(r'\n{3,}', '\n\n', s).strip()
def gambar(k, teks):
    for i, u in enumerate(k['imgs']):
        f = PETA_G[u]; dipakai.add(f); teks = teks.replace(f'[IMG{i}]', f'[gambar: @@{f}@@]')
    return teks
SUMBER_PETA = 'Pusat Asesmen Pendidikan, daya serap TKA SMA Bahasa Indonesia 2025/2026 (nasional)'
# ---- peta kompetensi dari hierarki-mentah.txt. Tiga tingkat: elemen = Kompetensi, kompetensi = Subkompetensi (subelemen = elemen, dilewati laporan).
baris = [l.strip() for l in open('hierarki-mentah.txt').read().split('\n') if l.strip()]
pct = lambda s: float(s.replace('%', '').strip())
el = sub = None; peta = {}; i = 0
while i < len(baris):
    b = baris[i]
    if re.fullmatch(r'\d\.', b): el = (baris[i + 1], pct(baris[i + 2])); i += 3; continue
    if b == '•':
        m = re.match(r'(.*)\((\d+)\)\s*$', baris[i + 1]); no = int(m.group(2))
        peta[no] = {'elemen': {'nama': el[0], 'nasional': el[1]}, 'subelemen': {'nama': el[0], 'nasional': el[1]}, 'kompetensi': {'nama': sub[0], 'nasional': sub[1]},
                    'indikator': {'nama': m.group(1).strip(), 'nomor': no, 'nasional': pct(baris[i + 2].split('\t')[0])}, 'sumber': SUMBER_PETA}
        i += 3; continue
    if i + 1 < len(baris) and re.fullmatch(r'[\d.]+%', baris[i + 1]) and el is not None and not b.startswith(('Nasional', 'Total', 'HIERARKI')):
        sub = (b, pct(baris[i + 1])); i += 2; continue
    i += 1
assert sorted(peta) == list(range(1, 26)), sorted(peta)
butir, tinjau, petaU = [], [], {}
for u in range(1, 26):
    o = data[u]; k = o['kartu'][0]; kunci, periksa, alasan = K[u]
    bagian = gambar(k, bersih(k['stem'])).rsplit('\n\n', 1)
    assert len(bagian) == 2, u
    prompt = bagian[0].strip() + '\n\n[pertanyaan]\n\n' + bagian[1].strip()
    if 'Kategori' in k['bentuk']:
        pern = [re.sub(r'^\|\s*|\s*\|$', '', r).split(' | ')[0].strip() for r in k['tabel'].split('\n')[1:]]
        assert len(pern) == 3 and len(kunci) == 3, u
        tipe = 'statement_grid'; opt = {'statements': pern, 'answer_labels': ['Benar', 'Salah'], 'statement_label': 'Pernyataan'}
        benar = {'answers': kunci, 'grading_mode': 'proportional'}; jawab = ['Benar' if a else 'Salah' for a in kunci]
    else:
        pil = [bersih(x['teks']) for x in k['opsi']]
        assert len(pil) == 5 and len(set(pil)) == 5, (u, pil)
        tipe = 'mcq_single'; opt = {'choices': pil}; benar = pil[kunci]; jawab = benar
    expl = alasan + (' [Kunci buatan Claude; PERIKSA.]' if periksa else ' [Kunci buatan Claude.]')
    butir.append({'type': tipe, 'prompt': prompt, 'options': opt, 'correct_answer': benar, 'weight': 1, 'sumber_pembuatan': 'manual', 'status_verifikasi': 'draf', 'explanation': expl})
    petaU[str(u)] = peta[o['nomor']]
    tinjau.append((u, o['nomor'], tipe, jawab, alasan, periksa, bagian[1].strip().split('\n')[0]))
json.dump(sorted(dipakai), open('gambar-dipakai.json', 'w'), indent=1)
json.dump({'format': 'tera/butir-impor@1', 'catatan': 'Try out TKA Bahasa Indonesia SMA, 25 contoh soal resmi Pusat Asesmen Pendidikan (daya serap TKA 2025/2026, Bahasa Indonesia SMA/SMK), urutan = urutan halaman daya serap. Kunci dibuat Claude (penalaran teks) dan WAJIB ditinjau guru; yang bertanda PERIKSA bergantung penafsiran.', 'butir': butir},
          open('butir-impor-tryout-sma-bin.json', 'w'), ensure_ascii=False, indent=1)
json.dump(petaU, open('peta-kompetensi.json', 'w'), ensure_ascii=False, indent=1)
json.dump({'catatan': 'Kunci dikerjakan Claude; situs tidak menampilkan kunci. Bertanda periksa = bergantung penafsiran.', 'kunci': {str(u): {'indikator': n, 'jenis': t, 'jawaban': j, 'alasan': a, 'periksa': p} for u, n, t, j, a, p, q in tinjau}}, open('kunci-buatan-claude.json', 'w'), ensure_ascii=False, indent=1)
md = ['# Tinjauan kunci: Try Out TKA Bahasa Indonesia SMA', '', 'Kunci dibuat Claude (situs sumber tidak menampilkan kunci), hasil penalaran teks. Mohon tinjau yang bertanda **PERIKSA**, idealnya oleh guru Bahasa Indonesia.', '', '| No | Indikator | Jenis | Pertanyaan | Kunci | Alasan | |', '|---|---|---|---|---|---|---|']
for u, n, t, j, a, p, q in sorted(tinjau, key=lambda x: (not x[5], x[0])):
    md.append(f"| {u} | {n} | {t} | {q[:70].replace('|', '/')} | {', '.join(j) if isinstance(j, list) else j} | {a.replace('|', '/')} | {'**PERIKSA**' if p else ''} |")
open('tinjauan-kunci.md', 'w').write('\n'.join(md) + '\n')
print('butir', len(butir), 'periksa', sum(1 for x in tinjau if x[5]), 'gambar', len(dipakai))
