# Pemeriksa kode INDEPENDEN soal Relasi dan Fungsi: membaca JSON jadi, menguraikan angka dari kalimat soal (regex), menghitung ulang, lalu membandingkan dengan kunci.
# Lulus bila tiap soal tercakup tepat satu aturan, tepat satu pilihan sama dengan hasil hitung, dan itu kuncinya.
import json, re
from math import factorial
S = json.load(open('docs/materi-tera/soal/mat8_relasi_fungsi.json'))
def bil(t): return int(t.replace('−', '-'))
def tok(t):
    t = t.strip(); return bil(t) if re.fullmatch(r'−?\d+', t) else t
def himp(t): return [tok(x) for x in t.strip('{}').split(',')]
def pasangan(t): return [(tok(a), tok(b)) for a, b in re.findall(r'\(([^,()]+), ([^()]+)\)', t)]
def fmt(xs): return '{' + ', '.join(str(x).replace('-', '−') for x in xs) + '}'
def fn(a, b): return lambda x: a * x + b
def lin(t):
    m = re.fullmatch(r'(−?\d*)x(?: ([+−]) (\d+))?', t.strip()); a = m.group(1)
    a = 1 if a == '' else -1 if a == '−' else bil(a); b = 0 if not m.group(2) else (int(m.group(3)) if m.group(2) == '+' else -int(m.group(3)))
    return a, b
REL = {'faktor dari': lambda a, b: b % a == 0, 'kurang dari': lambda a, b: a < b, 'dua kali dari': lambda a, b: a == 2 * b}
def hitung(p):
    m = re.match(r'Relasi dari A = (\{.*?\}) ke B = (\{.*?\}) dinyatakan oleh pasangan berurutan (\{.*\})\. Range relasi', p)
    if m: return fmt(sorted(set(b for _, b in pasangan(m.group(3))), key=lambda v: himp(m.group(2)).index(v)))
    m = re.match(r'Relasi dari A = (\{.*?\}) ke B = (\{.*?\}) dinyatakan oleh pasangan berurutan (\{.*\})\. Pernyataan', p)
    if m:
        A = himp(m.group(1)); P = pasangan(m.group(3)); jml = {a: sum(1 for x, _ in P if x == a) for a in A}
        if all(v == 1 for v in jml.values()): return 'Fungsi, karena setiap anggota A berpasangan dengan tepat satu anggota B'
        a2 = [a for a in A if jml[a] > 1]
        if a2: return f'Bukan fungsi, karena anggota {a2[0]} berpasangan dengan dua anggota B'
        return f'Bukan fungsi, karena anggota {[a for a in A if jml[a] == 0][0]} tidak berpasangan dengan anggota B mana pun'
    m = re.match(r'Relasi “(.+?)” dari A = (\{.*?\}) ke B = (\{.*?\})\. Banyak', p)
    if m: return str(sum(1 for a in himp(m.group(2)) for b in himp(m.group(3)) if REL[m.group(1)](a, b)))
    m = re.match(r'Fungsi f ditentukan oleh f\(x\) = (.+?)\. Nilai f\((.+?)\) adalah', p)
    if m: a, b = lin(m.group(1)); return str(fn(a, b)(bil(m.group(2)))).replace('-', '−')
    m = re.match(r'Fungsi f\(x\) = (.+?) dengan domain (\{.*?\})\. Range', p)
    if m: a, b = lin(m.group(1)); return fmt([fn(a, b)(x) for x in himp(m.group(2))])
    m = re.match(r'Fungsi f\(x\) = (.+?)\. Jika f\(p\) = (.+?), nilai p', p)
    if m:
        a, b = lin(m.group(1)); c = bil(m.group(2)); assert (c - b) % a == 0; return str((c - b) // a).replace('-', '−')
    m = re.match(r'Himpunan A dan B masing-masing memiliki (\d+) anggota', p)
    if m: return str(factorial(int(m.group(1))))
    if p.startswith('Fungsi dari P = {1, 2, 3, 4, 5} ke Q = {a, b, c, d}'): return 'banyak anggota P dan Q berbeda'
    m = re.match(r'Fungsi linear f memenuhi f\((.+?)\) = (.+?) dan f\((.+?)\) = (.+?)\. Rumus', p)
    if m:
        x1, y1, x2, y2 = (bil(m.group(i)) for i in (1, 2, 3, 4)); a = (y2 - y1) // (x2 - x1); b = y1 - a * x1
        return 'f(x) = ' + (('' if a == 1 else '−' if a == -1 else str(a).replace('-', '−')) + 'x' + ('' if b == 0 else f' + {b}' if b > 0 else f' − {-b}'))
    m = re.match(r'Relasi dari P = \{1, 2, 3, 4\} ke Q = \{a, b, c\} dinyatakan oleh pasangan berurutan (\{.*?\})\. Anggota Q', p)
    if m: Q = ['a', 'b', 'c']; pk = set(b for _, b in pasangan(m.group(1))); return [q for q in Q if q not in pk][0]
    return None
gagal = 0; tak = 0
for i, s in enumerate(S, 1):
    h = hitung(s['prompt'])
    if h is None: tak += 1; print('TAK TERCAKUP', i, s['prompt'][:70]); continue
    cocok = [k for k, x in enumerate(s['pilihan']) if x == h]
    if cocok != [s['benar']]: gagal += 1; print('GAGAL', i, 'hitung =', h, '| kunci =', s['pilihan'][s['benar']], '| cocok', cocok)
    if len(set(s['pilihan'])) != 4: gagal += 1; print('PILIHAN KEMBAR', i)
from collections import Counter
print('sebaran kunci', sorted(Counter(s['benar'] for s in S).items()))
print(('LULUS ' if not gagal and not tak else 'GAGAL ') + f'{len(S)} soal, {gagal} gagal, {tak} tak tercakup')
