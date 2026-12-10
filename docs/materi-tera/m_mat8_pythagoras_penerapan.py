from h2 import *
from svg import fig, svg, _t, foto, ai_gambar, gel_ai, teks_ai, pil_ai
# Matematika 8 · Penerapan Teorema Pythagoras (skill materi-belajar v0, rumpun hitungan).
# Rujukan konsep: Buku Siswa Matematika SMP/MTs Kelas VIII, Kurikulum Merdeka (Pusat Perbukuan Kemendikdasmen), Bab 2.D hlm. 84-89 dan Bab 2.E hlm. 90.
# Contoh dan angka: Tim penyusun soal Tera (bukan salinan buku). Angka kartu dihitung ulang di docs/materi-tera/soal/mat8_pythagoras_cek.py.
MAPEL = 'Matematika'; KELAS = 'Kelas 8'; SEMESTER = 1; KURIKULUM = 'Kurikulum Merdeka'
TOPIK = 'Penerapan Teorema Pythagoras'

_POS = [0, 1, 2, 3, 1, 2, 3, 0, 2, 3, 0, 1]  # sebaran kunci kartu: A3 B3 C3 D3
_n = [0]


def _f8(): return ai_gambar('https://fkieereilqfiqtjmpher.supabase.co/storage/v1/object/public/quiz-uploads/materi-foto/pyth_k8_ai.jpg', 'Tukang membentuk sudut siku di tanah dengan tali berbuhul 3 – 4 – 5', pil_ai(400, 34, 'tali berbuhul 3 – 4 – 5', 28))
def _f10(): return ai_gambar('https://fkieereilqfiqtjmpher.supabase.co/storage/v1/object/public/quiz-uploads/materi-foto/pyth_k10_ai.jpg', 'Siswa bersepeda memotong lapangan secara diagonal, jalan lurus lebih pendek dari jalan memutar', pil_ai(560, 40, 'waktu = jarak ÷ kecepatan', 26))


def cb(soal, opsi, benar, jelas):
    """Coba jawab dengan kunci dipindah ke posisi sasaran (sebaran kunci rata)."""
    from html import escape
    opsi = list(opsi); t = _POS[_n[0] % len(_POS)]; _n[0] += 1
    opsi[benar], opsi[t] = opsi[t], opsi[benar]; benar = t
    return ('<div class="mc coba" data-jelas="' + escape(jelas, quote=True) + '"><p class="mc-tag">Cek pemahamanmu</p><p class="mc-tanya">' + soal + '</p>'
            + ''.join(f'<button type="button" class="opsi" data-benar="{1 if k == benar else 0}"><b>{"ABCD"[k]}</b><span>{x}</span></button>' for k, x in enumerate(opsi))
            + '<p class="mc-umpan" hidden></p><p class="mc-sumber">Sumber soal: Sora (Bank Soal)</p></div>')


def rujuk(t):
    return ''  # rujukan per kartu dihapus (10 Des 2026, permintaan pemilik): sumber cukup di label soal dan dokumen audit


BUKU = 'Rujukan konsep: Buku Siswa Matematika SMP/MTs Kelas VIII, Kurikulum Merdeka (Pusat Perbukuan), '
TIM = ' Contoh dan angka: Tim penyusun soal Tera.'


def segi(t, a, m, nama=('', '', ''), label='Segitiga siku-siku'):
    """Segitiga siku-siku: siku di kiri bawah. t = sisi tegak, a = sisi alas, m = sisi miring (teks); nama = keterangan tiap sisi."""
    nt, na, nm = nama
    o = '<polygon points="104,28 104,148 274,148" fill="#dbe7ff" stroke="#3b6fd8" stroke-width="3" stroke-linejoin="round"/>'
    o += '<path d="M104 132 L120 132 L120 148" fill="none" stroke="#3b6fd8" stroke-width="2"/>'
    o += _t(94, 88, t + ('\n' + nt if nt else ''), 15, True, '#1f2937', 'end')
    o += _t(189, 170, a + (' · ' + na if na else ''), 15, True, '#1f2937')
    o += _t(206, 62, m + ('\n' + nm if nm else ''), 15, True, '#b42318', 'start')
    return fig(svg(o, 184, label))


