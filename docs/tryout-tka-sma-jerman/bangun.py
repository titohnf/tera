# Menyusun butir try out TKA Bahasa Jerman SMA dari soal-mentah.json (halaman daya serap, kode AJRMP).
#   python3 docs/tryout-tka-sma-jerman/bangun.py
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
 1: (2, F, 'Tom berasal dari Rostock dan tinggal di Dresden; Leni menjawab "Ich auch" (juga dari Rostock) dan tinggal di Berlin: Leni kommt aus Rostock.'),
 2: (4, F, 'Poster: Snacks und Getränke werden in der Schule auch verkauft (E). Tiket gratis, jadi B salah.'),
 3: (2, F, 'Bersama keluarga: grillen dan Karten spielen (Karten spielen). Pilihan lain dilakukan kakek atau nenek.'),
 4: (2, F, 'Die Theater-AG trifft sich jeden Dienstag und Donnerstag (dua kali seminggu).'),
 5: (4, F, 'Menu: Schinkenbrot 1,90 € (Wurstbrot juga 1,90 € tetapi tidak ada di pilihan).'),
 6: ([F, T, T], F, '07.45 adalah Viertel vor acht, bukan vor sieben: Falsch. 10.00 Zimmer aufräumen (Vormittag): Richtig. 20.00 lernen, 21.00 ins Bett: Richtig. (Pernyataan benar/salah diambil ulang dari situs karena tidak terbawa ekstraksi pertama.)'),
 7: (3, F, 'Iklan: Neue Kurse ab 15. Juni 2025.'),
 8: (1, F, 'Unser Lehrer (Deutsch) ist lustig und erklärt alles gut: guru Bahasa Jerman.'),
 9: (1, F, 'Für Anfänger und Fortgeschrittene gut geeignet = pemula dan yang sudah mahir dapat ikut.'),
 10: (1, F, 'Die Teilnahme ist nicht notwendig = freiwillig (sukarela).'),
 11: ([T, F, F], F, 'Metzgerei = toko daging: Fleisch und Wurst Richtig; Torte und Kuchen Falsch; Obst und Gemüse Falsch.'),
 12: ([0, 3], F, '09.30 sarapan sampai 10.00 = setengah jam (A); sebelum tidur (21.00) Gerda belajar (20.00) (D). Ia menolong ibu memasak jam 17.15 (B salah); tidur setelah belajar (C salah).'),
 13: ([F, T, T], T, 'Emilio senang (tidak bosan): Falsch. Menginap di rumah bibi (kerabat): Richtig. Ada kata "Leider" saat liburan hampir berakhir (sedih): Richtig. PERIKSA: pernyataan 3 bergantung penafsiran "Leider". (Pernyataan diambil ulang dari situs.)'),
 14: ([1, 2], F, 'Jam kedua Inggris (Danach habe ich Englisch) (B) dan pelajaran terakhir olahraga (C). Pelajaran pertama Kimia (A salah); setelah istirahat pelajaran Jerman (D kurang tepat).'),
 15: ([0, 1], F, 'Silsilah: Benno, Lea, Heidi anak Max dan Brigitta (Benno-Heidi bersaudara) (A); Brigitta dan Frederich generasi kedua (B). Ada tiga generasi (C salah); bukan keluarga campuran (D salah).'),
 16: (3, F, 'Fußball- oder Volleyball-AG: untuk yang suka olahraga (D).'),
 17: ([0, 3], T, 'Statistik harian: daging 0,24 kg dan produk gandum 0,24 kg (A); buah 0,18 kg paling sedikit (D). PERIKSA: B dan C bergantung tafsir "sedikit".'),
 18: ([1, 3], T, 'Buah, bayam, yoghurt, keju: makanan sehat (B); konsumsi fast food rutin dapat menyebabkan penyakit jantung (D). PERIKSA: mentega tidak disebut sebagai makanan sehat dalam teks.'),
 19: ([T, F, T, F, F, T, F, T, F], T, 'Laura: roti, selai, telur, teh (tanpa buah; manis). Lena: yoghurt dengan müsli dan buah. Cem: keju, telur, zaitun, teh (tanpa buah; asin). Pernyataan "tanpa buah": Laura dan Cem; "asin": Cem; "sereal dengan produk susu": Lena. PERIKSA: bentuk asli tabel tiga kolom orang diubah menjadi sembilan pernyataan Richtig/Falsch.'),
 20: ([1, 3], F, 'Grafik/teks: 37,5 juta menyewa, 14,7 juta di WG (B); sejak 2019 lebih banyak orang memiliki tempat tinggal sendiri (D).'),
 21: ([1, 2], T, 'Pesta untuk Oma Karlson di rumah, meja dan kursi di kebun (B); seluruh keluarga datang (C). A salah (nenek berulang tahun); D salah (nenek senang). PERIKSA: B dapat dinilai kurang tegas.'),
 22: ([0, 1], T, 'Iklan: produk segar dan roti dari daerah dijual setiap hari (A); diskon 10% setiap Sabtu pertama (sebulan sekali) (B). PERIKSA: A bergantung tafsir "produziert".'),
 23: ([F, F, T], F, 'Maja tidak punya kebun (Falsch); Tom tinggal dengan keluarga di rumah (Falsch); Sarah di lantai dua (bukan lantai dasar) (Richtig).'),
 24: ([T, F, T], T, 'Anna datang bersama temannya; ia mendengar konser klasik. Jonas sendirian tetapi berkenalan dengan banyak orang baik. Kolom: benar = Anna, salah = Jonas. PERIKSA: Jonas juga "Musik gehört" di luar ruangan.'),
 25: (1, F, 'Diagram: cita-cita anak Jerman usia 6-12 tahun: Traumberufe der Kinder.'),
 26: (1, F, 'Wawancara: tiap siswa menyebut pelajaran favorit dan alasannya: Warum Schüler bestimmte Fächer mögen.'),
 27: (4, F, 'Poster: Rabatt 20% (E). Harga per orang, 3 hari, dengan pemandu termasuk (A-D salah).'),
 28: (4, F, 'Wir freuen uns auf euch (kami menantikan kalian).'),
 29: (2, F, 'Urutan iklan: 2 (pertanyaan pembuka) - 4 (belajar instrumen) - 1 (cocok untuk pemula dan mahir) - 5 (sendiri atau kelompok) - 3 (jam perkenalan gratis).'),
 30: (0, T, 'Urutan wawancara: 3 (pembuka) - 1 (berenang) - 5 (juga suka film) - 2 (tapi tidak banyak dengan ponsel) - 4 (tidak suka chatting). PERIKSA: susunan 3-1-5-4-2 tidak ada pada pilihan; A paling runtut.'),
}
PERN = {6: ['Gerda steht um Viertel vor sieben auf.', 'Am Vormittag muss Gerda ihr Zimmer putzen.', 'Vor dem Schlafen muss Gerda noch lernen.'],
        13: ['Emilio ist gelangweilt in den Schulferien.', 'In den Ferien übernachtet Emilo bei Verwandten.', 'Emilio ist traurig, weil die Schule bald beginnt.'],
        19: [f'„{t}“ – {p}' for t in ('Ich frühstücke normalerweise ohne Obst.', 'Ich esse zum Frühstück eher salzig.', 'Ich nehme oft Cerealien mit Milchprodukten.') for p in ('Laura', 'Lena', 'Cem')]}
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
SUMBER_PETA = 'Pusat Asesmen Pendidikan, daya serap TKA SMA Bahasa Jerman 2025/2026 (nasional)'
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
    if u == 19:
        prompt = prompt.replace('Klick auf die richtige Antwort!', 'Klick für jede Aussage und jede Person auf Richtig oder Falsch!')
    bentuk = k['bentuk']
    if 'Kategori' in bentuk:
        if u in PERN:
            pern = PERN[u]; lab = ['Richtig', 'Falsch']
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
json.dump({'format': 'tera/butir-impor@1', 'catatan': 'Try out TKA Bahasa Jerman SMA, 30 contoh soal resmi Pusat Asesmen Pendidikan (daya serap TKA 2025/2026, Bahasa Jerman SMA/SMK), urutan = urutan halaman daya serap. Kunci buatan Claude, perlu ditinjau guru Bahasa Jerman.', 'butir': butir},
          open('butir-impor-tryout-sma-jerman.json', 'w'), ensure_ascii=False, indent=1)
