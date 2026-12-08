# Menyusun butir try out TKA Bahasa Korea SMA dari soal-mentah.json (halaman daya serap, kode AKORP).
#   python3 docs/tryout-tka-sma-korea/bangun.py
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
 1: (4, T, 'Gambar: dua perempuan saling melambai bertemu: sapaan 안녕하세요. PERIKSA: melambai juga dapat berarti perpisahan (안녕히 가세요).'),
 2: ([0, 2], F, 'Karina sekretaris di perusahaan sepeda (A); Arashi guru (C). B dan D salah.'),
 3: ([T, F, T], F, 'Kartu nama: alamat 서울시 망우동 7-1 (O), usia tidak ada (X), nomor telepon 02-123-4567 (O).'),
 4: ([0, 2], F, 'Kalender: tanggal 15 bertemu teman (A); tanggal 18 pesta ulang tahun kakak perempuan (C). Film tanggal 4 dan ujian matematika tanggal 25.'),
 5: (3, F, 'Teks: 게스트하우스에서 묵었어요 (menginap di guest house).'),
 6: (2, T, 'Teks menyebut kebiasaan: biasanya bersepeda di taman (공원에서 자전거를 타요). PERIKSA: pilihan lain tidak tertulis tegas; kunci C adalah fakta tersurat.'),
 7: (3, F, 'Gambar: kulkas ₩300.000 = 삼십만원.'),
 8: (3, F, 'Kalimat: 학교에서 한국어 ___ 공부합니다: objek langsung memakai partikel 를.'),
 9: (1, F, 'Teks: 서울에서 혼자 살아요: tinggal di Seoul.'),
 10: ([4], T, 'Gambar: buku berada di dalam tas (가방 안에). PERIKSA: soal bertipe pilihan ganda kompleks, tetapi hanya 안 yang jelas sesuai gambar.'),
 11: ([F, T, T], F, 'Gambar: Nabil 28 tahun (pernyataan 27: X); Bayu 29 (O); Yujin 20 = 스무살 (O).'),
 12: (2, F, 'Jadwal: 역사 (sejarah) pada hari Rabu (수요일).'),
 13: (0, F, 'Kartu nama: Won은행 (bank): bekerja di bank.'),
 14: ([F, F, T], F, 'Kalender: film tanggal 4, hari ini tanggal 2 (besok bukan: X); ulang tahun kakak tanggal 18 (bukan 17: X); ujian bahasa Inggris tanggal 26 (Jumat: O).'),
 15: ([T, T, F], F, 'Gambar hari Minggu: sepak bola (O); bertemu teman pada jam 3 (jam menunjuk pukul 3) (O); jam 7 adalah makan malam, bukan mengerjakan PR (X).'),
 16: ([1, 2, 3], F, 'Grafik: sarapan 11 siswa, tidak sarapan 19 siswa, total 30. B, C, D benar; A (40) salah.'),
 17: (3, F, 'Menu: 떡볶이 ₩2.500 dan 라면 ₩2.500 sama harganya.'),
 18: (4, F, 'Tiket bus 안동 08:00 → 함창 10:15, ₩8.000, 2025-05-03: E benar.'),
 19: ([0, 2], F, 'Peta: supermarket di seberang taman (A); kantor pos di samping rumah sakit (C). Salon ada di seberang rumah sakit (D salah).'),
 20: ([0, 2], F, 'Subin ada janji Sabtu (A); Youngsu ingin pergi ke taman bersama (C). Hari Minggu belum pasti (B salah); Subin bertemu teman pada pesta Sabtu (D salah).'),
 21: (3, F, 'Dialog: harga diskon 20.000 won, ditawar menjadi 15.000 won, pembeli membeli satu rok seharga 15.000 won.'),
 22: (3, T, 'Teks: Minsu suka foto dan akan ke Swiss pada akhir tahun; ia akan membawa kamera. PERIKSA: "membawa kamera" merupakan inferensi.'),
 23: ([2, 3], T, 'ㄷ (내일 + lampau) dan ㄹ (지금 + lampau) tidak sesuai kala. ㄱ benar. PERIKSA: ㄴ (매주 + 볼 거예요) bisa dinilai salah.'),
 24: ([F, T, T], F, '가볍다 → 가벼워요 (bukan 가벼어요): X; 어렵다 lampau 어려웠어요: O; 맵다 → 매워요: O.'),
 25: (0, F, 'Jadwal: 생물 dan 화학 sama-sama hari Senin (A benar). Olahraga hari Selasa pagi, Rabu ada sejarah, Selasa ada 체육 dan 음악, Jumat ada 영어 dan 국어.'),
 26: (2, F, 'Teks: 해변에 가서 코코넛을 마시고 일몰도 봤어요: setelah ke pantai melihat matahari terbenam.'),
 27: (4, F, 'Pengumuman klub membaca buku: hobi 독서.'),
 28: (3, F, 'Urutan: 2 (kakak suka bersepeda) - 4 (jadi tiap akhir pekan bersepeda dengan teman) - 1 (tetapi akhir pekan ini hujan sehingga tidak bisa) - 3 (jadi kakak sedih).'),
 29: (1, F, 'Kalimat baku: 아침 식사를 하지 않는 학생들이 더 많습니다.'),
 30: (0, F, 'Urutan: 라 (bangun jam 6) - 가 (mandi) - 나 (sarapan, ke sekolah) - 다 (belajar sampai jam 3).'),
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
SUMBER_PETA = 'Pusat Asesmen Pendidikan, daya serap TKA SMA Bahasa Korea 2025/2026 (nasional)'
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
    prompt = (bagian[0].strip() + '\n\n[pertanyaan]\n\n' + bagian[1].strip()) if len(bagian) == 2 else teks
    if u == 28:   # kalimat tak bernomor di situs; pilihan merujuk nomor urut tampil
        h = bagian[1].split('\n'); bagian[1] = '\n'.join(f'({n}) {t}' for n, t in enumerate(h, 1)) if len(h) == 4 else bagian[1]
        prompt = bagian[0].strip() + '\n\n[pertanyaan]\n\n' + bagian[1].strip()
    if u == 29:
        prompt = teks.replace('다음을 순서대로', '[pertanyaan]\n\n다음을 순서대로', 1)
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
json.dump({'format': 'tera/butir-impor@1', 'catatan': 'Try out TKA Bahasa Korea SMA, 30 contoh soal resmi Pusat Asesmen Pendidikan (daya serap TKA 2025/2026, Bahasa Korea SMA/SMK), urutan = urutan halaman daya serap. Kunci buatan Claude, perlu ditinjau guru/penutur Bahasa Korea.', 'butir': butir},
          open('butir-impor-tryout-sma-korea.json', 'w'), ensure_ascii=False, indent=1)
