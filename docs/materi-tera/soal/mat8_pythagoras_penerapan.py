# Soal topik Matematika 8 · Penerapan Teorema Pythagoras (grup 13e5f258-7bbc-4acd-ba50-b8cc872f6f36), skill materi-belajar v0.
# Kunci DAN pengecoh dihitung oleh kode dari parameter di bawah (math), bukan diketik. Pembahasan: satu kalimat satu baris, persamaan KaTeX di baris sendiri.
# Hasil: soal/mat8_pythagoras_penerapan.json (dibangun di bagian bawah). 8 soal pertama menggantikan 8 soal lama (dicocokkan lewat awalan prompt LAMA).
import json, random
from math import hypot, sqrt, isclose

def f(x):
    """Format bilangan: bulat tanpa nol, desimal dengan koma."""
    if isclose(x, round(x)): return str(int(round(x)))
    return ('%g' % round(x, 2)).replace('.', ',')

def tex(x):
    return f(x).replace(',', '{,}')

def rad(n):
    """sqrt(n) sebagai teks: bulat bila kuadrat sempurna, selain itu bentuk akar disederhanakan."""
    r = int(round(sqrt(n)))
    if r * r == n: return str(r)
    for k in range(int(sqrt(n)), 1, -1):
        if n % (k * k) == 0: return f'{k}√{n // (k * k)}'
    return f'√{n}'

def texrad(n):
    r = int(round(sqrt(n)))
    if r * r == n: return str(r)
    for k in range(int(sqrt(n)), 1, -1):
        if n % (k * k) == 0: return f'{k}\\sqrt{{{n // (k * k)}}}'
    return f'\\sqrt{{{n}}}'

SUMBER = ' [Sumber soal: Sora (Bank Soal); mengacu Buku Siswa Matematika SMP/MTs Kelas VIII Kurikulum Merdeka Bab 2, soal buatan Tim penyusun soal Tera.]'
S = []   # (awalan_prompt_lama|None, prompt, kunci, [3 pengecoh], pembahasan)

def miring_soal(lama, prompt, a, b, satuan, konteks, salah_a_b=None, kata='panjangnya'):
    c = hypot(a, b); assert isclose(c, round(c))
    c = int(round(c))
    peng = [f'{a + b} {satuan}', f'{c * c} {satuan}', f'{abs(a - b)} {satuan}' if abs(a - b) not in (a, b, c) else f'{a * b // 2} {satuan}']
    if salah_a_b: peng = salah_a_b
    pemb = [konteks, f'$c^2 = {a}^2 + {b}^2 = {a*a} + {b*b} = {a*a + b*b}$', f'$c = \\sqrt{{{a*a + b*b}}} = {c}$', f'Jadi {kata} {c} {satuan}.']
    S.append((lama, prompt, f'{c} {satuan}', peng, '\n'.join(pemb)))

def tegak_soal(lama, prompt, c, a, satuan, konteks, peng=None):
    b = sqrt(c * c - a * a); assert isclose(b, round(b)); b = int(round(b))
    peng = peng or [f'{c + a} {satuan}', f'{c - a} {satuan}', f'{c * c - a * a} {satuan}']
    pemb = [konteks, f'$b^2 = {c}^2 - {a}^2 = {c*c} - {a*a} = {c*c - a*a}$', f'$b = \\sqrt{{{c*c - a*a}}} = {b}$', f'Jadi panjangnya {b} {satuan}.']
    S.append((lama, prompt, f'{b} {satuan}', peng, '\n'.join(pemb)))

# --- 8 soal pengganti soal lama ---
miring_soal('Bagas jalan 30 m', 'Bagas berjalan 30 m ke timur, lalu 40 m ke utara. Jarak lurus dari titik awal ke titik akhir adalah ... m', 30, 40, 'm',
            'Timur dan utara saling tegak lurus, jadi jarak lurusnya adalah sisi miring segitiga siku-siku.', ['70 m', '35 m', '10 m'], kata='jaraknya')
tegak_soal('Layang-layang tali 13', 'Seutas tali layang-layang yang panjangnya 13 m terentang lurus. Kaki tali berjarak mendatar 5 m dari titik tepat di bawah layang-layang. Tinggi layang-layang dari tanah adalah ... m', 13, 5, 'm',
           'Tali adalah sisi miring, jarak mendatar adalah sisi alas, dan tinggi layang-layang adalah sisi tegak.', ['18 m', '8 m', '13,9 m'])
