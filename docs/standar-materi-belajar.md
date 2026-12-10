# Standar materi dan soal menu Belajar

**Versi 3.2 — 10 Des 2026.** Standar kini berlapis: dokumen ini = **inti umum** (berlaku semua mapel). Lapis 2 = modul rumpun mapel (`docs/standar-belajar/rumpun-*.md`), lapis 3 = resep topik (`docs/standar-belajar/resep/*.md`). Makin spesifik lapisnya, makin rinci aturannya; aturan yang berlaku umum hanya ada di sini.

| Lapis | Berkas | Isi |
|---|---|---|
| 1 Inti umum | `docs/standar-materi-belajar.md` | sumber & label, mutu butir (pemeriksa independen, pengecoh, sebaran), bentuk kartu, audit cakupan, uji layar HP, gerbang selesai |
| 2 Rumpun | `docs/standar-belajar/rumpun-hitungan.md`, `docs/standar-belajar/rumpun-bahasa.md` | Matematika/Fisika/Kimia: pemeriksa kode, KaTeX, bentuk pembahasan, visual hitungan, jalan pintas. IPS dan IPA konseptual: **belum ditulis** (dari pilot topik kedua) |
| 3 Resep topik | `docs/standar-belajar/resep/pertidaksamaan-linear.md`, `docs/standar-belajar/resep/ide-pokok-amanat.md` | rangka materi, bentuk pembahasan, pengecoh, jalan pintas, cacat yang pernah ditemukan |

Cara memakai: tentukan rumpun mapel dan jenis topiknya, baca inti + rumpun + resep. Bila resep belum ada, kerjakan dengan inti + rumpun, lalu tulis resepnya dari pengalaman topik itu (bagian dari "selesai" bagi topik pertama jenisnya).

**Versi 2.1 — 10 Des 2026** (revisi setelah tinjauan dewan penasihat). Setiap baris registri topik (`docs/rujukan-resmi-belajar.md`) mencatat versi standar yang dipakai. Perubahan standar tidak otomatis menimpa topik lama: topik lama diperbarui bila ada waktu, dan versinya tetap tercatat.
- v3.2 (10 Des 2026): gambar pembuka AI jadi standar (bukan opsional); pemeriksa otomatis materi `docs/materi-tera/periksa_materi.py`; dewan hanya untuk jenis topik baru atau perubahan standar.
- v3.1 (10 Des 2026): modul rumpun bahasa dan resep ide pokok/amanat ditulis dari pilot kedua BIN 9 (inti tidak berubah).
- v3.0 (10 Des 2026): standar dipisah jadi tiga lapis; isi khas matematika (jalan pintas, KaTeX, bentuk pembahasan, pemeriksa kode) dipindah ke modul rumpun dan resep.
- v2.1 (10 Des 2026): pembahasan ikut diperiksa; kualitas pengecoh dan sebaran kunci; pemeriksa untuk mapel non-hitungan (kutipan bukti); tingkat bahasa per jenjang; loop perbaikan dari data siswa; keterkaitan kurikulum; konsistensi gaya; aksesibilitas gambar.
- v2 (10 Des 2026): inti vs pelengkap; pemeriksa kunci independen tiga lapis dan kebijakan tayang; kriteria lulus beroda angka; jalur koreksi pasca-tayang; kamus istilah dan peta berkas; ketentuan bila rujukan resmi tidak ada.
- v1 (9 Des 2026): rancangan awal dari pilot PtLSV.

Standar ini dirumuskan dari topik pilot **Matematika 9 · Pertidaksamaan Linear Satu Variabel (PtLSV)**. Topik lain wajib setara kualitasnya.
Rujukan sumber: lihat `docs/rujukan-resmi-belajar.md` (hanya sumber resmi pemerintah).

Tujuan: siswa memahami konsep dari rujukan resmi **dan** mampu mengerjakan soal TKA yang sesuai.

## 0. Inti dan pelengkap

Urutan risiko menentukan urutan kerja. **Inti** wajib dan dijaga ketat; **pelengkap** dikerjakan bila ada waktu dan tidak menahan topik.

| Inti (wajib, risiko tinggi bila salah) | Pelengkap (bagus bila ada) |
|---|---|
| Rujukan resmi + registri | Label Bloom per soal (1.5c) |
| Kunci benar: pemeriksa independen (2.3) | Urutan kartu menurut SOLO (1.5c) |
| Pembahasan diperiksa dan label sumber di setiap soal; pengecoh dan sebaran kunci (2.4) | Strategi menjawab / jalan pintas (1.5b; isinya per rumpun) |
| Peta kartu → soal dan audit cakupan (1.5a) | Kartu penyegar prasyarat |
| Alur uji siswa dan gerbang kualitas (4) | Tabel audit berformat data (JSON) untuk diagnosis di masa depan |
| Tingkat bahasa per jenjang (1.7), keterkaitan kurikulum (1.8) | Konsistensi gaya dan aksesibilitas gambar (1.4a), loop perbaikan dari data siswa (5) |

