import re
"""Penghasil materi Tera: dict materi -> HTML satu halaman (tanpa skrip) -> migrasi SQL.
Pakai: python3 docs/materi-tera/bangun.py <modul_data> <nomor_migrasi> <nama_berkas>
Modul data memuat MAPEL, KELAS, SEMESTER, KURIKULUM dan MATERI = [dict(topik=, tujuan=[], konsep=[(judul, html)], contoh=[(soal, html)], rangkuman=[], cek=[(tanya, jawab)])]
"""
import sys, html, importlib

CSS = """
:root{color-scheme:light}
*{box-sizing:border-box}
body{margin:0;font:16px/1.65 system-ui,-apple-system,'Segoe UI',Roboto,sans-serif;color:#1f2937;background:#f6f7fb}
main{max-width:760px;margin:0 auto;padding:20px 16px 48px}
h1{font-size:1.5rem;line-height:1.3;margin:.2rem 0 .4rem;color:#0f2a5f}
.lencana{display:inline-block;font-size:.8rem;background:#e3ebff;color:#1d3f91;border-radius:999px;padding:2px 10px;margin-bottom:6px}
section{background:#fff;border:1px solid #e5e7ef;border-radius:14px;padding:14px 18px;margin:14px 0}
h2{font-size:1.1rem;margin:.1rem 0 .5rem;color:#1d3f91}
h3{font-size:1rem;margin:.9rem 0 .3rem}
ul,ol{padding-left:1.25rem;margin:.4rem 0}li{margin:.2rem 0}
table{border-collapse:collapse;width:100%;margin:.6rem 0;font-size:.95rem}
th,td{border:1px solid #d9deea;padding:6px 8px;text-align:left;vertical-align:top}th{background:#eef2fb}
.kotak{background:#fff8e1;border-left:4px solid #f4b400;padding:8px 12px;border-radius:8px;margin:.6rem 0}
.rumus{background:#eef6ff;border-radius:8px;padding:8px 12px;margin:.6rem 0;font-weight:600}
details{border:1px solid #d9deea;border-radius:10px;padding:8px 12px;margin:.5rem 0;background:#fafbff}
summary{cursor:pointer;font-weight:600}
.catatan{font-size:.85rem;color:#6b7280;margin-top:1rem}
"""

def _contoh(s, p):
    if 'class="lx"' in p: return f"<h3>{html.escape(s)}</h3>{p}"
    ps = re.findall(r'<p>.*?</p>', p, re.S)
    if not ps: return f"<h3>{html.escape(s)}</h3>{p}"
    return f"<h3>{html.escape(s)}</h3>" + ps[0].replace('<p>', '<p class="tanya">', 1) + ''.join(x.replace('<p>', '<p class="jawab">', 1) for x in ps[1:])

def _cek(m, kelas, e):
    """Pilihan ganda bila pengecoh tersedia (cek_opsi.py); selain itu daftar buka-jawaban lama."""
    try:
        import cek_opsi; T = cek_opsi.tabel()
    except Exception: T = {}
    o = []
    for i, (q, a) in enumerate(m['cek']):
        v = T.get((kelas, m['topik'], q))
        if not v: o.append(f"<details><summary>{i+1}. {e(q)}</summary><p>{a}</p></details>"); continue
        q2, pengecoh, idx = v
        benar = re.sub(r'<[^>]+>', '', a).strip().rstrip('.')
        pil = [x.rstrip('.') for x in pengecoh]; pos = (idx * 7 + 1) % 4; pil.insert(pos, benar)
        o.append(f'<div class="mc"><p class="mc-tanya">{i+1}. {e(q2)}</p>' + ''.join(f'<button type="button" class="opsi" data-benar="{1 if k == pos else 0}"><b>{"ABCD"[k]}</b><span>{e(t)}</span></button>' for k, t in enumerate(pil)) + '<p class="mc-umpan" hidden></p></div>')
    return ''.join(o)

