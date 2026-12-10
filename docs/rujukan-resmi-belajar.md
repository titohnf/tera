# Registri rujukan resmi untuk materi dan soal Belajar

**Aturan keras:** materi dan soal menu Belajar hanya boleh bersumber dari **dokumen resmi pemerintah** (Kemendikdasmen / Kemdikbud / Pusmendik / Ditsmp, dst.).
Konten vendor, penerbit swasta, bimbel, atau portal pihak ketiga **tidak boleh** dijadikan rujukan, termasuk Ruang Murid (murid.kemendikdasmen.go.id), karena kontennya dari vendor (mis. Portal Sekolah), bukan buku pemerintah. Pemilik menegur soal ini pada 10 Des 2026.

Aturan pengambilan:
- **Mengunduh satu berkas selalu butuh izin pemilik** (sebut nama berkas, sumber, perkiraan ukuran). Izin tidak berlaku untuk berkas lain.
- Mac ini tidak punya `pdftotext`/`pypdf`. Ekstrak teks PDF dengan Swift PDFKit (`ekstrak.swift <pdf> <out.txt>`), dan **render halaman jadi PNG untuk soal/materi bergambar** (teks PDF tidak memuat gambar).
- Simpan berkas unduhan di folder sementara job (`$CLAUDE_JOB_DIR/tmp`), bukan di repo.
- Jangan menyalin teks buku mentah-mentah ke materi. Susun ulang dengan bahasa sendiri; soal boleh dimasukkan dengan **kunci dihitung ulang** dan label sumbernya.

## Sumber yang sudah terbukti dipakai

| Kode | Rujukan | Cara mendapatkan | Dipakai untuk |
|---|---|---|---|
| TKA | Soal & kisi-kisi TKA Kemendikdasmen 2026 | Sudah terekstrak: `docs/tka-kemendikdasmen` (26 mapel, 750 indikator) | Tujuan topik, soal akhir kartu, soal Try Out |
| SIM | Simulasi TKA Pusmendik | Sudah terekstrak: `docs/tka-simulasi` (102 paket, 1.501 soal mentah) | Soal resmi bank (cek duplikat dulu) |
| MOD | Modul Ditsmp Kemendikdasmen (mis. Modul 4 Persamaan dan Pertidaksamaan Linear, SMP kelas VII) | ditsmp.kemendikdasmen.go.id (berkas PDF di `storage/books/…`); repositori.kemendikdasmen.go.id | Urutan penjelasan, situasi sehari-hari, soal Latihan/Tes |
| BS-K13 | Buku Siswa K13 edisi revisi 2017 (Kemdikbud), mis. Matematika VII Semester 1 | Katalog buku.kemendikdasmen.go.id/katalog/…; tombol Unduh PDF mengarah ke host **static-sc.cloudapp.web.id**. `static.buku.kemdikbud.go.id` tidak resolve dari Mac ini | Konten bab, Uji Kompetensi, Latihan |
| BS-MRD | Buku Siswa dan Buku Guru Kurikulum Merdeka | buku.kemendikdasmen.go.id | Capaian pembelajaran. Tidak semua topik tercakup (Matematika VII 2022 **tidak** memuat PtLSV) |
| BS-MRD-BIN | Buku Siswa Bahasa Indonesia SMP Kelas VIII (ISBN 978-623-388-142-5) dan Kelas IX (ISBN 978-634-00-3189-8), Edisi Revisi, Pusat Perbukuan | Tombol Unduh PDF di buku.kemendikdasmen.go.id → `static-sc.cloudapp.web.id/content/pdf/bukuteks/kurikulum21/Indonesia_BS_KLS_VIII_Rev.pdf` dan `..._IX_Rev.pdf`. **Alamat `static.buku.kemdikbud.go.id` sudah mati**; `static.buku.kemendikdasmen.go.id` bersertifikat TLS salah. Unduhan perlu jaringan di luar sandbox | Konsep topik/gagasan utama, pesan, tujuan penulisan, tema/amanat (pilot BIN 9) |

Cara mencari rujukan topik baru: (1) cari topik di kisi-kisi TKA; (2) cari di katalog buku.kemendikdasmen.go.id (K13 dan Merdeka, per mapel/kelas); (3) cari Modul Ditsmp/Ditjen terkait di situs direktoratnya; (4) bila tidak ditemukan, **catat "tidak ada rujukan resmi"** dan tanyakan pemilik. Jangan menggantinya dengan sumber non-resmi.

## Penamaan sumber untuk label soal

Dipakai di kolom `question_bank_items.sumber_soal` (migrasi 276):

