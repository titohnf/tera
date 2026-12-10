---
name: materi-belajar
description: Produksi satu topik menu Belajar Tera (materi kartu geser + bank soal berkunci terperiksa) dari buku resmi pemerintah. v1, hanya untuk rumpun hitungan (Matematika/Fisika/Kimia) dan bahasa Indonesia berbasis bacaan. Pakai bila pemilik meminta membuat, melengkapi, atau memperbaiki materi/soal sebuah topik Belajar; menyebut "topik kosong", "pilot", "materi Tera", atau grup kurikulum.
---

# materi-belajar (v1, 10 Des 2026)

Satu panggilan = **satu topik**, dari rujukan resmi sampai laporan ke pemilik. Skill ini ringkas; isi lengkapnya ada di dokumen standar, dimuat **bertahap** (jangan baca semuanya di awal; konteks terbatas).

Asal-usul: lima topik (Matematika 8 Pythagoras, Matematika 9 PtLSV, Matematika 8 Relasi dan Fungsi, Bahasa Indonesia 9 ide pokok) dan dua tinjauan council 10 Des 2026. Belum ada uji pada siswa nyata (rancangan: `docs/uji-siswa/`), jadi skill ini **eksperimental**, dan eksperimental sekali di luar dua rumpun itu.

Perubahan v1 dari v0: pola kartu baku (`kontrak-kartu-matematika.md`), gambar pembuka AI jadi standar, pemeriksa otomatis `periksa_materi.py` wajib, dewan hanya untuk keputusan standar.

## Langkah 0. Gerbang rumpun (WAJIB, sebelum menulis apa pun)

Tentukan rumpun topik:

| Rumpun | Status | Modul |
|---|---|---|
| Hitungan (Matematika, Fisika, Kimia) | teruji di 3 topik matematika (aljabar linear, Pythagoras, relasi dan fungsi); Fisika dan Kimia belum | `docs/standar-belajar/rumpun-hitungan.md` |
| Bahasa Indonesia berbasis bacaan | teruji di 1 topik (ide pokok, diselaraskan ke pola v1) | `docs/standar-belajar/rumpun-bahasa.md` |
| IPS, IPA konseptual, Inggris & bahasa asing, PG kompleks, soal bergambar/diagram, SD kelas rendah | **BELUM TERUJI** | tidak ada |

- Rumpun belum teruji: **berhenti dan lapor ke pemilik**. Jangan memproduksi diam-diam. Hanya bila pemilik menyetujui, kerjakan **satu** topik sebagai **pilot rumpun baru** (inti + catat temuan), lalu tulis modul rumpunnya dari pengalaman itu sebelum menyentuh topik kedua di rumpun tersebut.
- Hitungan di luar aljabar linear: pemeriksa kode (`scripts/periksa-kunci/`) baru ada untuk PtLSV; topik hitungan baru wajib menulis pemeriksa kodenya sendiri atau memakai penyelesai buta, dan itu dicatat sebagai temuan.

## Langkah 1. Muat bahan (bertahap)

1. `docs/standar-materi-belajar.md` (inti): baca bagian 0, 0b, 2.3–2.4, 3, 4 dulu; bagian lain saat dibutuhkan.
2. Modul rumpun dari tabel di atas.
3. `docs/standar-belajar/kontrak-kartu-matematika.md` (9 fungsi kartu, batas Inti 10–14 / Lanjutan maks. 8, hasil uji topik abstrak) dan `docs/materi-tera/prompt-gambar-ai.md` (gaya dasar prompt).
4. Resep topik terdekat di `docs/standar-belajar/resep/` bila ada (`pertidaksamaan-linear.md`, `ide-pokok-amanat.md`); bila tidak ada, tulis resepnya di akhir.
5. `docs/rujukan-resmi-belajar.md` (registri sumber) dan dokumen audit pilot yang sejenis sebagai contoh: `docs/materi-tera/audit/`.

Aturan tetap dari memori pemilik: hanya sumber resmi pemerintah; tidak build lokal berat (RAM 8 GB); unduh berkas, push, dan deploy **hanya dengan izin**; migrasi SQL dijalankan pemilik/dengan izin; jangan memakai skill `seragam`.

## Langkah 2. Alur kerja dengan titik simpan

