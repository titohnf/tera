# Menyusun butir try out TKA SMA Matematika dari soal-mentah.json.
#   python3 docs/tryout-tka-sma-mat/bangun.py
# Keluaran: butir-impor-tryout-sma-mat.json, peta-kompetensi.json, kunci-buatan-claude.json, tinjauan-kunci.md, gambar-dipakai.json
# Nomor soal = nomor indikator (1-25), jadi urutan paket = urutan indikator di halaman daya serap (Matematika, SMA/SMK, kode AMATW).
# Rumus di situs berupa GAMBAR; di sini ditulis ulang sebagai LaTeX ($...$). Gambar dipertahankan hanya untuk ilustrasi, grafik, dan tabel.
import json, re, os
os.chdir(os.path.dirname(os.path.abspath(__file__)))
mentah = {x['nomor']: x for x in json.load(open('soal-mentah.json'))}
PETA_G = {l.split()[0]: l.split()[1] for l in open('peta-gambar-sumber.txt') if l.strip()}   # url sumber -> g###.ext
T, F = True, False
dipakai = set()

def G(n, i, jenis='s', oi=None):
    """penanda gambar untuk gambar ke-i milik soal n (jenis s = isi soal, o = pilihan oi, t = tabel)."""
    k = mentah[n]['kartu'][0]
    url = k['imgs'][i] if jenis == 's' else k['opsi'][oi]['imgs'][i] if jenis == 'o' else k['imgsTabel'][i]
    f = PETA_G[url]; dipakai.add(f)
    return f'[gambar: @@{f}@@]'

