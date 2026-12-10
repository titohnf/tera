"""Pembahasan agar mudah dibaca di HP: tiap kalimat satu baris; rantai persamaan ($a = b = c$) dipecah per '='."""
import re

def _pecah_rantai(m):
    isi = m.group(1)
    bagian = re.split(r'\s=\s', isi)
    if len(bagian) < 3 or len(isi) < 28:
        return m.group(0)
    return '$' + bagian[0] + '$' + ''.join('\n$= ' + b + '$' for b in bagian[1:])

REL = re.compile(r'=|<|>|\\le|\\ge')

def _persamaan_sendiri(t):
    """Tiap persamaan/pertidaksamaan ($...$ berisi = < > ≤ ≥) satu baris sendiri, terpisah dari teksnya."""
    # "Volume =" + $4 \\times ...$ : tanda '=' di ujung teks ikut ke baris persamaan
    # permisalan pendek ('lebar = $l$', 'panjang = $l + 2$') tetap sebaris dengan teksnya
    t = re.sub(r'[ \t]*=[ \t]*\$(?!=)([^$\n]+)\$', lambda m: ('\n$= ' + m.group(1) + '$') if len(m.group(1)) > 14 else m.group(0), t)
    def ganti(m):
        isi, tanda = m.group(1), m.group(2)
        if not REL.search(isi): return m.group(0)
        return '\n$' + isi + '$' + tanda + '\n'
    t = re.sub(r'\$([^$\n]+)\$([.,;:]?)', ganti, t)
    t = re.sub(r'[ \t]*\n[ \t]*', '\n', t)
    t = re.sub(r'\n{2,}', '\n', t).strip('\n')
    return re.sub(r'(?m)^(jadi|dan|maka|atau|sehingga|yaitu)\n', r'\1 ', t)


def _sejajarkan(t):
    """Rantai langkah ('label' lalu >=2 baris '$= ...$') jadi satu blok aligned: tanda '=' rata."""
    baris = t.split('\n'); out = []; i = 0
    while i < len(baris):
        j = i
        while j < len(baris) and re.fullmatch(r'\$= [^$]+\$[.,]?', baris[j]): j += 1
        if j - i >= 2:
            isi = [re.fullmatch(r'\$= ([^$]+)\$[.,]?', b).group(1) for b in baris[i:j]]
            label = None
            if out and '$' not in out[-1] and len(out[-1]) < 30 and not out[-1].endswith(':'):
                label = out.pop()
            kepala = (r'\text{' + label + '} ' if label else '') + '&= ' + isi[0]
            rest = ''.join(r' \\ &= ' + x for x in isi[1:])
            out.append(r'$$\begin{aligned}' + kepala + rest + r'\end{aligned}$$')
            i = j
        else:
            out.append(baris[i]); i += 1
    return '\n'.join(out)


def rapikan(teks):
    if not teks: return teks
    kepala, sep, ekor = teks.partition('[Sumber soal:')
    sim = []
    def simpan(m):
        sim.append(m.group(0)); return f'\x00{len(sim)-1}\x00'
    t = re.sub(r'\$[^$\n]+\$', simpan, kepala)
    t = re.sub(r'(?<=[.?!])[ \t]+(?=[A-Z“"\x00])', '\n', t.strip())
    t = re.sub(r'\x00(\d+)\x00', lambda m: sim[int(m.group(1))], t)
    t = re.sub(r'\$([^$\n]+)\$', _pecah_rantai, t)
    t = _persamaan_sendiri(t)
    t = '\n'.join(l.strip() for l in t.split('\n')).strip()
    t = _sejajarkan(t)
    return t + ('\n' + sep + ekor if sep else '')


def sejajar(teks):
    kepala, sep, ekor = teks.partition('[Sumber soal:')
    return _sejajarkan(kepala.strip()) + ('\n' + sep + ekor if sep else '')