Target waktu: satu topik selesai dalam 1–2 sesi kerja. Bila lebih dari itu, pangkas pelengkap, jangan inti.

## 0b. Prinsip

1. **Hanya sumber resmi pemerintah** untuk konsep, urutan, dan soal.
2. **Satu topik tuntas dulu** (materi + soal + pemeriksaan) sebelum pindah topik.
3. **Kunci jawaban diperiksa oleh pemeriksa independen** (2.3), bukan hanya "dihitung ulang" oleh pembuatnya. Label "Resmi" menyatakan asal soal, bukan jaminan kunci benar: sumber resmi pun bisa salah cetak.
4. **Soal yang bergantung gambar tidak boleh ditulis dari teks PDF.** Render halaman, lihat gambarnya, lalu potong atau gambar ulang dengan SVG.
5. **Jangan menulis "dibuat dengan bantuan AI"** di label atau layar siswa. Asal pembuatan hanya di kolom admin `sumber_pembuatan`.
6. **Lisensi:** keputusan pemilik (10 Des 2026): soal/gambar dari dokumen resmi pemerintah boleh dipakai ulang dengan label sumber, dan bank tidak hanya bertumpu pada satu sumber. Tidak ada pemeriksaan hukum tambahan per topik.
7. **Tulis ke produksi, unduh berkas, dan push hanya dengan izin pemilik.** Minta izin unduh **sekaligus untuk daftar berkas** satu topik (nama, sumber, ukuran), bukan satu-satu, tetapi tetap tiap berkas disebut. Migrasi SQL dijalankan manual lewat SQL Editor (Browser 2, cek ref proyek `fkieereilqfiqtjmpher` dulu).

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

### 1.4a Konsistensi gaya dan aksesibilitas gambar (pelengkap)
- Warna, ikon, dan nada mengikuti `docs/desain-siswa.md`. Pakai generator `svg.py` yang sama (palet seragam) supaya ratusan topik terasa satu produk.
- Setiap gambar SVG punya label teks yang menjelaskan isinya (`label`), kontras warna cukup, dan terbaca di layar ponsel kecil (lebar sekitar 360 px, teks tidak lebih kecil dari ±11 px). Jangan menaruh informasi hanya lewat warna (mis. bulatan penuh vs kosong harus juga berbeda bentuk).
- Gambar soal yang dipotong dari buku diberi teks keterangan di soal bila perlu agar tidak mutlak bergantung pada gambar.

### 1.4b Kaitan dengan kehidupan sehari-hari, dan gambar nyata (inti)
Keputusan pemilik 10 Des 2026: contoh kehidupan nyata memakai **foto nyata** bila ada, dengan kredit.
1. **Wajib:** minimal satu kartu konteks nyata di pembuka topik dan satu di soal cerita. Konteks dikenal siswa jenjangnya (1.7).
2. **Gambar membawa informasi.** Isi gambar dipakai lagi di teks atau Coba jawab (mis. rambu "maks 30 km/jam" yang angkanya jadi contoh). Bukan hiasan. Tanpa maskot.
3. **Kredit saja tidak cukup; lisensi yang menentukan.** Foto hanya boleh dipakai bila berlisensi yang mengizinkan pemakaian ulang dan komersial (bimbel berbayar): domain publik / CC0, CC BY, CC BY-SA (Wikimedia Commons), atau lisensi bebas Unsplash/Pexels/Pixabay, atau sumber pemerintah yang membolehkan pemakaian ulang. **Dilarang:** hasil pencarian gambar umum, situs berita/media sosial/stok berbayar tanpa lisensi, CC NC dan ND, dan gambar tanpa lisensi jelas. Ragu = jangan pakai; pakai alternatif (SVG sendiri, 3 di bawah).
4. **Keterangan di layar: ringkas, satu blok kecil** (font ±11 px): `<keterangan isi singkat> · Foto: <pembuat>, <lisensi>, <sumber>`; keterangan isi cukup sebuah frasa (apa dan di mana, ±6 kata), bukan kalimat penjelasan; penjelasan ada di teks kartu. Tautan lisensi dan halaman asal tetap ada. Syarat CC BY/BY-SA terpenuhi bila kredit memuat pembuat, lisensi, dan sumber. Mengecilkan ukuran tidak perlu disebut; perubahan isi (dipotong, diberi tulisan) disebut "diubah", lisensi BY-SA tetap sama.
5. **Catat di registri `docs/materi-tera/kredit-gambar.md`:** berkas, pembuat, lisensi (dengan tautan), tautan sumber, tanggal diambil, dipakai di topik/kartu mana, diubah atau tidak. Tanpa baris registri, gambar tidak boleh tayang.
6. **Unduh dengan izin pemilik** (prinsip 7): ajukan daftar gambar (nama, sumber, lisensi, ukuran) sekaligus per topik. Simpan di bucket penyimpanan sendiri, jangan menautkan langsung ke situs sumber. Kecilkan ukuran untuk HP.
7. **Cadangan bila tak ada foto berlisensi yang cocok:** digambar sendiri sebagai SVG di gaya seragam (1.4). Gambar buatan sendiri tidak perlu kredit pihak ketiga.
8. **Akurat:** rambu, label, atau tulisan pada foto harus benar terhadap kenyataan dan terbaca di HP. Hindari foto yang memuat wajah orang yang dapat dikenali, merek dagang yang menonjol, dan anak di bawah umur.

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

