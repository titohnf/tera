# Persiapan TKA — konten tiap layar dan pesan WhatsApp

Bahan untuk perancangan layar (Claude Design). Teks bertanda ✅ sudah ada di aplikasi (`app/umum/persiapan/page.tsx`, `components/persiapan/SesiHarian.tsx`, `lib/persiapan-tka/kemajuan.ts`); bertanda 🆕 usulan baru yang belum dipasang. Nada: hangat, polos, tanpa istilah penilaian; anak SD kelas 6. Prinsip dari PRD: tidak menjanjikan skor TKA, tidak membandingkan antar anak, orang tua tidak punya halaman (hanya WhatsApp dari admin).

Tanggal TKA SD 5–8 April 2027 masih dari media (belum rilis resmi); satu konstanta di `lib/persiapan-tka/jadwal.ts`.

## A. Alur anak (urutan layar)

| # | Layar | Kapan muncul | Isi utama |
|---|---|---|---|
| 1 | Masuk | Anak masuk dengan kode atau email (sora./app.) | Beranda Sora/Tera; kartu "Persiapan TKA" |
| 2 | Belum dibuka | Paket belum dibuka admin | ✅ "Persiapan TKA belum dibuka" + tombol hubungi admin lewat WhatsApp |
| 3 | Kerjakan try out dulu | Belum ada hasil Try Out 1 | ✅ "Kerjakan try out dulu. Latihan harianmu disusun dari hasil try out Matematika SD. Setelah hasilnya ada, latihan akan muncul di sini." + tombol ke Try Out |
| 4 | Beranda Persiapan (kartu Perjalananmu) | Setiap hari | ✅ 24 Des 2026 dibangun ulang mengikuti desain Claude Design: kartu Menuju TKA, Perjalananmu (judul penyemangat + pekan ini), Latihan hari ini, Tahukah kamu, dua kartu tautan, tombol Mulai latihan (layar soal di ?mulai=1). Belum dari desain: variasi Lewat 2/4/7 hari bertombol khusus, hari-H, ringkasan Tamat berangka, hasil Tes bergaya penuh. Sebelumnya: ✅ "Perjalananmu: N hari latihan sudah kamu lalui · M hari lagi menuju TKA", bilah kemajuan; daftar topik dengan tahap (mulai/lancar/kuat) |
| 5 | Sesi harian: satu soal per layar | Hari biasa dan campuran | ✅ Judul bagian: Pemanasan, Latihan hari ini, Ingat lagi, Tantangan. Satu soal, tombol Periksa, lalu benar/salah + pembahasan |
| 6 | Pembahasan soal | Sesudah menjawab | ✅ Jawaban benar, pembahasan, label "[Sumber soal: …]"; bila salah: pilih alasan (maks 2 per sesi): Kurang teliti / Lupa caranya / Tidak paham soalnya / Menebak |
| 7 | Tantangan | Bila 5 butir pemanasan benar semua | ✅ Satu butir tambahan, tingkat lebih sulit (berformat TKA) |
| 8 | Sesi selesai | Akhir sesi | ✅ "Selesai untuk hari ini 🎉 — X dari Y soal terakhir kamu jawab dengan benar. Besok kita lanjut lagi, ya." + tombol Lihat ringkasan |
| 9 | Hari istirahat (tiap hari ke-7) | Hari 7, 14, 21, … | ✅ "Hari ini istirahat 😴 — Tidak ada soal hari ini. Besok kita lanjut lagi." |
| 10 | Hari campuran (hari ke-6, 13, …) | Sesi memakai semua topik | Sama dengan layar 5; judul bagian tetap |
| 11 | Hari cek kemajuan (hari ke-28) | Kartu Cek Akhir 1 | ✅ "Cek Akhir 1 — Saatnya melihat kemajuanmu dengan soal baru yang belum pernah kamu lihat. Kerjakan sekali saja, tanpa buru-buru." + tombol "Mulai Cek Akhir 1" |
| 12 | Hasil Cek Akhir | Sesudah selesai | ✅ "Soal barunya kamu jawab benar X% (di try out pertama: Y%). Hasil ini untuk melihat seberapa jauh kamu maju." Per topik: "Topik: Y% di try out → X% di cek" |
| 13 | Cek Akhir 2 | H-16 sampai H-8 | Sama dengan layar 11–12, teks "Cek Akhir 2" |
| 14 | Pekan tapering (H-7 sampai H-4) | ±10 menit, tanpa topik baru | 🆕 "Minggu terakhir. Kita ulang yang sudah kamu kuasai, tanpa topik baru." |
| 15 | Hari tenang (H-3 sampai H-1) | Kartu tanpa soal baru | ✅ Kartu "Lembar sakti" (rumus ringkas: bangun datar, bangun ruang, pecahan dan persen, bilangan, satuan dan data) "Baca pelan-pelan saja, tanpa soal dan tanpa nilai." |
| 16 | Layar selesai hari tenang | Setelah membaca | ✅ "Kamu sudah siap 🌟 — Hari ini tidak ada soal baru. Tidur yang cukup, sarapan dulu, dan percaya pada dirimu. Semangat!" |
| 17 | Hari ujian dan sesudahnya | Tanggal TKA | ✅ "Hari ini TKA dimulai. Semangat!" / "TKA sedang berlangsung. Semangat!" 🆕 Sesudah TKA: "Latihanmu sudah selesai 🎉" (✅ layar tamat) + ucapan terima kasih |
| 18 | Soal sudah habis | Bank tak punya butir baru | ✅ "Belum ada soal baru hari ini — Soal yang cocok untukmu sudah kamu kerjakan semua. Admin akan menambah soal baru." |

