# PRD: Persiapan TKA

Status: **v2.3, 23 Des 2026**, sudah melewati final check council (5 penasihat); kelima hal yang diangkat council sudah dijawab pemilik (§9A). Semua keputusan sudah diambil; angka diperiksa terhadap database dan berita. Versi 2 (ditulis ulang). Rincian model, pemetaan bahan tahun lalu, keputusan council, dan rencana pembuktian lengkap ada di **`docs/prd-persiapan-tka-lampiran.md`** (versi 1, dipakai sebagai lampiran). Dokumen ini hanya memuat yang perlu untuk memutuskan dan bekerja.

---

## 1. Ringkasan satu halaman

**Tujuan.** Membantu anak yang menjalani Persiapan TKA memperoleh skor TKA setinggi mungkin. Itu **target**, bukan klaim: kita tidak menyatakan program ini terbukti menaikkan skor (§7 tingkat 4); yang kita tunjukkan dengan jujur adalah kenaikan pada soal pengukur dan kemajuan latihan.

**Cara.** Latihan harian ±15 menit yang dipersonalisasi dari hasil try out, dipilih oleh aturan jika-maka di database (tanpa AI), dengan hitung mundur ke TKA, kemajuan per topik, dan cek kemajuan dua mingguan. Orang tua tidak punya halaman; mereka menerima ringkasan WhatsApp dari admin.

**Sudah ada (v1, Matematika SD kelas 6, lokal, belum diluncurkan):** sesi harian (pemanasan, inti, ulang, tantangan), hari istirahat dan campuran, penilaian isian toleran, skor topik dari try out, kemajuan per topik, cek dua mingguan, hitung mundur ke 5 April 2027, tombol admin Buka/Jeda, ringkasan WhatsApp. Kapasitas bank terbukti sampai TKA (896 butir, tanpa pengulangan).

**Keputusan pemilik (23 Des 2026):** tidak ada pilot terpisah; paket langsung live untuk semua anak peserta Try Out yang sudah dilaksanakan. Semua kunci dipastikan benar dan dapat dipertanggungjawabkan lewat pemeriksaan penuh oleh pembangun (bukan sampel) yang terdokumentasi per butir dan melaporkan jumlah koreksi; ini bukan jaminan mutlak (lihat §9). Tidak ada tombol "Soal ini aneh": yang dipakai hanya soal terbaik. Pembanding luar memakai hasil TKA resmi dari situs pemerintah, bukan data tahun lalu.

**Yang wajib selesai sebelum anak pertama masuk:** (a) pemeriksaan penuh kunci seluruh butir yang bisa dipilih pemilih 30 butir Try Out 1 (titik awal), dan 60 butir Cek Akhir, (b) dua bentuk Cek Akhir (soal baru yang belum pernah dilihat anak, **paralel dengan Try Out 1 dan disusun Claude; bentuk paralel Formative TO3–5 tidak dipakai sebagai Cek Akhir**, lihat §6A), (c) tapering sesuai council, (d) halaman admin kehadiran, (e) uji pakai oleh pembangun dengan akun uji.

**Waktu.** TKA SD 5–8 April 2027 = 103 hari dari hari ini (tanggal dari siaran media, belum dikonfirmasi sumber resmi). Live ditargetkan Senin 11 Januari 2027, dengan syarat butir (a) dan (b) selesai.

**Fakta yang diperiksa 23 Des 2026:**
- **Jumlah anak:** hanya **9 anak** yang menyelesaikan try out TKA Matematika SD (7 di antaranya dua paket atau lebih; 6 punya WhatsApp, 3 punya akun Tera). Artinya ambang "≥30 anak" tidak akan tercapai pada awal; semua putusan skor di §7 adalah **arah kasar**, bukan bukti statistik.
- **Bank:** 957 butir dapat dipilih (568 PG, 189 benar-salah, 200 isian), tanpa gambar; 11 butir tanpa pembahasan memadai.
- **TKA SD 2026 sudah terjadi:** hasil diumumkan 26 Mei 2026; rata-rata nasional Matematika SD ±43,4 dan Bahasa Indonesia ±60 (angka dari media, ada selisih kecil antarmedia; rujuk rilis Kemendikdasmen/BKPK sebelum dipakai ke orang tua). Ini pembanding luar yang nyata.
- **Jadwal TKA 2027:** SD/MI 5–8 April 2027, pendaftaran 6 Jan–7 Feb, gladi 22–25 Feb, susulan 19–22 April, pengumuman 14 Mei, dari banyak media yang mengutip paparan Kemendikdasmen; **belum ditemukan rilis resmi**, jadi tetap perlu dikonfirmasi.

**Keputusan council (5 penasihat, 23 Des):** ambang berhasil median kenaikan ≥ 8 poin dan ≥ 60% anak naik; tapering mengecil bertahap; paket dibuka ke semua sekaligus (bukan bergilir). Rinciannya di §7–§9.

**Batas kejujuran.** Skor TKA SD baru keluar 14 Mei 2027. Kita boleh mengklaim "anak yang rajin naik X pada soal pengukur", bukan "program ini menaikkan nilai TKA". Rinciannya di §7.

---

## 2. Pengguna dan kebutuhan

| Pengguna | Kebutuhan | Harus terasa |
|---|---|---|
| Anak SD kelas 6 | Tahu apa yang dikerjakan hari ini, merasa maju, tidak malu salah | "Latihan singkat, aku tahu aku makin bisa" |
| Orang tua (pembayar) | Bukti anaknya membaik, tahu apa yang bisa dibantu, tanpa memantau | "Saya tahu posisi anak saya" |
| Admin/guru Tera | Tahu siapa yang berhenti, siapa butuh bantuan manusia, mutu soal | "Saya turun tangan tepat sasaran" |

## 3. Prinsip (tidak ditawar)

1. **Personalisasi adalah produknya.** Variasi antaranak jauh lebih besar daripada antartopik (data 14 anak tahun lalu).
2. **Aturan, bukan AI.** Setiap pilihan butir punya alasan yang dapat diperiksa.
3. **Layar anak tanpa jargon.** "Hari 12 · sekitar 15 menit", bukan "tapering", "interleaving", "probe". Fitur baru dinamai dalam bahasa anak.
4. **Pakai ulang mesin Misi** (`InputSoal`, `IsiSoal`, `practice_actor`).
5. **Jujur.** "Gambaran kemajuan latihan", tidak ada janji nilai.
6. **Tanpa tekanan beracun.** Tidak ada peringkat dan streak hangus; bolos menggeser jadwal.
7. **Kunci terpercaya.** Butir PERIKSA/draf/ditarik tidak pernah dipilih; satu kunci salah merusak kepercayaan.
8. **Manusia di tempat yang tepat.** Wawancara konsep, bar model, dan "guru cilik" tetap kerja guru; sistem memanggil guru bila anak buntu.

---

## 4. Perjalanan anak (skenario)

Hari 0: admin menekan "Buka paket" (tanggal TKA terisi 5 April 2027). Anak masuk dengan kode, melihat kartu "Perjalananmu": hari ke-N, hitung mundur, bilah waktu, per topik (Baru mulai → Sudah kuat).