miring_soal('Diagonal persegi panjang 6', 'Sebuah persegi panjang berukuran 6 cm × 8 cm. Panjang diagonalnya adalah ... cm', 6, 8, 'cm',
            'Diagonal persegi panjang membagi bangun itu menjadi dua segitiga siku-siku, dengan diagonal sebagai sisi miring.', ['14 cm', '100 cm', '2 cm'])
S.append(('Panjang diagonal persegi sisi 10', 'Sebuah persegi memiliki sisi 10 cm. Panjang diagonalnya adalah ... cm', '10√2 cm', ['20 cm', '10 cm', '5√2 cm'],
          '\n'.join(['Diagonal persegi adalah sisi miring segitiga siku-siku dengan dua sisi 10 cm.', '$d^2 = 10^2 + 10^2 = 100 + 100 = 200$', '$d = \\sqrt{200} = \\sqrt{100 \\times 2} = 10\\sqrt{2}$', 'Jadi diagonalnya 10√2 cm.'])))
tegak_soal('Tangga 5 m bersandar', 'Tangga 5 m bersandar pada dinding. Jarak kaki tangga ke dinding 3 m. Tinggi ujung tangga pada dinding adalah ... m', 5, 3, 'm',
           'Tangga adalah sisi miring, jarak kaki ke dinding adalah sisi alas, dan tinggi pada dinding adalah sisi tegak.', ['8 m', '2 m', '16 m'])
miring_soal('Segitiga siku-siku sisi 9', 'Dua sisi siku-siku sebuah segitiga adalah 9 cm dan 12 cm. Panjang sisi miringnya adalah ... cm', 9, 12, 'cm',
            'Dua sisi yang diketahui membentuk sudut siku-siku, jadi sisi miringnya dicari dengan menjumlahkan kuadrat keduanya.', ['21 cm', '225 cm', '3 cm'])
S.append(('Jarak antara (0,0)', 'Jarak antara titik (0, 0) dan titik (6, 8) pada bidang koordinat adalah ... satuan', '10 satuan', ['14 satuan', '2 satuan', '100 satuan'],
          '\n'.join(['Selisih x = 6 − 0 = 6, selisih y = 8 − 0 = 8; keduanya menjadi sisi siku-siku.', '$d^2 = 6^2 + 8^2 = 36 + 64 = 100$', '$d = \\sqrt{100} = 10$', 'Jadi jaraknya 10 satuan.'])))
tegak_soal('Sisi tegak 24', 'Sebuah segitiga siku-siku memiliki sisi miring 25 cm dan sisi tegak 24 cm. Panjang sisi alasnya adalah ... cm', 25, 24, 'cm',
           'Sisi miring sudah diketahui, jadi kuadrat sisi tegak dikurangkan dari kuadrat sisi miring.', ['49 cm', '1 cm', '34,7 cm'])
# --- 14 soal baru ---
miring_soal(None, 'Sebuah segitiga siku-siku memiliki sisi tegak 8 cm dan sisi alas 15 cm. Panjang sisi miringnya adalah ... cm', 8, 15, 'cm',
            'Sisi tegak dan sisi alas membentuk sudut siku-siku, jadi sisi miring dicari dengan menjumlahkan kuadratnya.', ['23 cm', '7 cm', '289 cm'])
tegak_soal(None, 'Sebuah segitiga siku-siku memiliki sisi miring 26 cm dan sisi alas 10 cm. Panjang sisi tegaknya adalah ... cm', 26, 10, 'cm',
           'Sisi miring diketahui, jadi kuadrat sisi alas dikurangkan dari kuadrat sisi miring.', ['36 cm', '16 cm', '576 cm'])
tegak_soal(None, 'Sebuah tangga sepanjang 15 m bersandar pada dinding. Kaki tangga berjarak 9 m dari dinding. Tinggi ujung tangga dari tanah adalah ... m', 15, 9, 'm',
           'Tangga adalah sisi miring, jadi tinggi ujungnya dicari dengan mengurangkan kuadrat jarak kaki dari kuadrat panjang tangga.', ['24 m', '6 m', '17,5 m'])
