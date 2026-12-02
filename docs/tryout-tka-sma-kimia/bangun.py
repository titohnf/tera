# Menyusun butir try out TKA Kimia SMA dari soal-mentah.json (halaman daya serap, kode AKIMP). 
#   python3 docs/tryout-tka-sma-kimia/bangun.py
# Urutan soal = urutan halaman Kementerian (mengikuti hierarki). Nomor indikator disimpan di peta kompetensi.
# Teks soal apa adanya dari situs. Kunci dibuat Claude; situs tidak menampilkan kunci.
import json, re, os
os.chdir(os.path.dirname(os.path.abspath(__file__)))
data = {o['urutan']: o for o in json.load(open('soal-mentah.json'))}
T, F = True, False
PETA_G = {l.split()[0]: l.split()[1] for l in open('peta-gambar-sumber.txt') if l.strip()}
dipakai = set()
import hashlib
SUMBER_GAMBAR = '../tka-kemendikdasmen/smasmk-AKIMP/gambar/'
_h = {}
for _f in sorted(set(PETA_G.values())):   # gambar kembar (isi sama) dipetakan ke satu berkas; 
    _h.setdefault(hashlib.sha1(open(SUMBER_GAMBAR + _f, 'rb').read()).hexdigest(), _f)
_asli = {f: hashlib.sha1(open(SUMBER_GAMBAR + f, 'rb').read()).hexdigest() for f in set(PETA_G.values())}
def KANON(f):
    if not f: return None
    f = _h[_asli[f]]
    return f[:-4] + '.jpg' if os.path.exists('gambar/' + f[:-4] + '.jpg') else f
