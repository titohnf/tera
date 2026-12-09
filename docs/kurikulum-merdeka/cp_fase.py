# CP per fase (ringkasan parafrase, dari pengetahuan Claude; BELUM diverifikasi terhadap dokumen resmi BSKAP). Kolom: mapel, fase, kelas, elemen, ringkasan CP
F={'A':'1-2','B':'3-4','C':'5-6','D':'7-9','E':'10','F':'11-12'}
R=[]
def add(m,f,el,cp): R.append((m,f,F[f],el,cp))
# ---------------- Matematika
add('Matematika','A','Bilangan','Membaca, menulis, membandingkan, dan mengurutkan bilangan cacah sampai 100; menjumlah dan mengurang sampai 20 dengan strategi konkret; mengenal pecahan setengah dan seperempat.')
add('Matematika','A','Aljabar','Mengenali, meniru, dan melanjutkan pola gambar/benda/bilangan sederhana; mengisi nilai yang belum diketahui pada kalimat matematika.')
add('Matematika','A','Pengukuran','Membandingkan panjang dan berat dengan satuan tidak baku; mengenal waktu (jam, hari, bulan).')
add('Matematika','A','Geometri','Mengenal bangun datar dan bangun ruang sederhana; menyusun dan menguraikan bangun.')
add('Matematika','A','Analisis Data dan Peluang','Mengumpulkan dan menyajikan data sederhana dalam bentuk benda konkret, gambar, atau tabel.')
add('Matematika','B','Bilangan','Membaca, menulis, membandingkan bilangan cacah sampai puluhan/ratusan ribu; operasi tambah-kurang-kali-bagi; pecahan satuan dan senilai; uang.')
add('Matematika','B','Aljabar','Memperluas pola bilangan dan gambar; menyelesaikan kalimat matematika dengan variabel tidak diketahui; hubungan antaroperasi.')
add('Matematika','B','Pengukuran','Mengukur panjang, berat, waktu, keliling, luas, dan volume dengan satuan baku dan tidak baku.')
add('Matematika','B','Geometri','Mengidentifikasi ciri bangun datar dan ruang; sudut, garis sejajar dan tegak lurus; simetri; transformasi sederhana.')
add('Matematika','B','Analisis Data dan Peluang','Menyajikan data dalam tabel, diagram gambar, diagram batang; menarik kesimpulan; kemungkinan kejadian.')
add('Matematika','C','Bilangan','Bilangan cacah sampai jutaan; operasi hitung campuran; pecahan, desimal, persen; perbandingan sederhana; faktor, KPK, FPB.')
add('Matematika','C','Aljabar','Pola bilangan dan hubungan; persamaan satu langkah; perbandingan dan proporsi sederhana.')
add('Matematika','C','Pengukuran','Keliling dan luas bangun datar gabungan; volume balok dan kubus; satuan waktu, panjang, berat, sudut; skala.')
add('Matematika','C','Geometri','Sifat bangun datar dan ruang; jaring-jaring; koordinat kuadran 1; transformasi (pencerminan, rotasi, translasi).')
add('Matematika','C','Analisis Data dan Peluang','Data tunggal: modus, median, rata-rata; diagram batang dan garis; peluang kejadian sederhana.')
add('Matematika','D','Bilangan','Bilangan bulat, pecahan, desimal, rasio, persen, bilangan berpangkat dan bentuk akar, notasi ilmiah, barisan dan deret aritmetika-geometri, bunga sederhana-majemuk.')
add('Matematika','D','Aljabar','Bentuk aljabar; persamaan dan pertidaksamaan linear satu variabel; sistem persamaan linear dua variabel; relasi dan fungsi linear; persamaan kuadrat.')
add('Matematika','D','Pengukuran','Luas permukaan dan volume bangun ruang sisi datar dan lengkung; Teorema Pythagoras; satuan turunan.')
add('Matematika','D','Geometri','Sudut dan garis; kesebangunan dan kekongruenan; transformasi geometri; bangun ruang; lingkaran.')
add('Matematika','D','Analisis Data dan Peluang','Penyajian dan interpretasi data (histogram, diagram, ukuran pemusatan dan penyebaran); peluang empiris dan teoretis.')
add('Matematika','E','Bilangan','Eksponen, logaritma, bentuk akar, notasi ilmiah, barisan dan deret; penalaran dan permasalahan kontekstual.')
add('Matematika','E','Aljabar dan Fungsi','Persamaan dan fungsi kuadrat; sistem persamaan linear (SPLTV); sistem pertidaksamaan; fungsi eksponen dan logaritma.')
add('Matematika','E','Geometri','Trigonometri (perbandingan sudut, aturan sinus-kosinus); transformasi dan koordinat.')
add('Matematika','E','Analisis Data dan Peluang','Data: ukuran pemusatan, penyebaran, penyajian; peluang majemuk, kombinatorika dasar.')
add('Matematika','F','Bilangan','Matriks dan barisan/deret; matematika keuangan: bunga majemuk, anuitas.')
add('Matematika','F','Aljabar dan Fungsi','Fungsi invers dan komposisi; operasi aljabar fungsi; limit dan turunan (lanjut).')
add('Matematika','F','Geometri','Vektor dan dimensi tiga (lanjut); transformasi.')
add('Matematika','F','Analisis Data dan Peluang','Statistika inferensial dasar, peluang bersyarat, distribusi.')
# ---------------- Bahasa Indonesia
for f,t in (('A','sederhana (kosakata, kalimat pendek) dan cerita anak'),('B','narasi, deskripsi, dan teks informasi sederhana'),('C','teks narasi, eksplanasi, dan prosedur'),('D','teks naratif, deskriptif, argumentasi, eksposisi, puisi, dan teks nonfiksi'),('E','teks sastra dan nonsastra; teks laporan, eksposisi, dan narasi; argumentasi'),('F','teks ilmiah, kritik, esai; kesastraan; penulisan akademik')):
    add('Bahasa Indonesia',f,'Menyimak','Memahami, menanggapi, dan mengevaluasi informasi lisan dari teks '+t+'.')
    add('Bahasa Indonesia',f,'Membaca dan Memirsa','Membaca dan memirsa teks '+t+'; menentukan ide pokok, informasi tersurat dan tersirat; menilai isi.')
    add('Bahasa Indonesia',f,'Berbicara dan Mempresentasikan','Menyampaikan gagasan lisan sesuai konteks dan kaidah; mempresentasikan hasil.')
    add('Bahasa Indonesia',f,'Menulis','Menulis teks '+t+' dengan kaidah ejaan, kosakata, dan kalimat efektif.')