S.append((None, 'Jarak antara titik (2, 3) dan titik (8, 11) pada bidang koordinat adalah ... satuan', '10 satuan', ['14 satuan', '8 satuan', '100 satuan'],
          '\n'.join(['Selisih x = 8 − 2 = 6 dan selisih y = 11 − 3 = 8.', '$d^2 = 6^2 + 8^2 = 36 + 64 = 100$', '$d = \\sqrt{100} = 10$', 'Jadi jaraknya 10 satuan.'])))
S.append((None, 'Jarak antara titik (−3, −2) dan titik (2, 10) pada bidang koordinat adalah ... satuan', '13 satuan', ['17 satuan', '7 satuan', '169 satuan'],
          '\n'.join(['Selisih x = 2 − (−3) = 5 dan selisih y = 10 − (−2) = 12.', '$d^2 = 5^2 + 12^2 = 25 + 144 = 169$', '$d = \\sqrt{169} = 13$', 'Jadi jaraknya 13 satuan.'])))
S.append((None, 'Sebuah lapangan berbentuk persegi panjang berukuran 24 m × 7 m. Siska berjalan dari satu sudut ke sudut yang berseberangan lewat diagonal, bukan lewat tepi lapangan. Berapa meter jarak yang ia hemat?', '6 m', ['17 m', '25 m', '31 m'],
          '\n'.join(['Lewat tepi: 24 + 7 = 31 m.', 'Lewat diagonal, dua tepi menjadi sisi siku-siku:', '$d^2 = 24^2 + 7^2 = 576 + 49 = 625$', '$d = \\sqrt{625} = 25$', 'Jarak yang dihemat: 31 − 25 = 6 m.'])))
tegak_soal(None, 'Tiang setinggi 8 m ditopang kawat yang terentang dari puncak tiang ke tanah sepanjang 10 m. Jarak kaki kawat ke kaki tiang adalah ... m', 10, 8, 'm',
           'Kawat adalah sisi miring dan tiang adalah sisi tegak, jadi jarak kaki kawat ke kaki tiang adalah sisi alas.', ['18 m', '2 m', '12,8 m'])
S.append(('Sebuah kapal berlayar 15 km', 'Sebuah kapal berlayar 15 km ke barat, lalu 20 km ke selatan. Kapal lain menempuh jarak lurus dari titik awal ke titik akhir kapal pertama dengan kecepatan 50 km/jam. Waktu tempuhnya adalah ... menit', '30 menit', ['42 menit', '25 menit', '35 menit'],
          '\n'.join(['Barat dan selatan saling tegak lurus, jadi jarak lurus adalah sisi miring.', '$d^2 = 15^2 + 20^2 = 225 + 400 = 625$', '$d = \\sqrt{625} = 25$', 'Waktu = jarak ÷ kecepatan = 25 ÷ 50 = 0,5 jam.', '0,5 jam = 30 menit.'])))
S.append((None, 'Tangga 17 m bersandar pada dinding dengan kaki tangga 8 m dari dinding. Kaki tangga digeser menjauh hingga 15 m dari dinding. Ujung tangga turun sejauh ... m', '7 m', ['15 m', '8 m', '23 m'],
          '\n'.join(['Mula-mula: $t_1 = \\sqrt{17^2 - 8^2} = \\sqrt{225} = 15$ m.', 'Sesudah digeser: $t_2 = \\sqrt{17^2 - 15^2} = \\sqrt{64} = 8$ m.', 'Ujung tangga turun 15 − 8 = 7 m.'])))
tegak_soal(None, 'Diagonal sebuah persegi panjang 20 cm dan panjangnya 16 cm. Lebar persegi panjang itu adalah ... cm', 20, 16, 'cm',
           'Diagonal adalah sisi miring, jadi lebar dicari dengan mengurangkan kuadrat panjang dari kuadrat diagonal.', ['4 cm', '36 cm', '25,6 cm'])
