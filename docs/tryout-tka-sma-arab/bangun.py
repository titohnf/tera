# Menyusun butir try out TKA Bahasa Arab SMA dari soal-mentah.json (halaman daya serap, kode AARBP).
#   python3 docs/tryout-tka-sma-arab/bangun.py
# Urutan soal = urutan halaman Kementerian (mengikuti hierarki). Nomor indikator disimpan di peta kompetensi.
# Teks soal apa adanya dari situs. Kunci dibuat Claude; situs tidak menampilkan kunci.
import json, re, os, hashlib
os.chdir(os.path.dirname(os.path.abspath(__file__)))
data = {o['urutan']: o for o in json.load(open('soal-mentah.json'))}
T, F = True, False
PETA_G = {l.split()[0]: l.split()[1] for l in open('peta-gambar-sumber.txt') if l.strip()}
dipakai = set()
_h = {}
for _f in sorted(set(PETA_G.values())):   # gambar kembar (isi sama) dipetakan ke satu berkas
    _h.setdefault(hashlib.sha1(open('gambar/' + _f, 'rb').read()).hexdigest(), _f)
_asli = {f: hashlib.sha1(open('gambar/' + f, 'rb').read()).hexdigest() for f in set(PETA_G.values())}
def KANON(f): return _h[_asli[f]] if f else None
# urutan: (idx 0-based | daftar idx untuk MCMA | grid [bool] untuk Benar/Salah, periksa, alasan)
K = {
 1: (2, T, 'Sinonim أَصْدِقَائِي (teman-temanku) adalah أَصْحَابِي. PERIKSA: garis bawah pada soal asli tidak terbawa ekstraksi; kata bergaris bawah diduga أَصْدِقَائِي (kalimat juga memuat الْمُعَلِّم yang bersinonim dengan أُسْتَاذِي).'),
 2: (4, F, 'الطَّاوِلَة (meja) bersinonim dengan مَكْتَب (meja tulis). Kata bergaris bawah diduga الطَّاوِلَة.'),
 3: (2, T, 'Kata bergaris bawah diduga قَرِيبَة (dekat); antonimnya بَعِيدَة (jauh). PERIKSA: garis bawah tidak terbawa ekstraksi.'),
 4: (4, F, 'قِرَاءَة = membaca. Kata bergaris bawah diduga قِرَاءَةَ.'),
 5: (2, F, 'يَشْتَرِي = membeli. Kata bergaris bawah diduga يَشْتَرِي.'),
 6: (1, F, 'قِصَّةً حَزِينَةً = cerita yang sedih (tarkib washfi: benda + sifat).'),
 7: ([0, 1, 2], F, 'Makan siang (الغداء): nasi (الرز), ikan (السمك), salad (السلطة). Daging untuk makan malam (D salah).'),
 8: ([T, F, T], F, 'Ibu Maryam mengajar kelas 11 (Benar); bekerja Senin sampai Jumat, bukan setiap hari (Salah); mengajar siswi (Benar).'),
 9: (2, F, 'Pelajaran dimulai pukul delapan (السَّاعَةِ الثَّامِنَةِ).'),
 10: (1, F, 'Suad tergesa-gesa karena terlambat (تَأَخَّرْتُ).'),
 11: ([0, 2], T, 'Gambar dan teks: buku (كتب) dan meja (طاولات) ada di perpustakaan; kipas angin tidak ada. PERIKSA: غرفة (ruangan) disebut dalam teks sebagai ruang guru, bukan benda di perpustakaan.'),
 12: ([T, T, F], T, 'Urutan baku: fi\'il - fa\'il - maf\'ul - keterangan waktu (1 benar). Susunan 2 (mubtada\' lalu fi\'il) juga gramatikal. Susunan 3 (maf\'ul mendahului fa\'il) tidak baku. PERIKSA: pilihan 2 dan 3 bergantung kebijakan kunci.'),
 13: ([F, F, T], F, 'Susunan benar: يَزُورُ يَزِيدُ بَيْتَ جَدِّهِ يَوْمَ الْأَحَدِ. Susunan 1 dan 2 tidak gramatikal/berantakan.'),
 14: (0, F, 'يُنَظِّفُ الْعَامِلُ الْحَدِيقَةَ كُلَّ صَبَاحٍ (fi\'il - fa\'il - maf\'ul - keterangan).'),
 15: ([F, T, T], T, 'Susunan 1 mengubah makna (perawat memeriksa dokter): Salah. Susunan 2 (dokter memeriksa pasien dan perawat membantunya) dan 3 sama-sama gramatikal dan bermakna: Benar. PERIKSA: bisa dinilai hanya 3 yang benar.'),
 16: ([F, T, T], T, 'Susunan 1 tidak gramatikal: Salah. Susunan 2 (fi\'il dahulu) dan 3 (mubtada\' dahulu) sama-sama gramatikal: Benar. PERIKSA: bisa dinilai hanya 2 yang benar.'),
 17: (2, T, 'Urutan logis: ٢ (ibuku dokter) - ١ (ia bekerja di rumah sakit umum) - ٣ (karena ia pegawai negeri di sana). Pilihan angka disusun terbalik (dibaca dari kanan): urutan ٢-١-٣ ditulis ٣-١-٢. PERIKSA: arah baca angka.'),
 18: (0, T, 'Urutan logis: ٢ (suka sepak bola) - ٣ (bermain tiap Jumat) - ١ (karena mengajarkan kerja sama). Ditulis terbalik: ١-٣-٢. PERIKSA: arah baca angka.'),
 19: (3, T, 'Urutan logis: ٣ (Fadil insinyur) - ١ (ia membangun gedung dan jembatan) - ٢ (untuk kepentingan umum). Ditulis terbalik: ٢-١-٣. PERIKSA: arah baca angka.'),
 20: (4, T, 'Urutan logis: ٣ (pergi ke perpustakaan) - ٢ (membaca nama buku di rak) - ١ (meminjam buku sains). Ditulis terbalik: ١-٢-٣. PERIKSA: arah baca angka.'),
 21: (2, F, 'Guru memerintah Ahmad (Hai Ahmad, ... jendela): fi\'il amr, اِغْلِقْ.'),
 22: ([0, 3], F, 'Fatimah menolong suaminya di toko (A); ayah Ja\'far memiliki toko di pasar (D). B dan C tidak ada dalam teks.'),
 23: ([F, F, T], F, 'Fatimah menyikat gigi dan membaca cerita: tidak membaca koran, tidak mencuci piring; peduli kebersihan (menyikat gigi): Benar.'),
 24: (1, F, 'Dibeli: ikan, daging, ayam, gula, teh, kopi = 6 jenis.'),
 25: (3, T, 'Dialog tentang cita-cita Maryam menjadi dokter: مِهْنَةُ مَرْيَمَ فِي الْمُسْتَقْبَلِ. PERIKSA: A juga dibicarakan (peran dokter bagi masyarakat).'),
 26: (1, F, 'Makanan: roti, nasi, makaroni = 3 jenis (خُبْزٌ وَرُزٌّ وَمَكْرُونَةٌ).'),
 27: ([0, 3], F, 'Ibu dan anak membersihkan halaman bersama: tolong-menolong (المساعدة) dan kerja sama (التعاون).'),
 28: ([T, T, F], T, 'Lingkungan bersih membantu kesehatan (Benar); pohon memberi udara bersih (Benar); dialog tidak menyatakan kebersihan sekolah tanggung jawab siswa (Salah). PERIKSA: butir 3 dapat dinilai Benar.'),
 29: ([0, 2], F, 'Khalid memilih pantai karena pantai aman (A) dan gunung berbahaya (ada peringatan longsor) (C).'),
 30: (4, T, 'Teks menceritakan keseharian Muhammad sebagai dokter di rumah sakit: حَيَاةُ الطَّبِيبِ اليَوْمِيَّةُ. PERIKSA: pilihan C dan D juga dekat.'),
}
BERGARIS = {1: 'أَصْدِقَائِيْ', 2: 'الطَّاوِلَةِ', 3: 'قَرِيْبَةٌ', 4: 'قِرَاءَةَ', 5: 'يَشْتَرِي'}   # garis bawah tidak terbawa ekstraksi; kata diduga
def gambar(k, teks):
    for i, u in enumerate(k['imgs']):
        f = KANON(PETA_G.get(u))
        teks = teks.replace(f'[IMG{i}]', f'[gambar: @@{f}@@]' if f else '')
        if f: dipakai.add(f)
    return teks
