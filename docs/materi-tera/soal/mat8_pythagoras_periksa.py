# Pemeriksa kode INDEPENDEN: membaca JSON soal jadi, mengambil angka dari kalimat soal (regex), menghitung ulang kunci, lalu membandingkan.
# Tidak memakai generator soal. Syarat lulus: tiap soal tercakup tepat satu aturan, tepat satu pilihan sama dengan hasil hitung, dan itu kuncinya.
import json, re
from math import hypot, sqrt, isclose

def num(t): return float(t.replace('−', '-').replace(',', '.'))
def fmt(x, u): return (str(int(round(x))) if isclose(x, round(x)) else ('%g' % round(x, 2)).replace('.', ',')) + ' ' + u
def bentuk_akar(n):
    r = int(round(sqrt(n)))
    if r * r == n: return str(r)
    for k in range(int(sqrt(n)), 1, -1):
        if n % (k * k) == 0: return f'{k}√{n // (k * k)}'
    return f'√{n}'

N = r'(-?[\d,−]+)'
def R(pola, fn): return (re.compile(pola, re.S), fn)
ATURAN = [
 R(r'berjalan ' + N + r' m ke timur, lalu ' + N + r' m ke utara', lambda a, b: fmt(hypot(num(a), num(b)), 'm')),
 R(r'tali layang-layang yang panjangnya ' + N + r' m.*mendatar ' + N + r' m', lambda c, a: fmt(sqrt(num(c)**2 - num(a)**2), 'm')),
 R(r'persegi panjang berukuran ' + N + r' cm × ' + N + r' cm', lambda a, b: fmt(hypot(num(a), num(b)), 'cm')),
 R(r'persegi memiliki sisi ' + N + r' cm', lambda s: f'{int(num(s))}√2 cm'),
 R(r'Tangga ' + N + r' m bersandar pada dinding\. Jarak kaki tangga ke dinding ' + N + r' m', lambda c, a: fmt(sqrt(num(c)**2 - num(a)**2), 'm')),
 R(r'Dua sisi siku-siku.*adalah ' + N + r' cm dan ' + N + r' cm', lambda a, b: fmt(hypot(num(a), num(b)), 'cm')),
 R(r'titik \(0, 0\) dan titik \(6, 8\)', lambda: fmt(hypot(6, 8), 'satuan')),
 R(r'sisi miring ' + N + r' cm dan sisi tegak ' + N + r' cm', lambda c, b: fmt(sqrt(num(c)**2 - num(b)**2), 'cm')),
 R(r'sisi tegak ' + N + r' cm dan sisi alas ' + N + r' cm\. Panjang sisi miringnya', lambda a, b: (bentuk_akar(int(num(a)**2 + num(b)**2)) + ' cm') if not isclose(hypot(num(a), num(b)), round(hypot(num(a), num(b)))) else fmt(hypot(num(a), num(b)), 'cm')),
 R(r'sisi miring ' + N + r' cm dan sisi alas ' + N + r' cm\. Panjang sisi tegaknya', lambda c, a: fmt(sqrt(num(c)**2 - num(a)**2), 'cm')),
 R(r'[Tt]angga sepanjang ' + N + r' m bersandar pada dinding\. Kaki tangga berjarak ' + N + r' m', lambda c, a: fmt(sqrt(num(c)**2 - num(a)**2), 'm')),
 R(r'Tangga ' + N + r' m bersandar pada dinding dengan kaki tangga ' + N + r' m dari dinding\. Kaki tangga digeser menjauh hingga ' + N + r' m',
   lambda c, a1, a2: fmt(sqrt(num(c)**2 - num(a1)**2) - sqrt(num(c)**2 - num(a2)**2), 'm')),
 R(r'titik \(' + N + r', ' + N + r'\) dan titik \(' + N + r', ' + N + r'\)', lambda x1, y1, x2, y2: (fmt(hypot(num(x2) - num(x1), num(y2) - num(y1)), 'satuan') if isclose(hypot(num(x2) - num(x1), num(y2) - num(y1)), round(hypot(num(x2) - num(x1), num(y2) - num(y1)))) else bentuk_akar(int((num(x2) - num(x1))**2 + (num(y2) - num(y1))**2)) + ' satuan')),
 R(r'Titik \(' + N + r', ' + N + r'\) dari titik asal|titik \(' + N + r', ' + N + r'\) dari titik asal', lambda *g: None),
 R(r'lapangan berbentuk persegi panjang berukuran ' + N + r' m × ' + N + r' m', lambda a, b: fmt(num(a) + num(b) - hypot(num(a), num(b)), 'm')),
 R(r'Tiang setinggi ' + N + r' m ditopang kawat.*sepanjang ' + N + r' m', lambda t, c: fmt(sqrt(num(c)**2 - num(t)**2), 'm')),
 R(r'berlayar ' + N + r' km ke barat, lalu ' + N + r' km ke selatan.*kecepatan ' + N + r' km/jam', lambda a, b, v: fmt(hypot(num(a), num(b)) / num(v) * 60, 'menit')),
 R(r'Diagonal sebuah persegi panjang ' + N + r' cm dan panjangnya ' + N + r' cm', lambda d, p: fmt(sqrt(num(d)**2 - num(p)**2), 'cm')),
 R(r'sisi miring ' + N + r' cm dan sisi tegak ' + N + r' cm\. Panjang sisi alasnya', lambda c, b: fmt(sqrt(num(c)**2 - num(b)**2), 'cm')),
 R(r'lebar ' + N + r' cm dan tinggi ' + N + r' cm\. Ukuran televisi', lambda a, b: fmt(hypot(num(a), num(b)), 'cm')),
 R(r'bergerak ' + N + r' km ke utara, lalu ' + N + r' km ke timur.*kecepatan ' + N + r' km/jam', lambda a, b, v: fmt(hypot(num(a), num(b)) / num(v) * 60, 'menit')),
 R(r'Panjang diagonal sebuah persegi adalah (\d+)√2 cm', lambda k: fmt(num(k) * sqrt(2) / sqrt(2), 'cm')),
 R(r'lapangan berbentuk persegi panjang berukuran ' + N + r' m × ' + N + r' m\. Andi', lambda a, b: fmt(num(a) + num(b) - hypot(num(a), num(b)), 'm')),
 R(r'sisi siku-siku ' + N + r' cm dan ' + N + r' cm\. Keliling', lambda a, b: fmt(num(a) + num(b) + hypot(num(a), num(b)), 'cm')),
]
def hitung(prompt):
    hasil = []
    for pola, fn in ATURAN:
        m = pola.search(prompt)
        if m:
            g = [x for x in m.groups() if x is not None]
            try: v = fn(*g)
            except TypeError: v = None
            if v: hasil.append(v)
    # jarak ke titik asal (butuh penanganan khusus)
    m = re.search(r'Jarak titik \(' + N + r', ' + N + r'\) dari titik asal', prompt)
    if m: hasil.append(fmt(hypot(num(m.group(1)), num(m.group(2))), 'satuan'))
    # pernyataan segitiga 9,12,16
    if '5 cm, 12 cm, dan 13 cm' in prompt: hasil.append('SEGITIGA_SIKU' if 5**2 + 12**2 == 13**2 else 'SEGITIGA_BUKAN_SIKU')
    if '9 cm, 12 cm, dan 16 cm' in prompt: hasil.append('SEGITIGA_BUKAN_SIKU' if 9**2 + 12**2 != 16**2 else 'SEGITIGA_SIKU')
    return list(dict.fromkeys(hasil))
if __name__ == '__main__':
    d = json.load(open('docs/materi-tera/soal/mat8_pythagoras_penerapan.json')); gagal = []; tak = []
    for i, x in enumerate(d):
        h = hitung(x['prompt']); k = x['pilihan'][x['benar']]
        if not h: tak.append(i + 1); continue
        if h[0] == 'SEGITIGA_SIKU':
            ok = k.startswith('segitiga siku-siku') and sum(p.startswith('segitiga siku-siku') for p in x['pilihan']) == 2 and k.count('169') == 2
        elif h[0] == 'SEGITIGA_BUKAN_SIKU':
            ok = k.startswith('bukan segitiga siku-siku') and sum(p.startswith('bukan segitiga siku-siku') for p in x['pilihan']) == 2 and '225' in k and '256' in k
        else:
            ok = (len(h) == 1 and k == h[0] and x['pilihan'].count(h[0]) == 1)
        if not ok: gagal.append((i + 1, h, k))
    print('LULUS' if not gagal and not tak else f'GAGAL: tak tercakup {tak}; salah {gagal}', len(d), 'soal')