### Bentuk soal yang tampil di layar 5 (siapkan komponen desain)
- Pilihan ganda tunggal (pilih satu).
- 🆕 Pilih banyak ("Pilih semua jawaban benar!"), dinilai benar hanya bila semua tepat.
- 🆕 Kisi pernyataan (tiap pernyataan Benar atau Salah), dinilai benar hanya bila semua baris tepat; tombol Periksa aktif setelah semua baris dijawab.
- Benar-Salah tunggal.
- Soal dapat memuat gambar, tabel, dan rumus (KaTeX).

## B. Layar admin

| Layar | Isi |
|---|---|
| SiapTKA → Anak (/admin/siaptka) | Buka/Jeda paket per anak, tanggal TKA per anak |
| Kehadiran Persiapan (`/admin/kehadiran-persiapan`) | Per anak: hari terakhir mengerjakan, hari ke-N, persen hari terisi, hasil cek terakhir, topik buntu; tanda merah bila 3 hari tak mengerjakan |
| Jadwal Try Out | Cek Akhir diterbitkan dengan mengganti judul menjadi persis "Cek Akhir N Matematika SD" dan status published (C1 sebelum ±28 Jan, C2 sebelum ±18 Mar) |
| Ringkasan WhatsApp | Tombol salin pesan kemajuan (templat C2 di bawah) |

## C. Templat pesan WhatsApp untuk orang tua

Aturan: selalu jujur bahwa ini **gambaran kemajuan latihan, bukan prediksi nilai TKA**; tidak ada perbandingan dengan anak lain; kabar kurang baik disampaikan sebagai ajakan, bukan vonis. [nama], [N], [M] diisi admin/aplikasi.

**C1. Sambutan (hari ke-1)**
> Assalamu'alaikum Bapak/Ibu. Mulai hari ini [nama] mengikuti Persiapan TKA Matematika di Bimbel Tera: latihan harian sekitar 15 menit yang disusun dari hasil try out-nya. Ada hari istirahat tiap pekan, dan mendekati TKA latihan dikurangi supaya anak tetap tenang. Mohon bantu mengingatkan [nama] mengerjakannya setiap hari. Terima kasih.

**C2. Ringkasan berkala (tiap ±2 minggu, sudah dibuat otomatis oleh `susunPesanKemajuan`)**
> Assalamu'alaikum Bapak/Ibu. Ringkasan latihan Persiapan TKA [nama]:
> • Sudah menjalani [N] hari latihan, [M] hari lagi menuju TKA.
> • Mulai lancar: [topik; topik].
> • Masih terus dilatih: [topik; topik].
> Catatan: ini gambaran kemajuan latihan dari soal-soal yang dikerjakan, bukan prediksi nilai TKA.

**C3. Setelah Cek Akhir**
> Assalamu'alaikum Bapak/Ibu. [nama] sudah mengerjakan Cek Akhir [1/2], yaitu soal baru yang belum pernah dilihatnya. Hasilnya: [Topik A]: [x]% di try out → [y]% di cek; [Topik B]: … Ini membantu kami melihat topik mana yang sudah menguat dan mana yang perlu diperbanyak latihannya. Catatan: ini gambaran kemajuan latihan, bukan prediksi nilai TKA.

