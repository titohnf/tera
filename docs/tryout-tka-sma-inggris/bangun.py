# Menyusun butir try out TKA Bahasa Inggris SMA dari soal-mentah.json (halaman daya serap, kode ABIGW). 
#   python3 docs/tryout-tka-sma-inggris/bangun.py
# Urutan soal = urutan halaman Kementerian (mengikuti hierarki). Nomor indikator disimpan di peta kompetensi.
# Teks soal apa adanya dari situs. Kunci dibuat Claude; situs tidak menampilkan kunci.
import json, re, os
os.chdir(os.path.dirname(os.path.abspath(__file__)))
data = {o['urutan']: o for o in json.load(open('soal-mentah.json'))}
T, F = True, False
PETA_G = {l.split()[0]: l.split()[1] for l in open('peta-gambar-sumber.txt') if l.strip()}
dipakai = set()
import hashlib
SUMBER_GAMBAR = '../tka-kemendikdasmen/smasmk-ABIGW/gambar/'
_h = {}
for _f in sorted(set(PETA_G.values())):   # gambar kembar (isi sama) dipetakan ke satu berkas; g002 disimpan sebagai .jpg (2 MB gagal terunggah)
    _h.setdefault(hashlib.sha1(open(SUMBER_GAMBAR + _f, 'rb').read()).hexdigest(), _f)
_asli = {f: hashlib.sha1(open(SUMBER_GAMBAR + f, 'rb').read()).hexdigest() for f in set(PETA_G.values())}
def KANON(f):
    if not f: return None
    f = _h[_asli[f]]
    return f[:-4] + '.jpg' if os.path.exists('gambar/' + f[:-4] + '.jpg') else f
# urutan: (idx 0-based | daftar idx untuk MCMA | grid [bool] untuk Benar/Salah, periksa, alasan)
K = {
 1: (1, F, 'Ringkasan cerita: tikus mengganggu singa tidur, singa terperangkap jaring pemburu, tikus menggerogoti jaring, pesan: yang kecil pun dapat sangat membantu.'),
 2: (1, F, 'Infografik teknik no. 4: Pomodoro (belajar 25 menit, istirahat 5 menit) menjaga pikiran tetap segar dan fokus.'),
 3: ([1, 2, 3], F, 'Teks menyebut: terletak di Samudra Pasifik dekat Australia (B), melindungi pantai dari ombak besar (C), rumah penyu dan lumba-lumba (D). A dan E tidak ada di teks.'),
 4: (1, F, 'Urutan peristiwa: Hera raja kuat, Shero pura-pura kuat, hyena bikin onar di sungai, Hera menakuti hyena tetapi Shero membuat mereka tertawa, Shero belajar bahwa membuat orang lain bahagia itu istimewa.'),
 5: ([1, 2], F, 'Pesan cerita: yang kecil dan lemah dapat menolong yang kuat (B), dan tak apa meminta tolong saat butuh (C; teks: "we all need help sometimes"). A, D, E tidak sesuai.'),
 6: (3, T, 'Urutan infografik: kenali gaya belajar, jadwal, istirahat (Pomodoro), latihan dan ulang, video pelajaran (teknologi). PERIKSA: D memuat semua butir infografik tetapi urutan "latihan" dan "istirahat" terbalik; pilihan lain memuat butir yang tidak ada (long breaks, music, less gadgets).'),
 7: ([0, 1, 3], T, 'Pelajaran: tiap orang punya kelebihan (A), lucu sama pentingnya dengan kuat (B), bekerja sama dengan bakat berbeda (D; Hera dan Shero memerintah bersama). PERIKSA: C dan E juga bisa dibenarkan.'),
 8: ([F, T, T], T, 'Infografik tidak memberi label kategori; menurut sifatnya: sabar dan gigih = Self Management; Pomodoro dan jadwal konsisten = Time Management. PERIKSA: penafsiran kategori.'),
 9: ([F, T, F], F, 'Kuliah dan memulai bisnis adalah tujuan jangka panjang; membeli ponsel baru adalah tujuan jangka pendek (teks).'),
 10: ([0, 2, 4], F, 'Teks dan tabel: mencatat pengeluaran (A), menetapkan tujuan jangka pendek dan panjang (C), membagi uang untuk menabung, belanja, dan dana darurat (E, sesuai anggaran). B dan D merusak pengelolaan uang.'),
 11: (1, F, 'Singa melepas tikus karena tikus berjanji akan menolongnya suatu hari (dan singa sedang berbaik hati).'),
 12: ([1, 2, 4], T, 'Tujuan penulis: memberi panduan belajar efisien (B), mendorong kebiasaan sederhana (C), menunjukkan siswa dapat mengelola waktu dan fokus (E). PERIKSA: C dan E tumpang tindih dengan B.'),
 13: (4, F, 'Frasa "dunia yang berbeda di bawah laut": tempat yang tenang, indah, dan unik.'),
 14: (2, F, 'Gagasan tersirat: terumbu karang adalah harta alam yang harus dijaga (indah dan penting).'),
 15: ([0, 2, 3], T, 'Sasaran pembaca: remaja yang belajar mengelola uang (A), siswa yang merencanakan masa depan keuangan (C), pembaca SMA (D). B dan E tidak sesuai. PERIKSA: B (orang tua) bisa dianggap sasaran sekunder.'),
 16: (1, F, 'Hyena tertawa karena raungan Shero terdengar lucu sehingga mereka mengira ia bercanda. C dan D salah; E terjadi kemudian (saat melompat bukit).'),
 17: ([3, 4], T, 'Prediksi dari bagian singa melepas tikus: tikus balas budi, menyebarkan kebaikan singa (D) atau menjadi pembantu setia (E). A, B, C bernada negatif dan tidak sesuai alur. PERIKSA: tebakan, pilihan lain dapat diperdebatkan.'),
 18: ([0, 2], T, 'Bila Shero kuat seperti Hera: keduanya menakuti hyena bersama (A) dan Shero dihormati karena kekuatannya (C). B dan E perebutan takhta (tidak sejalan dengan hubungan baik), D bergantung pada sifat lucu. PERIKSA: E juga mungkin.'),
 19: (4, F, 'Detail dari teks yang paling mendorong orang datang: melihat karang dengan menyelam atau berenang.'),
 20: (1, T, 'Informasi yang membuat teks lebih informatif tentang kebiasaan belanja siswa: tabel pengeluaran bulanan siswa SMA. PERIKSA: grafik tabungan (C) juga informatif tetapi membandingkan dengan orang dewasa.'),
 21: ([1, 2, 4], F, 'Bagian yang menggambarkan watak singa: menegur tikus yang mengganggu tidurnya (B), geli dan mengampuni (C), berterima kasih (E). A hanya kebiasaan, D tentang tikus.'),
 22: ([0, 1], F, 'Pendukung "indah dan penting": melindungi pantai dari ombak (A) dan rumah bagi penyu, lumba-lumba, dan ikan berwarna (B). C, D, E tidak ada atau tidak mendukung.'),
 23: ([1, 2, 4], T, 'Kelucuan Shero: berpura-pura raja agung hingga hewan tersenyum (B), mengaum kecil sehingga hyena tertawa (C), mengaku sehebat Hera padahal tak ada yang percaya (E). PERIKSA: D juga bisa dianggap lucu; A salah.'),
 24: ([2, 3, 4], F, 'Teknik yang dapat dipakai sendiri: Pomodoro (C), latihan dan ulang (D), ruang belajar tenang dan nyaman (E). A dan B tidak sesuai ("hanya" dan "semua sesi").'),
 25: ([0, 1, 3], T, 'Didukung data tabel/teks: 45% menabung rutin (A), mencatat pengeluaran membantu memahami kebiasaan (B), menabung 10% uang saku (D, kolom catatan). PERIKSA: B hanya dari teks, bukan tabel.'),
}
def gambar(k, teks):
    for i, u in enumerate(k['imgs']):
        f = KANON(PETA_G.get(u)); 
        teks = teks.replace(f'[IMG{i}]', f'[gambar: @@{f}@@]' if f else '')
        if f: dipakai.add(f)
    return teks
