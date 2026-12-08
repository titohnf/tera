# Menyusun butir try out TKA Bahasa Jepang SMA dari soal-mentah.json (halaman daya serap, kode AJEPP).
#   python3 docs/tryout-tka-sma-jepang/bangun.py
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
 1: (2, F, 'Eiko membalas sapaan Chiyo (こんにちは) sebelum menjawab kabar: こんにちは.'),
 2: (4, F, 'Gambar: siswi memegang bendera merah putih; kalimat: Sari berasal dari ... (〜から きました) → インドネシア.'),
 3: (3, F, 'Gambar: anak tidur larut malam (jam 02.30), ibu mengucapkan selamat tidur → おやすみなさい.'),
 4: ([0, 3], F, 'Teks: Yuki dan Tania sering berbelanja (kaimono) dan kadang memasak bersama (ryouri). Pilihan Yuki berbelanja (A) dan Tania memasak (D) sesuai; piano dan karate hanya kesukaan (B dan C tidak sesuai pasangannya).'),
 5: (0, F, 'Bentuk-て untuk menggabungkan dua sifat: ちいさくて せまい (い-adjektiva: い → くて).'),
 6: ([0, 2, 3], T, 'Mainichi sakkaa o shimasu → setiap hari berolahraga (A), sering bermain sepak bola (C), supootsu ga suki → berminat olahraga (D). Badminton dua kali seminggu (isshuukan ni nikai), bukan sekali (B salah). PERIKSA: C dapat dinilai "sering" sama dengan "setiap hari".'),
 7: (3, F, 'Gambar ruangan: ada sofa, TV, jendela bertirai. Sofa あります (D) benar; tidak ada kipas, ruangan tidak tampak kotor/tua, TV ada sehingga C salah.'),
 8: (0, F, 'Hobi ayah: mendengarkan musik (おんがくを きく); ayah menyukai musik.'),
 9: ([1, 3], F, 'Ibu selalu membuat makanan lezat (B benar); adik 4 tahun tidak membantu (D). Asatte = lusa = 15 Mei, jadi hari ini 13 Mei (A salah); ayah suka bunga (C salah).'),
 10: ([0, 1], F, 'Pada kalender Mei 2025, キャンプ pada tanggal 9 (Jumat, きんようび) dan 10 (Sabtu, どようび).'),
 11: ([1, 3], F, 'Kaneko: 18.30 mandi, 19.00 makan malam (B benar), 20.00 belajar, 21.30 susu dan gosok gigi, 22.00 tidur (D benar). A (6 tepat) dan C (9 tepat) tidak cocok dengan 6.30 dan 9.30.'),
 12: (3, F, 'Tabel jadwal: raket bulu tangkis ada di kolom 土 (Sabtu): どようび.'),
 13: (4, T, 'Tabel: かいもの di kolom 日 mulai baris 11.00; dari pilihan yang ada hanya E (11〜13) yang berawal 11.00. PERIKSA: blok pada gambar tampak berakhir pada 14.00; kunci E mengikuti pilihan terdekat.'),
 14: ([1, 2], F, 'Pengumuman: テスト 2 Juni 〜 13 Juni (C benar); やすみ 30 Juni 〜 16 Juli (B benar, さんじゅうにち = tanggal 30).'),
 15: (1, F, 'Asatte (lusa) = 15 Mei, jadi hari ini 13 Mei dan kemarin (きのう) adalah 12: じゅうににちでした (lampau).'),
 16: ([T, F, T], F, 'きょう = いつか (tanggal 5, Senin). Kemarin (4 Mei) Minggu: Benar. Lusa (7 Mei) Rabu, bukan Jumat: Salah. Kemarin lusa (3 Mei) みっか: Benar.'),
 17: ([T, F, T], F, 'Hari ini Sabtu. Kemarin (Jumat) Hikari nonton film di bioskop: Benar. Sabtu ia amari (jarang) makan siang di mal, bukan selalu: Salah. Besok (Minggu) berenang di laut: Benar.'),
 18: (2, F, 'Pertanyaan lampau (みましたか), dijawab lampau afirmatif: みました.'),
 19: ([1, 2, 3], F, 'Pengumuman: minggu depan Senin ujian dimulai (B, D benar); minggu ini Kamis dan Jumat libur (C benar). A salah (bukan Kamis).'),
 20: ([0, 2, 3], F, 'Nihongo: Senin 13.00 dan Rabu 10.00; Suugaku: Senin 15.00 dan Selasa 10.00. A (keduanya Senin), C (Nihongo Rabu pagi), D (dua kali seminggu) benar; B salah (Senin sore).'),
 21: ([0, 1, 3], F, 'じゅうねんせい = kelas 10 (SMA) (A); tiga bersaudara: penulis, kakak, adik (B); ayah dan ibu sama-sama dokter (D). C salah.'),
 22: (3, F, 'Pengumuman: pertandingan 17–20 Juni (4 hari), wisuda 24 Juni, libur 25 Juni–14 Juli. Upacara kelulusan sebelum libur (D).'),
 23: ([0, 3], F, 'Denah: baris depan Nanako, Kenta, Shinosuke; baris belakang Masao, Kazama, Yoshinaga. Kenta di depan Kazama (A); Nanako di depan Masao (D). B dan C salah.'),
 24: ([T, T, F], T, 'Dialog: pelajaran sejarah jam 10 sampai 12 (2 jam): Benar; hari ini dan lusa (dua kali): Benar; besok tidak ada: Salah. PERIKSA: "dua kali seminggu" ditafsirkan dari "hari ini dan lusa".'),
 25: ([F, T, F], F, 'Tabel: Maya hadir Minggu, Rabu, Jumat (bukan いつも): Salah. Rama hanya Minggu (あまり): Benar. Mira setiap hari (いつも, bukan ときどき): Salah.'),
 26: ([0, 1], F, 'Jadwal: Musik 13.00–14.30 mata pelajaran terakhir (A); Geografi 09.30–11.30 = 2 jam (B). Matematika mulai 12.30 (C salah); olahraga pelajaran pertama (D salah).'),
 27: ([1, 2], T, 'Yukiko yang menulis surat kepada Dina (A salah). Ia bersekolah Senin sampai Jumat = 5 hari, itsukakan (B benar); ia suka menonton film setiap Sabtu (C benar). Sekolah Yukiko Senin–Jumat, bukan sampai Minggu (D salah). PERIKSA: B bergantung pada pemahaman itsukakan = lima hari.'),
 28: (4, F, 'Tabel Taro: 6 bangun, 7 sarapan, 8 sekolah, 12 makan siang, 3 pulang, 10 tidur. ろくじに おきます → はちじに がっこうへ いきます urut dan tepat.'),
 29: (3, T, 'Urutan Kaneko: mandi, makan malam, belajar, susu, tidur. Hanya D (belajar lalu susu) berurutan langsung. PERIKSA: B (makan malam lalu tidur) dan C (mandi lalu belajar) juga berurutan walau melewati kegiatan.'),
 30: (2, F, 'Urutan Jepang: わたしは まいにち ７じに べんきょう します (subjek は, keterangan waktu 〜に, objek, kata kerja).'),
}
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
SUMBER_PETA = 'Pusat Asesmen Pendidikan, daya serap TKA SMA Bahasa Jepang 2025/2026 (nasional)'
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
json.dump({'format': 'tera/butir-impor@1', 'catatan': 'Try out TKA Bahasa Jepang SMA, 30 contoh soal resmi Pusat Asesmen Pendidikan (daya serap TKA 2025/2026, Bahasa Jepang SMA/SMK), urutan = urutan halaman daya serap. Kunci buatan Claude, perlu ditinjau penutur/guru Bahasa Jepang.', 'butir': butir},
          open('butir-impor-tryout-sma-jepang.json', 'w'), ensure_ascii=False, indent=1)
