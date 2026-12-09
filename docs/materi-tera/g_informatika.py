from svg import *

G = {
 ('Kelas 7','Sistem komputer',1): fig(alur(['Input\nkeyboard','Proses\nCPU','Output\nmonitor'],'Alur kerja komputer: input, proses, output'),'Data masuk, diolah, lalu ditampilkan; hasilnya bisa disimpan.'),
 ('Kelas 7','Berpikir komputasional',0): fig(kisi([('Dekomposisi','pecah masalah'),('Pola','cari kesamaan'),('Abstraksi','fokus yang penting'),('Algoritma','langkah berurutan')],'Empat pilar berpikir komputasional'),''),
 ('Kelas 7','Jaringan dan internet',0): fig(bintang('Switch',['PC 1','PC 2','Printer','Laptop'],'Jaringan LAN dengan satu pusat'),'LAN: perangkat dalam satu gedung terhubung lewat satu pusat.'),
 ('Kelas 7','Keamanan digital',2): fig(alur(['Kata sandi','Kode dari\nponsel','Akun aman'],'Autentikasi dua langkah',['kuning','ungu','hijau'],ukuran=11),'Dua bukti sebelum akun terbuka.'),
 ('Kelas 7','Algoritma dan pemrograman dasar',0): fig(diagram_alir('Diagram alir dengan percabangan'),'Diagram alir: keputusan memilih jalur ya atau tidak.'),
 ('Kelas 7','Analisis data sederhana',1): fig(kisi([('Batang','bandingkan kategori'),('Garis','tren waktu'),('Lingkaran','persentase bagian')],'Tiga jenis grafik dan kegunaannya',kolom=3,tinggi_sel=64,ukuran=11),''),
 ('Kelas 8','Algoritma percabangan dan perulangan',0): fig(alur(['Kondisi?','Benar:\njalankan if','Salah:\njalankan else'],'Alur percabangan',['kuning','hijau','merah'],ukuran=11),''),
 ('Kelas 8','Jaringan komputer',0): fig(bintang('Switch',['PC','Laptop','Server','Wi-Fi'],'Topologi bintang'),'Topologi bintang: jika satu kabel putus, perangkat lain tetap bekerja.'),
 ('Kelas 9','Abstraksi dan algoritma',1): fig(kisi([('Abstraksi','sembunyikan detail'),('Efisien','langkah sedikit'),('Fungsi','kode dipakai ulang')],'Abstraksi, efisiensi, fungsi',kolom=3,tinggi_sel=64,ukuran=11),''),
 ('Kelas 10','Jaringan dan internet',0): fig(lapis(['Aplikasi','Presentasi','Sesi','Transport','Jaringan','Tautan data','Fisik'],'Tujuh lapisan model OSI'),'Tujuh lapisan model OSI, dari atas ke bawah.'),
 ('Kelas 10','Sistem komputer dan sistem operasi',0): fig(lapis(['Aplikasi (peramban, game)','Sistem operasi (ada kernel)','Perangkat keras (CPU, RAM)'],'Posisi sistem operasi',tinggi_baris=34,ukuran=11),'Sistem operasi menjadi perantara aplikasi dan perangkat keras.'),
 ('Kelas 11','Struktur data',0): fig(tumpuk(['A','B','C'],'Stack: LIFO'),'') + fig(antrean(['1','2','3','4'],'Queue: FIFO'),'Stack: yang masuk terakhir keluar pertama. Queue: yang masuk pertama keluar pertama.'),
 ('Kelas 11','Keamanan jaringan',0): fig(alur(['Internet','Firewall\n(penyaring)','Jaringan kita'],'Firewall menyaring lalu lintas',['abu','merah','hijau'],ukuran=11),'Firewall menyaring lalu lintas yang masuk ke jaringan.'),
 ('Kelas 11','Algoritma lanjut',1): fig(alur(['Data:\n1 3 5 7 9','Tengah\n= 5','7 > 5:\nkanan','Ketemu:\n7'],'Langkah pencarian biner',['biru','kuning','ungu','hijau'],tinggi=96,ukuran=10),'Setiap langkah membuang setengah data (data harus terurut).'),
 ('Kelas 11','Pengembangan aplikasi web',0): fig(kisi([('HTML','struktur'),('CSS','tampilan'),('JavaScript','interaksi')],'Tiga bahasa web',kolom=3,tinggi_sel=64,ukuran=11),''),
 ('Kelas 11','Pemrograman berorientasi objek',0): fig(pohon('Hewan',['Kucing','Burung','Ikan'],'Pewarisan kelas'),'Pewarisan: kelas turunan mewarisi sifat kelas induk.'),
 ('Kelas 12','Analisis data besar',0): fig(kisi([('Volume','data sangat besar'),('Velocity','datang sangat cepat'),('Variety','ragam format')],'Tiga ciri big data (3V)',kolom=3,tinggi_sel=64,ukuran=11),''),
}