**Anak A (zona hijau, try out 22/30).** Sesi 8 butir: pemanasan 5 isian lintas topik dari topik yang mulai kendur; inti 2 butir topik terlemah; 1 butir ulang. Bila 5 pemanasan benar semua, satu soal tantangan. Hari ke-14: cek kemajuan 9 butir baru; kartu menampilkan "24% di try out → 67% di cek". Hari ke-7 dan kelipatannya istirahat.

**Anak B (zona kuning, 14/30).** Sama, tetapi 2 dari 3 topik inti adalah pecahan/satuan; sesi hari ke-6 campuran; alasan salah dikumpulkan lunak (maks 2 per sesi). Topik yang dua cek berturut-turut tak naik memunculkan tugas untuk guru.

**Anak C (zona merah, ≤8/30).** *(Belum ada; v1.5.)* Tiga sampai lima hari pertama hanya fondasi: perkalian, porogapit, desimal koma lurus, hafalan satuan. Baru kemudian masuk program utama. Orang tua diberi tahu secara hangat lewat admin.

**Menjelang TKA (tapering)** *(sudah ada di kode sejak 23 Des 2026: `modeMenjelangTka` di jadwal.ts + data.ts; H-3 sampai ujian dipadatkan menjadi hari tenang tanpa soal dan tanpa kartu hafalan terpisah)*:
- H-7 sampai H-4: sesi ±10 menit, tanpa topik baru, hanya mengulang soal topik yang pernah salah atau sudah lancar.
- H-3 sampai H-1: ±5 menit, kartu hafalan dan ringkasan ("lembar sakti"), tanpa soal baru dan tanpa skor, plus pesan tidur cukup.
- Hari ujian (5–8 April): tidak ada soal; satu kartu semangat, tanpa hitung mundur dan tanpa skor.
- Aturan ini ditulis sebagai jadwal di kode (dari `tanggal_tka`), bukan keputusan manual.

## 5. Kriteria penerimaan (wajib sebelum live)

| # | Fitur | Selesai bila |
|---|---|---|
| a | **Pemeriksaan penuh kunci** | Setiap butir yang dapat dipilih (957: 568 PG, 189 benar-salah, 200 isian), 30 butir Try Out 1 (titik awal), dan 60 butir Cek Akhir diperiksa independen dengan tiga lapis: (1) **kode**: hitungan, urutan, konversi, keliling/luas/volume, KPK/FPB dihitung ulang oleh skrip dari teks soal bila dapat; (2) **penyelesai buta**: dua agen tanpa konteks mengerjakan soal tanpa kunci dan pembahasan, lalu dibandingkan dengan kunci; (3) **penengah** untuk setiap selisih. Butir yang tak lolos diperbaiki lalu diulang, atau dikeluarkan (status bukan aktif). Isian: kunci ganda/varian format diuji dengan penilai toleran. 11 butir tanpa pembahasan dilengkapi. **Definisi selesai:** berkas `docs/audit-kunci-persiapan-tka.csv`, satu baris per butir (id, lapis kode: lulus/tak berlaku/gagal, penyelesai buta 1, penyelesai buta 2, penengah, keputusan akhir: lulus/diperbaiki/dikeluarkan, tanggal). **Syarat live: 0 butir berstatus "belum diperiksa"**; setiap selisih diselesaikan penengah; butir tanpa kesepakatan dikeluarkan; jumlah koreksi per lapis dilaporkan (itu "galat yang dilaporkan"). **Tidak ada pemeriksaan sampel oleh manusia** (keputusan pemilik): tidak ada jaring kedua, sehingga pemeriksaan tiga lapis tidak boleh dilonggarkan |
| b | **Titik awal = Try Out 1; kemajuan diukur dengan "Cek Akhir"** (keputusan pemilik: Try Out 1 hanya baseline; kemajuan diukur dengan soal yang belum pernah dilihat anak) | **Titik awal:** hasil Try Out 1 (dan 2) yang sudah ada (30 butir, tiap butir terkait indikator). **Cek Akhir:** dua bentuk paralel dengan kerangka **Try Out 1 (soal dari kisi-kisi resmi)**, disusun Claude per indikator seperti pola pembuatan Try Out 3 dari P1 (angka dan konteks diganti, kerangka dan indikator tetap); **bukan** Formative TO3/4/5, karena itu paralel Simulasi P1 yang terukur 9 poin lebih sulit (§6A). Bentuk: **C1 (hari ke-28) dan C2 (±H-14 sebelum TKA)**, masing-masing 28–30 butir yang **belum pernah dilihat anak** (bukan butir Try Out dan tidak pernah dipilih ke sesi latihan), disusun mengikuti kerangka Try Out 1: satu butir per indikator yang terpetakan (indikator 7 dan 18 tak terpetakan sehingga dikecualikan), level kognitif dan bentuk soal selevel. 60 butir dikeluarkan dari pemilih (957 → 897; **kapasitas wajib disimulasikan ulang**, hasil sebelumnya 896 butir terpakai). Kesetaraan C1/C2 dengan Try Out 1 **tidak sempurna**, tetapi kerangka yang sama membuatnya jauh lebih dekat daripada bentuk P1: tingkat kesulitan diperkirakan dari anak yang mengerjakannya kemudian (peserta baru mengerjakan Try Out 1 lalu C1/C2 sebagai bentuk pembanding), dan selisih dilaporkan per indikator dengan catatan itu. Tes otomatis keseimbangan: domain, level, bentuk, topik. Hasil tersimpan per anak, kuis terpisah ("Cek Akhir 1/2"), dibuat tanpa migrasi bila bisa. Set A/B 20 butir dari usulan sebelumnya **dibatalkan**; Try Out 1 **tidak** dipakai ulang sebagai tes akhir |
| c | **Tapering** | Sesi mengikuti jadwal §4 dari `tanggal_tka`; teruji dengan simulasi tanggal |
| d | **Admin kehadiran** (boleh diganti rekap manual sementara bila waktu mepet; tidak menghalangi live) | Tabel per anak: hari terakhir mengerjakan, hari ke-N, persen hari terisi, hasil cek terakhir, topik buntu; tanda merah bila 3 hari tak mengerjakan; terbukti di browser admin |
| e | **Layar anak lolos uji** (dilakukan SESUDAH bank dibekukan; lihat §8) | Pembangun menjalankan 3 sesi lengkap dengan akun uji di sora.localhost dan memeriksa tiap layar (tanpa istilah teknis); bukan pilot dengan anak |
| f | **Ukuran dan ambang tertulis** | §7 ditandatangani pemilik sebelum anak pertama mulai |

**Dibatalkan oleh keputusan pemilik:** tombol "Soal ini aneh" dan migrasi 281. Konsekuensi yang harus diterima: tidak ada jaring pengaman dari anak. Satu-satunya perlindungan adalah butir (a), jadi butir (a) tidak boleh dilonggarkan. Admin tetap dapat menonaktifkan butir secara manual bila orang tua atau guru menemukan kesalahan.