# urutan: (idx 0-based | daftar idx untuk MCMA | grid [bool] untuk Benar/Salah, periksa, alasan)
K = {
 1: (0, F, 'Kadar P = 31/Mr: NaH₂PO₄ 25,8%; Na₂HPO₄ 21,8%; Na₃PO₄ 18,9%; PCl₃ 22,5%; PCl₅ 14,9%. Tertinggi pada natrium dihidrogen fosfat.'),
 2: (3, F, 'Alanin C₃H₇NO₂, Mr = 36 + 7 + 14 + 32 = 89. Persen massa C = 36/89 × 100% = 40,45%.'),
 3: (3, F, 'Misal etana x L dan propana y L: x + y = 10 dan H₂O = 3x + 4y = 36, sehingga y = 6 dan x = 4. CO₂ = 2x + 3y = 8 + 18 = 26 L.'),
 4: (0, F, 'SO₂ = 0,0002% × 6 L = 1,2 × 10⁻⁵ L; pada 25 °C, 1 atm volume molar ≈ 24,45 L/mol, sehingga n ≈ 4,9 × 10⁻⁷ mol; molekul = 4,9 × 10⁻⁷ × 6,02 × 10²³ ≈ 2,95 × 10¹⁷.'),
 5: (3, F, 'CuO 39,75 g = 0,5 mol; C 3,0 g = 0,25 mol. Perbandingan 2 : 1 tepat habis, sehingga Cu = 0,5 mol × 63,5 = 31,75 g.'),
 6: ([F, T, T], F, 'KCl 29,8 g = 0,4 mol. (1) 0,6 mol HCl + 0,2 mol KOH menghasilkan 0,2 mol (Salah); (2) 0,4 mol HCl + 0,6 mol KOH menghasilkan 0,4 mol (Benar); (3) 0,4 mol HCl + 0,5 mol KOH menghasilkan 0,4 mol (Benar).'),
 7: ([0, 1, 3], T, 'Titik didih P sangat rendah (gas, LPG), Q sedang (bensin/minyak ringan), R tinggi (minyak pelumas), S paling tinggi (parafin/lilin). A, B, D sesuai; P bukan bahan bakar pesawat atau pelarut cair. PERIKSA: A (Q sebagai bensin) bergantung penafsiran grafik.'),
 8: ([T, T, F], F, '2 mol hidrokarbon menghasilkan 8 mol CO₂ dan 10 mol H₂O sehingga rumusnya C₄H₁₀ dengan 2 C primer dan 2 C sekunder: n-butana (struktur zigzag pada gambar). Titik didih n-butana (−0,5 °C) lebih tinggi daripada isobutana (−11,7 °C), jadi pernyataan 3 salah. Pernyataan 2 diubah dari gambar di dalam tabel menjadi rujukan ke gambar di atas.'),
 9: ([T, T, F], T, '|ΔHc| 1-butena (2.721) > 2-metil-1-propena (2.715): energi per mol lebih besar (Benar); isomer dengan kalor pembakaran lebih kecil lebih stabil (Benar); produk CO₂ berhibridisasi sp, bukan sp³ (Salah). PERIKSA: pernyataan 1 memakai istilah "efisiensi" yang dapat ditafsirkan lain.'),
 10: (4, F, 'Pasangan asam-basa konjugasi menurut Brønsted-Lowry: NH₄⁺ (asam) dan NH₃ (basa konjugasinya).'),
 11: (1, T, 'Lelehan X menghantarkan listrik (senyawa ion) dan larutan terang (elektrolit kuat); Y tidak menghantar dalam lelehan tetapi redup dalam larutan (kovalen, elektrolit lemah); Z tidak menghantar dalam lelehan tetapi terang dalam larutan (kovalen polar elektrolit kuat). X = Na₂S₂O₃ (ion) dan Y = CH₃COOH. PERIKSA: dugaan senyawa bergantung pada pengetahuan sifat Na₂S₂O₃.'),
 12: (1, F, 'Dalam 50 g sirup: dekstrometorfan 0,6/50 = 1,2% (> 1%), gula 10/50 = 20% (> 15%), perisa 0,2/50 = 0,4% (> 0,3%). Hanya pernyataan B yang benar: gula 20% melebihi batas aman.'),
 13: (1, T, 'Titik X berpotongan dua kurva biru (H₂O): titik tripel pelarut murni. H adalah titik didih larutan KBr (merah), E-F penurunan titik beku, G-H fase cair-gas, S pada kurva H₂O. PERIKSA: pembacaan diagram.'),
 14: (1, T, 'Metanol mudah menguap: tekanan uap larutan C tinggi. NaCl (elektrolit, 2 partikel) menurunkan tekanan uap paling besar (A terendah). PERIKSA: pilihan A juga memuat urutan tekanan uap tetapi alasannya keliru; pembacaan jarum alat ukur kurang jelas.'),
 15: (1, F, 'KCl 14,9 g = 0,2 mol dalam 1 L: M = 0,2 M; i = 2; π = M·R·T·i = 0,2 × 0,082 × 300 × 2 = 9,84 atm.'),
 16: (2, F, 'Propilen glikol C₃H₈O₂ Mr = 76: 1.140 g = 15 mol dalam 1 kg air, molal = 15; ΔTf = 1,86 × 15 = 27,9 °C; titik beku = −27,9 °C, lebih rendah daripada −22,3 °C: es tidak terbentuk.'),
 17: (4, F, 'Fenolftalein merah muda pada pH 8-10: Sr(OH)₂ (C) dan Ca(OH)₂ (D) basa, sedangkan HI, H₂SO₃, dan HClO₃ asam (tak berwarna): tak berwarna, tak berwarna, merah muda, merah muda, tak berwarna.'),
 18: (4, F, 'Rata-rata HCl 8,0 mL: n = 0,8 mmol = n NaOH dalam 20 mL, sehingga 0,04 M; sebelum pengenceran 10× menjadi 0,4 M = 16 g/L = 1,6%, jauh melebihi 0,1% pada label.'),
 19: (0, F, 'Setelah pencampuran [Ca²⁺] = 0,005 M dan [SO₄²⁻] = 0,01 M, Q = 5 × 10⁻⁵ > Ksp (2,4 × 10⁻⁶): terbentuk endapan.'),
 20: (2, F, 'Zat yang konsentrasinya menurun (NH₃ dan O₂) adalah reaktan; NO dan H₂O bertambah (produk).'),
 21: (1, T, 'Pada 500 °C konsentrasi C₂H₄ sisa lebih besar daripada 300 °C: kenaikan suhu mengurangi produk, reaksi eksoterm. Menurunkan suhu menaikkan Kc; kisaran 300-400 °C sesuai data grafik. PERIKSA: pilihan C (hingga 25 °C) juga menyatakan eksoterm tetapi di luar data.'),
 22: (2, F, 'Dari grafik: 2A + B ⇌ A₂B (A turun 4, B turun 2, A₂B naik 2): mol reaktan 3, mol produk 1. Tekanan dinaikkan: kesetimbangan bergeser ke kanan (jumlah mol lebih kecil).'),
 23: (0, F, 'Ketiganya menghasilkan 5 mol CO₂ per mol; n-pentana memiliki |ΔH| terbesar sehingga CO₂ per satuan energi paling sedikit: paling ramah lingkungan.'),
 24: (1, T, 'Elektron mengalir dari Y ke X (panah pada gambar): Y anode (oksidasi, massa berkurang) dan X katoda. PERIKSA: arah panah elektron pada gambar.'),
 25: (0, F, 'Cd bilangan oksidasinya naik dari 0 ke +2 (teroksidasi), sehingga Cd adalah reduktor.'),
}
QS = {1: 'Senyawa yang memiliki kandungan fosfor', 2: 'Berdasarkan struktur alanin', 3: 'Berapakah volume total gas', 4: 'Berapakah jumlah molekul', 5: 'Di laboratorium sekolah seorang murid',
 6: 'Secara teori, manakah komposisi', 7: 'Berdasarkan grafik, tentukan pasangan', 8: 'Bagaimana hasil analisis terhadap senyawa', 9: 'Bagaimana hasil analisis terhadap kedua isomer',
 10: 'Berdasarkan reaksi dan teori', 11: 'Berdasarkan data hasil percobaan', 12: 'Pernyataan manakah yang paling tepat', 13: 'Pernyataan yang tepat terkait diagram', 14: 'Berdasarkan wacana, pernyataan',
 15: 'Berapakah tekanan osmotik', 16: 'Berdasarkan wacana, apakah', 17: 'Berdasarkan data tersebut, dugaan', 18: 'Berdasarkan hasil titrasi', 19: 'Berdasarkan informasi tersebut, manakah',
 20: 'Berdasarkan grafik tersebut, reaktan', 21: 'Operator tersebut menggunakan', 22: 'Berdasarkan grafik reaksi', 23: 'Berdasarkan data yang diperoleh', 24: 'Dari informasi dan skema', 25: 'Zat apakah yang berperan'}