### 1.5b Strategi menjawab (jalan pintas) — pelengkap
Soal TKA dibatasi waktu, jadi materi boleh melampirkan strategi menjawab **setelah konsepnya diajarkan**. Prinsip umum: konsep dulu, strategi sesudahnya; strategi harus benar dan memuat syarat berlakunya serta kapan gagal; ada Coba jawab yang melatihnya; satu kartu satu strategi; ia isi pedagogi buatan sendiri (tanpa label sumber resmi), tidak menggantikan pembahasan penuh.
Isinya per rumpun: hitungan → jalan pintas (`rumpun-hitungan.md` H4); bahasa/bacaan → mencari kata kunci, eliminasi pengecoh; hafalan → dst. (ditulis pada rumpunnya).

### 1.5c Taksonomi: Bloom untuk soal, SOLO untuk urutan kartu — pelengkap
- **Bloom (label soal).** Setiap soal di tabel audit (1.5a) diberi level kognitif Bloom revisi: C1 mengingat, C2 memahami, C3 menerapkan, C4 menganalisis, C5 mengevaluasi, C6 mencipta. Kolom ini wajib di tabel audit.
  - Coba jawab di kartu harus **setingkat** soal paket yang dituju (kartu C3 untuk soal C3, bukan hanya C1).
  - Soal TKA umumnya C3–C4. Paket tidak boleh hanya berisi C1–C2.
  - Paket Sora (Bank Soal) disusun naik dari C2–C3 ke C4. Soal resmi **tidak diubah urutannya**, hanya dilabeli.
  - Target sebaran per paket ditetapkan dari hasil audit topik (lihat sebaran soal resminya dulu), bukan dari angka teori.
- **SOLO (pedoman urutan kartu).** Kartu disusun naik: satu fakta (unistruktural) → beberapa langkah dirangkai (multistruktural) → menghubungkan konsep dan alasan, mis. mengapa tanda berbalik, kaitan model, garis bilangan, dan rumus (relasional) → soal cerita baru dan menjelaskan sendiri (abstrak yang diperluas).
  - Kartu "Kesalahan yang sering terjadi" membedakan siswa yang tahu langkah tetapi belum paham alasannya (multistruktural) dari yang paham (relasional).
- **Tidak ada kolom baru di database** untuk taksonomi saat ini. `paket_topik.level_bloom` milik Misi tetap seperti adanya. Kolom di bank soal ditambahkan hanya bila label di tabel audit terbukti terpakai.

### 1.7 Tingkat bahasa per jenjang (inti)
- **SD (kelas 1–6):** kalimat maksimal ±12 kata, satu ide per kalimat, kosakata sehari-hari, istilah baru maksimal 2 per kartu dan langsung dijelaskan dengan contoh. Angka dan situasi akrab (jajan, bermain, keluarga). Kartu lebih pendek.
- **SMP (7–9):** kalimat maksimal ±18 kata; istilah baru maksimal 3 per kartu; contoh dari kehidupan remaja.
- **SMA (10–12):** kalimat boleh lebih panjang dan abstrak, istilah formal diperkenankan bila didefinisikan; contoh dari konteks nyata (data, teknologi, ekonomi).
- Hitung cepat: kartu yang jauh melewati batas dipecah atau disederhanakan. Istilah yang dipakai dikaitkan dengan istilah di buku resmi supaya siswa tidak kebingungan saat membaca bukunya.

