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
    t = re.sub(r'[ \t]*=[ \t]*\$(?!=)([^$\n]+)\$', lambda m: '\n$= ' + m.group(1) + '$', t)
    def ganti(m):
        isi, tanda = m.group(1), m.group(2)
        if not REL.search(isi): return m.group(0)
        return '\n$' + isi + '$' + tanda + '\n'
    t = re.sub(r'\$([^$\n]+)\$([.,;:]?)', ganti, t)
    t = re.sub(r'[ \t]*\n[ \t]*', '\n', t)
    t = re.sub(r'\n{2,}', '\n', t).strip('\n')
    return re.sub(r'(?m)^(jadi|dan|maka|atau|sehingga|yaitu)\n', r'\1 ', t)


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
    return t + ('\n' + sep + ekor if sep else '')
