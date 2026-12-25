"""38 soal latihan SiapTKA untuk enam topik yang stoknya kurang: 32 sedang (Bloom 3-4) dan 6 mudah (Bloom 2).

Kunci tidak ditulis tangan: tiap jawaban dan pernyataan dihitung dari angka soalnya, lalu dicocokkan dengan pilihan.
Jalankan: python3 docs/materi-tera/soal/tka_sedang_tambahan.py  (menulis JSON di sampingnya)
"""
import json, math, os, random

SOAL = []
TKA = 'Disusun Tim Tera · format TKA'
SORA = 'Sora (Bank Soal)'
PILIH = 'Pilih semua jawaban benar! Jawaban benar lebih dari satu.'
GRID = 'Tentukan benar atau salah setiap pernyataan berikut.'

def rp(n):
    """Angka gaya Indonesia."""
    s = f'{n:,.10f}'.rstrip('0').rstrip('.') if isinstance(n, float) else f'{n:,}'
    return s.replace(',', '_').replace('.', ',').replace('_', '.')

def simpan(topik, bloom, tipe, prompt, options, kunci, bahas):
    label = TKA if bloom >= 3 else SORA
    SOAL.append(dict(topik_id=topik, bloom_level=bloom, type=tipe, prompt=prompt, options=options, correct_answer=kunci,
                     explanation=f'{bahas} [Sumber soal: {"Tim penyusun soal Tera; format TKA; kunci dihitung dengan program." if bloom >= 3 else label}]', sumber_soal=label))

def satu(topik, bloom, cerita, tanya, benar, salah, bahas, akhir=''):
    """Satu jawaban benar. `benar` dan `salah` angka; semuanya harus berbeda."""
    assert len({benar, *salah}) == 4, (topik, cerita)
    isi = [rp(x) + akhir for x in [benar, *salah]]
    random.Random(cerita + tanya).shuffle(isi)
    simpan(topik, bloom, 'mcq_single', f'{cerita}\n\n[pertanyaan]\n\n{tanya}' if tanya else cerita, {'choices': isi}, rp(benar) + akhir, bahas)

def banyak(topik, bloom, cerita, tanya, pilihan, bahas):
    kunci = [t for t, b in pilihan if b]
    assert 2 <= len(kunci) < len(pilihan)
    simpan(topik, bloom, 'mcq_multi', f'{cerita}\n\n[pertanyaan]\n\n{tanya}\n{PILIH}', {'choices': [t for t, _ in pilihan]}, kunci, bahas)

def kisi(topik, bloom, cerita, pernyataan, bahas):
    assert len({b for _, b in pernyataan}) == 2
    simpan(topik, bloom, 'statement_grid', f'{cerita}\n\n[pertanyaan]\n\n{GRID}', {'statements': [t for t, _ in pernyataan], 'answer_labels': ['Benar', 'Salah']},
           {'answers': [bool(b) for _, b in pernyataan], 'grading_mode': 'proportional'}, bahas)

akar = math.isqrt
def akar3(n): return next(x for x in range(1, 200) if x ** 3 == n)
def lp(p, l, t): return 2 * (p * l + p * t + l * t)

# --- AC-25 Pangkat dan akar
satu('AC-25', 3, 'Lantai sebuah aula berbentuk persegi. Lantai itu ditutup rapat dengan 225 ubin persegi yang sama besar. Banyak baris ubin sama dengan banyak ubin di tiap baris.',
     'Banyak ubin di satu baris adalah …', akar(225), [25, 45, 75], 'Banyak baris sama dengan banyak ubin di tiap baris, jadi kita mencari bilangan yang dikali dirinya sendiri hasilnya 225.\n15 × 15 = 225, jadi √225 = 15.\nAda 15 ubin di satu baris.')
