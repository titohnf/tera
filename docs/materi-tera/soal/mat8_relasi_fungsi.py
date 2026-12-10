# Soal topik Matematika 8 · Relasi dan Fungsi (grup 7e393a2f-06d0-4ac6-9222-70b4e02670e7), skill materi-belajar v0.
# Kunci DAN pengecoh dihitung oleh kode dari parameter (bukan diketik). Pemeriksa independen: mat8_relasi_fungsi_periksa.py.
import json, random
from math import factorial
random.seed(8)
SUMBER = ' [Sumber soal: Sora (Bank Soal); mengacu Buku Siswa Matematika SMP/MTs Kelas VIII Kurikulum Merdeka, Bab 4.]'
S = []
def himp(xs): return '{' + ', '.join(str(x) for x in xs) + '}'
def pas(ps): return '{' + ', '.join(f'({a}, {b})' for a, b in ps) + '}'
def tambah(prompt, kunci, peng, pemb):
    peng = [p for p in dict.fromkeys(peng) if p != kunci][:3]
    assert len(peng) == 3, prompt
    S.append((prompt, kunci, peng, pemb))
def lin(a, b):
    s = ('' if a == 1 else '−' if a == -1 else str(a).replace('-', '−')) + 'x'
    return s + ('' if b == 0 else f' + {b}' if b > 0 else f' − {-b}')
def mm(v): return str(v).replace('-', '−')

# 1. Range dari himpunan pasangan berurutan (3)
for A, B, P in [(['a', 'b', 'c'], [1, 2, 3, 4], [('a', 1), ('b', 3), ('c', 3)]), ([2, 4, 6], [1, 2, 3, 5], [(2, 1), (4, 2), (6, 3)]), (['p', 'q', 'r', 's'], ['x', 'y', 'z'], [('p', 'x'), ('q', 'x'), ('r', 'z'), ('s', 'z')])]:
    rng = sorted(set(b for _, b in P), key=lambda v: B.index(v)); dom = [a for a in A]
    tambah(f'Relasi dari A = {himp(A)} ke B = {himp(B)} dinyatakan oleh pasangan berurutan {pas(P)}. Range relasi tersebut adalah ...', himp(rng),
           [himp(B), himp(dom), himp(rng + [x for x in B if x not in rng][:1]), himp(rng[:-1])],
           f'Range adalah anggota B yang mendapat pasangan.\nDari pasangan berurutan, anggota B yang muncul: ${", ".join(str(x) for x in rng)}$.\nJadi range = {himp(rng)}.' + SUMBER)

# 2. Fungsi atau bukan (4)
def cek_fungsi(A, P):
    jml = {a: sum(1 for x, _ in P if x == a) for a in A}
    dua = [a for a in A if jml[a] > 1]; nol = [a for a in A if jml[a] == 0]
    return dua, nol
