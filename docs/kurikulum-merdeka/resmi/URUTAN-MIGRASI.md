
## Migrasi 249 (9 Des 2026) — melengkapi kurikulum
`249_topik_pai_ipas_biologi_lengkapi.sql` (140 topik, hanya menambah, aman diulang): Pendidikan Agama Islam kelas 1-12 (120 topik, 5 unsur CP per semester), IPAS kelas 5 sem 2 + kelas 6 (12), Biologi 10.1 + 12.1 (8). Dibuat oleh `docs/kurikulum-merdeka/migrasi_249.py`. Jalankan di SQL Editor setelah 248.

## Migrasi 250-251 (9 Des 2026)
- `250_topik_matematika_lengkapi.sql`: 65 topik Matematika (semester 2 kelas 1-12 + unsur kelas 7 sem 1), CP resmi per unsur.
- `251_topik_agama_lain.sql`: membuat 5 mapel agama (Kristen, Katolik, Hindu, Buddha, Khonghucu) + 252 topik tingkat unsur dari CP resmi. Jalankan setelah 249.

## Migrasi 252-253 (9 Des 2026)
- `252_topik_bin_bing_lengkapi.sql`: BIN 2.2/6.2/9.2/12.2 (16) + BING 1.1/1.2/2.2/5.2/11.2 (17).
- `253_topik_mapel_pilihan_sma.sql`: membuat 10 mapel pilihan SMA (Mat Lanjut, Antropologi, BIN/BING Lanjut, Arab, Jerman, Jepang, Korea, Mandarin, Prancis), kelas 11-12, 16 topik per mapel. Bahasa asing = kerangka generik, perlu ditinjau.

## Migrasi 254
`254_topik_cambridge_math_science.sql`: Math dan Science kelas 1-6 (kurikulum Cambridge, ±100 topik).

## Migrasi 255 (9 Des 2026)
`255_topik_elemen_bin_bing.sql`: 96 topik Bahasa Indonesia (Menyimak, Berbicara, Menulis) + 96 topik Bahasa Inggris (Listening-Speaking, Writing) kelas 1-12; tema = nama elemen CP, teks CP dari CP 046/2025. Dibuat oleh migrasi_255.py.

## 256 — Ekonomi: moneter, fiskal, pajak, kurs (9 Des 2026)
5 topik tambahan agar lingkup CP Fase F Ekonomi (inflasi/moneter, fiskal, pajak, ekonomi internasional) punya topik. Hanya menambah. Tampilan Belajar kini mengelompokkan Fisika/Kimia/Biologi/Ekonomi/Geografi/Sosiologi/Sejarah menurut lingkup CP Pemahaman (tanpa perubahan data).
