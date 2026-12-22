# Lampiran PRD Persiapan TKA: model, pemetaan bahan tahun lalu, keputusan council, rencana pembuktian

> **Catatan 23 Des 2026: lampiran ini adalah versi 1 dan SEBAGIAN DIGANTIKAN oleh `docs/prd-persiapan-tka.md` (v2).** Yang tidak berlaku lagi: pilot terpisah, tombol "Soal ini aneh" dan migrasi 281, pembukaan bergilir, data tahun lalu sebagai pembanding, "tapering bertentangan dengan v1", dan 14 pertanyaan terbuka di §14 (sudah diputuskan di §9 PRD v2). Yang masih berguna sebagai rujukan: §3A (pemetaan bahan tahun lalu), §3B (keputusan council 1), §4 (model kemampuan), §9A (rencana pembuktian, dengan catatan di atas), §12 (status kemampuan).


Status: draf untuk diputuskan pemilik, 23 Des 2026. Dokumen ini menulis **sistem yang ideal**, lalu menandai mana yang
sudah ada (v1, Matematika SD) dan mana yang belum. Angka target adalah **hipotesis**, bukan janji; semuanya diuji lewat pilot.

Dokumen terkait: `docs/rancangan-persiapan-tka.md` (keputusan council), `docs/audit-cakupan-tka-sd-mat.md` (cakupan bank soal).

---

## 1. Tujuan

**Tujuan utama:** anak yang menjalani Persiapan TKA mendapat **skor TKA yang lebih tinggi daripada yang akan ia peroleh tanpa program ini**.

Skor TKA sendiri baru diketahui setelah ujian, jadi kita tidak bisa mengelolanya langsung. Yang bisa dikelola adalah rantai sebab-akibat di bawahnya:

```
kebiasaan berlatih ──► penguasaan konsep per indikator ──► ketepatan & kecepatan menjawab format TKA ──► skor TKA
   (adherence)            (diagnosis + remediasi)              (strategi + simulasi CBT)
```

Tiap mata rantai punya ukuran sendiri (bagian 9). Sistem dianggap berhasil bila **semua mata rantai bergerak**, bukan hanya jumlah soal yang dikerjakan.

**Bukan tujuan:** menghafal soal TKA (bank soal berbeda dari butir ujian asli), menjanjikan skor tertentu, menggantikan guru.

## 2. Pengguna

| Pengguna | Kebutuhan | Yang harus terasa |
|---|---|---|
| **Anak (SD kelas 6, nanti SMP/SMA)** | Tahu apa yang dikerjakan hari ini, merasa maju, tidak bosan, tidak malu salah | "Latihan singkat, aku tahu aku makin bisa" |
| **Orang tua (pembayar)** | Bukti anaknya membaik, tahu apa yang bisa dibantu, tidak perlu memantau | "Uang saya bekerja; saya tahu posisi anak saya" |
| **Admin/guru Tera** | Tahu siapa yang berhenti, siapa yang butuh bantuan manusia, mutu soal | "Saya mengintervensi tepat sasaran" |

Tidak ada halaman orang tua. Orang tua menerima ringkasan lewat WhatsApp yang dikirim admin (keputusan pemilik).

## 3. Prinsip desain

1. **Personalisasi adalah produknya.** Dua anak dengan hasil try out berbeda tidak boleh mendapat latihan yang sama.
2. **Aturan, bukan AI, di tengah sistem.** Pemilihan butir memakai aturan jika-maka yang dapat dijelaskan dan diuji; tiap pilihan membawa alasan.
3. **Satu putaran harian, ±15 menit.** Anak dibimbing per hari, tidak dilepas memilih sendiri.
4. **Ukur yang menyebabkan skor, bukan yang mudah dihitung.** Jumlah soal bukan ukuran.
5. **Jujur.** "Gambaran kemajuan latihan", bukan prediksi nilai. Tidak ada janji hasil.
6. **Tanpa tekanan beracun.** Tidak ada streak yang hangus, tidak ada peringkat antaranak; bolos menggeser jadwal.
7. **Manusia di tempat yang tepat.** Sistem memanggil guru bila ia buntu, bukan menyembunyikan buntunya.
8. **Kunci jawaban terpercaya.** Satu soal salah kunci merusak kepercayaan anak dan orang tua; mutu soal adalah syarat peluncuran.

## 3A. Warisan: program kelas TKA Bimbel Tera tahun lalu → sistem

Program ini bukan dimulai dari nol. Tahun lalu pemilik menjalankan kelas "Class of Champions" (SD kelas 6, 14 anak) dengan tiga bahan. Persiapan TKA adalah **versi otomatis dan personal dari program itu**. Bagian ini memetakan tiap gagasan bahan itu ke sistem hari ini, supaya tidak ada pelajaran yang hilang.

