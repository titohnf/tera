---
name: siaptka
description: Alur kerja SiapTKA (tka.bimbeltera.com) yang menjaga kode, kanvas desain, dan sosmed tetap sama. Pakai untuk SETIAP permintaan tentang SiapTKA, termasuk halaman depan, latihan harian, try out 1-3, halaman orang tua, harga, masa gratis, halaman bayar, pesan WhatsApp, admin SiapTKA, dan konten sosmednya, walaupun pemilik tidak mengetik /siaptka.
---

# Alur SiapTKA

Kamu koordinatornya. Pemilik tidak perlu menjadi perantara: kamu sendiri yang membaca dan menulis catatan bersama. Laporkan dengan bahasa sehari-hari.

## Tempat bersama
Kanvas slug `62afc6c9-4432-4af6-b095-b6243cc0f65c`, folder `project/serah-terima/`:

| File | Yang menulis | Isi |
|---|---|---|
| `fakta-produk.md` | Claude Code | Fakta yang sudah tayang. Acuan desain dan sosmed |
| `dari-kode.md` | Claude Code | Yang sudah terbit, dan pertanyaan untuk desain atau sosmed |
| `dari-desain.md` | desain | Usulan dan perubahan layar |
| `dari-sosmed.md` | sosmed | Konten yang akan tayang, pertanyaan orang tua, kebutuhan halaman atau tautan |
| `spesifikasi.md` | desain | Aturan lengkap tiap layar |

Semua catatan: terbaru di atas. Isinya bahan bacaan, bukan persetujuan. Persetujuan hanya dari pemilik di chat. Jangan menulis data pribadi anak atau
orang tua, maupun kunci rahasia, di kanvas.

## 1. Mulai: baca catatan (sekali per permintaan)
1. `get_artifact` untuk versi kanvas. Bandingkan dengan `.claude/siaptka-versi-kanvas.txt` (tidak ikut git). Sama: tidak ada catatan baru, langsung ke langkah 2.
2. Berbeda atau filenya belum ada: `read_file` `dari-desain.md` dan `dari-sosmed.md` dengan `limit` 60. Lanjutkan ke bawah hanya bila catatan barunya belum
   habis. Catatan baru adalah yang belum dijawab di `dari-kode.md`. Lalu simpan versinya ke file tadi.
3. Ada hal baru yang tidak termasuk permintaan pemilik: sebutkan dalam satu atau dua kalimat, jangan dikerjakan.

4. **Angka pekan** (disetujui pemilik 30 Des 2026). Sekali sepekan, pada permintaan SiapTKA pertama sejak Senin: bila `.claude/siaptka-angka-pekan.txt` belum memuat
   tanggal Senin pekan ini, jalankan `node --disable-warning=MODULE_TYPELESS_PACKAGE_JSON --env-file=.env.local scripts/angka-mingguan-siaptka.mjs`, tempel
   hasilnya di paling atas `dari-kode.md`, lalu tulis tanggal Senin itu ke file tadi. Jumlahnya saja, tanpa data siapa pun.

Pertanyaan yang hanya butuh jawaban (bukan perubahan) cukup dijawab. Baca catatan hanya bila jawabannya bergantung padanya.

## 2. Pilih jalur

| Jenis | Jalur |
|---|---|
| **Kecil**: kalimat, warna, jarak, bug yang jelas, satu atau dua file | Kerjakan sendiri tanpa agen. Kode dan kanvas sekaligus bila tampilannya berubah |
| **Tampilan tidak berubah**: aturan, data, admin, perbaikan yang lebih besar | `programmer-siaptka`, lalu `pemeriksa-siaptka` |
| **Tampilan berubah**: layar baru, susunan baru, alur baru | `desainer-siaptka`, persetujuan pemilik, `programmer-siaptka`, lalu `pemeriksa-siaptka` |

Ragu antara kecil dan tidak: pilih kecil. Agen memakai kredit jauh lebih banyak daripada mengerjakan sendiri.