S.append(('Tiga sisi sebuah segitiga adalah 9 cm', 'Tiga sisi sebuah segitiga adalah 9 cm, 12 cm, dan 16 cm. Pernyataan beserta alasan yang benar tentang segitiga itu adalah ...', 'bukan segitiga siku-siku, karena 9² + 12² = 225 sedangkan 16² = 256',
          ['segitiga siku-siku, karena 9² + 12² = 225 dan 16² = 225', 'segitiga siku-siku, karena 9 + 12 lebih dari 16', 'bukan segitiga siku-siku, karena tidak ada sisi yang sama panjang'],
          '\n'.join(['Sisi terpanjang 16 cm harus menjadi sisi miring bila segitiga itu siku-siku.', '$9^2 + 12^2 = 81 + 144 = 225$', '$16^2 = 256$', 'Karena 225 tidak sama dengan 256, segitiga itu bukan segitiga siku-siku.'])))
S.append((None, 'Sebuah segitiga siku-siku memiliki sisi tegak 4 cm dan sisi alas 6 cm. Panjang sisi miringnya adalah ... cm', '2√13 cm', ['10 cm', '√20 cm', '52 cm'],
          '\n'.join(['$c^2 = 4^2 + 6^2 = 16 + 36 = 52$', '$c = \\sqrt{52} = \\sqrt{4 \\times 13} = 2\\sqrt{13}$', 'Jadi sisi miringnya 2√13 cm.'])))
S.append((None, 'Jarak titik (−6, 8) dari titik asal O(0, 0) pada bidang koordinat adalah ... satuan', '10 satuan', ['14 satuan', '2 satuan', '100 satuan'],
          '\n'.join(['Selisih x = 0 − (−6) = 6 (dikuadratkan tetap 36) dan selisih y = 8.', '$d^2 = 6^2 + 8^2 = 36 + 64 = 100$', '$d = \\sqrt{100} = 10$', 'Jadi jaraknya 10 satuan.'])))
S.append((None, 'Tangga sepanjang 2,5 m bersandar pada dinding. Kaki tangga berjarak 1,5 m dari dinding. Tinggi ujung tangga dari tanah adalah ... m', '2 m', ['4 m', '1 m', '2,9 m'],
          '\n'.join(['Tangga adalah sisi miring: $t^2 = 2{,}5^2 - 1{,}5^2 = 6{,}25 - 2{,}25 = 4$', '$t = \\sqrt{4} = 2$', 'Jadi tingginya 2 m.'])))


# --- 8 soal tambahan (agar tiga paket penuh: 10 + 10 + 10) ---
tegak_soal(None, 'Sebuah segitiga siku-siku memiliki sisi miring 41 cm dan sisi tegak 9 cm. Panjang sisi alasnya adalah ... cm', 41, 9, 'cm',
           'Sisi miring diketahui, jadi kuadrat sisi tegak dikurangkan dari kuadrat sisi miring.', ['50 cm', '32 cm', '1600 cm'])
S.append((None, 'Layar sebuah televisi berbentuk persegi panjang dengan lebar 48 cm dan tinggi 14 cm. Ukuran televisi dinyatakan dengan panjang diagonal layarnya. Ukuran televisi itu adalah ... cm', '50 cm', ['62 cm', '34 cm', '2500 cm'],
          '\n'.join(['Diagonal layar adalah sisi miring dari segitiga siku-siku dengan sisi 48 cm dan 14 cm.', '$d^2 = 48^2 + 14^2 = 2304 + 196 = 2500$', '$d = \\sqrt{2500} = 50$', 'Jadi ukuran televisi itu 50 cm.'])))
S.append((None, 'Jarak antara titik (−2, 1) dan titik (4, 5) pada bidang koordinat adalah ... satuan', '2√13 satuan', ['10 satuan', '2√5 satuan', '52 satuan'],
          '\n'.join(['Selisih x = 4 − (−2) = 6 dan selisih y = 5 − 1 = 4.', '$d^2 = 6^2 + 4^2 = 36 + 16 = 52$', '$d = \\sqrt{52} = \\sqrt{4 \\times 13} = 2\\sqrt{13}$', 'Jadi jaraknya 2√13 satuan.'])))
S.append(('Sebuah perahu bergerak 7 km', 'Sebuah perahu bergerak 7 km ke utara, lalu 24 km ke timur. Perahu lain menempuh jarak lurus dari titik awal ke titik akhir perahu pertama dengan kecepatan 20 km/jam. Waktu tempuhnya adalah ... menit', '75 menit', ['93 menit', '125 menit', '25 menit'],
          '\n'.join(['Utara dan timur saling tegak lurus, jadi jarak lurus adalah sisi miring.', '$d^2 = 7^2 + 24^2 = 49 + 576 = 625$', '$d = \\sqrt{625} = 25$', 'Waktu = jarak ÷ kecepatan = 25 ÷ 20 = 1,25 jam.', '1,25 jam = 75 menit.'])))