Tiap fase diakhiri **commit lokal + catatan di dokumen audit topik** (`docs/materi-tera/audit/<topik>.md`), supaya sesi berikutnya bisa melanjutkan tanpa mengulang. Bila konteks hampir penuh, berhenti di titik simpan dan laporkan fase berikutnya.

1. **Rujukan**: cari buku resmi (daftar berkas, nama, sumber, ukuran, minta izin unduh sekaligus), ekstrak teks, catat di registri.
2. **Audit cakupan**: kisi-kisi TKA → konsep di buku → soal yang ada → kebutuhan kartu dan soal. Catat istilah yang tidak diajarkan buku.
3. **Materi**: modul `docs/materi-tera/m_<topik>.py`, ikuti kontrak kartu: hook bergambar dan berpertanyaan; kartu "Jawabannya…" (matematika di kartu 2, bahasa boleh di kartu belakang); label konteks (`Kicker||Judul`) di tiap kartu; **satu "Cek pemahamanmu" per kartu**; sebaran kunci cek 15–40% per huruf (`cb()` atau `_POS`); kartu Contoh dimatikan (`contoh=[]`, soal TKA ada di Paket Soal); pembatas "Inti selesai" bila lebih dari 15 kartu; rangkuman butir pertama kembali ke hook. Bangun: bangun dengan `PYTHONPATH=docs/materi-tera python3 docs/materi-tera/bangun.py m_<topik> <topik>`; impor dengan `node --env-file=.env.local scripts/impor-materi-tera.mjs <topik> --tulis` (menimpa isi topik; simpan salinan JSON).
4. **Soal**: berkas `docs/materi-tera/soal/<topik>.py` → JSON → skrip tambah (dry-run dulu, `--tulis` sesudahnya). Label sumber di akhir pembahasan, tag topik, status sesuai Langkah 4.
5. **Pemeriksa kunci** (Langkah 3).
5b. **Gambar pembuka AI (standar v3.2)**: tulis prompt (gaya dasar + adegan tanpa teks), minta pemilik membuat gambar di Dreamina atau, bila diminta, buat lewat tab Dreamina; kecilkan ke 800×450, unggah ke `materi-foto/`, tempel label dan angka sebagai lapisan SVG (`ai_gambar`, `pil_ai`, `gel_ai`), catat di `kredit-gambar.md`. Periksa gambar: tulisan AI yang keliru harus ditutup lapisan SVG; jangan menyebut "dibuat dengan AI" di layar siswa. Sementara gambar belum ada, jalankan pemeriksa dengan `--tanpa-ai` dan laporkan "hero AI belum".
5c. **Pemeriksa otomatis wajib**: `python3 -I docs/materi-tera/periksa_materi.py <topik>` (bahasa: nama berawalan `bin` atau `--bahasa`). GAGAL harus nol sebelum impor akhir; TEGUR dilaporkan dan dinilai mata manusia.
6. **Uji layar HP 375 px** dan alur siswa (gerbang bagian 4 inti).
   Aturan tampilan kartu (standar bagian 8b): tanpa rujukan konsep di kartu; kotak soal materi berlabel "Cek pemahamanmu" + baris `Sumber soal: Sora (Bank Soal)`; nama sumber HARUS dari registri penamaan (bukan "Tim penyusun soal Tera"); foto nyata harus memperlihatkan pemakaian.
7. **Registri + laporan**: baris registri topik (versi skill/standar, jumlah soal, daftar butir PERIKSA), laporan akhir ke pemilik.

## Langkah 3. Pemeriksa kunci: batas keras

Dewan (llm-council) **tidak** dipakai per topik. Pemeriksa otomatis (Langkah 2, 5c) ditambah tinjauan manusia 5 menit (hook, satu gambar, tiga soal acak) sudah cukup. Dewan hanya untuk jenis topik baru yang belum pernah diuji (mis. statistik, bangun ruang) atau perubahan standar.

