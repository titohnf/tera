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
    n = ''  # ikon hiasan dimatikan; diagram hanya memuat teks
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