## 6. Isi dan batas isi

**Temuan 23 Des 2026 (dicek terhadap data): bank latihan Misi TIDAK menyerupai soal TKA asli.** Perbandingan bank 957 butir dengan Try Out 1 (30 butir):

| | Bank latihan Misi (957) | Try Out 1 (30) |
|---|---|---|
| Panjang soal (median, huruf) | 143 | 593 |
| Soal lebih dari 300 huruf | 4% | 83% |
| Bergambar | 0 | 27 dari 30 |
| Bentuk | PG tunggal 568, benar-salah tunggal 189, isian 200 | PG tunggal 16, PG pilih banyak 6, benar-salah per pernyataan 8 |
| Gaya | Latihan keterampilan pendek | Cerita/konteks panjang dengan gambar dan tabel |

Artinya bank Misi melatih **keterampilan dasar dan prasyarat** (cocok untuk fondasi, pemanasan, dan ulang), tetapi **tidak melatih membaca soal TKA yang panjang, bergambar, dan berbentuk majemuk**. Latihan harian dari bank ini sendiri tidak cukup untuk menjamin kesiapan format ujian. Keputusan desain yang diperlukan: tambah lapisan **soal bergaya TKA** (sumber: Racikan Soal, 30 soal kisi-kisi beserta pembahasan, dan butir try out yang ada), dan susun Cek Akhir dengan gaya TKA. Lihat §9A butir 6.

Bank Misi SD: 957 butir yang dipakai (mcq tunggal, benar-salah, isian; topik AC-13..31). Celah yang diketahui:
- Indikator 7 (diagram alir) dan 18 (neraca) tanpa butir; indikator 27–30 (tabel/diagram) tanpa butir bergambar.
- Bentuk soal TKA PGK kategori dan MCMA belum dilatih di Persiapan TKA (mesin ada di Misi, belum disambung ke pemilih dan skor).
- Tidak ada soal varian ("mutan"); tebal di pecahan (urut, bagi, campuran), keliling, sudut jam belum diperiksa.
- Bahan siap pakai di Drive (90 butir Racikan Soal Bilangan, Mini Try Out 15, pembahasan 30 soal kisi-kisi) bisa jadi sumber butir setelah kunci diperiksa.

---

## 6A. Temuan soal Formative dan Simulasi Pusmendik (23 Des 2026)

**Peta nama soal (koreksi pemilik):** *Try Out 1 kita* = soal dari kisi-kisi resmi TKA (`d23c8424`) = patokan terdekat dengan TKA asli. *Try Out 2 kita* = Simulasi Paket 1 Pusmendik (`43cb66c1`). Soal Formative tahun lalu dikembangkan dari Simulasi P1: Formative "Try Out 1" = P1 persis; **Formative TO3, TO4, TO5 = bentuk paralel P1** (kerangka dan indikator sama, angka dan konteks diganti; diperiksa terhadap isi soal). Formative TO2 = 30 soal lain yang lebih berat (belum dipetakan). Formative juga punya Mini Try Out per elemen (Bilangan 15, Geometri-Pengukuran 15 soal sudah dibaca; Data 14 dan Remedial 7 belum), semuanya berformat TKA (pilih satu, pilih banyak, benar-salah per pernyataan, dengan gambar).

**Kesulitan terukur dari database (9 anak, 7 anak mengerjakan keduanya):** skor Simulasi P1 lebih rendah dari Try Out 1 pada 5 dari 7 anak (selisih per anak: −20, −12, −9, −9, −3, 0, +1); **median −9 poin**. Rata-rata Try Out 1 = 54, P1 = 45 (n = 8). Sesuai testimoni anak: P1 lebih sulit dari Try Out 1. Catatan: urutan mengerjakan dan kelelahan belum dikendalikan, n kecil. Data Formative tahun lalu: P1 dikerjakan 13 anak, rata-rata 37%; butir tersulit no. 30 (8%), 9 dan 25 (12%), 21 dan 26 (15%).

**Akibat desain (keputusan pemilik: Try Out 1 tetap patokan):**
1. Titik awal tetap Try Out 1; **Cek Akhir C1/C2 dibuat paralel dengan Try Out 1** (bukan P1). Formative TO3/4/5 tidak dipakai sebagai Cek Akhir: anak yang benar-benar naik akan tampak stagnan atau turun karena soalnya ±9 poin lebih sulit.
2. Soal Formative (TO2–5, Mini Try Out) dan Simulasi P1/P2 masuk **lapis latihan bergaya TKA sebagai tingkat tantangan** (lebih berat dari ujian resmi; berlatih di sana menyiapkan anak). Syarat: duplikat terhadap soal yang sudah ada dicek, kunci diperiksa tiga lapis, butir bergambar butuh gambarnya (unduh gambar menunggu izin pemilik), dan cara memasukkan butir ke sistem ditentukan (belum ada skrip impor Formative).
3. Selisih P1 − Try Out 1 dipakai untuk membaca hasil Cek Akhir dan kalibrasi kesulitan.

## 7. Bukti: bagaimana kita tahu ini berhasil

**Yang bisa dibuktikan:** kenaikan pada soal pengukur terpisah, dengan pembanding kasar. **Yang tidak:** sebab-akibat penuh (anak rajin sudah berbeda dari awal; tanpa acak dan tanpa kelompok pembanding). Detail lengkap di lampiran §9A.

| Tingkat klaim | Boleh? |
|---|---|
| 1. "Anak yang rajin naik X poin di Cek Akhir dibanding titik awal (Try Out 1)" | **Ya**, dengan catatan kesetaraan bentuk (di bawah) |
| 2. Anak rajin naik lebih tinggi daripada anak yang jarang (dosis-respons) | Ya, sebagai petunjuk kasar |
| 3. "Skor TKA asli di atas harapan awal" | Ya bila dilaporkan sukarela setelah 14 Mei 2027, dengan jumlah yang tak melapor; dapat dibandingkan dengan sebaran skor TKA resmi dari situs pemerintah |
| 4. "Program menaikkan nilai TKA" | **Tidak diklaim** |

