# Standar materi dan soal menu Belajar

Standar ini dirumuskan dari topik pilot **Matematika 9 · Pertidaksamaan Linear Satu Variabel (PtLSV)**. Topik lain wajib setara kualitasnya.
Rujukan sumber: lihat `docs/rujukan-resmi-belajar.md` (hanya sumber resmi pemerintah).

Tujuan: siswa memahami konsep dari rujukan resmi **dan** mampu mengerjakan soal TKA yang sesuai.

## 0. Prinsip

1. **Hanya sumber resmi pemerintah** untuk konsep, urutan, dan soal.
2. **Satu topik tuntas dulu** (materi + soal + pemeriksaan) sebelum pindah topik.
3. **Kunci jawaban dihitung ulang**, tidak disalin dari buku.
4. **Soal yang bergantung gambar tidak boleh ditulis dari teks PDF.** Render halaman, lihat gambarnya, lalu potong atau gambar ulang dengan SVG.
5. **Jangan menulis "dibuat dengan bantuan AI"** di label atau layar siswa. Asal pembuatan hanya di kolom admin `sumber_pembuatan`.
6. **Tulis ke produksi, unduh berkas, dan push hanya dengan izin pemilik.** Migrasi SQL dijalankan manual lewat SQL Editor (Browser 2, cek ref proyek `fkieereilqfiqtjmpher` dulu).

## 1. Materi

### 1.1 Peran dan nada: guru profesional
Tulis sebagai guru yang berpengalaman mengajar siswa seumur jenjangnya:
- Mulai dari **situasi nyata** yang dikenal siswa (belanja, kecepatan, nilai rapor), baru ke simbol.
- Jelaskan **mengapa**, bukan hanya langkah. Beri alasan di balik aturan (mis. mengapa tanda berbalik bila dikali negatif).
- Bahasa lugas, kalimat pendek, istilah baru langsung dijelaskan. Sapa siswa sesekali ("Coba tebak dulu…"), tanpa berlebihan dan tanpa maskot.
- Antisipasi **kesalahan yang sering terjadi** dan tunjukkan bentuk salah dan benarnya berdampingan.
- Pertanyaan pemantik sebelum jawaban. Siswa mencoba dulu, lalu melihat penjelasan.

### 1.2 Bentuk: pembaca kartu (Story/Reels)
- Satu materi = satu topik terdiri dari **kartu**, **satu gagasan per kartu**, digeser maju-mundur seperti carousel.
- Kartu singkat: satu judul, 2–5 kalimat atau satu daftar pendek, satu visual bila membantu. Bila perlu menggulir panjang, pecah jadi dua kartu.
- Kartu **"Coba jawab"** (`coba(...)`) interaktif: siswa memilih jawaban, langsung dapat umpan balik beserta alasan. Blok Coba otomatis dipisah menjadi kartu sendiri berjudul "Coba: <judul kartu>" oleh `_pisah()`.
- Kartu **"Kesalahan yang sering terjadi"** memakai `salah_benar((salah, benar), ...)`.
- Contoh soal bertahap memakai `lx(...)`. Siswa memilih dulu, langkah dibuka satu per satu. Pada pilot, kartu Contoh dimatikan (`MATERI[0]['contoh'] = []`) karena soal TKA sudah ada di Paket Soal.

### 1.3 Alur topik (kerangka urutan kartu)
1. Pembuka: situasi sehari-hari dan pertanyaan pemantik, plus gambar utama (`hero`).
2. Istilah dan simbol: arti, cara membaca.
3. Konsep inti, **beberapa kartu**, satu keterampilan per kartu, masing-masing dengan Coba jawab.
4. Awas / kesalahan umum.
5. Variasi dan tingkat lanjut (mis. dua ruas, bentuk ganda).
6. **Soal cerita** dengan langkah baku (mis. enam langkah) dan contoh yang dikerjakan dari model sampai jawaban.
7. Penutup: rangkuman singkat dan cek mandiri.
Urutan harus mengikuti rujukan resmi (modul/buku), disesuaikan agar siswa menemukan konsep sendiri sebelum diberi aturannya.

