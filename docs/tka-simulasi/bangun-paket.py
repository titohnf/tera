# Menyusun butir impor dari satu paket mentah Simulasi TKA + kunci buatan Claude.
#   python3 docs/tka-simulasi/bangun-paket.py sma-wajib-7
# Rumus (gambar ber-data-latex) -> LaTeX $...$; gambar lain -> [gambar: @@berkas@@] (diunggah terpisah).
import json, re, sys, os, html as H
from html.parser import HTMLParser
os.chdir(os.path.dirname(os.path.abspath(__file__)))
slug = sys.argv[1]; dirp = f'paket/{slug}/'
data = json.load(open(f'mentah/simulasi2-{slug}.json')); K = json.load(open(dirp + 'kunci.json'))
dipakai = set()
class P(HTMLParser):
    def __init__(s): super().__init__(); s.o = []; s.td = 0; s.tb = 0
    def handle_starttag(s, t, a):
        a = dict(a)
        if t == 'table': s.tb += 1
        if t == 'img':
            if a.get('data-latex') and not a['data-latex'].startswith('&quot;') and '"' not in a['data-latex'][:1]:
                s.o.append('$' + re.sub(r'\s+', ' ', H.unescape(a['data-latex'])).strip() + '$')
            else:
                f = a['src'].split('/')[-1]
                if not os.path.exists('gambar/' + f): return   # rusak di sumber
                dipakai.add(f); s.o.append(f'[gambar: @@{f}@@]')
        elif t in ('p', 'br', 'li', 'div', 'ul', 'ol', 'tr'): s.o.append(' ' if s.td else '\n')  # di dalam sel tabel: satu baris
        elif t in ('td', 'th'): s.td += 1; s.o.append(' | ')
        elif t == 'sup': s.o.append('^')
        elif t == 'sub': s.o.append('_')
    def handle_endtag(s, t):
        if t in ('td', 'th') and s.td: s.td -= 1
        if t == 'table' and s.tb: s.tb -= 1
    def handle_data(s, d):
        if s.tb and not s.td and not d.strip(): return   # spasi antar-tag tabel
        s.o.append(re.sub(r'\s+', ' ', d) if s.td else d)
def teks(h):
    p = P(); p.feed(h); t = H.unescape(''.join(p.o)).replace('\xa0', ' ')
    t = re.sub(r'[ \t]+', ' ', t); t = re.sub(r' *\n *', '\n', t)
    t = re.sub(r'\n\| ?\n', ' | ', t); t = re.sub(r'(?m)^\| ', '', t); t = re.sub(r'\n{3,}', '\n\n', t)
    return re.sub(r'(?m)\s*\|\s*$', '', t).strip()
def pecah(h):
    kiri = re.search(r'cont-soal[^>]*>(.*?)</div></div><div class="col-lg-6 isi-soal', h, re.S)
    i = h.find('isi-soal'); kanan = h[i:]; kanan = kanan[kanan.find('>') + 1:]
    fi = kanan.find('<input'); tb = kanan.rfind('<table', 0, fi) if fi > 0 else kanan.find('<table')  # tabel jawaban = yang memuat input pertama; tabel data tetap di soal
    return (kiri.group(1) if kiri else ''), (kanan[:tb] if tb >= 0 else kanan), (kanan[tb:] if tb >= 0 else '')
