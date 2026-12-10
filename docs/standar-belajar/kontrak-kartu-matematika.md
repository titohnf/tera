# Kontrak kartu materi Matematika (lapis 2b, draf v0.1, 10 Des 2026)

Hasil dewan final atas Pythagoras (terapan/geometri) dan uji pada PtLSV (aljabar prosedural). Templat = **fungsi tiap kartu**, bukan salinan isi atau jumlah kartu Pythagoras.

## Fungsi kartu (urutan)
| # | Fungsi | Wajib | Isi |
|---|---|---|---|
| 1 | Hook | ya | Situasi nyata + pertanyaan; gambar bila ada |
| 2 | Jawaban hook | ya | Menjawab hook, tanpa penjelasan panjang; 1 gagasan |
| 3 | Dari situasi ke simbol | ya | Menerjemahkan situasi jadi aturan/rumus, dengan contoh dari kehidupan |
| 4 | Konsep inti (1–3 kartu) | ya | Definisi/rumus, ditandai visual (warna/label), 1 soal cek |
| 5 | Prosedur / cara mengerjakan | ya | Langkah berurutan (langkah_aljabar) + soal cek |
| 6 | Variasi (0–4 kartu) | tidak | Bentuk lain dari konsep yang sama; hanya yang diuji bank soal |
| 7 | Jebakan | ya | Salah/benar berdampingan, dekat konsep; wajib bergambar atau contoh dicoret |
| 8 | Terapan / soal cerita | tidak untuk konsep murni | Resep soal cerita; kembali ke skenario hook |
| 9 | Rangkuman | ya | Butir pertama kembali ke hook |

## Batas jumlah kartu per jenis topik
- Konsep murni (definisi, notasi): 8–10
- Prosedur (aljabar langkah-berurutan): 10–14
- Terapan/geometri bercerita: 12–15
Lewat batas: pindahkan ke "Lanjutan" atau pangkas pelengkap, bukan inti. Pythagoras (15) di batas atas, PtLSV (21) melampaui: perlu dipangkas/dibagi.

## Aturan tiap kartu
- 1 kartu 1 gagasan; label konteks kecil (kicker) di atas judul; istilah baru langsung dijelaskan.
- Tidak ada kartu panjang tanpa gambar berturut-turut lebih dari 2.
- Sorotan hijau, soal cek biru; tabel sempit diganti gambar.
- Setiap kartu bersoal punya awalan soal bank untuk "Baca lagi".

## Pemeriksa otomatis (lapis 1, wajib sebelum topik dinyatakan selesai)
`python3 -I docs/materi-tera/periksa_materi.py <nama topik>` (tanpa nama: tiga topik matematika). GAGAL (keluar 1) = wajib diperbaiki: jumlah kartu (Inti ≤ 14, Lanjutan ≤ 8, atau ≤ 15 tanpa pembatas), hook bergambar AI (standar v3.2; `--tanpa-ai` menurunkannya jadi TEGUR), kartu 2 berjudul "Jawabannya…", label konteks tiap kartu, maks. satu cek per kartu, sebaran kunci cek 15-40% per huruf, kartu Contoh mati, pembahasan dan label sumber tiap cek, teks alternatif gambar, tanpa tulisan "dibuat dengan AI". TEGUR = dilihat manusia: kartu >130 kata tanpa gambar, lebih dari 2 kartu berturut-turut tanpa gambar, rangkuman tidak kembali ke hook, kartu >220 kata. Diuji: PtLSV versi lama GAGAL 5, versi sekarang 0; Pythagoras dan Relasi dan Fungsi 0. Untuk rumpun bahasa pemeriksa memakai mode `--bahasa` (otomatis bila nama topik berawalan `bin`): jawaban hook boleh di kartu belakang selama ada kartu berjudul "Jawabannya…". BIN 9 (10 Des 2026): 15 kartu, satu cek per kartu, kicker per kartu, 6 diagram `alur`, hero AI, GAGAL 0 TEGUR 0. Dewan hanya untuk jenis topik baru atau perubahan standar; tiap topik cukup pemeriksa ini plus tinjauan manusia 5 menit.

