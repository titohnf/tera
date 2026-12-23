# Stok soal Persiapan TKA (Matematika SD), dihitung 24 Des 2026

Butir yang boleh dipilih untuk anak: `status_verifikasi = aktif`, `kunci_ditinjau = true`, peruntukan latihan/probe,
tipe mcq_single / true_false / mcq_multi / statement_grid (aturan `muatBank` di `lib/persiapan-tka/data.ts`).

**Total 802 butir** untuk 19 topik (AC-13..AC-31), rata-rata 42 per topik (39 sampai 48).

| Sumber | Butir |
|---|---|
| Sora (Misi), latihan keterampilan | 748 |
| Simulasi TKA Pusmendik (Paket 1) | 30 |
| Disusun Tim Tera, format TKA | 24 |

Bentuk: 590 pilihan ganda, 183 benar-salah, 19 kisi pernyataan, 10 pilih banyak.
Tingkat Bloom per topik kira-kira: B1 6, B2 12-13, B3 4-7, B4 4-6, B5 7-17, B6 2-4.

## Temuan
- **Soal dasar cukup.** Dua minggu fase 1 (±100 butir) dibagi tiga topik aktif memakai sekitar 30 butir per topik dari ±44.
- **Soal format TKA sangat tipis:** hanya sekitar 54 butir (30 Pusmendik + 24 Tim Tera; pilih banyak dan kisi hanya 29)
  untuk ±63 hari fase 3. Jatah per hari dibagi rata oleh `jatahTka` (kurang dari satu per hari), jadi sesi tidak kosong,
  tetapi anak hanya akan bertemu sedikit sekali soal berbentuk TKA. Ini kekurangan terbesar paket.
- **Soal Bloom 2 dan 5 melimpah, Bloom 3, 4, dan 6 tipis** (2-7 per topik): tanjakan kesulitan akan terasa melompat.
- Topik yang tidak terbuka karena prasyarat tidak memakai stoknya, jadi stok per topik aktif lebih longgar dari angka di atas.

## Yang perlu ditambah (urut prioritas)
1. Soal berformat TKA (pilih banyak, kisi pernyataan, soal cerita) di topik kunci: Ciri bangun datar, Bandingkan pecahan,
   Kelipatan, Keliling dan luas, Operasi hitung.
2. Soal Bloom 3 dan 4, terutama pecahan dan geometri.
3. Pemeriksa buta kedua untuk 24 butir Tim Tera.

## Pembaruan 24 Des 2026: +40 butir format TKA untuk lima topik kunci
Ditambahkan 40 butir (8 per topik: AC-13, AC-17, AC-18, AC-22, AC-26): 16 pilihan ganda, 11 pilih banyak, 13 kisi pernyataan,
Bloom 3 (19 butir) dan Bloom 4 (21 butir). Teks dan kunci dibangkitkan oleh `docs/tka-simulasi/gen-butir-tka-sd-mat-tambahan-20261224.py`
(kunci dihitung program dengan pemeriksa silang di dalam kode: pecahan dengan Fraction, rusuk dengan rumus Euler, dst.), lalu dibaca
ulang dari teks yang tampil tanpa melihat kunci (40 dari 40 cocok). Cek duplikat prompt terhadap 2.171 butir bank: tidak ada.
Data: `docs/tka-simulasi/butir-bergaya-tka-sd-mat-tambahan-20261224.json`. Status `aktif`, `kunci_ditinjau`, label sumber
"Disusun Tim Tera · format TKA".

Stok sesudahnya: 842 butir terpakai, 94 berformat TKA (53 pilih banyak atau kisi). Per topik berformat TKA:
AC-13 10, AC-17 9, AC-18 10, AC-22 11, AC-26 12; topik lain masih 1 sampai 6 (AC-16, 20, 21, 25, 27, 29 hanya 1).
Tanpa gambar: butir geometri yang memerlukan gambar belum ada. Pemeriksa buta kedua oleh orang lain belum dilakukan.
