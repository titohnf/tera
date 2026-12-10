"""Pembantu penulisan materi yang lebih kaya (HTML mentah)."""
def p(t): return '<p>'+t+'</p>'
def ul(*a): return '<ul>'+''.join('<li>'+x+'</li>' for x in a)+'</ul>'
def ol(*a): return '<ol>'+''.join('<li>'+x+'</li>' for x in a)+'</ol>'
def tb(kepala, *baris): return '<table><tr>'+''.join('<th>'+h+'</th>' for h in kepala)+'</tr>'+''.join('<tr>'+''.join('<td>'+c+'</td>' for c in b)+'</tr>' for b in baris)+'</table>'
def kotak(t): return '<div class="kotak">'+t+'</div>'
def rumus(t): return '<div class="rumus">'+t+'</div>'
def kode(t): return '<pre style="background:#0f172a;color:#e2e8f0;padding:10px 12px;border-radius:8px;overflow:auto;font-size:.9rem">'+t.replace('<','&lt;')+'</pre>'
def istilah(*pasang): return tb(['Istilah','Artinya'],*[(a,b) for a,b in pasang])
def R(k,sem,topik,tujuan,konsep,contoh,rang,cek):
    return dict(topik=topik,kelas='Kelas '+str(k),semester=sem,tujuan=tujuan,konsep=konsep,contoh=contoh,rangkuman=rang,cek=cek)

def lx(soal, opsi, benar, langkah, akhir, sumber=None):
    """Contoh soal interaktif: siswa memilih jawaban dulu; langkah penyelesaian dibuka bila perlu."""
    return ('<div class="lx">' + (f'<p class="sumber"><b>ⓘ</b><span>{sumber}</span></p>' if sumber else '') + '<p class="tanya">' + soal + '</p>'
            + ''.join(f'<button type="button" class="opsi" data-benar="{1 if k == benar else 0}"><b>{"ABCD"[k]}</b><span>{t}</span></button>' for k, t in enumerate(opsi))
            + '<p class="mc-umpan" hidden></p><ol class="lx-daftar">'
            + ''.join('<li class="lx-l"><span>' + x + '</span></li>' for x in langkah) + '<li class="lx-l lx-akhir"><span>' + akhir + '</span></li></ol>'
            + '<button type="button" class="lx-btn">Belum tahu? Lihat langkah 1</button></div>')

def coba(soal, opsi, benar, jelas):
    """Soal 'Cek pemahamanmu' di dalam slide: pilih jawaban, langsung dapat umpan balik beserta alasan."""
    from html import escape
    return ('<div class="mc coba" data-jelas="' + escape(jelas, quote=True) + '"><p class="mc-tag">Cek pemahamanmu</p><p class="mc-tanya">' + soal + '</p>'
            + ''.join(f'<button type="button" class="opsi" data-benar="{1 if k == benar else 0}"><b>{"ABCD"[k]}</b><span>{t}</span></button>' for k, t in enumerate(opsi))
            + '<p class="mc-umpan" hidden></p><p class="mc-sumber">Sumber soal: Sora (Bank Soal)</p></div>')

def salah_benar(*pasang):
    """Kartu 'kesalahan yang sering terjadi': (salah, benar)."""
    return ''.join('<div class="sb"><p class="sb-s"><b>✗</b><span>' + a + '</span></p><p class="sb-b"><b>✓</b><span>' + b + '</span></p></div>' for a, b in pasang)