json.dump(petaU, open('peta-kompetensi.json', 'w'), ensure_ascii=False, indent=1)
json.dump({'catatan': 'Kunci dikerjakan Claude; situs tidak menampilkan kunci.', 'kunci': {str(u): {'indikator': n, 'jenis': t, 'jawaban': j, 'alasan': a, 'periksa': p} for u, n, t, j, a, p, q in tinjau}}, open('kunci-buatan-claude.json', 'w'), ensure_ascii=False, indent=1)
md = ['# Tinjauan kunci: Try Out TKA Bahasa Korea SMA', '', 'Kunci dibuat Claude (situs sumber tidak menampilkan kunci), hasil penalaran. Mohon tinjau yang bertanda **PERIKSA**, idealnya oleh guru/penutur Bahasa Korea.', '', '| No | Indikator | Jenis | Pertanyaan | Kunci | Alasan | |', '|---|---|---|---|---|---|---|']
for u, n, t, j, a, p, q in sorted(tinjau, key=lambda x: (not x[5], x[0])):
    md.append(f"| {u} | {n} | {t} | {q[:70].replace('|', '/')} | {', '.join(j) if isinstance(j, list) else j} | {a.replace('|', '/')} | {'**PERIKSA**' if p else ''} |")
open('tinjauan-kunci.md', 'w').write('\n'.join(md) + '\n')
print('butir', len(butir), 'periksa', sum(1 for x in tinjau if x[5]), 'gambar', len(dipakai))