SUB = dict(zip('0123456789+-', '₀₁₂₃₄₅₆₇₈₉₊₋')); SUP = dict(zip('0123456789+-', '⁰¹²³⁴⁵⁶⁷⁸⁹⁺⁻'))
def uni(s):
    s = s.replace('\xa0', ' ')
    s = re.sub(r'\^\(\s*o\s*\)', '°', s)
    s = re.sub(r'\^\(\s*[—–−]\s*\)\^\(\s*(\d+)\s*\)', r'^(-\1)', s)
    def f(tabel):
        def g(m):
            t = m.group(1).replace(' ', '').replace('—', '-').replace('−', '-').replace('–', '-')
            return ''.join(tabel.get(c, c) for c in t)
        return g
    s = re.sub(r'_\(([^)]*)\)', f(SUB), s); s = re.sub(r'\^\(([^)]*)\)', f(SUP), s)
    s = s.replace('mol⁻K⁻', 'mol⁻¹ K⁻¹').replace('mol⁻ K⁻', 'mol⁻¹ K⁻¹').replace('C4H10', 'C₄H₁₀').replace('H₂O ⁺', 'H₂O⁺')
    s = re.sub(r'([₀-₉⁺⁻⁰-⁹])dan\b', r'\1 dan', s)
    return re.sub(r'(?m)^₃O⁺', 'H₃O⁺', s)
def gambar(k, teks):
    for i, u in enumerate(k['imgs']):
        f = KANON(PETA_G.get(u)); 
        if f == 'g008.png':   # panah kesetimbangan kecil: ditulis sebagai simbol
            teks = teks.replace(f'[IMG{i}]', ' ⇌ '); continue
        teks = teks.replace(f'[IMG{i}]', f'[gambar: @@{f}@@]' if f else '')
        if f: dipakai.add(f)
    return teks