def bersih(s):
    s = s.replace('\r', '').replace('\xa0', ' ')
    s = re.sub(r'[ \t]+\n', '\n', s); s = re.sub(r'\n[ \t]+', '\n', s)
    s = re.sub(r'\n{3,}', '\n\n', s).strip()
    return re.sub(r'(?m)^Ilustrasi: .*\n?', lambda m: '', s).strip() if False else s
SUMBER_PETA = 'Pusat Asesmen Pendidikan, daya serap TKA SMA Bahasa Arab 2025/2026 (nasional)'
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
    o = data[u]; k = o['kartu'][0]; kunci, periksa, alasan = K[u]
    teks = gambar(k, bersih(k['stem']))
    bagian = teks.rsplit('\n\n', 1)
    if len(bagian) == 2 and (bagian[1].startswith(('(', '۱)')) ) and '\n\n' in bagian[0]:   # petunjuk Indonesia/daftar kalimat di akhir: pertanyaan = dua paragraf terakhir
        a0, a1 = bagian[0].rsplit('\n\n', 1); bagian = [a0, a1 + '\n\n' + bagian[1]]
    if u in BERGARIS: bagian[-1] = bagian[-1].strip() + '\n(Kata yang bergaris bawah: ' + BERGARIS[u] + ')'
    prompt = (bagian[0].strip() + '\n\n[pertanyaan]\n\n' + bagian[1].strip()) if len(bagian) == 2 else teks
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
            if not x['teks'].strip() and not x['imgs']: continue   # pilihan E kosong (4 pilihan)
            bagian_p = []
            t = x['teks'].split('[IMG')[0].strip()
            if t: bagian_p.append(bersih(t))
            for im in x['imgs']:
                f = KANON(PETA_G[im]); dipakai.add(f); bagian_p.append(f'[gambar: @@{f}@@]')
            pil.append('\n'.join(bagian_p))
        assert len(pil) in (4, 5) and len(set(pil)) == len(pil), (u, pil)
        opt = {'choices': pil}
        if 'MCMA' in bentuk:
            tipe = 'mcq_multi'; benar = [pil[j] for j in kunci]; jawab = benar
        else:
            tipe = 'mcq_single'; benar = pil[kunci]; jawab = benar
    expl = alasan + (' [Kunci buatan Claude; PERIKSA.]' if periksa else ' [Kunci buatan Claude.]')
    butir.append({'type': tipe, 'prompt': prompt, 'options': opt, 'correct_answer': benar, 'weight': 1, 'sumber_pembuatan': 'manual', 'status_verifikasi': 'draf', 'explanation': expl})
    petaU[str(u)] = peta[o['nomor']]
    tinjau.append((u, o['nomor'], tipe, jawab, alasan, periksa, (bagian[-1].strip().split('\n')[0])))