**Ambang (keputusan council, bukan tebakan tunggal):**
- Ukuran utama: selisih persen benar **Cek Akhir (C1/C2) − Try Out 1** per anak, hanya anak yang menyelesaikan keduanya dan punya ≥10 sesi. Baca **median dan proporsi**, bukan rata-rata (galat satu anak pada ±30 butir ±9 poin). Ukuran pendamping: kenaikan per indikator dan per topik yang dilatih dibanding yang tidak.
- **Catatan kesetaraan bentuk:** Cek Akhir bukan soal yang sama dengan Try Out 1, jadi selisihnya mencampur kemajuan dan perbedaan kesulitan bentuk. Mitigasi: kerangka butir sama per indikator (Try Out 1, bukan P1; selisih P1–Try Out 1 terukur −9 poin, §6A), perkiraan kesulitan dari peserta baru yang mengerjakan kedua bentuk, dan laporan per indikator. Anak tidak dapat mengingat jawaban (butir baru), tetapi butir Cek Akhir sama-sama buatan Tera (gaya soal serupa sesi latihan); ini diakui sebagai batas, bukan disembunyikan. Pembanding luar: hasil TKA resmi (§7 bawah).
- **Baik:** median ≥ +8 poin, ≥ 60% anak naik, dan anak yang rajin (≥70% hari terisi) naik lebih tinggi daripada yang jarang; topik yang dilatih naik lebih daripada topik yang tidak dilatih.
- **Ubah isi:** median 0 sampai +7. **Hentikan penjualan ke anak baru:** median ≤ 0 pada ≥30 anak; **ambang ini belum dapat terpicu selama peserta di bawah 30** (anak yang sudah live tetap dilayani sampai TKA, orang tua diberi tahu jujur).
- Anak yang berhenti di tengah **dihitung** (skor tetap), bukan dibuang; jumlah yang tidak menyelesaikan tes akhir dilaporkan.
- Titik keputusan: 15 Jan (hanya bug dan keterlibatan, tanpa putusan skor), hari ke-28 (±29 Jan), hari ke-56 (±26 Feb), dan 14 Mei.
- **Jumlah anak saat ini hanya 9** (7 dengan dua paket). Karena itu: (1) ambang "≥30 anak" untuk berhenti menjual **tidak berlaku** sampai peserta cukup; sampai itu, median ≤ 0 pada ≥7 anak yang menyelesaikan tes akhir berarti **ubah isi dan tunda pemasaran**, bukan penghentian; dengan galat ±11 poin per anak, putusan 8 Feb pada n=9 adalah **laporan arah dan keterlibatan**, bukan putusan jual/berhenti; (2) semua hasil dengan n < 30 disebut "arah kasar" di setiap laporan; (3) dengan 9 anak, 6 anak naik = 67%, jadi "≥60% naik" dapat tercapai hanya dengan kenaikan jelas pada 6 anak; (4) bukti yang lebih kuat baru ada bila peserta bertambah; perluasan peserta (try out tambahan dan paket Persiapan TKA terbuka untuk anak baru) adalah syarat agar §7 bermakna.
- Bila gagal: bekukan anak baru, periksa dulu apakah penyebabnya kepatuhan atau isi, perbaiki modul yang lemah; jangan menghentikan anak yang sedang berjalan.

**Pembanding luar:** hasil TKA SD 2026 (rata-rata nasional Matematika ±43,4; per provinsi dan negeri/swasta tersedia di media dan rilis Kemendikdasmen) sebagai konteks sebaran skor, bukan sebagai pembanding anak per anak; skor TKA 2027 anak dibandingkan dengan sebaran 2026 dengan catatan skala dan kesulitan dapat berbeda antar tahun. Tidak ada pembukaan bergilir dan tidak ada data tahun lalu. Kenaikan di bank kita sendiri hanya dilaporkan sebagai kesiapan bila juga tampak di soal luar (simulasi Pusmendik).

## 8. Jadwal mundur dari TKA (usulan; tanggal TKA belum dikonfirmasi resmi)

| Tanggal | Pekerjaan | Penanggung jawab |
|---|---|---|
| 23–25 Des | **Periksa 30 kunci Try Out 1** (titik awal, termasuk butir PERIKSA); filter pemilih hanya memilih butir yang sudah lulus periksa (kolom `kunci_ditinjau`, tanpa migrasi); skrip lapis kode; mulai berkas audit | Claude |
| 25–30 Des | **Pemeriksaan kunci bank dalam gelombang, urut prioritas:** PG dan benar-salah per topik yang paling sering dipilih lebih dulu, isian terakhir. Setiap gelombang selesai langsung dibuka ke pemilih. Paralel: pilih dan periksa butir Formative/Simulasi untuk lapis bergaya TKA | Claude |
| 30–31 Des | Uji pakai 3 sesi dengan akun uji; perbaikan layar; konfirmasi tanggal TKA dari sumber resmi; laporan: berapa butir yang lulus dan berapa yang dikeluarkan | Claude |
| **1 Jan (Jum)** | **Live** untuk semua anak peserta Try Out; titik awal = hasil Try Out 1 yang sudah ada. **Yang dipilih pemilih hanya butir yang sudah lulus periksa**; bank menebal tiap hari setelahnya (sesuai aturan "0 butir belum diperiksa" untuk yang dipilih, bukan untuk seluruh bank) | Pemilik membuka paket |
| 1–20 Jan | Pemeriksaan sisa bank dan penebalan lapis bergaya TKA; susun dan periksa Cek Akhir C1 (paralel Try Out 1) sebelum hari ke-28 (±29 Jan); tapering di kode dan tes tanggal sebelum 29 Mar; admin kehadiran (opsional) | Claude |
| 15 Jan | Cek keterlibatan dan bug (tanpa putusan skor) | Sistem + Claude |
| 1–4 Feb | Simulasi resmi TKA (siaran media) | — |
| ±29 Jan | Hari ke-28 sejak 1 Jan: Cek Akhir C1; **laporan arah pertama** | Pemilik + Claude |
| 22–25 Feb | Gladi resmi | — |
| 8 Mar | Putusan kedua (hari ke-56) | Pemilik + Claude |
| 15 Mar | Simulasi penuh berwaktu (bila v2 siap) | Claude |
| 29 Mar (H-7) | Tapering dimulai | Sistem |
| 2 Apr (H-3) | Hanya kartu | Sistem |
| **5–8 Apr** | **TKA SD** | — |
| 14 Mei | Pengumuman; kumpulkan skor sukarela | Pemilik |

Catatan: satu pengembang, termasuk libur Natal dan Tahun Baru. Bila (a) belum selesai: urutan pemeriksaan PG dan benar-salah dahulu (jangan dipotong); isian yang bermasalah dikeluarkan dari pemilih daripada diloloskan tanpa periksa. Butir (a) pemeriksaan penuh kunci tidak boleh dilompati; bila terlambat, tanggal live yang digeser, bukan mutu kunci. Admin kehadiran dapat diganti rekap manual sementara.

## 9. Keputusan (sudah diambil)

| # | Keputusan | Hasil |
|---|---|---|
| 1 | Pilot | **Tidak ada pilot**; langsung live untuk semua peserta Try Out yang sudah dilaksanakan (pemilik) |
| 2 | Tinjauan kunci | **Pembangun memastikan**, pemeriksaan penuh terdokumentasi (pemilik); bukan jaminan mutlak |
| 3 | Ambang berhasil | Median ≥ +8 dan ≥ 60% anak naik; ubah 0 sampai +7; berhenti menjual hanya bila ≤ 0 pada ≥30 anak; dengan n<30 (kini 9) hasilnya "arah kasar" dan median ≤ 0 pada ≥7 anak berarti ubah isi dan tunda pemasaran (council; disesuaikan 23 Des) |
| 4 | Tombol "Soal ini aneh" / migrasi 281 | **Dibatalkan**; hanya soal terbaik (pemilik) |
| 5 | Tapering | Setuju; H-7..H-4 ±10 menit tanpa topik baru, H-3..H-1 ±5 menit kartu tanpa soal baru, hari ujian tanpa soal (council, seragam) |
| 6 | Pembukaan bergilir | **Tidak**; buka ke semua sekaligus (council, 4 dari 5; satu penasihat mengusulkan 70/30 acak, ditolak karena sampel kecil dan anak kehilangan 14 dari 103 hari) |
| 7 | Data pembanding | Tidak ada data tahun lalu; pakai hasil TKA resmi dari situs pemerintah (pemilik) |