### 3A.1 Tiga bahan sumber
1. **Google Doc "Strategi belajar TKA"** (21 tab): tes fondasi 25 soal dengan kunci dan diagnosis salah per nomor; 30 soal kisi-kisi TKA beserta prasyarat tiap soal; analisis soal (komposisi domain, jebakan, rekomendasi mengajar); strategi "Make It Stick"; 6 paket interleaving; bootcamp 30 hari; cheat sheet "Lembar Sakti"; sistem monev (Kartu Kendali, Jurnal Kesalahan, LJK, flashcard, Jebakan Batman); pembahasan 30 soal; LKS harian; blueprint bulan ke-2.
2. **Google Doc "[Master] Racikan Soal TKA NotebookLM (Bilangan)"**: bank soal Bilangan yang disusun dari kerangka asesmen resmi (Perkaban 047/H/AN/2025) menurut **3 bentuk soal × 3 level kognitif**: PG, PGK kategori (benar/salah per pernyataan), PGK pilihan jamak (MCMA) × Knowing, Applying, Reasoning; ditambah Mini Try Out 15 soal (5 PG, 5 PGK kategori, 5 MCMA).
3. **Folder Drive "TKA"**: 25 Google Form "Latihan Fondasi TKA", Try Out TKA 1–3, dan spreadsheet "Db Nilai". Form tidak terbaca lewat konektor; hanya spreadsheet nilai yang terbaca.

### 3A.2 Padanan gagasan → sistem

| Gagasan di bahan tahun lalu | Padanan di sistem | Status |
|---|---|---|
| **Tes fondasi 25 soal + kunci diagnosis per nomor** (mis. salah no. 14–17 = satuan, no. 1–6 = "penyakit kronis" bilangan) | Skor per indikator dari try out → topik (`tka_peta_indikator_topik`) | **Sebagian.** Peta ada; tes fondasi *prasyarat* (perkalian, porogapit, desimal koma lurus, hafalan satuan) belum ada |
| **Zona Merah/Kuning/Hijau** ("Resep Dokter": 0–10 darurat, 11–16 tambal sulam, 17–20 siap tempur) | Tahap kemajuan topik (baru mulai … sudah kuat) | **Sebagian.** Tahap ada per topik; **keputusan masuk program** (merah = "Minggu Detoks" 3–5 hari fondasi dulu, jangan langsung materi TKA) belum ada |
| **Flash Drill** 5–10 isian tanpa pilihan, target ±1 menit | Pemanasan 5 isian lintas topik | **Ada**, tanpa target waktu |
| **Misi Utama** soal TKA asli/variasinya | Inti sesi (2–3 soal topik terlemah) | **Ada** |
| **Interleaving** (Paket Campur Sari, review acak hari ke-6) | Hari campuran, pemanasan lintas topik | **Ada** |
| **Spaced repetition "Boomerang"** (hari 1 → 3 → 7 muncul lagi) | Soal ulang topik jatuh tempo (1 butir/sesi) | **Sebagian**; jadwal 1/3/7/14 belum |
| **Generation** (soal tersulit *sebelum* diajar, "salah tidak apa-apa") | — | **Belum** |
| **Elaboration / Jurnal Kesalahan** (4 kolom: salah hitung, lupa rumus, tidak baca soal sampai selesai, menebak) | Alasan salah: ceroboh, lupa cara, tidak paham soal, menebak (empat alasan sama) | **Dikumpulkan, belum dipakai** |
| **Kartu Kendali "Road to Champion"** (kotak soal 1–30, hijau/merah, target semua hijau sebelum hari H) | Kartu "Perjalananmu" per topik | **Sebagian.** Bentuk yang diminta bahan itu adalah *per indikator* (30 kotak), bukan per topik; belum ada |
| **Flashcard hafalan mati** (pecahan istimewa, tripel Pythagoras, tangga satuan, hari dalam bulan) | Butir isian bank Misi | **Sebagian.** Belum ada set kartu hafalan yang disetel khusus dan diulang cepat |
| **Cheat sheet "Lembar Sakti"** | — (rancangan: kartu konsep) | **Belum** |
| **Jebakan Batman / Soal Mutan** (soal yang sama, angka atau cerita diubah, untuk menguji logika bukan hafalan kunci) | — | **Belum**; bank hari ini soal tetap, bukan varian berparameter |
| **Teknik jalan pintas** (estimasi, eliminasi pilihan, baca pertanyaan dulu, model batang) | — (rancangan: kartu strategi) | **Belum** |
| **Istirahat tiap hari ke-7**, checkpoint tiap Jumat | Hari istirahat, cek kemajuan tiap dua minggu | **Ada** |
| **Checkpoint 1 bulan**: Speed Trap (20 operasi/3 menit), Concept Interview lisan (jebakan 47 vs 509/59, 3×12 vs 12×3), Bar Model Challenge | — | **Belum**; wawancara dan bar model tetap kerja guru, sistem hanya mencatat hasilnya |
| **Micro-testing**: Sudden Death (minggu 6, retensi), Mixed Bag (minggu 8), Simulation (minggu 12, timer, hening, stabil >75) | Cek kemajuan 2 mingguan (9 butir baru) | **Sebagian**; simulasi berwaktu belum |
| **Bulan ke-2**: autopsi, speed drill, soal mutan, simulasi realistis jam biologis, **tapering H-3** | Satu fase generik | **Belum**; lihat fase di §5.1 |
| **LJK simulasi** (menghitamkan bulatan) | — | **Tidak relevan**: TKA berbasis komputer; digantikan mode CBT |
| **Bank 3 bentuk × 3 level kognitif**, termasuk PGK kategori dan MCMA | Bank hanya dipakai: pilihan ganda tunggal, benar-salah tunggal, isian | **Celah penting**; lihat §6.3 |