json.dump(sorted(dipakai), open('gambar-dipakai.json', 'w'), indent=1)
json.dump({'format': 'tera/butir-impor@1', 'catatan': 'Try out TKA Bahasa Arab SMA, 30 contoh soal resmi Pusat Asesmen Pendidikan (daya serap TKA 2025/2026, Bahasa Arab SMA/SMK), urutan = urutan halaman daya serap. Kunci buatan Claude, perlu ditinjau guru Bahasa Arab.', 'butir': butir},
          open('butir-impor-tryout-sma-arab.json', 'w'), ensure_ascii=False, indent=1)
json.dump(petaU, open('peta-kompetensi.json', 'w'), ensure_ascii=False, indent=1)
json.dump({'catatan': 'Kunci dikerjakan Claude; situs tidak menampilkan kunci.', 'kunci': {str(u): {'indikator': n, 'jenis': t, 'jawaban': j, 'alasan': a, 'periksa': p} for u, n, t, j, a, p, q in tinjau}}, open('kunci-buatan-claude.json', 'w'), ensure_ascii=False, indent=1)
md = ['# Tinjauan kunci: Try Out TKA Bahasa Arab SMA', '', 'Kunci dibuat Claude (situs sumber tidak menampilkan kunci), hasil penalaran. Mohon tinjau yang bertanda **PERIKSA**, idealnya oleh guru Bahasa Arab.', '', '| No | Indikator | Jenis | Pertanyaan | Kunci | Alasan | |', '|---|---|---|---|---|---|---|']
for u, n, t, j, a, p, q in sorted(tinjau, key=lambda x: (not x[5], x[0])):
    md.append(f"| {u} | {n} | {t} | {q[:70].replace('|', '/')} | {', '.join(j) if isinstance(j, list) else j} | {a.replace('|', '/')} | {'**PERIKSA**' if p else ''} |")
open('tinjauan-kunci.md', 'w').write('\n'.join(md) + '\n')
print('butir', len(butir), 'periksa', sum(1 for x in tinjau if x[5]), 'gambar', len(dipakai))