json.dump(petaU, open('peta-kompetensi.json', 'w'), ensure_ascii=False, indent=1)
json.dump({'catatan': 'Kunci dikerjakan Claude; situs tidak menampilkan kunci.', 'kunci': {str(u): {'indikator': n, 'jenis': t, 'jawaban': j, 'alasan': a, 'periksa': p} for u, n, t, j, a, p, q in tinjau}}, open('kunci-buatan-claude.json', 'w'), ensure_ascii=False, indent=1)
md = ['# Tinjauan kunci: Try Out TKA Bahasa Jerman SMA', '', 'Kunci dibuat Claude (situs sumber tidak menampilkan kunci), hasil penalaran. Mohon tinjau yang bertanda **PERIKSA**, idealnya oleh guru Bahasa Jerman.', '', '| No | Indikator | Jenis | Pertanyaan | Kunci | Alasan | |', '|---|---|---|---|---|---|---|']
for u, n, t, j, a, p, q in sorted(tinjau, key=lambda x: (not x[5], x[0])):
    md.append(f"| {u} | {n} | {t} | {q[:70].replace('|', '/')} | {', '.join(j) if isinstance(j, list) else j} | {a.replace('|', '/')} | {'**PERIKSA**' if p else ''} |")
open('tinjauan-kunci.md', 'w').write('\n'.join(md) + '\n')
print('butir', len(butir), 'periksa', sum(1 for x in tinjau if x[5]), 'gambar', len(dipakai))
