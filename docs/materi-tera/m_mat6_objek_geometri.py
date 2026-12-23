from h2 import *
from svg import fig, svg, _t
# Matematika 6 · Objek Geometri (kubus satuan, tampak, jaring-jaring). Skill materi-belajar v1, rumpun hitungan (SD).
# Rujukan: kisi-kisi TKA SD Matematika (bilangan: pecahan senilai, membandingkan, operasi pecahan; docs/tka-kemendikdasmen).
# Isi dirumuskan Tim penyusun soal Tera. Angka dicek di docs/materi-tera/soal/mat6_geometri_cek.py.
MAPEL = 'Matematika'; KELAS = 'Kelas 6'; SEMESTER = 1; KURIKULUM = 'TKA'
TOPIK = 'Objek Geometri'

_POS = [0, 1, 2, 3, 1, 2, 3, 0, 2, 3, 0, 1]
_n = [0]
BIRU, BIRU_T = '#dbe7ff', '#3b6fd8'
ORANYE, ORANYE_T = '#fde9c9', '#e8a33d'
HIJAU, HIJAU_T = '#d9f2e1', '#2e9e5b'


def cb(soal, opsi, benar, jelas):
    from html import escape
    opsi = list(opsi); t = _POS[_n[0] % len(_POS)]; _n[0] += 1
    opsi[benar], opsi[t] = opsi[t], opsi[benar]; benar = t
    return ('<div class="mc coba" data-jelas="' + escape(jelas, quote=True) + '"><p class="mc-tag">Cek pemahamanmu</p><p class="mc-tanya">' + soal + '</p>'
            + ''.join(f'<button type="button" class="opsi" data-benar="{1 if k == benar else 0}"><b>{"ABCD"[k]}</b><span>{x}</span></button>' for k, x in enumerate(opsi))
            + '<p class="mc-umpan" hidden></p><p class="mc-sumber">Sumber soal: Sora (Bank Soal)</p></div>')


def bar(y, n, k, teks, isi=BIRU, garis=BIRU_T, x0=24, lebar=272, tinggi=30, ukuran=14):
    """Satu batang pecahan: n bagian sama, k bagian pertama diwarnai. teks = label di kiri atas batang."""
    w = lebar / n; o = _t(x0, y - 9, teks, ukuran, True, '#1f2937', 'start')
    for i in range(n):
        o += f'<rect x="{x0 + i * w:.1f}" y="{y}" width="{w:.1f}" height="{tinggi}" fill="{isi if i < k else "#fff"}" stroke="{garis}" stroke-width="2"/>'
    return o


def lapisan(daftar, y0=150, w=36):
    """Tumpukan lapisan kubus satuan dari bawah: daftar = banyak kubus per lapisan (lebar relatif)."""
    o = ''
    for k, n in enumerate(daftar):
        lebar = n ** .5 * w if n > 1 else w
        x = 160 - lebar / 2; y = y0 - (k + 1) * 34
        o += f'<rect x="{x:.1f}" y="{y}" width="{lebar:.1f}" height="32" rx="4" fill="{[BIRU, HIJAU, ORANYE][k % 3]}" stroke="#64748b" stroke-width="2"/>' + _t(160, y + 16, f'lapisan {k + 1}: {n} kubus', 12, True)
    return o


def hero():
    o = f'<rect x="80" y="30" width="160" height="40" rx="6" fill="{BIRU}" stroke="{BIRU_T}" stroke-width="2"/><rect x="80" y="76" width="160" height="40" rx="6" fill="{ORANYE}" stroke="{ORANYE_T}" stroke-width="2"/>'
    o += _t(160, 50, 'lapisan 1: 6 × 3 = 18 kubus', 14, True) + _t(160, 96, 'lapisan 2: 6 × 3 = 18 kubus', 14, True)
    o += _t(160, 144, '36 kubus satuan, alas 6 × 3.\nBerapa lapisan tingginya?', 14, True, '#b42318')
    return fig(svg(o, 176, 'Tiga puluh enam kubus satuan disusun menjadi balok beralas 6 kali 3: berapa lapisan tingginya'))


def bertingkat():
    return fig(svg(lapisan([9, 4, 1]) + _t(160, 168, '9 + 4 + 1 = 14 kubus', 14, True, '#b42318'), 182, 'Menara tiga lapisan: 9, 4, dan 1 kubus, total 14'))


