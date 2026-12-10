"""Bungkus ekspresi aljabar dalam teks biasa dengan $...$ (KaTeX). Dipakai bersama skrip penerap.
Konservatif: hanya urutan token 'matematis' (angka, satu huruf variabel, + − × ÷ = < > ≤ ≥ kurung) yang memuat
sedikitnya satu huruf variabel. Satuan ('20 m', '5 g') tidak dianggap variabel; URL, [gambar: …], [Sumber soal: …]
dan $…$ yang sudah ada dilindungi."""
import re

LINDUNG = re.compile(r'\$\$[\s\S]+?\$\$|\$[^$\n]+?\$|\[gambar:[^\]]*\]|\[Sumber soal:[^\]]*\]|\[pertanyaan\]|https?://\S+')
OP = set('+−×÷=<>≤≥-')
TOK_MATH = re.compile(r'^[\d.,a-z()+−×÷=<>≤≥½⅓⅔¼¾/\-]+$')


def _mathy(t):
    return bool(TOK_MATH.match(t)) and not re.search(r'[a-z]{2}', t) and not re.fullmatch(r'[.,]+', t)


def _adalah_var(t):
    return bool(re.search(r'[a-z]', t))


def _kaTeX(run):
    s = run
    s = re.sub(r'(\d+) (\d+)/(\d+)', r'\1\\frac{\2}{\3}', s)
    s = re.sub(r'(\d+)/(\d+)', r'\\frac{\1}{\2}', s)
    s = re.sub(r'(\d),(\d)', r'\1{,}\2', s)
    for ch, fr in (('½', '{1}{2}'), ('⅓', '{1}{3}'), ('⅔', '{2}{3}'), ('¼', '{1}{4}'), ('¾', '{3}{4}')):
        s = s.replace(ch, '\\frac' + fr)
    s = s.replace('−', '-').replace('×', r'\times ').replace('÷', r'\div ')
    s = s.replace('≤', r'\le ').replace('≥', r'\ge ')
    return '$' + re.sub(r'\s+', ' ', s).strip() + '$'


def konversi(teks):
    sim = []
    def simpan(m):
        sim.append(m.group(0)); return f'\x00{len(sim)-1}\x00'
    t = LINDUNG.sub(simpan, teks)
    hasil = []
    for baris in t.split('\n'):
        kata = baris.split(' ')
        out = []; i = 0
        while i < len(kata):
            k = kata[i]
            inti = k.rstrip('.,;:?!')
            if inti and _mathy(inti) and not re.search(r'\x00', k):
                # kumpulkan urutan token matematis
                j = i; run = []
                while j < len(kata):
                    kk = kata[j]; ik = kk.rstrip('.,;:?!')
                    if not ik or not _mathy(ik) or '\x00' in kk: break
                    if not run and j > 0 and re.fullmatch(r'[a-z]', ik) and (re.fullmatch(r'\d+(?:[.,]\d+)*|½', kata[j-1]) or (_mathy(kata[j-1]) and kata[j-1].endswith(')'))):
                        break  # satuan: '20 m', '5 g'
                    if run:
                        prev = run[-1]
                        if re.fullmatch(r'\d+(?:[.,]\d+)*|½', prev) and re.fullmatch(r'[a-z]', ik): break
                        if prev.endswith(')') and re.fullmatch(r'[a-z]', ik): break
                        if re.fullmatch(r'[a-z]', prev) and re.fullmatch(r'[\d.,½]+', ik): break
                    run.append(ik)
                    if kk != ik: j += 1; break  # tanda baca penutup: run berakhir di sini
                    j += 1
                awal = []; akhir = []
                while run and run[0] in OP and run[0] not in ('-', '−'): awal.append(run.pop(0))
                while run and run[-1] in OP: akhir.insert(0, run.pop())
                if any(_adalah_var(x) for x in run) and not (len(run) == 1 and re.fullmatch(r'[a-z]', run[0]) is None and False):
                    seq = ' '.join(run)
                    kt = ''
                    while seq.count(')') > seq.count('(') and seq.endswith(')'):
                        seq = seq[:-1]; kt += ')'
                    pre = ''
                    while seq.count('(') > seq.count(')') and seq.startswith('('):
                        seq = seq[1:]; pre += '('
                    if seq.count('(') == seq.count(')') and seq:
                        tail = kata[j - 1][len(kata[j - 1].rstrip('.,;:?!')):]
                        out.extend(awal); out.append(pre + _kaTeX(seq) + kt + tail)
                        if akhir: out.extend(akhir)
                        i = j; continue
                out.append(k); i += 1
            else:
                out.append(k); i += 1
        hasil.append(' '.join(out))
    t = '\n'.join(hasil)
    return re.sub(r'\x00(\d+)\x00', lambda m: sim[int(m.group(1))], t)


if __name__ == '__main__':
    import sys, json
    for s in sys.argv[1:]:
        print(s, '=>', konversi(s))
