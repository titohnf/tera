"""Pustaka ikon vektor yang DIGAMBAR (bukan emoji), gaya datar konsisten. Kotak rancang 64x64; dipakai lewat ikon(nama, x, y, ukuran)."""
S = 'stroke="#334155" stroke-width="2.5" stroke-linejoin="round" stroke-linecap="round"'
def _r(x, y, w, h, fill, r=4, extra=''): return f'<rect x="{x}" y="{y}" width="{w}" height="{h}" rx="{r}" fill="{fill}" {S} {extra}/>'
def _c(x, y, r, fill): return f'<circle cx="{x}" cy="{y}" r="{r}" fill="{fill}" {S}/>'
def _l(x1, y1, x2, y2, col='#334155', w=2.5): return f'<line x1="{x1}" y1="{y1}" x2="{x2}" y2="{y2}" stroke="{col}" stroke-width="{w}" stroke-linecap="round"/>'

def _monitor(): return _r(5, 7, 54, 36, '#cfe0ff', 5) + _r(10, 12, 44, 26, '#ffffff', 2) + _l(16, 20, 34, 20, '#93b4f5', 3) + _l(16, 27, 28, 27, '#93b4f5', 3) + _r(27, 43, 10, 7, '#cbd5e1', 1) + _r(18, 50, 28, 6, '#94a3b8', 3)
def _keyboard():
    o = _r(3, 20, 58, 26, '#e2e8f0', 6)
    for ry, n in ((25, 8), (32, 8), (39, 6)):
        for i in range(n): o += f'<rect x="{8 + i * 6.2 + (3 if ry == 32 else 0)}" y="{ry}" width="4.4" height="4.4" rx="1" fill="#94a3b8"/>'
    return o
def _mouse(): return _r(19, 7, 26, 50, '#fde0e0', 13) + _l(32, 7, 32, 28) + _l(19, 28, 45, 28) + _r(29, 13, 6, 10, '#ffffff', 3)
def _cpu():
    o = ''.join(_l(x, 6, x, 14) + _l(x, 50, x, 58) + _l(6, x, 14, x) + _l(50, x, 58, x) for x in (22, 32, 42))
    return o + _r(14, 14, 36, 36, '#bbf7d0', 6) + _r(23, 23, 18, 18, '#ffffff', 3) + f'<circle cx="32" cy="32" r="3.5" fill="#16a34a"/>'
def _tower(): return _r(16, 4, 32, 56, '#e0e7ff', 5) + _r(21, 11, 22, 4, '#ffffff', 1) + _r(21, 19, 22, 4, '#ffffff', 1) + _c(32, 46, 5, '#bbf7d0') + _l(23, 55, 41, 55, '#94a3b8', 3)
def _ssd(): return _r(5, 16, 54, 32, '#fef3c7', 6) + _r(10, 22, 26, 20, '#ffffff', 3) + _l(14, 28, 31, 28, '#d49a00', 3) + _l(14, 35, 26, 35, '#d49a00', 3) + _c(48, 32, 5, '#e2e8f0') + _l(50, 48, 50, 54) + _l(42, 48, 42, 54)
def _printer(): return _r(14, 6, 36, 20, '#ffffff', 2) + _r(4, 24, 56, 24, '#e2e8f0', 6) + _r(14, 40, 36, 18, '#ffffff', 2) + _l(20, 47, 44, 47, '#94a3b8', 2.5) + _l(20, 52, 38, 52, '#94a3b8', 2.5) + _c(50, 31, 2.5, '#16a34a')
def _speaker(): return _r(14, 5, 36, 54, '#ede9fe', 7) + _c(32, 40, 11, '#ddd6fe') + _c(32, 40, 4, '#7c4dcc') + _c(32, 19, 5, '#ddd6fe')
def _mic(): return _r(23, 5, 18, 30, '#fecaca', 9) + f'<path d="M15 28 v4 a17 17 0 0 0 34 0 v-4" fill="none" {S}/>' + _l(32, 49, 32, 57) + _l(23, 57, 41, 57) + _l(23, 15, 41, 15, '#ffffff', 2) + _l(23, 21, 41, 21, '#ffffff', 2)
def _person(): return _c(32, 17, 10, '#fed7aa') + f'<path d="M12 58 v-6 a20 14 0 0 1 40 0 v6 z" fill="#93c5fd" {S}/>' + _l(27, 14, 27, 14.1, '#334155', 3.5) + _l(37, 14, 37, 14.1, '#334155', 3.5) + f'<path d="M27 22 q5 4 10 0" fill="none" {S}/>'
def _app(): return _r(5, 8, 54, 46, '#ffffff', 6) + f'<path d="M5 18 h54 v-5 a5 5 0 0 0 -5 -5 h-44 a5 5 0 0 0 -5 5 z" fill="#93c5fd" {S}/>' + ''.join(_c(x, 13, 1.8, '#ffffff') for x in (12, 18, 24)) + _r(12, 26, 14, 12, '#fde68a', 3) + _r(31, 26, 14, 12, '#a7f3d0', 3) + _r(12, 42, 14, 7, '#fecaca', 2) + _r(31, 42, 21, 7, '#ddd6fe', 2)
def _laptop(): return _r(10, 10, 44, 30, '#cfe0ff', 4) + _r(14, 14, 36, 22, '#ffffff', 2) + f'<path d="M3 46 h58 l-5 8 h-48 z" fill="#e2e8f0" {S}/>'
def _gear():
    import math
    o = ''
    for i in range(8):
        a = i * 45; o += f'<rect x="28" y="2" width="8" height="12" rx="2" fill="#94a3b8" {S} transform="rotate({a} 32 32)"/>'
    return o + _c(32, 32, 18, '#e2e8f0') + _c(32, 32, 7, '#ffffff')
