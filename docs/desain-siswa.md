# Bahasa desain Tera Siswa

Berlaku untuk seluruh permukaan siswa: `/siswa`, `/mandiri`, `/umum`, `/belajar`.
Tujuannya satu: layar-layarnya tampak satu aplikasi, dan setiap pilihan visual
membawa arti — bukan hiasan.

## Arah: bermain di semua layar
Seluruh permukaan siswa terasa seperti permainan, bukan dasbor: benda yang bisa
diketuk terlihat bisa ditekan (bertebing), huruf tebal dan besar, warna jenuh
dan bermakna. Tidak ada layar "serius yang datar" — Try Out, Latihan Soal, dan
Profil memakai bahasa yang sama dengan Misi.

## Warna — setiap warna berarti satu hal
| Peran | Nilai | Dipakai untuk |
|---|---|---|
| Biru Tera | `#0060F0` (tebing `#0048B8`) | aksi utama, tab aktif, tautan — warna logo |
| Tosca Tera | `#20C0B0` | kemajuan dan yang berhasil — warna logo |
| Emas | `#FBBF24` | HANYA "tuntas" dan bintang (aturan lama Misi) |
| Merah | `#EF4444` | HANYA gagal / perlu diulang |
| Warna mapel | tetap per mapel | HANYA benda milik mapel itu (kartu mapel, blok mapel Try Out) |
| Tinta / Kertas | `#0F172A` / `#F1F5F9` | teks / latar |

Warna fitur (Latihan, Misi, Materi, Try Out) hanya muncul di blok ikon pintu
beranda. Jangan memakainya untuk hal lain.

## Huruf
Nunito, satu keluarga, sama dengan halaman depan SiapTKA (diseragamkan 25 Des 2026). Angka (persen, skor, jumlah
soal) memakai `tabular-nums` dan ukuran besar — angkalah yang jadi bintangnya.

## Bentuk dan rasa tekan
- **Efek "dipencet" HANYA milik tombol** (`TombolTebing`, tombol biru): tombol
  bertebing 4px yang turun 3px saat ditekan. **Kartu tidak bergerak** saat
  disentuh — kartu bergaris 2px dengan tepi bawah 4px (`border-b-4`) sebagai
  gaya diam, dan yang bisa diketuk hanya sedikit menggelap. Tombol di dalam
  kartu (mis. "Mulai Misi") yang memencet, bukan kartunya.
- Satu skala sudut: kartu `2xl`, blok ikon `xl`, pil `full`.
- Huruf judul bobot 800. Angka besar.
- Aturan ini diterapkan SEKALI di `.tampilan-siswa` (`app/globals.css`) untuk
  pola kartu lama (`shadow-kartu`, `ring-gray-900/5`) dan tombol biru
  (`bg-blue-600`), supaya seluruh layar mengikutinya tanpa menyentuh tiap
  komponen. Komponen baru memakai `KARTU` dan `TombolTebing`.

## Ikon
Ikon 3D dari Microsoft Fluent Emoji (MIT), disalin ke `public/ikon/` dan dipakai
lewat `components/ui/Ikon3D.tsx`. Satu keluarga gambar saja — jangan mencampur
sumber ikon 3D lain. Ikon 3D berdiri sendiri, TANPA wadah (lingkaran/kotak) di
belakangnya. Tanpa maskot untuk saat ini. Pengecualian: bilah bawah memakai ikon
dua nada Phosphor Icons (MIT; bukan 3D, bukan garis).

**Ikon menu beranda** (empat ikon, satu keluarga warna): Memo (Latihan Soal, biru-kuning),
Rocket (Misi, warna asli; hanya bagian merahnya diganti biru), **Layar 360°** (Materi: silinder dengan dinding depan terbuka dan dua panel samping biru, digambar sendiri di
`public/ikon/layar-360.svg`; langit satu bidang, gunung satu nada, matahari kuning), Trophy (Try Out, biru-kuning). Jangan menambah ikon menu berwarna lain. Controller game
dicadangkan untuk fitur Game (jika nanti ada). Ikon mapel boleh berwarna menurut mapelnya. Ikon garis (lucide) hanya untuk panah
dan kendali kecil.

## Isi
Dekorasi diganti informasi: persen, skor, tanggal, nama topik. Satu elemen
berani per layar (hero beranda atau kartu mapel Misi), sisanya tenang.

## Komponen
`components/ui/desain.tsx`: `KARTU`, `TombolTebing`, `PitaKemajuan`.

## Pengecualian SiapTKA (25 Des 2026)
Layar aplikasi SiapTKA lebih datar daripada layar siswa lain. Aturan di atas tetap berlaku untuk bimbel dan Sora.

- **Latar** `#F1F5F9` di semua layar aplikasi. Halaman depan, Kebijakan Privasi, dan Syarat tetap putih; layar Meracik biru penuh.
- **Kartu** putih, garis `#E2E8F0` 2px di semua sisi, tanpa tepi bawah tebal dan tanpa bayangan. Kartu biru (tugas hari ini,
  Try Out 1) polos `#0060F0`.
- **Kartu yang seluruhnya bisa ditekan** sama dengan kartu biasa, selalu berpanah › di kanan.
- **Tepi bawah 4px hanya milik tombol utama** (`.tebing`: biru, hijau WhatsApp, putih di dalam kartu biru).
- **Tombol kedua** ("Kembali", "Keluar", "Lihat Detail Progres") putih, garis `#CAD5E2` 2px, datar.
- **Panel tombol** di bawah layar: garis atas `#E2E8F0` 2px, tanpa bayangan.
- **Beranda**: kartu "Pekan ini" paling atas dan memuat hitung mundur (ikon jam kuning `#FDB913` dan teks, tanpa pil): di
  kanan judul, atau di baris bawahnya bila ada total hari latihan. Layar tanpa kartu itu memakai pil putih. Tanpa tanggal
  dan garis kemajuan. Jadi emas di SiapTKA tidak hanya berarti "tuntas".
- **Sapaan** teks saja, tanpa ikon 3D. Bila ada kartu latihan, sapaannya menjadi judul kartu biru itu; bila tidak, di bawah
  "Pekan ini". Latihan yang belum bisa dikerjakan: kartu putih berlabel biru "Besok".
- Lingkaran di belakang gambar status `#E2E8F0`.

Di kode: `components/persiapan/gaya.ts` (`KARTU_TKA`, `KARTU_TKA_TEKAN`, `TOMBOL_KEDUA`) dan `PanahKartu`. Layar yang dipakai
bersama (masuk, daftar try out, hasil per topik, pembahasan) didatarkan oleh kelas `.siaptka` di `app/globals.css`, yang dipasang
`app/umum/layout.tsx` dan `app/login/form-login.tsx` hanya untuk SiapTKA. `KARTU` dan `.tampilan-siswa` tidak diubah. Di
aplikasi try out (repo `form`), layar konfirmasi dan layar kirim memakainya hanya untuk paket SiapTKA (`paketSiapTka`).