### 1.4 Visual dan interaktif
- Setiap konsep yang bisa divisualkan **wajib divisualkan**: garis bilangan, timbangan, cermin bilangan, alur langkah, peta simbol, diagram. Pakai generator `docs/materi-tera/svg.py` (`garis_bilangan`, `timbangan`, `cermin_bilangan`, `langkah_aljabar`, `peta_simbol`, `alur`, `kisi`, dll.). Jangan gambar dengan karakter ASCII.
- Warna dan gaya mengikuti `docs/desain-siswa.md` (bermain tetapi rapi, ikon 3D Fluent, tanpa maskot).
- Minimal satu interaksi tiap 2–3 kartu konsep.
- Gambar dari buku asli hanya untuk **soal** (dipotong dari PDF), bukan untuk menyalin penjelasan.

### 1.5 Keterkaitan dengan soal
- Setiap kartu konsep dipetakan ke awalan soal bank di `MATERI[0]['peta']` (`{judul kartu: [awalan prompt...]}`, awalan = `startsWith`, bagian pertama yang cocok menang). Dipakai halaman hasil untuk tombol "Baca lagi".
- Soal yang salah dikerjakan siswa harus menuntun ke **satu kartu** yang menjelaskannya. Bila ada soal tanpa kartu, tambah kartu atau perluas peta.
- Tujuan tertulis di materi harus bisa dilacak ke indikator kisi-kisi TKA.

### 1.5a Materi harus cukup untuk menjawab soal (audit cakupan)
Materi dinilai dari satu ukuran: **siswa yang membaca semua kartu dan mengerjakan Coba jawab sanggup menjawab setiap soal di paket topiknya**, tanpa guru.
Cara memeriksa (wajib, dikerjakan setelah soal masuk bank):
1. Untuk **setiap soal aktif** topik, tulis keterampilan/pengetahuan yang dibutuhkan untuk menjawabnya (konsep, rumus, cara baca gambar, langkah hitung, prasyarat dari kelas sebelumnya).
2. Cocokkan dengan kartu: apakah ada kartu yang **mengajarkan** hal itu (bukan sekadar menyebut)? Catat dalam tabel soal → kebutuhan → kartu.
3. Setiap **celah** (kebutuhan tanpa kartu) ditutup dengan kartu baru atau perluasan kartu yang ada, lengkap dengan Coba jawab yang setingkat soalnya.
4. **Tingkat kesulitan harus menyambung**: Coba jawab di kartu tidak boleh jauh lebih mudah daripada soal paket. Bila soal paket menuntut dua langkah, harus ada Coba jawab dua langkah.
5. Prasyarat dari topik lain (mis. luas bangun, volume, rata-rata) tidak diajarkan ulang penuh, tetapi diberi kartu **penyegar** singkat dengan rumusnya.
6. Soal bergambar: ada kartu yang mengajarkan **cara membaca** jenis gambar itu (mis. bulatan kosong/penuh, arah arsiran, timbangan miring).
7. Hasil audit (tabel dan celah yang ditutup) disimpan di `docs/materi-tera/audit/<topik>.md`.
Bila soal resmi tidak bisa didukung materi (di luar cakupan topik), pindahkan tag soalnya ke topik yang tepat atau catat di registri. Jangan memaksa memasukkannya.

### 1.5b Jalan pintas (trik cepat) untuk soal TKA
Soal TKA dibatasi waktu, jadi materi melampirkan **jalan pintas** yang benar, setelah konsepnya diajarkan.
Aturan:
1. **Konsep dulu, trik sesudahnya.** Kartu trik berjudul "Jalan pintas: ..." dan ditaruh setelah kartu konsep yang mendasarinya.
2. **Benar secara matematis.** Setiap trik diperiksa: mengapa ia selalu benar, dan **kapan gagal**. Tulis syarat berlakunya dan satu contoh ketika trik tidak boleh dipakai. Trik yang hanya kebetulan benar pada beberapa soal tidak dimasukkan.
3. **Terbukti dari soal.** Tunjukkan trik itu pada soal nyata di paket (resmi/TKA), dengan perbandingan langkah panjang vs jalan pintas.
4. **Ada Coba jawab** yang melatih trik, dan bila mungkin satu Coba jawab jebakan ketika trik tidak berlaku.
5. Satu kartu satu trik, bahasa ringan ("Biar cepat…"). Bukan pengganti pembahasan: pembahasan soal tetap menjelaskan jalan penuh, dan boleh menambahkan baris "Jalan pintas: ...".
6. Trik adalah isi pedagogi buatan sendiri, bukan kutipan sumber. Tidak diberi label sumber resmi, dan diperiksa oleh penyusun dengan menghitung ulang pada contoh uji.
Contoh pada PtLSV: uji pilihan jawaban dengan substitusi nilai batas; tebak tanda dari kata kunci ("paling sedikit" = ≥, "kurang dari" = <); periksa kebenaran jawaban dengan satu nilai uji (mis. 0); bulatan penuh/kosong menentukan sama dengan atau tidak; pada pilihan garis bilangan, tentukan dulu titik batas, baru arah.
Hasil audit cakupan (1.5a) memuat kolom "ada trik?" untuk tiap jenis soal.