def _flashdisk(): return _r(8, 22, 34, 20, '#fed7aa', 4) + _r(42, 26, 14, 12, '#cbd5e1', 2) + _c(20, 32, 3.5, '#ffffff') + _l(48, 30, 52, 30, '#334155', 2) + _l(48, 34, 52, 34, '#334155', 2)
def _folder(): return f'<path d="M5 18 a4 4 0 0 1 4 -4 h14 l6 7 h26 a4 4 0 0 1 4 4 v26 a4 4 0 0 1 -4 4 h-46 a4 4 0 0 1 -4 -4 z" fill="#fde68a" {S}/>'
def _db(): return f'<ellipse cx="32" cy="14" rx="22" ry="8" fill="#bfdbfe" {S}/><path d="M10 14 v36 a22 8 0 0 0 44 0 v-36" fill="#dbeafe" {S}/><path d="M10 28 a22 8 0 0 0 44 0 M10 40 a22 8 0 0 0 44 0" fill="none" {S}/>'
def _router(): return _r(6, 34, 52, 18, '#e0e7ff', 5) + _c(16, 43, 2.5, '#16a34a') + _c(26, 43, 2.5, '#16a34a') + _l(46, 34, 46, 12) + _l(18, 34, 12, 14) + f'<path d="M22 22 a14 14 0 0 1 14 -10" fill="none" stroke="#3b6fd8" stroke-width="2.5" stroke-linecap="round"/>'
def _lock(): return f'<path d="M20 28 v-8 a12 12 0 0 1 24 0 v8" fill="none" {S}/>' + _r(14, 28, 36, 28, '#fde68a', 6) + _c(32, 40, 4, '#334155') + _l(32, 44, 32, 50)
def _shield(): return f'<path d="M32 5 L54 13 v18 c0 13 -9 22 -22 28 c-13 -6 -22 -15 -22 -28 v-18 z" fill="#bbf7d0" {S}/>' + f'<path d="M21 31 l8 8 14 -16" fill="none" stroke="#16a34a" stroke-width="4.5" stroke-linecap="round" stroke-linejoin="round"/>'
def _chart(): return _r(8, 34, 10, 22, '#93c5fd', 2) + _r(24, 20, 10, 36, '#86efac', 2) + _r(40, 8, 10, 48, '#fde68a', 2) + _l(4, 58, 60, 58)
def _bulb(): return _c(32, 26, 18, '#fde68a') + _r(25, 44, 14, 10, '#e2e8f0', 3) + _l(26, 59, 38, 59) + f'<path d="M26 28 q6 -8 12 0 q-3 6 -6 6" fill="none" {S}/>'
def _cloud(): return f'<path d="M18 46 a12 12 0 0 1 -1 -24 a16 16 0 0 1 30 4 a10 10 0 0 1 -1 20 z" fill="#dbeafe" {S}/>'
def _file(): return f'<path d="M14 5 h26 l12 12 v40 a3 3 0 0 1 -3 3 h-35 a3 3 0 0 1 -3 -3 v-49 a3 3 0 0 1 3 -3 z" fill="#ffffff" {S}/>' + f'<path d="M40 5 v12 h12" fill="#e2e8f0" {S}/>' + _l(20, 28, 44, 28, '#94a3b8') + _l(20, 36, 44, 36, '#94a3b8') + _l(20, 44, 34, 44, '#94a3b8')