def koord():
    """Bidang koordinat: A(-5,3), B(3,-4), titik siku C(3,3)."""
    px = lambda x: 60 + (x + 6) * 20
    py = lambda y: 20 + (4 - y) * 20
    o = ''
    for x in range(-6, 5): o += f'<line x1="{px(x)}" y1="20" x2="{px(x)}" y2="200" stroke="#e5e7ef" stroke-width="1"/>'
    for y in range(-5, 5): o += f'<line x1="60" y1="{py(y)}" x2="260" y2="{py(y)}" stroke="#e5e7ef" stroke-width="1"/>'
    o += f'<line x1="60" y1="{py(0)}" x2="260" y2="{py(0)}" stroke="#64748b" stroke-width="2"/><line x1="{px(0)}" y1="20" x2="{px(0)}" y2="200" stroke="#64748b" stroke-width="2"/>'
    o += f'<polygon points="{px(-5)},{py(3)} {px(3)},{py(3)} {px(3)},{py(-4)}" fill="#dbe7ff" fill-opacity=".6" stroke="#3b6fd8" stroke-width="2.5" stroke-dasharray="6 4"/>'
    o += f'<line x1="{px(-5)}" y1="{py(3)}" x2="{px(3)}" y2="{py(-4)}" stroke="#b42318" stroke-width="3"/>'
    for (x, y) in [(-5, 3), (3, -4)]: o += f'<circle cx="{px(x)}" cy="{py(y)}" r="5" fill="#b42318"/>'
    o += _t(px(-5), py(3) - 12, 'A(−5, 3)', 13, True, '#b42318')
    o += _t(px(3) - 22, py(-4) + 16, 'B(3, −4)', 13, True, '#b42318')
    o += _t((px(-5) + px(3)) / 2, py(3) - 10, '8 satuan', 13, True, '#1f2937')
    o += _t(px(3) + 34, (py(3) + py(-4)) / 2, '7 satuan', 13, True, '#1f2937')
    return fig(svg(o, 220, 'Jarak titik A dan B pada bidang koordinat'), 'Garis merah = jarak A ke B, sisi miring segitiga siku-siku')



def segi_taman(t, a, m, nama=('', '', ''), label='Segitiga siku-siku taman'):
    """Segitiga taman, arah sama dengan gambar halaman 1: siku di kanan bawah, sisi miring dari kiri bawah ke kanan atas."""
    nt, na, nm = nama
    o = '<polygon points="50,148 220,148 220,28" fill="#dbe7ff" stroke="#3b6fd8" stroke-width="3" stroke-linejoin="round"/>'
    o += '<path d="M204 148 L204 132 L220 132" fill="none" stroke="#3b6fd8" stroke-width="2"/>'
    o += _t(230, 88, t + ('\n' + nt if nt else ''), 15, True, '#1f2937', 'start')
    o += _t(135, 170, a + (' · ' + na if na else ''), 15, True, '#1f2937')
    o += _t(140, 52, m + ('\n' + nm if nm else ''), 15, True, '#b42318', 'end')
    return fig(svg(o, 184, label))


def kuadrat():
    """Teorema Pythagoras sebagai luas: kuadrat sisi (3-4-5 dikali 10) pada segitiga taman."""
    L, B, s = 96, 182, 24
    o = f'<rect x="{L}" y="{B}" width="{4*s}" height="{4*s}" fill="#fde9c9" stroke="#e8a33d" stroke-width="2"/>'
    o += f'<rect x="{L+4*s}" y="{B-3*s}" width="{3*s}" height="{3*s}" fill="#d9f2e1" stroke="#2e9e5b" stroke-width="2"/>'
    o += f'<polygon points="{L},{B} {L+4*s},{B-3*s} {L+4*s-3*s},{B-3*s-4*s} {L-3*s},{B-4*s}" fill="#fbdcdc" stroke="#d9534f" stroke-width="2"/>'
    o += f'<polygon points="{L},{B} {L+4*s},{B} {L+4*s},{B-3*s}" fill="#dbe7ff" stroke="#3b6fd8" stroke-width="3" stroke-linejoin="round"/>'
    def lab(cx, cy, simbol, atas, bawah, ukr):
        """Dua baris dengan tanda '=' sejajar: '= atas' di baris 1, '= bawah' di baris 2."""
        xe = cx - 14
        return (_t(xe - 4, cy - ukr * .7, simbol, ukr, True, '#1f2937', 'end') + _t(xe, cy - ukr * .7, '= ' + atas, ukr, True, '#1f2937', 'start')
                + _t(xe, cy + ukr * .7, '= ' + bawah, ukr, True, '#1f2937', 'start'))
    o += lab(L + 2 * s, B + 2 * s, 'b²', '40²', '1.600', 14)
    o += lab(L + 4 * s + 1.5 * s, B - 1.5 * s, 'a²', '30²', '900', 13)
    o += lab(L + 0.5 * s, B - 3.5 * s, 'c²', '50²', '2.500', 14)
    xs = L + 4 * s
    o += f'<path d="M{xs-12} {B} L{xs-12} {B-12} L{xs} {B-12}" fill="none" stroke="#3b6fd8" stroke-width="2"/>'
    o += _t(206, 22, 'c = sisi miring', 13, True, '#b42318', 'start') + _t(206, 40, 'terpanjang, di depan', 11, False, '#4b5563', 'start') + _t(206, 55, 'sudut siku-siku', 11, False, '#4b5563', 'start')
    o += _t(206, 76, 'a, b = dua sisi', 11.5, False, '#4b5563', 'start') + _t(206, 91, 'pengapit sudut siku', 11, False, '#4b5563', 'start')
    return fig(svg(o, 290, 'Kuadrat sisi 30, 40, dan 50: 900 + 1.600 = 2.500. Sisi miring c adalah yang terpanjang, di depan sudut siku-siku'))


