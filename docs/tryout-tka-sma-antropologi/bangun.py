# Menyusun butir try out TKA Antropologi SMA dari soal-mentah.json (halaman daya serap, kode AANTP). Tanpa gambar.
#   python3 docs/tryout-tka-sma-antropologi/bangun.py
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
 1: ([T, F, T], F, 'Relativisme budaya: menjelaskan nilai tiap budaya dalam konteksnya (Benar), tidak membandingkan mana yang lebih baik (Salah), mengajak melihat nilai edukatif dan simbolik (Benar).'),
 2: ([T, T, F], F, 'Bahasa gaul sebagai ekspresi budaya yang sah sesuai relativisme; menilai menyimpang tanpa konteks adalah etnosentrisme; relativisme tidak berarti membenarkan segala hal tanpa mempertimbangkan dampak.'),
 3: ([T, T, F], T, 'Pendekatan emik memahami makna dari sudut pandang pelaku: wawancara mendalam dan observasi partisipatif; membandingkan antar masyarakat adalah pendekatan etik/komparatif. PERIKSA: observasi partisipatif bisa dianggap etik oleh sebagian guru.'),
 4: (1, F, 'Menghormati hak masyarakat adat: dialog dengan tokoh adat untuk titik temu pembangunan dan pelestarian budaya.'),
 5: (2, F, 'Alat batu kasar, sisa buruan, tanpa tanaman budidaya atau tembikar: hidup nomaden dengan berburu dan meramu.'),
 6: (4, F, 'Zaman megalitikum: bangunan besar dari batu (menhir, dolmen, sarkofagus).'),
 7: ([F, T, T], F, 'Koentjaraningrat tidak menolak teori Barat tetapi menyesuaikannya dengan konteks Indonesia; pernyataan 2 dan 3 sesuai bacaan.'),
 8: (4, F, 'Perbedaan agama dan kepercayaan: keberagaman religi.'),
 9: (1, F, 'Pedagang berbagai suku bersepakat membagi zona dan iuran bersama: kerja sama.'),
 10: ([T, T, F], F, 'Setiap kelompok diberi ruang (akomodatif) dan mempertahankan identitas masing-masing (otonom); tidak ada peleburan menjadi satu budaya dominan.'),
 11: (0, F, 'Warga saling membantu antaragama (kooperasi) dan sepakat mempertahankan nama lapangan (akomodasi).'),
 12: (0, F, 'Kerja sama di festival dan kesepakatan undian terbuka untuk mengatasi perbedaan kepentingan: kooperasi dan akomodasi.'),
 13: ([0, 2, 3], F, 'Kebijakan inklusif: forum dialog (A), fasilitas ibadah setara (C), perwakilan tiap kelompok merancang kegiatan (D). B dan E diskriminatif.'),
 14: (4, T, 'Informan etnografi ritual ma\'nene: keluarga besar pelaksana ritual. PERIKSA: pemangku adat juga lazim menjadi informan kunci, tetapi tidak ada di pilihan.'),
 15: ([F, T, T], T, 'Menelaah data untuk menemukan pola dan makna: analisis dan pelaporan (kolom kedua Pelaporan); tinggal bersama dan wawancara: pengumpulan data. PERIKSA: analisis data kadang digolongkan terpisah dari pelaporan.'),
 16: (2, F, 'Peneliti perlu izin resmi dan koordinasi dengan kepala desa untuk membangun kepercayaan.'),
 17: (4, F, 'Metode etnografi: mengamati dan berpartisipasi dalam kegiatan masyarakat selama beberapa bulan.'),
 18: (1, F, 'Memahami interaksi dan simbol budaya dalam etnografi: pengamatan langsung perilaku pemudik.'),
 19: (0, F, 'Antropologi terapan: memanfaatkan pengetahuan budaya secara praktis untuk masalah sosial-ekonomi dan pelestarian.'),
 20: (4, F, 'Unsur budaya pada upacara pagerwesi: sistem kepercayaan, pengetahuan, organisasi sosial, dan peralatan upacara.'),
 21: (0, F, 'Fahombo menularkan nilai moral dan karakter meski zaman berubah.'),
 22: (2, F, 'Pembagian ruang hutan dan larangan adat berlandaskan kepercayaan dan nilai kolektif: pengelolaan lingkungan berkelanjutan.'),
 23: (1, F, 'Antropologi sosial mengkaji hubungan antargenerasi dan peran sosial; antropologi budaya mengkaji nilai budaya patriarki di balik aturan waris.'),
 24: (0, T, 'Mengurangi dampak negatif perubahan sosial: kegiatan tatap muka rutin yang memperkuat kebersamaan. PERIKSA: B, C, D juga masuk akal.'),
 25: (2, F, 'Pertanian hybrid menggabungkan kearifan lokal dengan teknologi selektif untuk memitigasi dampak.'),
 26: (0, F, 'Hiburan bergeser dari komunal-lokal ke global-individual.'),
 27: (3, F, 'Tradisi pelayaran dan laut: Suku Biak dari pesisir.'),
 28: (4, T, 'Rambut gimbal: hubungan simbolis manusia, alam, dan dunia spiritual. PERIKSA: B (identitas budaya) juga bisa dibenarkan.'),
 29: (2, T, 'Platform belajar gamelan daring yang interaktif menjawab minat muda, waktu terbatas, dan ruang latihan. PERIKSA: B atau A juga mungkin. Kartu kedua soal ini adalah soal no. 1 dan tidak dipakai.'),
 30: (2, F, 'Pantun Banjar kalah bersaing dengan hiburan instan; solusi: adaptasi ke platform digital.'),
}
def gambar(k, teks):
    for i, u in enumerate(k['imgs']):
        f = PETA_G[u]; dipakai.add(f); teks = teks.replace(f'[IMG{i}]', f'[gambar: @@{f}@@]')
    return teks