def _code(): return _r(4, 10, 56, 44, '#0f172a', 7) + f'<path d="M22 24 l-9 8 l9 8 M42 24 l9 8 l-9 8" fill="none" stroke="#7dd3fc" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>' + _l(35, 22, 29, 42, '#fbbf24', 3.5)
def _robot(): return _l(32, 6, 32, 14) + _c(32, 6, 3, '#fecaca') + _r(10, 14, 44, 34, '#dbeafe', 9) + _c(23, 30, 6, '#ffffff') + _c(41, 30, 6, '#ffffff') + _c(23, 30, 2.5, '#334155') + _c(41, 30, 2.5, '#334155') + _l(24, 41, 40, 41) + _r(18, 50, 28, 9, '#bfdbfe', 3) + _r(2, 26, 6, 12, '#bfdbfe', 2) + _r(56, 26, 6, 12, '#bfdbfe', 2)
def _globe(): return _c(32, 32, 26, '#bfdbfe') + f'<path d="M32 6 c-12 10 -12 42 0 52 c12 -10 12 -42 0 -52 M6 32 h52 M10 20 h44 M10 44 h44" fill="none" {S}/>'
def _binary(): return _r(4, 8, 56, 48, '#e0f2fe', 7) + ''.join(f'<text x="{x}" y="{y}" font-size="11" font-weight="700" font-family="monospace" fill="#0369a1">{t}</text>' for x, y, t in ((10, 26, '1 0 1'), (10, 44, '0 1 1'), (38, 26, '0 1'), (38, 44, '1 0')))
def _tree(): return _l(32, 20, 14, 44) + _l(32, 20, 50, 44) + _l(32, 20, 32, 44) + _r(20, 4, 24, 16, '#fde68a', 5) + _r(2, 44, 22, 14, '#bbf7d0', 4) + _r(21, 44, 22, 14, '#bbf7d0', 4) + _r(40, 44, 22, 14, '#bbf7d0', 4)
def _flow(): return _r(20, 3, 24, 14, '#bbf7d0', 7) + _l(32, 17, 32, 24) + f'<path d="M32 24 l16 12 l-16 12 l-16 -12 z" fill="#fde68a" {S}/>' + _l(32, 48, 32, 53) + _r(18, 53, 28, 9, '#dbeafe', 3)
def _chat(): return f'<path d="M8 10 h40 a5 5 0 0 1 5 5 v22 a5 5 0 0 1 -5 5 h-22 l-10 9 v-9 h-8 a5 5 0 0 1 -5 -5 v-22 a5 5 0 0 1 5 -5 z" fill="#ddd6fe" {S}/>' + ''.join(_c(x, 26, 2.8, '#334155') for x in (19, 29, 39))
def _book(): return f'<path d="M6 12 q13 -4 26 4 q13 -8 26 -4 v38 q-13 -4 -26 4 q-13 -8 -26 -4 z" fill="#fef3c7" {S}/>' + _l(32, 16, 32, 54)
def _lens(): return _c(27, 27, 18, '#e0f2fe') + _l(40, 40, 57, 57, '#334155', 6) + f'<path d="M17 26 a11 11 0 0 1 10 -10" fill="none" stroke="#ffffff" stroke-width="3" stroke-linecap="round"/>'
def _cart(): return f'<path d="M4 8 h8 l6 30 h32 l5 -22 h-40" fill="#fde68a" {S}/>' + _c(24, 49, 5, '#e2e8f0') + _c(44, 49, 5, '#e2e8f0')
def _team(): return _c(20, 20, 9, '#fed7aa') + f'<path d="M4 54 v-4 a16 12 0 0 1 32 0 v4 z" fill="#93c5fd" {S}/>' + _c(44, 24, 8, '#fecaca') + f'<path d="M30 54 v-3 a14 11 0 0 1 28 0 v3 z" fill="#a7f3d0" {S}/>'
def _rocket(): return f'<path d="M32 4 c12 8 14 24 10 38 h-20 c-4 -14 -2 -30 10 -38 z" fill="#e0e7ff" {S}/>' + _c(32, 24, 6, '#bfdbfe') + f'<path d="M22 36 l-10 12 l12 -2 z M42 36 l10 12 l-12 -2 z" fill="#fecaca" {S}/><path d="M28 46 l4 12 l4 -12" fill="#fde68a" {S}/>'
def _wifi(): return f'<path d="M6 24 a36 36 0 0 1 52 0 M14 33 a24 24 0 0 1 36 0 M22 42 a12 12 0 0 1 20 0" fill="none" stroke="#3b6fd8" stroke-width="4.5" stroke-linecap="round"/>' + _c(32, 52, 4.5, '#3b6fd8')
def _phone(): return _r(18, 3, 28, 58, '#e2e8f0', 6) + _r(22, 10, 20, 38, '#ffffff', 2) + _c(32, 54, 2.5, '#94a3b8')
def _heart(): return f'<path d="M32 56 C6 38 6 14 20 12 c7 -1 11 4 12 8 c1 -4 5 -9 12 -8 c14 2 14 26 -12 44 z" fill="#fecaca" {S}/>'
def _bug(): return _c(32, 36, 16, '#bbf7d0') + _c(32, 16, 8, '#bbf7d0') + _l(16, 30, 4, 24) + _l(16, 42, 4, 48) + _l(48, 30, 60, 24) + _l(48, 42, 60, 48) + _l(32, 22, 32, 52, '#334155', 2)
def _pencil(): return f'<path d="M8 56 l4 -14 l30 -30 l10 10 l-30 30 z" fill="#fde68a" {S}/>' + f'<path d="M42 12 l10 10 l6 -6 a4 4 0 0 0 0 -6 l-4 -4 a4 4 0 0 0 -6 0 z" fill="#fecaca" {S}/>'

PETA = {k[1:]: v for k, v in list(globals().items()) if k.startswith('_') and callable(v) and k not in ('_r', '_c', '_l')}
def ikon(nama, x, y, ukuran=48):
    k = ukuran / 64
    return f'<g transform="translate({x - ukuran / 2:.1f} {y - ukuran / 2:.1f}) scale({k:.3f})">{PETA[nama]()}</g>'