**Ditunda (tidak menghalangi live):** harga, kebijakan coba gratis/pengembalian, jalur masuk setelah bayar, anak tanpa try out, Bahasa Indonesia SD, SMP/SMA, pengingat otomatis WhatsApp.

**Catatan jujur dari pembangun:** (1) menghapus tombol laporan menghapus satu jaring pengaman; "dijamin benar" hanya setara dengan mutu pemeriksaan butir (a), dan pemeriksaan oleh model bukan jaminan mutlak. (2) Penasihat menyebut tapering "sudah terbukti di kelas 14 anak"; itu **tidak** terukur (tidak ada pembanding), jadi tidak dipakai sebagai klaim "teruji" ke orang tua. (3) Dengan anak yang live sekaligus, kegagalan terdampak ke semua; karena itu butir (a) dan (e) wajib.

---

## 10. Tahap berikutnya (sesudah putusan hari ke-28 baik)

| Tahap | Isi |
|---|---|
| **v1.5** | Zona merah/kuning/hijau saat masuk + "Minggu Detoks"; Kartu Kendali per indikator (30 kotak); pemakaian alasan salah (ceroboh → latihan ketelitian, tidak paham soal → soal cerita bertahap); ulang berjarak 1/3/7/14 hari; kartu hafalan |
| **v2** | Fase program otomatis; bentuk soal PGK kategori dan MCMA di sesi dan skor; mode berwaktu ala CBT + mini try out; kartu konsep dan strategi; diagnosis penyebab salah dan remediasi prasyarat; butir bertanda indikator; butir untuk indikator 7/18/tabel; soal varian |
| **v3** | Bahasa Indonesia SD, lalu SMP/SMA; tes diagnostik untuk anak tanpa try out; pembayaran dan pembukaan paket otomatis |

## 11. Risiko utama

| Risiko | Mitigasi |
|---|---|
| Peserta terlalu sedikit (9 anak) untuk membuktikan apa pun | Disebut "arah kasar"; hindari klaim; perluas peserta; pembanding luar TKA 2026 sebagai konteks |
| Kunci salah (tanpa tombol laporan) | Pemeriksaan penuh independen atas semua butir yang dapat dipilih; butir meragukan dikeluarkan; label sumber soal; admin dapat menonaktifkan butir manual |
| Klaim berlebihan | Tingkat klaim §7; semua teks ke orang tua "gambaran kemajuan latihan" |
| Selisih Cek Akhir mencampur kemajuan dan perbedaan kesulitan bentuk | Kerangka per indikator sama; perkiraan kesulitan dari peserta baru; laporan per indikator; batas diakui di laporan |
| Anak kewalahan | Maks ±15 menit, hari istirahat, tapering; pantau tren akurasi turun dan bolos |
| Tanggal/format TKA berubah | Tanggal satu konstanta (`lib/persiapan-tka/jadwal.ts`); konfirmasi resmi |
| Satu pengembang, jendela waktu ketat | Daftar wajib dipangkas di §5; tanggal live digeser bila butir (a) belum selesai |
| Kanibalisasi kelas tatap muka | Dipantau; paket diposisikan pendamping harian |
| Data anak | Dipakai hanya untuk program ini; data pembanding tanpa nama; skor TKA sukarela dengan persetujuan |

## 9A. Jawaban pemilik atas final check council (23 Des 2026)

| # | Usulan council | Jawaban pemilik | Dampak |
|---|---|---|---|
| 1 | Ukuran utama dari soal luar | **Try Out 1 hanya titik awal (baseline).** Kemajuan diukur dengan soal yang belum pernah dilihat anak | Cek Akhir C1/C2 (butir baru, paralel dengan kerangka Try Out 1); soal yang sama tidak diulang; set A/B 20 butir dibatalkan; catatan kesetaraan di §7 |
| 2 | Halaman baca-saja orang tua | **Buat bila memang dibutuhkan** | Belum dibangun. Pemicu: bila ringkasan WhatsApp manual dari admin tak lagi tertangani (peserta bertambah jauh di atas 9) atau orang tua berhenti karena tak melihat kemajuan. Keputusan dinilai ulang pada putusan hari ke-56 (8 Mar) |
| 3 | Bahasa Indonesia SD lebih awal | **Fokus Matematika dulu** | Bahasa Indonesia tetap di tahap berikutnya (§10) |
| 4 | Menambah peserta | **Ya, bisa ditambah nanti** | Peserta try out ditambah bertahap; hasil tetap "arah kasar" sampai n ≥ 30 |
| 5 | Pemeriksaan sampel oleh manusia | **Tidak ada**; pemilik mempercayakan pembangun | Mutu kunci sepenuhnya bergantung pada pemeriksaan tiga lapis dan berkas audit (§5a); tidak ada jaring kedua, jadi pemeriksaan tidak boleh dilonggarkan |
| 6 | Bank latihan bergaya TKA (temuan §6) | **Diputuskan sebagian:** Try Out 1 tetap patokan; Cek Akhir paralel Try Out 1 buatan Claude; soal Formative dan Simulasi masuk lapis latihan tantangan (§6A). Belum diputuskan: live 11 Jan dengan lapis yang ada lalu ditebalkan, atau tunda sampai tebal | Usulan: dua lapis bank (fondasi Misi + bergaya TKA), Cek Akhir bergaya TKA; sumber dari bahan Drive dan try out; butuh pemeriksaan kunci dan, untuk butir bergambar, gambar |

## 12. Istilah

- **Zona hijau/kuning/merah:** pengelompokan anak saat masuk menurut skor tes fondasi (tahun lalu: 17–20 siap, 11–16 tambal sulam, 0–10 darurat). *Belum ada di sistem.*
- **Minggu Detoks:** 3–5 hari pertama khusus fondasi bagi anak zona merah. *Belum ada.*
- **Porogapit:** pembagian bersusun (bahasa kelas tahun lalu).
- **Lembar sakti / kartu hafalan:** ringkasan satu lembar rumus dan nilai wajib hafal (pecahan istimewa, satuan, tripel Pythagoras). *Belum ada.*
- **PG / PGK kategori / MCMA:** pilihan ganda tunggal / benar-salah per pernyataan / pilih semua jawaban yang benar. Dua yang terakhir belum dilatih di Persiapan TKA.
- **Knowing / Applying / Reasoning:** tiga level kognitif kerangka asesmen resmi.
- **Soal mutan (varian):** soal yang sama dengan angka atau cerita diubah untuk menguji pemahaman. *Belum ada.*
- **Probe / interleaving / tapering:** istilah internal (soal pengukur topik jatuh tempo / mencampur topik / mengurangi beban menjelang ujian). Tidak muncul di layar anak.
- **Titik awal / Cek Akhir:** hasil Try Out 1 (30 butir) saat pertama dikerjakan / dua tes C1 (hari ke-28) dan C2 (±H-14) berisi butir baru yang belum pernah dilihat anak.
- **Hari ke-N, cek kemajuan:** hari sesi yang telah selesai; tiap 14 hari sesi berisi 9 butir baru dari tiga topik terlemah.