**C4. Anak 3 hari tidak mengerjakan**
> Assalamu'alaikum Bapak/Ibu. Kami lihat [nama] belum mengerjakan latihan Persiapan TKA dalam 3 hari terakhir. Latihannya hanya sekitar 15 menit. Apakah ada kendala (waktu, kode masuk, atau soal terasa sulit)? Kabari kami supaya bisa kami bantu. Terima kasih.

**C5. Menjelang TKA (H-7)**
> Assalamu'alaikum Bapak/Ibu. TKA tinggal [M] hari lagi. Mulai hari ini latihan [nama] dikurangi menjadi sekitar 10 menit tanpa topik baru, dan tiga hari terakhir hanya membaca lembar rumus tanpa soal. Yang paling membantu sekarang: tidur cukup, sarapan, dan dukungan yang tenang dari rumah. Semangat untuk [nama]!

**C6. Sesudah TKA**
> Assalamu'alaikum Bapak/Ibu. Terima kasih sudah mendampingi [nama] selama Persiapan TKA. Latihannya sudah selesai. Bila berkenan, Bapak/Ibu boleh membagikan skor TKA [nama] kepada kami (sukarela) agar kami tahu apa yang perlu diperbaiki untuk peserta berikutnya.

## D. Daftar komponen yang perlu dirancang
Kartu Perjalananmu (bilah, jumlah hari, topik dengan tahap), kartu Cek Akhir (belum/sudah), kartu hasil cek per topik, layar soal (tiga bentuk di atas, gambar, tabel, rumus), panel pembahasan + pilihan alasan salah, bilah kemajuan sesi, layar selesai (biasa, istirahat, tenang), kartu Lembar sakti, keadaan kosong (belum dibuka, belum try out, soal habis), tabel kehadiran admin, tombol salin WhatsApp.

## Pembaruan 24 Des 2026 (kode, belum diuji di browser)
- Dibangun: sesi pendek (tidak hadir 3–6 hari, 5 butir) dan mengulang dasar (≥7 hari, hanya soal yang pernah dilihat, yang dulu salah didahulukan) di `muatKeadaan`; `mode` tersimpan di `alasan` sesi. Judul/CTA Beranda mengikuti mode, kartu "ADA KENDALA?" untuk ≥7 hari. Mepet (≤14 hari lagi dan absen ≥2 hari), Hari-H (checklist), Jeda, dan `error.tsx` Galat.
- Dibangun juga (kode, `tsc` bersih, 63 tes lolos): layar Selesai (Artinya buatmu, Yang kamu latih hari ini, Kembali ke Beranda), Soal dengan tombol biru dan pilihan bulat, "Soal N dari M"; kartu Tes Perkembangan 1/2 (undangan, tunda) dan hasil Tes naik/stabil/turun dengan topik sebelum→sesudah dari `muatPosisi`; ringkasan Tamat (hari latihan, soal dikerjakan); mode "habis" (soal baru habis, mengulang yang dulu salah).
- Terlihat di browser: hanya layar Soal (bulat + tombol biru). Selesai, hasil Tes, Tamat, Jeda, Hari-H, sesi pendek/mengulang BELUM dilihat di browser (klik di Chrome macet).
- "BERIKUTNYA" (layar Selesai) dan "Kenapa soal ini penting?" (Pembahasan) diturunkan dari rantai prasyarat topik (`topik_prasyarat`): topik yang bergantung pada topik soal. Tidak dikarang; hilang bila topik tak punya pengikut. Teks "BESOK" diganti "BERIKUTNYA" karena pindah topik menurut kesiapan, bukan tanggal.
- Tidak ada: pola "Tahukah kamu" lanjutan.