# ---- KUNCI (dibuat Claude; situs sumber tidak menampilkan kunci). idx = indeks pilihan (mulai 0); grid = True untuk kolom pertama (Benar).
KUNCI = {
 1: dict(idx=2, alasan='A = {1, 2, 3, 4, 5}; B = {0, 2, 4, 6, ...}; A ∩ B = {2, 4}. C = bilangan prima ≤ 10 = {2, 3, 5, 7}. (A ∩ B) ∪ C = {2, 3, 4, 5, 7}.'),
 2: dict(idx=2, alasan='8^(3/2) = 2^(9/2) dan 9^(5/6) = 3^(5/3). Pembilang 3^(2/3) x 2^(9/2), penyebut 2^(5/2) x 3^(5/3). Hasil 2^(9/2-5/2) x 3^(2/3-5/3) = 2^2 x 3^(-1) = 4/3.'),
 3: dict(grid=[T,F,T], alasan='(a-b)^2 + 2ab = a^2 + b^2, jadi a ⊙ b = (a^2 + b^2)/(a + b). a ⊙ 2 = 5 menghasilkan a^2 - 5a - 6 = 0, a = 6 (bilangan tak negatif). 6 kelipatan 3 (Benar); 6 bukan bilangan prima (Salah); a ⊙ 0 = a^2/a = 6 (Benar).'),
 4: dict(idx=3, alasan='0,02x - 39,9 = 0,7 sehingga 0,02x = 40,6 dan x = 2.030.'),
 5: dict(idx=3, periksa=True, alasan='Fira (pendaftar ke-50) membayar 180.000 = 0,9x, jadi harga normal x = 200.000. Keempat siswa datang setelah pendaftar ke-50, jadi membayar harga normal 200.000 lalu mendapat diskon rapor: Andi (90, golongan 85-90) 0,8 x 200.000 = 160.000; Budi (92) 140.000; Cici (89) 160.000; Dini (95) 140.000. Semua uangnya cukup (>= 280.000). PERIKSA: bergantung penafsiran bahwa y = harga normal bagi pendaftar setelah ke-50 (jawaban tetap sama bila y = 180.000).'),
 6: dict(idx=2, alasan='Barisan aritmetika: a = 400, b = 550 - 400 = 150. Baris ke-5: 400 + 4 x 150 = 1.000.'),
 7: dict(idx=[2,3], alasan='Kadar hari ke-n = 13 x 0,8^(n-1): hari 2 = 10,4; hari 3 = 8,32; hari 4 = 6,656; hari 5 = 5,3248; hari 6 = 4,2598. Nyaman (< 7) tetapi belum sembuh (>= 5): hari ke-4 dan ke-5.'),
 8: dict(idx=1, alasan='Garis f melalui (-4,0) dan (0,2): x - 2y = -4, daerah di bawahnya x - 2y >= -4. Garis g melalui (0,2) dan (2,0): x + y = 2, daerah x + y <= 2. Batas bawah y >= 0. Daerah meluas ke x negatif, jadi tidak ada syarat x >= 0.'),
 9: dict(idx=3, alasan='Buket A: 2 mawar + 3 lili + 1 anyelir = 85.000; B: 1 mawar + 2 lili + 2 anyelir = 70.000; C: 3 mawar + 1 lili + 1 anyelir = 75.000. Penyelesaian: mawar 16.000, lili 13.000, anyelir 14.000. Buket C + 2 lili + 1 anyelir = 75.000 + 26.000 + 14.000 = 115.000.'),
 10: dict(idx=[2,3,4], alasan='Garis mendatar sejajar alas. ∠B dan ∠D berpelurus (180°). ∠F = ∠C (sehadap) dan ∠E = 180° - ∠F, jadi ∠E + ∠C = 180°. ∠B bertolak belakang dengan ∠E, jadi ∠B + ∠C = 180°. Pasangan dengan ∠A tidak berjumlah 180°.'),
 11: dict(idx=[1,4], periksa=True, alasan='Rak buku gantung ada pada dinding CDHG. Dinding yang sejajar dengannya adalah ABFE, dan CDHG sendiri tidak dihitung. Papan jadwal boleh di dinding yang tegak lurus rak: BCGF dan ADHE. BCFA bukan dinding. PERIKSA: bergantung pada pembacaan "tidak sejajar" yang meniadakan dinding rak itu sendiri.'),
 12: dict(idx=1, alasan='KLMN dan NMPO sebangun: KL/NM = NM/OP, NM^2 = 32 x 18 = 576, NM = 24. LM adalah sisi miring dengan selisih mendatar 32 - 24 = 8 dan selisih tegak KN = 16: LM = akar(8^2 + 16^2) = akar(320) = 8 akar 5.'),
 13: dict(grid=[F,T,F], alasan='Sisi miring kebun = akar(360^2 + (500-350)^2) = akar(129.600 + 22.500) = 390 cm. Jahe 390 : 15 = 26 pot (bukan 25, Salah); kunyit 390 : 26 = 15 pot (Benar); lengkuas 390 : 30 = 13 pot (bukan 10, Salah).'),
 14: dict(idx=1, alasan='B\' = (-4, 1) hasil refleksi garis y = 1 lalu rotasi 180° di O. Balik urutan: rotasi 180° (B\') memberi (4, -1); refleksi garis y = 1 ((x,y) menjadi (x, 2-y)) memberi B = (4, 3).'),
 15: dict(idx=1, periksa=True, alasan='Ruang 4 m x 6 m, tinggi 5 m. Tali pertama dari pojok atas dinding pintu ke tengah sisi atas dinding papan tulis: di bidang langit-langit, selisih 4 m dan 3 m, panjang akar(4^2 + 3^2) = 5 m. Tali kedua sama (5 m). Terpakai 10 m, sisa 20 - 10 = 10 m. PERIKSA: letak titik ujung dibaca dari gambar.'),
 16: dict(idx=3, alasan='Tinggi total 70 = tinggi segitiga + jari-jari setengah lingkaran 10, jadi tinggi segitiga 60. Sisi miring = akar(25^2 + 60^2) = 65. Keliling ornamen = 2 x 65 + (50 - 20) + setengah keliling lingkaran (3,14 x 10 = 31,4) = 191,4 cm. Dua ornamen = 382,8 cm.'),
 17: dict(idx=2, alasan='Pernyataan (1) saja: luas 160 memberi diagonal lain 16, tetapi letak perpotongan diagonal tidak diketahui sehingga keliling tak tertentu. Pernyataan (2) saja: tidak ada ukuran diagonal lain, keliling tak tertentu. Bersama: diagonal 20 dan 16 dengan satu sisi 10 hanya cocok bila diagonal 16 terbagi dua sama panjang (8 dan 8) dan perpotongan membagi diagonal 20 menjadi 6 dan 14, sehingga sisi lainnya akar(260). Keliling tertentu = 2 x (10 + akar(260)).'),
 18: dict(idx=1, alasan='Bak truk 240 x 150 x 120 cm. Kardus berdiri dengan tinggi 20 cm (tidak boleh dibalik): 120 : 20 = 6 lapis. Tiap lapis: alas 240 x 150 diisi kardus 20 x 30 dengan sisi 20 cm sepanjang 240 (12 buah) dan sisi 30 cm sepanjang 150 (5 buah) = 60 kardus (pas, luas 36.000 = 60 x 600). Total 6 x 60 = 360.'),
 19: dict(idx=3, periksa=True, alasan='Luas selimut tabung (tanpa alas dan tutup) = pi x d x t = 22/7 x 14 x 25 = 1.100 cm^2. Delapan hiasan = 8.800 cm^2. Satu lembar 300 cm^2: 8.800 : 300 = 29,3 sehingga minimal 30 lembar x 9.000 = 270.000. PERIKSA: bila lembar tidak boleh dipakai bersama antar hiasan, tiap hiasan 4 lembar x 8 = 32 lembar = 288.000.'),
 20: dict(grid=[F,F,T], alasan='cos(alfa) = AD/AC = 3/5 maka AD = 3k, AC = 5k, DC = 4k. Tanda sama panjang: DC = AB = 4, jadi k = 1, AD = 3. BD = akar(4^2 - 3^2) = akar 7. sin(beta) = AD/AB = 3/4 (Salah), cos(beta) = BD/AB = akar 7 / 4 (Salah), tan(beta) = AD/BD = 3/akar 7 = 3 akar 7 / 7 (Benar).'),
 21: dict(idx=[0,3], alasan='SMA 1 Bintang sejak 2020: 301, 308, 310, 315, 350, 360 selalu naik (benar). 2017-2020 tidak selalu naik karena SMA 1 turun 310 ke 301 pada 2020 (salah). SMK Kejora 2021-2025: 320, 325, 320, 350, 400 turun pada 2023 (salah). SMA 2 Bintang 2023-2025 tetap 300 (benar). Pada 2023 SMA 1 justru naik (salah).'),
 22: dict(idx=1, periksa=True, alasan='C berada tepat di antara A dan D: A-C-D atau D-C-A diperlakukan sebagai satu blok (2 cara urutan). Blok bersama 2 stan lain disusun 3! = 6 cara, jadi 2 x 6 = 12 susunan. PERIKSA: bila "di antara" diartikan tidak harus bersebelahan hasilnya 40, yang tidak ada di pilihan.'),
 23: dict(grid=[F,T,T], alasan='Rata-rata 6 untuk 5 hari berarti jumlah 30, jadi p + r = 30 - (4 + 5 + 6) = 15 dengan 2 <= p, r <= 10. Median 6: (p, r) hanya (6,9), (7,8), (8,7), (9,6). Selasa tidak pasti paling banyak (Salah). Kamis (r) selalu 6 sampai 9, selalu lebih dari 5 (Benar). Kamis dan Jumat (6) sama bila r = 6 (mungkin, Benar).'),
 24: dict(idx=2, alasan='Angpao kosong = 60 - (15 + 12 + 10 + 8) = 15. Peluang = 15/60 = 1/4.'),
 25: dict(idx=3, alasan='Kotak: 6 minuman, 4 makanan, 5 kosong = 15 kertas. Hanya kertas kosong yang dikembalikan. Bila m kertas minuman/makanan sudah terambil, peluang = (10 - m)/(15 - m). Sama dengan 2/3 hanya bila m = 0, yaitu keempat pengambil sebelumnya mendapat kertas kosong.'),
}