## 13. Lampiran dan berkas terkait
- `docs/prd-persiapan-tka-lampiran.md`: model kemampuan, pemetaan bahan tahun lalu (3 sumber Drive), keputusan council, rencana pembuktian, status lengkap.
- `docs/rancangan-persiapan-tka.md`: keputusan council 23 Des (sebagian usang).
- `docs/audit-cakupan-tka-sd-mat.md`: cakupan bank soal terhadap 30 indikator.
- Kode: `lib/persiapan-tka/`, `app/umum/persiapan/`, migrasi `supabase/migrations/280_persiapan_tka.sql` (sudah dijalankan).

## 6B. Pemeriksaan kunci bank latihan (23 Des 2026)

- Soal isian (200) dibuang: TKA tidak punya isian. Bank latihan = 757 butir (568 PG + 189 B/S).
- Temuan mutu: 567 dari 568 kunci PG = A, 77% kunci adalah opsi terpanjang, B/S 172 benar : 17 salah. Pola ini membocorkan jawaban.
- Perbaikan: 439 PG ditulis ulang dan diacak (kunci A152/B140/C146/D130, terpanjang 19%), 78 pernyataan B/S dibalik jadi salah (98 benar : 91 salah).
- Pemeriksaan buta oleh dua penyelesai independen (Sonnet dan Opus): 509 dari 513 butir yang diubah lulus; 129 butir hanya diacak lulus pada pemeriksaan awal.
- 748 butir ditandai `kunci_ditinjau=true`; 9 ditolak (daftar: `docs/audit-kunci-persiapan-tka-ditolak.json`). Pemilih hanya membaca butir bertanda ini.
- Keterbatasan: belum ada lapisan kode independen untuk soal berangka; beberapa penyelesai mengaku menghitung di kepala.
- Cadangan bank asli: ~/tera-cadangan-bank-persiapan-tka-2026-12-23.json.

## 6C. Pemeriksaan 30 kunci Try Out 1 (23 Des 2026)
Dua penyelesai buta (Opus dan Sonnet, melihat gambar soal) mengerjakan 30 butir. 28 butir cocok dengan kunci pada kedua penyelesai. Dua butir perlu keputusan pemilik: no. 14 (pernyataan bangun datar: Opus menjawab semua benar, Sonnet sesuai kunci; soal membuka tafsir pemotongan) dan no. 15 (jumlah kubus; 13/14/15 sama-sama mungkin menurut proyeksi, Sonnet menjawab "?"). Soal ini berasal dari situs kisi-kisi resmi, jadi kunci tidak diubah. Catatan kecil: no. 11 gambar bertuliskan "susu sugar", no. 12 opsi "October" berbahasa Inggris, no. 6 pecahan campuran 3 7/6 tidak baku. Karena Try Out 1 hanya baseline, saran: no. 14 dan 15 tidak dihitung dalam pembacaan hasil.

## 6D. Uji pakai dengan akun uji (23 Des 2026)
Akun uji dibuat di database (peserta + hasil Try Out 1 buatan + rencana), masuk dengan kode lewat sora.localhost:3000, lalu: beranda tampil, kartu Persiapan TKA terbuka, sesi hari ke-1 muncul (8 butir, "103 hari lagi menuju TKA"), jawaban dinilai "Benar" dan pembahasan tampil. Seluruh data uji sudah dihapus (peserta, percobaan, jawaban, rencana, sesi). Simulasi 95 hari dengan bank sungguhan: sesi terisi, bank tidak habis. Belum diuji lewat layar: hari cek, tantangan, hari istirahat/tenang.

## 6E. Lapisan kode untuk butir berangka (23 Des 2026)
570 butir bank latihan yang memuat angka (474 PG + 96 B/S) dikerjakan penyelesai ketiga yang wajib menghitung dengan program Python lalu mencocokkannya ke tiap pilihan. 569 cocok dengan kunci. Satu beda (no. 421, "siapa membaca buku paling banyak": kunci Budi, 8 buku; penyelesai kode menjawab Citra, 3 buku) adalah galat penyelesai, bukan kunci: dicek manual, kunci benar. 167 butir berupa konsep dan ditandai mode "nalar" (tidak bisa dihitung). Catatan jujur: sebagian penyelesai menulis konstanta jawaban di skrip untuk beberapa butir, jadi lapisan ini lebih lemah daripada hitungan murni.

## 6F. Cek Akhir 1 (C1) disusun dan diperiksa (23 Des 2026)
28 butir pengganti paralel Try Out 1 (indikator 7 dan 18 dikecualikan), ditulis Opus per indikator, tanpa gambar (data disajikan sebagai teks/tabel teks; kompromi dicatat: no. 14 dan 15 mengganti bentuk soal, no. 26 diagram batang jadi daftar teks). Diperiksa dua penyelesai buta (Opus dan Sonnet): 23 butir lulus bersih; 5 butir (no. 1, 9, 12, 13, 27) dinilai ragu oleh satu penyelesai, satu (no. 13) berselisih karena penghitungan sudut siku-siku huruf F (kunci benar: 8 siku-siku, 2 sudut 270 derajat; pernyataan dan pembahasan diperbaiki), dan no. 9, 12, 27 diperjelas kalimatnya (satuan Wh, "kapan saja ... sampai pertengahan Maret", "tidak lagi melewati batas"). Letak kunci PG diseimbangkan (A/B/C/D masing-masing 4) dan tidak ada kunci yang terpanjang secara tegas. Disimpan sebagai kuis **draf** "Cek Akhir 1 Matematika SD (draf)" (kode CA1RUF, belum terbit, hasil tertutup) dan berkas `docs/cek-akhir-1-matematika-sd.json`. Perbaikan no. 9, 12, 13, 27 belum diperiksa ulang oleh penyelesai buta. Cara anak mengerjakannya pada hari ke-28 (tautan atau kartu di Persiapan TKA) dan C2 belum dibuat.