def jaring():
    """Jaring-jaring kubus: salib (benar) dan enam persegi sebaris (tidak bisa)."""
    o = ''
    for (c, r) in [(1, 0), (0, 1), (1, 1), (2, 1), (1, 2), (1, 3)]:
        o += f'<rect x="{30 + c * 30}" y="{14 + r * 30}" width="30" height="30" fill="{HIJAU}" stroke="{HIJAU_T}" stroke-width="2"/>'
    o += _t(75, 148, 'bisa jadi kubus', 12, True, '#1f7a46')
    for c in range(6):
        o += f'<rect x="{180 + c * 20}" y="64" width="20" height="20" fill="#fdecec" stroke="#d64545" stroke-width="2"/>'
    o += _t(240, 108, 'tidak bisa: sisinya\nbertumpuk', 12, True, '#b42318')
    return fig(svg(o, 160, 'Jaring-jaring salib enam persegi bisa dilipat menjadi kubus; enam persegi sebaris tidak bisa'))


def kubus_cat():
    o = ''
    for k, (a, t) in enumerate([('8', '3 sisi dicat (pojok)'), ('12', '2 sisi dicat (rusuk)'), ('6', '1 sisi dicat (pusat sisi)'), ('1', 'tidak dicat (di dalam)')]):
        y = 14 + k * 40
        o += f'<rect x="24" y="{y}" width="50" height="30" rx="8" fill="{[ORANYE, BIRU, HIJAU, "#eef2fb"][k]}"/>' + _t(49, y + 15, a, 15, True) + _t(90, y + 15, t, 13, True, '#1f2937', 'start')
    o += _t(160, 182, 'Total 8 + 12 + 6 + 1 = 27 kubus kecil', 13, True, '#4b5563')
    return fig(svg(o, 196, 'Kubus 3 kali 3 kali 3 dicat: 8 kubus bercat tiga sisi, 12 bercat dua sisi, 6 bercat satu sisi, 1 tidak bercat'))