satu('AC-25', 3, 'Sebuah kubus besar disusun dari 729 kubus kecil yang sama besar, tanpa rongga.',
     'Banyak kubus kecil di sepanjang satu rusuk kubus besar adalah …', akar3(729), [27, 81, 243], 'Panjang, lebar, dan tinggi kubus besar sama, jadi kita mencari bilangan yang dikali tiga kali hasilnya 729.\n9 × 9 × 9 = 729, jadi akar pangkat tiga dari 729 adalah 9.\nAda 9 kubus kecil di satu rusuk.')
satu('AC-25', 4, 'Sari mempunyai 150 kancing. Ia menyusun kancing itu menjadi bentuk persegi penuh yang sebesar mungkin, dengan banyak baris sama dengan banyak kancing di tiap baris.',
     'Banyak kancing yang tersisa adalah …', 150 - akar(150) ** 2, [0, 12, 29], 'Cari bilangan kuadrat terbesar yang tidak lebih dari 150.\n12 × 12 = 144, sedangkan 13 × 13 = 169 sudah terlalu banyak.\nSisa kancing = 150 − 144 = 6.')
a, b = akar(144), akar(36)
kisi('AC-25', 4, 'Kebun A dan kebun B berbentuk persegi. Luas kebun A 144 m² dan luas kebun B 36 m².', [
    ('Panjang sisi kebun A empat kali panjang sisi kebun B.', a == 4 * b),
    ('Keliling kebun A dua kali keliling kebun B.', 4 * a == 2 * 4 * b),
    ('Jika sisi kebun B ditambah 2 m, luasnya menjadi 64 m².', (b + 2) ** 2 == 64)],
    'Sisi kebun A = √144 = 12 m dan sisi kebun B = √36 = 6 m.\n12 = 2 × 6, jadi sisi A dua kali sisi B, bukan empat kali: pernyataan pertama salah. Yang empat kali adalah luasnya.\nKeliling A = 4 × 12 = 48 m dan keliling B = 4 × 6 = 24 m, jadi dua kali: pernyataan kedua benar.\nSisi B menjadi 6 + 2 = 8 m, luasnya 8 × 8 = 64 m²: pernyataan ketiga benar.')
banyak('AC-25', 4, 'Bu Lina menulis lima hitungan di papan. Murid diminta mencari hitungan yang hasilnya 25.', 'Hitungan manakah yang hasilnya 25?', [
    ('10² : 5', 10 ** 2 / 5 == 25), ('3² + 4²', 3 ** 2 + 4 ** 2 == 25), ('√625', akar(625) == 25), ('√100 + 10', akar(100) + 10 == 25), ('5³ : 5', 5 ** 3 / 5 == 25)],
    'Hitung satu per satu.\n10² : 5 = 100 : 5 = 20.\n3² + 4² = 9 + 16 = 25.\n√625 = 25 karena 25 × 25 = 625.\n√100 + 10 = 10 + 10 = 20.\n5³ : 5 = 125 : 5 = 25.')
satu('AC-25', 2, 'Berapa hasil dari 15²?', '', 15 ** 2, [30, 150, 255], '15² artinya 15 × 15.\n15 × 15 = 225.')

# --- AC-26 Keliling dan luas bangun datar
satu('AC-26', 3, 'Selembar karton berbentuk persegi panjang berukuran 40 cm × 25 cm. Di setiap pojoknya dipotong sebuah persegi dengan sisi 5 cm.',
     'Luas karton yang tersisa adalah … cm².', 40 * 25 - 4 * 5 ** 2, [975, 950, 800], 'Luas karton semula = 40 × 25 = 1.000 cm².\nAda 4 pojok, jadi luas yang dipotong = 4 × 5 × 5 = 100 cm².\nSisa = 1.000 − 100 = 900 cm².')
satu('AC-26', 3, 'Sebuah papan nama berbentuk jajargenjang. Panjang alasnya 18 cm dan tingginya 7 cm.',
     'Luas papan nama itu adalah … cm².', 18 * 7, [63, 50, 25], 'Luas jajargenjang = alas × tinggi.\n18 × 7 = 126 cm².\nTidak dibagi 2, karena yang dibagi 2 adalah luas segitiga.')