def situasi():
    """Tiga situasi soal cerita dan sisi miringnya (tanpa tabel)."""
    def baris(y, gambar, judul, ket):
        return (f'<g transform="translate(0,{y})">{gambar}' + _t(150, 24, judul, 14, True, '#1f2937', 'start')
                + _t(150, 70, ket, 14, True, '#b42318', 'start') + '</g>')
    jalan = ('<polyline points="22,76 112,76 112,18" fill="none" stroke="#3b6fd8" stroke-width="5" stroke-linejoin="round"/>'
             '<line x1="22" y1="76" x2="112" y2="18" stroke="#d92d20" stroke-width="4" stroke-dasharray="7 5"/>')
    tangga = ('<line x1="30" y1="14" x2="30" y2="78" stroke="#64748b" stroke-width="6"/><line x1="30" y1="78" x2="118" y2="78" stroke="#64748b" stroke-width="4"/>'
              '<line x1="100" y1="78" x2="30" y2="26" stroke="#d92d20" stroke-width="5"/>')
    persegi = ('<rect x="22" y="18" width="94" height="58" fill="#dbe7ff" stroke="#3b6fd8" stroke-width="3"/>'
               '<line x1="22" y1="76" x2="116" y2="18" stroke="#d92d20" stroke-width="4" stroke-dasharray="7 5"/>')
    o = baris(0, jalan, 'Berjalan dua arah\nyang saling tegak lurus', 'sisi miring:\njarak lurus') + '<line x1="10" y1="96" x2="310" y2="96" stroke="#e5e7ef"/>'
    o += baris(100, tangga, 'Tangga bersandar\ndi dinding', 'sisi miring:\npanjang tangga') + '<line x1="10" y1="196" x2="310" y2="196" stroke="#e5e7ef"/>'
    o += baris(200, persegi, 'Persegi panjang', 'sisi miring:\ndiagonal')
    return fig(svg(o, 296, 'Tiga situasi soal cerita: berjalan dua arah, tangga, persegi panjang, dan sisi miringnya'))


def _tripel(judul, daftar):
    """Satu keluarga tripel: semua angka sama besar dan sama tebal, diberi jarak, bisa turun baris."""
    chip = ''.join('<span style="display:inline-block;margin:.25rem .35rem .25rem 0;padding:.3rem .6rem;border-radius:8px;background:#fff;border:1px solid #bfe3c9;font-weight:700;color:#1f2937">' + c + '</span>' for c in daftar)
    return '<div class="rumus" style="padding:.6rem .8rem;margin:.7rem 0"><div style="font-size:.78rem;font-weight:700;color:#1f7a45;margin-bottom:.15rem">' + judul + '</div>' + chip + '</div>'