## 6G. Cek Akhir 2 (C2) dan penerbitan Cek Akhir (23 Des 2026)
C2: 28 butir paralel Try Out 1 yang berbeda dari Try Out 1 dan dari C1 (angka, konteks, struktur), tanpa gambar, kunci PG merata (A/B/C/D masing-masing 4), 1 dari 16 PG yang kuncinya jelas terpanjang. Diperiksa dua penyelesai buta: 24 butir bersih; no. 29 (pernyataan "paling sedikit 3.000 watt" tetap benar secara logika, diubah jadi 3.500 watt agar jelas Salah), no. 27 (kalimat "yang cukup agar" ditambahkan), no. 1 dan 13 ragu ringan, kunci benar. Perbaikan no. 27 dan 29 belum diperiksa ulang penyelesai buta. Disimpan sebagai kuis draf "Cek Akhir 2 Matematika SD (draf)" (kode CA2xxx) dan `docs/cek-akhir-2-matematika-sd.json`.
**Cara menerbitkan (admin):** ubah judul kuis menjadi persis "Cek Akhir 1 Matematika SD" atau "Cek Akhir 2 Matematika SD" (tanpa "(draf)") dan status menjadi published. Kuis berjudul awalan "Cek Akhir" disembunyikan dari daftar Try Out biasa (Tera dan Sora); kartunya muncul di Persiapan TKA anak: C1 sejak hari ke-28 (selama masih >7 hari menuju TKA), C2 pada H-16..H-8. Hasil anak dibandingkan dengan Try Out 1 pada indikator yang sama (tanpa indikator 7 dan 18). Untuk C1 terbitkan menjelang 28 Jan, untuk C2 menjelang 18 Mar.

### 6H. Pemeriksaan ulang kunci yang diragukan (23 Des 2026)
- Try Out 1 no. 15 (kubus): kunci 15 dipertahankan. ChatGPT menjawab 13 dengan hitungan 11 kubus terlihat yang tidak teliti; hitung ulang dari gambar: menara dan kubus kanan-belakang berdiri setinggi satu tingkat sehingga masing-masing butuh kubus tersembunyi.
- Try Out 1 no. 14 (segi banyak): ChatGPT dan penyelesai Opus menjawab Benar-Benar-Benar; persegi panjang 6x3 memang bisa dibelah jadi segitiga+trapesium, dan jadi 2 segitiga+layang-layang (bentuk belah ketupat). Kunci tersimpan [B,S,S] tidak sesuai matematika; BELUM diubah (kuis terbit), menunggu keputusan pemilik.
- C1 no. 12 (huruf F): ternyata 10 sudut = 7 siku-siku + 3 sudut 270 derajat; pernyataan diganti "7 sudut siku-siku" (kunci tetap Benar), sudah ke DB draf.
- C1 no. 1, 9, 13, 27 dan C2 no. 1, 13, 27, 29: dihitung ulang manual, kunci benar.
- Try Out 1 no. 14, putaran Gemini (High): Benar-Benar-Benar; Gemini memberi pembelahan layang-layang sejati (titik (4,2),(6,1),(4,0),(1,1) pada persegi panjang 6x3 dengan 2 segitiga sisa). ChatGPT, Opus, Gemini dan bukti sendiri sepakat; kunci tersimpan [B,S,S] masih belum diubah. No. 15: Gemini juga setuju 2 kubus tersembunyi, salah hitung 12 terlihat (yang benar 13) -> kunci 15 tetap.
- 23 Des 2026: kunci Try Out 1 no. 14 DIUBAH jadi [B,B,B] (kuis terbit + bank item f42bc4ac + kunci-buatan-claude.json), atas persetujuan pemilik. Dasar: ChatGPT, Gemini, Opus, bukti sendiri, dan kunci Drillo (situs pihak ketiga, bukan resmi) sepakat; hanya 8 jawaban anak yang terdampak. No. 15 tetap D (15), Drillo cocok.

### 6I. Kunci RESMI Paket 2 diperoleh (23 Des 2026)
Setelah mengerjakan simulasi Paket 2 di Pusmendik (akun tes) dan menekan Selesai, halaman "Reviu Hasil Simulasi" menampilkan kunci resmi 30 soal: `docs/tka-simulasi/kunci-resmi-sd-mat-paket2-20261223.md`. Soal Try Out 1 (kisi-kisi) bernomor sama.
Beda dengan database: Try Out 1 no. 12 (laundry; resmi hanya 3 Sep + 27 Sep, DB menambah 21 Okt), no. 14 (resmi B,B,S; DB B,B,B), no. 24 (keset; resmi B,B,S; DB B,S,S). Paket 2: no. 10 (laundry), 12 (segi banyak, DB B,S,S), 13 (kubus, resmi 15, DB 14), 20 (keset). DITERAPKAN 23 Des 2026 atas perintah pemilik (7 kunci diubah, 24 jawaban Try Out 1 dinilai ulang, 8 total skor diperbarui); cadangan ke `docs/tka-simulasi/cadangan-kunci-resmi-paket2-20261223.json`. Nomor lain cocok dengan kunci resmi.

### 6J. Gambar Cek Akhir (23 Des 2026)
Gambar dibuat dua jalur: (a) diagram batang dan jam dibuat dengan kode (`docs/cek-akhir-gambar/buat-gambar-data.mjs`, SVG lalu PNG supaya angka tepat; bucket quiz-uploads menolak SVG), diunggah ke `quiz-uploads/cek-akhir/`; (b) bangun datar/ilustrasi lewat ChatGPT (percobaan C1 no. 14 baik, `c1-14-percobaan-chatgpt.png`, belum dipasang). Terpasang di soal draf: C1 no. 19, 28, 29, 30 dan C2 no. 19, 28, 29, 30 (tabel/uraian teks diganti gambar). Tahap 2 (kode, presisi): C1 no. 1, 13, 14, 15, 20, 22, 23, 24 dan C2 no. 1, 13, 14, 15, 20, 21, 22, 23, 24 (kue/lahan, huruf F/T, bangun datar, kubus isometrik, segi enam/rumah, lukisan/poster, tatakan/alas duduk, bintang) lewat `bentuk.mjs` + `render.py`. Sisa masih teks/tabel: no. 2-5, 9-12, 17 (botol/gelas), 21 C1 (susunan segitiga), 25 (kipas/jangka), 26 (diagram pilihan) dan tabel gizi/jadwal.

### 6K. Gambar Cek Akhir, gelombang 3 (23 Des 2026)
- Dipasang: C1 no. 17 (botol P/Q/R/S), C1 no. 21 (susunan segitiga), C2 no. 17 (gelas K/L/M/N). Skrip: `docs/cek-akhir-gambar/tambahan.mjs`.
- Gelombang 4: C1 no. 25 (kipas) dan C2 no. 25 (jangka) dipasang (`sudut.mjs`).
- Sisa tanpa gambar: no. 2–5, 9–12 (tabel teks, sudah terbaca), no. 26 (pilihan berupa teks tinggi batang; dibiarkan).
- Catatan: nomor `no` di JSON tidak berurutan 1..28 dan tidak sama dengan `order_index` di DB (indeks ke-i JSON = order_index i). Cocokkan baris DB dengan JSON lewat indeks, bukan `no`.

