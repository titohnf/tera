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

def pasang(materi):
    for m in materi:
        for (kelas, topik, idx), gambar in G.items():
            if m['kelas'] == kelas and m['topik'] == topik and idx < len(m['konsep']):
                j, h = m['konsep'][idx]
                if 'class="gambar"' not in h: m['konsep'][idx] = (j, gambar + h)