### 1.8 Keterkaitan kurikulum (inti)
Tiap topik mencatat di registri: fase/kelas, capaian pembelajaran (CP) Kurikulum Merdeka yang dicakup, dan indikator kisi-kisi TKA yang dilayani (kode di `docs/tka-kemendikdasmen/indeks.json`). Topik tidak boleh keluar jenjang: materi prasyarat dari kelas lebih rendah diberi kartu penyegar, bukan dijelaskan penuh; materi lebih tinggi tidak dimasukkan.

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
- Soal **resmi** sebanyak yang tersedia di rujukan (bukan jumlah tetap), dilengkapi soal Sora untuk menutup celah konsep.
- **Minimum 20 soal aktif per topik** (dua paket penuh). Bila soal resmi kurang, tambahkan soal Sora (Bank Soal) yang kuncinya lolos 2.3. Paket terakhir boleh kurang dari 10 soal, tetapi tidak kurang dari 5; bila kurang, gabungkan ke paket sebelumnya dengan menambah soal Sora.
- **Bila rujukan resmi untuk topik tidak ada** (buku/modul tak memuatnya): susun dari capaian pembelajaran Kurikulum Merdeka dan kisi-kisi TKA (keduanya resmi), catat "tidak ada buku/modul resmi" di registri, lanjutkan kerja, dan tanyakan pemilik hanya di laporan akhir. Jangan berhenti menunggu, dan jangan mengganti dengan sumber non-resmi.
- **Urutan paket**: resmi buku/modul → TKA / Simulasi → Sora (Bank Soal). Paket Soal dibentuk otomatis dari urutan `created_at`, 10 per paket.
- Jenis: pilihan ganda, pilih semua yang benar, dan bentuk lain yang didukung bank. Variasikan posisi kunci.
- Setiap soal **punya pembahasan** yang menjelaskan jalan penyelesaian dan salah kaprah pada pengecoh bila relevan. Pembahasan tidak menyebut posisi pilihan ("pilihan pertama"), karena pilihan bisa diacak.

### 2.2 Cara memasukkan
1. **Cek duplikat per prompt** di bank sebelum memasukkan (skrip lewati prompt yang sudah ada).
2. Soal teks → data `[label, detail, prompt, pilihan, indeksBenar, pembahasan]` → `scripts/tambah-soal-ptlsv-resmi.mjs` (templat).
3. Soal bergambar → render halaman → potong (`crop.swift`) → **lihat hasil potongan** → unggah ke bucket `quiz-uploads/<folder>/` → tulis `[gambar: URL]` di prompt/pilihan → `scripts/tambah-soal-ptlsv-bergambar.mjs` (templat). Pilihan bergambar: setiap pilihan = `[gambar: URL]`, `correct_answer` = string pilihan yang benar.
4. Tag ke grup topik lewat `question_curriculum_tags`. `status_verifikasi = 'aktif'`, `sumber_pembuatan = 'manual'`, `created_by` = akun pembuat bank.
5. Soal yang ambigu atau salah cetak di rujukan: **jangan dimasukkan**, catat di registri.

### 2.3 Pemeriksa kunci independen (inti) dan kebijakan tayang

Pembuat kunci tidak boleh menjadi satu-satunya pemeriksa: galat model yang sama saling berkorelasi, dan buku resmi pun bisa salah cetak. Tiga lapis, dijalankan **sebelum soal diaktifkan** (`status_verifikasi = 'aktif'`):

1. **Lapis kode (rumpun hitungan; alat dan aturan di `rumpun-hitungan.md` H1).** Kondisi pada teks soal diuji pada ribuan nilai (grid) lalu dicocokkan dengan tiap pilihan. Tidak menurunkan rumus, jadi tidak membawa galat penalaran pembuat. Syarat lulus: **tepat satu** pilihan benar dan itu adalah kunci. Hasil "dua pilihan benar" atau "tak ada yang benar" = soal cacat (pada pilot, soal Alif punya dua pilihan ekuivalen, diperbaiki).
2. **Lapis penyelesai buta (soal bergambar, model, bacaan, apa pun yang tak tercakup kode).** `scripts/periksa-kunci/buta.mjs ekspor` mengekspor soal **tanpa kunci dan pembahasan** (gambar diunduh lokal). **Dua penyelesai independen** (agen tanpa konteks, tidak boleh membuka berkas lain atau jawaban satu sama lain) menjawab sendiri; `buta.mjs bandingkan` mencocokkan dengan kunci. Syarat lulus: **kedua penyelesai sama dengan kunci**. Penyelesai juga mencatat soal ambigu atau berjawaban ganda.
   **Bila ada penyelesai yang berbeda:** jangan langsung menganggap kunci salah atau penyelesai benar. Selesaikan dengan penengah, yaitu hitungan kode atau penalaran tertulis langkah demi langkah yang dicatat di registri. Pada pilot, penyelesai kedua keliru di soal almari buku (lupa menjumlahkan dua jenis buku); hitungan kode menetapkan kunci benar.
3. **Antrean tinjau manusia (tidak wajib, bonus).** Soal yang gagal lapis 1 atau 2 dan tidak bisa diperbaiki dibuang atau ditahan sebagai draf. Tutor boleh meninjau kapan saja, dengan prioritas pada soal yang paling banyak dikerjakan.