def uji_kebalikan():
    """Dua segitiga digambar dari panjang sisinya: 7-24-25 (siku-siku) dan 7-9-12 (bukan)."""
    from math import sqrt
    def seg(a, b, cc, x0, ok, hit1, hit2):
        x = (b*b + cc*cc - a*a) / (2*cc); y = sqrt(b*b - x*x); k = min(130 / cc, 70 / y)
        A = (x0, 112); B = (x0 + cc*k, 112); C = (x0 + x*k, 112 - y*k)
        o = f'<polygon points="{A[0]:.1f},{A[1]:.1f} {B[0]:.1f},{B[1]:.1f} {C[0]:.1f},{C[1]:.1f}" fill="{"#dbe7ff" if ok else "#fdecec"}" stroke="{"#3b6fd8" if ok else "#d64545"}" stroke-width="3" stroke-linejoin="round"/>'
        if ok:
            ux, uy = (A[0]-C[0], A[1]-C[1]); vx, vy = (B[0]-C[0], B[1]-C[1]); nu, nv = sqrt(ux*ux+uy*uy), sqrt(vx*vx+vy*vy)
            p1 = (C[0]+ux/nu*10, C[1]+uy/nu*10); p3 = (C[0]+vx/nv*10, C[1]+vy/nv*10); p2 = (p1[0]+p3[0]-C[0], p1[1]+p3[1]-C[1])
            o += f'<polygon points="{C[0]:.1f},{C[1]:.1f} {p1[0]:.1f},{p1[1]:.1f} {p2[0]:.1f},{p2[1]:.1f} {p3[0]:.1f},{p3[1]:.1f}" fill="none" stroke="#3b6fd8" stroke-width="2"/>'
        o += _t((A[0]+B[0])/2, 128, str(cc), 13, True)
        o += _t((A[0]+C[0])/2 - 11, (A[1]+C[1])/2 - 2, str(b), 13, True, '#1f2937', 'end') + _t((B[0]+C[0])/2 + 11, (B[1]+C[1])/2 - 2, str(a), 13, True, '#1f2937', 'start')
        return o
    o = seg(7, 24, 25, 12, True, 0, 0) + seg(7, 9, 12, 182, False, 0, 0)
    o += _t(80, 150, '49 + 576 = 625 = 25²', 12.5, True, '#1f7a46') + _t(80, 168, 'cocok: siku-siku', 12, True, '#1f7a46')
    o += _t(240, 150, '49 + 81 = 130 ≠ 144', 12.5, True, '#b42318') + _t(240, 168, 'tidak cocok: bukan siku-siku', 12, True, '#b42318')
    return fig(svg(o, 180, 'Segitiga 7, 24, 25 siku-siku karena 49 + 576 = 625. Segitiga 7, 9, 12 bukan karena 49 + 81 = 130, bukan 144'))


def _hero():
    """Gambar pembuka: taman (gambar AI) + segitiga jalur pinggir 40 m + 30 m dan jalan pintas '? m' ditempel tepat dengan SVG."""
    S, Bp, C = (240, 362), (625, 362), (625, 76)
    o = f'<polyline points="{S[0]},{S[1]} {Bp[0]},{Bp[1]} {C[0]},{C[1]}" fill="none" stroke="#fff" stroke-width="18" stroke-linejoin="round" stroke-linecap="round" opacity=".9"/>'
    o += f'<polyline points="{S[0]},{S[1]} {Bp[0]},{Bp[1]} {C[0]},{C[1]}" fill="none" stroke="#b45309" stroke-width="9" stroke-linejoin="round" stroke-linecap="round"/>'
    o += f'<line x1="{S[0]}" y1="{S[1]}" x2="{C[0]}" y2="{C[1]}" stroke="#d92d20" stroke-width="7" stroke-dasharray="16 12" stroke-linecap="round"/>'
    o += '<path d="M595 362 v-30 h30" fill="none" stroke="#fff" stroke-width="7"/>'
    o += teks_ai(432, 408, '40 m') + teks_ai(650, 232, '30 m', anchor='start') + teks_ai(372, 196, '? m', 40, '#fecaca')
    o += '<rect x="58" y="12" width="262" height="112" rx="20" fill="#fff" fill-opacity=".92"/>'
    o += '<text x="76" y="44" font-size="25" fill="#475569">Lewat pinggir:</text><text x="76" y="80" font-size="32" font-weight="800" fill="#1f2937">40 + 30 = 70 m</text>'
    o += '<text x="76" y="114" font-size="27" fill="#475569">Jalan pintas: <tspan font-weight="800" fill="#d92d20" font-size="32">? m</tspan></text>'
    return ai_gambar('https://fkieereilqfiqtjmpher.supabase.co/storage/v1/object/public/quiz-uploads/materi-foto/pythagoras_taman_ai.jpg', 'Taman: lewat pinggir 40 m lalu 30 m (70 m) atau potong lewat rumput lewat jalan pintas yang panjangnya belum diketahui', o)