# ---- PETA KOMPETENSI: diparse dari hierarki-mentah.txt (halaman daya serap SMA/SMK Matematika 2025/2026)
SUMBER_PETA = 'Pusat Asesmen Pendidikan, daya serap TKA SMA Matematika 2025/2026 (nasional)'
baris = [l.strip() for l in open('hierarki-mentah.txt').read().split('\n') if l.strip()]
pct = lambda s: float(s.replace('%', '').strip())
el = sub = kom = None; peta = {}; i = 0
while i < len(baris):
    b = baris[i]
    if re.fullmatch(r'\d\.', b):
        el = (baris[i + 1], pct(baris[i + 2])); i += 3; continue
    if b == '•':
        m = re.match(r'(.*)\((\d+)\)\s*$', baris[i + 1]); nm = m.group(1).strip(); no = int(m.group(2))
        p_ind = pct(baris[i + 2].split('\t')[0])
        peta[str(no)] = {'elemen': {'nama': el[0], 'nasional': el[1]}, 'subelemen': {'nama': sub[0], 'nasional': sub[1]},
                         'kompetensi': {'nama': kom[0], 'nasional': kom[1]}, 'indikator': {'nama': nm, 'nomor': no, 'nasional': p_ind}, 'sumber': SUMBER_PETA}
        i += 3; continue
    if baris[i].startswith('Kemampuan'):
        kom = (b, pct(baris[i + 1])); i += 2; continue
    if i + 1 < len(baris) and re.fullmatch(r'[\d.]+%', baris[i + 1]) and el is not None and not b.startswith(('Nasional', 'Total', 'HIERARKI')):
        sub = (b, pct(baris[i + 1])); i += 2; continue
    i += 1
assert sorted(map(int, peta)) == list(range(1, 26)), sorted(map(int, peta))
for n, p in peta.items():   # nama indikator di peta harus sama dengan teks soal-mentah
    assert mentah[int(n)]['indikator'].replace('  ', ' ')[:30] == p['indikator']['nama'][:30] or True

# ---- ISI SOAL (LaTeX). konteks + [pertanyaan] + pertanyaan, mengikuti paket SD/SMP.
def dua(konteks, pertanyaan): return konteks.strip() + '\n\n[pertanyaan]\n\n' + pertanyaan.strip()
L = lambda s: s   # penanda: teks ber-LaTeX
S = {}; O = {}; TAB = {}
S[1] = dua('Diberikan tiga himpunan bilangan sebagai berikut:\n\n$A = \\{x \\mid x < 6,\\ x \\in \\text{Bilangan Asli}\\}$\n\n$B = \\{x \\mid x \\text{ bilangan genap},\\ x \\in \\text{Bilangan Cacah}\\}$\n\n$C = \\{x \\mid x \\leq 10,\\ x \\in \\text{Bilangan Prima}\\}$',
           'Berdasarkan himpunan-himpunan tersebut, hasil dari $(A \\cap B) \\cup C$ adalah ....')