Kebijakan tayang dan kolom `kunci_ditinjau`:
- **Lulus lapis yang berlaku → boleh aktif**, dan `kunci_ditinjau = true`. Arti `true` sekarang: "kunci sudah diperiksa pemeriksa independen". Itu bukan klaim tinjauan manusia; tinjauan tutor dicatat terpisah di registri bila terjadi.
- **Gagal atau ambigu → jangan aktifkan.** Perbaiki soalnya (mis. ganti pengecoh yang ekuivalen), periksa ulang, atau tahan sebagai draf.
- Soal yang kuncinya bergantung pada tafsir gambar yang tidak jelas (mis. bulatan penuh atau kosong tak terbaca) dilaporkan di laporan akhir.
- Setiap topik menyimpan hasil pemeriksaan (jumlah SAMA/BEDA per lapis) di baris registri.
- Kunci hanya dianggap lulus untuk versi soal yang diperiksa. Mengubah pilihan atau teks soal berarti periksa ulang.

### 2.4 Pembahasan, pengecoh, dan sebaran kunci (inti)

- **Pembahasan ikut diperiksa.** Sesudah kunci lolos (2.3), satu penyelesai buta tambahan membaca **pembahasan** dan menilai: (a) langkahnya benar dan lengkap, (b) mengarah ke kunci, (c) tidak ada salah hitung atau kalimat menyesatkan, (d) tidak menyebut posisi pilihan. Pembahasan yang gagal diperbaiki sebelum soal aktif. Pembahasan tidak ditulis ulang bila hanya kurang rapi.
- **Pengecoh bermakna.** Tiap pengecoh mewakili satu miskonsepsi yang nyata (lupa membalik tanda, salah buka kurung, salah memilih batas), bukan angka acak. Tidak boleh ada dua pilihan ekuivalen (diperiksa lapis kode) dan tidak boleh ada pilihan yang jelas konyol. Pembahasan menyebut miskonsepsi itu bila relevan.
- **Sebaran kunci.** Per topik, tiap posisi (A–D) memuat 15–35% kunci untuk soal pilihan ganda satu jawaban. Periksa otomatis (`node scripts/periksa-kunci/sebaran.mjs <grup>`). Bila miring, **acak ulang urutan pilihan** soal buatan sendiri (bukan soal resmi: urutan resmi tidak diubah, kecuali soal itu mengacu "pilihan di atas"). Layar siswa sebaiknya juga mengacak pilihan saat tayang; ini dicatat sebagai kebutuhan tampilan.
- **Mapel non-hitungan** (bahasa, bacaan, hafalan): kunci wajib disertai **kutipan bukti** (kalimat bacaan, bagian buku/kisi-kisi) di berkas data. Penyelesai buta menjawab tanpa melihat kutipan itu. Bila penyelesai dan kunci berbeda, penengah adalah kutipan bukti, bukan suara terbanyak.

### 2.5 Penulisan khusus rumpun, dan konsistensi saat mengubah butir

- Cara menulis dan menata isi soal/pembahasan mengikuti modul rumpun (mis. hitungan: KaTeX dan bentuk pembahasan, `rumpun-hitungan.md` H2–H3).
- **Aturan umum saat mengubah teks butir pilihan ganda:** ubah pilihan **dan** kunci bersama (kunci = string pilihan), petakan juga `practice_answers.response` yang sudah ada, simpan cadangan nilai lama, lalu jalankan ulang pemeriksa kunci (2.3): hasilnya harus tetap sama. Jangan menjalankan ulang skrip massal di atas butir yang sudah disunting manual.
- Hasil konversi massal **ditinjau dulu** (cetak perbedaannya) sebelum ditulis ke database, lalu dicek di layar 375 px.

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
  - Label tampil **di soal** (di atas teks soal, juga di tinjauan), bukan di pembahasan: `components/belajar/LabelSumber.tsx`. Soal TKA berbanner biru bertulisan "TKA"; sumber lain baris kecil abu-abu "Sumber: …". Catatan `[Sumber soal: …]` di pembahasan tetap disimpan untuk penelaah tetapi dibuang oleh `bersihkanPembahasan`. Label dibaca lewat `practice_session_sources` (migrasi 277, dijalankan manual); tanpa migrasi itu label hanya muncul di tinjauan (diambil dari catatan pembahasan).

## 4. Gerbang kualitas ("selesai" berarti semua terpenuhi)