json.dump(petaU, open('peta-kompetensi.json', 'w'), ensure_ascii=False, indent=1)
json.dump({'catatan': 'Kunci dikerjakan Claude; situs tidak menampilkan kunci.', 'kunci': {str(u): {'indikator': n, 'jenis': t, 'jawaban': j, 'alasan': a, 'periksa': p} for u, n, t, j, a, p, q in tinjau}}, open('kunci-buatan-claude.json', 'w'), ensure_ascii=False, indent=1)
md = ['# Tinjauan kunci: Try Out TKA Bahasa Jepang SMA', '', 'Kunci dibuat Claude (situs sumber tidak menampilkan kunci), hasil penalaran. Mohon tinjau yang bertanda **PERIKSA**, idealnya oleh penutur/guru Bahasa Jepang.', '', '| No | Indikator | Jenis | Pertanyaan | Kunci | Alasan | |', '|---|---|---|---|---|---|---|']
for u, n, t, j, a, p, q in sorted(tinjau, key=lambda x: (not x[5], x[0])):
    md.append(f"| {u} | {n} | {t} | {q[:70].replace('|', '/')} | {', '.join(j) if isinstance(j, list) else j} | {a.replace('|', '/')} | {'**PERIKSA**' if p else ''} |")
open('tinjauan-kunci.md', 'w').write('\n'.join(md) + '\n')
print('butir', len(butir), 'periksa', sum(1 for x in tinjau if x[5]), 'gambar', len(dipakai))