## Matriks kondisi Beranda (audit 24 Des 2026)
Dikodekan, belum dilihat di browser (kecuali yang tertulis). "Tes" = fungsi murni yang diuji otomatis.
| Kondisi | Dari | Papan desain |
|---|---|---|
| Rencana belum dibuka | `tanpa_rencana` | – (pesan + WhatsApp) |
| Paket dijeda | `jeda` | Jeda |
| Belum ada hasil Try Out 1 | `belum_ada_hasil` | BelumTO |
| Hari ke-1 | sesi, hariKe ≤ 1 | Hari1 |
| Latihan biasa / lanjut sebagian | sesi, `sudahDijawab` | (Beranda) / Lanjut |
| Absen 2 hari | `hariTerlewat` ≥ 2, mode null | Lewat2 |
| Absen 3–6 hari: sesi pendek | `mode=pendek` (Tes) | Lewat4 |
| Absen ≥ 7 hari: mengulang dasar | `mode=ulang` (Tes) + kartu kendala | Lewat7 |
| Mepet (≤14 hari lagi, pendek/ulang) | `mode` + `hariLagi` | LewatDekat |
| Dekat (≤21 hari, rajin) | `hariLagi` ≤ 21 | Dekat |
| Soal baru habis → mengulang yang salah | `mode=habis` | Ulang |
| Soal habis & belum ada riwayat | `habis` | – |
| Tes 1 / Tes 2 menunggu; tertunda | `tes_menunggu` | Cek / Cek2 / CekTunda |
| Tes selesai hari ini: hasil naik/stabil/turun, tanpa latihan | `selesai_hari_ini.hasilTes` | CekHasil / Stabil / Turun |
| Selesai hari ini / istirahat | `selesai_hari_ini` | Selesai / Istirahat |
| Hari tenang (H-3…) | `tenang` + Lembar sakti | Tenang |
| Hari-H | `tenang` & hariLagi=0 | Ujian |
| Sesudah TKA | `tamat` | Tamat |
| Galat memuat | `error.tsx` | Galat |
"Tahukah kamu" memilih pola dengan `pilihFakta` (Tes): strategi, salah itu wajar, kemajuanmu, kaitan TKA, kebiasaan, rotasi.
Belum: istirahat khusus "Dua minggu terlewati" (memakai kalimat istirahat umum); tampilan nama topik panjang belum dilihat.

## Pembaruan 24 Des 2026 (audit UX, menggantikan teks dan susunan di atas bila berbeda)
- Beranda Persiapan: hitung mundur + sapaan, satu kartu biru tugas hari ini dengan tombolnya, pekan ini, dua tautan. "Tahukah kamu" hanya di hari selesai/istirahat.
- Sapaan tidak lagi memuji atau menjanjikan tanpa data ("di jalur yang tepat", "cukup untuk siap TKA" dihapus).
- "Ingat dulu" tampil di dalam sesi, tepat sebelum soal pertama topiknya.
- Layar soal: bilah jawaban tetap di dasar layar, pilihan ditandai benar/salah, kunci merender rumus, koneksi putus bisa dikirim ulang.
- Sesi yang semua soalnya terjawab ditutup otomatis di `muatKeadaan` memakai waktu jawaban terakhir.
- Hari istirahat dilewati bila anak baru melewatkan ≥ 1 hari penuh (`hariUntukPemilih`).
- Peserta tanpa paket yang punya hasil Try Out Matematika SD melihat halaman tawaran berisi topik terlemahnya.

## Pembaruan 29 Des 2026 (try out bersama di Beranda)
- Kartu "Try out bersama" (`components/persiapan/KartuBersama.tsx`, aturan di `lib/tryout/bersama.ts`): di bawah kartu tugas, hanya selama ada try out SD dari jadwal admin yang sedang atau akan dibuka dan belum dikirim anak. Label: Akan datang, Besok, Hari ini, Sedang dibuka. Ditekan: daftar try out (`/umum/tryout?dari=siaptka`), panah kembalinya ke Beranda.
- Saat Try Out 1, 2, atau 3 sedang menunggu dikerjakan, kartunya tampil hanya kalau sudah dibuka.
- Tidak tampil di hari tenang dan hari TKA. Paket Try Out 1 SiapTKA tidak ikut, walaupun dipakai lagi di jadwal bersama.
- Baris "Untuk orang tua" di bawah Progres topik di Beranda, sesudah soal pertama dikerjakan. Pesan hari ke-8 menyebut letak halaman itu.
- Banner "Suka latihan di SiapTKA?" (`KartuTiket.tsx`, rancangan D11) hanya di dua keadaan (`lib/persiapan-tka/banner.ts`): sesudah latihan hari itu selesai mulai hari latihan ke-3, dan empat hari terakhir masa gratis. Tidak tampil sesudah bukti bayar dikirim atau saat Try Out 2/3 menunggu: tiket berisi harga dan yang didapat, tombol "Lihat Cara Bayar" ke halaman bayar. Menggantikan tulisan "Coba gratis sampai". Tiket yang sama dipakai di layar masa gratis habis (E7) dan daftar dekat TKA (E16), dengan tombol biru.
- Tombol "Tunjukkan Ke Orang Tua" tidak ada lagi. Jalan ke halaman orang tua dari Beranda: baris "Untuk orang tua".
- Halaman bayar: panah kembali ke halaman asal (`?dari=orang-tua`), kalimatnya berbeda selama masa gratis.
- Menu admin Try Out (acara berjadwal) dan SiapTKA (program latihan) dipisah.