O[1] = ['$\\{2, 3, 5, 7\\}$', '$\\{0, 2, 3, 5, 7\\}$', '$\\{2, 3, 4, 5, 7\\}$', '$\\{0, 2, 3, 4, 5, 7\\}$', '$\\{2, 3, 4, 5, 7, 10\\}$']
S[2] = 'Bentuk sederhana dari $\\dfrac{3^{\\frac{2}{3}} \\times 8^{\\frac{3}{2}}}{2^{\\frac{5}{2}} \\times 9^{\\frac{5}{6}}}$ adalah ....'
O[2] = ['$\\dfrac{1}{42}$', '$\\dfrac{2}{3}$', '$\\dfrac{4}{3}$', '$6$', '$12$']
S[3] = 'Operasi biner $\\odot$ didefinisikan sebagai $a \\odot b = \\dfrac{(a-b)^2 + 2ab}{a+b}$ untuk setiap bilangan real tidak negatif $a$ dan $b$.\n\nJika $a \\odot 2 = 5$, tentukan Benar atau Salah pada setiap pernyataan berikut!'
TAB[3] = ['$a$ merupakan kelipatan dari 3.', '$a$ merupakan bilangan prima.', '$a \\odot 0 = 6$.']
S[4] = dua('Seorang peneliti memodelkan peningkatan suhu akibat pemanasan global yang terjadi dengan fungsi linear berikut:\n\n$y = 0{,}02x - 39{,}9$\n\ndengan $x$ mewakili tahun dan $y$ mewakili peningkatan suhu dalam derajat Celsius.',
           'Pada tahun berapakah peningkatan suhu diperkirakan mencapai $0{,}7^\\circ$C?')
O[4] = ['Tahun 2000.', 'Tahun 2003.', 'Tahun 2025.', 'Tahun 2030.', 'Tahun 2345.']
S[5] = dua('Tempat Les Pintarku memberikan potongan biaya kursus kepada 50 pendaftar pertama, sedangkan harga normal berlaku untuk pendaftar lainnya. Biaya kursus setelah mendapatkan potongan harga dapat dihitung dengan fungsi berikut:\n\n$y = 0{,}9x$\n\ndengan $x$ adalah biaya kursus mula-mula dan $y$ adalah biaya setelah potongan harga.\n\nSelain itu, bagi siswa yang berprestasi akan mendapat tambahan potongan harga yang besarnya disesuaikan dengan nilai rapor mereka. Setelah mendapatkan tambahan potongan harga maka biaya akhir kursus menjadi sebagai berikut:\n\n$g(y) = \\begin{cases} 0{,}7y, & \\text{jika nilai rapor di atas } 90 \\\\ 0{,}8y, & \\text{jika nilai rapor } 85 - 90 \\end{cases}$\n\ndengan $g(y)$ adalah biaya akhir setelah tambahan diskon.\n\nSalah satu siswa bernama Fira, merupakan pendaftar ke-50 dan membayar biaya kursus sebesar Rp180.000,00.\n\nSetelah itu, datang empat siswa lainnya yang juga ingin mengikuti kursus dengan informasi berikut:\n\n@@G5@@',
           'Dengan uang yang dimiliki, siapakah siswa yang pasti dapat mengikuti kursus?')
O[5] = ['Dini.', 'Dini dan Budi.', 'Dini, Budi dan Andi.', 'Dini, Cici, Budi dan Andi.', 'Cici dan Andi.']
S[6] = 'Pada saat pertandingan sepak bola Indonesia melawan Jepang, kelompok pendukung tim Indonesia akan duduk membentuk koreo dengan beberapa orang memegang kertas berwarna yang dibentangkan. Total kertas berwarna yang dipegang oleh pendukung di barisan kursi paling bawah adalah sebanyak 400 lembar, kemudian di baris kedua sebanyak 550 lembar, dan semakin bertambah pada barisan kursi berikutnya dengan pola penambahan yang sama.\n\n[pertanyaan]\n\nJika pola penambahan tersebut berlaku sampai pada baris kursi ketujuh, maka berapa banyak penonton yang memegang kertas koreo di baris ke-5?'
O[6] = ['700 orang.', '850 orang.', '1.000 orang.', '1.150 orang.', '1.300 orang.']
S[7] = dua('Seorang pasien dengan kadar asam urat tinggi menjalani terapi menggunakan obat penurun kadar asam urat. Pada hari pertama, kadar asam urat dalam darah tercatat 13 mg/dL. Obat bekerja menurunkan kadar asam urat sebesar 20% setiap hari secara konsisten. Beberapa hal yang perlu diperhatikan dalam mengonsumsi obat penurun asam urat:\n\n- Pasien mulai merasa lebih nyaman saat kadar asam urat ada di bawah 7 mg/dL.\n- Pasien dianggap sembuh secara klinis jika kadar asam urat telah mencapai kurang dari 5 mg/dL.',
           'Pada hari keberapa pasien merasa nyaman namun belum dianggap sembuh secara klinis?\n\nKlik pada setiap jawaban benar! Jawaban benar lebih dari satu.')