def halaman(m, judul_mapel, kelas):
    e = html.escape
    import adegan as _ad
    from adegan import istilah_ikon, _teks
    # Ikon otomatis memakai kosakata teknologi: hanya untuk Informatika. Tujuan/Cek tetap bisa memakai gambar umum.
    adegan = (lambda jenis, isi, n=3, topik_ikon=(): _ad.adegan(jenis, isi, n, topik_ikon) if (judul_mapel == 'Informatika' or jenis == 'tujuan') else '')
    semua = _teks(' '.join(str(x) for x in (m['tujuan'], [h for _, h in m['konsep']], [s + p for s, p in m.get('contoh', [])], m['rangkuman'])))
    topik_ikon = istilah_ikon(semua, 4)
    o = [f"<!DOCTYPE html><html lang=\"id\"><head><meta charset=\"utf-8\"><meta name=\"viewport\" content=\"width=device-width,initial-scale=1\"><title>{e(m['topik'])}</title><style>{CSS}</style></head><body><main>",
         f"<span class=\"lencana\">{e(judul_mapel)} · {e(kelas)}</span><h1>{e(m.get('judul') or m['topik']).replace('/', '/<wbr>')}</h1>",
         "<section>" + (m.get('hero') or __import__('hero').hero(kelas, m['topik']) or adegan('tujuan', '', len(m['tujuan']))) + (f"<p class=\"hook\">{m['hook']}</p>" if m.get('hook') else "<h2>Tujuan belajar</h2><p>Setelah belajar, kamu dapat:</p><ul class=\"langkah\">" + ''.join(f"<li>{e(t)}</li>" for t in m['tujuan']) + "</ul>") + "</section>"]
    for j, isi in m['konsep']:
        kick = ''
        if '||' in j: kick, j = j.split('||', 1)  # "Label kecil||Judul": label di atas judul kartu (data-kicker, dirender MateriTera)
        if 'class="gambar"' not in isi: isi = adegan('konsep', isi, topik_ikon=topik_ikon) + isi
        peta = m.get('peta', {}).get(j)  # awalan soal bank yang diuji bagian ini (untuk tautan "Baca lagi" di halaman hasil)
        o.append(f"<section{(' data-soal=' + chr(34) + e('|'.join(peta)) + chr(34)) if peta else ''}{(' data-kicker=' + chr(34) + e(kick) + chr(34)) if kick else ''}><h2>{e(j)}</h2>{isi}</section>")
    if m.get('contoh'):
        if all('class="lx"' in p for _, p in m['contoh']):  # satu soal satu kartu, agar siswa fokus
            for s_, p_ in m['contoh']: o.append("<section><h2>" + s_ + "</h2>" + p_ + "</section>")
        else:
            o.append("<section><h2>Contoh</h2>" + adegan('contoh', ' '.join(s + p for s, p in m['contoh']), topik_ikon=topik_ikon) + ''.join(_contoh(s, p) for s, p in m['contoh']) + "</section>")
    o.append("<section><h2>Rangkuman</h2>" + adegan('rangkuman', ' '.join(m['rangkuman']), topik_ikon=topik_ikon) + "<ul class=\"centang\">" + ''.join(f"<li>{t}</li>" for t in m['rangkuman']) + "</ul></section>")
    # Cek pemahaman dihilangkan: latihan ada di Paket Soal.
    o.append("</main></body></html>")
    return ''.join(o)

def q(s): return "'" + s.replace("'", "''") + "'"

def main_json():
    """Tanpa migrasi: tulis docs/materi-tera/hasil/<nama>.json, lalu impor dengan scripts/impor-materi-tera.mjs."""
    import json, os
    mod = importlib.import_module(sys.argv[1]); nama = sys.argv[2]
    hasil = []
    for m in mod.MATERI:
        kelas = m.get('kelas', mod.KELAS); sem = m.get('semester', mod.SEMESTER)
        h = halaman(m, mod.MAPEL, kelas)
        assert '<script' not in h.lower()
        hasil.append(dict(mapel=mod.MAPEL, kurikulum=mod.KURIKULUM, kelas=kelas, semester=sem, topik=m['topik'], judul='Materi: ' + m['topik'], html=h))
    os.makedirs('docs/materi-tera/hasil', exist_ok=True)
    json.dump(hasil, open(f'docs/materi-tera/hasil/{nama}.json', 'w'), ensure_ascii=False)
    print(len(hasil), 'materi -> docs/materi-tera/hasil/%s.json' % nama)

def main():
    if len(sys.argv) == 3: return main_json()
    mod = importlib.import_module(sys.argv[1]); nomor, nama = sys.argv[2], sys.argv[3]
    o = ["-- ============================================================",
         f"-- Materi disusun di Tera: {mod.MAPEL}, {len(mod.MATERI)} topik (9 Des 2026)",
         "-- Hanya MENAMBAH baris materi (kind 'materi', link tera:materi/...); aman diulang.",
         "-- Butuh migrasi 257 (kolom konten_html).",
         "-- ============================================================", ""]
    for m in mod.MATERI:
        kelas = m.get('kelas', mod.KELAS); sem = m.get('semester', mod.SEMESTER)
        h = halaman(m, mod.MAPEL, kelas)
        assert '$m$' not in h and '<script' not in h.lower()
        o.append(f"""insert into curriculum_resources (subject_id, curriculum, grade_level, semester, theme, topic, group_id, kind, title, link_url, konten_html, readable_at)
select g.subject_id, g.curriculum, g.grade_level, g.semester, g.theme, g.topic, g.id, 'materi', {q('Materi: ' + m['topik'])}, 'tera:materi/' || g.id, $m${h}$m$, now()
from curriculum_topic_groups g join subjects s on s.id = g.subject_id
where s.name = {q(mod.MAPEL)} and g.curriculum = {q(mod.KURIKULUM)} and g.grade_level = {q(kelas)} and g.semester = {sem} and g.topic = {q(m['topik'])}
  and not exists (select 1 from curriculum_resources r where r.group_id = g.id and r.kind = 'materi' and r.link_url like 'tera:materi/%');
""")
    open(f"supabase/migrations/{nomor}_{nama}.sql", 'w').write('\n'.join(o))
    print(len(mod.MATERI), 'materi ->', nomor, nama)
if __name__ == '__main__':
    sys.path.insert(0, 'docs/materi-tera'); main()
