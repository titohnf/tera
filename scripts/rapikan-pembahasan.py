"""Pembahasan agar mudah dibaca di HP: tiap kalimat satu baris; rantai persamaan ($a = b = c$) dipecah per '='."""
import re

def _pecah_rantai(m):
    isi = m.group(1)
    bagian = re.split(r'\s=\s', isi)
    if len(bagian) < 3 or len(isi) < 28:
        return m.group(0)
    return '$' + bagian[0] + '$' + ''.join('\n$= ' + b + '$' for b in bagian[1:])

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
    return t + ('\n' + sep + ekor if sep else '')