def _k(items, label, kolom=None, **kw):
    kolom = kolom or (3 if len(items) == 3 else 2)
    return kisi(items, label, kolom=kolom, **({'tinggi_sel': 64, 'ukuran': 11} if kolom == 3 else {}) | kw)

G.update({
 ('Kelas 7','Keamanan digital',1): fig(_k([('Malware','perangkat lunak\nberbahaya'),('Phishing','menipu untuk\nmencuri data'),('Antivirus','melindungi\ndari malware')],'Ancaman dan perlindungan'),''),
 ('Kelas 7','Dampak sosial informatika',1): fig(_k([('Positif','akses informasi\nkomunikasi cepat'),('Negatif','kecanduan\nperundungan siber\nhoaks')],'Dampak positif dan negatif',tinggi_sel=78),''),
 ('Kelas 7','Praktik lintas bidang',1): fig(alur(['Perencanaan','Pelaksanaan','Evaluasi'],'Tahapan proyek',ukuran=11),'Dokumentasikan hasil proyek.'),
 ('Kelas 8','Dekomposisi dan pola',0): fig(pohon('Pesta ulang tahun',['Tamu','Makanan','Dekorasi','Acara'],'Dekomposisi masalah pesta'),'Dekomposisi: masalah besar dipecah jadi bagian kecil.'),
 ('Kelas 8','Jejak digital',0): fig(_k([('Aktif','unggahan, komentar,\nfoto yang dikirim'),('Pasif','riwayat penelusuran,\nlokasi, cookie')],'Jejak digital aktif dan pasif',tinggi_sel=74),''),
 ('Kelas 8','Analisis data',0): fig(alur(['Kumpul','Bersih','Olah','Visual','Simpul'],'Tahapan analisis data',ukuran=10),'Tahap pertama: mengumpulkan data.'),
 ('Kelas 8','Pemrograman blok/teks',1): fig(_k([('Integer','bilangan bulat\n12'),('Float','desimal\n3.5'),('String','teks\n"Halo"'),('Boolean','benar/salah\nTrue')],'Empat tipe data',tinggi_sel=68),''),
 ('Kelas 8','Dampak teknologi',0): fig(_k([('Otomatisasi','tugas rutin'),('E-commerce','jual beli daring'),('E-waste','limbah elektronik'),('Kesenjangan','beda akses digital')],'Dampak teknologi',tinggi_sel=60),''),
 ('Kelas 8','Praktik lintas bidang',0): fig(alur(['Tentukan\nmasalah','Rancang','Buat','Uji','Presentasi'],'Tahapan proyek lintas bidang',ukuran=9),'Tahap pertama: menentukan masalah.'),
 ('Kelas 9','Pemrograman lanjutan',0): fig(_k([('Bersarang','perulangan di\ndalam perulangan'),('Array','banyak data,\nsatu variabel'),('String','teks'),('Rekursi','fungsi memanggil\ndirinya sendiri')],'Konsep pemrograman lanjutan',tinggi_sel=68),''),
 ('Kelas 9','Basis data sederhana',0): fig(_k([('Tabel','kumpulan data'),('Record','satu baris'),('Field','satu kolom'),('Kunci utama','unik, penanda baris')],'Unsur basis data',tinggi_sel=60),''),
 ('Kelas 9','Etika dan keamanan digital',0): fig(_k([('Hak cipta','melindungi karya\norisinal'),('Plagiarisme','menyalin tanpa izin'),('Enkripsi','mengacak data'),('Antivirus','melawan malware')],'Etika dan keamanan',tinggi_sel=64),''),
 ('Kelas 9','Kecerdasan artifisial pengantar',0): fig(alur(['Data','Belajar\n(model)','Prediksi'],'Cara machine learning bekerja',['biru','ungu','hijau'],ukuran=11),'Machine learning belajar dari data.'),
 ('Kelas 9','Analisis data dan visualisasi',0): fig(_k([('Batang','bandingkan'),('Garis','tren waktu'),('Lingkaran','persentase')],'Memilih grafik'),'Outlier: data yang jauh berbeda dari lainnya.'),
 ('Kelas 9','Proyek kolaborasi',0): fig(_k([('Bagi tugas','peran jelas'),('Dokumen bersama','kerja daring'),('Kontrol versi','lacak perubahan'),('Evaluasi','setelah selesai')],'Unsur proyek kolaborasi',tinggi_sel=60),''),
 ('Kelas 10','Berpikir komputasional',0): fig(_k([('Dekomposisi','pecah proyek'),('Pola','prediksi'),('Abstraksi','ambil yang penting'),('Algoritma','langkah runtut')],'Berpikir komputasional pada proyek',tinggi_sel=60),''),
 ('Kelas 10','Analisis data',0): fig(alur(['Kumpul','Bersih','Olah','Visual','Simpul'],'Alur analisis data',ukuran=10),''),
 ('Kelas 10','Algoritma dan pemrograman',0): fig(alur(['Mulai','Cek elemen\n1 per 1','Ketemu?\nberhenti'],'Pencarian linear',['hijau','kuning','biru'],ukuran=11),'Pencarian linear memeriksa elemen satu per satu.'),
 ('Kelas 10','Proyek informatika',0): fig(alur(['Rencana','Desain','Bangun','Uji','Pelihara'],'Siklus hidup proyek',ukuran=9),'Prototipe: model awal produk.'),
 ('Kelas 10','Praktik lintas bidang',0): fig(alur(['Biologi','+','Informatika','=','Bioinformatika'],'Bioinformatika',['hijau','abu','biru','abu','ungu'],ukuran=10),'Bioinformatika menggabungkan biologi dan informatika.'),
 ('Kelas 10','Dampak sosial informatika',0): fig(_k([('Positif','komunikasi mudah,\nakses ilmu luas'),('Negatif','ketergantungan,\nhoaks, privasi')],'Dampak sosial',tinggi_sel=70),''),
 ('Kelas 11','Basis data',0): fig(alur(['Tabel siswa\nNIS (kunci utama)','kunci asing','Tabel nilai\nNIS'],'Relasi antar tabel',['biru','abu','hijau'],ukuran=10,tinggi=90),'Kunci asing menghubungkan satu tabel ke tabel lain.'),
 ('Kelas 11','Algoritma lanjut',0): fig(alur(['fakt(3)','3 × fakt(2)','2 × fakt(1)','kasus dasar\n= 1'],'Rekursi faktorial',['biru','kuning','ungu','hijau'],ukuran=9,tinggi=90),'Rekursi berhenti di kasus dasar.'),
 ('Kelas 11','Kecerdasan artifisial',0): fig(alur(['Data\nlatih','Model','Data\nuji'],'Melatih dan menguji model',['biru','ungu','hijau'],ukuran=11),'Overfitting: bagus di data latih, buruk di data baru.'),
 ('Kelas 11','Proyek',0): fig(alur(['Analisis','Desain','Bangun','Uji','Rilis'],'Tahap proyek perangkat lunak',ukuran=10),'Agile: siklus pendek, iteratif, dan adaptif.'),
 ('Kelas 12','Kecerdasan artifisial lanjutan',0): fig(alur(['Masukan','Lapisan\ntersembunyi','Keluaran'],'Jaringan saraf tiruan',['biru','ungu','hijau'],ukuran=10),'Deep learning memakai jaringan saraf berlapis.'),
 ('Kelas 12','Etika dan hukum teknologi',0): fig(_k([('HKI','karya dan penemuan'),('UU ITE','informasi dan\ntransaksi elektronik'),('Data pribadi','menjaga privasi')],'Hukum teknologi'),''),
 ('Kelas 12','Proyek lanjutan',0): fig(_k([('Risiko','dikelola'),('SRS','dokumen kebutuhan'),('Git','kerja tim'),('Retrospektif','belajar dari proses')],'Unsur proyek lanjutan',tinggi_sel=60),''),
 ('Kelas 12','Portofolio proyek',0): fig(_k([('Karya','hasil proyek'),('Dokumentasi','tujuan dan peran'),('GitHub','kode tersimpan'),('Refleksi','pelajaran')],'Isi portofolio',tinggi_sel=60),''),
 ('Kelas 12','Karier bidang teknologi',0): fig(_k([('Pengembang','perangkat lunak'),('Analis data','mengolah data'),('Keamanan siber','melindungi sistem'),('UI/UX','desain pengalaman')],'Profesi teknologi',tinggi_sel=60),''),
 ('Kelas 12','Pengembangan aplikasi',0): fig(_k([('Kebutuhan','awal pengembangan'),('UI','tampilan'),('UX','pengalaman'),('Basis data','simpan data')],'Unsur pengembangan aplikasi',tinggi_sel=60),''),
})

G[('Kelas 7','Sistem komputer',0)] = fig(_k([('Hardware','perangkat keras\n(bisa disentuh)'),('Software','perangkat lunak\n(program)'),('Brainware','pengguna\n(manusia)')],'Tiga unsur sistem komputer'),'')

def pasang(materi):
    for m in materi:
        for (kelas, topik, idx), gambar in G.items():
            if m['kelas'] == kelas and m['topik'] == topik and idx < len(m['konsep']):
                j, h = m['konsep'][idx]
                # Petak ikon (kisi) hanya hiasan: dilewati. Diagram alur, jaringan, lapisan, dll. tetap dipakai.
                if 'r="34"' in gambar: continue
                if 'class="gambar"' not in h: m['konsep'][idx] = (j, gambar + h)