### 1.5c Taksonomi: Bloom untuk soal, SOLO untuk urutan kartu
- **Bloom (label soal).** Setiap soal di tabel audit (1.5a) diberi level kognitif Bloom revisi: C1 mengingat, C2 memahami, C3 menerapkan, C4 menganalisis, C5 mengevaluasi, C6 mencipta. Kolom ini wajib di tabel audit.
  - Coba jawab di kartu harus **setingkat** soal paket yang dituju (kartu C3 untuk soal C3, bukan hanya C1).
  - Soal TKA umumnya C3–C4. Paket tidak boleh hanya berisi C1–C2.
  - Paket Sora (Bank Soal) disusun naik dari C2–C3 ke C4. Soal resmi **tidak diubah urutannya**, hanya dilabeli.
  - Target sebaran per paket ditetapkan dari hasil audit topik (lihat sebaran soal resminya dulu), bukan dari angka teori.
- **SOLO (pedoman urutan kartu).** Kartu disusun naik: satu fakta (unistruktural) → beberapa langkah dirangkai (multistruktural) → menghubungkan konsep dan alasan, mis. mengapa tanda berbalik, kaitan model, garis bilangan, dan rumus (relasional) → soal cerita baru dan menjelaskan sendiri (abstrak yang diperluas).
  - Kartu "Kesalahan yang sering terjadi" membedakan siswa yang tahu langkah tetapi belum paham alasannya (multistruktural) dari yang paham (relasional).
- **Tidak ada kolom baru di database** untuk taksonomi saat ini. `paket_topik.level_bloom` milik Misi tetap seperti adanya. Kolom di bank soal ditambahkan hanya bila label di tabel audit terbukti terpakai.

### 1.6 Pipeline teknis
```
# data materi: docs/materi-tera/m_<mapel>_<topik>.py  (helper: h2.py, svg.py)
python3 docs/materi-tera/bangun.py <modul_data> <nama_berkas>          # -> docs/materi-tera/hasil/<nama>.json
node --env-file=.env.local scripts/impor-materi-tera.mjs <nama>        # periksa
node --env-file=.env.local scripts/impor-materi-tera.mjs <nama> --tulis
```
Aman diulang: topik yang sudah punya materi Tera diperbarui isinya. Jangan menjalankan `next build` lokal (RAM 8 GB).

## 2. Soal (bank Belajar)

### 2.1 Isi minimum per topik
- Soal **resmi** sebanyak yang tersedia di rujukan (bukan jumlah tetap), dilengkapi soal Sora hanya untuk menutup celah konsep.
- **Urutan paket**: resmi buku/modul → TKA / Simulasi → Sora (Bank Soal). Paket Soal dibentuk otomatis dari urutan `created_at`, 10 per paket.
- Jenis: pilihan ganda, pilih semua yang benar, dan bentuk lain yang didukung bank. Variasikan posisi kunci.
- Setiap soal **punya pembahasan** yang menjelaskan jalan penyelesaian dan salah kaprah pada pengecoh bila relevan. Pembahasan tidak menyebut posisi pilihan ("pilihan pertama"), karena pilihan bisa diacak.

### 2.2 Cara memasukkan
1. **Cek duplikat per prompt** di bank sebelum memasukkan (skrip lewati prompt yang sudah ada).
2. Soal teks → data `[label, detail, prompt, pilihan, indeksBenar, pembahasan]` → `scripts/tambah-soal-ptlsv-resmi.mjs` (templat).
3. Soal bergambar → render halaman → potong (`crop.swift`) → **lihat hasil potongan** → unggah ke bucket `quiz-uploads/<folder>/` → tulis `[gambar: URL]` di prompt/pilihan → `scripts/tambah-soal-ptlsv-bergambar.mjs` (templat). Pilihan bergambar: setiap pilihan = `[gambar: URL]`, `correct_answer` = string pilihan yang benar.
4. Tag ke grup topik lewat `question_curriculum_tags`. `status_verifikasi = 'aktif'`, `sumber_pembuatan = 'manual'`, `created_by` = akun pembuat bank.
5. Soal yang ambigu atau salah cetak di rujukan: **jangan dimasukkan**, catat di registri.