- [ ] Rujukan resmi terdaftar di `docs/rujukan-resmi-belajar.md` (baris topik terisi).
- [ ] Materi: kartu satu gagasan, ada visual, minimal satu Coba jawab per 2–3 kartu, ada kartu kesalahan umum dan soal cerita bila relevan.
- [ ] Peta kartu → soal terisi, tidak ada soal tanpa kartu.
- [ ] (Pelengkap, tidak menahan selesai) Bloom/SOLO (1.5c) dan jalan pintas (1.5b) bila waktu ada.
- [ ] **Audit cakupan (1.5a)** selesai: tiap soal paket punya kartu yang mengajarkan kebutuhannya, celah sudah ditutup, tabel audit tersimpan.
- [ ] Semua soal resmi yang tersedia di rujukan sudah masuk (teks **dan** bergambar), atau alasan dilewati tercatat.
- [ ] Setiap soal: pembahasan ada (tanpa menyebut posisi pilihan), `sumber_soal` terisi, tanpa duplikat prompt, **kunci lolos pemeriksa independen (2.3)**, `kunci_ditinjau = true`.
- [ ] Urutan paket benar (resmi → TKA → Sora), tidak ada paket yang kosong atau terlalu kecil.
- [ ] Tes alur penuh dengan akun siswa: baca materi, Coba jawab (catatan `jawaban_coba`), kerjakan paket, halaman hasil, "Baca lagi".
- [ ] Gambar dan pilihan bergambar tampil benar di layar. **Uji pada lebar HP nyata, 375 px** (jendela Chrome tidak bisa lebih sempit dari ±500 px: bingkai halaman dalam iframe 375 px di tab yang sama; akun uji milik pemilik, bukan siswa sungguhan). Periksa: angka pada gambar terbaca (≥ ±11 px setelah diperkecil), gambar strip lebar (garis bilangan) tampil selebar kolom, teks tidak meluber di gambar langkah, tidak ada teks mentah (mis. `[pertanyaan]`), dan indikator "Issues" Next.js kosong. Gambar pilihan jawaban dibuat sendiri sebagai PNG berukuran ramah HP (viewBox 300–340, angka besar), bukan potongan PDF lebar; bucket menolak SVG, jadi SVG dirender ke PNG 4x.
- [ ] Alur akhir: layar hasil, "Baca lagi" (tautan ke kartu yang benar), "Lihat Kunci Jawaban" (gambar, jawaban siswa vs benar, pembahasan) tidak error.
- [ ] Pembahasan diperiksa (2.4), sebaran kunci sehat, pengecoh bermakna, tingkat bahasa sesuai jenjang (1.7), keterkaitan kurikulum tercatat (1.8).
- [ ] **Kriteria lulus beroda angka:** (a) 100% soal aktif lolos pemeriksa kunci; (b) 100% soal punya pembahasan dan label sumber; (c) 0 soal tanpa kartu di peta (atau dikecualikan dengan alasan); (d) tiap soal aktif tercakup audit 1.5a tanpa celah terbuka; (e) minimal 20 soal aktif; (f) Coba jawab minimal 1 per 3 kartu konsep. Gagal satu saja = belum selesai.
- [ ] **Kriteria berhenti:** bila pemeriksa kunci menemukan lebih dari 10% soal salah pada satu topik, hentikan produksi topik berikutnya dan perbaiki cara pembuatannya dulu.
- [ ] Laporan akhir ke pemilik: apa yang dikerjakan, apa yang dilewati dan mengapa, soal yang perlu ditinjau tutor, apa yang belum di-push/deploy.

## 5. Setelah tayang: koreksi, versi, peluncuran

- **Jalur koreksi (belum dibangun, wajib dirancang):** siswa dan tutor perlu tombol "laporkan soal/kunci salah" di layar soal dan pembahasan. Laporan masuk antrean admin; soal yang dilaporkan lebih dari satu kali ditarik otomatis menjadi `draf` sampai diperiksa ulang.
- **Kebijakan koreksi label:** bila soal "Resmi" ternyata salah cetak di sumbernya, soal diperbaiki atau dikeluarkan, dan hal itu dicatat di registri (bukan disembunyikan).
- **Penarikan massal:** bila pemeriksa menemukan galat sistematis pada satu cara pembuatan, tarik seluruh soal dari cara itu (`status_verifikasi = 'draf'`) lalu periksa ulang.
- **Peluncuran bertahap:** topik baru diaktifkan setelah lulus gerbang. Impor materi bersifat menimpa isi topik, jadi simpan salinan JSON sebelumnya di `docs/materi-tera/hasil/` (sudah di git) dan jangan mengimpor ulang tanpa alasan.
- **Loop perbaikan dari data siswa:** tiap bulan (atau setelah ≥30 siswa mengerjakan topik) tinjau `ringkasan_jawaban_coba` dan hasil paket. Kartu "Coba jawab" dengan salah ≥50% dan soal dengan salah ≥60% masuk daftar perbaikan: tulis ulang penjelasan atau tambah kartu, lalu periksa ulang kuncinya (2.3). Hasil dicatat di registri.
- **Versi standar:** lihat bagian atas dokumen.

## 6. Kamus istilah dan peta berkas