def bersih(s):
    s = s.replace('\r', '')
    s = re.sub(r'[ \t]+\n', '\n', s.replace(' ', ' ')); s = re.sub(r'\n[ \t]+', '\n', s)
    return re.sub(r'\n{3,}', '\n\n', s).strip()
SUMBER_PETA = 'Pusat Asesmen Pendidikan, daya serap TKA SMA Bahasa Inggris 2025/2026 (nasional)'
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
assert sorted(peta) == list(range(1, 26)), sorted(peta)
butir, tinjau, petaU = [], [], {}
for u in range(1, 26):
    o = data[u]; k = o['kartu'][0]; kunci, periksa, alasan = K[u]  # kartu pertama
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
json.dump({'format': 'tera/butir-impor@1', 'catatan': 'Try out TKA Bahasa Inggris SMA, 25 contoh soal resmi Pusat Asesmen Pendidikan (daya serap TKA 2025/2026, Bahasa Inggris SMA/SMK), urutan = urutan halaman daya serap. Kunci buatan Claude, perlu ditinjau guru Bahasa Inggris.', 'butir': butir},
          open('butir-impor-tryout-sma-inggris.json', 'w'), ensure_ascii=False, indent=1)
json.dump(petaU, open('peta-kompetensi.json', 'w'), ensure_ascii=False, indent=1)
json.dump({'catatan': 'Kunci dikerjakan Claude; situs tidak menampilkan kunci.', 'kunci': {str(u): {'indikator': n, 'jenis': t, 'jawaban': j, 'alasan': a, 'periksa': p} for u, n, t, j, a, p, q in tinjau}}, open('kunci-buatan-claude.json', 'w'), ensure_ascii=False, indent=1)
md = ['# Tinjauan kunci: Try Out TKA Bahasa Inggris SMA', '', 'Kunci dibuat Claude (situs sumber tidak menampilkan kunci), hasil penalaran. Mohon tinjau yang bertanda **PERIKSA**, idealnya oleh guru Bahasa Inggris.', '', '| No | Indikator | Jenis | Pertanyaan | Kunci | Alasan | |', '|---|---|---|---|---|---|---|']
for u, n, t, j, a, p, q in sorted(tinjau, key=lambda x: (not x[5], x[0])):
    md.append(f"| {u} | {n} | {t} | {q[:70].replace('|', '/')} | {', '.join(j) if isinstance(j, list) else j} | {a.replace('|', '/')} | {'**PERIKSA**' if p else ''} |")
open('tinjauan-kunci.md', 'w').write('\n'.join(md) + '\n')
print('butir', len(butir), 'periksa', sum(1 for x in tinjau if x[5]))