## Pembaruan 29 Des 2026 (pindah dari HP orang tua ke HP anak)
- Layar kode sesudah daftar (`/umum/mulai`) menanyakan "Try Out 1 dikerjakan di mana?": "Kirim Ke HP Anak" (WhatsApp, `pesanKeHpAnak`), "Kerjakan Di Sini", "Nanti Saja". "Unduh Kode" pindah ke kartu kodenya.
- Pesan WhatsApp SiapTKA memakai `tautanMasuk(kode)`: layar masuk dengan kode sudah terisi (`/login#KODE`), tidak masuk otomatis. Kodenya tetap ditulis di pesan.
- Pengingat Try Out 1 dan pesan belum mulai menyebut bahwa latihannya bisa di HP anak.
- Halaman depan: "Sudah punya kode? Masuk" di bawah tombol daftar, karena di HP tombol Masuk ada di dalam menu.
- Pesan hari ke-8, 11, 14, dan "bayar" memuat `tautanOrangTua(kode)`: langsung ke halaman orang tua, atau lewat layar masuk dengan kode terisi bila HP-nya belum masuk.
- Try out SiapTKA yang waktunya habis tanpa satu pun jawaban dilepas saat anak menekan tombol try out lagi (`lepasTryOutKosong`), jadi bisa dimulai dari awal.

## Pembaruan 29 Des 2026 (kejelasan orang tua dan anak, rancangan catatan 19.30 dan 19.55)
- Layar kode muat utuh di HP 360 x 740 (`LayarLangkah padat`) dan menyebut Try Out 1 dikerjakan anak sendiri, hanya sekali. "Kirim Ke HP Anak" hijau karena membuka WhatsApp.
- Kartu Try Out 1 di Beranda diawali "Hanya sekali.". Layar "Siap?" (repo `form`) menyebut sekali kerja, waktu yang tetap berjalan, dan berapa menit yang perlu disiapkan.
- Layar terkunci (E7, E16) menyebut Matematika, dan baris "Untuk orang tua" tepat di bawah tiketnya. Di E7 baru muncul sesudah soal pertama dikerjakan.
- Halaman bayar menampilkan nomor WhatsApp admin yang bisa disalin dan kode anak (`KotakWaAdmin.tsx`), karena bukti sering ada di HP lain.
- "Kirim Bukti Lewat WhatsApp" membuka lembar "Sudah membayar?". Status "sedang diperiksa" baru tercatat sesudah dijawab "Sudah", dari HP ini atau dari HP lain. Di layar "sedang diperiksa", tombolnya langsung membuka WhatsApp.

## Pembaruan 29 Des 2026 (sebutan try out)
- Nomor 1, 2, 3 hanya milik SiapTKA. Try out bersama disebut menurut bulannya: "Try Out Bersama November". Aturannya di `lib/tryout/label.ts`.
- Bulannya dibaca dari nama jadwal, jadi jadwal baru di /admin/jadwal-tryout WAJIB dinamai "Try Out Bersama <Bulan> <Tahun>". Jadwal "Persiapan TKA Matematika SD" jangan diganti namanya.
- Paket Try Out 1 yang dikerjakan di try out bersama tetap menjadi Try Out 1 di SiapTKA. Di halaman hasil sebutannya menjadi "Try Out 1" begitu ada Try Out 2 atau 3; di pesan nilai diberi catatan "(Try Out 1 di SiapTKA)".
- SiapTKA juga menyebut try out bersama Desember dengan nama acaranya, bukan "Simulasi".
- Judul di daftar dan rincian try out tidak lagi memakai angka Romawi.