banyak('AC-26', 3, 'Dimas mempunyai kawat sepanjang 24 cm. Seluruh kawat dibentuk menjadi satu bangun datar tanpa sisa.', 'Bangun manakah yang dapat dibuat Dimas?', [
    ('Persegi dengan sisi 6 cm', 4 * 6 == 24), ('Persegi panjang 6 cm × 4 cm', 2 * (6 + 4) == 24), ('Persegi panjang 8 cm × 4 cm', 2 * (8 + 4) == 24),
    ('Segitiga sama sisi dengan sisi 8 cm', 3 * 8 == 24), ('Persegi dengan sisi 4 cm', 4 * 4 == 24)],
    'Panjang kawat sama dengan keliling bangun, jadi kelilingnya harus 24 cm.\nPersegi sisi 6 cm: 4 × 6 = 24 cm.\nPersegi panjang 6 cm × 4 cm: 2 × (6 + 4) = 20 cm. Yang 24 adalah luasnya, bukan kelilingnya.\nPersegi panjang 8 cm × 4 cm: 2 × (8 + 4) = 24 cm.\nSegitiga sama sisi 8 cm: 3 × 8 = 24 cm.\nPersegi sisi 4 cm: 4 × 4 = 16 cm.')
kisi('AC-26', 4, 'Sebuah taman berbentuk persegi dengan sisi 12 m. Di sekeliling bagian luar taman dibuat jalan selebar 1 m, sehingga tepi luar jalan juga berbentuk persegi.', [
    ('Luas taman tanpa jalan adalah 144 m².', 12 ** 2 == 144),
    ('Keliling tepi luar jalan adalah 56 m.', 4 * (12 + 2) == 56),
    ('Luas jalan adalah 48 m².', (12 + 2) ** 2 - 12 ** 2 == 48)],
    'Luas taman = 12 × 12 = 144 m²: benar.\nJalan menambah 1 m di kiri dan 1 m di kanan, jadi sisi luarnya 12 + 2 = 14 m. Kelilingnya 4 × 14 = 56 m: benar.\nLuas jalan = 14 × 14 − 12 × 12 = 196 − 144 = 52 m², bukan 48 m²: salah. Keempat pojok jalan juga dihitung.')
