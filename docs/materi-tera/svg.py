import re
"""Pustaka ilustrasi SVG statis untuk kartu materi (tanpa <style>/skrip; hanya atribut, lolos pembersih)."""
from html import escape as e
W = 320
WARNA = {'biru': ('#dbe7ff', '#3b6fd8'), 'hijau': ('#d9f3e3', '#2e9e5b'), 'kuning': ('#fff1c9', '#d49a00'),
         'merah': ('#fde0e0', '#d64545'), 'ungu': ('#eadffb', '#7c4dcc'), 'abu': ('#eef1f6', '#64748b')}
SIKLUS = ['biru', 'hijau', 'kuning', 'ungu', 'merah']



from ikon import ikon, PETA
IKON = {
 'input':'keyboard','keyboard':'keyboard','masukan':'keyboard','output':'monitor','monitor':'monitor','keluaran':'monitor','visual':'chart','batang':'chart','garis':'chart','lingkaran':'chart','analis data':'chart','analisis':'chart','olah':'gear','pola':'gear','efisien':'bulb','fungsi':'gear',
 'proses':'cpu','cpu':'cpu','model':'cpu','belajar':'cpu','penyimpanan':'ssd','simpan':'ssd','tentukan':'bulb','kumpul':'folder','pc':'tower','hardware':'tower','perangkat keras':'tower','laptop':'laptop',
 'printer':'printer','switch':'router','wi-fi':'router','jaringan':'router','server':'db','basis data':'db','tabel':'db','data':'db','internet':'cloud','github':'cloud','kata sandi':'lock','kunci utama':'lock','kunci asing':'lock','enkripsi':'lock',
 'firewall':'shield','antivirus':'shield','akun aman':'shield','keamanan siber':'shield','software':'app','aplikasi':'app','ui':'app','ux':'app','brainware':'person','pengguna':'person','tamu':'person','pengembang':'person','bagi tugas':'person',
 'sistem operasi':'gear','otomatisasi':'gear','pelaksanaan':'gear','bangun':'gear','abstraksi':'bulb','simpul':'bulb','gagasan':'bulb','algoritma':'file','dokumentasi':'file','dokumen bersama':'file','srs':'file','kebutuhan':'file','karya':'file',
 'presentasi':'mic','mikrofon':'mic','speaker':'speaker','pengeras suara':'speaker','mouse':'mouse','tetikus':'mouse','flash disk':'flashdisk','ssd':'ssd','hard disk':'ssd','ram':'cpu','prosesor':'cpu','router':'router','speaker':'speaker','flashdisk':'flashdisk','dekomposisi':'folder','hki':'file','e-commerce':'laptop',
}
def emo(teks):
    t = teks.lower().replace('\n', ' ')
    cocok = [k for k in IKON if re.search(r'(?<![a-z])' + re.escape(k) + r'(?![a-z])', t)]
    return IKON[max(cocok, key=len)] if cocok else ''

def _t(x, y, teks, ukuran=12, tebal=False, warna='#1f2937', anchor='middle'):
    baris = teks.split('\n'); h = ukuran * 1.25
    y0 = y - (len(baris) - 1) * h / 2
    return ''.join(f'<text x="{x}" y="{y0 + i * h + ukuran * .35:.1f}" font-size="{ukuran}" text-anchor="{anchor}" fill="{warna}"' + (' font-weight="700"' if tebal else '') + f'>{e(b)}</text>' for i, b in enumerate(baris))

def _kotak(x, y, w, h, teks, warna, ukuran=12, tebal=True, r=10, emoji=None):
    f, st = WARNA[warna]; ukuran = max(ukuran, 13)
    n = emo(teks) if emoji is None else emoji
    o = f'<rect x="{x:.1f}" y="{y:.1f}" width="{w:.1f}" height="{h:.1f}" rx="{r}" fill="{f}" stroke="{st}" stroke-width="2"/>'
    if n and h >= 60:
        o += ikon(n, x + w / 2, y + h * .33, 30)
        o += _t(x + w / 2, y + h * .75, teks, ukuran, tebal)
    else:
        o += _t(x + w / 2, y + h / 2, teks, ukuran, tebal)
    return o

