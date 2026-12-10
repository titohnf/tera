from h2 import *
from svg import fig, svg, _t, ai_gambar, pil_ai, panah_himpunan, cartesius, langkah_aljabar
# Matematika 8 · Relasi dan Fungsi. Uji kontrak kartu (docs/standar-belajar/kontrak-kartu-matematika.md) pada topik abstrak, 10 Des 2026.
# Rujukan konsep: Buku Siswa Matematika SMP/MTs Kelas VIII, Kurikulum Merdeka (Pusat Perbukuan Kemendikdasmen), Bab 4 hlm. 137-206.
# Contoh dan angka: Tim penyusun soal Tera. Angka kartu dihitung ulang di docs/materi-tera/soal/mat8_relasi_fungsi_cek.py.
MAPEL = 'Matematika'; KELAS = 'Kelas 8'; SEMESTER = 1; KURIKULUM = 'Kurikulum Merdeka'
TOPIK = 'Relasi dan Fungsi'

_POS = [0, 1, 2, 3, 1, 2, 3, 0, 2, 3, 0, 1]
_n = [0]
def cb(soal, opsi, benar, jelas):
    from html import escape
    opsi = list(opsi); t = _POS[_n[0] % len(_POS)]; _n[0] += 1
    opsi[benar], opsi[t] = opsi[t], opsi[benar]; benar = t
    return ('<div class="mc coba" data-jelas="' + escape(jelas, quote=True) + '"><p class="mc-tag">Cek pemahamanmu</p><p class="mc-tanya">' + soal + '</p>'
            + ''.join(f'<button type="button" class="opsi" data-benar="{1 if k == benar else 0}"><b>{"ABCD"[k]}</b><span>{x}</span></button>' for k, x in enumerate(opsi))
            + '<p class="mc-umpan" hidden></p><p class="mc-sumber">Sumber soal: Sora (Bank Soal)</p></div>')

def _foto(nama, alt, lapisan):
    return ai_gambar('https://fkieereilqfiqtjmpher.supabase.co/storage/v1/object/public/quiz-uploads/materi-foto/' + nama + '_ai.jpg', alt, lapisan)

def _f2(): return _foto('relasi_k2', 'Tiga siswa memegang mangkuk di kantin: dua bakso dan satu soto, penjual mengacungkan jempol', pil_ai(400, 34, 'Andi → bakso · Bimo → bakso · Cici → soto', 24))
def _f4(): return _foto('relasi_k4', 'Tiga mangkuk di meja kantin: bakso, soto, rawon', pil_ai(200, 132, 'bakso', 24) + pil_ai(413, 138, 'soto', 24) + pil_ai(630, 141, 'rawon', 24) + pil_ai(520, 36, 'Kodomain: 3 menu · Range: yang dipesan', 22))
def _f9(): return _foto('relasi_k9', 'Mesin jus: jeruk masuk di kiri, jus keluar di kanan; seperti fungsi yang mengubah masukan x menjadi keluaran f(x)',
    pil_ai(110, 40, 'masukan x', 24) + '<path d="M110 66 L165 200" stroke="#3b6fd8" stroke-width="5" fill="none"/><polygon points="158,188 176,190 168,206" fill="#3b6fd8"/>' + pil_ai(470, 410, 'keluaran f(x)', 24) + pil_ai(640, 40, 'f(x) = 4x − 3', 26))
def _f12(): return _foto('relasi_k12', 'Siswa memegang dua mangkuk sekaligus, penjual menggeleng: satu anak dua pesanan bukan fungsi', pil_ai(400, 32, 'Satu anak, dua pesanan → bukan fungsi', 28, '#fff1f1', '#d64545'))
def _f14(): return _foto('relasi_k14', 'Tiga siswa, tiga loker berbeda warna: tiap siswa tepat satu loker', pil_ai(170, 96, '1', 30) + pil_ai(395, 96, '2', 30) + pil_ai(620, 96, '3', 30))