| Istilah | Arti |
|---|---|
| Sora | aplikasi latihan (repo `form`) dan nama label sumber; berbagi basis data dengan Tera |
| Misi | fitur latihan bertingkat (`paket_topik`, `paket_topik_item`) |
| Topik / grup topik | satu baris `curriculum_topic_groups`; kunci tautan soal (`question_curriculum_tags.group_id`) |
| Bank soal | tabel `question_bank_items`; Paket Soal dibentuk otomatis 10 per paket dari `created_at` |
| Kartu | satu slide materi; `konsep` di berkas data (judul, HTML) |
| Coba jawab | soal interaktif di dalam kartu (`coba(...)`, tabel `jawaban_coba`) |
| Peta | `MATERI[0]['peta']`: judul kartu → awalan prompt soal; dipakai "Baca lagi" |
| Browser 2 | Chrome yang masuk ke akun Supabase proyek ini (Browser 1 = akun lain, jangan jalankan SQL di sana) |

Peta berkas (contoh lengkap: topik pilot PtLSV):
- `docs/materi-tera/m_mat9_ptlsv.py` — data materi (contoh berkas data lengkap); helper `h2.py` (`R`, `p`, `ul`, `coba`, `lx`, `salah_benar`), generator gambar `svg.py`.
- `docs/materi-tera/bangun.py` — berkas data → `docs/materi-tera/hasil/<nama>.json`.
- `scripts/impor-materi-tera.mjs` — JSON → basis data (periksa, lalu `--tulis`).
- `scripts/tambah-soal-ptlsv-resmi.mjs`, `scripts/tambah-soal-ptlsv-bergambar.mjs` — templat memasukkan soal resmi (teks/bergambar).
- `scripts/periksa-kunci/` — `lib.mjs`, `kode-ptlsv.mjs`, `buta.mjs` (pemeriksa kunci 2.3).
- `scripts/isi-sumber-soal.mjs`, `scripts/rapikan-soal-ptlsv.mjs` — label sumber dan penataan paket.
- Alat PDF sementara (di folder job, bukan repo): `ekstrak.swift` (teks PDF), `render.swift` dan `crop.swift` (halaman/potongan gambar).
- Audit cakupan: `docs/materi-tera/audit/<topik>.md`.

## 7. Yang belum dibakukan

- Tampilan label dan banner TKA di layar soal dan pembahasan; tombol lapor soal (bagian 5).
- Modul rumpun selain hitungan (bahasa, IPS, IPA konseptual) dan resepnya: ditulis dari pilot topik kedua; sampai itu, mapel tersebut memakai inti saja.
- Skrip generik (`tambah-soal-resmi.mjs <berkas-data>`, `kode-<mapel>.mjs`) menggantikan templat khusus PtLSV; pemeriksa kode untuk mapel lain (Fisika, Kimia, dst.).
- Pembahasan untuk soal bank lama yang kosong (Misi, dll.) dan label soal Try Out (`questions`).
- Skill Claude Code `materi-belajar`: ditulis setelah standar v2 diuji pada topik kedua dari mapel non-matematika (Bahasa Indonesia atau IPA) dengan kriteria lulus di atas. Hasil uji menentukan apakah standar perlu v3.
- Ukuran hasil belajar nyata: pasang metrik dari `jawaban_coba` dan skor paket pada pilot, dan uji ke beberapa siswa dan satu tutor bila memungkinkan.

## 8. Skill dan keputusan council (10 Des 2026)
Skill `materi-belajar` v0 ada di `.claude/skills/materi-belajar/SKILL.md`. Council memutuskan: skill ditulis sekarang tetapi hanya untuk rumpun hitungan dan bahasa; rumpun lain wajib pilot dulu; pemeriksa buta maksimal 3 putaran; satu kutipan buku per kunci dan per slide; tayang berjenjang; lint otomatis ditunda sampai ada data beberapa topik; jalur tarik-ulang lewat daftar ID butir per topik.