def bersih(s):
    s = re.sub(r'[ \t]+\n', '\n', s.replace(' ', ' ')); s = re.sub(r'\n[ \t]+', '\n', s)
    return re.sub(r'\n{3,}', '\n\n', s).strip()
SUMBER_PETA = 'Pusat Asesmen Pendidikan, daya serap TKA SMA Antropologi 2025/2026 (nasional)'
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
json.dump({'format': 'tera/butir-impor@1', 'catatan': 'Try out TKA Antropologi SMA, 30 contoh soal resmi Pusat Asesmen Pendidikan (daya serap TKA 2025/2026, Antropologi SMA/SMK), urutan = urutan halaman daya serap. Kunci buatan Claude, perlu ditinjau guru Antropologi.', 'butir': butir},
          open('butir-impor-tryout-sma-antropologi.json', 'w'), ensure_ascii=False, indent=1)
json.dump(petaU, open('peta-kompetensi.json', 'w'), ensure_ascii=False, indent=1)
json.dump({'catatan': 'Kunci dikerjakan Claude; situs tidak menampilkan kunci.', 'kunci': {str(u): {'indikator': n, 'jenis': t, 'jawaban': j, 'alasan': a, 'periksa': p} for u, n, t, j, a, p, q in tinjau}}, open('kunci-buatan-claude.json', 'w'), ensure_ascii=False, indent=1)
md = ['# Tinjauan kunci: Try Out TKA Antropologi SMA', '', 'Kunci dibuat Claude (situs sumber tidak menampilkan kunci), hasil penalaran. Mohon tinjau yang bertanda **PERIKSA**, idealnya oleh guru Antropologi.', '', '| No | Indikator | Jenis | Pertanyaan | Kunci | Alasan | |', '|---|---|---|---|---|---|---|']
for u, n, t, j, a, p, q in sorted(tinjau, key=lambda x: (not x[5], x[0])):
    md.append(f"| {u} | {n} | {t} | {q[:70].replace('|', '/')} | {', '.join(j) if isinstance(j, list) else j} | {a.replace('|', '/')} | {'**PERIKSA**' if p else ''} |")
open('tinjauan-kunci.md', 'w').write('\n'.join(md) + '\n')
print('butir', len(butir), 'periksa', sum(1 for x in tinjau if x[5]))