### 3A.3 Data nyata kelas tahun lalu (Db Nilai, 14 anak, 25 soal fondasi)
- Paling lemah: **urutkan pecahan 65**, **bagi pecahan 75**, **keliling 77**, **operasi campuran 79**, **sudut jam 80**.
- Paling kuat: **waktu 100**, **total tabel 100**, **diagram batang 99**, **baca tabel 97**.
- **Variasi antaranak lebih besar daripada variasi antartopik.** Artinya satu urutan topik yang sama untuk semua anak akan salah untuk kebanyakan anak; dasar kuat bagi prinsip "personalisasi adalah produknya".
- Pelajaran isi: pecahan (urut, bagi, campuran) adalah beban utama dan harus tebal di bank; membaca data kurang perlu dilatih lebih daripada pecahan, kecuali butir bergambar.
- Catatan: n kecil dan tes fondasi, bukan TKA; dipakai sebagai petunjuk prioritas isi, bukan ambang.

### 3A.4 Hal yang bahan tahun lalu ajarkan dan sistem harus hormati
1. **Mulai dari fondasi, bukan dari soal TKA.** Anak zona merah dibawa dulu ke hafalan dasar (perkalian, porogapit, desimal, satuan) sebelum program utama; memaksakan program TKA ke anak merah menimbulkan stres.
2. **Latihan awal tanpa pilihan** (isian) menyingkap penguasaan nyata; pilihan ganda menyembunyikan tebakan. Pemanasan isian sudah mengikuti ini.
3. **Salah itu data.** Jurnal Kesalahan dan Kartu Kendali adalah inti mengajar tahun lalu; di sistem dua-duanya baru separuh.
4. **Beban turun menjelang ujian (tapering).** Tiga hari terakhir hanya meninjau ringkasan; fokus tenang dan tidur. **Ini bertentangan dengan keputusan v1 "sesi tetap penuh sampai TKA"**: sesi penuh dipertahankan sampai sekitar seminggu sebelum, lalu mengecil (lihat §5.1 fase E).
5. **Sebagian tugas memang milik guru** (wawancara konsep, "guru cilik", bar model di papan). Sistem memanggil guru, tidak menirunya.
6. **Waktu tahun lalu hanya 30 + 30 hari; anak kita punya ±103 hari.** Fase skala dengan hari yang tersisa, bukan 30 hari tetap.

---

## 3B. Keputusan council (23 Des 2026) dan nasibnya di PRD ini

Sumber: `docs/rancangan-persiapan-tka.md`. Council menyepakati prinsip dan **memotong** beberapa hal dari v1 karena "jadwal TKA belum pasti". PRD ini menggambarkan sistem sempurna, jadi tiap potongan harus dinilai ulang, bukan diam-diam dimasukkan.

| Keputusan council | Nasib |
|---|---|
| Produk = latihan harian ±15 menit yang dipersonalisasi, bukan worksheet 30 hari seragam | **Dipertahankan** (§3 prinsip 1, 3) |
| Pakai ulang mesin Misi, jangan mesin baru | **Dipertahankan**; fitur baru wajib memakai `InputSoal`/`IsiSoal` |
| **Layar anak tanpa jargon** ("Hari 12 · sekitar 15 menit · 3 bagian"; buang: indikator, probe, retest, eskalasi, Bloom, interleaving, tapering) | **Dipertahankan.** Istilah di PRD ini untuk tim; semua fitur baru (zona, fase, tapering, kartu kendali) harus tampil dengan bahasa anak, mis. "Tiga hari santai menjelang TKA", bukan "tapering" |
| Bahasa ke orang tua jujur, tanpa janji nilai | **Dipertahankan** (§3 prinsip 5, §11) |
| Aturan pemilihan: ambang minimum butir, kecualikan butir yang pernah dikerjakan, **jangan pernah PERIKSA/draf/ditarik**, peta indikator→topik lewat tabel | **Dipertahankan** dan sudah dibangun |
| Alasan salah: sinyal lunak, maks 1–2 per sesi | **Dipertahankan**; pemakaian ke depan (§4.3) harus tetap lunak, bukan vonis |
| Bolos menggeser jadwal, tanpa streak menghukum | **Dipertahankan** |
| Pengukuran v1: penyelesaian ≥5 dari 7 hari, selisih Try Out 2 → try out sesudah paket, laporan "soal ini aneh" | **Dipertahankan** (§9) |
| **Dipotong dari v1:** lampu merah/kuning/hijau otomatis, wawancara lisan, mini try out otomatis, **tapering**, soal mutan, Feynman, indikator 7 dan 18, mapel lain, jalur anak tanpa try out | **Dinilai ulang di sini:** alasan pemotongan utama (tanggal TKA belum pasti) sudah gugur karena tanggal diketahui (5–8 Apr 2027, tunggu konfirmasi resmi). Tetap *di luar v1/pilot*; masuk v1.5–v3 di §13, dengan urutan murah dulu. Wawancara lisan dan Feynman tetap kerja guru |
| Langkah 4 "kartu orang tua" (hari ke-N dari 30, tombol pengingat) | **Digantikan** keputusan pemilik: tidak ada halaman orang tua; ringkasan WhatsApp dari admin |
| Rencana "30 hari" | **Digantikan** hitung mundur ke tanggal TKA |
| Langkah 0 "tinjau butir PERIKSA" dan langkah 5 "uji ke 3 anak, lalu 5 keluarga, baru dibuka" | **Belum dilakukan**; menjadi syarat luncur (§6.2, §13 butir 1) |

Catatan: dokumen rancangan itu sudah usang di beberapa bagian (migrasi 280 sudah dijalankan; pembaca skor dan layar sesi sudah ada). Sumber kebenaran status ada di §12.