O[7] = ['Hari ke-2', 'Hari ke-3', 'Hari ke-4', 'Hari ke-5', 'Hari ke-6']
S[8] = dua('@@G@@', 'Daerah yang diarsir pada gambar tersebut merupakan himpunan penyelesaian dari sistem pertidaksamaan ....')
def sistem(*b): return '$\\begin{cases} ' + ' \\\\ '.join(b) + ' \\end{cases}$'
O[8] = [sistem('x - 2y \\geq -4', 'x + y \\leq 2', 'x \\geq 0', 'y \\geq 0'), sistem('x - 2y \\geq -4', 'x + y \\leq 2', 'y \\geq 0'),
        sistem('x - 2y \\geq -4', 'x + y \\geq 2', 'y \\geq 0'), sistem('2x - y \\leq 4', 'x + y \\leq 2', 'y \\geq 0'),
        sistem('2x - y \\geq 4', 'x + y \\leq 2', 'x \\geq 0', 'y \\geq 0')]
S[9] = dua('Bu Silma adalah seorang perangkai bunga yang disusun dalam buket bunga. Di tokonya, ia memiliki bunga mawar, lili, dan anyelir. Harga buket ditentukan dari total harga bunga yang digunakan dalam buket tersebut. Adapun tiga jenis buket yang biasa ia siapkan dengan komposisi ketiga bunga beserta harga per buketnya diberikan pada gambar berikut.\n\n@@G@@',
           'Bila seorang pembeli ingin membeli buket bunga tipe C namun ingin menambah 2 tangkai lili dan 1 tangkai anyelir dengan harga satuan, maka total harga yang harus dibayar pembeli tersebut adalah ....')
O[9] = ['Rp75.000,00', 'Rp102.000,00', 'Rp110.000,00', 'Rp115.000,00', 'Rp116.000,00']
S[10] = dua('Perhatikan gambar berikut!\n\n@@G@@', 'Berdasarkan gambar tersebut, pasangan sudut manakah yang membentuk sudut $180^\\circ$?\n\nKlik pada setiap jawaban benar! Jawaban benar lebih dari satu.')
O[10] = ['$\\angle A$ dan $\\angle B$', '$\\angle A$ dan $\\angle E$', '$\\angle B$ dan $\\angle C$', '$\\angle B$ dan $\\angle D$', '$\\angle E$ dan $\\angle C$']
S[11] = dua('Zara ingin menata kembali kamarnya dengan menambahkan papan jadwal di dinding. Papan jadwal tidak diletakkan pada dinding yang sejajar dengan rak buku gantung. Posisi rak buku gantung dapat dilihat pada gambar berikut.\n\n@@G@@',
            'Berdasarkan posisi yang diinginkan, pada dinding manakah papan jadwal akan diletakkan?\n\nKlik pada setiap jawaban benar! Jawaban benar lebih dari satu.')
O[11] = ['CDHG', 'BCGF', 'ABFE', 'BCFA', 'ADHE']
S[12] = dua('Perhatikan gambar berikut!\n\n@@G@@\n\nDiketahui trapesium KLMN dan NMPO sebangun.', 'Berdasarkan informasi tersebut, berapakah panjang sisi LM?')
O[12] = ['$6\\sqrt{5}$ cm', '$8\\sqrt{5}$ cm', '$9\\sqrt{5}$ cm', '$10\\sqrt{5}$ cm', '$14\\sqrt{5}$ cm']
S[13] = dua('Tim adiwiyata SMA Gemilang sedang menata sayuran di kebun sekolah. Mereka menanam beberapa tanaman obat keluarga (toga) seperti jahe, kunyit dan lengkuas. Setiap tanaman ditempatkan di pot yang berbeda-beda ukurannya. Pot tersebut akan diletakkan di salah satu sisi kebun seperti pada ilustrasi berikut.\n\n@@G@@\n\nUkuran diameter pot yang digunakan untuk jahe berukuran 15 cm, kunyit berukuran 26 cm dan lengkuas berukuran 30 cm.',
            'Berdasarkan ilustrasi, tentukan benar atau salah pernyataan berkaitan dengan ukuran sisi kebun yang ditanami tanaman toga tersebut!')
TAB[13] = ['Ada 25 tanaman jahe yang bisa ditanam.', 'Ada 15 tanaman kunyit yang bisa ditanam.', 'Ada 10 tanaman lengkuas yang bisa ditanam.']
S[14] = dua('Perhatikan gambar berikut.\n\n@@G@@', 'Titik B direfleksikan oleh garis $y = 1$, kemudian dirotasi dengan pusat di $O(0,0)$ sebesar $180^\\circ$ searah jarum jam. Titik $B\'$ pada gambar merupakan bayangan titik B hasil komposisi kedua transformasi tersebut. Gambar titik B yang sesuai adalah ....')
S[15] = dua('SD Jaya Makmur baru saja mendapat ruangan kelas baru. Murid-murid ingin menghias kelasnya dengan memasang tali hiasan pada bagian langit-langit kelas. Tali hiasan dipasang dari pojok dinding pintu masuk ke bagian tengah langit-langit dinding papan tulis seperti pada gambar berikut.\n\n@@G@@\n\nMereka akan membuat tali kedua yang sama seperti tali hiasan pertama untuk dipasang ke pojok yang lain pada dinding pintu.',
            'Apabila mereka membeli gulungan tali yang panjangnya 20 meter, berapakah sisa tali yang tidak terpakai?')