### 2.3 Pemeriksaan kunci
- Hitung ulang setiap soal secara mandiri. Untuk soal bergambar, baca gambarnya dulu.
- `kunci_ditinjau = false` sampai ditinjau manusia (tutor/pemilik). Kunci buatan Claude tetap "belum ditinjau", meski soalnya resmi.
- Laporkan soal yang kuncinya bergantung pada tafsir gambar supaya ditinjau tutor.

## 3. Label sumber

| Label | Kapan |
|---|---|
| `Resmi (TKA Kemendikdasmen 2026)` | soal TKA resmi |
| `Resmi (Simulasi TKA Pusmendik)` | soal simulasi Pusmendik |
| `Resmi (Buku …)` / `Resmi (Modul …)` | soal dari buku/modul pemerintah |
| `Sora (Bank Soal)` | soal buatan sendiri, termasuk contoh dan "Coba jawab" di materi |
| `Sora (Misi)` | soal paket Misi |
| `Sora (Asesmen)` | soal yang diekstrak dari Drive tutor (tanpa nama tutor) |

- **Setiap soal wajib punya `sumber_soal`.** Soal baru yang dimasukkan tanpa label dianggap belum selesai.
- Kolom `kunci_ditinjau` (admin saja) terpisah: label "Resmi" menyatakan asal **soal**, bukan asal kunci.
- Di pembahasan, akhiri dengan `[Sumber soal: <label>; <detail>.]`.
- **Tampilan ke siswa**:
  - **Soal TKA** (`Resmi (TKA Kemendikdasmen 2026)` dan Simulasi TKA) mendapat **banner khusus** yang jelas dan menonjol, ditulis kata "TKA".
  - Soal lain tidak berbanner: cukup baris label kecil dan tenang ("Sumber: …"), atau tidak ditampilkan.
  - Desain banner (warna, ikon, letak) ditetapkan pada tahap pengerjaan tampilan, bukan di dokumen ini.

## 4. Gerbang kualitas ("selesai" berarti semua terpenuhi)

- [ ] Rujukan resmi terdaftar di `docs/rujukan-resmi-belajar.md` (baris topik terisi).
- [ ] Materi: kartu satu gagasan, ada visual, minimal satu Coba jawab per 2–3 kartu, ada kartu kesalahan umum dan soal cerita bila relevan.
- [ ] Peta kartu → soal terisi, tidak ada soal tanpa kartu.
- [ ] Taksonomi (1.5c): tiap soal berlevel Bloom di tabel audit, Coba jawab setingkat soal paket, urutan kartu naik menurut SOLO.
- [ ] Jalan pintas (1.5b): tiap jenis soal utama punya trik yang sudah diperiksa, beserta syarat dan kapan gagal.
- [ ] **Audit cakupan (1.5a)** selesai: tiap soal paket punya kartu yang mengajarkan kebutuhannya, celah sudah ditutup, tabel audit tersimpan.
- [ ] Semua soal resmi yang tersedia di rujukan sudah masuk (teks **dan** bergambar), atau alasan dilewati tercatat.
- [ ] Setiap soal: pembahasan ada, kunci dihitung ulang, `sumber_soal` terisi, tanpa duplikat prompt.
- [ ] Urutan paket benar (resmi → TKA → Sora), tidak ada paket yang kosong atau terlalu kecil.
- [ ] Tes alur penuh dengan akun siswa: baca materi, Coba jawab (catatan `jawaban_coba`), kerjakan paket, halaman hasil, "Baca lagi".
- [ ] Gambar dan pilihan bergambar tampil benar di layar.
- [ ] Laporan akhir ke pemilik: apa yang dikerjakan, apa yang dilewati dan mengapa, soal yang perlu ditinjau tutor, apa yang belum di-push/deploy.

## 5. Yang belum dibakukan (menunggu tahap berikutnya)

- Tampilan label dan banner TKA di layar soal dan pembahasan.
- Penamaan skrip generik (`tambah-soal-resmi.mjs <berkas-data>`) menggantikan templat khusus PtLSV.
- Pembahasan untuk soal bank lama yang kosong (Misi, dll.) dan label soal Try Out (`questions`).
- Skill Claude Code `materi-belajar`: ditulis setelah standar ini diuji pada topik kedua (disarankan mapel/jenjang lain, mis. Bahasa Indonesia atau IPA).