def _panah(x1, y1, x2, y2, warna='#64748b'):
    import math
    a = math.atan2(y2 - y1, x2 - x1); L = 7
    p1 = (x2 - L * math.cos(a - .5), y2 - L * math.sin(a - .5)); p2 = (x2 - L * math.cos(a + .5), y2 - L * math.sin(a + .5))
    return (f'<line x1="{x1:.1f}" y1="{y1:.1f}" x2="{x2:.1f}" y2="{y2:.1f}" stroke="{warna}" stroke-width="2" stroke-linecap="round"/>'
            f'<polygon points="{x2:.1f},{y2:.1f} {p1[0]:.1f},{p1[1]:.1f} {p2[0]:.1f},{p2[1]:.1f}" fill="{warna}"/>')

def svg(isi, tinggi, label):
    return f'<svg viewBox="0 0 {W} {tinggi}" role="img" aria-label="{e(label)}" xmlns="http://www.w3.org/2000/svg" font-family="system-ui,-apple-system,Segoe UI,sans-serif">{isi}</svg>'

def fig(isi_svg, ket=''):
    return '<figure class="gambar">' + isi_svg + (f'<figcaption>{e(ket)}</figcaption>' if ket else '') + '</figure>'

def foto(url, alt, ket, kredit):
    """Foto pihak ketiga berlisensi terbuka (standar 1.4b). `ket` = keterangan isi gambar (konteks bagi siswa);
    `kredit` = sumber/lisensi (boleh HTML). Wajib punya baris di docs/materi-tera/kredit-gambar.md."""
    return ('<figure class="gambar foto"><img src="' + url + '" alt="' + e(alt) + '" loading="lazy">'
            '<figcaption><span class="ket">' + ket + '</span><span class="kredit">' + kredit + '</span></figcaption></figure>')

def alur(items, label, warna=None, tinggi=104, ukuran=12):
    """Kotak berurutan dengan panah, mendatar. items: ['Input','Proses',...]"""
    n = len(items); gap = 22; w = (W - 16 - gap * (n - 1)) / n; o = ''
    for i, t in enumerate(items):
        x = 8 + i * (w + gap)
        o += _kotak(x, (tinggi - 70) / 2, w, 70, t, (warna or SIKLUS)[i % len(warna or SIKLUS)] if isinstance(warna, list) else (warna or SIKLUS[i % 5]), ukuran)
        if i < n - 1: o += _panah(x + w + 3, tinggi / 2, x + w + gap - 3, tinggi / 2)
    return svg(o, tinggi, label)