def _hero():
    """Gambar pembuka: kantin sekolah (gambar AI), dua kertas daftar pesanan ditempel sebagai lapisan SVG."""
    def kertas(x, judul, baris):
        o = f'<rect x="{x}" y="10" width="282" height="152" rx="18" fill="#f2f6ff" fill-opacity=".96" stroke="#3b6fd8" stroke-width="5"/>' + f'<text x="{x+141}" y="46" font-size="26" font-weight="800" text-anchor="middle" fill="#3b6fd8">{judul}</text>'
        for i, b in enumerate(baris): o += f'<text x="{x+141}" y="{86 + i * 34}" font-size="28" font-weight="700" text-anchor="middle" fill="#1f2937">{b}</text>'
        return o
    o = kertas(14, 'Daftar A', ['Andi – bakso', 'Bimo – bakso', 'Cici – soto']) + kertas(312, 'Daftar B', ['Andi – bakso', 'Andi – soto', 'Bimo – bakso'])
    return ai_gambar('https://fkieereilqfiqtjmpher.supabase.co/storage/v1/object/public/quiz-uploads/materi-foto/relasi_hero_ai.jpg',
                     'Kantin sekolah: tiga siswa antre di depan penjual. Daftar A: Andi bakso, Bimo bakso, Cici soto. Daftar B: Andi bakso, Andi soto, Bimo bakso', o)