## Wajib vs opsional
Wajib: fungsi bertanda "ya", pemeriksa kunci, label sumber, peta kartu-soal. Opsional: jumlah gambar, tripel/koordinat dan sejenisnya (khas topik), tes awal, tautan pengecoh-miskonsepsi.

## Temuan uji PtLSV (dewan: "uji pada topik non-geometri")
- Hook-jawaban-penurunan berlaku: wahana (≥ 120) bekerja untuk aljabar; hook fisik ada karena ada batas di mana-mana.
- PtLSV (diperbarui 10 Des 2026 mengikuti pola Pythagoras): 25 kartu (Inti 14, pembatas, Lanjutan 8, rangkuman; Contoh 1 dan 2 dimatikan sesuai standar 1.2), satu cek per kartu, kunci cek merata (A5 B5 C4 D4), benang wahana kembali di kartu 6-7, jebakan, dan rangkuman, gambar baru untuk kartu himpunan, jebakan, antara, enam langkah. Contoh 2 dihapus (duplikat soal taksi). Aturan: Inti 10-14 kartu, Lanjutan maksimal 8. (catatan lama: sudah dibagi (10 Des 2026). Inti 14 kartu (hook sampai jebakan), kartu pembatas "Kamu sudah menguasai intinya", lalu 8 kartu Lanjutan (kicker berawalan "Lanjutan ·"). Siswa diberi tahu boleh langsung ke soal.
- Jebakan PtLSV tanpa gambar; perlu contoh dicoret.

## Celah visual (syarat 3) — selesai 10 Des 2026
Pythagoras: sisi miring ditandai di kartu 4; kartu 12 (uji kebalikan) bergambar dua segitiga dari panjang sisinya; kartu 13 bergambar segitiga; kartu 14 bergambar taman baru. Jebakan: contoh salah dicoret merah (CSS .sb-s, berlaku semua topik, termasuk PtLSV).

## Uji topik abstrak (syarat 1): Matematika 8 · Relasi dan Fungsi, 10 Des 2026
Materi 17 kartu (kontrak: hook, jawaban, situasi→istilah 2 kartu, 3 cara penyajian 2 kartu, relasi→fungsi 2 kartu, fungsi dalam rumus 3 kartu, jebakan, pembatas Inti, 4 Lanjutan, rangkuman) dan 23 soal berkunci hitung kode (`soal/mat8_relasi_fungsi.py`, pemeriksa independen `..._periksa.py`, LULUS).
- **Hook tanpa benda fisik bisa dibuat**: aturan kantin "satu anak, satu pesanan" lalu dua daftar pesanan; jawabannya langsung memperkenalkan fungsi. Hook abstrak = aturan sosial yang dilanggar atau dipenuhi.
- **Perangkat baru yang dibutuhkan topik abstrak**: `panah_himpunan` (diagram panah, panah merah untuk pelanggaran) dan `cartesius` di svg.py. Dua helper itu menggantikan tabel; tidak butuh gambar AI.
- **Biaya**: kerja pokok = baca buku (bab 4), 1 berkas materi, 1 berkas soal+pemeriksa, 1 skrip tambah (salinan skrip Pythagoras dengan 4 penggantian). Soal dihitung kode: tidak ada penyelesai buta manual.
- **Hal yang tidak terbawa dari Pythagoras**: gambar AI, tripel, kecepatan. Yang terbawa utuh: urutan fungsi kartu, kicker, pembatas Inti/Lanjutan, cek biru, sorotan hijau, salah_benar dicoret.
- **Temuan**: bank soal topik ini sudah berisi sekitar 14 soal lama tanpa tinjauan; 23 soal baru membuatnya 4 paket (10+10+10+7). Soal lama perlu diperiksa dan dilabel terpisah.
- **Sisa**: soal lama belum diaudit; belum diuji siswa; tidak ada gambar Cartesius numerik (hanya kategori angka).

## Belum dikerjakan (syarat dewan)
Uji 5–10 siswa nyata (syarat 1 selesai, lihat di atas); pencatatan kartu terakhir dibaca dan nilai putaran; peninjauan manusia 5 menit/topik; peninjauan mekanik "Lihat Kunci" mengunci paket.
