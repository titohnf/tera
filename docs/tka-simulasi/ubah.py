# Mengubah satu berkas mentah simulasi menjadi teks terstruktur (rumus gambar -> LaTeX dari atribut data-latex).
#   python3 docs/tka-simulasi/ubah.py mentah/simulasi2-sma-wajib-7.json   -> cetak ringkas bacaan
import json, re, sys, html as H
from html.parser import HTMLParser
def rumus(x): return '$' + re.sub(r'\s+', ' ', x).strip() + '$'
class P(HTMLParser):
    def __init__(s): super().__init__(); s.out = []; s.imgs = []
    def handle_starttag(s, t, a):
        a = dict(a)
        if t == 'img':
            if a.get('data-latex'): s.out.append(rumus(a['data-latex']))
            else: s.imgs.append(a['src']); s.out.append('[G:%s]' % a['src'].split('/')[-1])
        elif t in ('p', 'br', 'li', 'tr', 'div'): s.out.append('\n')
        elif t == 'td': s.out.append(' | ')
        elif t in ('sup',): s.out.append('^')
        elif t in ('sub',): s.out.append('_')
    def handle_data(s, d): s.out.append(d)
def teks(h):
    p = P(); p.feed(h); t = H.unescape(''.join(p.out)).replace('\xa0', ' ')
    t = re.sub(r'[ \t]+', ' ', t); t = re.sub(r' *\n *', '\n', t); return re.sub(r'\n{3,}', '\n\n', t).strip()
def pecah(s):
    """-> (kiri, kanan, opsi[html], jenis, jumlah input)"""
    h = s['html']
    kiri = re.search(r'cont-soal[^>]*>(.*?)</div></div><div class="col-lg-6 isi-soal', h, re.S)
    kanan_i = h.find('isi-soal'); kanan = h[kanan_i:]
    tb = kanan.find('<table class="table"')
    return (kiri.group(1) if kiri else ''), (kanan[:tb] if tb > 0 else kanan), (kanan[tb:] if tb > 0 else '')
if __name__ == '__main__':
    d = json.load(open(sys.argv[1])); print('#', d['judul'], len(d['soal']))
    for s in d['soal']:
        kiri, kanan, tab = pecah(s)
        ins = [i.split('|')[1] for i in s['inputs']]
        print('\n== %d [%s x%d]' % (s['no'], 'cb' if 'checkbox' in ins else 'rb', len(ins)))
        if kiri.strip(): print('[TEKS]', teks(kiri))
        print('[TANYA]', teks('<div' + kanan.split('>', 1)[1] if '>' in kanan else kanan))
        for r in re.findall(r'<tr>(.*?)</tr>', tab, re.S):
            print('  -', teks(r).replace('\n', ' '))