**Satu koreksi pada §3A.4:** pernyataan "v1 bertentangan dengan tapering" perlu dibaca dengan konteks ini. Council sengaja memotong tapering dari v1; "sesi penuh sampai TKA" adalah keputusan pembangunan belakangan, bukan keputusan council. Keduanya sekarang dipertemukan di §5.1 fase E.

---

## 4. Model kemampuan (otak diagnosis)

### 4.1 Peta
- 30 indikator TKA SD Matematika → topik Misi (`tka_peta_indikator_topik`), dengan kekuatan hubungan `langsung/sebagian/kosong`.
- Topik punya prasyarat (`topik_prasyarat`, sudah ada di sistem Misi).
- **Target ideal:** tiap butir bank ditandai langsung dengan nomor indikator (bukan hanya topik), sehingga skor per indikator bisa dihitung dari latihan, bukan hanya dari try out.

### 4.2 Keadaan per topik
`belum diukur → baru mulai → mulai dilatih → makin lancar → sudah kuat`, dihitung dari jendela jawaban terakhir
(v1: ≥70% lancar, ≥85% dan ≥8 soal = kuat; ambang disetel dari data pilot).

### 4.3 Diagnosis kesalahan (belum ada, penting)
Skor rendah punya penyebab berbeda yang butuh obat berbeda:

| Penyebab | Tanda | Tindakan sistem |
|---|---|---|
| **Konsep belum paham** | salah konsisten di topik, benar pada soal Bloom rendah saja | kembali ke prasyarat, kartu konsep singkat, soal bertingkat |
| **Prasyarat bolong** | salah di topik X, topik prasyarat X juga lemah | remediasi prasyarat dulu |
| **Ceroboh** | salah pada soal mudah, benar pada soal lebih sulit; alasan "kurang teliti" | latihan kebiasaan memeriksa, bukan materi baru |
| **Salah baca soal / soal cerita** | salah pada soal cerita, benar pada soal setara bentuk polos | latihan menerjemahkan cerita ke kalimat matematika |
| **Lambat** | benar tetapi waktu jauh di atas rata-rata | latihan berwaktu bertahap |
| **Menebak** | pola acak, alasan "menebak" | soal isian (tanpa pilihan) untuk mengungkap penguasaan nyata |

v1 sudah **mengumpulkan** alasan salah (anak memilih, maksimal 2 kali per sesi) tetapi belum **memakainya**.

## 5. Sistem pembelajaran

### 5.1 Fase program (dari hari mulai sampai TKA)
Tanggal TKA SD/MI 2027: 5–8 April 2027 (konfirmasi ke sumber resmi sebelum dipakai ke orang tua).

| Fase | Porsi waktu | Fokus |
|---|---|---|
| **A. Diagnosis + zona** | minggu 1 | try out (jika belum ada) atau tes fondasi singkat; **zona merah/kuning/hijau** (padanan "Resep Dokter"). Merah = "Minggu Detoks" 3–5 hari hanya fondasi (perkalian, porogapit, desimal, satuan) sebelum fase B |
| **B. Fondasi** | ±30% | topik prasyarat dan topik terlemah; Flash Drill, kartu hafalan (pecahan istimewa, satuan, tripel Pythagoras, hari dalam bulan); kartu konsep + latihan bertingkat |
| **C. Penguatan** | ±40% | indikator satu per satu; campuran antartopik; *generation* (soal sulit dulu, sebelum diajar) untuk topik yang tidak merah; soal mutan (varian angka/cerita) |
| **D. Simulasi** | ±20% | soal tiga bentuk TKA (PG, PGK kategori, MCMA), berwaktu ala CBT, mini try out; Speed Drill; autopsi kesalahan; simulasi pada jam yang sama dengan ujian |
| **E. Penajaman dan tapering** | sekitar 7 hari terakhir | hanya kelemahan tersisa; **tiga hari terakhir hanya ringkasan/kartu hafalan, tanpa soal berat**; ketenangan dan tidur |

Skala fase dengan hari yang tersisa (tahun lalu 30 + 30 hari; anak kita bisa ±103 hari), tidak memakai hitungan hari tetap.
v1 hanya punya satu fase generik (latihan harian + cek 2 mingguan) dan sesi penuh sampai hari TKA. Fase belum berpindah otomatis; **tapering belum ada dan bertentangan dengan v1**, jadi diperbaiki lebih dulu karena murah.

### 5.2 Sesi harian (±15 menit)
Pemanasan (5 isian mudah dari beberapa topik) → inti (2–3 soal topik terlemah, bertingkat) → ulang berjarak (1 soal topik yang pernah salah) → tantangan (bila pemanasan benar semua).
Hari ke-6 campuran, hari ke-7 istirahat. Sesi tidak kosong sampai TKA selama bank cukup (terbukti dalam simulasi bank asli).

Tambahan ideal:
- **Kartu konsep** (≤1 menit baca) sebelum soal inti bila topik masih "mulai": rumus, contoh terkerja, kesalahan umum.
- **Contoh terkerja** (worked example) untuk soal pertama topik baru, lalu soal serupa (fading).
- **Ulang berjarak sungguhan:** soal salah kembali dalam 1, 3, 7, 14 hari (v1 hanya satu butir "jatuh tempo" per sesi).
- **Strategi TKA:** estimasi untuk mengecek masuk akal, eliminasi pilihan, model batang untuk soal cerita, membaca tabel dan diagram. Diajarkan sebagai kartu strategi dan dilatih di fase D.

