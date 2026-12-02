# Menyusun butir try out TKA Sejarah SMA dari soal-mentah.json (halaman daya serap, kode ASEJP). Tanpa gambar.
#   python3 docs/tryout-tka-sma-sejarah/bangun.py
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
 1: (4, F, 'Sejarah sinkronik mengkaji berbagai aspek (sosial, politik, ekonomi) dalam satu masa; sejarah diakronik menelusuri perubahan dari waktu ke waktu.'),
 2: (4, F, 'Herodotus memandang sejarah bergerak seperti lingkaran: peristiwa berlangsung dan berulang dalam kehidupan manusia.'),
 3: (4, F, 'Naskah pidato adalah sumber primer (pandangan langsung pelaku); buku tahun 2015 adalah sumber sekunder yang berisi tafsiran retrospektif.'),
 4: ([1, 2, 3], T, 'Mataram bercorak agraris dan pesisir mengalami kemunduran setelah penghancuran Surabaya (B, C); Makassar menguat sebagai pusat rempah Indonesia Timur (D). A dan E (Mataram menjadi pusat pelayaran) tidak sesuai sifat agraris Mataram. PERIKSA.'),
 5: (0, F, 'Sebelum Sumpah Pemuda perjuangan bersifat kedaerahan; sesudahnya tumbuh kesadaran sebagai satu bangsa.'),
 6: ([0, 1, 2], F, 'Jatuhnya Malaka membuat pedagang India dan Arab berpindah ke Banten (A), lada menarik pedagang (B), dan pedagang dari timur datang (C). D dan E tidak sesuai teks.'),
 7: ([0, 2, 4], F, 'Demak makmur dari pertanian beras (A), komoditas ekspor (C), dan letaknya sebagai penghubung timur-barat (E). B dan D tidak didukung teks.'),
 8: (4, F, 'Batu nisan Sultan Malik al-Saleh di Samudra Pasai berasal dari Gujarat, bukti utama teori Gujarat.'),
 9: ([T, T, F], F, 'Wayang diubah menjadi bentuk dekoratif dan tembang Jawa dipakai untuk dakwah (Tepat). Tari Sanghyang adalah tradisi Hindu-Bali, bukan jejak budaya Islam (Tidak Tepat).'),
 10: ([0, 2, 4], F, 'Gowa-Tallo menang: menguasai jalur rempah Indonesia Timur dan pelayaran Sulawesi Selatan (A, C), dan pengaruh Bone melemah (E). B dan D berlawanan dengan hasil perang.'),
 11: (4, F, 'Relief Karmawibhangga panel 65 menggambarkan sawah padi yang diganggu tikus.'),
 12: (3, F, 'Tujuan utama Belanda datang ke Nusantara adalah mencari sumber rempah-rempah.'),
 13: (1, F, 'Jalur Spanyol: Eropa, Atlantik, Amerika, Pasifik, Filipina, Maluku.'),
 14: (4, F, 'Jatuhnya Konstantinopel ke Turki Usmani (1453) menutup jalur dagang lama dan mendorong bangsa Eropa mencari rempah langsung.'),
 15: ([T, F, T], T, 'Sumpah Palapa bertujuan menyatukan Nusantara (Tepat); fokusnya wilayah kepulauan, bukan daratan (Tidak Tepat). PERIKSA: pernyataan 3 ("mencerminkan luhur cita-cita") bersifat penilaian.'),
 16: (4, T, 'Ilustrasi hukuman poenale sanctie menunjukkan penindasan yang menimbulkan ketakutan. PERIKSA: A, B, dan D juga dapat dipertahankan.'),
 17: ([F, T, F], T, 'Rakyat Maluku melawan terbuka secara militer di darat dan laut (Benar); perjanjian monopoli berarti tunduk, bukan strategi melawan (Salah). PERIKSA: pernyataan 1 (kerja sama dengan Papua, Jawa, Sumatra) tidak lazim dibahas buku teks.'),
 18: ([0, 3, 4], F, 'Gagasan pendidikan sebagai alat membangun bangsa (A), penyebaran informasi benar lewat media (D), dan persatuan di tengah keberagaman (E) relevan. B dan C bertentangan dengan gagasannya.'),
 19: ([0, 1, 3], F, 'Semangat Hatta: koperasi digital (A), diplomasi (B), ekonomi kerakyatan dan literasi keuangan (D). C dan E bertentangan.'),
 20: ([2, 3, 4], F, 'Nilai ekonomi kerakyatan: koperasi pekerja (C), kewirausahaan komunitas (D), kolaborasi UMKM-koperasi (E). A dan B bertentangan.'),
 21: (1, F, 'Perlawanan rakyat Aceh dipicu seikerei (membungkuk ke arah matahari terbit) yang bertentangan dengan keyakinan.'),
 22: (0, T, 'Pilihan yang paling umum: penderitaan rakyat akibat tindakan militer Jepang. PERIKSA: sejarahnya terkait kewajiban seikerei dan penyerahan padi, tetapi tidak ada pilihan itu.'),
 23: ([T, T, F], T, 'Ekonomi untuk kepentingan militer dan tiga pemerintahan militer sesuai fakta; pernyataan 3 menyalahartikan tujuan eksploitasi (bukan peperangan itu sendiri). PERIKSA.'),
 24: ([T, T, F], F, 'Supersemar dan pembubaran PKI menjadi titik awal Orde Baru; "Dewan Jenderal" bukan penetapan Soekarno.'),
 25: ([T, F, T], F, 'Supersemar memberi keleluasaan menahan menteri dan membubarkan PKI; Soeharto tidak langsung menjadi presiden (diangkat MPRS 1967-1968).'),
 26: ([0, 1, 2], F, 'Sekber Golkar, penggabungan partai Islam menjadi PPP dan non-Islam menjadi PDI (penyederhanaan partai 1973). D dan E tidak termasuk.'),
 27: ([0, 1, 2], F, 'Perjuangan fisik menghadapi Belanda: 10 November, Pertempuran 5 Hari Semarang, Serangan Umum 1 Maret. D dan E adalah pemberontakan dalam negeri.'),
 28: (2, F, 'Respons strategis: PDRI, gerilya Soedirman, dan diplomasi.'),
 29: ([T, F, T], F, 'Tabel menunjukkan defisit anggaran naik, Rencana Sumitro tidak menguntungkan seluruh lapisan (Tidak Sesuai), dan Gerakan Benteng kurang efektif.'),
 30: (2, F, 'Kutipan: citra internasional naik tetapi biaya besar memperparah krisis ekonomi.'),
}
def gambar(k, teks):
    for i, u in enumerate(k['imgs']):
        f = PETA_G[u]; dipakai.add(f); teks = teks.replace(f'[IMG{i}]', f'[gambar: @@{f}@@]')
    return teks
