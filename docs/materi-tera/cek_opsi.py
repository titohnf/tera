"""Pengecoh pilihan ganda untuk Cek pemahaman Informatika, berurutan sesuai m_informatika2 lalu m_informatika3."""
import re, sys
D = [
 ["Monitor, keyboard, dan mouse","CPU, RAM, dan hard disk","Input, proses, dan output"],["Output","Proses","Penyimpanan"],["Karena CPU paling besar ukurannya","Karena CPU menampilkan gambar di layar","Karena CPU menyimpan semua berkas selamanya"],["Perangkat keras","Aplikasi pengolah kata","Perangkat output"],
 ["Dekomposisi","Abstraksi","Algoritma"],["Dekomposisi","Pengenalan pola","Algoritma"],["Dekomposisi","Abstraksi","Pengenalan pola"],["Pengenalan pola","Abstraksi","Menulis kode program"],
 ["WAN","MAN","Internet"],["Nama domain","Alamat email","Kata sandi"],["Switch","Kabel LAN","Monitor"],["World Wide Wire","Web Wide World","Wireless Wide Web"],
 ["Hanya huruf kecil","Tanggal lahir","Nama sendiri"],["Aplikasi pelindung komputer","Perangkat keras tambahan","Program pengolah kata"],["Memperbaiki jaringan yang rusak","Membersihkan data dari virus","Mempercepat koneksi internet"],["Mempercepat koneksi","Menghemat kuota","Menyimpan kata sandi"],
 ["Panjang dan rumit","Tanpa akhir","Hanya dimengerti pembuatnya"],["Kabel jaringan","Isi basis data","Tampilan layar komputer"],["Mencetak hasil","Menghubungkan jaringan","Menggambar grafik"],["for","while","print"],
 ["2","6","12"],["Diagram garis","Diagram lingkaran","Tabel"],["Kesimpulan akhir","Grafik","Program komputer"],["Diagram batang","Diagram lingkaran","Diagram alur"],
 ["Kecanduan gawai","Perundungan siber","Penyebaran hoaks"],["Belajar daring lebih mudah","Komunikasi makin cepat","Akses informasi luas"],["Berita yang benar","Opini pribadi","Iklan produk"],["Menyebarkan data pribadi orang lain","Berkomentar kasar","Membagikan berita tanpa memeriksa"],
 ["Perencanaan","Menentukan masalah","Pembuatan produk"],["Buku tulis","Kalkulator","Papan tulis di kelas"],["Bermain gim sendirian","Menghapus berkas lama","Mengganti kabel listrik"],["Dibuang setelah selesai","Disimpan sendiri tanpa dibagikan","Tidak perlu dicatat"],
 ["Menggabungkan beberapa masalah","Mengabaikan detail","Menulis kode program"],["Perbedaan yang acak","Kesalahan data","Detail terkecil saja"],["Memecah masalah","Mengulang instruksi","Menyalin solusi lama"],["Masalah makin rumit","Kode makin panjang","Data makin banyak"],
 ["Jejak kaki di tanah","Data yang sengaja dihapus","Kabel yang terpasang"],["Unggahan foto","Komentar di media sosial","Status yang diketik sendiri"],["Membagikan semua data pribadi","Berkomentar kasar","Menghapus semua akun"],["Nama panggilan","Hobi","Hasil lomba sekolah"],
 ["Membuat grafik","Menarik kesimpulan","Membersihkan data"],["Menambah jumlah data","Memperindah tampilan","Mengubah semua nilai jadi sama"],["Menyimpan data lebih lama","Mempercepat internet","Menghapus data"],["Nilai terbesar","Rata-rata","Nilai yang paling sering muncul"],
 ["Perulangan","Variabel","Fungsi"],["Menyimpan data","Mencetak satu kali","Menghapus variabel"],["Selama kondisi tidak diketahui","Satu kali saja","Tanpa batas selamanya"],["Eksekusi blok else","Program berhenti","Pesan kesalahan"],
 ["Satu kabel utama","Jaringan melingkar","Tanpa perangkat pusat"],["FTP","SMTP","SSH"],["IP","DNS","HTML"],["Berkabel","Tanpa perangkat","Hanya untuk satu komputer"],
 ["Mengetik sintaks rumit","Menghafal semua perintah","Menjalankan program tanpa komputer"],["Scratch","Excel","Paint"],["Menulis program baru","Menghapus program","Menjalankan program lebih cepat"],["Float","String","Boolean"],
 ["Menambah pekerjaan manual","Menghilangkan semua pekerjaan","Tidak ada pengaruh"],["Jual beli langsung di pasar","Pengiriman surat","Belajar di kelas"],["E-commerce","E-mail","E-book"],["Perbedaan merek gawai","Perbedaan warna layar","Perbedaan kecepatan mengetik"],
 ["Membuat produk","Presentasi","Evaluasi"],["Penjual baju","Dokter gigi","Pemain musik"],["Menyembunyikan hasil","Menghitung nilai","Menghapus dokumentasi"],["Dua bahasa pemrograman","Dua komputer","Dua jaringan"],
 ["Semua detail","Kode program","Data pengguna"],["Menggunakan langkah paling banyak","Tidak pernah selesai","Memakai perangkat mahal"],["Bahasa pemrograman resmi","Kode mesin","Gambar diagram"],["Menghapus instruksi","Menyimpan gambar","Menambah panjang program"],
 ["Dua perulangan terpisah","Perulangan tanpa akhir","Perulangan yang dihentikan"],["Satu data saja","Gambar saja","Hanya angka desimal"],["Perulangan dengan for","Fungsi tanpa isi","Variabel global"],["Integer","Boolean","Float"],
 ["Data acak tanpa aturan","Hanya gambar","Hanya program"],["Field","Tabel","Kolom"],["Boleh sama","Boleh kosong","Selalu angka desimal"],["HTML","Python","CSS"],
 ["Kata sandi","Alamat IP","Perangkat keras"],["Parafrase","Mengutip dengan sumber","Menulis ulang dengan kata sendiri"],["Mempercepat data","Menghapus data","Memperbesar berkas"],["Debu","Kerusakan kabel","Mati listrik"],
 ["Komputer yang bisa berpikir bebas","Kecepatan internet","Program yang hanya menyimpan data"],["Kalkulator biasa","Lampu senter","Jam dinding"],["Aturan manual saja","Perangkat keras","Kabel jaringan"],["Kecepatan prosesor","Warna antarmuka","Harga perangkat"],
 ["Membandingkan kategori","Menunjukkan bagian dari keseluruhan","Menampilkan data tunggal"],["Tren waktu","Perbandingan banyak kategori","Hubungan dua variabel"],["Data yang paling sering muncul","Rata-rata data","Data yang hilang"],["Kalimat panjang","Kode program","Suara"],
 ["Satu orang bekerja sendiri","Tanpa komunikasi","Hanya perangkat mahal"],["Buku catatan pribadi","Kalkulator","Papan tulis di rumah"],["Menghapus riwayat","Menggandakan komputer","Mempercepat internet"],["Sebelum dimulai","Di tengah perencanaan","Saat memilih nama"],
 ["Variabel, fungsi, array, objek","Input, proses, output, simpan","Data, informasi, jaringan, aplikasi"],["Variabel, fungsi, kelas","Input, proses, output","Dekomposisi, pola, abstraksi"],["Integer","Boolean","Array"],["Kata sandi","Alamat IP","Perangkat keras"],
 ["Dekomposisi","Abstraksi","Pengenalan pola"],["Menggabungkan semua tugas jadi satu","Menghapus detail","Menyalin proyek orang lain"],["Membuat masalah lebih rumit","Menghapus data","Memperlambat program"],["Warna tampilan","Panjang kode","Merek komputer"],
 ["Penyajian grafik","Penarikan kesimpulan","Pembersihan data"],["3","5","6"],["Menghapus data","Mengubah tipe data","Membuat animasi"],["Nilai rata-rata","Data yang hilang","Urutan data"],
 ["4","5","8"],["Sistem operasi","Bahasa pemrograman","Jenis kabel"],["Mengamankan data","Mempercepat kabel","Menyimpan kata sandi"],["Panjang kabel","Jumlah perangkat","Keamanan jaringan"],
 ["Mencetak dokumen","Membuat grafik","Mengubah kabel"],["Windows","macOS","Ubuntu Server"],["Antarmuka grafis","Aplikasi pengolah kata","Perangkat keras"],["Mengatur jaringan","Mengatur suhu CPU","Mengatur layar"],
 ["Elemen terbesar saja","Setengah elemen","Elemen secara acak"],["Pencarian linear","Pencarian biner","Perulangan while"],["Lama baterai","Ukuran layar","Harga perangkat"],["Mengulang satu kali","Mengulang selama kondisi salah","Menghentikan program"],
 ["Perencanaan","Pengujian","Analisis kebutuhan"],["Produk akhir yang dijual","Laporan keuangan","Perangkat keras"],["Menambah fitur","Memperindah tampilan","Menghapus dokumentasi"],["Kata sandi proyek","Kode virus","Daftar harga"],
 ["Matematika dan seni","Kimia dan sejarah","Fisika dan olahraga"],["Satu orang saja","Tanpa rencana","Tanpa komunikasi"],["Solusi lebih sempit","Pekerjaan lebih sedikit","Tidak ada manfaat"],["Dua bahasa pemrograman","Dua komputer","Dua jaringan"],
 ["Ketergantungan gawai","Hoaks","Perundungan siber"],["Kemudahan komunikasi","Akses informasi luas","Belajar lebih mudah"],["Membagikan data orang lain","Menyalin karya tanpa izin","Berkomentar kasar"],["Kemampuan memperbaiki komputer","Kemampuan mengetik cepat","Kemampuan merakit perangkat"],
 ["FIFO","Acak","Prioritas tertinggi"],["LIFO","Acak","Urutan abjad"],["Acak tanpa urutan","Hanya di akhir","Terhubung lewat penunjuk"],["Indeks berurutan","Kolom dan baris","Kunci dan nilai saja"],
 ["Mempercepat koneksi","Menyimpan berkas","Menghapus virus"],["Data yang lebih besar","Grafik","Data terbuka"],["Menambah kecepatan","Menyimpan data","Menghapus iklan"],["Mencuri kata sandi","Menyebarkan hoaks","Mempercepat jaringan"],
 ["INSERT","DELETE","UPDATE"],["Kunci utama","Kolom kosong","Indeks acak"],["Menambah duplikasi data","Memperbesar ukuran tabel","Menghapus semua relasi"],["Node dan edge","Kelas dan objek","Fungsi dan variabel"],
 ["Perulangan tak terbatas","Variabel global","Array"],["Acak","Terbalik","Besar saja"],["O(n)","O(n²)","O(1)"],["Menggabungkan semua masalah","Mengulang tanpa henti","Menghapus data"],
 ["Tabel dan kolom","Variabel dan array","Fungsi dan prosedur saja"],["Menampilkan data internal","Menghapus kelas","Membuat banyak objek"],["Menghapus kelas induk","Menggandakan objek","Menyembunyikan data"],["Satu bentuk saja","Tanpa bentuk","Bentuk tetap"],
 ["CSS","JavaScript","Python"],["HTML","JavaScript","SQL"],["HTML","CSS","SQL"],["Menyimpan basis data","Membuat kode","Mengatur kabel"],
 ["Dekomposisi","Normalisasi","Enkripsi"],["Menguji model","Menghapus model","Mencetak data"],["Model tidak bisa belajar","Model terlalu sederhana","Model tidak butuh data"],["Kalkulator","Kamera biasa","Lampu"],
 ["Pengujian","Rilis","Pemeliharaan"],["Berurutan kaku","Tanpa perencanaan","Tidak melibatkan pengguna"],["Seluruh sistem","Jaringan","Tampilan saja"],["Sebelum pengujian","Sebelum desain","Saat perencanaan awal"],
 ["Volume kecil, lambat, seragam","Hanya data teks","Hanya data angka"],["Buku catatan","Kalkulator","Kertas ujian"],["Tebakan acak","Data masa depan","Dugaan pribadi"],["Microsoft Word","Paint","Notepad"],
 ["Tabel relasional","Diagram alur","Kumpulan aturan manual"],["Perangkat keras","Kecepatan internet","Warna antarmuka"],["Gambar saja","Suara saja","Kabel jaringan"],["Kerahasiaan penuh","Kecepatan saja","Biaya murah"],
 ["Kata sandi","Perangkat keras","Jaringan"],["Lalu lintas jalan","Pajak","Pendidikan"],["Menjual data","Menyebarkan data","Menghapus akun"],["Berbagi tugas","Menghargai privasi","Mengutip sumber"],
 ["Git","SQL","HTML"],["SRS","SQL","CSS"],["Menghapus kesalahan","Menambah biaya","Mengganti tim"],["Hanya kode","Hanya desain","Tanpa dokumentasi"],
 ["FIFO","Acak","Prioritas"],["INSERT","DELETE","UPDATE"],["Acak","Terbalik","Besar saja"],["Model tidak belajar","Model terlalu sederhana","Model tanpa data"],
 ["Hanya nilai ujian","Hanya foto","Hanya kata sandi"],["Berbelit-belit","Tanpa tujuan","Hanya teks panjang"],["Disket","Flash disk saja","Buku catatan"],["Hanya pujian","Hanya kesalahan orang lain","Hanya nilai"],
 ["Pengemudi taksi","Penjahit","Petani"],["Menghafal rumus","Mengetik cepat","Menghindari perubahan"],["Daftar harga","Catatan pribadi","Kata sandi"],["Menghindari ujian","Menambah gaji pasti","Mengganti ijazah"],
 ["Pengujian","Perilisan","Pemeliharaan"],["User Internet","Unit Interface","Universal Input"],["Kecepatan prosesor","Ukuran penyimpanan","Merek perangkat"],["Menghapus data","Mencetak data","Mengatur tampilan"],
]
# pertanyaan yang kurang jelas bila dibaca tanpa konteks: diganti kalimat lengkap (indeks urut)
STEM = {0: 'Tiga unsur sistem komputer adalah?', 96: 'Pilar berpikir komputasional selain dekomposisi, pola, dan abstraksi adalah?', 116: 'Tahap proyek setelah desain adalah?',
        119: 'Dokumentasi proyek berisi?', 121: 'Proyek lintas bidang membutuhkan?', 122: 'Manfaat proyek lintas bidang adalah?', 123: 'Proyek lintas bidang menggabungkan?',
        126: 'Etika digital berarti?', 176: 'Stack bekerja dengan prinsip?', 177: 'Perintah SQL untuk mengambil data adalah?', 178: 'Pencarian biner membutuhkan data yang?', 179: 'Overfitting berarti?'}

def tabel():
    """{(kelas, topik, pertanyaan): (pertanyaan_baru, [pengecoh], indeks)}"""
    import importlib
    for nama in ('m_informatika2', 'm_informatika3'): importlib.import_module(nama)
    out = {}; n = 0
    for nama in ('m_informatika2', 'm_informatika3'):
        for t in sys.modules[nama].MATERI:
            for q, a in t['cek']:
                out[(t['kelas'], t['topik'], q)] = (STEM.get(n, q), D[n], n); n += 1
    assert n == len(D) == 192, (n, len(D))
    return out