butir = []; tinjau = []; lewati = K.get('lewati', {})
for s in data['soal']:
    n = str(s['no'])
    if n in lewati: continue
    kiri, kanan, tab = pecah(s['html'])
    ins = [i.split('|')[1] for i in s['inputs']]
    baris = re.findall(r'<tr[^>]*>(.*?)</tr>', tab, re.S)
    grid = bool(baris) and 'name="pkk_' in tab
    stem_k = teks(kiri); stem_t = teks(kanan)
    prompt = ((stem_k + '\n\n[pertanyaan]\n\n' + stem_t) if stem_k else stem_t).strip()
    if s.get('asal'): prompt = '(Program keahlian: ' + s['asal'] + ')\n\n' + prompt
    jawab, periksa, alasan = K['kunci'][n]
    if grid:
        pern = []
        for r in baris[1:]:
            cel = re.findall(r'<td[^>]*>(.*?)</td>', r, re.S); pern.append(teks(cel[1]))
        hc = re.findall(r'<td[^>]*>(.*?)</td>', baris[0], re.S); lab = [teks(c) for c in hc[2:]] if len(hc) > 4 else [teks(hc[-2]), teks(hc[-1])]
        assert len(pern) == len(jawab), (n, pern)
        if len(lab) > 2:   # kisi tiga kolom atau lebih: tiap baris jadi satu soal pilihan ganda (kunci = indeks kolom)
            for i3, (pr, j3) in enumerate(zip(pern, jawab)):
                p3 = prompt + '\n\nPilihlah satu jawaban yang tepat untuk pernyataan berikut:\n' + pr
                e3 = alasan + (' [Kunci buatan Claude; PERIKSA.]' if periksa else ' [Kunci buatan Claude.]')
                butir.append({'type': 'mcq_single', 'prompt': p3, 'options': {'choices': lab}, 'correct_answer': lab[j3], 'weight': 1, 'sumber_pembuatan': 'manual', 'status_verifikasi': 'draf', 'explanation': e3, '_no': s['no']})
                tinjau.append((f"{s['no']}.{i3 + 1}", 'mcq_single', lab[j3], alasan, periksa))
            continue
        tipe = 'statement_grid'; opt = {'statements': pern, 'answer_labels': lab, 'statement_label': 'Pernyataan'}
        benar = {'answers': jawab, 'grading_mode': 'proportional'}; jw = [lab[0] if a else lab[1] for a in jawab]
    else:
        pil = []
        for r in baris:
            cel = re.findall(r'<td[^>]*>(.*?)</td>', r, re.S)
            if cel: pil.append(teks(cel[-1]))
        for i2 in range(len(pil)):  # pilihan kembar di sumber: bedakan agar tetap utuh
            if pil[i2] in pil[:i2]: pil[i2] += ' (pilihan kembar di sumber)'
        assert len(pil) >= 3 and len(set(pil)) == len(pil), (n, pil)
        opt = {'choices': pil}
        if isinstance(jawab, list): tipe = 'mcq_multi'; benar = [pil[j] for j in jawab]; jw = benar
        else: tipe = 'mcq_single'; benar = pil[jawab]; jw = benar
    expl = alasan + (' [Kunci buatan Claude; PERIKSA.]' if periksa else ' [Kunci buatan Claude.]')
    butir.append({'type': tipe, 'prompt': prompt, 'options': opt, 'correct_answer': benar, 'weight': 1, 'sumber_pembuatan': 'manual', 'status_verifikasi': 'draf', 'explanation': expl, '_no': s['no']})
    tinjau.append((s['no'], tipe, jw, alasan, periksa))
json.dump(sorted(dipakai), open(dirp + 'gambar-dipakai.json', 'w'), indent=1)
json.dump({'format': 'tera/butir-impor@1', 'catatan': K['judul'] + '. Soal contoh resmi Simulasi TKA Pusmendik; kunci buatan Claude, perlu ditinjau guru.', 'butir': [{k: v for k, v in b.items() if k != '_no'} for b in butir]}, open(dirp + 'butir-impor.json', 'w'), ensure_ascii=False, indent=1)
md = ['# Tinjauan kunci: ' + K['judul'], '', 'Kunci dibuat Claude (situs sumber tidak menampilkan kunci). Tinjau yang bertanda **PERIKSA**.', '', '| No | Jenis | Kunci | Alasan | |', '|---|---|---|---|---|']
for no, t, j, a, p in sorted(tinjau, key=lambda x: (not x[4], str(x[0]))):
    md.append(f"| {no} | {t} | {', '.join(map(str, j)) if isinstance(j, list) else j} | {a.replace('|', '/')} | {'**PERIKSA**' if p else ''} |")
for no, a in lewati.items(): md.append(f'| {no} | dilewati | | {a} | |')
open(dirp + 'tinjauan-kunci.md', 'w').write('\n'.join(md) + '\n')
print('butir', len(butir), 'periksa', sum(1 for x in tinjau if x[4]), 'gambar', len(dipakai))