### 5.3 Simulasi dan kebiasaan ujian (fase D)
- **Mode berwaktu** dengan tampilan menyerupai TKA (CBT), supaya format dan tekanan waktu bukan hal baru.
- **Mini try out** tiap 2–3 minggu dari butir yang belum pernah dilihat; **try out penuh** 2–3 kali menjelang TKA.
- Kebiasaan manajemen waktu: lewati dulu soal sulit, kembali di akhir; latihan menandai soal.
- Target kecepatan per soal dari data try out nasional (bila tersedia), bukan tebakan.

### 5.4 Motivasi dan kebiasaan
- Milestone yang terlihat: topik naik tahap, hasil cek dibanding try out, "hari ke-N · X hari menuju TKA".
- Pengingat harian lewat WhatsApp (admin/otomatis) pada jam yang disepakati; bila bolos, jadwal bergeser dan anak disambut hangat.
- Tantangan kecil dan pencapaian pribadi; **tanpa** peringkat, **tanpa** streak yang hangus.
- Peran orang tua: bukan mengawasi soal, melainkan menyiapkan waktu tetap dan menyapa. Pesan WhatsApp mingguan berisi satu saran konkret.

## 6. Konten

### 6.1 Sumber
Bank Misi SD (1.330 butir aktif, 19 topik), butir try out yang sudah dikerjakan (tidak diulang), buku resmi Kemendikdasmen (rujukan materi), soal simulasi Pusmendik (sudah jadi try out).

### 6.2 Standar mutu (syarat luncur)
- Kunci ditinjau: butir yang dipakai Persiapan TKA memiliki penanda `kunci_ditinjau` atau sampel diperiksa guru; butir yang dilaporkan "aneh" otomatis ditarik dari sesi sampai ditinjau.
- Isian singkat memakai pembanding toleran (sudah ada) dan, bila perlu, kunci ganda.
- Pembahasan per butir menjelaskan *mengapa*, bukan hanya jawaban.

### 6.3 Celah isi yang diketahui (SD Matematika)
- Indikator **7** (diagram alir) dan **18** (neraca) tidak punya butir pendukung.
- Indikator **27–30** (membaca tabel/diagram) tidak punya butir bergambar; data harus tertulis di teks soal.
- Butir hanya dipetakan ke topik, belum ke indikator.
- Soal cerita bertahap (bar model) belum ada sebagai jalur tersendiri.
- Hanya tipe pilihan ganda tunggal, benar-salah, dan isian singkat yang dipakai; tipe lain di bank belum terpakai.
- **Bentuk soal TKA belum dilatih.** Bahan tahun lalu (Racikan Soal) memakai tiga bentuk resmi: PG, **PGK kategori** (benar/salah per pernyataan, mis. soal susu kedelai, dadu, piktogram) dan **MCMA** (pilih semua yang benar, mis. sembako, kotak 64 kubus). Anak yang hanya terlatih PG tunggal akan asing dengan dua bentuk lainnya di ujian. Mesin penilaian untuk tipe ini ada di Misi (`InputSoal`), tetapi belum disambungkan ke pemilih dan skor Persiapan TKA.
- **Level kognitif:** kerangka resmi memakai Knowing / Applying / Reasoning; bank memakai `bloom_level`. Perlu padanan tetap (Bloom 1–2 = Knowing, 3 = Applying, ≥4 = Reasoning) supaya sesi bisa menyeimbangkan tiga level, dan laporan ke orang tua memakai istilah resmi.
- **Soal varian ("mutan").** Bahan tahun lalu menguji pemahaman dengan mengubah angka/cerita soal yang sama; bank hari ini soal tetap sehingga anak yang pernah melihat soalnya bisa menghafal kunci. Butuh generator varian berparameter untuk topik pecahan, satuan, dan keliling.
- **Tebal di pecahan.** Data kelas tahun lalu: urutkan pecahan, bagi pecahan, operasi campuran, keliling, sudut jam terlemah. Cek jumlah butir bank untuk topik ini dibanding topik yang kuat (membaca tabel/diagram).
- **Bahan siap pakai di Drive.** 90 butir Racikan Soal (Bilangan, 9 kombinasi × 5) dan Mini Try Out 15 soal punya kunci dan pembahasan; pembahasan 30 soal kisi-kisi punya langkah per soal. Bahan ini bisa jadi sumber butir asal diperiksa kuncinya (kunci buatan model, bukan resmi) dan dicek duplikat terhadap bank.

## 7. Mapel dan jenjang
1. **Matematika SD** (v1 jalan).
2. **Bahasa Indonesia SD** (TKA SD hanya dua mata uji): butuh peta indikator, bank, dan model kesalahan khas (pemahaman bacaan).
3. SMP, lalu SMA (mapel wajib dulu, mapel pilihan terakhir).
Bank dan peta per mapel adalah syarat, bukan setelan; jangan membuka mapel tanpa bank terperiksa.

## 8. Pengalaman ujung ke ujung

1. Orang tua melihat laporan try out anaknya (sudah ada, "kamu"/"anak" sesuai akun), dengan ajakan konkret ke Persiapan TKA.
2. Admin menyetujui dan menekan "Buka paket" (tanggal TKA terisi otomatis). *Ideal:* otomatis setelah pembayaran.
3. Anak masuk dengan kode ke halaman Persiapan TKA, mengerjakan sesi harian.
4. Orang tua menerima ringkasan WhatsApp mingguan dan setelah tiap cek kemajuan.
5. Admin melihat daftar anak: hari terakhir mengerjakan, topik buntu, laporan soal aneh; menelepon orang tua bila anak berhenti 3 hari.
6. Menjelang TKA: mini try out, strategi, penajaman. Setelah TKA: penutup dan survei skor.