### 6L. Lapis bergaya TKA masuk bank latihan (23 Des 2026)
- Kunci RESMI Simulasi Paket 1 SD Matematika diperoleh lewat Reviu Hasil Pusmendik: `docs/tka-simulasi/kunci-resmi-sd-mat-paket1-20261223.json`. Dibandingkan dengan database: **30 dari 30 cocok** (tidak ada kunci yang berubah).
- 30 butir Paket 1 diaktifkan di bank: topik dari peta indikator, peruntukan latihan, bloom 5 (tingkat tantangan), `kunci_ditinjau=true`, label sumber "Simulasi TKA Pusmendik (Paket 1)", penanda PERIKSA diganti label kunci resmi. Cadangan baris lama: `docs/tka-simulasi/cadangan-bank-sd-mat-p1-20261223.json`. Efek samping: butir ini juga terlihat di Misi (topik AC-13..31).
- Kode: sesi harian kini melayani pilih banyak (`mcq_multi`) dan kisi pernyataan (`statement_grid`), dinilai semua-atau-tidak (`lib/persiapan-tka/nilai.ts`, 7 tes lulus, tsc bersih; `SesiHarian.tsx` menunggu semua baris kisi terjawab).
- Anak yang sudah mengerjakan Paket 1 tidak mendapat butir ini lagi (aturan "belum pernah dilihat"); manfaatnya terutama untuk anak baru. Penebalan lebih lanjut (Formative, Mini Try Out) tetap butuh bahan dari Drive dan izin unduh.
- Konten layar dan templat WhatsApp: `docs/persiapan-tka-konten-layar.md` (bahan untuk Claude Design).

### 6M. 24 butir baru bergaya TKA dan simulasi kapasitas (23 Des 2026)
- 24 butir baru (7 PG tunggal, 7 pilih banyak, 10 kisi pernyataan; konteks cerita dan tabel teks, tanpa gambar) disusun Claude lintas topik AC-13..31, kunci dihitung dengan program (asersi di skrip), posisi kunci PG disebar, urutan pernyataan kisi diacak. Masuk bank: peruntukan latihan, bloom 5, label "Tim penyusun soal Tera (bergaya TKA)". Berkas: `docs/tka-simulasi/butir-bergaya-tka-sd-mat-baru-20261223.json`. Pemeriksaan buta oleh penyelesai kedua BELUM dilakukan (hanya kode dan hitung ulang oleh penyusun).
- Bank pemilih kini ±800 butir (PG, benar-salah, pilih banyak, kisi). Simulasi 95 hari: lihat angka di laporan sesi; tidak habis.
- Cek Akhir no. 26 dan tabel no. 2–5, 9–12 tetap teks (sengaja).

### 6N. Tabel Cek Akhir jadi gambar; pemeriksaan gambar (23 Des 2026)
Tabel data C1/C2 no. 2, 3, 4, 9, 10, 11 diganti gambar tabel (12 gambar; no. 12 tanpa judul kolom dan no. 26 tetap teks). Pemeriksaan: 42 gambar di 56 soal draf dimuat dari penyimpanan publik tanpa gagal. Tampilan di layar anak sebenarnya belum dilihat (soal masih draf).

### 6O. Umpan balik pemilik atas hari 1 dan 2, dan perbaikannya (23 Des 2026)
- **Kesulitan:** hari 1 terlalu mudah, hari 2 loncat (sebagian karena sesi hari 2 saya susun manual untuk uji tampilan). Perbaikan di `lib/persiapan-tka/pemilih.ts`: pemanasan 3 butir (sedikit lebih ringan) + inti 5 butir; butir dipilih menurut **kuantil tingkat** dari butir yang masih tersedia (awal program di sekitar tengah, makin dekat TKA makin ke soal tersulit; topik kuat naik lebih cepat). Kuantil dipakai, bukan angka Bloom tetap, supaya soal sulit yang terbatas tidak habis di awal. Jatah butir berformat TKA = min(tanjakan minggu 1..5, persediaan ÷ hari aktif tersisa), jadi 1 per hari hampir sepanjang program. Simulasi 95 hari: tidak ada hari kehabisan soal; inti hari 1 sekitar tingkat 3 dengan 1 butir TKA, akhir program didominasi tingkat 5–6.
- **Keterbatasan jujur:** persediaan butir berformat TKA hanya ±54 (8% dari seluruh butir yang dipakai). Penambahan butir berformat TKA (soal Formative/Mini Try Out dari Drive atau disusun baru) adalah cara terbaik menaikkan proporsinya.
- **Tampilan:** benar-salah per pernyataan di sesi harian kini tabel (kolom Pernyataan, kolom Benar, kolom Salah dengan radio) seperti TKA asli (`InputSoal` prop `tampilanTka`, hanya Persiapan TKA).
- **Teks:** lencana/label sumber untuk butir buatan sendiri kini "Disusun Tim Tera · format TKA" (sebelumnya "Tim penyusun soal Tera (bergaya TKA)").

### 6P. Pemilih menurut rantai prasyarat, Tes Perkembangan, Posisimu, Peta (24 Des 2026)
- **Topik aktif:** maksimal 3 topik dilatih bersamaan; sebuah topik terbuka bila belum kuat (<70%) dan semua prasyaratnya kuat (rantai dari `topik_prasyarat`).
  Topik yang membuka paling banyak topik lain didahulukan, lalu yang terlemah. Penguasaan dari latihan (minimal 5 jawaban) menggantikan hasil Try Out;
  status kuat hanya dicabut bila akurasi latihan turun di bawah 50%. Topik buntu (20 jawaban, <50%) digeser ke belakang. Soal sulit (Bloom 5-6) maksimal 2 per hari
  dan tidak diberikan di topik yang dasarnya belum terbukti. Diuji dengan simulasi 84 hari (`docs/tka-simulasi/simulasi-pemilih-20261224.mts`; anak simulasi belajar lebih cepat dari anak nyata).
- **Tes Perkembangan** menggantikan "Cek Akhir": Tes 1 pada hari ke-28 (akhir fase 2), Tes 2 pada H-16..H-8. Tes yang sudah terbit dan belum dikerjakan menggantikan latihan
  paling lama 5 hari kalender. Cek kemajuan hari ke-27 dihapus. Cek kemajuan lain hanya memakai soal Bloom <5 dan jatuh ke sesi campuran bila isinya <6 butir.
- **Posisimu** (`/umum/persiapan/posisi`): nilai dan kategori, persen per bidang dan topik, garis patokan awal (Try Out 1), target (min 70, +30) hanya untuk topik yang sedang dilatih.
  **Peta jalanmu** (`/umum/persiapan/peta`): empat fase menurut tanggal rencana, topik menunggu dikelompokkan menurut prasyarat.
- **Bank soal:** +152 butir format TKA hari ini (semua 19 topik kini >= 8 butir format TKA; total 206). Lolos pemeriksa buta kedua 152/152. Lihat `stok-soal-persiapan-tka.md`.
- **Belum:** Tes Perkembangan 1/2 masih berjudul "(draf)" sampai pemilik menerbitkan; tombol admin "lewati tes" dan penanda WhatsApp orang tua belum dibuat;
  tampilan Posisimu dan Peta belum dilihat di browser (360px). Vercel sudah dideploy (97e7e62, 24 Des 2026); Netlify belum.
