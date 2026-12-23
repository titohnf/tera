# Audit topik: Matematika 6 · Pecahan (campuran, senilai, dan perkalian)

Skill `materi-belajar` v1, rumpun hitungan (SD), 24 Des 2026. Grup `022dbb5c-07ea-45ce-94e6-f95a5ec25e9a` (Kurikulum Merdeka, Kelas 6, sem 1).

## Rujukan
- Kisi-kisi TKA SD Matematika (docs/tka-kemendikdasmen): bilangan, pecahan senilai, membandingkan, operasi pecahan. Buku Siswa kelas VI tidak ada di disk dan tidak diunduh: isi dirumuskan Tim penyusun soal Tera (tidak ada klaim "menurut buku").
- Kartu mengikuti kartu "Ingat dulu" Persiapan TKA AC-18/19/23 yang lolos tiga ronde pemeriksa buta (±97% soal bank dapat dijawab dari kartu).

## Materi
- `docs/materi-tera/m_mat6_pecahan.py` → 13 kartu + rangkuman; 11 "Cek pemahamanmu" (kunci A3/B2/C3/D3 dari `_POS`). Angka dihitung ulang di `soal/mat6_pecahan_cek.py` (Fraction), semua OK.
- Pemeriksa otomatis: GAGAL 0; TEGUR 1 (hero belum gambar AI; hook memakai gambar SVG batang pecahan). Hero AI belum: perlu dibuat pemilik di Dreamina.

## Soal
- 8 butir lama (tanpa pembahasan): kunci dihitung ulang, benar semua, `kunci_ditinjau` = true.
- 32 butir ditambah: SALINAN butir Misi AC-18/19/23 (aktif + kunci_ditinjau, lolos pemeriksa) tanpa topik_id, karena pemicu DB melarang butir ber-topik_id ditautkan ke grup. Skrip `scripts/tag-soal-mat6-pecahan.mjs` (idempoten). Total 40 butir aktif.
- Tidak ada putaran buta baru (butir sudah diperiksa saat dibuat sebagai Misi). Butir bertafsir/klaim ("Rian mengklaim…") ikut daftar tinjau guru.
- Daftar ID: `soal/mat6_pecahan_ids.json` (ID sumber Misi).

## Belum
- Hero AI; uji layar HP 375 px; tinjau guru.