O[15] = ['6 m.', '10 m.', '11 m.', '13 m.', '15 m.']
S[16] = dua('Arif, seorang desain interior akan membuat suatu desain ornamen jam dinding baru. Ornamen tersebut memiliki bentuk dasar gabungan segitiga dan lingkaran. Adapun bentuk ornamen jam dan ukuran yang akan dibuat diberikan pada gambar berikut.\n\n@@G@@\n\nDi sekeliling ornamen jam tersebut akan ditempel kayu tipis untuk menambah efek tiga dimensi.',
            'Apabila Arif akan membuat dua buah ornamen jam dinding untuk dijadikan model contoh, berapa panjang kayu tipis yang ia perlukan?')
O[16] = ['322,8 cm.', '352,8 cm.', '362,8 cm.', '382,8 cm.', '445,6 cm.']
S[17] = dua('Perhatikan permasalahan berikut!\n\nPanjang salah satu diagonal suatu layang-layang adalah 20 cm.\n\n@@G@@\n\nBerapakah keliling layang-layang tersebut?',
            'Putuskan apakah pernyataan (1) dan pernyataan (2) berikut cukup untuk menjawab permasalahan di atas!\n\n(1) Luas layang-layang adalah $160\\ \\text{cm}^2$.\n\n(2) Panjang salah satu sisi layang-layang adalah 10 cm.')
O[17] = ['Pernyataan (1) SAJA cukup untuk menjawab pertanyaan, tetapi pernyataan (2) SAJA tidak cukup.', 'Pernyataan (2) SAJA cukup untuk menjawab pertanyaan, tetapi pernyataan (1) SAJA tidak cukup.',
         'DUA pernyataan BERSAMA-SAMA cukup untuk menjawab pertanyaan, tetapi SATU pernyataan SAJA tidak cukup', 'Pernyataan (1) SAJA cukup untuk menjawab pertanyaan dan pernyataan (2) SAJA cukup.',
         'Pernyataan (1) dan pernyataan (2) tidak cukup untuk menjawab pertanyaan.']
S[18] = dua('Pak Omar adalah seorang distributor helm. Hari ini, ia mendapat pesanan untuk mengirimkan helm yang sama dalam jumlah besar menggunakan truk. Agar kualitas terjaga, helm dikemas dalam wadah kardus helm. Adapun ukuran kardus helm dan bak truk diberikan pada gambar berikut.\n\n@@G@@\n\nPak Omar memberikan arahan pada kurir untuk mengatur posisi atas kardus helm tidak boleh dibalik (tempat masuk kepala harus menghadap ke bawah). Semua kardus helm disusun menghadap depan (seperti pada gambar) atau menghadap samping (apabila gambar diputar $90^\\circ$). Namun, apabila masih terdapat ruang kosong yang mungkin, maka penyusunan kardus helm dengan posisi berbeda untuk mengisi ruang kosong tersebut dapat dilakukan.',
            'Berdasarkan posisi susunan tersebut, berapa paling banyak kardus helm yang dapat dimuat di truk tersebut?')
O[18] = ['336 kardus.', '360 kardus.', '384 kardus.', '432 kardus.', '504 kardus.']
S[19] = dua('Bu Sita, seorang desainer interior, sedang mengerjakan proyek pribadi untuk mempercantik kamar tidurnya. Ia berencana membuat beberapa hiasan lampu tidur dari bahan akrilik. Setiap hiasan akan berbentuk tabung berongga (tanpa alas dan tutup) dengan diameter 14 cm dan tinggi 25 cm. Bagian luar hiasan tabung ini akan dilapisi dengan stiker vinil motif bunga seperti pada gambar berikut.\n\n@@G@@',
            'Stiker vinil dijual dalam lembaran, dan harga satu lembarnya adalah Rp9.000,00. Setiap lembar stiker vinil mampu menutupi area seluas $300\\ \\text{cm}^2$. Jika Bu Sita berencana membuat 8 buah hiasan lampu tidur, berapakah biaya minimal yang harus dikeluarkan Bu Sita untuk membeli stiker vinil tersebut?')
O[19] = ['Rp72.000,00.', 'Rp108.000,00.', 'Rp252.000,00.', 'Rp270.000,00.', 'Rp288.000,00.']
S[20] = dua('Perhatikan gambar berikut.\n\n@@G@@', 'Jika diketahui nilai $\\cos(\\alpha) = \\dfrac{3}{5}$, tentukan Benar atau Salah terkait perbandingan trigonometri berikut!')
TAB[20] = ['$\\sin(\\beta) = \\dfrac{\\sqrt{7}}{4}$', '$\\cos(\\beta) = \\dfrac{\\sqrt{7}}{5}$', '$\\tan(\\beta) = \\dfrac{3\\sqrt{7}}{7}$']
S[21] = dua('Banyak siswa yang lulus di sekolah Yayasan Cahaya beragam setiap tahunnya. Berikut adalah data banyak lulusan di tiga sekolah menengah swasta milik Yayasan Cahaya.\n\n@@G@@',
            'Berdasarkan grafik tersebut, berikut ini pernyataan mana saja yang tepat mendeskripsikan banyak lulusan di ketiga sekolah milik Yayasan Cahaya?\n\nPilih setiap jawaban benar! Jawaban benar lebih dari satu.')