- `Resmi (TKA Kemendikdasmen 2026)`
- `Resmi (Simulasi TKA Pusmendik)`
- `Resmi (Buku <judul>, <penerbit> <tahun>)`, mis. `Resmi (Buku Siswa Matematika VII Smt 1, Kemdikbud 2017)`
- `Resmi (Modul <judul>, <penerbit>)`, mis. `Resmi (Modul 4 Persamaan dan Pertidaksamaan Linear, Ditsmp Kemendikdasmen)`
- `Sora (Bank Soal)`: soal buatan sendiri, termasuk contoh di materi
- `Sora (Misi)`, `Sora (Asesmen)`: lihat `docs/standar-materi-belajar.md`

Detail seperti "Uji Kompetensi 4 no. 14" ditaruh di akhir pembahasan: `[Sumber soal: <label>; <detail>.]`.

## Registri per topik

Perbarui satu baris setiap selesai mengerjakan topik.

| Topik | Rujukan dipakai | Soal resmi | Dilewati / catatan |
|---|---|---|---|
| Matematika 9 · Pertidaksamaan Linear Satu Variabel (grup `efb753a8-bd41-4ff1-a196-5528b4de97ef`), standar v2 | MOD Modul 4 Ditsmp; BS-K13 Matematika VII Smt 1 Bab 4; TKA SMP Mat; SIM | 36 buku/modul (26 teks + 10 bergambar), 1 TKA, 1 Simulasi, 8 Sora (total 46 aktif) | Modul Tes Formatif PG no. 3 dilewati (pilihan garis bilangan tidak cocok dengan soal, kemungkinan salah cetak). Uji Kompetensi no. 12 disebut "trapesium" padahal jajar genjang. **Pemeriksa kunci (10 Des 2026):** lapis kode 35 SAMA, 0 BEDA, 11 tak tercakup; lapis buta 15 soal (11 tak tercakup + 4 bergantung gambar), dua penyelesai: 14 SAMA, 1 BEDA (no. 36 almari, diputuskan penengah kode: kunci benar). Cacat ditemukan dan diperbaiki: Modul Pilihan Ganda no. 4 (Alif) punya dua pilihan yang ekuivalen, pilihan A diganti pengecoh. Catatan: no. 36 (Tes Akhir no. 6) bulatan di 150 tidak terbaca penuh/kosong, tetapi hanya satu pilihan berhenti di 150 ke kiri. Seluruh 46 soal `kunci_ditinjau = true` (arti: lolos pemeriksa independen, bukan tinjauan tutor). Audit cakupan, Bloom, jalan pintas: belum |
| Bahasa Indonesia 9 · Menyimpulkan ide pokok/gagasan pendukung/tokoh/peristiwa/latar/nilai (grup `094dc97c-6d40-4252-bfc0-7143228785f0`), standar v3.1 | BS-MRD-BIN (Kelas VIII Bab I.B, III, IV; Kelas IX Bab I, III, IV); TKA SMP BIN (kisi-kisi no. 7, 10, 13, 14, 16, 24, 28) | 0 (24 soal baru buatan Tim penyusun; 8 soal lama ditarik karena tanpa bacaan) | Soal Simulasi SMP BIN (57 butir, draf) belum dipakai ulang; "ide pendukung" tak ada di buku (rumusan Tim penyusun); modul `rumpun-bahasa.md`, resep `ide-pokok-amanat.md` |
| Matematika 8 · Penerapan Teorema Pythagoras (grup `13e5f258-7bbc-4acd-ba50-b8cc872f6f36`), skill materi-belajar v0 (topik pertama lewat skill) | Buku Siswa Matematika SMP/MTs Kelas VIII Kurikulum Merdeka (Pusat Perbukuan), Bab 2 hlm. 84-89 + 2.E; kisi-kisi TKA SMP indikator 19 | 0 (30 soal buatan Tim penyusun; 8 soal lama tanpa pembahasan diganti di tempat, tanpa jawaban siswa; TKA "Pagar Tangga" bergambar dilewati) | 12 kartu (celah soal kebalikan teorema ditutup kartu 10). Pemeriksa kunci: lapis kode `mat8_pythagoras_periksa.py` 30 LULUS; lapis buta 2 putaran × (Sonnet + Opus): putaran 1 22 soal cocok 22/22; putaran 2 16 butir (revisi+baru) cocok 16/16, satu butir ambigu (soal 14, "persegi panjang" vs "persegi") diperbaiki, pengecoh lemah dan stem alasan diperjelas; putaran 3 untuk redaksi terakhir tidak dijalankan (hanya kata/pengecoh, kunci dihitung ulang kode). Seluruh 30 soal `kunci_ditinjau = true` (lolos pemeriksa independen, bukan tinjauan guru), status aktif. Residu: soal 11 dan 13 kunci agak dapat ditebak dari bentuk opsi; banyak angka tripel. Audit: `docs/materi-tera/audit/mat8_pythagoras-penerapan.md` |
