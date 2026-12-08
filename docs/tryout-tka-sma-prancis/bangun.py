# Menyusun butir try out TKA Bahasa Prancis SMA dari soal-mentah.json (halaman daya serap, kode APRCP).
#   python3 docs/tryout-tka-sma-prancis/bangun.py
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
 1: (1, T, 'Dialog: Emma, Léo, dan Nina bertemu, lalu Nina pergi karena ada kelas musik dan diberi "Bonne journée": suasana siang hari di sekolah (B). PERIKSA: gambar lain (stasiun, kafe) tidak bertentangan tegas dengan dialog.'),
 2: ([T, F, T], F, 'Emma menyapa Léo "Bonjour" (Vrai); yang punya kelas musik adalah Nina, bukan Léo (Faux, lalu Vrai).'),
 3: (2, F, 'Hari Rabu kuliah selesai pukul 13.00 (13h): jam pada pilihan C menunjukkan pukul 1.'),
 4: (4, F, 'Tabel harga: rok (jupe) 83,20 €.'),
 5: (3, F, 'Undangan: samedi 10 avril 2018, à partir de 15h (D).'),
 6: (1, F, 'Pohon keluarga: Victor dan Christine (kakek-nenek); anak: Michel (menikah dengan Élise) dan Jeanne (menikah dengan Daniel); cucu: Pierre, Charlotte, Nadine dan Claire, Thierry. Pilihan B memuat nama yang sama pada tingkat yang benar.'),
 7: (4, F, 'Kakek Victor berusia 73 tahun.'),
 8: (1, F, 'Dialog: "C\'est interdit de faire le parking": rambu dilarang parkir (P dicoret).'),
 9: (2, F, 'Poster Bibliothèque Vivante: de 14H30 à 16H30 = 2h30 de l\'après-midi.'),
 10: (2, F, 'Gambar museum (lukisan): on voit des œuvres d\'art.'),
 11: (1, F, 'Ciri: ada tempat tidur, lampu tidur, lemari; belajar dan tidur: la chambre (kamar tidur).'),
 12: ([T, F, T], F, 'Anak berusia 5 tahun (Vrai); tinggal di rue Victor Hugo (pernyataan negatif: Faux); mendaftarkan ke sekolah maternelle (Vrai).'),
 13: (4, F, 'Dialog: sakit, harus istirahat: "Bon rétablissement" (semoga lekas sembuh).'),
 14: (2, F, 'Clara mengusulkan menyanyikan Joyeux anniversaire; Salim setuju: "Bonne idée !"'),
 15: (2, F, 'Menanyakan harga: Combien coûte ce sac ?'),
 16: (3, F, 'J\'étudie les mathématiques; pada akhir pelajaran: "Merci Madame !"'),
 17: (4, F, 'Nadine 19 tahun, belajar biologi di universitas: étudiante.'),
 18: ([0, 1], F, 'Madame Dubois (tempat menanyakan kunci) kemungkinan pegawai sekolah (A); Sarah dalam situasi mendesak (B). Kunci disimpan di kantor kepala sekolah (C salah); telepon dan kunci tidak terkait (D salah).'),
 19: (2, F, 'Pengumuman Chloé: syal biru hilang di kantin: gambar C.'),
 20: (2, F, 'Marta mengajar murid di lycée: dia guru (professeur).'),
 21: (3, F, 'Denah: lycée di sisi barat jalan, gare di sisi timur: siswa menyeberangi rue des Rosiers.'),
 22: (3, T, 'Mia mendengarkan tanpa menghakimi dan menghibur: gentille. PERIKSA: généreuse juga masuk akal.'),
 23: (2, F, 'Perempuan itu menanyakan pendaftaran sekolah anaknya.'),
 24: ([1, 2], F, 'Camille (penting memakai seragam) dan Jeremy (sekolahnya berseragam sangat keren) setuju; Danielle dan Tomas tidak.'),
 25: ([F, T, T], F, 'Lucas suka pop (Faux); Emma bernyanyi di paduan suara (Vrai); Lucas bermain gitar (Vrai).'),
 26: (1, F, 'Email: rue Rollin lurus, pasar di kanan, perpustakaan tepat sesudah pasar di kanan, di samping toko kue, di depannya taman besar: denah B.'),
 27: ([1, 2], F, 'Fantine pindah tengah semester (baru di sekolah) (B); Mia perhatian (C). A dan D salah.'),
 28: ([0, 2, 3], T, 'Rapat pukul 9 (A); balas e-mail (C); presentasi pukul 14.00 (D). Makan siang sendirian (B salah). PERIKSA: D ("donne une présentation") dapat dinilai berbeda.'),
 29: (0, F, 'Urutan dialog: 4 (Léa suka membaca) - 3 (Claire bersepeda) - 1 (Claire ke kolam) - 2 (Léa lebih suka di rumah).'),
 30: (3, F, 'Urutan kronologis: 1-3-6-7-9-2-5-8-4.'),
}
PERN = {}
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
SUMBER_PETA = 'Pusat Asesmen Pendidikan, daya serap TKA SMA Bahasa Prancis 2025/2026 (nasional)'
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
    bentuk = k['bentuk']
    if 'Kategori' in bentuk:
        if u in PERN:
            pern = PERN[u]; lab = ['Vrai', 'Faux']
        else:
            pern = [re.sub(r'^\|\s*|\s*\|$', '', r).split(' | ')[0].strip() for r in k['tabel'].split('\n')[1:]]
            h = [c.strip() for c in k['tabel'].split('\n')[0].strip('| ').split(' | ')]; lab = [h[1], h[2]]
        assert len(pern) == len(kunci), u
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
            pil.append('\n'.join(bagian_p).replace('CurrywurstCurrywurst', 'Currywurst'))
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
json.dump({'format': 'tera/butir-impor@1', 'catatan': 'Try out TKA Bahasa Prancis SMA, 30 contoh soal resmi Pusat Asesmen Pendidikan (daya serap TKA 2025/2026, Bahasa Prancis SMA/SMK), urutan = urutan halaman daya serap. Kunci buatan Claude, perlu ditinjau guru Bahasa Prancis.', 'butir': butir},
          open('butir-impor-tryout-sma-prancis.json', 'w'), ensure_ascii=False, indent=1)
