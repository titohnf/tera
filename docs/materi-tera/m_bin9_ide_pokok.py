from h2 import *
from svg import svg, _t, fig
from ikon import ikon
# Pilot kedua (Bahasa Indonesia 9). Teks contoh buatan Tim penyusun soal Tera (bukan salinan buku).
# Rujukan konsep: Buku Siswa Bahasa Indonesia SMP/MTs Kelas VIII dan IX (Edisi Revisi, Pusat Perbukuan); lihat docs/rujukan-resmi-belajar.md (BS-MRD-BIN).
MAPEL = 'Bahasa Indonesia'; KELAS = 'Kelas 9'; SEMESTER = 1; KURIKULUM = 'TKA'
TOPIK = 'Menyimpulkan ide pokok/gagasan pendukung/tokoh/peristiwa/latar/nilai (dalam dan antarteks)'


def bacaan(teks):
    return ('<span style="display:block;font-weight:400;background:#fff;border:1px solid #d3e0f9;border-radius:10px;'
            'padding:8px 12px;margin:0 0 .5rem">' + teks + '</span>')


_POS = [1, 3, 0, 2, 3, 0, 1, 2, 3, 1, 0, 2]  # sebaran kunci A3 B3 C3 D3 (soal dibangun berurutan)
_n = [0]


def coba_teks(teks, soal, opsi, benar, jelas):
    """Seperti coba(), tetapi bacaan ikut di dalam soal (ikut tercatat bersama jawaban siswa)."""
    from html import escape
    opsi = list(opsi); t = _POS[_n[0] % len(_POS)]; _n[0] += 1
    opsi[benar], opsi[t] = opsi[t], opsi[benar]; benar = t
    return ('<div class="mc coba" data-jelas="' + escape(jelas, quote=True) + '"><p class="mc-tag">Cek pemahamanmu</p><p class="mc-tanya">'
            + bacaan(teks) + soal + '</p>'
            + ''.join(f'<button type="button" class="opsi" data-benar="{1 if k == benar else 0}"><b>{"ABCD"[k]}</b><span>{t}</span></button>' for k, t in enumerate(opsi))
            + '<p class="mc-umpan" hidden></p><p class="mc-sumber">Sumber soal: Sora (Bank Soal)</p></div>')


def rujuk(t):
    return ''  # rujukan per kartu dihapus (10 Des 2026); sumber cukup di label soal dan dokumen audit


K8 = 'Rujukan konsep: Buku Siswa Bahasa Indonesia SMP/MTs Kelas VIII (Pusat Perbukuan), '
K9 = 'Rujukan konsep: Buku Siswa Bahasa Indonesia SMP/MTs Kelas IX (Pusat Perbukuan), '
TIM = ' Teks contoh: Tim penyusun soal Tera.'