# ---------------- Bahasa Inggris
for f,t in (('A','kosakata dasar, sapaan, dan perintah'),('B','teks pendek dan dialog sederhana'),('C','teks deskriptif dan naratif pendek'),('D','teks deskriptif, naratif, prosedur, pengumuman, dan rekon'),('E','teks naratif, eksposisi, dan hortatory; tata bahasa lanjut'),('F','teks analitis, argumentasi, dan akademik; ujian')):
    add('Bahasa Inggris',f,'Menyimak-Berbicara','Menyimak dan merespons ungkapan/teks lisan ('+t+'); berbicara sesuai konteks.')
    add('Bahasa Inggris',f,'Membaca-Memirsa','Membaca dan memirsa '+t+'; menemukan informasi dan menyimpulkan.')
    add('Bahasa Inggris',f,'Menulis-Mempresentasikan','Menulis dan mempresentasikan '+t+' dengan struktur dan kosakata yang tepat.')
# ---------------- IPAS (A-C) / IPA (D)
for f in 'ABC':
    add('IPAS',f,'Pemahaman IPAS','Mengenal makhluk hidup dan lingkungan, materi dan perubahannya, gaya, energi, bumi dan antariksa, serta masyarakat dan budaya sekitar.')
    add('IPAS',f,'Keterampilan Proses','Mengamati, mempertanyakan, merencanakan dan melakukan percobaan sederhana, mengolah data, dan mengomunikasikan hasil.')
add('IPA','D','Pemahaman IPA','Metode ilmiah dan pengukuran; klasifikasi makhluk hidup; zat dan perubahannya; suhu dan kalor; gerak dan gaya; energi; sistem organ; ekosistem; bumi dan antariksa; listrik, magnet, kimia dasar.')
add('IPA','D','Keterampilan Proses','Merumuskan pertanyaan, merencanakan dan melakukan investigasi, menganalisis data, dan mengomunikasikan hasil.')
# ---------------- IPS
add('IPS','D','Pemahaman Konsep','Interaksi sosial dan ruang (kondisi geografis, sumber daya alam, penduduk); kegiatan ekonomi dan perdagangan; perubahan sosial, sejarah dan kebudayaan Indonesia.')
add('IPS','D','Keterampilan Proses','Mengamati, mengumpulkan data, menganalisis, dan mengomunikasikan fenomena sosial.')
# ---------------- Pancasila
for f in 'ABCDEF':
    for el in ('Pancasila','UUD NRI Tahun 1945','Bhinneka Tunggal Ika','Negara Kesatuan Republik Indonesia'):
        add('Pendidikan Pancasila',f,el,'Memahami dan menerapkan nilai-nilai/unsur '+el+' sesuai kedalaman fase '+f+' dalam kehidupan sehari-hari.')
# ---------------- PAI
for f in 'ABCDEF':
    for el in ('Al-Qur\'an dan Hadis','Akidah','Akhlak','Fikih','Sejarah Peradaban Islam'):
        add('Pendidikan Agama Islam',f,el,'Memahami dan mengamalkan materi '+el+' sesuai fase '+f+'.')
