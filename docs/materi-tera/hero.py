"""Gambar pembuka (kartu Tujuan belajar) khusus per topik: adegan dari ikon yang sesuai judul topik."""
from svg import W, WARNA, SIKLUS, svg, fig
from ikon import ikon

def _meja():
    o = '<ellipse cx="160" cy="150" rx="140" ry="12" fill="#e2e8f0"/>'
    o += ikon('monitor', 160, 74, 112) + ikon('tower', 62, 96, 80) + ikon('keyboard', 160, 138, 70) + ikon('mouse', 232, 134, 40) + ikon('speaker', 264, 98, 60)
    return svg(o, 168, 'Sistem komputer: monitor, CPU, keyboard, mouse, speaker')

def _hub(pusat, sat, label, warna='biru'):
    f, st = WARNA[warna]; n = len(sat)
    pos = {4: [(48, 42), (272, 42), (48, 128), (272, 128)], 3: [(52, 44), (268, 44), (160, 152)], 2: [(56, 85), (264, 85)]}[n]
    cy = 85 if n != 3 else 66
    o = f'<ellipse cx="160" cy="{cy}" rx="150" ry="76" fill="{f}" opacity=".45"/>'
    for x, y in pos: o += f'<line x1="160" y1="{cy}" x2="{x}" y2="{y}" stroke="{st}" stroke-width="3" stroke-dasharray="2 7" stroke-linecap="round"/>'
    o += f'<circle cx="160" cy="{cy}" r="50" fill="#fff" stroke="{st}" stroke-width="3"/>' + ikon(pusat, 160, cy, 70)
    for i, ((x, y), n_) in enumerate(zip(pos, sat)):
        f2, s2 = WARNA[SIKLUS[(i + 1) % 5]]
        o += f'<circle cx="{x}" cy="{y}" r="28" fill="{f2}" stroke="{s2}" stroke-width="2.5"/>' + ikon(n_, x, y, 38)
    return svg(o, 182 if n == 3 else 168, label)