def kisi(items, label, kolom=2, tinggi_sel=58, ukuran=12):
    """Ikon besar di lingkaran lembut, nama tebal, keterangan kecil. Tanpa kotak bersarang."""
    kolom = min(kolom, 3); sel = 132; gap = 6; w = (W - gap * (kolom - 1)) / kolom; baris = -(-len(items) // kolom); o = ''
    for i, (j, k) in enumerate(items):
        cx = i % kolom * (w + gap) + w / 2; y = 4 + i // kolom * sel
        f, st = WARNA[SIKLUS[i % 5]]; n = emo(j)
        o += f'<circle cx="{cx:.1f}" cy="{y + 34}" r="34" fill="{f}"/>'
        o += ikon(n, cx, y + 34, 50) if n else _t(cx, y + 34, j[:1].upper(), 28, True, st)
        o += _t(cx, y + 80, j, 15, True)
        if k:
            import textwrap
            ls = textwrap.wrap(k.replace('\n', ' '), 15)[:2]
            o += _t(cx, y + 102 + (6 if len(ls) > 1 else 0), '\n'.join(ls), 12, False, '#475569')
    return svg(o, 4 + baris * sel, label)

def bintang(pusat, anak, label, tinggi=196):
    """Topologi bintang: satu pusat, simpul di sekeliling."""
    import math
    cx, cy = W / 2, tinggi / 2; n = len(anak); o = ''
    pos = []
    for i, t in enumerate(anak):
        a = -math.pi / 2 + 2 * math.pi * i / n
        pos.append((cx + 108 * math.cos(a), cy + 70 * math.sin(a)))
    for (x, y) in pos: o += f'<line x1="{cx}" y1="{cy}" x2="{x:.1f}" y2="{y:.1f}" stroke="#94a3b8" stroke-width="2"/>'
    for i, ((x, y), t) in enumerate(zip(pos, anak)): o += _kotak(x - 38, y - 15, 76, 30, t, SIKLUS[(i + 1) % 5], 10)
    o += f'<circle cx="{cx}" cy="{cy}" r="26" fill="#dbe7ff" stroke="#3b6fd8" stroke-width="2"/>' + _t(cx, cy, pusat, 11, True)
    return svg(o, tinggi, label)

def lapis(items, label, tinggi_baris=26, ukuran=12):
    """Lapisan bertumpuk (atas ke bawah), mis. model OSI."""
    o = ''
    for i, t in enumerate(items): o += _kotak(40, 4 + i * (tinggi_baris + 4), W - 80, tinggi_baris, f'{len(items) - i}. {t}' if False else t, SIKLUS[i % 5], ukuran, True, 8)
    return svg(o, 8 + len(items) * (tinggi_baris + 4), label)

def tumpuk(items, label, judul='', tinggi_baris=30):
    """Tumpukan (stack) dengan panah masuk/keluar di atas. items dari bawah ke atas."""
    n = len(items); h = 40 + n * (tinggi_baris + 4) + 10; o = ''
    x = 110; w = 100
    for i, t in enumerate(items):
        y = h - 8 - (i + 1) * (tinggi_baris + 4) + 4
        o += _kotak(x, y, w, tinggi_baris, t, SIKLUS[i % 5], 12)
    top = h - 8 - n * (tinggi_baris + 4)
    o += _panah(x - 40, 8, x - 40, top + tinggi_baris / 2 + 4, '#2e9e5b') + _t(x - 40, h - 6, 'masuk', 10, False, '#2e9e5b')
    o += _panah(x + w + 40, top + tinggi_baris / 2 + 4, x + w + 40, 8, '#d64545') + _t(x + w + 40, h - 6, 'keluar', 10, False, '#d64545')
    if judul: o += _t(W / 2, h - 6, judul, 12, True)
    return svg(o, h, label)

def antrean(items, label):
    """Antrean mendatar: masuk dari kanan, keluar dari kiri."""
    n = len(items); w = (W - 70) / n; o = ''
    for i, t in enumerate(items): o += _kotak(35 + i * w, 36, w - 4, 38, t, SIKLUS[i % 5], 12)
    o += _panah(4, 55, 32, 55, '#d64545') + _t(18, 88, 'keluar', 10, False, '#d64545')
    o += _panah(W - 4, 55, W - 32, 55, '#2e9e5b') if False else _panah(W - 32, 55, W - 4, 55, '#2e9e5b') + _t(W - 18, 88, 'masuk', 10, False, '#2e9e5b')
    return svg(o, 100, label)

def diagram_alir(label):
    """Diagram alir percabangan: Mulai → Kondisi? → ya/tidak → Selesai."""
    o = _kotak(110, 4, 100, 30, 'Mulai', 'hijau', 12, True, 15)
    o += _panah(160, 34, 160, 52)
    o += '<polygon points="160,52 232,86 160,120 88,86" fill="#fff1c9" stroke="#d49a00" stroke-width="2"/>' + _t(160, 86, 'nilai ≥ 75?', 12, True)
    o += _panah(88, 86, 52, 86) + _t(70, 76, 'tidak', 10, False, '#d64545')
    o += _panah(232, 86, 268, 86) + _t(250, 76, 'ya', 10, False, '#2e9e5b')
    o += _kotak(2, 70, 50, 32, 'Remedial', 'merah', 10, True, 8) + _kotak(268, 70, 50, 32, 'Lulus', 'hijau', 11, True, 8)
    o += _panah(27, 102, 140, 148) + _panah(293, 102, 180, 148)
    o += _kotak(110, 146, 100, 28, 'Selesai', 'abu', 12, True, 14)
    return svg(o, 180, label)

def pohon(akar, anak, label):
    """Pohon sederhana: satu akar, beberapa anak."""
    n = len(anak); w = (W - 16) / n; o = _kotak(110, 4, 100, 32, akar, 'biru', 12)
    for i, t in enumerate(anak):
        cx = 8 + w * (i + .5); o += f'<line x1="160" y1="36" x2="{cx:.1f}" y2="70" stroke="#94a3b8" stroke-width="2"/>' + _kotak(cx - w / 2 + 3, 70, w - 6, 32, t, SIKLUS[(i + 1) % 5], 11)
    return svg(o, 112, label)


def garis_bilangan(baris, a, b, label='Garis bilangan'):
    """baris: [(teks, titik, tertutup, arah('kanan'|'kiri'), bulat=[...])]. Lingkaran kosong/penuh + arah arsiran."""
    x0, x1 = 22, 298; st = (x1 - x0) / (b - a); px = lambda v: x0 + (v - a) * st
    kel = 1 if b - a <= 12 else 2; tinggi = 76; o = ''
    for r, (teks, t, tutup, arah, *sisa) in enumerate(baris):
        y = r * tinggi; ya = y + 44; w, c = WARNA['biru']
        o += _t(10, y + 12, teks, 16, True, '#1d3f91', 'start')
        o += f'<line x1="{x0 - 8}" y1="{ya}" x2="{x1 + 8}" y2="{ya}" stroke="#334155" stroke-width="2.5" stroke-linecap="round"/>'
        for v in range(int(a), int(b) + 1):
            o += f'<line x1="{px(v):.1f}" y1="{ya - 5}" x2="{px(v):.1f}" y2="{ya + 5}" stroke="#334155" stroke-width="2"/>'
            if (v - a) % kel == 0: o += _t(px(v), ya + 19, str(v), 12, False, '#475569')
        ujung = x1 + 8 if arah == 'kanan' else x0 - 8
        o += f'<line x1="{px(t):.1f}" y1="{ya}" x2="{ujung}" y2="{ya}" stroke="#3b6fd8" stroke-width="7" stroke-linecap="round" opacity=".75"/>'
        for v in (sisa[0] if sisa else []): o += f'<circle cx="{px(v):.1f}" cy="{ya}" r="5" fill="#2e9e5b" stroke="#fff" stroke-width="1.5"/>'
        o += f'<circle cx="{px(t):.1f}" cy="{ya}" r="8" fill="{"#3b6fd8" if tutup else "#fff"}" stroke="#3b6fd8" stroke-width="3"/>'
    if any(len(r) > 4 and r[4] for r in baris):
        yy = len(baris) * tinggi + 12
        o += f'<circle cx="26" cy="{yy}" r="5" fill="#2e9e5b"/>' + _t(38, yy, 'bilangan bulat yang memenuhi', 13, False, '#475569', 'start')
        return svg(o, len(baris) * tinggi + 24, label)
    return svg(o, len(baris) * tinggi + 4, label)

def peta_simbol(items, label='Simbol dan artinya'):
    """items: [(simbol, kata)] dalam dua kolom: simbol besar di kotak warna + keterangan."""
    w = (W - 10) / 2; o = ''; baris = -(-len(items) // 2)
    for i, (sim, kata) in enumerate(items):
        x = 2 + (i % 2) * (w + 6); y = 4 + (i // 2) * 64; f, c = WARNA[SIKLUS[i % 5]]
        o += f'<rect x="{x:.1f}" y="{y}" width="52" height="52" rx="14" fill="{f}" stroke="{c}" stroke-width="2.5"/>' + _t(x + 26, y + 26, sim, 26, True, c)
        import textwrap
        o += _t(x + 62, y + 26, '\n'.join(textwrap.wrap(kata, 14)[:3]), 13, False, '#1f2937', 'start')
    return svg(o, 8 + baris * 64, label)


# ---- Ilustrasi khusus Matematika --------------------------------------------------------------

def timbangan(label='Persamaan dan pertidaksamaan'):
    """Dua timbangan: seimbang (=) dan miring (<)."""
    import math
    o = ''
    def satu(cx, a, kiri, kanan, judul, sub, warna):
        f, c = WARNA[warna]; yb = 62; half = 44; r = math.radians(a)
        lx, ly = cx - half * math.cos(r), yb - half * math.sin(r); rx, ry = cx + half * math.cos(r), yb + half * math.sin(r)
        s = f'<path d="M{cx - 22} 150 L{cx} {yb + 6} L{cx + 22} 150 Z" fill="#e2e8f0" stroke="#334155" stroke-width="2.5" stroke-linejoin="round"/>'
        s += f'<line x1="{lx:.1f}" y1="{ly:.1f}" x2="{rx:.1f}" y2="{ry:.1f}" stroke="#334155" stroke-width="5" stroke-linecap="round"/><circle cx="{cx}" cy="{yb}" r="6" fill="#334155"/>'
        for (px_, py_), teks in (((lx, ly), kiri), ((rx, ry), kanan)):
            s += f'<line x1="{px_:.1f}" y1="{py_:.1f}" x2="{px_ - 15:.1f}" y2="{py_ + 34:.1f}" stroke="#64748b" stroke-width="2"/><line x1="{px_:.1f}" y1="{py_:.1f}" x2="{px_ + 15:.1f}" y2="{py_ + 34:.1f}" stroke="#64748b" stroke-width="2"/>'
            s += f'<path d="M{px_ - 22:.1f} {py_ + 34:.1f} h44 a22 20 0 0 1 -44 0 z" fill="{f}" stroke="{c}" stroke-width="2.5" stroke-linejoin="round"/>' + _t(px_, py_ + 70, teks, 15, True, '#1f2937')
        s += _t(cx, 168, judul, 15, True, c) + _t(cx, 187, sub, 12, False, '#475569')
        return s
    o += satu(76, 0, 'x + 2', '7', 'Persamaan  =', 'kedua sisi sama berat', 'hijau')
    o += satu(244, 13, 'x + 2', '7', 'Pertidaksamaan  <', 'sisi kiri lebih ringan', 'biru')
    return svg(o, 196, label)

def cermin_bilangan(label='Mengalikan dengan bilangan negatif'):
    """Garis bilangan −6..6: 2 < 5 dicerminkan terhadap 0 menjadi −2 > −5."""
    x0, x1 = 20, 300; st = (x1 - x0) / 12; px = lambda v: x0 + (v + 6) * st; ya = 118; o = ''
    o += f'<line x1="{x0 - 8}" y1="{ya}" x2="{x1 + 8}" y2="{ya}" stroke="#334155" stroke-width="2.5" stroke-linecap="round"/>'
    for v in range(-6, 7):
        o += f'<line x1="{px(v):.1f}" y1="{ya - 5}" x2="{px(v):.1f}" y2="{ya + 5}" stroke="#334155" stroke-width="2"/>'
        if v % 2 == 0 or abs(v) in (5,): o += _t(px(v), ya + 20, str(v).replace('-', '−'), 12, False, '#475569')
    for a, b_, c in ((2, -2, '#3b6fd8'), (5, -5, '#d64545')):
        h = 84 if a == 2 else 40
        o += f'<path d="M{px(a):.1f} {ya - 12} Q{px(0):.1f} {ya - 12 - (118 - h) * 1.0:.1f} {px(b_):.1f} {ya - 12}" fill="none" stroke="{c}" stroke-width="2.5" stroke-dasharray="5 4" stroke-linecap="round"/>'
        o += f'<path d="M{px(b_) - 5:.1f} {ya - 22} L{px(b_):.1f} {ya - 11} L{px(b_) + 6:.1f} {ya - 21}" fill="none" stroke="{c}" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/>'
    for v, c in ((2, '#3b6fd8'), (5, '#3b6fd8'), (-2, '#d64545'), (-5, '#d64545')):
        o += f'<circle cx="{px(v):.1f}" cy="{ya}" r="8" fill="{c}" stroke="#fff" stroke-width="2"/>'
    o += _t(px(0), 30, '× (−1)', 16, True, '#7c4dcc')
    o += _t(px(3.5), 168, '2 < 5', 20, True, '#3b6fd8') + _t(px(-3.5), 168, '−2 > −5', 20, True, '#d64545')
    return svg(o, 184, label)

def _bungkus(teks, maks=25):
    kata = teks.split(); baris = []; cur = ''
    for k in kata:
        if cur and len(cur) + 1 + len(k) > maks: baris.append(cur); cur = k
        else: cur = (cur + ' ' + k).strip()
    if cur: baris.append(cur)
    return baris

def langkah_aljabar(baris, label='Langkah penyelesaian'):
    """baris: [(ekspresi, catatan|None)]. Ekspresi besar di kiri, catatan operasi di samping panah (dibungkus bila panjang).
    Bila setiap ekspresi memuat ' = ', tanda sama dengan pertama disejajarkan atas-bawah."""
    n = len(baris); o = ''; y = 6; maks = 0
    ukr = lambda ex: 24 if len(ex) <= 13 else max(14, int(24 * 13 / len(ex)))
    sejajar = n > 0 and all(' = ' in ex for ex, _ in baris)
    if sejajar:
        kiri = [ex.split(' = ', 1)[0] for ex, _ in baris]
        xe = 16 + 14 + max(len(k) * ukr(ex) * .58 for k, (ex, _) in zip(kiri, baris))
    for i, (ex, cat) in enumerate(baris):
        ujung = i == n - 1
        bl = _bungkus(cat) if cat else []
        ph = 26 + 16 * max(0, len(bl) - 1)          # tinggi pil
        tinggi = 82 + (ph - 26)                       # tinggi satu baris langkah
        sz = ukr(ex); wr = '#14532d' if ujung else '#1f2937'
        if sejajar:
            k, r = ex.split(' = ', 1); r = '= ' + r
            lebar = max(170, xe + len(r) * sz * .58 + 14 - 16)
            if ujung: o += f'<rect x="16" y="{y}" width="{lebar:.0f}" height="40" rx="12" fill="#e8f6ec" stroke="#2e9e5b" stroke-width="2.5"/>'
            o += _t(f'{xe - 6:.0f}', y + 20, k, sz, True, wr, 'end') + _t(f'{xe:.0f}', y + 20, r, sz, True, wr, 'start')
            cx = 16 + lebar / 2 if ujung else xe
        else:
            if ujung: o += f'<rect x="16" y="{y}" width="170" height="40" rx="12" fill="#e8f6ec" stroke="#2e9e5b" stroke-width="2.5"/>'
            o += _t(101, y + 20, ex, sz, True, wr)
            cx = 101
        if cat:
            o += f'<line x1="101" y1="{y + 42}" x2="101" y2="{y + tinggi - 8}" stroke="#64748b" stroke-width="2.5" stroke-linecap="round"/><path d="M95 {y + tinggi - 15} L101 {y + tinggi - 7} L107 {y + tinggi - 15}" fill="none" stroke="#64748b" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/>'
            o += f'<rect x="124" y="{y + 46}" width="190" height="{ph}" rx="13" fill="#fff1c9" stroke="#d49a00" stroke-width="2"/>'
            for j, t in enumerate(bl): o += _t(219, y + 59 + 16 * j, t, 13, True, '#7a5a00')
        akhir = y + (46 + ph + 6 if cat else 46)
        maks = max(maks, akhir)
        y += tinggi if (cat and not ujung) else 82
    return svg(o, max(maks, 6) if n else 10, label)

def baris_kata(baris, label='Kata kunci soal cerita'):
    """baris: [(frasa, hasil, warna)]: frasa soal cerita → bentuk pertidaksamaan."""
    o = ''
    for i, (fr, hasil, wr) in enumerate(baris):
        y = 6 + i * 58; f, c = WARNA[wr]
        o += f'<rect x="4" y="{y}" width="158" height="44" rx="22" fill="#f1f5f9" stroke="#94a3b8" stroke-width="2"/>' + _t(83, y + 22, fr, 14, True)
        o += f'<line x1="168" y1="{y + 22}" x2="190" y2="{y + 22}" stroke="#64748b" stroke-width="2.5" stroke-linecap="round"/><path d="M184 {y + 16} L191 {y + 22} L184 {y + 28}" fill="none" stroke="#64748b" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/>'
        o += f'<rect x="198" y="{y}" width="118" height="44" rx="14" fill="{f}" stroke="{c}" stroke-width="2.5"/>' + _t(257, y + 22, hasil, 21, True, c)
    return svg(o, 6 + len(baris) * 58, label)


def ai_gambar(url, alt, lapisan='', kredit=''):
    """Gambar latar buatan AI (lihat docs/materi-tera/kredit-gambar.md) + lapisan SVG berkoordinat 800 x 450 (label/angka/gelembung
    ditempel sendiri karena AI tak andal untuk teks dan geometri). Watermark sumber dipertahankan."""
    return ('<figure class="gambar foto"><svg viewBox="0 0 800 450" role="img" aria-label="' + e(alt) + '" xmlns="http://www.w3.org/2000/svg" '
            'font-family="system-ui,-apple-system,Segoe UI,sans-serif" style="width:100%;height:auto;display:block;border-radius:14px">'
            '<image href="' + url + '" x="0" y="0" width="800" height="450" preserveAspectRatio="xMidYMid slice"/>' + lapisan + '</svg>' +
            (('<figcaption><span class="kredit">' + kredit + '</span></figcaption>') if kredit else '') + '</figure>')

def gel_ai(x, y, w, h, ex, ey, nama, teks, ukuran=30):
    """Gelembung ucapan di atas gambar AI: kotak putih bergaris biru, ekor menuju (ex, ey)."""
    mx = min(max(ex, x + 24), x + w - 24)
    o = f'<polygon points="{mx - 14},{y + h - 2} {mx + 14},{y + h - 2} {ex},{ey}" fill="#f2f6ff" stroke="#3b6fd8" stroke-width="5" stroke-linejoin="round"/>'
    o += f'<rect x="{x}" y="{y}" width="{w}" height="{h}" rx="22" fill="#f2f6ff" stroke="#3b6fd8" stroke-width="5"/>'
    o += f'<polygon points="{mx - 11},{y + h - 4} {mx + 11},{y + h - 4} {mx},{y + h + 6}" fill="#f2f6ff"/>'
    o += f'<text x="{x + 18}" y="{y + 28}" font-size="22" fill="#475569">{e(nama)}</text>'
    o += f'<text x="{x + 18}" y="{y + 28 + ukuran + 4}" font-size="{ukuran}" font-weight="700" fill="#1f2937">{e(teks)}</text>'
    return o

def teks_ai(x, y, t, ukuran=34, warna='#fff', anchor='middle', garis='#111827'):
    """Teks berkontur gelap agar terbaca di atas gambar."""
    return (f'<text x="{x}" y="{y}" font-size="{ukuran}" font-weight="800" text-anchor="{anchor}" fill="{warna}" stroke="{garis}" stroke-width="{ukuran * .22:.1f}" '
            f'paint-order="stroke" stroke-linejoin="round">{e(t)}</text>')


def panah_himpunan(kiri, kanan, pasangan, label, nk='A', nb='B', merah=(), tinggi_min=0):
    """Diagram panah dua himpunan. pasangan = [(i_kiri, i_kanan)]; merah = indeks pasangan yang disorot merah."""
    n = max(len(kiri), len(kanan)); h = max(n * 30 + 62, tinggi_min)
    yk = lambda i, tot: 52 + i * 30 + (n - tot) * 15
    o = ''
    for cx, nm in ((80, nk), (240, nb)):
        o += f'<ellipse cx="{cx}" cy="{h/2+8:.0f}" rx="68" ry="{(n*30+30)/2:.0f}" fill="#f4f7ff" stroke="#9fb4e6" stroke-width="2"/>' + _t(cx, 16, nm, 15, True, '#3b6fd8')
    for i, t in enumerate(kiri): o += _t(80, yk(i, len(kiri)), t, 13.5, True)
    for i, t in enumerate(kanan): o += _t(240, yk(i, len(kanan)), t, 13.5, True)
    for k, (a, b) in enumerate(pasangan):
        w = '#d64545' if k in merah else '#3b6fd8'
        o += _panah(80 + 32, yk(a, len(kiri)), 240 - 34, yk(b, len(kanan)), w)
    return fig(svg(o, h, label))


def cartesius(xs, ys, titik, label, xn='', yn=''):
    """Bidang Cartesius kategori/angka: xs, ys = daftar label sumbu; titik = [(i_x, i_y)]."""
    g = 34; L = 66; B = len(ys) * g + 18; h = B + 34
    o = f'<line x1="{L}" y1="{B}" x2="{L+len(xs)*g+8}" y2="{B}" stroke="#64748b" stroke-width="2"/><line x1="{L}" y1="{B}" x2="{L}" y2="8" stroke="#64748b" stroke-width="2"/>'
    for i, t in enumerate(xs): o += _t(L + (i + 1) * g - g / 2 + 0, B + 16, t, 12.5) + f'<line x1="{L+(i+1)*g-g/2}" y1="{B}" x2="{L+(i+1)*g-g/2}" y2="{B-4}" stroke="#64748b"/>'
    for j, t in enumerate(ys): o += _t(L - 8, B - (j + 1) * g + g / 2, t, 12.5, False, '#1f2937', 'end')
    for a, b in titik:
        px, py = L + (a + 1) * g - g / 2, B - (b + 1) * g + g / 2
        o += f'<line x1="{px}" y1="{B}" x2="{px}" y2="{py}" stroke="#c9d6f5" stroke-dasharray="3 3"/><line x1="{L}" y1="{py}" x2="{px}" y2="{py}" stroke="#c9d6f5" stroke-dasharray="3 3"/><circle cx="{px}" cy="{py}" r="6" fill="#3b6fd8"/>'
    if xn: o += _t(L + len(xs) * g + 4, B + 16, xn, 13, True, '#3b6fd8', 'end')
    if yn: o += _t(L + 10, 12, yn, 13, True, '#3b6fd8', 'start')
    return fig(svg(o, h, label))


def pil_ai(x, y, t, ukuran=26, isi='#f2f6ff', garis='#3b6fd8', teks='#1f2937'):
    """Label berbentuk pil berpusat di (x, y) di atas gambar AI; dipakai juga untuk menutup tulisan AI yang keliru."""
    w = len(t) * ukuran * .56 + 36; h = ukuran + 18
    return (f'<rect x="{x - w / 2:.0f}" y="{y - h / 2:.0f}" width="{w:.0f}" height="{h}" rx="{h / 2:.0f}" fill="{isi}" stroke="{garis}" stroke-width="4"/>'
            f'<text x="{x}" y="{y + ukuran * .35:.0f}" font-size="{ukuran}" font-weight="800" text-anchor="middle" fill="{teks}">{e(t)}</text>')
