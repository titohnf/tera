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
    t = re.sub(r'[ \t]*=[ \t]*\$(?!=)([^$\n]+)\$', lambda m: ('\n$= ' + m.group(1) + '$') if len(m.group(1)) > 45 else m.group(0), t)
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


SIMBOL = re.compile(r'(<=|>=|\\le|\\ge|<|>|=)')
OPERASI = re.compile(r'(Tambah|Kurangi|Bagi|Kalikan|Buka|Kumpulkan|Sederhanakan|Pindahkan)')
LANGKAH = re.compile(r'^(jadi|dan|yaitu|sehingga|maka)? ?\$([^$\n]+)\$[.,;:]?$')


def _blok_langkah(t):
    """Langkah menyelesaikan pertidaksamaan (>=2 baris rumus berurutan) jadi satu blok aligned:
    simbol relasi sejajar, nama operasi ('Kurangi 3') di kolom kanan."""
    L = t.split('\n'); out = []; i = 0
    while i < len(L):
        m = LANGKAH.match(L[i])
        if not m or not SIMBOL.search(m.group(2)):
            out.append(L[i]); i += 1; continue
        # kumpulkan langkah: [label?] + rumus
        lab0 = None
        if out and out[-1].endswith(':') and '$' not in out[-1] and OPERASI.match(out[-1]):
            lab0 = out.pop()[:-1]
        langkah = [(lab0, m.group(2))]; j = i + 1
        while j < len(L):
            lab = None; k = j
            if k + 1 < len(L) and '$' not in L[k] and L[k].endswith(':') and len(L[k]) <= 48 and OPERASI.match(L[k]):
                lab = L[k][:-1]; k += 1
            mm = LANGKAH.match(L[k]) if k < len(L) else None
            if not mm or not SIMBOL.search(mm.group(2)): break
            langkah.append((lab, mm.group(2))); j = k + 1
        if len(langkah) < 2:
            out.append(L[i]); i += 1; continue
        baris = []
        for lab, rumus in langkah:
            a = SIMBOL.search(rumus)
            kiri, sisa = rumus[:a.start()].strip(), rumus[a.start():].strip()
            r = (kiri + ' &' + sisa).replace(r'\frac', r'\tfrac')
            if lab:
                tanda = r'\downarrow\ ' if baris else ''
                baris.append(r'&\ ' + tanda + r'\text{\small ' + lab.replace('%', r'\%') + '}')
            baris.append(r)
        out.append(r'$$\begin{aligned}' + r' \\ '.join(baris) + r'\end{aligned}$$')
        i = j
    return '\n'.join(out)


def _permisalan(t):
    """Satu permisalan satu baris: 'lebar = $l$, maka panjang = $l + 2$' dipecah sebelum 'maka'/'dan'."""
    def per_baris(b):
        if len(re.findall(r'= \$[^$]{1,14}\$', b)) < 2: return b
        return re.sub(r'(= \$[^$]{1,14}\$[,.]?)\s+(maka|dan|serta)\s', r'\1\n\2 ', b)
    return '\n'.join(per_baris(b) for b in t.split('\n'))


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
    t = _blok_langkah(t)
    t = _permisalan(t)
    return t + ('\n' + sep + ekor if sep else '')


def sejajar(teks):
    kepala, sep, ekor = teks.partition('[Sumber soal:')
    return _sejajarkan(kepala.strip()) + ('\n' + sep + ekor if sep else '')