## 9. Ukuran keberhasilan

| Mata rantai | Ukuran | Hipotesis target (pilot) |
|---|---|---|
| Kebiasaan | hari dikerjakan dari 7 hari | ≥5 dari 7 pada ≥60% anak aktif |
| Penguasaan | topik lemah naik tahap; cek vs try out | ≥2 dari 3 topik lemah naik ≥1 tahap dalam 4 minggu |
| Ketepatan | persen benar cek 2 mingguan, naik dari cek ke cek | naik konsisten, bukan hanya sekali |
| Skor try out | selisih Try Out akhir vs Try Out 2 pada soal setara (sama jenis) | median naik bermakna; **ambang ditetapkan sebelum pilot dimulai** |
| **Skor TKA** | skor TKA aktual, dilaporkan orang tua | lebih tinggi dari harapan awal anak (try out 1), dikumpulkan sukarela |
| Kepercayaan | laporan "soal ini aneh" per 1.000 jawaban | < 5 |
| Bisnis | retensi bulan ke-2/3, rujukan | ditetapkan pemilik |

Catatan metodologi: tanpa kelompok pembanding kita tidak bisa mengklaim sebab-akibat. Pilot sebaiknya mencatat anak yang menolak/berhenti sebagai pembanding kasar, dan hanya melaporkan hasil dengan jujur ("anak yang rajin naik X") tanpa klaim kausal.

## 9A. Rencana pembuktian (agar klaim "berhasil" jujur dan teruji)

**Batas yang harus diterima sejak awal.** Skor TKA SD baru diumumkan 14 Mei 2027, sesudah ujian. Anak yang rajin berlatih biasanya sudah lebih termotivasi dan didukung orang tua, dan mereka juga mengikuti sekolah dan bimbel, jadi kenaikan skor tidak otomatis disebabkan program. Dengan pilot kecil dan tanpa acak, yang bisa dibuktikan adalah **kenaikan pada ukuran yang adil**, bukan sebab-akibat penuh. Semua teks ke orang tua dan calon pembeli mengikuti batas ini.

### 9A.1 Tingkat klaim yang boleh dipakai

| Tingkat | Klaim | Syarat |
|---|---|---|
| 1 | "Anak yang rajin berlatih naik X poin pada soal pengukur" | Soal pengukur terpisah, tes awal dan akhir, ambang ditetapkan sebelum pilot |
| 2 | "Dibanding anak yang tidak menjalani paket, kenaikannya lebih besar" | Ada kelompok pembanding kasar (9A.3) dan pelaporan kesamaan awal |
| 3 | "Skor TKA asli anak yang ikut paket di atas harapan awalnya" | Skor TKA sukarela dari orang tua, dilaporkan beserta yang tidak melapor |
| 4 | "Program menaikkan nilai TKA" (sebab-akibat) | **Tidak diklaim**; butuh desain acak yang tidak mungkin pada skala ini |

### 9A.2 Soal pengukur (instrumen)
- Satu **set pengukur tetap** berisi butir yang **tidak pernah muncul di sesi latihan** (dikeluarkan dari pemilih), disusun menurut indikator dan tiga bentuk TKA, dua versi setara (A awal, B akhir) supaya hafal soal bukan penjelasan kenaikan.
- Dikerjakan sebelum program, setelah ±4 minggu, dan di akhir (Try Out 1 dan 2 yang sudah ada dapat berperan sebagai tes awal).
- Kunci set pengukur **ditinjau penuh** oleh guru (bukan sampel); ini satu-satunya set yang boleh menjadi dasar klaim.
- Cek kemajuan 2 mingguan (sekarang) tetap dipakai untuk membimbing, **bukan** untuk membuktikan.

### 9A.3 Pembanding
- Anak yang menolak, menunda, atau berhenti: dicatat dan dibandingkan dengan yang rajin (dilaporkan sebagai kasar, bukan kausal).
- Data tahun lalu (Try Out 1–3 dan Db Nilai kelas 14 anak) sebagai rujukan sebaran kenaikan **tanpa** program ini; hanya bila pemilik mengizinkan dan nama anak dihapus.
- Bila memungkinkan: pembukaan paket **bergilir** (separuh anak dibuka dua minggu lebih dulu) sehingga tahap awal berfungsi sebagai pembanding alami.
- Catat variabel pengganggu yang diketahui: ikut bimbel tatap muka atau tidak, kelas bimbel, jam belajar di luar program.

### 9A.4 Pilot dan aturan keputusan (ditetapkan SEBELUM pilot)
- Ukuran, jumlah anak, lama pilot, dan ambang keberhasilan dituliskan dan ditandatangani pemilik sebelum anak pertama mulai. **Isian di bawah dilengkapi pemilik:**

| Butir | Usulan awal | Ditetapkan |
|---|---|---|
| Jumlah anak pilot | 8–12 (cukup untuk melihat pola, tidak untuk statistik halus) | ___ |
| Lama | 4 minggu pertama, lalu sampai TKA bagi yang lanjut | ___ |
| Ukuran utama | selisih persen benar set pengukur B − A | ___ |
| Ambang "lanjut" | mis. median kenaikan ≥ ___ poin dan ≥60% anak naik | ___ |
| Ambang "hentikan/ubah" | mis. median ≤ 0 atau >1 laporan kunci salah per 200 jawaban | ___ |
| Kebiasaan | ≥5 dari 7 hari pada ≥60% anak | ___ |