for A, B, P in [([1, 2, 3], ['a', 'b', 'c'], [(1, 'a'), (2, 'a'), (3, 'c')]), ([1, 2, 3, 4], ['p', 'q', 'r'], [(1, 'p'), (2, 'q'), (2, 'r'), (3, 'r'), (4, 'p')]),
                ([3, 5, 7], [1, 2, 3, 4], [(3, 1), (5, 2)]), (['x', 'y', 'z'], [10, 20, 30, 40], [('x', 10), ('y', 20), ('z', 40)])]:
    dua, nol = cek_fungsi(A, P); a0, a1 = A[0], A[-1]
    if not dua and not nol:
        kunci = 'Fungsi, karena setiap anggota A berpasangan dengan tepat satu anggota B'
        tidak_dipakai = [b for b in B if b not in [q for _, q in P]][0]
        peng = [f'Bukan fungsi, karena anggota {tidak_dipakai} pada B tidak berpasangan', f'Bukan fungsi, karena ada anggota B yang berpasangan dengan dua anggota A', f'Bukan fungsi, karena anggota {a0} berpasangan dengan dua anggota B']
        pemb = f'Periksa tiap anggota A: masing-masing punya tepat satu pasangan.\nAnggota B boleh dipakai berkali-kali atau tidak dipakai sama sekali.\nJadi relasi ini fungsi.'
    elif dua:
        kunci = f'Bukan fungsi, karena anggota {dua[0]} berpasangan dengan dua anggota B'
        lain = [a for a in A if a not in dua][0]
        peng = ['Fungsi, karena setiap anggota A punya pasangan', f'Bukan fungsi, karena anggota {lain} berpasangan dengan dua anggota B', 'Bukan fungsi, karena ada anggota B yang berpasangan dengan dua anggota A']
        pemb = f'Periksa tiap anggota A. Anggota {dua[0]} muncul dua kali pada pasangan berurutan, sehingga punya dua pasangan.\nFungsi mensyaratkan tepat satu pasangan, jadi relasi ini bukan fungsi.'
    else:
        kunci = f'Bukan fungsi, karena anggota {nol[0]} tidak berpasangan dengan anggota B mana pun'
        ada = [a for a in A if a not in nol][0]
        peng = ['Fungsi, karena setiap anggota B dipakai paling banyak sekali', f'Bukan fungsi, karena anggota {ada} berpasangan dengan dua anggota B', 'Fungsi, karena tidak ada anggota A yang berpasangan dua kali']
        pemb = f'Periksa tiap anggota A. Anggota {nol[0]} tidak muncul pada pasangan berurutan mana pun, jadi tidak punya pasangan.\nFungsi mensyaratkan semua anggota A berpasangan, jadi relasi ini bukan fungsi.'
    tambah(f'Relasi dari A = {himp(A)} ke B = {himp(B)} dinyatakan oleh pasangan berurutan {pas(P)}. Pernyataan yang benar tentang relasi tersebut adalah ...', kunci, peng, pemb + SUMBER)

# 3. Banyak pasangan berurutan pada suatu relasi (3)
REL = {'faktor dari': lambda a, b: b % a == 0, 'kurang dari': lambda a, b: a < b, 'dua kali dari': lambda a, b: a == 2 * b}
for rel, A, B in [('faktor dari', [2, 3, 4], [4, 6, 8, 12]), ('kurang dari', [1, 3, 5], [2, 4, 6]), ('dua kali dari', [2, 4, 6, 8], [1, 2, 3, 5])]:
    P = [(a, b) for a in A for b in B if REL[rel](a, b)]; n = len(P)
    tambah(f'Relasi “{rel}” dari A = {himp(A)} ke B = {himp(B)}. Banyak pasangan berurutan pada relasi tersebut adalah ...', str(n), [str(n + 1), str(n - 1), str(len(A) * len(B))],
           f'Daftar semua pasangan yang memenuhi “{rel}”: {pas(P)}.\nBanyaknya ada {n} pasangan.' + SUMBER)

# 4. Nilai fungsi (3)
for a, b, k in [(3, -5, 4), (-2, 7, 3), (5, 1, -2)]:
    v = a * k + b
    tambah(f'Fungsi f ditentukan oleh f(x) = {lin(a, b)}. Nilai f({mm(k)}) adalah ...', mm(v), [mm(a * k - b), mm(a + k + b), mm(v + a)],
           f'Ganti x dengan ${k}$.\n$f({k}) = {a}({k}) {"+" if b >= 0 else "-"} {abs(b)}$\n$f({k}) = {a*k} {"+" if b >= 0 else "-"} {abs(b)} = {v}$\nJadi f({mm(k)}) = {mm(v)}.' + SUMBER)

# 5. Range fungsi dari domain (2)
for a, b, D in [(2, -1, [0, 1, 2, 3]), (-3, 4, [-1, 0, 1, 2])]:
    R = [a * x + b for x in D]
    tambah(f'Fungsi f(x) = {lin(a, b)} dengan domain {himp([mm(x) for x in D])}. Range fungsi tersebut adalah ...', himp([mm(v) for v in R]),
           [himp([mm(a * x - b) for x in D]), himp([mm(x) for x in D]), himp([mm(v) for v in R[::-1][:-1]] + [mm(R[0] + 1)])],
           'Hitung f(x) untuk tiap anggota domain.\n' + '\n'.join(f'${"f(" + str(x) + ")"} = {a}({x}) {"+" if b >= 0 else "-"} {abs(b)} = {a*x+b}$' for x in D) + f'\nRange = {himp([mm(v) for v in R])}.' + SUMBER)