# (kelas atau None, topik) -> adegan
HUB = {
 'Berpikir komputasional': ('bulb', ['tree', 'gear', 'flow', 'file'], 'Berpikir komputasional: ide, dekomposisi, pola, algoritma'),
 'Jaringan dan internet': ('globe', ['laptop', 'phone', 'router', 'tower'], 'Jaringan dan internet'),
 'Keamanan digital': ('shield', ['lock', 'phone', 'person'], 'Keamanan digital'),
 'Algoritma dan pemrograman dasar': ('flow', ['code', 'monitor', 'bulb'], 'Algoritma dan pemrograman'),
 'Analisis data sederhana': ('chart', ['db', 'file', 'lens'], 'Analisis data'),
 'Dampak sosial informatika': ('team', ['chat', 'phone', 'globe'], 'Dampak sosial informatika'),
 'Praktik lintas bidang': ('bulb', ['book', 'chart', 'team', 'gear'], 'Praktik lintas bidang'),
 'Dekomposisi dan pola': ('tree', ['folder', 'gear', 'file'], 'Dekomposisi dan pola'),
 'Jejak digital': ('person', ['phone', 'cloud', 'lens'], 'Jejak digital'),
 'Analisis data': ('chart', ['db', 'lens', 'file', 'binary'], 'Analisis data'),
 'Algoritma percabangan dan perulangan': ('flow', ['code', 'gear', 'bulb'], 'Percabangan dan perulangan'),
 'Jaringan komputer': ('router', ['laptop', 'tower', 'printer', 'phone'], 'Jaringan komputer'),
 'Pemrograman blok/teks': ('code', ['app', 'bug', 'pencil', 'binary'], 'Pemrograman'),
 'Dampak teknologi': ('robot', ['cart', 'cloud', 'phone'], 'Dampak teknologi'),
 'Abstraksi dan algoritma': ('lens', ['bulb', 'flow', 'folder'], 'Abstraksi dan algoritma'),
 'Pemrograman lanjutan': ('code', ['db', 'bug', 'gear'], 'Pemrograman lanjutan'),
 'Basis data sederhana': ('db', ['file', 'folder', 'lens'], 'Basis data'),
 'Etika dan keamanan digital': ('shield', ['lock', 'book', 'team'], 'Etika dan keamanan digital'),
 'Kecerdasan artifisial pengantar': ('robot', ['binary', 'chart', 'bulb'], 'Kecerdasan artifisial'),
 'Analisis data dan visualisasi': ('chart', ['lens', 'db', 'file'], 'Analisis data dan visualisasi'),
 'Proyek kolaborasi': ('team', ['file', 'chat', 'rocket'], 'Proyek kolaborasi'),
 'Asesmen akhir jenjang': ('book', ['pencil', 'bulb', 'rocket'], 'Asesmen akhir jenjang'),
 'Sistem komputer dan sistem operasi': ('gear', ['tower', 'app', 'monitor'], 'Sistem komputer dan sistem operasi'),
 'Algoritma dan pemrograman': ('code', ['flow', 'binary', 'bug'], 'Algoritma dan pemrograman'),
 'Proyek informatika': ('rocket', ['team', 'file', 'code'], 'Proyek informatika'),
 'Struktur data': ('tree', ['db', 'binary', 'folder'], 'Struktur data'),
 'Keamanan jaringan': ('shield', ['router', 'lock', 'bug'], 'Keamanan jaringan'),
 'Basis data': ('db', ['file', 'lens', 'lock'], 'Basis data'),
 'Algoritma lanjut': ('flow', ['tree', 'binary', 'lens'], 'Algoritma lanjut'),
 'Pemrograman berorientasi objek': ('app', ['tree', 'code', 'folder'], 'Pemrograman berorientasi objek'),
 'Pengembangan aplikasi web': ('laptop', ['code', 'app', 'phone', 'globe'], 'Pengembangan aplikasi web'),
 'Kecerdasan artifisial': ('robot', ['binary', 'db', 'lens'], 'Kecerdasan artifisial'),
 'Proyek': ('rocket', ['code', 'team', 'bug'], 'Proyek'),
 'Analisis data besar': ('db', ['cloud', 'chart', 'binary'], 'Analisis data besar'),
 'Kecerdasan artifisial lanjutan': ('robot', ['tree', 'chart', 'cloud'], 'Kecerdasan artifisial lanjutan'),
 'Etika dan hukum teknologi': ('book', ['shield', 'lock', 'team'], 'Etika dan hukum teknologi'),
 'Proyek lanjutan': ('rocket', ['team', 'flow', 'bug'], 'Proyek lanjutan'),
 'Persiapan asesmen akhir': ('book', ['pencil', 'bulb', 'lens'], 'Persiapan asesmen akhir'),
 'Portofolio proyek': ('folder', ['file', 'rocket', 'person'], 'Portofolio proyek'),
 'Karier bidang teknologi': ('person', ['code', 'shield', 'chart'], 'Karier bidang teknologi'),
 'Pengembangan aplikasi': ('phone', ['app', 'code', 'db'], 'Pengembangan aplikasi'),
}
# topik berjudul sama di kelas lain: variasi supaya tidak kembar
VARIAN = {
 ('Kelas 8', 'Praktik lintas bidang'): ('gear', ['db', 'bulb', 'chart'], 'Praktik lintas bidang'),
 ('Kelas 10', 'Praktik lintas bidang'): ('lens', ['book', 'robot', 'chart'], 'Praktik lintas bidang'),
 ('Kelas 10', 'Berpikir komputasional'): ('tree', ['flow', 'gear', 'binary'], 'Berpikir komputasional'),
 ('Kelas 10', 'Analisis data'): ('lens', ['chart', 'db', 'binary'], 'Analisis data'),
 ('Kelas 10', 'Jaringan dan internet'): ('globe', ['router', 'cloud', 'lock', 'laptop'], 'Jaringan dan internet'),
 ('Kelas 10', 'Dampak sosial informatika'): ('globe', ['team', 'chat', 'phone'], 'Dampak sosial informatika'),
}

def hero(kelas, topik):
    if topik == 'Sistem komputer': return fig(_meja())
    v = VARIAN.get((kelas, topik)) or HUB.get(topik)
    return fig(_hub(v[0], v[1], v[2])) if v else ''