- **Kunci wajib bisa ditunjuk ke bukti**: satu kutipan buku resmi atau satu kalimat bacaan per kunci, dan satu kutipan buku per slide materi yang membuat klaim isi. Ini mitigasi titik buta bersama antar model Claude. Klaim tanpa kutipan = tulis "dirumuskan Tim penyusun" atau hapus.
- Hitungan: pemeriksa lapis kode (bila ada) + penyelesai buta. Bahasa: dua pemeriksa buta, model berbeda, opsi diacak, tanpa kunci (B3 di modul bahasa).
- **Maksimal 3 putaran** pemeriksa buta per topik. Putaran 1 menyeluruh; putaran 2–3 hanya untuk butir yang direvisi. Sesudahnya berhenti dan catat cacat sisa sebagai daftar periksa tetap. Jangan mengejar sampai habis (di pilot, putaran 4–6 hanya menemukan cacat gaya, dan perbaikan satu pola memunculkan pola lain).
- **Daftar periksa tetap sebelum putaran 1** (tangkap dengan mata, murah): kunci bukan opsi terpanjang/terpendek, bentuk opsi sejajar, kata mutlak ("semua", "selalu") tidak hanya di pengecoh, kunci tidak menyalin kalimat bacaan, kartu berpasangan tidak saling membocorkan, stem serasi dengan opsi, pengecoh amanat/simpulan tak bisa dijawab dengan akal sehat, sebaran kunci rata A/B/C/D, satu pengecoh paling banyak yang di luar topik.
- Kecocokan kunci 100% **bukan** bukti soal bagus; ia hanya menunjukkan soal dapat dijawab. Jangan melaporkannya sebagai mutu.
- Soal bertafsir (puisi, amanat, simpulan terbuka) selalu masuk **daftar PERIKSA untuk tinjauan guru**, apa pun hasil pemeriksa.
- **Kriteria berhenti produksi:** bila lebih dari 10% soal salah pada satu topik, hentikan topik berikutnya dan perbaiki caranya dulu (inti bagian 4).

## Langkah 4. Status tayang berjenjang

| Jenis butir | Status |
|---|---|
| Hitungan, kunci lolos pemeriksa kode | boleh `aktif` |
| Hitungan tanpa pemeriksa kode | `aktif` hanya bila penyelesai buta cocok; sisanya `draf` |
| Bacaan, kunci terbukti dari kutipan, lolos 2 pemeriksa | boleh `aktif` |
| Bertafsir (puisi, amanat, simpulan terbuka) | boleh `aktif`, **wajib** tercatat di daftar "menunggu tinjau guru" pada audit dan laporan; bila pemilik menginginkan, tahan sebagai `draf` |
| Kunci tak terbukti dari bukti | `draf`, tidak diaktifkan |

Belum ada label "belum ditinjau guru" di layar siswa; jangan mengarangnya. Daftar tinjau guru ada di dokumen audit, dan pemilik diminta menjadwalkan tinjauannya (usul: 30 menit per minggu, satu kelompok butir).

## Langkah 5. Penarikan dan versi

- Tiap topik mencatat **versi skill** (`materi-belajar v1`) dan **daftar ID butir** di dokumen audit dan registri. Bila belakangan ditemukan galat sistematis pada cara pembuatan, butir itu ditarik massal (`status_verifikasi = 'draf'`) berdasarkan daftar tersebut. Kolom versi di basis data belum ada; menambahnya butuh migrasi, ajukan ke pemilik bila diperlukan.
- Setiap butir yang diubah setelah tayang: cek `practice_answers` dulu (jawaban siswa dipetakan ulang bila opsi berubah).
- Topik lama tidak otomatis ikut perubahan skill; catat versinya, audit ulang hanya bila diminta.

## Laporan akhir ke pemilik (selalu)

Apa yang dikerjakan; jumlah sesi dan putaran pemeriksa (untuk mengukur biaya per topik); cacat sisa; butir menunggu tinjau guru; apa yang dilewati dan mengapa; yang belum di-push/deploy; temuan baru yang pantas masuk modul rumpun atau resep.

## Yang SENGAJA belum dibakukan

Lint isi soal (ambang panjang opsi) ditunda sampai ada data dari beberapa topik, supaya tidak overfit seperti koreksi dua arah di pilot 2; yang otomatis hanya aturan struktur kartu (`periksa_materi.py`). Uji pada siswa nyata belum dijalankan. Resep per topik tetap terbuka. Pemeriksa non-Claude dan tombol lapor soal di layar siswa adalah rancangan, belum dibangun.