MATERI = [
R(8, 1, TOPIK,
 ['Menggunakan rumus Pythagoras untuk mencari sisi miring dan sisi tegak', 'Mengenali segitiga siku-siku dalam soal cerita (tangga, jarak berjalan, diagonal)',
  'Memakai tripel Pythagoras sebagai jalan pintas', 'Menghitung jarak dua titik pada bidang koordinat', 'Menyelesaikan soal cerita yang memuat jarak, kecepatan, dan waktu'],
[('Kembali ke taman||Jawabannya: jalan pintas 50 m',
   p('Lewat pinggir, kamu berjalan <b>40 m</b> lalu <b>30 m</b>. Jarak yang ditempuh: <b>40 + 30 = 70 m</b>.') +
   segi_taman('30 m', '40 m', '50 m', ('jalur pinggir', 'jalur pinggir', 'jalan pintas'), 'Segitiga siku-siku taman: sisi 30 m dan 40 m, sisi miring 50 m') +
   p('Lewat jalan pintas (sisi miring), kamu hanya berjalan <b>50 m</b>. Selisihnya 70 − 50 = <b>20 m</b>, jadi jalan pintas lebih dekat 20 m. Tapi dari mana angka 50 itu? Kita temukan di kartu berikutnya.')),
  ('Dari taman ke rumus||Taman tadi, kita hitung',
   segi_taman('30 m', '40 m', '? m', ('jalur pinggir', 'jalur pinggir', 'jalan pintas'), 'Segitiga siku-siku taman dengan sisi miring yang dicari') +
   fig(__import__('svg').langkah_aljabar([('c² = 30² + 40²', 'kuadratkan kedua jalur pinggir'), ('c² = 900 + 1.600 = 2.500', 'jumlahkan'), ('c = √2.500 = 50 m', 'tarik akar')], 'Menghitung jalan pintas taman')) +
   p('Dua jalur pinggir dikuadratkan, dijumlahkan, lalu diakar. Hasilnya 50 m, persis seperti tadi.')),
  ('Dari taman ke rumus||Inilah Teorema Pythagoras',
   kuadrat() +
   p('Gambar di atas menunjukkan idenya: persegi di sisi miring (<b>c²</b>) luasnya sama dengan jumlah luas dua persegi lainnya (<b>a² + b²</b>). Hitungannya: 900 + 1.600 = 2.500.') +
   rumus('a² + b² = c²') +
   p('<b>c</b> adalah sisi miring (jalan pintas, 50 m). <b>a</b> dan <b>b</b> dua sisi yang membentuk sudut siku-siku (jalur pinggir, 30 m dan 40 m). Cara menghitung tadi berlaku untuk <b>semua</b> segitiga siku-siku.') +
   cb('Taman lain punya jalur pinggir 9 m dan 12 m yang saling tegak lurus. Panjang jalan pintasnya adalah ...', ['21 m', '15 m', '108 m', '3 m'], 1,
      '9² + 12² = 81 + 144 = 225, dan √225 = 15. Jawaban 21 salah karena hanya menjumlah 9 + 12 tanpa mengkuadratkan.')),
  ('Kalau yang dicari sisi lain||Taman dibalik: mencari sisi tegak',
   p('Sekarang dibalik. Jalan pintas sudah diketahui <b>50 m</b>, satu jalur pinggir <b>30 m</b>. Berapa jalur pinggir yang lain?') +
   fig(__import__('svg').langkah_aljabar([('b² = 50² − 30²', 'sisi miring dikurangi sisi yang diketahui'), ('b² = 2.500 − 900 = 1.600', 'kurangkan'), ('b = √1.600 = 40 m', 'tarik akar')], 'Mencari jalur pinggir yang hilang')) +
   tb(['Yang dicari', 'Rumus', 'Operasi'], ('Sisi miring c', 'c = √(a² + b²)', '<b>jumlahkan</b> kuadrat, lalu akar'), ('Sisi tegak atau alas', 'a = √(c² − b²)', '<b>kurangkan</b> kuadrat, lalu akar')) +
   cb('Sisi miring 13 dan satu sisi siku-siku 5. Sisi siku-siku yang lain adalah ...', ['12', '18', '14', '8'], 0, '13² − 5² = 169 − 25 = 144, dan √144 = 12. Sisi miring diketahui, jadi dikurangi, bukan dijumlahkan.')),
  ('Pythagoras di kehidupan sehari-hari||Tangga dan layang-layang',
   foto('https://fkieereilqfiqtjmpher.supabase.co/storage/v1/object/public/quiz-uploads/materi-foto/tangga_dinding_800.jpg', 'Tangga merah bersandar miring pada dinding di dekat jendela', 'Tangga bersandar pada dinding',
        'Foto: Baltimore Heritage, <a href="http://creativecommons.org/publicdomain/zero/1.0/">CC0</a>, via <a href="https://commons.wikimedia.org/wiki/File:Ladder_leaning_against_the_wall,_Peabody_Institute,_1_E._Mount_Vernon_Place,_Baltimore,_MD_21202_(39542915101).jpg">Wikimedia Commons</a> · diubah: dikecilkan') +
   p('Tangga yang bersandar membentuk segitiga siku-siku yang sama dengan taman. Tangga adalah sisi miringnya: <b>tangga 10 m, kaki 6 m dari dinding</b>, maka tinggi ujungnya √(10² − 6²) = <b>8 m</b>.') +
   cb('Tali layang-layang 17 m, jarak mendatar kaki tali ke titik di bawah layang-layang 8 m. Tinggi layang-layang adalah ...', ['25 m', '9 m', '15 m', '12 m'], 2,
      '17² − 8² = 289 − 64 = 225, dan √225 = 15. Tali adalah sisi miring, jadi kuadratnya dikurangi. Angka 25 muncul bila 17 dan 8 dijumlahkan.')),
  ('Langkah pertama soal cerita||Cari dulu segitiga siku-sikunya',
   p('Soal cerita jarang menggambar segitiganya. Tugasmu: <b>gambar sketsa</b>, lalu tandai mana sisi miringnya.') +
   situasi() +
   p('Kunci kalimatnya: sisi miring <b>selalu yang terpanjang</b>. Jika hasilmu lebih pendek dari salah satu sisi lain, ada yang keliru.') +
   cb('Dina berjalan 9 m ke utara, lalu 12 m ke barat. Jarak lurus dari tempat awal ke tempat akhir adalah ...', ['21 m', '15 m', '108 m', '3 m'], 1,
      'Utara dan barat saling tegak lurus, jadi 9 dan 12 adalah dua sisi siku-siku. √(9² + 12²) = √(81 + 144) = √225 = 15. Angka 21 hanya menjumlah 9 + 12.') +
   rujuk(BUKU + 'Bab 2.D, permainan Bentengan (hlm. 84-85).' + TIM)),
  ('Cara sat-set tanpa menghitung akar||Tripel Pythagoras',
   _f8() +
   p('Angka taman kita, <b>30 – 40 – 50</b>, adalah kelipatan 10 dari <b>3 – 4 – 5</b>. Beberapa tiga bilangan bulat <b>selalu cocok</b> dengan rumus Pythagoras. Kalau kamu hafal polanya, sisi ketiga langsung ketahuan.') +
   _tripel('Keluarga 3 – 4 – 5', ['3 – 4 – 5', '6 – 8 – 10', '9 – 12 – 15', '12 – 16 – 20', '15 – 20 – 25']) +
   _tripel('Keluarga 5 – 12 – 13', ['5 – 12 – 13', '10 – 24 – 26']) +
   _tripel('Keluarga 8 – 15 – 17', ['8 – 15 – 17', '16 – 30 – 34']) +
   _tripel('Keluarga 7 – 24 – 25', ['7 – 24 – 25', '14 – 48 – 50']) +
   p('<b>Cara menghafal:</b> cukup hafal dua keluarga yang paling sering muncul, <b>3 – 4 – 5</b> dan <b>5 – 12 – 13</b>. Dua yang lain kenali saja kalau bertemu. Kelipatannya ikut berlaku: kalikan ketiga angka dengan bilangan yang sama.') +
   p('Bilangan terbesar di tripel selalu <b>sisi miring</b>.') +
   cb('Sisi tegak 15 dan sisi alas 20 (kelipatan 5 dari 3 – 4 – 5). Sisi miringnya adalah ...', ['25', '35', '30', '5'], 0, '15 = 3 × 5 dan 20 = 4 × 5, jadi sisi miring 5 × 5 = 25. Periksa: 15² + 20² = 225 + 400 = 625 = 25².') +
   rujuk(BUKU + 'Bab 2.B (Tripel Pythagoras).' + TIM)),
  ('Pythagoras di peta dan denah||Jarak dua titik pada bidang koordinat',
   p('Posisi di peta atau denah sering ditulis dengan <b>koordinat</b>. Jarak lurus antara dua titik pun ternyata sisi miring sebuah segitiga siku-siku.') +
   koord() +
   p('Dua titik pada bidang koordinat dapat dihubungkan menjadi <b>sisi miring</b>. Sisi tegaknya adalah <b>selisih x</b> dan <b>selisih y</b>.') +
   rumus('jarak = √[(x₂ − x₁)² + (y₂ − y₁)²]') +
   p('Contoh gambar: A(−5, 3) dan B(3, −4). Selisih x = 3 − (−5) = <b>8</b>, selisih y = −4 − 3 = <b>−7</b> (dikuadratkan menjadi 49). Jarak = √(64 + 49) = <b>√113</b> satuan.') +
   cb('Jarak antara titik (1, 2) dan (4, 6) adalah ...', ['5', '7', '25', '3'], 0, 'Selisih x = 3, selisih y = 4. √(3² + 4²) = √25 = 5 (tripel 3 – 4 – 5). Jawaban 7 hanya menjumlah 3 + 4.') +
   rujuk(BUKU + 'Bab 2.D (jarak antara dua titik, hlm. 85-87) dan Bab 2.E Rumus Jarak (pengayaan, hlm. 90).' + TIM)),
  ('Soal cerita lanjutan||Jarak, kecepatan, dan waktu',
   _f10() +
   p('Setelah jarak lurus ditemukan, soal sering melanjutkan: <b>berapa lama</b> menempuhnya? Ingat: <b>waktu = jarak ÷ kecepatan</b>.') +
   p('Contoh di gambar: lapangan berukuran 60 m × 80 m. Dimas bersepeda memotong lapangan secara diagonal, jaraknya √(3.600 + 6.400) = 100 m. Dengan kecepatan 5 m/detik, waktu = 100 ÷ 5 = <b>20 detik</b>.') +
   p('Contoh lain: perahu bergerak 9 km ke timur, lalu 12 km ke utara. Jika perahu kemudian menempuh jarak lurus kembali ke titik awal dengan kecepatan 30 km/jam, jarak lurus = √(81 + 144) = 15 km. Waktu = 15 ÷ 30 = 0,5 jam = <b>30 menit</b>.') +
   kotak('Samakan satuan dulu: km dengan km/jam, m dengan m/menit. 0,5 jam = 30 menit.') +
   cb('Sebuah perahu bergerak 6 km ke timur lalu 8 km ke utara. Perahu motor lain menempuh jarak lurus antara dua titik itu dengan kecepatan 40 km/jam. Waktu tempuhnya adalah ...', ['15 menit', '21 menit', '25 menit', '10 menit'], 0,
      'Jarak lurus = √(6² + 8²) = 10 km. Waktu = 10 ÷ 40 = 0,25 jam = 15 menit. Jawaban 21 menit muncul bila 6 + 8 = 14 km dipakai (14 ÷ 40 = 0,35 jam).') +
   rujuk(BUKU + 'Contoh 2.6 (hlm. 87-88).' + TIM)),
  ('Soal cerita lanjutan||Dua langkah Pythagoras',
   p('Beberapa soal memakai Pythagoras <b>dua kali</b>: sekali untuk keadaan awal, sekali untuk keadaan akhir, lalu dibandingkan.') +
   p('Contoh: tangga <b>25 m</b>. Mula-mula kaki tangga 7 m dari dinding, tingginya √(25² − 7²) = √(625 − 49) = <b>24 m</b>. Kaki digeser menjadi 15 m dari dinding, tingginya √(625 − 225) = <b>20 m</b>. Ujung tangga <b>turun 24 − 20 = 4 m</b>.') +
   cb('Tangga 13 m. Mula-mula kakinya 5 m dari dinding (tinggi 12 m). Kaki digeser sehingga 12 m dari dinding. Ujung tangga turun sejauh ...', ['7 m', '5 m', '12 m', '17 m'], 0,
      'Kaki 12 m: tinggi = √(13² − 12²) = √25 = 5 m. Turun = 12 − 5 = 7 m. Jawaban 17 hanya menjumlah 12 + 5.') +
   rujuk(BUKU + 'Bab 2.D, Contoh 2.7 (hlm. 88-89): menyelesaikan masalah lebih dari satu segitiga siku-siku.' + TIM)),
  ('Kebalikan Pythagoras||Apakah ini segitiga siku-siku?',
   p('Rumus Pythagoras juga bisa dibalik untuk <b>menguji</b>: jika tiga sisi cocok dengan rumus, segitiga itu pasti siku-siku.') +
   rumus('sisi terpanjang² = jumlah kuadrat dua sisi lain') +
   uji_kebalikan() +
   p('Contoh: sisi 7, 9, 12. Sisi terpanjang 12, 12² = 144. Dua sisi lain: 7² + 9² = 49 + 81 = 130. Karena 130 <b>tidak sama</b> dengan 144, segitiga itu <b>bukan</b> siku-siku.') +
   p('Selalu uji sisi <b>terpanjang</b> sebagai sisi miring. Menguji sisi yang lain memberi hasil yang keliru.') +
   cb('Tiga sisi manakah yang membentuk segitiga siku-siku?', ['6, 8, 11', '7, 24, 25', '5, 6, 9', '9, 12, 16'], 1,
      '7² + 24² = 49 + 576 = 625 = 25², jadi 7, 24, 25 siku-siku. Pilihan lain tidak cocok: 6² + 8² = 100 (bukan 121), 5² + 6² = 61 (bukan 81), 9² + 12² = 225 (bukan 256).') +
   rujuk(BUKU + 'Bab 2.A (kebalikan Teorema Pythagoras, Tabel 2.1); dibahas penuh pada topik Pengertian Teorema Pythagoras.' + TIM)),
  ('Biar tidak terjebak||Kesalahan yang sering terjadi',
   p('Kenali jebakan ini supaya tidak terkecoh pada soal. Contoh salah ditandai merah dan dicoret.') +
   segi_taman('? m', '5 m', '13 m', ('dicari', 'diketahui', 'sisi miring'), 'Sisi miring 13 diketahui, sisi tegak dicari: harus dikurangi, bukan dijumlah') +
   salah_benar(('Mencari sisi tegak dengan menjumlah: tegak = √(13² + 5²)', 'Sisi miring diketahui, jadi dikurangi: tegak = √(13² − 5²) = 12'),
               ('Berhenti di c² = 25 dan menjawab 25', 'Tarik akar: c = √25 = 5'),
               ('Menganggap sisi 9, 12, dan 15: 9² + 15² = 12²', 'Sisi miring yang terpanjang: 9² + 12² = 15²'),
               ('Mencampur satuan: 120 cm dengan 5 m', 'Samakan dulu: 120 cm = 1,2 m')) +
   cb('Sisi miring 13 dan satu sisi siku-siku 5. Sisi siku-siku lainnya dicari dengan ...', ['√(13² + 5²)', '√(13² − 5²)', '13 − 5', '13² − 5²'], 1,
      'Sisi miring sudah diketahui, jadi kuadrat sisi lain dikurangkan dari kuadrat sisi miring, lalu diakar: √(169 − 25) = √144 = 12. Pilihan C tidak mengkuadratkan; pilihan D lupa akar.') +
   rujuk(BUKU + 'Bab 2.A-2.D. Kesalahan umum dirumuskan Tim penyusun soal Tera.')),
  ('Resep untuk semua soal cerita||Soal cerita: lima langkah',
   p('Giliran kamu: taman baru dengan jalur pinggir <b>60 m</b> dan <b>80 m</b>. Dengan lima langkah ini, jalan pintasnya bisa kamu hitung sendiri.') +
   segi_taman('60 m', '80 m', '? m', ('jalur pinggir', 'jalur pinggir', 'jalan pintas'), 'Taman baru: jalur pinggir 60 m dan 80 m, jalan pintas dicari') +
   ol('<b>Baca</b> dan tandai angka serta satuan.', '<b>Gambar sketsa</b> segitiga siku-siku.', '<b>Tandai sisi miring</b> (jarak lurus, tangga, tali, diagonal).',
      'Pilih: sisi miring dicari → <b>jumlah</b>; sisi lain dicari → <b>kurang</b>. Lalu akar.', '<b>Periksa</b>: sisi miring harus yang terpanjang; tulis satuan di jawaban.') +
   cb('Tiang bendera setinggi 9 m. Tali dari puncak tiang diikat ke tanah pada titik 12 m dari kaki tiang. Panjang tali minimal adalah ...', ['15 m', '21 m', '3 m', '225 m'], 0,
      'Tiang dan tanah saling tegak lurus, jadi tali adalah sisi miring: √(9² + 12²) = √225 = 15 m. Angka 21 menjumlah 9 + 12, angka 3 mengurangkan.') +
   rujuk(BUKU + 'Bab 2.D. Langkah pengerjaan dirumuskan Tim penyusun soal Tera.')),
],
[],
['<b>Taman tadi:</b> jalur pinggir 70 m jadi jalan pintas 50 m, hemat 20 m, dihitung tanpa mengukur.',
 'Rumus Pythagoras: <b>a² + b² = c²</b>, dengan c sisi miring (sisi terpanjang, di depan sudut siku-siku).',
 'Mencari <b>sisi miring</b>: jumlahkan kuadrat kedua sisi siku-siku, lalu tarik akar.',
 'Mencari <b>sisi tegak atau alas</b>: kuadrat sisi miring dikurangi kuadrat sisi yang diketahui, lalu tarik akar.',
 'Pada soal cerita, gambar sketsa dan tandai sisi miring sebelum menghitung.',
 'Tripel Pythagoras (3-4-5, 5-12-13, 8-15-17, 7-24-25) dan kelipatannya mempercepat hitungan.',
 'Jarak dua titik: <b>√[(x₂ − x₁)² + (y₂ − y₁)²]</b>.',
 'Soal waktu: hitung jarak lurusnya dulu, lalu waktu = jarak ÷ kecepatan. Samakan satuannya.'],
[]),
]
MATERI[0]['hero'] = _hero()
MATERI[0]['hook'] = '<span class="hj">Lewat pinggir taman, atau potong lewat rumput?</span>Jalan pintas pasti lebih dekat. Tapi hemat berapa meter? Bisa dihitung tanpa mengukur.'
