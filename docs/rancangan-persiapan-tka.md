# Rancangan "Persiapan TKA" (langganan) — hasil council 23 Des 2026

Status: RANCANGAN, belum dibangun. Awal: Matematika SD kelas 6. Dasar: docs/audit-cakupan-tka-sd-mat.md.

## Prinsip (disepakati council)
1. Produk = latihan harian ~15 menit yang dipersonalisasi dari hasil try out; BUKAN worksheet 30 hari seragam (variasi antaranak jauh > antartopik, data 14 anak Latihan Fondasi).
2. Pakai ulang mesin Misi; jangan mesin baru. Tambahan hanya: rencana, sesi harian, pemilih butir, alasan salah.
3. Layar anak tanpa jargon: "Hari 12 · sekitar 15 menit · 3 bagian". Buang: indikator, probe, retest, eskalasi, Bloom, interleaving, tapering.
4. Bahasa ke orang tua jujur: "indikasi awal", tanpa janji nilai TKA.

## Sesi harian (satu loop)
- Pemanasan ±5 soal isian singkat: topik yang dikerjakan >= 3 hari lalu (boomerang) + 1 soal mudah di awal agar mulai dengan benar.
- Inti 2-3 soal: dua topik terlemah dari try out + satu topik jatuh tempo retest.
- Satu soal ulang bertanda "Soal ini kamu kerjakan N hari lalu. Masih ingat?"
- Hari ke-7: "Hari Istirahat". Hari ke-6: campuran semua topik.
- Jalan pintas: bila 5 pemanasan benar semua, langsung soal tantangan.
- "Kenapa salah?" paling banyak 1-2 kali per sesi (ceroboh / lupa cara / tidak paham soalnya / menebak); bukan sinyal keras.
- Bolos: jadwal bergeser (hari-ke-N berbasis sesi selesai, bukan tanggal); tanpa streak yang menghukum.

## Aturan pemilihan
- Topik terlemah: butuh ambang minimum butir (jangan dari satu hasil mentah); gabung Try Out 1 dan 2.
- Kecualikan butir yang pernah dikerjakan anak (try out, Misi, sesi sebelumnya).
- JANGAN pernah memilih butir berstatus PERIKSA / draf / ditarik.
- v1 memetakan indikator -> topik lewat TABEL pemetaan (bukan menandai tiap butir). Penandaan per butir menyusul.

## Data (usulan migrasi, jalankan manual)
- tka_peta_indikator_topik (indikator, topik_id)
- tka_rencana (siswa, mapel, mulai, tanggal_tka nullable, hari_ke, status)
- tka_sesi_harian (rencana, hari_ke, butir_ids, jawaban, selesai_pada; unik per rencana+hari_ke supaya kirim ganda aman)
- alasan_salah (sesi, butir, alasan)
- Log "kenapa butir ini dipilih" + versi pemilih; flag fitur (kill switch).

## Dipotong dari v1
Lampu merah/kuning/hijau fondasi otomatis, wawancara lisan (fitur tutor), mini try out otomatis dan tapering (jadwal TKA belum pasti), soal mutan, Feynman, indikator 7 dan 18, mapel/jenjang lain, jalur anak tanpa try out (diagnostik singkat — tahap 2).

## Pengukuran keberhasilan v1
Penyelesaian: persen anak yang menyelesaikan >= 5 dari 7 hari. Kemajuan: selisih skor Try Out 2 ke try out sesudah paket. Mutu: jumlah laporan "soal ini aneh".

## Urutan membangun
0. Tinjau butir PERIKSA yang mungkin masuk (siapa dan berapa jam).
1. Pemetaan indikator->topik diuji pada hasil 3-5 anak nyata.
2. Migrasi + pemilih murni (fungsi TS, uji dengan fixture + simulasi 30 hari sintetis).
3. Layar sesi (turunan layar Misi) + alasan salah.
4. Kartu orang tua (hari ke-N dari 30, tiga topik lemah dalam bahasa biasa, tombol pengingat).
5. Uji ke 3 anak, lalu 5 keluarga, baru dibuka.

## Berkas
- supabase/migrations/280_persiapan_tka.sql — BELUM dijalankan (tabel, pemetaan indikator->topik SD Mat, 5 fungsi).
- lib/persiapan-tka/normalisasi.ts, pemilih.ts (+ uji: `node --test lib/persiapan-tka/*.test.ts`).
- Belum ada: pembaca skor topik dari hasil try out, layar sesi, kartu orang tua.