satu('AC-26', 4, 'Kertas berbentuk belah ketupat mempunyai diagonal 16 cm dan 12 cm. Kertas itu dipotong tepat di kedua diagonalnya sehingga menjadi 4 segitiga yang sama besar.',
     'Luas satu segitiga adalah … cm².', 16 * 12 // 2 // 4, [48, 96, 192], 'Luas belah ketupat = 16 × 12 : 2 = 96 cm².\nLuas satu segitiga = 96 : 4 = 24 cm².')
satu('AC-26', 2, 'Sebuah ubin berbentuk persegi dengan sisi 9 cm. Berapa cm keliling ubin itu?', '', 4 * 9, [18, 45, 81], 'Keliling persegi = 4 × sisi.\n4 × 9 = 36 cm.')
satu('AC-26', 2, 'Sebuah spanduk berbentuk persegi panjang berukuran 12 dm × 5 dm. Berapa dm² luas spanduk itu?', '', 12 * 5, [17, 34, 120], 'Luas persegi panjang = panjang × lebar.\n12 × 5 = 60 dm².')

# --- AC-27 Mencari panjang dari luas
satu('AC-27', 3, 'Sebuah hiasan dinding berbentuk jajargenjang. Luasnya 135 cm² dan tingginya 9 cm.',
     'Panjang alas hiasan itu adalah … cm.', 135 // 9, [30, 126, 144], 'Luas jajargenjang = alas × tinggi, jadi alas = luas : tinggi.\n135 : 9 = 15 cm.')
satu('AC-27', 3, 'Sebuah taplak berbentuk persegi mempunyai luas 81 dm². Seluruh tepi taplak akan dipasangi renda.',
     'Panjang renda yang dibutuhkan paling sedikit adalah … dm.', 4 * akar(81), [9, 18, 324], 'Cari sisi taplak dulu: 9 × 9 = 81, jadi sisinya 9 dm.\nPanjang renda sama dengan keliling taplak = 4 × 9 = 36 dm.')
kisi('AC-27', 3, 'Sebuah segitiga mempunyai luas 60 cm² dan panjang alas 15 cm.', [
    ('Tinggi segitiga itu 8 cm.', 2 * 60 / 15 == 8),
    ('Segitiga lain dengan alas 15 cm dan tinggi 4 cm juga luasnya 60 cm².', 15 * 4 / 2 == 60),
    ('Persegi panjang yang luasnya 60 cm² dan panjangnya 15 cm mempunyai lebar 4 cm.', 60 / 15 == 4)],
    'Tinggi segitiga = 2 × luas : alas = 2 × 60 : 15 = 8 cm: benar.\nSegitiga dengan alas 15 cm dan tinggi 4 cm luasnya 15 × 4 : 2 = 30 cm²: salah.\nLebar persegi panjang = 60 : 15 = 4 cm: benar.')
satu('AC-27', 4, 'Dinding seluas 24 m² akan ditutup kertas dinding yang lebarnya 50 cm. Kertas dipasang rapat, tidak bertumpuk, dan tidak ada yang terbuang.',
     'Panjang kertas dinding yang dibutuhkan adalah … m.', 24 * 100 // 50, [12, 24, 480], 'Samakan satuannya: 50 cm = 0,5 m.\nPanjang = luas : lebar = 24 : 0,5 = 48 m.\nPeriksa: 48 × 0,5 = 24 m².')
satu('AC-27', 4, 'Sebuah meja berbentuk trapesium mempunyai luas 84 dm². Panjang dua sisi yang sejajar adalah 9 dm dan 12 dm.',
     'Jarak antara kedua sisi sejajar itu adalah … dm.', 2 * 84 // (9 + 12), [4, 7, 16], 'Luas trapesium = jumlah sisi sejajar × tinggi : 2.\nJadi tinggi = 2 × luas : jumlah sisi sejajar.\n2 × 84 = 168 dan 9 + 12 = 21.\n168 : 21 = 8 dm.')
satu('AC-27', 2, 'Sebuah poster berbentuk persegi panjang. Luasnya 40 dm² dan panjangnya 8 dm. Berapa dm lebarnya?', '', 40 // 8, [4, 32, 48], 'Lebar = luas : panjang.\n40 : 8 = 5 dm.')

# --- AC-28 Luas permukaan dan volume
satu('AC-28', 3, 'Seluruh permukaan sebuah kotak berbentuk kubus dilapisi kertas. Luas kertas yang tepat menutup kotak itu 294 cm².',
     'Panjang rusuk kotak itu adalah … cm.', akar(294 // 6), [14, 42, 49], 'Kubus mempunyai 6 sisi yang sama luas.\nLuas satu sisi = 294 : 6 = 49 cm².\nKarena 7 × 7 = 49, panjang rusuknya 7 cm.')
satu('AC-28', 3, 'Sebuah kardus berukuran dalam 30 cm × 20 cm × 20 cm. Kardus itu diisi penuh dengan kotak kecil berbentuk kubus yang rusuknya 5 cm.',
     'Banyak kotak kecil di dalam kardus adalah …', (30 // 5) * (20 // 5) * (20 // 5), [48, 120, 2400], 'Hitung banyak kubus di tiap arah.\nPanjang: 30 : 5 = 6. Lebar: 20 : 5 = 4. Tinggi: 20 : 5 = 4.\nBanyak kubus = 6 × 4 × 4 = 96.')
kisi('AC-28', 3, 'Sebuah kotak tisu berbentuk balok dengan panjang 20 cm, lebar 12 cm, dan tinggi 10 cm.', [
    ('Luas alas kotak itu 200 cm².', 20 * 12 == 200), ('Volume kotak itu 2.400 cm³.', 20 * 12 * 10 == 2400), ('Luas seluruh permukaan kotak itu 1.120 cm².', lp(20, 12, 10) == 1120)],
    'Luas alas = panjang × lebar = 20 × 12 = 240 cm², bukan 200 cm²: salah.\nVolume = 20 × 12 × 10 = 2.400 cm³: benar.\nLuas permukaan = 2 × (20 × 12 + 20 × 10 + 12 × 10) = 2 × (240 + 200 + 120) = 1.120 cm²: benar.')
satu('AC-28', 4, 'Sebuah bak berbentuk balok berukuran dalam 60 cm × 40 cm × 50 cm (tinggi 50 cm). Bak itu sudah berisi air setinggi 20 cm. (1 liter = 1.000 cm³)',
     'Air yang harus ditambahkan sampai bak penuh adalah … liter.', 60 * 40 * (50 - 20) // 1000, [30, 48, 120], 'Tinggi bagian yang masih kosong = 50 − 20 = 30 cm.\nVolume bagian kosong = 60 × 40 × 30 = 72.000 cm³.\n72.000 : 1.000 = 72 liter.')
banyak('AC-28', 4, 'Rina ingin membuat kotak tertutup dari karton. Luas seluruh permukaan kotak itu harus tepat 96 cm².', 'Kotak manakah yang luas permukaannya 96 cm²?', [
    ('Balok 8 cm × 4 cm × 3 cm', lp(8, 4, 3) == 96), ('Kubus dengan rusuk 4 cm', 6 * 16 == 96), ('Balok 6 cm × 6 cm × 1 cm', lp(6, 6, 1) == 96),
    ('Balok 6 cm × 4 cm × 4 cm', lp(6, 4, 4) == 96), ('Balok 11 cm × 2 cm × 2 cm', lp(11, 2, 2) == 96)],
    'Luas permukaan balok = 2 × (p × l + p × t + l × t).\nBalok 8 × 4 × 3: 2 × (32 + 24 + 12) = 136 cm². Yang 96 adalah volumenya.\nKubus rusuk 4 cm: 6 × 4 × 4 = 96 cm².\nBalok 6 × 6 × 1: 2 × (36 + 6 + 6) = 96 cm².\nBalok 6 × 4 × 4: 2 × (24 + 24 + 16) = 128 cm². Yang 96 adalah volumenya.\nBalok 11 × 2 × 2: 2 × (22 + 22 + 4) = 96 cm².')
satu('AC-28', 2, 'Sebuah dadu besar berbentuk kubus dengan rusuk 3 cm. Berapa cm³ volume dadu itu?', '', 3 ** 3, [9, 18, 54], 'Volume kubus = rusuk × rusuk × rusuk.\n3 × 3 × 3 = 27 cm³.')
satu('AC-28', 2, 'Sebuah penghapus berbentuk balok berukuran 5 cm × 4 cm × 2 cm. Berapa cm³ volume penghapus itu?', '', 5 * 4 * 2, [11, 20, 76], 'Volume balok = panjang × lebar × tinggi.\n5 × 4 × 2 = 40 cm³.')

# --- AC-29 Menghitung besar sudut
satu('AC-29', 3, 'Sebuah layar perahu berbentuk segitiga sama kaki. Sudut puncaknya, yaitu sudut di antara dua sisi yang sama panjang, besarnya 40°.',
     'Besar tiap sudut alasnya adalah …', (180 - 40) // 2, [40, 50, 140], 'Jumlah sudut segitiga 180°.\nKedua sudut alas bersama-sama = 180° − 40° = 140°.\nPada segitiga sama kaki kedua sudut alas sama besar, jadi masing-masing 140° : 2 = 70°.', '°')
satu('AC-29', 3, 'Sebuah bingkai berbentuk jajargenjang. Salah satu sudutnya besarnya 65°.',
     'Besar sudut yang berdekatan dengan sudut itu adalah …', 180 - 65, [25, 65, 295], 'Dua sudut yang berdekatan pada jajargenjang berjumlah 180°.\n180° − 65° = 115°.\nYang besarnya sama, yaitu 65°, adalah sudut yang berhadapan.', '°')
kisi('AC-29', 3, 'Sebuah sudut lurus (180°) dibagi menjadi tiga sudut. Sudut pertama 50° dan sudut kedua 60°.', [
    ('Besar sudut ketiga adalah 70°.', 180 - 50 - 60 == 70), ('Jumlah sudut kedua dan sudut ketiga adalah 130°.', 60 + (180 - 50 - 60) == 130), ('Salah satu dari ketiga sudut itu adalah sudut tumpul.', max(50, 60, 180 - 50 - 60) > 90)],
    'Sudut ketiga = 180° − 50° − 60° = 70°: benar.\nSudut kedua ditambah sudut ketiga = 60° + 70° = 130°: benar.\n50°, 60°, dan 70° semuanya kurang dari 90°, jadi semuanya lancip dan tidak ada yang tumpul: salah.')
satu('AC-29', 4, 'Andi berdiri menghadap utara. Ia berputar searah jarum jam sebesar 90°, lalu berputar lagi searah jarum jam sebesar 135°.',
     'Agar kembali menghadap utara, Andi harus berputar lagi searah jarum jam paling sedikit …', 360 - (90 + 135), [45, 225, 315], 'Andi sudah berputar 90° + 135° = 225°.\nSatu putaran penuh 360°.\nSisanya 360° − 225° = 135°.', '°')
satu('AC-29', 4, 'Sebuah segitiga mempunyai sudut A, B, dan C. Besar sudut B dua kali sudut A, dan besar sudut C tiga kali sudut A.',
     'Besar sudut C adalah …', 3 * (180 // 6), [30, 60, 120], 'Sudut A = 1 bagian, sudut B = 2 bagian, dan sudut C = 3 bagian. Semuanya 6 bagian.\nSatu bagian = 180° : 6 = 30°.\nSudut C = 3 × 30° = 90°.', '°')
banyak('AC-29', 4, 'Setiap pilihan berikut menyebutkan besar dua sudut sebuah segitiga.', 'Segitiga manakah yang sudut ketiganya tumpul?', [
    (f'{p}° dan {q}°', 90 < 180 - p - q < 180) for p, q in [(50, 45), (30, 40), (25, 60), (45, 45), (20, 15)]],
    'Sudut tumpul lebih dari 90° dan kurang dari 180°. Sudut ketiga = 180° dikurangi dua sudut yang diketahui.\n50° dan 45°: 85°, lancip.\n30° dan 40°: 110°, tumpul.\n25° dan 60°: 95°, tumpul.\n45° dan 45°: 90°, siku-siku.\n20° dan 15°: 145°, tumpul.')

# --- AC-31 Membaca dan menyajikan data
d = [28, 30, 18, 36, 38]
satu('AC-31', 3, 'Banyak pengunjung perpustakaan dari Senin sampai Jumat berturut-turut adalah 28, 30, 18, 36, dan 38 orang.',
     'Rata-rata pengunjung tiap hari adalah … orang.', sum(d) // len(d), [20, 38, 150], 'Jumlah pengunjung = 28 + 30 + 18 + 36 + 38 = 150 orang.\nAda 5 hari, jadi rata-ratanya 150 : 5 = 30 orang.')
e = dict(pramuka=14, futsal=10, tari=6, paduan=10)
banyak('AC-31', 3, 'Sebanyak 40 siswa masing-masing memilih satu kegiatan: pramuka 14 siswa, futsal 10 siswa, tari 6 siswa, dan paduan suara 10 siswa.', 'Pernyataan manakah yang benar?', [
    ('Seperempat dari seluruh siswa memilih futsal.', e['futsal'] * 4 == sum(e.values())), ('Lebih dari setengah siswa memilih pramuka.', e['pramuka'] * 2 > sum(e.values())),
    ('Peminat futsal sama banyak dengan peminat paduan suara.', e['futsal'] == e['paduan']), ('Selisih peminat pramuka dan tari adalah 6 siswa.', e['pramuka'] - e['tari'] == 6),
    ('Pramuka paling banyak dipilih.', e['pramuka'] == max(e.values()))],
    'Seperempat dari 40 adalah 40 : 4 = 10, sama dengan peminat futsal: benar.\nSetengah dari 40 adalah 20, sedangkan peminat pramuka hanya 14: salah.\nFutsal dan paduan suara sama-sama 10 siswa: benar.\nSelisih pramuka dan tari = 14 − 6 = 8 siswa, bukan 6: salah.\n14 adalah bilangan terbesar, jadi pramuka paling banyak dipilih: benar.')
g = [4, 7, 5, 7, 9, 10, 7]
kisi('AC-31', 3, 'Tujuh kelompok siswa mengumpulkan botol plastik bekas. Beratnya berturut-turut 4 kg, 7 kg, 5 kg, 7 kg, 9 kg, 10 kg, dan 7 kg.', [
    ('Selisih berat terbanyak dan paling sedikit adalah 6 kg.', max(g) - min(g) == 6), ('Rata-rata berat tiap kelompok adalah 7 kg.', sum(g) / 7 == 7), ('Median (nilai tengah) data itu adalah 8 kg.', sorted(g)[3] == 8)],
    'Selisih = 10 − 4 = 6 kg: benar.\nJumlahnya 4 + 7 + 5 + 7 + 9 + 10 + 7 = 49 kg, jadi rata-ratanya 49 : 7 = 7 kg: benar.\nData diurutkan: 4, 5, 7, 7, 7, 9, 10. Nilai yang di tengah adalah 7 kg, bukan 8 kg: salah.')
satu('AC-31', 4, 'Rata-rata berat badan empat anak adalah 32 kg. Berat tiga anak di antaranya 29 kg, 31 kg, dan 34 kg.',
     'Berat anak keempat adalah … kg.', 4 * 32 - (29 + 31 + 34), [30, 32, 94], 'Jumlah berat empat anak = 4 × 32 = 128 kg.\nJumlah berat tiga anak = 29 + 31 + 34 = 94 kg.\nBerat anak keempat = 128 − 94 = 34 kg.')
satu('AC-31', 4, 'Diagram lingkaran menunjukkan kegemaran 120 siswa. Bagian "membaca" mempunyai sudut pusat 90°. (Satu lingkaran penuh 360°)',
     'Banyak siswa yang gemar membaca adalah … siswa.', 120 * 90 // 360, [40, 60, 90], 'Bagian membaca = 90 : 360 = 1/4 dari seluruh siswa.\n1/4 × 120 = 30 siswa.')
k4, k5, k6 = 5 * 8, 3.5 * 8, 6 * 8
kisi('AC-31', 4, 'Pada sebuah diagram gambar, satu gambar buku mewakili 8 buku yang dipinjam. Kelas 4 mempunyai 5 gambar, kelas 5 mempunyai 3 gambar utuh dan setengah gambar, dan kelas 6 mempunyai 6 gambar.', [
    ('Kelas 5 meminjam 28 buku.', k5 == 28), ('Kelas 6 meminjam 1 buku lebih banyak daripada kelas 4.', k6 - k4 == 1), ('Ketiga kelas bersama-sama meminjam 116 buku.', k4 + k5 + k6 == 116)],
    'Kelas 5: 3 × 8 = 24 dan setengah gambar = 4, jadi 28 buku: benar.\nKelas 6 lebih banyak 1 gambar, artinya 8 buku, bukan 1 buku: salah.\nKelas 4 = 40, kelas 5 = 28, dan kelas 6 = 48. Jumlahnya 116 buku: benar.')

if __name__ == '__main__':
    from collections import Counter
    json.dump(SOAL, open(os.path.splitext(os.path.abspath(__file__))[0] + '.json', 'w'), ensure_ascii=False, indent=1)
    print(len(SOAL), 'soal', Counter((s['topik_id'], 'sedang' if s['bloom_level'] >= 3 else 'mudah') for s in SOAL))
    print('tipe', Counter(s['type'] for s in SOAL), 'letak kunci', Counter('ABCD'[s['options']['choices'].index(s['correct_answer'])] for s in SOAL if s['type'] == 'mcq_single'))