def bersih(s):
    s = re.sub(r'[ \t]+\n', '\n', s.replace(' ', ' ')); s = re.sub(r'\n[ \t]+', '\n', s)
    return re.sub(r'\n{3,}', '\n\n', s).strip()
SUMBER_PETA = 'Pusat Asesmen Pendidikan, daya serap TKA SMA Sejarah 2025/2026 (nasional)'
baris = [l.strip() for l in open('hierarki-mentah.txt').read().split('\n') if l.strip()]
pct = lambda s: float(s.replace('%', '').strip())
el = sub = kom = None; peta = {}; i = 0
while i < len(baris):
    b = baris[i]
    if re.fullmatch(r'\d\.', b): el = (baris[i + 1], pct(baris[i + 2])); i += 3; continue
    if b == '•':
        m = re.match(r'(.*)\((\d+)\)\s*$', baris[i + 1]); nm = m.group(1).strip(); no = int(m.group(2))
        peta[no] = {'elemen': {'nama': el[0], 'nasional': el[1]}, 'subelemen': {'nama': sub[0], 'nasional': sub[1]},
                    'kompetensi': {'nama': kom[0], 'nasional': kom[1]}, 'indikator': {'nama': nm, 'nomor': no, 'nasional': pct(baris[i + 2].split('\t')[0])}, 'sumber': SUMBER_PETA}
        i += 3; continue
    if b.startswith('Kemampuan'): kom = (b, pct(baris[i + 1])); i += 2; continue
    if i + 1 < len(baris) and re.fullmatch(r'[\d.]+%', baris[i + 1]) and el is not None and not b.startswith(('Nasional', 'Total', 'HIERARKI')):
        sub = (b, pct(baris[i + 1])); i += 2; continue
    i += 1
assert sorted(peta) == list(range(1, 31)), sorted(peta)
butir, tinjau, petaU = [], [], {}
for u in range(1, 31):
    o = data[u]; k = o['kartu'][0]; kunci, periksa, alasan = K[u]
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
json.dump({'format': 'tera/butir-impor@1', 'catatan': 'Try out TKA Sejarah SMA, 30 contoh soal resmi Pusat Asesmen Pendidikan (daya serap TKA 2025/2026, Sejarah SMA/SMK), urutan = urutan halaman daya serap. Kunci buatan Claude, perlu ditinjau guru Sejarah.', 'butir': butir},
          open('butir-impor-tryout-sma-sejarah.json', 'w'), ensure_ascii=False, indent=1)
json.dump(petaU, open('peta-kompetensi.json', 'w'), ensure_ascii=False, indent=1)
json.dump({'catatan': 'Kunci dikerjakan Claude; situs tidak menampilkan kunci.', 'kunci': {str(u): {'indikator': n, 'jenis': t, 'jawaban': j, 'alasan': a, 'periksa': p} for u, n, t, j, a, p, q in tinjau}}, open('kunci-buatan-claude.json', 'w'), ensure_ascii=False, indent=1)
md = ['# Tinjauan kunci: Try Out TKA Sejarah SMA', '', 'Kunci dibuat Claude (situs sumber tidak menampilkan kunci), hasil penalaran dan pengetahuan sejarah. Mohon tinjau yang bertanda **PERIKSA**, idealnya oleh guru Sejarah.', '', '| No | Indikator | Jenis | Pertanyaan | Kunci | Alasan | |', '|---|---|---|---|---|---|---|']
for u, n, t, j, a, p, q in sorted(tinjau, key=lambda x: (not x[5], x[0])):
    md.append(f"| {u} | {n} | {t} | {q[:70].replace('|', '/')} | {', '.join(j) if isinstance(j, list) else j} | {a.replace('|', '/')} | {'**PERIKSA**' if p else ''} |")
open('tinjauan-kunci.md', 'w').write('\n'.join(md) + '\n')
print('butir', len(butir), 'periksa', sum(1 for x in tinjau if x[5]))