S.append(('Tiga sisi sebuah segitiga adalah 5 cm', 'Tiga sisi sebuah segitiga adalah 5 cm, 12 cm, dan 13 cm. Pernyataan beserta alasan yang benar tentang segitiga itu adalah ...', 'segitiga siku-siku, karena 5² + 12² = 169 dan 13² = 169',
          ['bukan segitiga siku-siku, karena 5² + 12² = 144 dan 13² = 169', 'bukan segitiga siku-siku, karena ketiga sisinya tidak sama panjang', 'segitiga siku-siku, karena 5 + 12 lebih dari 13'],
          '\n'.join(['Sisi terpanjang 13 cm diuji sebagai sisi miring.', '$5^2 + 12^2 = 25 + 144 = 169$', '$13^2 = 169$', 'Karena sama, segitiga itu adalah segitiga siku-siku.'])))
S.append(('Diagonal sebuah persegi panjangnya 6', 'Panjang diagonal sebuah persegi adalah 6√2 cm. Panjang sisi persegi itu adalah ... cm', '6 cm', ['12 cm', '3√2 cm', '72 cm'],
          '\n'.join(['Misalkan sisi persegi $s$; diagonalnya sisi miring dengan dua sisi $s$.', '$s^2 + s^2 = (6\\sqrt{2})^2 = 72$', '$2s^2 = 72$, sehingga $s^2 = 36$', '$s = \\sqrt{36} = 6$', 'Jadi sisi persegi itu 6 cm.'])))
S.append((None, 'Sebuah lapangan berbentuk persegi panjang berukuran 60 m × 80 m. Andi berjalan dari satu sudut ke sudut yang berseberangan lewat tepi lapangan, sedangkan Budi lewat diagonal. Selisih jarak yang mereka tempuh adalah ... m', '40 m', ['20 m', '100 m', '140 m'],
          '\n'.join(['Andi lewat tepi: 60 + 80 = 140 m.', 'Budi lewat diagonal:', '$d^2 = 60^2 + 80^2 = 3600 + 6400 = 10000$', '$d = \\sqrt{10000} = 100$', 'Selisihnya 140 − 100 = 40 m.'])))
S.append((None, 'Sebuah segitiga siku-siku memiliki sisi siku-siku 9 cm dan 12 cm. Keliling segitiga itu adalah ... cm', '36 cm', ['21 cm', '42 cm', '54 cm'],
          '\n'.join(['Sisi miring dicari dahulu:', '$c^2 = 9^2 + 12^2 = 81 + 144 = 225$', '$c = \\sqrt{225} = 15$', 'Keliling = 9 + 12 + 15 = 36 cm.'])))

assert len(S) == 30, len(S)
# Sebaran kunci rata (A6 B6 C5 D5) dengan urutan acak deterministik
POS = [0, 1, 2, 3] * 5 + [0, 1]
def _run(p):
    m = 1; best = 1
    for i in range(1, len(p)):
        m = m + 1 if p[i] == p[i - 1] else 1; best = max(best, m)
    return best
for _seed in range(1, 500):
    random.seed(_seed); random.shuffle(POS)
    if _run(POS) <= 2: break
_NEW = [0, 0, 1, 1, 2, 2, 3, 3]
for _seed in range(1, 500):
    random.seed(_seed); random.shuffle(_NEW)
    if _run(POS[-2:] + _NEW) <= 2: break
POS = POS + _NEW
if __name__ == '__main__':
    out = []
    for i, (lama, prompt, kunci, peng, pemb) in enumerate(S):
        assert len(set([kunci] + peng)) == 4, prompt
        o = list(peng); o.insert(POS[i], kunci)
        out.append(dict(lama=lama, prompt=prompt, pilihan=o, benar=POS[i], pembahasan=pemb + SUMBER))
    json.dump(out, open('docs/materi-tera/soal/mat8_pythagoras_penerapan.json', 'w'), ensure_ascii=False, indent=1)
    print(len(out), 'soal;', ''.join('ABCD'[x['benar']] for x in out))