### 8b. Aturan tampilan kartu materi (keputusan pemilik, 10 Des 2026)
1. **Tanpa "rujukan konsep" di kartu.** Nomor bab/halaman buku tidak ditampilkan ke siswa. Sumber konsep dicatat di dokumen audit topik dan registri `docs/rujukan-resmi-belajar.md`. Yang tampil ke siswa hanya **sumber soal**.
2. **Kotak soal di materi** berlabel **"Cek pemahamanmu"** (bukan "Coba jawab"), tanpa bentuk pill; gaya: teks biru tebal dengan ikon pensil kecil di depan (CSS `.mc-tag`).
3. **Sumber soal tampil di tiap kotak soal materi**, baris kecil abu-abu di dasar kotak: `Sumber soal: Sora (Bank Soal)`. Nama sumber WAJIB mengikuti penamaan baku di `docs/rujukan-resmi-belajar.md` ("Penamaan sumber untuk label soal"). **Jangan** memakai "Tim penyusun soal Tera" atau "Asesmen Tera" (nama lama, sudah digantikan). Di akhir pembahasan soal bank: `[Sumber soal: Sora (Bank Soal); <detail rujukan>.]`.
4. Foto nyata pada kartu konteks memperlihatkan **pemakaian** (mis. tangga yang bersandar miring), bukan hanya bentuk; periksa sudut pandang foto sebelum dipakai.
5. **Halaman pertama = judul + gambar pembuka + kalimat pemicu (hook), tanpa "Tujuan belajar"** (keputusan pemilik 10 Des 2026). Hook: 1-3 kalimat yang memancing rasa penasaran lewat situasi nyata atau pertanyaan, dengan angka/data yang cukup untuk dipikirkan; di modul diisi `MATERI[0]['hook']`. Gambar pembuka tidak boleh membocorkan jawaban hook (beri tanda "?"). Daftar tujuan tetap dicatat di dokumen audit untuk penyusun, tidak tampil ke siswa. **Prinsip hook:** jangan mengumumkan materi ("hari ini kita belajar..."); buat misteri atau teka-teki yang ingin dipecahkan siswa (data yang janggal, tantangan "berani tebak", situasi nyata yang tampak mustahil dihitung). Skenarionya harus benar-benar diselesaikan oleh konsep topik itu (mis. tinggi pohon BUKAN contoh Pythagoras, itu kesebangunan/trigonometri).
6. **Tata letak halaman 1 seragam antartopik:** label mapel/kelas (teks kecil kapital, bukan pill) → nama topik (subjudul kecil abu-abu, SELALU tampil di semua topik; ruang 3 baris disediakan) → gambar pembuka (`svg(o, 180, ...)`, lebar 320) → judul hook besar → kalimat kecil. Halaman 1 rata atas, tidak diratakan ke tengah.
7. **Formula hook (pilih sesuai sifat konsep, jangan satu pola untuk semua topik):** (1) *Perselisihan*: dua tokoh beda jawaban, "Siapa yang benar?" (cocok untuk konsep yang sering disalahpahami; contoh BIN 9, PtLSV: papan tinggi minimal wahana). (2) *Angka janggal*: fakta yang tampak mustahil. (3) *Tebak dulu*: pilih satu dari 2-3 jawaban sebelum belajar. (4) *Rahasia profesi*: trik nyata orang ahli (tidak harus profesi yang asing bagi siswa). (5) *Tantangan dengan batasan*. (6) *Taruhan*: akibat nyata bila salah. Skenario harus masuk akal di dunia nyata dan dekat dengan siswa (contoh Pythagoras: jalan pintas di taman). Hindari pernyataan fakta datar dan pertanyaan hitungan langsung. Jawaban harus ditemukan lewat konsep topik, dan gambar tidak membocorkannya.
8. **Gambar pembuka dari AI (STANDAR sejak 10 Des 2026, arahan pemilik; v3.2):** halaman 1 setiap topik memakai gambar AI (Dreamina, akun pemilik), bukan SVG polos. Prompt dibuat Claude, gambar dibuat pemilik, lalu Claude menempel lapisan. Sementara gambarnya belum ada, SVG boleh sebagai penahan dan topik dilaporkan "hero AI belum" (pemeriksa `periksa_materi.py --tanpa-ai` menurunkannya jadi TEGUR). Gambar tambahan di kartu lain boleh diminta ke pemilik dengan cara yang sama. Latar dibuat tanpa teks/angka; semua label, angka, dan gelembung ditempel sebagai lapisan SVG (`ai_gambar`, `gel_ai`, `teks_ai` di svg.py, koordinat 800x450) karena AI tidak andal untuk teks dan geometri. Wajib baris kredit di kredit-gambar.md; keterangan di bawah gambar tidak perlu karena watermark AI sudah terlihat di gambar. Watermark sumber tidak dipotong; ganti berkas bila ada versi tanpa watermark.
9. **Kartu 2 menjawab hook:** kartu tepat setelah halaman 1 harus menuntaskan teka-teki hook dengan angka/bukti dari konsep topik (judul "Jawabannya: ..."), baru lanjut ke teori. Konten "di sekitar kita" jadi pelengkap di kartu yang sama, bukan kartu sendiri di depan. Contoh: Pythagoras (70 m vs 50 m, hemat 20 m), PtLSV (t ≥ 120, Sinta benar), BIN 9 (teks pendek + tabel bukti: kejujuran mewakili hampir seluruh teks).
10. **Label konteks di atas judul kartu:** judul kartu ditulis "Label kecil||Judul" di m_*.py; label ("Dari taman ke rumus", "Cara sat-set tanpa menghitung akar") menjelaskan kartu ini bagian dari apa, supaya judul tidak berdiri sendiri. Soal "Cek pemahamanmu" tetap biru; sorotan (rumus, kelompok angka) berwarna hijau. Hindari tabel sempit di HP: pakai gambar atau blok sorotan. Arah gambar harus konsisten antar kartu (segitiga taman: siku di kanan bawah).