- Hasil dilaporkan lengkap termasuk yang tidak naik. Bila gagal ambang, sistem diubah dan pilot diulang, bukan ambang diturunkan.

### 9A.5 Pembuktian skor TKA asli
- Setelah 14 Mei 2027, minta orang tua melaporkan skor (sukarela, persetujuan tertulis, tanpa nama dalam publikasi).
- Bandingkan skor dengan **harapan awal** dari Try Out 1 untuk tiap anak; laporkan juga jumlah yang tidak melapor (risiko hanya yang senang yang menjawab).
- Tidak ada klaim nasional atau perbandingan antarsekolah.

### 9A.6 Validitas ukuran perantara
- Periksa apakah skor set pengukur berkaitan dengan skor try out TKA dari sumber luar (butir simulasi Pusmendik yang sudah ada sebagai try out); bila kenaikan di bank sendiri tidak ikut di soal luar, kenaikan itu **tidak dilaporkan** sebagai kesiapan.
- Ambang kemajuan topik (70%/85%, ≥8 soal) disetel ulang setelah pilot dengan data nyata (mis. persen benar topik yang kemudian benar di set pengukur).

### 9A.7 Mutu kunci (syarat sebelum pilot)
- Tinjau penuh set pengukur; tinjau sampel acak (mis. 10% per topik, minimal 5 butir) butir latihan yang dapat dipilih, termasuk semua butir PERIKSA yang lolos filter.
- Tombol "Soal ini aneh" aktif sebelum pilot; butir yang dilaporkan ditarik otomatis dan angka laporan per 1.000 jawaban dicatat.
- Hasil tinjauan dicatat (siapa, kapan, temuan) di dokumen terpisah agar bisa diaudit.

### 9A.8 Hal yang akan menggugurkan klaim
Kunci salah yang ditemukan setelah pilot; set pengukur bocor ke sesi latihan; anak yang hilang tidak dilaporkan; ambang diubah sesudah melihat hasil; tanggal atau format TKA berubah sehingga soal pengukur tidak lagi mewakili.

---

## 10. Peran guru dalam sistem
- **Eskalasi:** topik "buntu" (dua paket berturut-turut di bawah ambang, mengikuti aturan Misi) memunculkan tugas untuk guru: sesi tatap muka atau pesan penjelasan.
- **Tinjau mutu:** guru memeriksa sampel butir per topik, dan butir yang dilaporkan.
- **Wawancara lisan (Concept Interview)** 5 menit dari bahan tahun lalu, dengan soal jebakan (mis. 47 vs 509/59; 3×12 vs 12×3, wadah vs isi; sisa pada 10÷3) untuk menggali miskonsepsi anak yang buntu. Tidak diotomatiskan; sistem menyediakan lembar pertanyaan per topik buntu dan kolom catatan hasil.
- **Checkpoint 1 bulan** (Speed Trap: 20 operasi 3 menit tanpa jari; Concept Interview; Bar Model Challenge): dikerjakan guru; hasilnya (hijau/kuning/merah) dicatat di sistem dan mengatur beban sesi berikutnya.
- **Guru cilik / Feynman:** anak menjelaskan satu soal tersulit pilihannya; pada paket langganan menjadi tugas opsional yang dibicarakan dengan guru atau orang tua.

## 11. Risiko dan etika
- **Janji skor.** Tidak boleh. Semua teks ke orang tua menyebut "gambaran kemajuan latihan".
- **Kunci salah.** Mitigasi: tinjauan sampel, tombol laporan, penarikan otomatis, label sumber soal.
- **Overfitting ke try out.** Skor topik berbasis 3–5 butir berisik; ambang data minimum dan campuran dengan hasil latihan sudah dipakai.
- **Beban anak.** Maksimal ±15 menit, hari istirahat, tidak ada peringkat; pantau tanda kelelahan (tren akurasi turun, bolos).
- **Data anak.** Dipakai hanya untuk program ini; jangan memakai data anak untuk uji tanpa izin pemilik dan orang tua.
- **Kanibalisasi kelas tatap muka.** Dipantau; paket aplikasi diposisikan sebagai pendamping harian, bimbel sebagai penjelasan mendalam.
- **Tanggal dan format TKA berubah.** Tanggal satu konstanta (`lib/persiapan-tka/jadwal.ts`); format soal dipantau dari siaran resmi.

## 12. Status saat ini (v1, 23 Des 2026)

