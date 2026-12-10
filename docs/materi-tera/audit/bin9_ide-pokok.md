# Pilot kedua: Bahasa Indonesia 9 · Menyimpulkan ide pokok, gagasan pendukung, tujuan penulis, dan amanat

Standar: v3.0 (inti saja; belum ada modul rumpun bahasa, dan modul itu ditulis dari pilot ini). Tanggal mulai: 10 Des 2026.
Grup: `094dc97c-6d40-4252-bfc0-7143228785f0` (Pemahaman Inferensial · "Menyimpulkan ide pokok/gagasan pendukung/tokoh/peristiwa/latar/nilai (dalam dan antarteks)"), kurikulum TKA, semester 1.

## 1. Mengapa topik ini
- Kompetensi inti TKA BIN SMP (Pemahaman Inferensial), dan berbasis bacaan: tidak ada pemeriksa kode, jadi menguji inti umum (kunci dari bukti kutipan, pemeriksa independen).
- Belum bermateri (0 kartu), tetapi sudah ada 16 soal.

## 2. Indikator TKA yang dicakup (kisi-kisi Pusmendik, `docs/tka-kemendikdasmen/smp-BINP`)
| No. TKA | Indikator | Bentuk soal contoh |
|---|---|---|
| 13 | Menjelaskan ide pokok atau fokus utama teks | PG kompleks (MCMA) |
| 10 | Menjelaskan ide pendukung yang sesuai ide pokok | PG |
| 7 | Menyimpulkan tujuan penulis dalam teks | PG |
| 14 | Menyimpulkan isi atau substansi dalam teks | PG |
| 24 | Menentukan pesan/amanat dalam teks | PG kompleks (kategori) |
| 16, 28 | Menjelaskan/mengidentifikasi perubahan unsur intrinsik (tokoh, latar, alur) | PG kompleks (kategori); PG |

## 3. Temuan awal pada bank soal yang ada (16 soal, semua `Sora (Asesmen)`, status aktif)
| # | Temuan | Tindakan |
|---|---|---|
| B1 | **Stimulus hilang.** Soal 7, 8, 9, 10, 12, 13, 14, 15 merujuk "Teks Bacaan 1/2" yang tidak ada di soalnya. Siswa tidak bisa menjawab. | Tarik dari tayang (nonaktif) atau sisipkan teksnya; keputusan di tahap audit |
| B2 | Soal 1, 4, 5, 16 menguji definisi unsur intrinsik (tokoh, tema, sudut pandang, latar), bukan inferensi ide pokok/amanat. Di luar cakupan indikator TKA topik ini. | Pindah ke topik "Unsur Intrinsik Teks Fiksi (Dasar)" atau tetap sebagai Coba jawab |
| B3 | Tidak ada satu pun soal resmi (TKA/Simulasi) dan tidak ada label sumber resmi. | Tambah soal resmi indikator 7, 10, 13, 14, 24, 16, 28 (cek duplikat dulu) |
| B4 | Tidak ada soal berpasangan dengan teks nonfiksi/informasi (ide pokok paragraf). | Soal baru dengan bacaan pendek buatan sendiri |

## 3b. Tindak lanjut 10 Des 2026
- Delapan soal tanpa stimulus ditarik (`status_verifikasi = 'ditarik'`, tidak dihapus): 75a4c6ec, 8bbbbbe2, a371ebd5, a614cc79, e10b961e, e350d1d3, ea0b18ef, ec587dbe (awalan id). Pemulihan: set kembali ke `aktif`.
- **Rujukan resmi terunduh** (izin pemilik, 10 Des 2026): *Bahasa Indonesia untuk SMP/MTs Kelas IX (Edisi Revisi)*, Buku Siswa Kurikulum Merdeka, Pusat Perbukuan, ISBN 978-634-00-3189-8, penulis Yeti Islamawati dan Maman; 224 hlm, 4,97 MB. Alamat yang benar (dari tombol Unduh PDF di buku.kemendikdasmen.go.id): `https://static.sc.cloudapp.web.id/content/pdf/bukuteks/kurikulum21/Indonesia_BS_KLS_IX_Rev.pdf`. Alamat `static.buku.kemdikbud.go.id/...Bahasa-Indonesia-BS-KLS-IX.pdf` yang ditemukan lewat pencarian sudah mati (host tidak ada). Berkas ada di folder sementara job; teks diekstrak dengan Swift PDFKit.
- **Isi buku (4 bab):** I Teks Diskusi, II Pantun, III Artikel Ilmiah Populer, IV Legenda.
- **Temuan cakupan terhadap topik ini:**
  - Tercakup: **tema dan amanat** (Bab IV Kegiatan 3, 21 kali "amanat", 38 kali "pesan moral"), **menginterpretasi informasi** (Bab III.B-C: pokok-pokok informasi artikel; Bab IV.C), **menemukan makna dan menyimpulkan** dari teks diskusi (Bab I.B-C), unsur intrinsik legenda (IV.A).
  - **Tidak tercakup:** "ide pokok", "gagasan pendukung", "kalimat utama", "tujuan penulis" tidak muncul sebagai konsep yang diajarkan (hanya 6 kali "pokok", 5 "pendukung", 0 "kalimat utama"). Padahal indikator TKA no. 13, 10, 7, 14 menguji persis itu.
  - Akibat: materi ide pokok/gagasan pendukung/tujuan penulis perlu rujukan resmi kedua (kandidat: Buku Siswa kelas VII dan VIII Kurikulum Merdeka atau K13 untuk paragraf, gagasan utama, kalimat utama) atau dirumuskan dari kisi-kisi dan soal TKA yang resmi, dengan label sumber yang jujur.

## 4. Rencana
1. Rujukan resmi: Buku Siswa Bahasa Indonesia kelas IX (Kemdikbud) untuk konsep (ide pokok, kalimat utama, gagasan pendukung, tujuan penulis, amanat). **Butuh izin unduh.**
2. Audit cakupan (1.5a): soal TKA indikator di atas, soal Simulasi Pusmendik SMP BIN, dan soal bank yang tetap dipakai → tabel soal → kebutuhan → kartu.
3. Materi: kartu per konsep, ber-"Coba jawab" yang membawa teks pendek (stimulus ikut di soal), pembuka konteks nyata (1.4b).
4. Soal: min 20 aktif; kunci dari kutipan bukti; pemeriksa independen (dua agen buta + penengah); sebaran kunci; pengecoh bermakna (miskonsepsi: topik vs ide pokok, detail vs gagasan, tujuan vs pesan).
5. Modul rumpun `docs/standar-belajar/rumpun-bahasa.md` dan resep `resep/ide-pokok-amanat.md` ditulis dari hasilnya.
