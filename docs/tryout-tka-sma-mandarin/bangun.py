# Menyusun butir try out TKA Bahasa Mandarin SMA dari soal-mentah.json (halaman daya serap, kode AMANP).
#   python3 docs/tryout-tka-sma-mandarin/bangun.py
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
 1: (1, T, 'Kalimat rumpang "Women de ___ zai xuexiao li": 书桌 (meja belajar) paling wajar berada di sekolah; 书本, 椅子, 东西 juga bisa. PERIKSA.'),
 2: (1, F, 'Gambar: teman-teman menonton TV bersama: 看电视.'),
 3: (0, F, 'Kakak "sangat senang" pergi ke Beijing belajar bahasa Mandarin: 高兴.'),
 4: (4, F, 'Gambar dokter: anak laki-lakinya juga dokter: 医生.'),
 5: ([0, 2], T, 'Ibu tidak di rumah, dia pergi ke tempat: 饭店 atau 医院. 睡觉 bukan tempat. PERIKSA: 去睡觉 secara tata bahasa juga mungkin.'),
 6: (0, F, 'Gambar siswi menulis di sekolah: 写汉字.'),
 7: (4, F, '哪儿 dibaca nǎr.'),
 8: (4, F, '谢 (dalam 谢谢) berjumlah 12 goresan: shí\'èr.'),
 9: (4, F, '今年 dibaca jīnnián.'),
 10: (2, F, 'Gambar: perempuan menonton televisi (berita): 看电视.'),
 11: ([0, 2], F, 'Teks: hari ini ada pelajaran Mandarin (A); siang makan bersama; sore mengerjakan PR bersama (C). B dan D bertentangan dengan teks.'),
 12: (1, F, 'Wang Fang mengatakan "wǒ shì xuésheng": dia siswa.'),
 13: ([0, 3], F, 'Keterangan waktu sebelum kata kerja: 昨天上午我买了一本书 / 我昨天上午买了一本书.'),
 14: (0, F, '我们天天在学校说汉语.'),
 15: ([1, 2], F, 'Keterangan waktu sebelum kata kerja: 同学们今天下午两点来学校开会 / 今天下午两点同学们来学校开会.'),
 16: (4, F, '中午玛丽去饭店吃饭.'),
 17: (2, F, 'Urutan: (1) Mali guru Mandarin, (2) bukan orang Amerika, (3) orang Indonesia.'),
 18: (1, F, '她要吃一点儿米饭.'),
 19: ([F, F, T], F, 'Paragraf runtut: (3) Mali belajar Mandarin, (1) bahasa Mandarinnya bagus, (2) suka bicara dengan orang Tiongkok. Urutan lain dimulai dengan 她 tanpa acuan.'),
 20: (4, F, 'Urutan: (2) ibu Mali dokter, (3) pagi pukul enam berangkat kerja, (1) malam pukul sepuluh pulang.'),
 21: (4, F, 'Mereka berangkat sekolah pukul 6.30 setelah bangun: 六点半起床.'),
 22: ([0, 1], T, 'Guru sudah datang (A); Wang Fang di kelas A (B). Wang Fang duduk di belakang Li Na (C salah); mereka mulai belajar (D salah). PERIKSA: A bersifat tersirat.'),
 23: (1, F, 'Gambar: empat siswa belajar bersama buku Mandarin: 学习.'),
 24: ([0, 3], T, 'Mali siswa (belajar di sekolah) (A); David dokter (bekerja di rumah sakit) (D). PERIKSA: A dan D bersifat tersirat.'),
 25: (2, F, 'Hari hujan, cuaca tidak bagus, mereka di rumah.'),
 26: ([0, 3], T, 'Ayah bekerja di rumah sakit, kemungkinan dokter (A); ibu bisa memasak (D). PERIKSA: A bersifat tersirat.'),
 27: ([0, 1], F, 'Xie Peng naik taksi ke sekolah (A); pelajaran Mandarin pukul 7 pagi (B).'),
 28: (3, T, 'Ibu makan buah, ayah makan nasi: hari ini ibu tidak makan nasi. PERIKSA.'),
 29: (3, F, 'Nenek, ayah, ibu, dua kakak laki-laki, adik perempuan, dan Mali = 7 orang.'),
 30: ([0, 3], T, 'Putrinya tidak ke sekolah pada hari Minggu, jadi siswa (A); putrinya bilang masakan Tiongkok enak (D). PERIKSA: A tersirat.'),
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
SUMBER_PETA = 'Pusat Asesmen Pendidikan, daya serap TKA SMA Bahasa Mandarin 2025/2026 (nasional)'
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
    if len(bagian) == 2 and bagian[1].startswith(('Jawaban yang benar', '(')) and '\n\n' in bagian[0]:
        a0, a1 = bagian[0].rsplit('\n\n', 1); bagian = [a0, a1 + '\n\n' + bagian[1]]
    if len(bagian) == 2 and not re.sub(r'\[gambar: @@[^@]+@@\]', '', bagian[1]).strip(): bagian = [teks]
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
json.dump({'format': 'tera/butir-impor@1', 'catatan': 'Try out TKA Bahasa Mandarin SMA, 30 contoh soal resmi Pusat Asesmen Pendidikan (daya serap TKA 2025/2026, Bahasa Mandarin SMA/SMK), urutan = urutan halaman daya serap. Kunci buatan Claude, perlu ditinjau guru Bahasa Mandarin.', 'butir': butir},
          open('butir-impor-tryout-sma-mandarin.json', 'w'), ensure_ascii=False, indent=1)
json.dump(petaU, open('peta-kompetensi.json', 'w'), ensure_ascii=False, indent=1)
json.dump({'catatan': 'Kunci dikerjakan Claude; situs tidak menampilkan kunci.', 'kunci': {str(u): {'indikator': n, 'jenis': t, 'jawaban': j, 'alasan': a, 'periksa': p} for u, n, t, j, a, p, q in tinjau}}, open('kunci-buatan-claude.json', 'w'), ensure_ascii=False, indent=1)
md = ['# Tinjauan kunci: Try Out TKA Bahasa Mandarin SMA', '', 'Kunci dibuat Claude (situs sumber tidak menampilkan kunci), hasil penalaran. Mohon tinjau yang bertanda **PERIKSA**, idealnya oleh guru Bahasa Mandarin.', '', '| No | Indikator | Jenis | Pertanyaan | Kunci | Alasan | |', '|---|---|---|---|---|---|---|']
for u, n, t, j, a, p, q in sorted(tinjau, key=lambda x: (not x[5], x[0])):
    md.append(f"| {u} | {n} | {t} | {q[:70].replace('|', '/')} | {', '.join(j) if isinstance(j, list) else j} | {a.replace('|', '/')} | {'**PERIKSA**' if p else ''} |")
open('tinjauan-kunci.md', 'w').write('\n'.join(md) + '\n')
print('butir', len(butir), 'periksa', sum(1 for x in tinjau if x[5]), 'gambar', len(dipakai))