json.dump(petaU, open('peta-kompetensi.json', 'w'), ensure_ascii=False, indent=1)
json.dump({'catatan': 'Kunci dikerjakan Claude; situs tidak menampilkan kunci.', 'kunci': {str(u): {'indikator': n, 'jenis': t, 'jawaban': j, 'alasan': a, 'periksa': p} for u, n, t, j, a, p, q in tinjau}}, open('kunci-buatan-claude.json', 'w'), ensure_ascii=False, indent=1)
md = ['# Tinjauan kunci: Try Out TKA Bahasa Prancis SMA', '', 'Kunci dibuat Claude (situs sumber tidak menampilkan kunci), hasil penalaran. Mohon tinjau yang bertanda **PERIKSA**, idealnya oleh guru Bahasa Prancis.', '', '| No | Indikator | Jenis | Pertanyaan | Kunci | Alasan | |', '|---|---|---|---|---|---|---|']
for u, n, t, j, a, p, q in sorted(tinjau, key=lambda x: (not x[5], x[0])):
    md.append(f"| {u} | {n} | {t} | {q[:70].replace('|', '/')} | {', '.join(j) if isinstance(j, list) else j} | {a.replace('|', '/')} | {'**PERIKSA**' if p else ''} |")
open('tinjauan-kunci.md', 'w').write('\n'.join(md) + '\n')
print('butir', len(butir), 'periksa', sum(1 for x in tinjau if x[5]), 'gambar', len(dipakai))