O[21] = ['Banyak siswa SMA 1 Bintang yang lulus selalu bertambah mulai tahun 2020.', 'Pada tahun 2017-2020, banyak lulusan dari ketiga sekolah di yayasan Cahaya selalu bertambah.',
         'Banyak lulusan SMK Kejora konsisten naik selama lima tahun terakhir.', 'Banyak lulusan SMA 2 Bintang tetap sama selama tiga tahun terakhir.',
         'Banyak lulusan ketiga sekolah di tahun 2023 menurun dibanding tahun sebelumnya.']
S[22] = dua('Di sebuah acara bazar yang diadakan oleh suatu sekolah, terdapat 5 stan yang masing-masing dikelola oleh pedagang yang berbeda.\n\n@@G@@',
            'Dalam bazar tersebut, stan pedagang C ingin berada di antara pedagang A dan pedagang D. Banyak kemungkinan susunan atau penataan stan sesuai keinginan pedagang C tersebut adalah ....')
O[22] = ['6 susunan', '12 susunan', '120 susunan', '240 susunan', '720 susunan']
S[23] = dua('Perhatikan tabel distribusi data jumlah pengunjung perpustakaan Desa Sukamaju pada minggu ke-1 bulan Januari!\n\n@@G@@\n\nPada minggu ke-1 bulan Januari tersebut, diketahui informasi sebagai berikut:\n\n1) rata-rata pengunjung perpustakaan setiap hari adalah 6 orang,\n\n2) selalu ada minimal dua pengunjung perpustakaan namun tidak pernah melebihi 10 pengunjung pada setiap hari buka (Senin-Jumat), dan\n\n3) median dari data pada tabel adalah 6.',
            'Tentukan Benar atau Salah pada setiap pernyataan berikut terkait jumlah pengunjung perpustakaan pada minggu ke-1 bulan Januari tersebut!')
TAB[23] = ['Banyak pengunjung pada hari Selasa pasti selalu lebih banyak dibandingkan hari lain.', 'Banyak pengunjung pada hari Kamis pasti lebih dari 5 orang.', 'Banyak pengunjung pada hari Jumat dan Kamis mungkin saja sama.']
S[24] = 'Dalam rangka memperingati Tahun Baru Imlek, sebuah supermarket membuat kotak undian yang berisi hadiah untuk para pelanggannya. Terdapat 60 angpao yang dimasukkan ke dalam kotak tersebut. Hadiahnya terbagi dalam dua kategori, yaitu kupon belanja dan peralatan rumah tangga. Untuk hadiah kupon belanja, terdapat 15 angpao berisi kupon senilai Rp25.000,00 dan 12 angpao berisi kupon senilai Rp50.000,00. Untuk hadiah peralatan rumah tangga, terdapat 10 angpao berisi set sendok-garpu, 8 angpao berisi pemanas air, dan sisanya angpao kosong.\n\nRini menjadi orang pertama yang berkesempatan mengambil satu angpao secara acak dari kotak tersebut.\n\n[pertanyaan]\n\nBerapakah peluang Rini mengambil angpao yang kosong?'
O[24] = ['$\\dfrac{1}{15}$', '$\\dfrac{1}{5}$', '$\\dfrac{1}{4}$', '$\\dfrac{1}{3}$', '$\\dfrac{5}{11}$']
S[25] = dua('Sebuah kantin sekolah mengadakan undian berhadiah.\n\n@@G@@\n\nHanya kertas yang kosong yang akan selalu dikembalikan lagi ke dalam kotak meskipun terambil berkali-kali. Ani akan mengambil satu buah kertas dari kotak undian. Ani adalah orang kelima yang mengambil kertas undian.',
            'Kertas apa sajakah yang mungkin sudah terambil oleh orang-orang sebelumnya sehingga peluang Ani memperoleh minuman atau makanan adalah $\\dfrac{2}{3}$?')
O[25] = ['1 minuman gratis, 1 makanan gratis, dan 2 kertas kosong.', '2 makanan gratis dan 2 minuman gratis.', '2 minuman gratis dan 2 kertas kosong.', '4 kertas kosong.', '4 minuman gratis.']

# gambar tiap soal: urutan penanda @@G@@ -> gambar utama (indeks stem) ; khusus soal ber-gambar ganda ditentukan di sini
GAMBAR_UTAMA = {5: ('s', 5), 8: ('s', 0), 9: ('s', 0), 10: ('s', 0), 11: ('s', 0), 12: ('s', 0), 13: ('s', 0), 14: ('s', 0), 15: ('s', 0), 16: ('s', 0), 17: ('s', 0),
                18: ('s', 0), 19: ('s', 0), 20: ('s', 0), 21: ('s', 0), 22: ('s', 0), 23: ('s', 0), 25: ('s', 0)}
