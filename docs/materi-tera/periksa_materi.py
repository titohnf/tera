"""Pemeriksa otomatis materi kartu Belajar (lapis 1, 10 Des 2026). Membaca docs/materi-tera/hasil/<nama>.json.
Aturan berasal dari docs/standar-belajar/kontrak-kartu-matematika.md dan standar-materi-belajar.md. Hanya memeriksa yang BISA dihitung;
mutu isi, hook, dan gambar tetap perlu mata manusia (tinjauan 5 menit).
Pakai:  python3 -I docs/materi-tera/periksa_materi.py [--tanpa-ai] [nama ...]   (tanpa nama = tiga topik matematika)
Keluar 1 bila ada GAGAL. TEGUR = perlu dilihat, tidak menggagalkan."""
import json, re, sys
from collections import Counter
DIR = 'docs/materi-tera/hasil/'
TANPA_AI = '--tanpa-ai' in sys.argv
BAHASA = False
BAWAAN = ['mat8_pythagoras_penerapan', 'mat9_ptlsv', 'mat8_relasi_fungsi']

def teks(s): return re.sub(r'\s+', ' ', re.sub(r'<[^>]+>', ' ', s)).strip()

def periksa(nama):
    global BAHASA
    BAHASA = '--bahasa' in sys.argv or nama.startswith('bin')
    m = json.load(open(DIR + nama + '.json'))[0]; h = m['html']
    kartu = []
    for at, s in re.findall(r'<section([^>]*)>(.*?)</section>', h, re.S):
        j = re.search(r'<h2>([^<]*)</h2>', s)
        kartu.append(dict(judul=j.group(1) if j else '', kicker=(re.search(r'data-kicker="([^"]*)"', at) or [None, ''])[1],
                          cek=len(re.findall(r'class="mc coba"', s)), gambar=len(re.findall(r'<svg|<img', s)), kata=len(teks(s).split()), html=s, lx='class="lx"' in s))
    hasil = []   # (status, aturan, pesan)
    def ok(a, p=''): hasil.append(('LULUS', a, p))
    def gagal(a, p): hasil.append(('GAGAL', a, p))
    def tegur(a, p): hasil.append(('TEGUR', a, p))
    n = len(kartu)
    # 1 jumlah kartu
    pem = next((i for i, k in enumerate(kartu) if k['kicker'].lower().startswith('inti selesai')), None)
    if pem is None:
        (ok if n <= 15 else gagal)('jumlah kartu', f'{n} kartu tanpa pembatas Inti (batas 15)')
    else:
        inti, lanj = pem, n - pem - 2   # pembatas dan rangkuman tidak dihitung
        (ok if inti <= 14 else gagal)('jumlah kartu Inti', f'{inti} (batas 14)'); (ok if lanj <= 8 else gagal)('jumlah kartu Lanjutan', f'{lanj} (batas 8)')
        if not all(k['kicker'].startswith('Lanjutan') for k in kartu[pem + 1:-1]): gagal('label Lanjutan', 'kartu sesudah pembatas harus berlabel "Lanjutan · …"')
    # 2 hook dan jawabannya
    if kartu[0]['gambar'] == 0: gagal('hook bergambar', 'kartu 1 tanpa gambar')
    else: ok('hook bergambar')
    ai = bool(re.search(r'materi-foto/[^"\s]*_ai\.jpg', kartu[0]['html']))
    (ok if ai else (tegur if TANPA_AI else gagal))('hook memakai gambar AI (standar v3.2)', 'halaman 1 belum memakai gambar AI (berkas *_ai.jpg)')
    if BAHASA:
        (ok if any(k['judul'].lower().startswith('jawabannya') for k in kartu) else gagal)('ada kartu "Jawabannya…" untuk hook (rumpun bahasa: boleh di kartu belakang)', 'tidak ada kartu berjudul "Jawabannya…"')
    else:
        (ok if kartu[1]['judul'].lower().startswith('jawabannya') else gagal)('kartu 2 menjawab hook', f'judul kartu 2: "{kartu[1]["judul"]}"')
    # 3 label konteks
    tanpa = [i + 1 for i, k in enumerate(kartu) if i > 0 and k['judul'] != 'Rangkuman' and not k['kicker']]
    (ok if not tanpa else gagal)('label konteks tiap kartu', f'kartu tanpa label: {tanpa}')
    # 4 cek
    banyak = [i + 1 for i, k in enumerate(kartu) if k['cek'] > 1]
    (ok if not banyak else gagal)('maks. satu "Cek pemahamanmu" per kartu', f'kartu dengan >1 cek: {banyak}')
    tot = sum(k['cek'] for k in kartu)
    (ok if tot >= 6 else gagal)('jumlah cek', f'{tot} cek (minimal 6)')
    # 5 sebaran kunci
    kunci = Counter()
    for mm in re.finditer(r'class="mc coba".*?</div>', h, re.S):
        o = re.findall(r'data-benar="(\d)"', mm.group(0))
        if '1' in o: kunci['ABCD'[o.index('1')]] += 1
    if tot >= 8:
        bagi = {x: kunci.get(x, 0) / tot for x in 'ABCD'}; buruk = {x: f'{v:.0%}' for x, v in bagi.items() if v < .15 or v > .40}
        (ok if not buruk else gagal)('sebaran kunci cek', f'{dict(kunci)}' + (f'; di luar 15-40%: {buruk}' if buruk else ''))
    else: tegur('sebaran kunci cek', f'cek terlalu sedikit untuk dinilai ({dict(kunci)})')
    # 6 kartu Contoh/TKA dimatikan
    c = [i + 1 for i, k in enumerate(kartu) if k['lx'] or k['judul'].startswith('Contoh')]
    (ok if not c else gagal)('kartu Contoh (soal TKA) mati', f'kartu: {c}')
    # 7 label sumber dan pembahasan cek
    cek_html = re.findall(r'class="mc coba" data-jelas="([^"]*)"', h)
    (ok if all(len(x) >= 25 for x in cek_html) else gagal)('cek punya pembahasan', f'{sum(len(x) < 25 for x in cek_html)} cek terlalu pendek')
    (ok if h.count('Sumber soal: Sora (Bank Soal)') == len(cek_html) else gagal)('label sumber tiap cek', f'{h.count("Sumber soal: Sora (Bank Soal)")} label untuk {len(cek_html)} cek')
    # 8 gambar beralt
    tanpa_alt = len(re.findall(r'<img(?![^>]*alt="[^"]+")', h)) + len(re.findall(r'<svg(?![^>]*aria-label="[^"]+")', h))
    (ok if tanpa_alt == 0 else gagal)('gambar punya teks alternatif', f'{tanpa_alt} gambar tanpa alt')
    # 9 teks AI
    (ok if 'bantuan AI' not in h and 'dibuat dengan AI' not in h else gagal)('tanpa "dibuat dengan AI" di layar siswa')
    # 10 padat teks
    padat = [i + 1 for i, k in enumerate(kartu) if k['kata'] > 130 and k['gambar'] == 0 and k['judul'] != 'Rangkuman']
    (ok if not padat else tegur)('kartu padat teks tanpa gambar (>130 kata)', f'kartu: {padat}')
    run = 0; maks = 0; ujung = 0
    for i, k in enumerate(kartu[:-1]):
        run = run + 1 if k['gambar'] == 0 else 0
        if run > maks: maks, ujung = run, i + 1
    (ok if maks <= 2 else tegur)('kartu berturut-turut tanpa gambar', f'terpanjang {maks} (berakhir di kartu {ujung}); batas 2')
    # 11 rangkuman kembali ke hook
    r = re.search(r'<li[^>]*>(.*?)</li>', kartu[-1]['html'], re.S)
    (ok if r and re.search(r'tadi|kembali', teks(r.group(1)), re.I) else tegur)('butir pertama rangkuman kembali ke hook', 'butir pertama: ' + (teks(r.group(1))[:60] if r else 'tidak ada'))
    # 12 panjang kartu
    panjang = [i + 1 for i, k in enumerate(kartu) if k['kata'] > 220]
    (ok if not panjang else tegur)('kartu terlalu panjang (>220 kata)', f'kartu: {panjang}')
    return n, hasil

def main():
    nama = [a for a in sys.argv[1:] if not a.startswith('--')] or BAWAAN; ada_gagal = False
    for nm in nama:
        n, hasil = periksa(nm); g = sum(1 for s, *_ in hasil if s == 'GAGAL'); t = sum(1 for s, *_ in hasil if s == 'TEGUR')
        print(f'\n== {nm}: {n} kartu | GAGAL {g} | TEGUR {t} | LULUS {len(hasil) - g - t}')
        for s, a, p in hasil:
            if s != 'LULUS': print(f'  {s:5} {a}: {p}')
        ada_gagal |= g > 0
    print('\nSELESAI: ' + ('ada GAGAL' if ada_gagal else 'tidak ada GAGAL'))
    sys.exit(1 if ada_gagal else 0)
main()
