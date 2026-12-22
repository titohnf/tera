# Audit cakupan: indikator TKA SD Matematika ↔ butir latihan (23 Des 2026)

Tujuan: dasar paket langganan "Persiapan TKA" (latihan harian otomatis berdasar hasil try out). Hanya baca; tidak ada data diubah.

## Sumber butir
| Sumber | Isi | Catatan |
|---|---|---|
| Misi SD (topik AC-13..AC-31, kelas 5-6) | 19 topik × 70 butir = 1.330, semuanya `aktif`, berpembahasan, Bloom 1-6 | per topik: 48 latihan, 10 probe, 12 ujian; tipe campur (PG, PG kompleks, benar-salah, isian singkat, isian) |
| Bank try out SD Mat (kompetensi terpasang) | 83 butir, status `draf` | tertaut ke nomor indikator TKA; sudah dipakai di try out, jangan diberikan ulang |
| Latihan Fondasi TKA (Drive pemilik) | 25 latihan × 10 = 250 soal isian singkat, 12-14 siswa menjawab | BELUM di database; kunci belum terbaca (formulir tak bisa dibaca konektor) |

## Peta indikator → topik Misi (penilaian penyusun, belum diuji)
| Indikator TKA | Topik Misi | Fondasi | Catatan |
|---|---|---|---|
| 1 representasi pecahan | AC-19 | 1 | |
| 2 urutkan bentuk berbeda | AC-20 | 3 | |
| 3 bandingkan & urutkan | AC-18, AC-20 | 2, 3 | |
| 4 operasi cacah 4 angka | AC-22 | 5 | |
| 5 model kalimat matematika | AC-22, AC-24 | – | hanya 2 butir menyebut "kalimat matematika" |
| 6 hitung campuran | AC-23 | 4, 6 | |
| 7 diagram alir | (tidak ada) | – | 0 butir menyebut diagram alir → KOSONG |
| 8-11 persamaan sederhana | AC-24 (dibagi 4) | – | satu topik untuk 4 indikator |
| 12 KPK/FPB | AC-21, AC-17 | 7, 8 | |
| 13, 23 ciri bangun datar | AC-13 | 9 | |
| 14 bangun penyusun segi banyak | AC-13, AC-26 | 9 | |
| 15 bangun ruang & spasial | AC-14 | 10, 11 | |
| 16 satuan baku panjang | AC-15 | 13, 14 | |
| 17 representasi volume | AC-15, AC-28 | 17, 20 | |
| 18 neraca/berat | AC-15 | 15 | 0 butir menyebut neraca/timbangan → KOSONG |
| 19 durasi jam analog | AC-30 | 12, 16 | |
| 20 keliling tak beraturan | AC-26 | 18 | |
| 21 luas gabungan segitiga | AC-26 | 19 | |
| 22 keliling/luas persegi panjang | AC-26, AC-27 | 18, 19 | |
| 24 pernyataan ukuran panjang/berat | AC-15 | 13-15 | |
| 25 besar sudut kontekstual | AC-29 | 12 | |
| 26 salah penyajian diagram batang | AC-16 | 23 | |
| 27-30 tafsir tabel/diagram | AC-31, AC-16 | 21-25 | 0 butir teks menyebut "tabel"/"piktogram" (kemungkinan memakai gambar) → perlu diperiksa |

## Temuan
1. Setiap indikator punya topik Misi, jadi aturan "topik lemah → topik Misi" bisa jalan.
2. Pemetaan baru di tingkat TOPIK, bukan indikator: butir Misi tidak ditandai indikator. Indikator yang berbagi topik (8-11, 14/20/21/22, 16/17/18/24, 27-30) tak bisa dibedakan.
3. Dua indikator tanpa butir pendukung: 7 (diagram alir) dan 18 (neraca).
4. Indikator 5 dan data bertabel (27-30) perlu diperiksa isinya sebelum dijanjikan.
5. Bentuk isian singkat sudah didukung (`short_answer`, `fill_blank`).
6. 250 soal Fondasi belum di database; tidak perlu dipakai bila Misi sudah cukup, tetapi berguna sebagai pemanasan.

## Tambahan 23 Des 2026: kondisi butir Misi SD (AC-13..AC-31)
- 1.330 butir: seluruhnya `aktif`, `ai_generated_verified`; tidak ada yang berstatus draf/ditarik dan tidak ada penanda PERIKSA. Tidak ada satu pun yang bergambar (stimulus_images kosong), jadi data tabel/diagram pada indikator 27-30 harus tertulis di teks soal.
- 297 butir isian (`short_answer`/`fill_blank`, 22%). Format kunci: 227 bilangan bulat (aman), 20 desimal berkoma ("4,5"), 21 pecahan "a/b", 10 pecahan campuran ("3 1/6"), 29 kata/frasa ("limas segiempat"), 3 campuran ("336 sisa 1", "2 x 3 x 3").
- Penilai `nj_normal` (migrasi 136) hanya huruf kecil + potong spasi pinggir. Jadi jawaban benar bisa dinilai salah: "4.5" untuk kunci "4,5", spasi ganda pada "3  1/6", "Limas Segi Empat" vs "limas segiempat", "0,5" untuk kunci "1/2". Hanya 11 butir punya lebih dari satu kunci.
- Usulan (belum dikerjakan): normalisasi khusus sesi Persiapan TKA (titik/koma desimal, spasi, tanda hubung) tanpa mengubah `nj_normal` yang dipakai try out; kunci alternatif per butir untuk pecahan vs desimal; tinjau 29 butir kata/frasa.