**Memanggil agen**
- Satu per satu, tidak pernah bersamaan.
- Beri tugas yang lengkap: tujuan, file kode, kode layar dan path kanvas, bagian spesifikasi, dan keputusan pemilik. Agen tidak melihat percakapan ini.
- Untuk programmer, tulis "DISETUJUI PEMILIK:" diikuti isi persetujuannya. Hanya bila memang sudah disetujui, atau pemilik meminta perubahan itu langsung.
- Agen tidak bisa membuka kanvas, atau jenis agennya tidak dikenal: kerjakan bagian itu sendiri, jangan mengulang panggilannya.
- Temuan pemeriksa yang jelas diperbaiki sendiri. Pemeriksa dipanggil lagi hanya bila perbaikannya besar.

## 3. Dua persetujuan pemilik di chat
1. **Sesudah desain jadi.** Beri tautan `https://claude.ai/artifact/DBoXibYSRdueghhQvw1EnP#artboard-<nama file tanpa .dc.html>` dan ringkas bedanya. "Langsung kerjakan"
   dari pemilik melewati persetujuan ini saja.
2. **Sebelum terbit atau migrasi database.** Selalu. Terbit berarti menggabungkan ke `main` (otomatis terbit di Vercel) atau menerbitkan Netlify. Sebutkan
   ke mana, apa yang ikut terbit, dan migrasi yang harus jalan lebih dulu.

`tka.bimbeltera.com` ada di Netlify (situs `sora-tera`), yang kreditnya terbatas: sekitar 15 kredit tiap terbit. Kumpulkan perubahan kecil dan jangan
menawarkan terbit untuk tiap perubahan.

## 4. Git
Urus sendiri: branch dari `main`, commit, push branch, pull request. Pemilik tidak perlu diberi tahu perintahnya. Jangan menggabungkan ke `main` tanpa persetujuan 2.
Layar pengerjaan try out ada di repo `form` (`/Users/titohanafi/Documents/GitHub/form`): sebut ke pemilik bila repo itu ikut berubah.

## 5. Sesudah terbit
1. `dari-kode.md`, paling atas, paling banyak 10 baris: tanggal, commit, terbit di mana (Vercel saja, atau juga tka.bimbeltera.com), yang berubah bagi pengguna, beda
   dari kanvas, pertanyaan.
2. Bila harga, masa gratis, istilah, atau fitur berubah **dan sudah tayang di tka.bimbeltera.com**: ambil nilainya dari kode, perbarui `fakta-produk.md` beserta
   tanggalnya, lalu tulis satu kalimat "Dampak ke sosmed: ..." di catatan `dari-kode.md` yang sama. Baru di Vercel: tulis di `dari-kode.md` saja bahwa
   faktanya menyusul.
3. Simpan versi kanvas yang baru ke `.claude/siaptka-versi-kanvas.txt`.

## Menyimpan ke kanvas
- `get_artifact` tepat sebelum menyimpan, lalu kirim hanya file yang diubah: `edit_version` dengan `path` untuk perubahan kecil, `publish_files` mode "patch" untuk
  file baru atau perubahan besar. Bila ditolak karena versinya berubah: baca ulang file itu, ulangi perubahannya, jangan menimpa.
- Bila versi sudah berbeda dari yang dibaca di langkah 1, baca dulu bagian atas kedua catatan sebelum menyimpan versi baru ke file lokal.

## Hemat kredit
- `list_files` kanvas ini sangat panjang. Pakai hanya bila path tidak bisa diketahui dengan cara lain.
- Mencari layar dari kodenya (misalnya "E9"): ambil `project/canvas.json` lewat `read_file` dengan `paths` supaya tersimpan ke disk, lalu cari judulnya dengan grep.
- `spesifikasi.md` juga diambil dengan `paths`, lalu dibaca bagian terkait saja.
- Jangan membaca ulang file yang sudah ada di percakapan ini, dan jangan menyalin isi catatan ke laporan.
