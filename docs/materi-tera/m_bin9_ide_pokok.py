from h2 import *
from svg import svg, _t, fig, alur, ai_gambar, gel_ai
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
[('Pertanyaan kita||Dua teman, satu teks',
   p('Dua temanmu membaca teks ini, lalu menyimpulkan hal yang berbeda:')+
   bacaan('Rani menemukan dompet berisi uang di kantin. Uang itu cukup untuk membeli sepatu baru, dan tidak ada yang melihatnya. Rani sempat ragu, tetapi ia teringat pesan ibunya untuk selalu jujur. Sepulang sekolah, ia mencari pemilik dompet itu dari kelas ke kelas dan menyerahkannya kepada Dito, adik kelas yang menangis di depan ruang guru. Sejak hari itu, Dito selalu menyapa Rani, dan keduanya menjadi teman.')+
   p('Satu bilang intinya <b>persahabatan</b>, satu lagi bilang <b>kejujuran</b>. Siapa yang benar? Simpan dulu pertanyaan ini. Kita jawab setelah kamu belajar cara menentukan ide pokok dan menyimpulkan isi bacaan.')),
  ('Dasar ide pokok||Topik dan ide pokok',
   fig(alur(['Topik\n(luas, frasa)','Ide pokok\n(inti paragraf)','Pendukung\n(penjelas)'],'Dari umum ke rinci: topik, ide pokok, ide pendukung'))+
   tb(['', 'Topik', 'Ide pokok (gagasan utama)'],
      ['Cakupan', 'Umum, menggambarkan seluruh teks', 'Khusus, inti satu paragraf'],
      ['Bentuk', 'Biasanya frasa: “pemilahan sampah di kantin”', 'Kalimat yang berkata sesuatu tentang topik: “Kantin mulai memilah sampah dan hasilnya terlihat”'])+
   p('Cara menemukan <b>topik</b>: tanyakan “apa yang paling banyak dibahas?”, lihat <b>judul</b>, periksa paragraf pertama dan terakhir, dan perhatikan <b>kata yang berulang</b>.')+
   coba_teks('Kantin sekolah kami mulai memisahkan sampah. Ada tiga tong: sisa makanan, plastik, dan kertas. Petugas kantin mengingatkan siswa lewat poster di dinding. Setelah dua minggu, sampah yang tercampur berkurang jauh.',
     'Topik teks tersebut adalah ...',
     ['Berkurangnya sampah yang tercampur di kantin', 'Pemilahan sampah di kantin sekolah', 'Poster pengingat di kantin sekolah', 'Sampah plastik di lingkungan sekolah'], 1,
     'Topik menggambarkan keseluruhan teks: pemilahan sampah di kantin sekolah. “Berkurangnya sampah tercampur” hanya membahas kalimat terakhir, poster hanya satu rincian, dan sampah plastik tidak dibahas.')+
   ''),
  ('Dasar ide pokok||Menemukan ide pokok paragraf',
   fig(alur(['Baca\nparagraf','Cari kalimat\nyang paling umum','Uji: kalimat lain\nmenjelaskannya?'],'Tiga langkah menemukan ide pokok',ukuran=12))+
   p('Ide pokok adalah <b>inti</b> paragraf. Kalimat lain di paragraf itu menjelaskan, memberi contoh, atau memberi alasan untuk inti tersebut. Karena itu, ide pokok biasanya bersifat <b>lebih umum</b> daripada kalimat di sekitarnya.')+
   ul('Dua pertanyaan penguji: “Apakah semua kalimat lain membicarakan hal ini?” dan “Bisakah kalimat ini diringkas lagi?”.', 'Ide pokok bisa di <b>awal</b>, di <b>akhir</b>, atau ada di <b>awal dan akhir</b> paragraf. Kadang tidak tertulis, dan pembaca menyimpulkannya.', 'Hati-hati: <b>detail yang benar</b> belum tentu ide pokok.')+
   coba_teks('Kantin sekolah kami mulai memisahkan sampah. Ada tiga tong: sisa makanan, plastik, dan kertas. Petugas kantin mengingatkan siswa lewat poster di dinding. Setelah dua minggu, sampah yang tercampur berkurang jauh.',
     'Ide pokok paragraf tersebut adalah ...',
     ['Kantin sekolah mulai memisahkan sampah dan terbukti berhasil', 'Petugas kantin memasang poster pengingat di dinding kantin', 'Sampah plastik sangat berbahaya bagi lingkungan sekitar sekolah', 'Sekolah membeli tiga tong sampah baru untuk kantin'], 0,
     'Semua kalimat membicarakan pemilahan sampah di kantin dan hasilnya. Pilihan B hanya detail, C tidak disebut dalam teks, D tidak disebut (teks hanya menyebut ada tiga tong).')+
   ''),
  ('Gagasan pendukung||Ide pendukung',
   fig(alur(['Alasan','Contoh','Data','Akibat'],'Empat bentuk ide pendukung',ukuran=13))+
   p('<b>Ide pendukung</b> adalah kalimat yang <b>menjelaskan atau memperkuat</b> ide pokok: berupa alasan, contoh, data, atau akibat. Ide pendukung harus <b>sejalan</b> dengan ide pokok. Kalimat yang hanya satu topik tetapi tidak membantu ide pokok bukan ide pendukung.')+
   ul('<b>Alasan</b>: mengapa ide pokok benar.', '<b>Contoh</b>: bukti nyata.', '<b>Data</b>: angka atau hasil pengamatan.', '<b>Akibat</b>: dampak dari ide pokok.')+
   coba_teks('Siswa sebaiknya membawa botol minum sendiri ke sekolah. Botol yang dipakai berulang mengurangi sampah gelas plastik. Air dari rumah juga lebih hemat daripada membeli minuman kemasan setiap hari.',
     'Ide pendukung yang sesuai dengan ide pokok “Siswa sebaiknya membawa botol minum sendiri” adalah ...',
     ['Memakai botol berulang membuat limbah plastik berkurang', 'Kantin sekolah menjual berbagai minuman kemasan', 'Botol minum tersedia dalam banyak warna', 'Olahraga membuat tubuh cepat haus'], 0,
     'Kalimat itu memberi alasan mengapa membawa botol sendiri baik. B dan D memang berhubungan dengan minuman, tetapi tidak membantu ide pokok. C hanya fakta lain tentang botol.')+
   ''),
  ('Gagasan pendukung||Ide pendukung harus sejalan',
   p('Tidak semua kalimat yang <b>satu topik</b> adalah ide pendukung. Ide pendukung harus <b>membantu ide pokok</b>. Uji dengan bertanya: “Apakah kalimat ini menjelaskan <b>mengapa</b> atau <b>bagaimana</b> ide pokok itu benar?” Kalimat tentang diskon, harga, atau kebiasaan lain yang tidak menyentuh inti paragraf hanya pengganggu.')+
   coba_teks('Membaca sebelum tidur memberi banyak manfaat. Suasana tenang membuat pikiran lebih rileks. Kebiasaan itu juga menambah kosakata karena kita bertemu kata baru setiap hari.',
     'Kalimat yang mendukung ide pokok “Membaca sebelum tidur memberi banyak manfaat” adalah ...',
     ['Toko buku mengadakan diskon akhir tahun', 'Membaca membantu kita mengenal lebih banyak kata', 'Buku cetak lebih murah daripada buku digital', 'Tidur terlalu larut membuat sulit bangun pagi'], 1,
     '“Mengenal lebih banyak kata” (kosakata bertambah) adalah salah satu manfaat, yaitu alasan yang memperkuat ide pokok. Pilihan lain tidak menjelaskan manfaat membaca sebelum tidur.')+
   ''),
  ('Maksud penulis||Tujuan penulis',
   fig(alur(['Memberi\ninformasi','Mengajak','Menghibur','Menyampaikan\npendapat'],'Empat tujuan penulis',ukuran=12))+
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
   ''),
  ('Maksud penulis||Data sebagai bukti',
   p('Angka, persentase, dan hasil survei adalah <b>data</b>. Penulis memakai data untuk <b>memberi bukti</b> atau <b>informasi</b>, bukan untuk melucu atau mengajak membeli. Tanyakan: “Apa yang dibuktikan oleh angka ini?”')+
   coba_teks('Hasil survei di kelas kami: dari 100 siswa, 62 membawa bekal dari rumah. Alasan terbanyak adalah lebih hemat dan lebih sehat.',
     'Penulis mencantumkan angka “62 dari 100 siswa” terutama untuk ...',
     ['menghibur pembaca dengan cerita lucu', 'mengajak pembaca membeli bekal', 'memberi bukti bahwa banyak siswa membawa bekal', 'menjelaskan cara membuat bekal'], 2,
     'Angka adalah data. Data dipakai penulis untuk memberi bukti atau informasi, di sini bahwa banyak siswa membawa bekal. Teks tidak berisi lelucon, ajakan membeli, atau resep.')+
   ''),
  ('Menyimpulkan||Menyimpulkan isi bacaan',
   fig(alur(['Ide pokok\nbagian 1','Ide pokok\nbagian 2','Simpulan\n(seluruh isi)'],'Simpulan dibuat dari ide pokok tiap bagian'))+
   p('<b>Simpulan</b> adalah ringkasan yang mencakup <b>seluruh</b> isi bacaan, dibuat dari ide pokok tiap bagian. Simpulan yang baik:')+
   ul('<b>Berdasar teks</b>, bukan pendapat atau pengetahuan kamu sendiri.', '<b>Mencakup keseluruhan</b>, bukan satu detail.', '<b>Tidak berlebihan</b>: kata seperti “semua” atau “selalu” jarang tepat bila teks tidak menyebutnya.')+
   coba_teks('Banyak siswa kini berangkat ke sekolah dengan bersepeda. Mereka berangkat lebih pagi karena jalan masih sepi. Sekolah menyediakan tempat parkir khusus sepeda. Menurut mereka, bersepeda membuat badan bugar dan menghemat uang saku.',
     'Simpulan yang tepat dari bacaan tersebut adalah ...',
     ['Semua siswa di sekolah itu wajib berangkat dengan bersepeda', 'Sekolah menyediakan tempat parkir khusus untuk sepeda siswa', 'Bersepeda ke sekolah diminati karena sehat dan hemat', 'Sepeda motor berbahaya sehingga dilarang dibawa siswa'], 2,
     'Simpulan mencakup isi keseluruhan: banyak yang bersepeda dan alasannya (bugar, hemat). A berlebihan karena teks tidak menyebut kewajiban, B hanya satu detail, D tidak ada dalam teks.')+
   ''),
  ('Kembali ke dua temanmu||Jawabannya: kejujuran',
   bacaan('Rani menemukan dompet berisi uang, sempat ragu, lalu mengembalikannya kepada Dito. Sejak itu keduanya berteman.')+
   p('Tanyakan <b>apa yang paling banyak dibahas</b>, lalu periksa apakah simpulan itu <b>mewakili seluruh teks</b>.')+
   tb(['Simpulan', 'Bukti di teks', 'Cakupan'],
      ('<b>Kejujuran</b>', 'Menemukan dompet, tergoda uangnya, teringat pesan jujur, lalu mengembalikannya', '<b>Hampir seluruh teks</b>'),
      ('<b>Persahabatan</b>', 'Hanya kalimat terakhir: Dito menyapa Rani dan mereka berteman', 'Satu kalimat, akibat dari cerita')) +
   p('Jadi yang paling tepat adalah <b>kejujuran</b>. Persahabatan hanya <b>akibat</b> di akhir cerita.')),
  ('Cerita: tema dan amanat||Tema cerita',
   fig(alur(['Kejadian dan\nsikap tokoh','Tema\n(gagasan sentral)','Amanat\n(pesan)'],'Dari kejadian ke tema lalu amanat'))+
   tb(['', 'Tema', 'Amanat'],
      ['Artinya', 'Gagasan sentral atau dasar cerita: “cerita ini tentang apa?”', 'Tanggapan atau pesan yang muncul dari tema: “apa yang bisa kita pelajari?”'],
      ['Bentuk', 'Frasa: “kejujuran”', 'Kalimat saran: “Kita harus jujur…”'])+
   p('Tema dan amanat biasanya <b>tersirat</b>: tidak ditulis langsung, tetapi disimpulkan dari seluruh kejadian dan sikap tokoh.')+
   coba_teks('Rani menemukan dompet berisi uang di bangku taman. Sebenarnya ia sedang butuh uang untuk membeli buku. Namun, ia teringat pesan ibunya. Rani mencari identitas pemilik dompet lewat kartu di dalamnya, lalu mengembalikannya. Pemilik dompet, seorang bapak tua, tersenyum haru.',
     'Tema cerita tersebut adalah ...',
     ['Kebutuhan membeli buku', 'Kejujuran seorang anak', 'Keindahan taman kota', 'Kebiasaan bapak tua kehilangan barang'], 1,
     'Seluruh kejadian bermuara pada Rani yang tetap jujur dan mengembalikan dompet. Membeli buku dan taman hanya bagian cerita, bukan gagasan sentralnya.')+
   ''),
  ('Cerita: tema dan amanat||Amanat cerita',
   p('<b>Amanat</b> adalah pesan yang bisa kita petik dari cerita, biasanya berbentuk <b>kalimat saran</b> (“Kita harus jujur…”). Jangan memilih pilihan yang hanya menceritakan tokoh atau kejadian; amanat harus berlaku juga untuk kita sebagai pembaca.')+
   coba_teks('Rani menemukan dompet berisi uang di bangku taman. Sebenarnya ia sedang butuh uang untuk membeli buku. Namun, ia teringat pesan ibunya. Rani mencari identitas pemilik dompet lewat kartu di dalamnya, lalu mengembalikannya. Pemilik dompet, seorang bapak tua, tersenyum haru.',
     'Amanat yang paling tepat dari cerita tersebut adalah ...',
     ['Anak sebaiknya rajin membaca buku di taman', 'Barang berharga sebaiknya selalu disimpan di tempat aman', 'Kita harus tetap jujur meskipun sedang membutuhkan', 'Orang tua sebaiknya lebih berhati-hati menjaga barangnya'], 2,
     'Amanat berupa pesan: tetap jujur walau sedang butuh. A hanya tentang tokoh, B dan D tidak sesuai dengan inti kejadian.')+
   ''),
  ('Cerita: perubahan||Perubahan tokoh',
   fig(alur(['Awal:\nsifat tokoh','Kejadian\npemicu','Akhir:\nsikap berubah'],'Perubahan tokoh dilihat dari awal dan akhir'))+
   p('Cerita bergerak karena ada <b>perubahan</b>. Bandingkan <b>awal</b> dengan <b>akhir</b>:')+
   ul('<b>Tokoh</b>: sifat atau sikapnya berubah setelah suatu kejadian. Cari kata penanda “dulu” dan “sekarang”, dan perbuatan tokoh.', '<b>Latar</b>: tempat, waktu, atau <b>suasana</b> berubah (misalnya dari riuh menjadi hening).', '<b>Alur</b>: urutan peristiwa yang membuat perubahan itu terjadi.')+
   coba_teks('Dika selalu menyontek saat ulangan. Hari itu ia ketahuan Bu Ani. Bukannya marah, Bu Ani memintanya belajar bersama sepulang sekolah. Seminggu kemudian Dika mengerjakan ulangan sendiri. Nilainya belum bagus, tetapi ia tersenyum puas.',
     'Perubahan sikap Dika dari awal sampai akhir cerita adalah ...',
     ['dari takut pada Bu Ani menjadi berani melawan', 'dari suka menyontek menjadi mau berusaha sendiri', 'dari pintar menjadi malas belajar', 'dari mendapat nilai bagus menjadi nilai jelek'], 1,
     'Di awal Dika menyontek, di akhir ia mengerjakan sendiri dan puas. Teks tidak menyebut ia melawan, malas, atau nilainya turun (nilainya “belum bagus”).')+
   ''),
  ('Cerita: perubahan||Perubahan latar dan suasana',
   p('Latar bukan hanya tempat dan waktu, tetapi juga <b>suasana</b>. Cari kata yang menunjukkan keadaan di <b>awal</b> kutipan, lalu bandingkan dengan keadaan di <b>akhir</b>.')+
   coba_teks('Ruang kelas riuh menjelang bel. Beberapa menit kemudian, setelah Bu Ani membagikan soal, ruangan itu hening. Hanya terdengar suara pensil yang bergesekan dengan kertas.',
     'Perubahan suasana dalam kutipan tersebut adalah ...',
     ['dari sunyi menjadi ramai', 'dari ramai menjadi tegang karena marah', 'dari ramai menjadi sunyi', 'dari sedih menjadi gembira'], 2,
     'Awalnya riuh (ramai), lalu hening (sunyi) setelah soal dibagikan. Teks tidak menyebut marah, sedih, atau gembira.')+
   ''),
],
[],
['<b>Dua teman tadi:</b> simpulan yang tepat mewakili seluruh teks, jadi jawabannya kejujuran; persahabatan hanya akibat di akhir cerita.', '<b>Topik</b> bersifat umum (frasa); <b>ide pokok</b> adalah inti satu paragraf (kalimat).', '<b>Ide pendukung</b> menjelaskan atau memperkuat ide pokok: alasan, contoh, data, akibat.',
 '<b>Tujuan penulis</b> dilihat dari isi dan cara menulis: informasi, ajakan, hiburan, pendapat.', '<b>Simpulan</b> berdasar teks, mencakup seluruh isi, dan tidak berlebihan.',
 '<b>Tema</b> = gagasan sentral cerita; <b>amanat</b> = pesan yang dapat dipetik.', 'Perubahan tokoh dan latar dilihat dengan membandingkan awal dan akhir cerita.'],
[]),
]
def _hero_bin():
    """Gambar pembuka: dua siswi membaca lembar yang sama (gambar AI), simpulannya berbeda (gelembung ditempel)."""
    o = gel_ai(60, 8, 232, 82, 262, 112, 'Intinya:', 'persahabatan')
    o += gel_ai(462, 18, 214, 82, 430, 128, 'Intinya:', 'kejujuran')
    return ai_gambar('https://fkieereilqfiqtjmpher.supabase.co/storage/v1/object/public/quiz-uploads/materi-foto/bin9_koridor_ai.jpg', 'Dua teman membaca teks yang sama: satu menyimpulkan persahabatan, satu menyimpulkan kejujuran', o)

MATERI[0]['hero'] = _hero_bin()
MATERI[0]['hook'] = '<span class="hj">Satu teks, dua teman, dua simpulan berbeda.</span>Siapa yang benar? Jawabannya ada di dalam teks itu sendiri.'