| Kemampuan | Status |
|---|---|
| Sesi harian (pemanasan, inti, ulang, tantangan), hari istirahat/campuran | **Ada**, teruji dengan simulasi bank asli |
| Skor topik dari try out → peta indikator → topik | **Ada** (peta di migrasi 280) |
| Penilaian isian toleran (4.5 = 4,5, spasi pecahan, dst.) | **Ada** |
| Kemajuan per topik (mulai/lancar/kuat) dan cek kemajuan dua mingguan | **Ada** |
| Hitung mundur ke TKA SD (5 April 2027), akhir rencana | **Ada** |
| Tombol admin Buka/Jeda, ringkasan WhatsApp untuk orang tua | **Ada** (tautan WhatsApp belum dicoba di browser admin) |
| Alasan salah dikumpulkan | **Ada** (belum dipakai) |
| Tombol "Soal ini aneh" + penarikan butir | Belum (butuh migrasi) |
| Halaman admin: hari terakhir mengerjakan, anak berhenti | Belum |
| Pengingat harian otomatis | Belum |
| Fase program (diagnosis → fondasi → penguatan → simulasi → penajaman) | Belum |
| Zona merah/kuning/hijau saat masuk, "Minggu Detoks" fondasi untuk zona merah | Belum |
| Tapering (beban turun tiga hari terakhir) | Belum; **v1 bertentangan** (sesi penuh sampai hari TKA) |
| Bentuk soal PGK kategori dan MCMA dalam sesi dan skor | Belum |
| Kartu hafalan (pecahan istimewa, satuan, tripel Pythagoras, hari dalam bulan) | Belum |
| Kartu Kendali per indikator (30 kotak hijau/merah) | Belum (yang ada: per topik) |
| Soal varian (mutan), generation (soal sulit sebelum diajar) | Belum |
| Catatan checkpoint guru (Speed Trap, Concept Interview, Bar Model) | Belum |
| Kartu konsep, contoh terkerja, kartu strategi | Belum |
| Diagnosis penyebab salah (konsep/prasyarat/ceroboh/cerita/lambat/tebak) dan remediasi prasyarat | Belum |
| Mode berwaktu ala CBT, mini try out | Belum |
| Butir ditandai per indikator; butir untuk indikator 7, 18, tabel/diagram | Belum |
| Bahasa Indonesia SD; SMP; SMA | Belum |
| Jalur masuk setelah pembayaran; anak tanpa hasil try out (tes diagnostik) | Belum (keputusan pemilik) |
| Akun orang tua | **Tidak direncanakan** (keputusan pemilik) |

## 13. Roadmap yang diusulkan

1. **Pilot siap (minggu ini):** tombol "Soal ini aneh", halaman admin kehadiran, pengingat manual dari admin, **tapering tiga hari terakhir** (murah, memperbaiki pertentangan dengan bahan tahun lalu), uji 3 anak ×7 hari.
2. **v1.5 (setelah pilot):** pakai alasan salah (ceroboh → latihan ketelitian; tidak paham soal → soal cerita bertahap), ulang berjarak 1/3/7/14, kartu konsep dan **kartu hafalan** untuk topik "mulai", **Kartu Kendali per indikator**, zona merah/kuning/hijau saat masuk.
3. **v2:** fase program otomatis (A–E), **bentuk soal PGK kategori dan MCMA** dalam sesi dan skor, mode berwaktu + mini try out, kartu strategi, diagnosis penyebab salah dan remediasi prasyarat, butir ditandai per indikator + butir indikator 7/18/tabel, soal varian untuk pecahan/satuan/keliling, catatan checkpoint guru.
4. **v3:** Bahasa Indonesia SD, lalu SMP; tes diagnostik untuk anak tanpa hasil try out; pembayaran dan pembukaan otomatis.

## 14. Pertanyaan terbuka untuk pemilik
1. Ambang "lancar" dan "kuat" (70%/85%, ≥8 soal) cocok untuk anak SD menurut pengalaman mengajar?
2. Siapa meninjau sampel butir (berapa jam per minggu), dan butir mana yang dianggap wajib ditinjau sebelum luncur?
3. Kriteria sukses pilot: berapa anak, berapa minggu, dan angka berapa dianggap cukup untuk lanjut?
4. Bagaimana anak masuk setelah membayar, dan apakah anak tanpa try out boleh masuk (butuh tes diagnostik)?
5. Harga, kebijakan coba gratis/pengembalian dana, dan apakah paket dijual terpisah dari bimbel tatap muka.
6. Apakah pengingat harian dikirim manual oleh admin (awal) atau otomatis lewat WhatsApp resmi?
7. Konfirmasi tanggal TKA dan jadwal simulasi/gladi resmi sebelum disebut ke orang tua.
8. **Tapering:** setuju sesi mengecil menjelang TKA (tiga hari terakhir hanya ringkasan/kartu hafalan), menggantikan "sesi penuh sampai hari TKA"?
9. **Zona merah:** anak yang gagal tes fondasi dibawa ke "Minggu Detoks" dulu; berapa hari, dan bolehkah orang tua diberi tahu bahwa fondasi anak perlu dibereskan sebelum program utama?
10. **Bahan Drive:** boleh 90 butir Racikan Soal (Bilangan) dan Mini Try Out dipakai sebagai sumber butir (setelah kunci diperiksa), dan form Latihan Fondasi diekspor ke spreadsheet supaya bisa dibaca?
11. Nilai Try Out 1–3 dan Db Nilai tahun lalu boleh dipakai untuk menyetel ambang (70%/85%) dan target pilot, atau hanya sebagai rujukan kasar?
12. **Pembuktian (§9A):** isi tabel 9A.4 (jumlah anak pilot, lama, ukuran utama, ambang lanjut dan hentikan) sebelum anak pertama mulai.
13. Boleh set pengukur dipisahkan dari bank latihan (butir dikeluarkan dari pemilih), dan siapa yang meninjau kuncinya penuh?
14. Setuju pembukaan paket bergilir untuk pilot (separuh anak dibuka dua minggu lebih dulu) dan pelaporan skor TKA asli secara sukarela sesudah 14 Mei 2027?