# ---------------- PJOK
for f in 'ABCDEF':
    for el in ('Keterampilan Gerak','Pengetahuan Gerak','Pemanfaatan Gerak','Pengembangan Karakter dan Internalisasi Nilai-Nilai Gerak'):
        add('PJOK',f,el,'Mempraktikkan dan memahami '+el.lower()+' melalui permainan, senam, atletik, aktivitas air, kebugaran, dan gaya hidup sehat (fase '+f+').')
# ---------------- Informatika
for f in 'DEF':
    for el in ('Berpikir Komputasional','Teknologi Informasi dan Komunikasi','Sistem Komputer','Jaringan Komputer dan Internet','Analisis Data','Algoritma dan Pemrograman','Dampak Sosial Informatika','Praktik Lintas Bidang'):
        add('Informatika',f,el,'Menguasai '+el+' sesuai fase '+f+' (dari penerapan dasar sampai pemecahan masalah dan proyek).')
# ---------------- Seni
for f in 'ABCDEF':
    add('Seni Budaya',f,'Mengalami','Mengenali dan merasakan karya seni (rupa, musik, tari, teater) di lingkungan.')
    add('Seni Budaya',f,'Menciptakan','Berkarya menggunakan unsur, teknik, dan media seni sesuai fase '+f+'.')
    add('Seni Budaya',f,'Merefleksikan','Menanggapi dan menilai karya seni diri dan orang lain.')
    add('Seni Budaya',f,'Berpikir dan Bekerja Artistik','Merancang, memecahkan masalah, dan berkolaborasi dalam proses berkarya.')
    add('Seni Budaya',f,'Berdampak','Memanfaatkan seni untuk kehidupan dan lingkungan.')
# ---------------- IPA/IPS SMA (fase E-F)
add('Fisika','E','Pemahaman Fisika','Besaran dan satuan, pengukuran, vektor sederhana, kinematika dan dinamika gerak, usaha dan energi, kalor, gelombang, fluida (fase E-F awal).')
add('Fisika','F','Pemahaman Fisika','Gerak harmonik, gelombang, listrik statis dan dinamis, magnet, optik, relativitas dasar, fisika modern.')
add('Fisika','E','Keterampilan Proses','Merumuskan masalah, merancang dan melakukan percobaan, menganalisis dan menyimpulkan data.')
add('Kimia','E','Pemahaman Kimia','Ilmu kimia dan keselamatan kerja; struktur atom dan sifat periodik; ikatan kimia; stoikiometri; larutan elektrolit; reaksi redoks.')
add('Kimia','F','Pemahaman Kimia','Termokimia, laju reaksi, kesetimbangan, asam-basa dan larutan penyangga, sel elektrokimia, kimia organik dan polimer.')
add('Kimia','E','Keterampilan Proses','Merumuskan hipotesis, melakukan praktikum, menyajikan dan menyimpulkan data.')
add('Biologi','E','Pemahaman Biologi','Ruang lingkup biologi, keanekaragaman hayati, virus dan monera, protista dan fungi, tumbuhan dan hewan, ekosistem dan perubahan lingkungan.')
add('Biologi','F','Pemahaman Biologi','Sel, jaringan, sistem organ, pertumbuhan dan perkembangan, metabolisme, pewarisan sifat, evolusi, bioteknologi.')
add('Biologi','E','Keterampilan Proses','Observasi, eksperimen, dan komunikasi hasil sesuai metode ilmiah.')
add('Ekonomi','E','Pemahaman Ekonomi','Masalah ekonomi dan kegiatan ekonomi; permintaan-penawaran dan pasar; lembaga keuangan; ketenagakerjaan; perdagangan dan pasar modal (fase E-F).')
add('Ekonomi','F','Pemahaman Ekonomi','Pendapatan nasional; pertumbuhan dan pembangunan; kebijakan fiskal-moneter; ekonomi internasional; akuntansi dasar.')
add('Geografi','E','Pemahaman Geografi','Konsep dan pendekatan geografi; litosfer, atmosfer, hidrosfer; sumber daya; peta dan SIG; wilayah dan penduduk.')
add('Geografi','F','Pemahaman Geografi','Penginderaan jauh dan SIG; pembangunan wilayah; mitigasi bencana; geografi regional Indonesia dan dunia.')
add('Sejarah','E','Pemahaman Konsep','Berpikir kronologis dan sebab-akibat; kerajaan Hindu-Buddha dan Islam; kolonialisme di Indonesia.')
add('Sejarah','F','Pemahaman Konsep','Pergerakan nasional, proklamasi dan revolusi, demokrasi liberal, Orde Lama dan Baru, Reformasi, sejarah dunia.')
add('Sosiologi','E','Pemahaman Konsep','Fungsi sosiologi, interaksi sosial, kelompok dan konflik, keberagaman, perubahan sosial.')
add('Sosiologi','F','Pemahaman Konsep','Penelitian sosial, masalah sosial, globalisasi, ketimpangan, perubahan dan pembangunan.')
add('Matematika Lanjut','F','Pemahaman','Barisan dan deret lanjut, limit, turunan dan integral, matriks, vektor, program linear, statistika inferensial, transformasi (fase F).')
