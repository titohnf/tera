"""Ilustrasi otomatis per kartu, disusun dari kata-kata di kartu itu sendiri (ikon dari ikon.py)."""
import re
from html import escape as e
from svg import W, WARNA, SIKLUS, svg, fig, _t, IKON
from ikon import ikon

def _teks(h): return re.sub(r'<[^>]+>', ' ', re.sub(r'<svg.*?</svg>', ' ', h, flags=re.S)).lower()

def istilah_ikon(teks, maks=4, terpakai=()):
    """Istilah berikon di teks: kata konkret lebih dulu daripada kata umum, urut kemunculan, tanpa ikon kembar."""
    t = teks.lower(); hit = []
    for k, n in IKON.items():
        m = re.search(r'(?<![a-z])' + re.escape(k) + r'(?![a-z])', t)
        if m and n not in terpakai: hit.append((m.start(), k, n))
    umum = {'input', 'output', 'proses', 'data', 'analisis', 'visual', 'olah', 'simpan', 'masukan', 'keluaran', 'belajar', 'model', 'penyimpanan'}
    hit.sort(key=lambda h: (h[1] in umum, h[0]))
    pilih = []
    for h in hit:
        if h[2] not in [x[2] for x in pilih]: pilih.append(h)
    return [(k, n) for _, k, n in sorted(pilih[:maks])]

def deret(items, label):
    """Ikon besar di lingkaran lembut dengan nama istilah. Tanpa kotak bersarang."""
    if len(items) > 3 and any(len(k) > 9 for k, _ in items): items = items[:3]
    n = len(items); w = (W - 8) / n; o = ''
    for i, (k, nm) in enumerate(items):
        f, st = WARNA[SIKLUS[i % 5]]; cx = 4 + i * w + w / 2
        o += f'<circle cx="{cx:.1f}" cy="40" r="34" fill="{f}"/>' + ikon(nm, cx, 40, 50)
        o += _t(cx, 90, k.capitalize() if len(k) > 3 else k.upper(), 14 if len(k) <= 9 else 13, True)
    return svg(o, 104, label)

def tangga(n, label):
    """Tangga menuju bendera: tiap anak tangga = satu tujuan belajar."""
    n = max(2, min(n, 5)); sw = (W - 70) / n; o = ''
    for i in range(n):
        f, s = WARNA[SIKLUS[i % 5]]; h = 22 + i * 17; x = 10 + i * sw; y = 108 - h
        o += f'<rect x="{x:.1f}" y="{y}" width="{sw - 4:.1f}" height="{h}" rx="6" fill="{f}" stroke="{s}" stroke-width="2"/>'
        o += f'<circle cx="{x + (sw - 4) / 2:.1f}" cy="{y + 14}" r="10" fill="#fff" stroke="{s}" stroke-width="2"/>' + _t(x + (sw - 4) / 2, y + 14, str(i + 1), 12, True)
    fx = 10 + n * sw - 2; fy = 108 - (22 + (n - 1) * 17)
    o += f'<line x1="{fx:.1f}" y1="{fy - 40}" x2="{fx:.1f}" y2="{fy}" stroke="#334155" stroke-width="3" stroke-linecap="round"/><path d="M{fx:.1f} {fy - 40} l30 9 l-30 9 z" fill="#d64545" stroke="#334155" stroke-width="2" stroke-linejoin="round"/>'
    return svg(o, 116, label)

def tanya(label):
    """Dua gelembung percakapan: pertanyaan dan jawaban."""
    o = '<rect x="30" y="8" width="170" height="40" rx="16" fill="#eadffb" stroke="#7c4dcc" stroke-width="2"/><path d="M60 48 l-8 14 l24 -14 z" fill="#eadffb" stroke="#7c4dcc" stroke-width="2" stroke-linejoin="round"/>'
    o += _t(115, 28, '?', 26, True, '#7c4dcc')
    o += '<rect x="120" y="58" width="170" height="40" rx="16" fill="#d9f3e3" stroke="#2e9e5b" stroke-width="2"/><path d="M262 98 l8 14 l-24 -14 z" fill="#d9f3e3" stroke="#2e9e5b" stroke-width="2" stroke-linejoin="round"/>'
    o += '<path d="M185 78 l10 10 l22 -24" fill="none" stroke="#2e9e5b" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>'
    return svg(o, 118, label)

def adegan(jenis, html_isi, n=3, topik_ikon=()):
    ik = istilah_ikon(_teks(html_isi)) or [(k, nm) for k, nm in topik_ikon][:3]
    if jenis == 'tujuan': return fig(tangga(n, 'Tangga tujuan belajar'))
    if jenis == 'cek': return fig(tanya('Pertanyaan dan jawaban'))
    if ik: return fig(deret(ik, 'Istilah pada bagian ini'))
    return ''