def bersih(s):
    s = s.replace('\r', '')
    s = re.sub(r'[ \t]+\n', '\n', s.replace(' ', ' ')); s = re.sub(r'\n[ \t]+', '\n', s)
    return re.sub(r'\n{3,}', '\n\n', s).strip()
SUMBER_PETA = 'Pusat Asesmen Pendidikan, daya serap TKA SMA Kimia 2025/2026 (nasional)'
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
    teks = uni(gambar(k, bersih(k['stem'])))
    i0 = teks.index(QS[u]); bagian = [teks[:i0].strip(), teks[i0:]]
    if u == 8:
        dipakai.add('g005.png'); bagian[0] += '\n\nStruktur yang diajukan pada pernyataan kedua:\n\n[gambar: @@g005.png@@]'
    prompt = bagian[0].strip() + '\n\n[pertanyaan]\n\n' + bagian[1].strip()
    bentuk = k['bentuk']
    if 'Kategori' in bentuk:
        pern = [re.sub(r'^\|\s*|\s*\|$', '', r).split(' | ')[0].strip() for r in k['tabel'].split('\n')[1:]]
        pern = [uni(x) for x in pern]
        if u == 8: pern[1] = 'Struktur hidrokarbon tersebut sesuai dengan struktur pada gambar di atas.'
        assert len(pern) == 3 and len(kunci) == 3, u
        h = [c.strip() for c in k['tabel'].split('\n')[0].strip('| ').split(' | ')]; lab = [h[1], h[2]]
        tipe = 'statement_grid'; opt = {'statements': pern, 'answer_labels': lab, 'statement_label': 'Pernyataan'}
        benar = {'answers': kunci, 'grading_mode': 'proportional'}; jawab = [lab[0] if a else lab[1] for a in kunci]
    else:
        pil = []
        for x in k['opsi']:
            if x['imgs']:
                f = KANON(PETA_G[x['imgs'][0]]); dipakai.add(f); pil.append(f'[gambar: @@{f}@@]')
            else: pil.append(uni(bersih(x['teks'])))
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
json.dump({'format': 'tera/butir-impor@1', 'catatan': 'Try out TKA Kimia SMA, 25 contoh soal resmi Pusat Asesmen Pendidikan (daya serap TKA 2025/2026, Kimia SMA/SMK), urutan = urutan halaman daya serap. Kunci buatan Claude, perlu ditinjau guru Kimia.', 'butir': butir},
          open('butir-impor-tryout-sma-kimia.json', 'w'), ensure_ascii=False, indent=1)
json.dump(petaU, open('peta-kompetensi.json', 'w'), ensure_ascii=False, indent=1)
json.dump({'catatan': 'Kunci dikerjakan Claude; situs tidak menampilkan kunci.', 'kunci': {str(u): {'indikator': n, 'jenis': t, 'jawaban': j, 'alasan': a, 'periksa': p} for u, n, t, j, a, p, q in tinjau}}, open('kunci-buatan-claude.json', 'w'), ensure_ascii=False, indent=1)
md = ['# Tinjauan kunci: Try Out TKA Kimia SMA', '', 'Kunci dibuat Claude (situs sumber tidak menampilkan kunci), hasil penalaran. Mohon tinjau yang bertanda **PERIKSA**, idealnya oleh guru Kimia.', '', '| No | Indikator | Jenis | Pertanyaan | Kunci | Alasan | |', '|---|---|---|---|---|---|---|']
for u, n, t, j, a, p, q in sorted(tinjau, key=lambda x: (not x[5], x[0])):
    md.append(f"| {u} | {n} | {t} | {q[:70].replace('|', '/')} | {', '.join(j) if isinstance(j, list) else j} | {a.replace('|', '/')} | {'**PERIKSA**' if p else ''} |")
open('tinjauan-kunci.md', 'w').write('\n'.join(md) + '\n')
print('butir', len(butir), 'periksa', sum(1 for x in tinjau if x[5]))