MATERI = [
R(6, 1, TOPIK,
 ['Menghitung banyak kubus satuan pada balok dan susunan bertingkat', 'Membayangkan bangun dari tampak depan dan atas', 'Mengenali jaring-jaring dan bangun gabungan', 'Menghitung kubus bercat'],
[('Kembali ke kubus||Jawabannya: tinggi 2 lapisan',
   p('Satu lapisan beralas 6 × 3 berisi <b>6 × 3 = 18</b> kubus. Total 36 kubus, jadi banyak lapisan = 36 ÷ 18 = <b>2</b>.') +
   hero() +
   p('Kunci: <b>banyak kubus = kubus per lapisan × banyak lapisan</b>. Itu sama dengan rumus volume balok p × l × t.')),
  ('Menghitung kubus||Balok dari kubus satuan',
   p('Balok yang alasnya 4 kubus ke panjang dan 3 kubus ke lebar, tinggi 2 lapis: 4 × 3 × 2 = <b>24</b> kubus.') +
   cb('Balok disusun dari kubus satuan: alas 5 kubus × 4 kubus, tinggi 3 lapis. Banyak kubusnya adalah ...', ['60', '12', '47', '20'], 0,
      '5 × 4 = 20 kubus per lapisan, 3 lapisan: 20 × 3 = 60. Pilihan 20 hanya satu lapisan.')),
  ('Menghitung kubus||Susunan bertingkat',
   bertingkat() +
   p('Kalau lapisannya <b>tidak sama besar</b>, hitung tiap lapisan lalu <b>jumlahkan</b> (bukan dikalikan): 9 + 4 + 1 = <b>14</b>.') +
   cb('Menara tiga lapisan: bawah 3×3, tengah 2×2, atas 1 kubus. Total kubusnya adalah ...', ['14', '12', '27', '36'], 0,
      '9 + 4 + 1 = 14. Pilihan 27 salah karena menganggap semua lapisan 3×3 (3 × 9).')),
  ('Tampak depan dan atas||Membayangkan dari beberapa arah',
   p('Tampak depan "anak tangga" 1, 2, 3 kubus (kedalaman 1) berarti 1 + 2 + 3 = <b>6</b> kubus. Jika kedalamannya 2 lapis ke belakang, setiap kolom <b>digandakan</b>: 6 × 2 = <b>12</b>.') +
   cb('Tampak depan anak tangga naik 1, 2, 3 kubus, kedalaman 2 lapis ke belakang. Total kubusnya adalah ...', ['12', '6', '9', '10'], 0,
      'Tampak depan memuat 1 + 2 + 3 = 6 kubus per lapis. Dua lapis ke belakang: 6 × 2 = 12.')),
  ('Tampak depan dan atas||Rongga yang tak terlihat',
   p('Dari <b>depan</b> dan <b>atas</b> sama-sama persegi panjang belum tentu berarti balok penuh: bagian dalamnya bisa berongga dan tidak terlihat. Selalu cek jumlah kubus yang diberikan soal.') +
   cb('Kotak kado tampak persegi panjang dari depan dan dari atas (ukuran beda). Kesimpulan yang paling tepat: kotak itu ...', ['kemungkinan balok', 'pasti kubus', 'pasti tabung', 'tidak ada bangun yang sesuai'], 0,
      'Dua tampak persegi panjang berukuran beda sesuai dengan balok. Kubus mensyaratkan semua tampak persegi sama besar; tabung tampak lingkaran dari atas.')),
  ('Jaring-jaring||Dilipat jadi apa?',
   jaring() +
   p('Jaring-jaring kubus: <b>6 persegi sama besar</b> yang bila dilipat menutup kubus tanpa tumpang tindih. Jaring-jaring tabung: <b>2 lingkaran + 1 persegi panjang</b>. Jaring-jaring limas segiempat: <b>1 persegi + 4 segitiga</b>.') +
   cb('Jaring-jaring: 2 lingkaran dan 1 persegi panjang. Bila dilipat menjadi ...', ['tabung', 'kerucut', 'kubus', 'bola'], 0,
      'Dua lingkaran menjadi alas dan tutup, persegi panjang menjadi selimut tabung.')),
  ('Bangun gabungan||Sisi yang menyatu tidak terlihat',
   p('Kubus + limas segiempat di atasnya (seperti atap): kubus memperlihatkan 5 sisi (sisi atas tertutup), limas memperlihatkan 4 sisi segitiga. Sisi terlihat: 5 + 4 = <b>9</b>.') +
   cb('Balok sebagai badan rumah dengan prisma segitiga sebagai atap di atasnya. Sisi persegi/persegi panjang balok yang terlihat ada ...', ['5', '6', '4', '3'], 0,
      'Balok punya 6 sisi, sisi atas tertutup atap, jadi 5 sisi terlihat.')),
  ('Kubus bercat||Mengurai kubus 3 × 3 × 3',
   kubus_cat() +
   p('Kubus besar 3 × 3 × 3 dicat luar lalu dibongkar jadi 27 kubus kecil. Yang tepat <b>dua sisinya</b> tercat ada di rusuk (tanpa pojok): 12 kubus.') +
   cb('Kubus 3 × 3 × 3 dicat merah seluruh luarnya lalu dibongkar. Kubus kecil yang tepat dua sisinya tercat ada ...', ['12', '8', '6', '9'], 0,
      'Kubus dua sisi ada di tengah tiap rusuk: 12 rusuk × 1 = 12. Pojok (8) tercat tiga sisi dan pusat sisi (6) hanya satu.')),
  ('Biar tidak terjebak||Kesalahan yang sering terjadi',
   salah_benar(('Total kubus = lapisan 9 × 4 × 1 (dikali)', 'Jumlahkan lapisan yang tidak sama: 9 + 4 + 1 = 14'),
               ('Kubus 3×3×3: yang tercat dua sisi ada 8', 'Dua sisi: 12 (rusuk); pojok 8 tercat tiga sisi'),
               ('Dua tampak persegi panjang, pasti balok penuh', 'Bisa berongga; cek jumlah kubus yang diberikan'),
               ('Sisi yang tertutup tetap dihitung terlihat', 'Sisi yang menyatu tidak terlihat dari luar')) +
   cb('Menara: lapisan bawah 2×2, lapisan atas 1 kubus di tengah. Total kubus dihitung dengan ...', ['4 + 1 = 5', '4 × 1 = 4', '2 saja', '4 saja'], 0,
      'Lapisan yang tidak sama dijumlahkan: 4 + 1 = 5. Mengalikan hanya benar bila setiap lapisan sama.')),
],
[],
['<b>Kubus tadi:</b> alas 6 × 3 = 18 kubus per lapisan, 36 ÷ 18 = 2 lapisan.',
 'Balok kubus satuan: kubus per lapisan × banyak lapisan. Lapisan beda ukuran: jumlahkan.',
 'Tampak depan memberi kubus per lapis; kalikan kedalaman ke belakang.',
 'Jaring-jaring: kubus = 6 persegi (salib, bukan sebaris); tabung = 2 lingkaran + persegi panjang; limas segiempat = 1 persegi + 4 segitiga.',
 'Bangun gabungan: sisi yang menyatu tidak terlihat. Kubus bercat: pojok 8, rusuk 12, pusat sisi 6, dalam 1.'],
[]),
]
MATERI[0]['hero'] = hero()
MATERI[0]['hook'] = '<span class="hj">36 kubus satuan jadi satu balok. Setinggi apa?</span>Alasnya 6 kubus kali 3 kubus. Bisakah kamu menebak tingginya tanpa menyusun satu per satu?'