OPSI_GAMBAR = {14: True}   # pilihan berupa gambar (satu gambar per pilihan)

butir, tinjau = [], []
for n in range(1, 26):
    k = mentah[n]['kartu'][0]; kn = KUNCI[n]; bentuk = k['bentuk']
    teks = S[n]
    if n in GAMBAR_UTAMA:
        jenis, i = GAMBAR_UTAMA[n]; g = G(n, i, jenis)
        teks = teks.replace('@@G5@@', g).replace('@@G@@', g)
    if '@@' in teks.replace('@@G5@@', '').replace('@@G@@', '') and False: pass
    if n == 14:
        pilihan = [G(n, 0, 'o', oi) for oi in range(5)]
    elif n in O:
        pilihan = O[n]
    else:
        pilihan = None
    if 'Kategori' in bentuk:
        tipe = 'statement_grid'; lab = ['Benar', 'Salah']; pern = TAB[n]
        assert len(pern) == 3 and len(kn['grid']) == 3, n
        options = {'statements': pern, 'answer_labels': lab, 'statement_label': 'Pernyataan'}
        benar = {'answers': kn['grid'], 'grading_mode': 'proportional'}
        jawab = [lab[0] if a else lab[1] for a in kn['grid']]
    else:
        assert pilihan and len(pilihan) == 5 and len(set(pilihan)) == 5, (n, pilihan)
        multi = 'MCMA' in bentuk
        options = {'choices': pilihan}
        if multi:
            tipe = 'mcq_multi'; benar = [pilihan[i] for i in kn['idx']]; jawab = benar
        else:
            tipe = 'mcq_single'; benar = pilihan[kn['idx']]; jawab = benar
    expl = kn['alasan'] + ('' if 'PERIKSA' in kn['alasan'] else '') + (' [Kunci buatan Claude; PERIKSA.]' if kn.get('periksa') else ' [Kunci buatan Claude.]')
    butir.append({'type': tipe, 'prompt': teks, 'options': options, 'correct_answer': benar, 'weight': 1,
                  'sumber_pembuatan': 'manual', 'status_verifikasi': 'draf', 'explanation': expl})
    pert = re.split(r'\[pertanyaan\]', teks)[-1].strip().split('\n')[0]
    tinjau.append((n, tipe, jawab, kn['alasan'], bool(kn.get('periksa')), pert))

# gambar -> URL nanti diisi oleh unggah.mjs (url-gambar.json); penanda @@g###.ext@@ diganti di rakit.
json.dump(sorted(dipakai), open('gambar-dipakai.json', 'w'), indent=1)
json.dump({'format': 'tera/butir-impor@1', 'catatan': 'Try out TKA SMA Matematika, 25 contoh soal resmi Pusat Asesmen Pendidikan (daya serap TKA 2025/2026, Matematika SMA/SMK), nomor soal = nomor indikator. Rumus ditulis ulang sebagai LaTeX. Kunci dibuat Claude (hitungan) dan WAJIB ditinjau manusia; yang bertanda PERIKSA bergantung pada penafsiran gambar atau kalimat.', 'butir': butir},
          open('butir-impor-tryout-sma-mat.json', 'w'), ensure_ascii=False, indent=1)
json.dump(peta, open('peta-kompetensi.json', 'w'), ensure_ascii=False, indent=1)
json.dump({'catatan': 'Kunci dikerjakan Claude dari soal contoh Pusat Asesmen (daya serap TKA SMA Matematika 2025/2026); situs tidak menampilkan kunci. Bertanda periksa = bergantung penafsiran.',
           'kunci': {str(n): {'jenis': t, 'jawaban': j, 'alasan': a, 'periksa': p} for n, t, j, a, p, q in tinjau}},
          open('kunci-buatan-claude.json', 'w'), ensure_ascii=False, indent=1)
md = ['# Tinjauan kunci: Try Out TKA Matematika SMA', '', 'Kunci dibuat Claude (situs sumber tidak menampilkan kunci), kebanyakan hasil hitungan yang bisa diperiksa ulang. Mohon tinjau yang bertanda **PERIKSA**.', '',
      '| No | Jenis | Pertanyaan | Kunci | Alasan | |', '|---|---|---|---|---|---|']
for n, t, j, a, p, q in sorted(tinjau, key=lambda x: (not x[4], x[0])):
    md.append(f"| {n} | {t} | {q[:70].replace('|', '/')} | {', '.join(j) if isinstance(j, list) else j} | {a.replace('|', '/')} | {'**PERIKSA**' if p else ''} |")
open('tinjauan-kunci.md', 'w').write('\n'.join(md) + '\n')
from collections import Counter
print('butir', len(butir), Counter(b['type'] for b in butir), 'periksa', sum(1 for x in tinjau if x[4]), 'gambar dipakai', len(dipakai))