K = ['Andi', 'Bimo', 'Cici']
MATERI = [
R(8, 1, TOPIK,
 ['Memahami relasi dan istilah domain, kodomain, dan range', 'Menyajikan relasi dengan diagram panah, pasangan berurutan, dan diagram Cartesius',
  'Menentukan apakah suatu relasi merupakan fungsi', 'Menghitung nilai fungsi dan daerah hasil dari rumus fungsi', 'Mengenali korespondensi satu-satu dan menemukan rumus fungsi linear'],
[('Kembali ke kantin||Jawabannya: Daftar A',
   _f2() +
   p('Aturan kantin: <b>satu anak, satu pesanan</b>. Di <b>Daftar A</b>, Andi dan Bimo sama-sama memesan bakso. Itu <b>boleh</b>, karena aturannya tentang anak, bukan tentang makanan.') +
   panah_himpunan(K, ['bakso', 'soto'], [(0, 0), (1, 0), (2, 1)], 'Daftar A: Andi dan Bimo ke bakso, Cici ke soto', 'Anak', 'Menu') +
   p('<b>Daftar B</b> melanggar dua hal: Andi memesan <b>dua</b> makanan, dan Cici <b>tidak</b> memesan apa pun.') +
   cb('Daftar pesanan: Andi–soto, Bimo–soto, Cici–bakso. Apakah daftar ini sesuai aturan “satu anak, satu pesanan”?',
      ['Sesuai: tiap anak punya tepat satu pesanan', 'Tidak sesuai: soto dipesan dua anak', 'Tidak sesuai: bakso hanya dipesan satu anak', 'Tidak sesuai: ada anak yang tidak memesan'], 0,
      'Andi, Bimo, dan Cici masing-masing punya tepat satu pesanan. Soto boleh dipesan dua anak, dan bakso boleh dipesan satu anak; aturan kantin hanya membatasi pesanan tiap anak.')),
  ('Dari kantin ke istilah||Relasi: hubungan dua himpunan',
   p('Anak-anak itu satu himpunan: <b>A = {Andi, Bimo, Cici}</b>. Menu satu himpunan lain: <b>B = {bakso, soto}</b>. Hubungan “<b>memesan</b>” yang menghubungkan anggota A dengan anggota B disebut <b>relasi</b> dari A ke B.') +
   p('Tiap hubungan ditulis sebagai <b>pasangan berurutan</b>: anggota A dulu, lalu anggota B. Daftar A tadi menjadi <b>{(Andi, bakso), (Bimo, bakso), (Cici, soto)}</b>.') +
   cb('Relasi “faktor dari” menghubungkan P = {2, 3, 5} ke Q = {4, 6, 9}. Pasangan yang termasuk relasi ini adalah ...', ['(2, 9)', '(3, 6)', '(5, 6)', '(3, 4)'], 1,
      '3 adalah faktor dari 6 (6 ÷ 3 = 2), jadi (3, 6) termasuk. 2 bukan faktor dari 9, 5 bukan faktor dari 6, dan 3 bukan faktor dari 4.')),
  ('Dari kantin ke istilah||Domain, kodomain, dan range',
   _f4() +
   p('Misalkan menu kantin ada tiga: bakso, soto, rawon. Tapi hari ini tidak ada yang memesan rawon.') +
   panah_himpunan(K, ['bakso', 'soto', 'rawon'], [(0, 0), (1, 0), (2, 1)], 'Domain Andi Bimo Cici, kodomain bakso soto rawon, range bakso dan soto', 'Domain', 'Kodomain') +
   tb(['Istilah', 'Artinya', 'Pada kantin'], ('Domain', 'himpunan asal', '{Andi, Bimo, Cici}'), ('Kodomain', 'himpunan tujuan', '{bakso, soto, rawon}'), ('Range', 'anggota kodomain yang <b>benar-benar</b> dapat pasangan', '{bakso, soto}')) +
   cb('Relasi “dua kali dari” menghubungkan {1, 2, 3} ke {2, 4, 6, 8}, yaitu 1→2, 2→4, 3→6. Range relasi ini adalah ...', ['{1, 2, 3}', '{2, 4, 6, 8}', '{2, 4, 6}', '{8}'], 2,
      'Range berisi anggota kodomain yang mendapat pasangan: 2, 4, dan 6. Angka 8 ada di kodomain tetapi tidak berpasangan, jadi bukan range.')),
  ('Tiga cara menyajikan||Diagram panah dan pasangan berurutan',
   p('Relasi “<b>kurang dari</b>” dari A = {2, 3, 5} ke B = {1, 4, 5, 6}. Pasangannya: 2 kurang dari 4, 5, 6; 3 kurang dari 4, 5, 6; 5 kurang dari 6.') +
   panah_himpunan(['2', '3', '5'], ['1', '4', '5', '6'], [(0, 1), (0, 2), (0, 3), (1, 1), (1, 2), (1, 3), (2, 3)], 'Diagram panah relasi kurang dari dari A ke B', 'A', 'B') +
   p('Cara lain: <b>himpunan pasangan berurutan</b> {(2, 4), (2, 5), (2, 6), (3, 4), (3, 5), (3, 6), (5, 6)}. Domain {2, 3, 5}, range {4, 5, 6}.') +
   cb('Relasi “lebih dari” dari P = {4, 6} ke Q = {1, 5}. Himpunan pasangan berurutannya adalah ...', ['{(4, 1), (6, 1), (6, 5)}', '{(4, 1), (4, 5), (6, 1)}', '{(1, 4), (1, 6), (5, 6)}', '{(4, 1), (6, 5)}'], 0,
      '4 &gt; 1, 6 &gt; 1, dan 6 &gt; 5. Pasangan (4, 5) tidak ada karena 4 tidak lebih dari 5. Pilihan C menukar urutan: anggota P harus ditulis lebih dulu.')),
  ('Tiga cara menyajikan||Diagram Cartesius',
   p('Relasi yang sama bisa digambar di <b>bidang Cartesius</b>. Anggota <b>domain</b> di sumbu mendatar, anggota <b>kodomain</b> di sumbu tegak. Tiap titik mewakili <b>satu pasangan</b>.') +
   cartesius(['2', '3', '5'], ['1', '4', '5', '6'], [(0, 1), (0, 2), (0, 3), (1, 1), (1, 2), (1, 3), (2, 3)], 'Diagram Cartesius relasi kurang dari: tujuh titik', 'A', 'B') +
   p('Ada <b>7 titik</b>, sama dengan 7 pasangan pada kartu sebelumnya. Titik di atas angka 2 sejajar dengan 4, 5, dan 6.') +
   cb('Pada diagram Cartesius relasi “kurang dari” di atas, titik di atas angka 3 sejajar dengan angka 5 berarti ...', ['3 kurang dari 5', '5 kurang dari 3', '3 sama dengan 5', '3 tidak berpasangan'], 0,
      'Satu titik = satu pasangan berurutan (3, 5), dan relasinya “kurang dari”, jadi 3 kurang dari 5.')),
  ('Dari relasi ke fungsi||Syarat fungsi',
   p('Kantin tadi punya aturan: tiap anak <b>tepat satu</b> pesanan. Aturan semacam itu dalam matematika disebut <b>fungsi</b>.') +
   rumus('Fungsi: setiap anggota domain punya tepat satu pasangan') +
   p('Artinya ada dua syarat: <b>(1)</b> tidak ada anggota domain yang menganggur, <b>(2)</b> tidak ada yang punya dua pasangan. Fungsi adalah relasi yang <b>khusus</b>: semua fungsi adalah relasi, tetapi tidak semua relasi adalah fungsi.') +
   cb('Relasi dari A ke B disebut fungsi bila ...', ['setiap anggota A berpasangan dengan tepat satu anggota B', 'setiap anggota B berpasangan dengan tepat satu anggota A', 'ada anggota A yang boleh tidak berpasangan', 'anggota A boleh berpasangan dengan dua anggota B'], 0,
      'Syarat fungsi ada pada anggota domain (A): tepat satu pasangan, tidak kurang dan tidak lebih. Syarat pada B (pilihan B) adalah syarat korespondensi satu-satu, yang lebih ketat dari fungsi.')),
  ('Dari relasi ke fungsi||Uji cepat: fungsi atau bukan?',
   p('Caranya: hitung <b>panah yang keluar dari tiap anggota domain</b>. Harus tepat <b>satu</b>.') +
   panah_himpunan(['1', '2', '3'], ['a', 'b'], [(0, 0), (0, 1), (1, 0), (2, 1)], 'Bukan fungsi: 1 punya dua panah', 'A', 'B', merah=(0, 1)) +
   p('Bukan fungsi: anggota <b>1</b> punya <b>dua</b> panah (merah).') +
   panah_himpunan(['1', '2', '3'], ['a', 'b'], [(0, 0), (1, 1)], 'Bukan fungsi: 3 tidak punya panah', 'A', 'B') +
   p('Bukan fungsi: anggota <b>3</b> tidak punya panah.') +
   cb('Relasi dari {1, 2, 3} ke {a, b, c} berupa {(1, a), (2, a), (3, c)}. Relasi ini ...', ['fungsi, tiap anggota domain punya tepat satu pasangan', 'bukan fungsi, a dipasangkan dengan dua anggota', 'bukan fungsi, b tidak punya pasangan', 'bukan fungsi, 3 punya dua pasangan'], 0,
      'Anggota 1, 2, dan 3 masing-masing punya tepat satu pasangan, jadi ini fungsi. a boleh dipakai dua kali, dan b boleh tidak dipakai karena b ada di kodomain, bukan domain.')),
  ('Fungsi dalam rumus||f(x) dan nilai fungsi',
   _f9() +
   p('Fungsi sering ditulis sebagai rumus: <b>f(x) = 4x − 3</b>. Huruf <b>x</b> adalah anggota domain, dan <b>f(x)</b> adalah pasangannya. Untuk mencari nilainya, <b>ganti x dengan angkanya</b>.') +
   fig(langkah_aljabar([('f(x) = 4x − 3', 'ganti x dengan 2'), ('f(2) = 4(2) − 3', 'kalikan dulu'), ('f(2) = 8 − 3 = 5', None)], 'Menghitung f(2) untuk f(x) = 4x − 3')) +
   p('Artinya x = 2 berpasangan dengan 5, ditulis <b>(2, 5)</b>.') +
   cb('Fungsi f(x) = 3x + 2. Nilai f(4) adalah ...', ['14', '12', '10', '24'], 0, 'Ganti x dengan 4: 3(4) + 2 = 12 + 2 = 14. Angka 12 muncul bila “+ 2” terlupa.')),
  ('Fungsi dalam rumus||Mencari daerah hasil',
   p('Bila domain diberikan, kita hitung f(x) untuk <b>tiap anggota</b>. Himpunan semua hasilnya adalah <b>daerah hasil (range)</b>. Contoh: f(x) = 4x − 3 dengan domain {−2, −1, 0, 1, 2, 3}.') +
   tb(['x', '4x − 3', 'f(x)'], ('−2', '4(−2) − 3', '−11'), ('−1', '4(−1) − 3', '−7'), ('0', '4(0) − 3', '−3'), ('1', '4(1) − 3', '1'), ('2', '4(2) − 3', '5'), ('3', '4(3) − 3', '9')) +
   p('Range = <b>{−11, −7, −3, 1, 5, 9}</b>.') +
   cb('Fungsi f(x) = 2x + 1 dengan domain {0, 1, 2, 3}. Range-nya adalah ...', ['{1, 3, 5, 7}', '{0, 1, 2, 3}', '{1, 2, 3, 4}', '{2, 4, 6, 8}'], 0, 'f(0) = 1, f(1) = 3, f(2) = 5, f(3) = 7. Hasilnya {1, 3, 5, 7}.')),
  ('Fungsi dalam rumus||Dibalik: mencari x',
   p('Kadang nilai fungsinya diketahui, dan <b>x yang dicari</b>. Contoh: f(x) = 3x + 1, dan f(x) = −8.') +
   fig(langkah_aljabar([('3x + 1 = −8', 'kurangi 1 di kedua ruas'), ('3x = −9', 'bagi 3'), ('x = −3', None)], 'Mencari x bila f(x) = −8')) +
   p('Cek: f(−3) = 3(−3) + 1 = −9 + 1 = −8. Cocok.') +
   cb('Fungsi f(x) = 2x − 5. Bila f(a) = 9, nilai a adalah ...', ['7', '4', '13', '−7'], 0, '2a − 5 = 9, jadi 2a = 14 dan a = 7. Cek: 2(7) − 5 = 9.')),
  ('Biar tidak terjebak||Kesalahan yang sering terjadi',
   _f12() +
   p('Kenali jebakan ini supaya tidak terkecoh pada soal. Contoh salah ditandai merah dan dicoret.') +
   panah_himpunan(K, ['bakso', 'soto', 'rawon'], [(0, 0), (1, 0), (2, 1)], 'Tetap fungsi walaupun rawon tidak dipesan dan bakso dipesan dua anak', 'Domain', 'Kodomain') +
   p('Gambar di atas <b>tetap fungsi</b>: tiap anak punya tepat satu pesanan.') +
   salah_benar(('Bakso dipesan dua anak, jadi bukan fungsi', 'Boleh. Yang dilarang: satu anggota <b>domain</b> punya dua pasangan'),
               ('Rawon tidak dipesan, jadi bukan fungsi', 'Boleh. Anggota kodomain boleh tidak berpasangan'),
               ('Range sama dengan kodomain', 'Range hanya anggota kodomain yang <b>benar-benar</b> dapat pasangan'),
               ('(6, 3) berarti 3 anggota domain', 'Urutan (domain, kodomain): anggota domain ditulis lebih dulu')) +
   cb('Pada fungsi dari A ke B, anggota B yang tidak mendapat pasangan ...', ['membuat relasi itu bukan fungsi', 'boleh ada, hanya tidak masuk range', 'harus dihapus dari B', 'menjadi anggota domain'], 1,
      'Syarat fungsi hanya ada pada anggota A (domain). Anggota B tanpa pasangan boleh ada; ia tetap kodomain, tetapi bukan bagian range.')),
  ('Inti selesai||Kamu sudah menguasai intinya',
   p('Kamu sudah bisa mengenali relasi, menyajikannya, menguji fungsi, dan menghitung nilai fungsi. Itu <b>inti</b> topik ini, dan sudah cukup untuk mulai mengerjakan soal.') +
   p('Kartu berikutnya adalah <b>lanjutan</b>: korespondensi satu-satu dan menemukan rumus fungsi. Boleh lanjut membaca, atau coba soal dulu.')),
  ('Lanjutan · Fungsi khusus||Korespondensi satu-satu',
   _f14() +
   p('Ada fungsi yang lebih ketat. Di kantin, bayangkan <b>tiap anak mendapat menu berbeda</b> dan <b>tiap menu dipesan tepat satu anak</b>. Itu <b>korespondensi satu-satu</b>: fungsi yang juga memberi anggota kodomain <b>tepat satu</b> pasangan.') +
   panah_himpunan(['1', '2', '3'], ['a', 'b', 'c'], [(0, 1), (1, 0), (2, 2)], 'Korespondensi satu-satu: tiap anggota dipasangkan tepat satu', 'A', 'B') +
   p('Syarat awal: <b>banyak anggota A dan B harus sama</b>.') +
   cb('Fungsi dari P = {1, 2, 3, 4} ke Q = {a, b, c}. Bisakah ini korespondensi satu-satu?', ['Tidak, banyak anggotanya berbeda', 'Ya, selalu bisa', 'Ya, jika a dipakai dua kali', 'Tidak, karena bukan fungsi'], 0,
      'Korespondensi satu-satu butuh banyak anggota yang sama: n(P) = 4 sedangkan n(Q) = 3, jadi ada anggota yang harus berbagi atau tidak berpasangan.')),
  ('Lanjutan · Fungsi khusus||Berapa banyak korespondensi satu-satu?',
   p('Dari K = {a, b, c} ke L = {1, 2, 3}. Pasangkan <b>satu per satu</b>: a punya <b>3</b> pilihan, b tinggal <b>2</b>, c tinggal <b>1</b>.') +
   rumus('3 × 2 × 1 = 6') +
   p('Jadi ada <b>6</b> korespondensi satu-satu. Untuk n anggota, banyaknya: <b>n × (n − 1) × … × 1</b>.') +
   cb('Banyak korespondensi satu-satu dari himpunan berisi 4 anggota ke himpunan lain berisi 4 anggota adalah ...', ['24', '16', '12', '8'], 0, '4 × 3 × 2 × 1 = 24. Angka 16 muncul bila dihitung 4 × 4.')),
  ('Lanjutan · Rumus fungsi||Menemukan rumus dari dua nilai',
   p('Fungsi linear berbentuk <b>f(x) = ax + b</b>. Bila dua nilai diketahui, kita bisa mencari a dan b. Contoh: f(−1) = −4 dan f(2) = 5.') +
   fig(langkah_aljabar([('−a + b = −4  dan  2a + b = 5', 'dari f(−1) dan f(2)'), ('3a = 9, jadi a = 3', 'kurangkan kedua persamaan'), ('b = 5 − 3(2) = −1', 'masukkan a'), ('f(x) = 3x − 1', None)], 'Menemukan rumus fungsi linear dari dua nilai')) +
   p('Cek: f(−1) = 3(−1) − 1 = −4. Cocok.') +
   cb('Fungsi linear f memenuhi f(1) = 5 dan f(3) = 11. Rumus fungsinya adalah ...', ['f(x) = 3x + 2', 'f(x) = 2x + 3', 'f(x) = 3x + 5', 'f(x) = 6x − 1'], 0, 'a = (11 − 5) ÷ (3 − 1) = 3, lalu b = 5 − 3(1) = 2. Cek f(3) = 9 + 2 = 11.')),
],
[],
['<b>Kantin tadi:</b> “satu anak, satu pesanan” adalah fungsi. Daftar A fungsi, Daftar B bukan.',
 '<b>Relasi</b> adalah hubungan anggota himpunan A ke himpunan B. Domain = himpunan asal, kodomain = himpunan tujuan, range = anggota kodomain yang mendapat pasangan.',
 'Relasi bisa disajikan dengan <b>diagram panah</b>, <b>pasangan berurutan</b> (domain dulu), dan <b>diagram Cartesius</b>.',
 '<b>Fungsi</b>: setiap anggota domain punya <b>tepat satu</b> pasangan. Anggota kodomain boleh dipakai berkali-kali atau tidak dipakai.',
 'Nilai fungsi: ganti x dengan angkanya. Daerah hasil: himpunan semua f(x) untuk anggota domain.',
 '<b>Korespondensi satu-satu</b>: fungsi yang tiap anggota domain dan kodomainnya berpasangan tepat satu kali; banyak anggotanya harus sama.',
 'Fungsi linear <b>f(x) = ax + b</b>: dua nilai yang diketahui cukup untuk mencari a dan b.'],
[]),
]
MATERI[0]['hero'] = _hero()
MATERI[0]['hook'] = '<span class="hj">Satu anak, satu pesanan. Daftar mana yang sesuai?</span>Aturan kantin Bu Ani sederhana: tiap anak tepat satu pesanan. Dua daftar pesanan masuk ke dapur. Hanya satu yang sesuai aturan.'