# 6. Mencari x bila f(x) diketahui (2)
for a, b, x in [(4, -3, 5), (-2, 9, 3)]:
    c = a * x + b
    tambah(f'Fungsi f(x) = {lin(a, b)}. Jika f(p) = {mm(c)}, nilai p adalah ...', mm(x), [mm(c - b), mm(-x), mm(x + 1) if x + 1 != x else '0'],
           f'$f(p) = {a}p {"+" if b >= 0 else "-"} {abs(b)} = {c}$\n${a}p = {c - b}$\n$p = {x}$\nCek: ${a}({x}) {"+" if b >= 0 else "-"} {abs(b)} = {c}$.' + SUMBER)

# 7. Korespondensi satu-satu (3)
for n in (3, 5):
    tambah(f'Himpunan A dan B masing-masing memiliki {n} anggota. Banyak korespondensi satu-satu yang mungkin dari A ke B adalah ...', str(factorial(n)),
           [str(n * n), str(2 ** n), str(factorial(n - 1))], f'Pasangkan satu per satu: pilihan pertama {n}, kedua {n-1}, dan seterusnya sampai 1.\n$' + ' \\times '.join(str(i) for i in range(n, 0, -1)) + f' = {factorial(n)}$\nJadi ada {factorial(n)} korespondensi satu-satu.' + SUMBER)
tambah('Fungsi dari P = {1, 2, 3, 4, 5} ke Q = {a, b, c, d} tidak mungkin menjadi korespondensi satu-satu karena ...', 'banyak anggota P dan Q berbeda',
       ['P bukan himpunan bilangan', 'Q memuat huruf', 'setiap fungsi hanya punya satu pasangan'], 'Korespondensi satu-satu mensyaratkan banyak anggota domain sama dengan banyak anggota kodomain.\nn(P) = 5, sedangkan n(Q) = 4, jadi tidak mungkin.' + SUMBER)

# 8. Rumus fungsi dari dua nilai (2)
for a, b, x1, x2 in [(2, 3, 1, 4), (-3, 5, 0, 2)]:
    y1, y2 = a * x1 + b, a * x2 + b
    tambah(f'Fungsi linear f memenuhi f({mm(x1)}) = {mm(y1)} dan f({mm(x2)}) = {mm(y2)}. Rumus fungsi f adalah ...', f'f(x) = {lin(a, b)}', [f'f(x) = {lin(a, -b)}', f'f(x) = {lin(b, a)}', f'f(x) = {lin(a + 1, b)}'],
           f'Misal $f(x) = ax + b$.\n$a = \\frac{{{y2} - ({y1})}}{{{x2} - ({x1})}} = {a}$\n$b = {y1} - {a}({x1}) = {b}$\nJadi f(x) = {lin(a, b)}.' + SUMBER)

# 9. Domain dari pasangan berurutan (1) dan menyebut anggota kodomain bukan range (1)
tambah('Relasi dari P = {1, 2, 3, 4} ke Q = {a, b, c} dinyatakan oleh pasangan berurutan {(1, a), (2, a), (3, c), (4, c)}. Anggota Q yang termasuk kodomain tetapi bukan range adalah ...', 'b', ['a', 'c', '4'],
       'Kodomain = {a, b, c}. Range = anggota Q yang mendapat pasangan = {a, c}.\nAnggota kodomain yang bukan range adalah b.' + SUMBER)

# susun, sebar kunci
POS = [0, 1, 2, 3]; out = []
for i, (pr, kunci, peng, pemb) in enumerate(S):
    t = POS[i % 4]; pil = list(peng); pil.insert(t, kunci)
    out.append(dict(lama=None, prompt=pr, pilihan=pil, benar=t, pembahasan=pemb))
json.dump(out, open('docs/materi-tera/soal/mat8_relasi_fungsi.json', 'w'), ensure_ascii=False, indent=1)
print(len(out), 'soal')