MATERI = [
R(9, 1, TOPIK,
 ['Membedakan topik dan ide pokok', 'Menemukan ide pokok paragraf dan ide pendukungnya', 'Menyimpulkan tujuan penulis dari isi dan ciri teks',
  'Menyimpulkan isi bacaan tanpa menambah pendapat sendiri', 'Membedakan tema dan amanat cerita', 'Menjelaskan perubahan tokoh dan latar dalam cerita'],
[('Teks di sekitar kita',
   p('Brosur, label kemasan, pengumuman sekolah, unggahan di media sosial. Setiap hari kita membaca teks, dan otak kita langsung bertanya: <b>apa intinya?</b> Siapa yang menulis ini, dan <b>untuk apa</b>?')+
   p('Di materi ini kamu melatih kebiasaan itu dengan cara yang rapi: menemukan <b>ide pokok</b>, <b>ide pendukung</b>, <b>tujuan penulis</b>, <b>simpulan</b>, serta <b>tema dan amanat</b> sebuah cerita.')+
   coba_teks('“Mulai Senin, perpustakaan buka pukul 07.00–15.00. Setiap siswa boleh meminjam paling banyak tiga buku selama tujuh hari. Bawa kartu siswa saat meminjam.”',
     'Pengumuman itu terutama berisi ...',
     ['rencana penutupan perpustakaan sekolah mulai hari Senin', 'jam layanan dan aturan peminjaman perpustakaan', 'kewajiban siswa membaca tiga buku setiap pekan', 'cara melaporkan kartu siswa yang hilang ke petugas'], 1,
     'Pengumuman itu memuat jam buka (07.00–15.00) dan aturan pinjam (tiga buku, tujuh hari, bawa kartu). Intinya: jam layanan dan aturan peminjaman. Perpustakaan tidak ditutup, siswa tidak diwajibkan membaca, dan soal kartu hilang tidak disebut.')),
  ('Topik dan ide pokok',
   tb(['', 'Topik', 'Ide pokok (gagasan utama)'],
      ['Cakupan', 'Umum, menggambarkan seluruh teks', 'Khusus, inti satu paragraf'],
      ['Bentuk', 'Biasanya frasa: “pemilahan sampah di kantin”', 'Kalimat yang berkata sesuatu tentang topik: “Kantin mulai memilah sampah dan hasilnya terlihat”'])+
   p('Cara menemukan <b>topik</b>: tanyakan “apa yang paling banyak dibahas?”, lihat <b>judul</b>, periksa paragraf pertama dan terakhir, dan perhatikan <b>kata yang berulang</b>.')+
   coba_teks('Kantin sekolah kami mulai memisahkan sampah. Ada tiga tong: sisa makanan, plastik, dan kertas. Petugas kantin mengingatkan siswa lewat poster di dinding. Setelah dua minggu, sampah yang tercampur berkurang jauh.',
     'Topik teks tersebut adalah ...',
     ['Berkurangnya sampah yang tercampur di kantin', 'Pemilahan sampah di kantin sekolah', 'Poster pengingat di kantin sekolah', 'Sampah plastik di lingkungan sekolah'], 1,
     'Topik menggambarkan keseluruhan teks: pemilahan sampah di kantin sekolah. “Berkurangnya sampah tercampur” hanya membahas kalimat terakhir, poster hanya satu rincian, dan sampah plastik tidak dibahas.')+
   rujuk(K8 + 'Bab I.B (topik dan gagasan utama). Gagasan utama disebut juga ide pokok.' + TIM)),
  ('Menemukan ide pokok paragraf',
   p('Ide pokok adalah <b>inti</b> paragraf. Kalimat lain di paragraf itu menjelaskan, memberi contoh, atau memberi alasan untuk inti tersebut. Karena itu, ide pokok biasanya bersifat <b>lebih umum</b> daripada kalimat di sekitarnya.')+
   ul('Dua pertanyaan penguji: “Apakah semua kalimat lain membicarakan hal ini?” dan “Bisakah kalimat ini diringkas lagi?”.', 'Ide pokok bisa di <b>awal</b>, di <b>akhir</b>, atau ada di <b>awal dan akhir</b> paragraf. Kadang tidak tertulis, dan pembaca menyimpulkannya.', 'Hati-hati: <b>detail yang benar</b> belum tentu ide pokok.')+
   coba_teks('Kantin sekolah kami mulai memisahkan sampah. Ada tiga tong: sisa makanan, plastik, dan kertas. Petugas kantin mengingatkan siswa lewat poster di dinding. Setelah dua minggu, sampah yang tercampur berkurang jauh.',
     'Ide pokok paragraf tersebut adalah ...',
     ['Kantin sekolah mulai memisahkan sampah dan terbukti berhasil', 'Petugas kantin memasang poster pengingat di dinding kantin', 'Sampah plastik sangat berbahaya bagi lingkungan sekitar sekolah', 'Sekolah membeli tiga tong sampah baru untuk kantin'], 0,
     'Semua kalimat membicarakan pemilahan sampah di kantin dan hasilnya. Pilihan B hanya detail, C tidak disebut dalam teks, D tidak disebut (teks hanya menyebut ada tiga tong).')+
   rujuk(K8 + 'Bab I.B.' + TIM)),
  ('Ide pendukung',
   p('<b>Ide pendukung</b> adalah kalimat yang <b>menjelaskan atau memperkuat</b> ide pokok: berupa alasan, contoh, data, atau akibat. Ide pendukung harus <b>sejalan</b> dengan ide pokok. Kalimat yang hanya satu topik tetapi tidak membantu ide pokok bukan ide pendukung.')+
   ul('<b>Alasan</b>: mengapa ide pokok benar.', '<b>Contoh</b>: bukti nyata.', '<b>Data</b>: angka atau hasil pengamatan.', '<b>Akibat</b>: dampak dari ide pokok.')+
   coba_teks('Siswa sebaiknya membawa botol minum sendiri ke sekolah. Botol yang dipakai berulang mengurangi sampah gelas plastik. Air dari rumah juga lebih hemat daripada membeli minuman kemasan setiap hari.',
     'Ide pendukung yang sesuai dengan ide pokok “Siswa sebaiknya membawa botol minum sendiri” adalah ...',
     ['Memakai botol berulang membuat limbah plastik berkurang', 'Kantin sekolah menjual berbagai minuman kemasan', 'Botol minum tersedia dalam banyak warna', 'Olahraga membuat tubuh cepat haus'], 0,
     'Kalimat itu memberi alasan mengapa membawa botol sendiri baik. B dan D memang berhubungan dengan minuman, tetapi tidak membantu ide pokok. C hanya fakta lain tentang botol.')+
   coba_teks('Membaca sebelum tidur memberi banyak manfaat. Suasana tenang membuat pikiran lebih rileks. Kebiasaan itu juga menambah kosakata karena kita bertemu kata baru setiap hari.',
     'Kalimat yang mendukung ide pokok “Membaca sebelum tidur memberi banyak manfaat” adalah ...',
     ['Toko buku mengadakan diskon akhir tahun', 'Membaca membantu kita mengenal lebih banyak kata', 'Buku cetak lebih murah daripada buku digital', 'Tidur terlalu larut membuat sulit bangun pagi'], 1,
     '“Mengenal lebih banyak kata” (kosakata bertambah) adalah salah satu manfaat, yaitu alasan yang memperkuat ide pokok. Pilihan lain tidak menjelaskan manfaat membaca sebelum tidur.')+
   rujuk('Rumusan Tim penyusun soal Tera dari struktur paragraf (gagasan utama dan kalimat yang menjelaskannya) di Buku Siswa Kelas VIII Bab I.B; istilah “ide pendukung” sendiri mengikuti kisi-kisi TKA Bahasa Indonesia SMP, bukan istilah buku.' + TIM)),
  ('Tujuan penulis',
   p('<b>Tujuan penulis</b> adalah apa yang ingin dicapai penulis dengan tulisannya. Cari petunjuknya di <b>isi</b> dan <b>cara menulisnya</b>.')+
   tb(['Tujuan', 'Petunjuk dalam teks'],
      ['Memberi informasi', 'Fakta, data, penjelasan, langkah-langkah'],
      ['Mengajak atau membujuk', 'Kalimat ajakan atau perintah (“ayo”, “sebaiknya”, “mulailah”), alasan yang memengaruhi'],
      ['Menghibur', 'Cerita, humor, kejadian yang menyenangkan'],
      ['Menyampaikan pendapat', 'Penilaian penulis (“menurut saya”, kelebihan dan kekurangan)'])+
   coba_teks('Ayo kurangi sampah plastik! Mulai besok, bawalah tas belanja sendiri ke pasar. Bumi kita hanya satu.',
     'Tujuan penulis teks tersebut adalah ...',
     ['memberi tahu cara membuat tas belanja', 'mengajak pembaca mengurangi sampah plastik', 'menceritakan pengalaman berbelanja', 'menjelaskan sejarah penemuan plastik'], 1,
     'Kata “Ayo” dan kalimat “Mulai besok, bawalah…” adalah ajakan. Jadi tujuannya mengajak pembaca. Teks tidak menjelaskan cara membuat tas, pengalaman, atau sejarah.')+
   coba_teks('Hasil survei di kelas kami: dari 100 siswa, 62 membawa bekal dari rumah. Alasan terbanyak adalah lebih hemat dan lebih sehat.',
     'Penulis mencantumkan angka “62 dari 100 siswa” terutama untuk ...',
     ['menghibur pembaca dengan cerita lucu', 'mengajak pembaca membeli bekal', 'memberi bukti bahwa banyak siswa membawa bekal', 'menjelaskan cara membuat bekal'], 2,
     'Angka adalah data. Data dipakai penulis untuk memberi bukti atau informasi, di sini bahwa banyak siswa membawa bekal. Teks tidak berisi lelucon, ajakan membeli, atau resep.')+
   rujuk(K8 + 'Bab III (artikel ilmiah populer, Tabel 3.6 topik dan tujuan penulisan). Pengelompokan tujuan dan petunjuknya disusun Tim penyusun soal Tera.' + TIM)),
  ('Menyimpulkan isi bacaan',
   p('<b>Simpulan</b> adalah ringkasan yang mencakup <b>seluruh</b> isi bacaan, dibuat dari ide pokok tiap bagian. Simpulan yang baik:')+
   ul('<b>Berdasar teks</b>, bukan pendapat atau pengetahuan kamu sendiri.', '<b>Mencakup keseluruhan</b>, bukan satu detail.', '<b>Tidak berlebihan</b>: kata seperti “semua” atau “selalu” jarang tepat bila teks tidak menyebutnya.')+
   coba_teks('Banyak siswa kini berangkat ke sekolah dengan bersepeda. Mereka berangkat lebih pagi karena jalan masih sepi. Sekolah menyediakan tempat parkir khusus sepeda. Menurut mereka, bersepeda membuat badan bugar dan menghemat uang saku.',
     'Simpulan yang tepat dari bacaan tersebut adalah ...',
     ['Semua siswa di sekolah itu wajib berangkat dengan bersepeda', 'Sekolah menyediakan tempat parkir khusus untuk sepeda siswa', 'Bersepeda ke sekolah diminati karena sehat dan hemat', 'Sepeda motor berbahaya sehingga dilarang dibawa siswa'], 2,
     'Simpulan mencakup isi keseluruhan: banyak yang bersepeda dan alasannya (bugar, hemat). A berlebihan karena teks tidak menyebut kewajiban, B hanya satu detail, D tidak ada dalam teks.')+
   rujuk(K9 + 'Bab I.B-C (menemukan makna dan menginterpretasi informasi) dan Bab III.B (pokok-pokok informasi).' + TIM)),
  ('Tema dan amanat cerita',
   tb(['', 'Tema', 'Amanat'],
      ['Artinya', 'Gagasan sentral atau dasar cerita: “cerita ini tentang apa?”', 'Tanggapan atau pesan yang muncul dari tema: “apa yang bisa kita pelajari?”'],
      ['Bentuk', 'Frasa: “kejujuran”', 'Kalimat saran: “Kita harus jujur…”'])+
   p('Tema dan amanat biasanya <b>tersirat</b>: tidak ditulis langsung, tetapi disimpulkan dari seluruh kejadian dan sikap tokoh.')+
   coba_teks('Rani menemukan dompet berisi uang di bangku taman. Sebenarnya ia sedang butuh uang untuk membeli buku. Namun, ia teringat pesan ibunya. Rani mencari identitas pemilik dompet lewat kartu di dalamnya, lalu mengembalikannya. Pemilik dompet, seorang bapak tua, tersenyum haru.',
     'Tema cerita tersebut adalah ...',
     ['Kebutuhan membeli buku', 'Kejujuran seorang anak', 'Keindahan taman kota', 'Kebiasaan bapak tua kehilangan barang'], 1,
     'Seluruh kejadian bermuara pada Rani yang tetap jujur dan mengembalikan dompet. Membeli buku dan taman hanya bagian cerita, bukan gagasan sentralnya.')+
   coba_teks('Rani menemukan dompet berisi uang di bangku taman. Sebenarnya ia sedang butuh uang untuk membeli buku. Namun, ia teringat pesan ibunya. Rani mencari identitas pemilik dompet lewat kartu di dalamnya, lalu mengembalikannya. Pemilik dompet, seorang bapak tua, tersenyum haru.',
     'Amanat yang paling tepat dari cerita tersebut adalah ...',
     ['Anak sebaiknya rajin membaca buku di taman', 'Barang berharga sebaiknya selalu disimpan di tempat aman', 'Kita harus tetap jujur meskipun sedang membutuhkan', 'Orang tua sebaiknya lebih berhati-hati menjaga barangnya'], 2,
     'Amanat berupa pesan: tetap jujur walau sedang butuh. A hanya tentang tokoh, B dan D tidak sesuai dengan inti kejadian.')+
   rujuk(K9 + 'Bab IV, Kegiatan 3 (tema dan amanat). Dasar pemahaman: tema = gagasan sentral, amanat = tanggapan terhadap tema.' + TIM)),
  ('Perubahan tokoh dan latar',
   p('Cerita bergerak karena ada <b>perubahan</b>. Bandingkan <b>awal</b> dengan <b>akhir</b>:')+
   ul('<b>Tokoh</b>: sifat atau sikapnya berubah setelah suatu kejadian. Cari kata penanda “dulu” dan “sekarang”, dan perbuatan tokoh.', '<b>Latar</b>: tempat, waktu, atau <b>suasana</b> berubah (misalnya dari riuh menjadi hening).', '<b>Alur</b>: urutan peristiwa yang membuat perubahan itu terjadi.')+
   coba_teks('Dika selalu menyontek saat ulangan. Hari itu ia ketahuan Bu Ani. Bukannya marah, Bu Ani memintanya belajar bersama sepulang sekolah. Seminggu kemudian Dika mengerjakan ulangan sendiri. Nilainya belum bagus, tetapi ia tersenyum puas.',
     'Perubahan sikap Dika dari awal sampai akhir cerita adalah ...',
     ['dari takut pada Bu Ani menjadi berani melawan', 'dari suka menyontek menjadi mau berusaha sendiri', 'dari pintar menjadi malas belajar', 'dari mendapat nilai bagus menjadi nilai jelek'], 1,
     'Di awal Dika menyontek, di akhir ia mengerjakan sendiri dan puas. Teks tidak menyebut ia melawan, malas, atau nilainya turun (nilainya “belum bagus”).')+
   coba_teks('Ruang kelas riuh menjelang bel. Beberapa menit kemudian, setelah Bu Ani membagikan soal, ruangan itu hening. Hanya terdengar suara pensil yang bergesekan dengan kertas.',
     'Perubahan suasana dalam kutipan tersebut adalah ...',
     ['dari sunyi menjadi ramai', 'dari ramai menjadi tegang karena marah', 'dari ramai menjadi sunyi', 'dari sedih menjadi gembira'], 2,
     'Awalnya riuh (ramai), lalu hening (sunyi) setelah soal dibagikan. Teks tidak menyebut marah, sedih, atau gembira.')+
   rujuk(K9 + 'Bab IV.A (unsur intrinsik legenda: tokoh dan watak, latar); ' + K8.replace('Rujukan konsep: ', '') + 'Bab IV.B (unsur karya fiksi).' + TIM)),
],
[],
['<b>Topik</b> bersifat umum (frasa); <b>ide pokok</b> adalah inti satu paragraf (kalimat).', '<b>Ide pendukung</b> menjelaskan atau memperkuat ide pokok: alasan, contoh, data, akibat.',
 '<b>Tujuan penulis</b> dilihat dari isi dan cara menulis: informasi, ajakan, hiburan, pendapat.', '<b>Simpulan</b> berdasar teks, mencakup seluruh isi, dan tidak berlebihan.',
 '<b>Tema</b> = gagasan sentral cerita; <b>amanat</b> = pesan yang dapat dipetik.', 'Perubahan tokoh dan latar dilihat dengan membandingkan awal dan akhir cerita.'],
[]),
]
def _hero_bin():
    """Gambar pembuka: dua teman membaca teks yang sama, simpulannya berbeda (hook)."""
    o = '<rect x="118" y="26" width="84" height="108" rx="8" fill="#fff" stroke="#94a3b8" stroke-width="2.5"/>'
    for k in range(7): o += f'<rect x="130" y="{40 + k * 13}" width="{60 if k % 3 != 2 else 42}" height="5" rx="2.5" fill="#cbd5e1"/>'
    for cx, bx, t in ((46, 8, 'Intinya:\npersahabatan'), (274, 212, 'Intinya:\nkejujuran')):
        o += ikon('person', cx, 128, 58)
        o += f'<rect x="{bx}" y="14" width="100" height="46" rx="12" fill="#f2f6ff" stroke="#3b6fd8" stroke-width="2.5"/>'
        o += _t(bx + 50, 37, t, 13, True, '#1f2937')
    return fig(svg(o, 168, 'Dua teman membaca teks yang sama: satu menyimpulkan persahabatan, satu menyimpulkan kejujuran'))

MATERI[0]['hero'] = _hero_bin()
MATERI[0]['hook'] = '<span class="hj">Satu teks, dua teman, dua simpulan berbeda.</span>Siapa yang benar? Jawabannya ada di dalam teks itu sendiri.'
MATERI[0]['judul'] = 'Menyimpulkan Isi Teks'  # judul tampilan di halaman 1; nama topik di basis data tidak diubah
