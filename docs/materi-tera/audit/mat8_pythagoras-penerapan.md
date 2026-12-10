# Audit topik: Matematika 8 · Penerapan Teorema Pythagoras

Skill `materi-belajar` v0 (10 Des 2026), rumpun hitungan. Grup `13e5f258-7bbc-4acd-ba50-b8cc872f6f36` (Kurikulum Merdeka, Kelas 8, sem 1, tema Teorema Pythagoras). Topik saudara: Pengertian (`3231a928`), Tripel (`ef656371`), Evaluasi tema (`b4bb63f6`); tidak dikerjakan di sini.

## 1. Rujukan (langkah 1)
- Buku Siswa Matematika SMP/MTs Kelas VIII, Kurikulum Merdeka (Pusat Perbukuan Kemendikdasmen), `Matematika-BS-KLS-VIII-Baru.pdf`, 12.793.441 byte, 344 hlm. Tautan: tombol Unduh PDF di buku.kemendikdasmen.go.id/katalog/matematika-untuk-sdmi-kelas-viii (slug katalog salah ketik "sdmi") -> `static-sc.cloudapp.web.id/content/pdf/bukuteks/kurikulum21/Matematika-BS-KLS-VIII-Baru.pdf`. Diunduh dengan izin pemilik 10 Des 2026; teks diekstrak dengan Swift PDFKit.
- Bab 2 Teorema Pythagoras hlm. 45-98; **D. Penerapan Teorema Pythagoras hlm. 84-89** (Bentengan; jarak dua titik di bidang koordinat, contoh A(-5,3) B(3,-4) = akar 113; Contoh 2.6 perahu dan waktu; Contoh 2.7 radar-pesawat), E. Rumus Jarak (Pengayaan) hlm. 90, Soal Latihan 2.4 hlm. 91-92.
- Buku Guru kelas VIII tidak ada di katalog (hanya VII dan IX).
- Kisi-kisi TKA SMP Matematika: elemen Geometri dan Pengukuran > Objek Geometri > "Menggunakan konsep Teorema Pythagoras"; indikator 19 "Menyelesaikan permasalahan yang menggunakan konsep teorema Pythagoras" (capaian nasional 43,57%). Soal resmi TKA no. 19 ("Pagar Tangga", bergambar) ada di bank dua kali berstatus `draf`, tanpa tag.

## 2. Keadaan awal (10 Des 2026)
- Materi: satu stub Tera-HTML 2,5 KB ("Materi: Penerapan Teorema Pythagoras"), tidak berbentuk kartu.
- Soal bertag: 8 butir `aktif`, `Sora (Bank Soal)`, **tanpa pembahasan, tanpa label sumber, kunci belum ditinjau**, prompt berbentuk "... m".
- Catatan: daftar kekosongan 9 Des mencatat 0/0; stub dan 8 soal itu agaknya ditambahkan sesudahnya atau tidak terhitung (baca/terbaca).

## 3. Audit cakupan (langkah 2)
Indikator TKA 19 (menyelesaikan permasalahan dengan Teorema Pythagoras) diuraikan menjadi kebutuhan kartu dan soal berikut (buku Bab 2.D hlm. 84-89 + 2.E):

| Kebutuhan | Kartu | Soal |
|---|---|---|
| Mengenali sisi miring dan rumus | 1, 2 | sebagian besar |
| Mencari sisi miring (jumlah kuadrat) | 3, 5 | 1, 3, 6, 9, 20, 24, 30 |
| Mencari sisi tegak/alas (selisih kuadrat) | 4, 10 | 2, 5, 8, 10, 11, 15, 18, 22, 23, 28 |
| Segitiga siku-siku dalam situasi (jalan, tangga, kawat, diagonal) | 1, 5 | 1, 2, 5, 11, 14, 15, 17, 18, 22, 24, 29 |
| Tripel sebagai jalan pintas | 6 | angka soal sengaja banyak tripel (kecuali 4, 20, 22, 25) |
| Jarak dua titik di bidang koordinat | 7 | 7, 12, 13, 21, 25 |
| Soal cerita jarak-kecepatan-waktu | 8 | 16, 26 |
| Dua segitiga siku-siku dalam satu soal / membandingkan dua rute | 9 | 14, 17, 29 |
| Menguji apakah segitiga siku-siku (kebalikan teorema) | 10 (ditambahkan setelah audit) | 19, 27 |
| Bentuk akar pada jawaban | 7 (akar 113) | 4, 20, 25 |

Celah ditemukan saat audit (soal 19 dan 27 tanpa kartu) dan ditutup dengan kartu 10 "Apakah ini segitiga siku-siku?".

Soal resmi: TKA no. 19 ("Pagar Tangga", bergambar, 2 salinan `draf` tanpa tag di bank) **tidak dimasukkan**: bergantung gambar (rumpun bergambar belum teruji). Rumus Jarak (pengayaan, 2.E) tercakup di kartu 7. Kunci Soal Latihan 2.4 buku tidak dipakai (tidak ada kunci di buku; soal terbuka).

Penyimpangan dari standar yang disengaja: (1) pembahasan memakai KaTeX untuk persamaan, tetapi pilihan jawaban memakai teks biasa dengan √ dan ² (bukan KaTeX) agar tampil konsisten dengan satuan; (2) tidak ada gambar pada soal (hanya pada kartu).

## 4. Soal, pemeriksaan buta, dan keadaan akhir (10 Des 2026)
- 30 soal (3 paket 10/10/10), skrip `scripts/tambah-soal-mat8-pythagoras.mjs`; 8 butir lama diganti di tempat (0 jawaban siswa), 22 baru; semua aktif, berpembahasan, bertag grup, label sumber.
- Putaran buta 1: 22 soal, Sonnet dan Opus cocok 22/22, tidak ada ambigu. Temuan kualitas: pengecoh desimal tak bermakna (15,5; 7,5; 12,5), kunci soal 19 dapat ditebak, pengecoh "jumlah/selisih/lupa akar" berulang dan banyak tripel.
- Putaran 2: 16 butir (8 revisi + 8 baru), kedua penyelesai cocok 16/16. Soal 14 ambigu ("persegi panjang" vs "persegi") diperbaiki; stem soal kebalikan teorema diganti "pernyataan beserta alasan yang benar"; pengecoh lemah (56 m, 60 menit, 27 cm, 4 satuan) diganti kesalahan nyata; "dua titik itu" dirapikan.
- Perubahan sesudah putaran 2 (redaksi dan pengecoh) tidak diperiksa buta lagi (batas 3 putaran, putaran 3 tidak dipakai); kunci dihitung ulang oleh pemeriksa kode (LULUS 30).
- Residu: soal 11 dan 13 kunci agak terbaca dari bentuk opsi; sebaran kunci A8 B7 C8 D7; angka dominan tripel.
- Biaya: 1 sesi lanjutan, 2 putaran buta (4 penyelesai), 3 impor materi.
- Belum dilakukan: uji alur siswa penuh soal/hasil di layar 375 px.
