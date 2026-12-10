# Rancangan pencatatan uji siswa (syarat 2 dewan final, draf 10 Des 2026)

Tujuan: membuktikan bahwa alur materi → soal → hasil membuat siswa **paham**, bukan sekadar kunci benar. Dipakai untuk memutuskan apakah kontrak kartu Matematika (`docs/standar-belajar/kontrak-kartu-matematika.md`) naik dari v0.1 ke v1.0.

## 1. Pertanyaan yang harus terjawab
| # | Pertanyaan | Ukuran | Sumber |
|---|---|---|---|
| P1 | Berapa banyak kartu yang dibaca sebelum siswa pindah ke soal? | kartu terakhir dibaca / total kartu | **belum dicatat** (celah 1) + pengamat |
| P2 | Kartu mana yang membuat siswa salah atau berhenti? | persen salah per kartu "Cek pemahamanmu"; kartu tempat siswa berhenti | tabel `jawaban_coba` (sudah ada) + pengamat |
| P3 | Apakah nilai naik dari putaran 1 ke putaran 2? | selisih persen putaran | `practice_sessions`, `practice_answers` |
| P4 | Apakah siswa paham soal jenis baru? | benar/salah soal transfer (tidak ada di kartu) | lembar uji bagian C |
| P5 | Apakah siswa bisa menjelaskan sendiri (tanpa pilihan ganda)? | skor rubrik 0-2 per pertanyaan lisan | lembar uji bagian D |
| P6 | Apakah halaman hasil dan tombol dimengerti? | tindakan pertama setelah hasil; apakah paham "Lihat Kunci" mengunci | pengamat |
| P7 | Apakah panjang 14 + 8 kartu terasa terlalu panjang? | waktu per kartu; kelelahan terlihat; "boleh lewat Lanjutan?" | pengamat, stopwatch |

## 2. Yang sudah tercatat otomatis (tanpa kode baru)
- `jawaban_coba` (migrasi 275): tiap jawaban "Cek pemahamanmu" per kartu, benar/salah, waktu.
- `practice_sessions` / `practice_answers`: tiap paket dan putaran, tiap jawaban, `answered_at`, `started_at`, `finished_at`.
- Kueri siap pakai: `docs/uji-siswa/kueri-pencatatan.sql` (hanya membaca).

## 3. Celah pencatatan
1. **Kartu terakhir dibaca / waktu per kartu tidak tersimpan.** Usul: tabel `materi_posisi (learner_id, group_id, kartu_indeks, jumlah_kartu, diperbarui)` diisi saat siswa berpindah kartu, mengikuti pola migrasi 275 (fungsi `security definer`, tanpa kebijakan tulis, kegagalan tak boleh sampai ke layar). **Belum dibuat.** Untuk uji kecil (5-10 siswa) tidak wajib: pengamat mencatat manual di lembar uji. Dibuat hanya bila uji diperluas ke kelas.
2. Tidak ada penanda "siswa membuka kartu Lanjutan atau tidak". Bagian dari celah 1.
3. Tidak ada rekaman "klik Lihat Kunci". Pengamat mencatat; secara data terlihat dari paket berikutnya yang terkunci.

Keputusan yang diminta dari pemilik: (a) cukup pengamat manual untuk uji pertama (rekomendasi), atau (b) tulis migrasi `materi_posisi` dulu.

## 4. Rancangan uji
- **Peserta:** 5-10 siswa Kelas 8-9 dari bimbel (sebaran: 2 kuat, 3 sedang, 2 lemah menurut tutor), yang **belum** mempelajari topik ini. Tiap siswa 1 topik; usul 3 siswa Relasi dan Fungsi, 3 Pythagoras, 3 PtLSV bila cukup siswa.
- **Cara masuk:** akun/kode peserta bimbel biasa (lihat memori "siswa bimbel masuk dengan kode"); tidak perlu akun khusus. Satu siswa satu sesi 45-60 menit, ditemani pengamat (tutor atau pemilik), tanpa bantuan isi materi.
- **Persetujuan:** orang tua/wali diberi tahu (pesan singkat) bahwa ini uji aplikasi, data tidak dibagikan, nama diganti kode S1..S10 di laporan. Pemilik yang mengirim pesan.
- **Alur sesi:** (A) prates 3 soal → (B) membaca materi sambil berpikir keras → (C) paket soal putaran 1 → (D) wawancara 4 pertanyaan → (E) "Kerjakan Lagi" putaran 2 → (F) satu soal transfer + tanya hasil. Detail di `lembar-uji.md`.
- **Pengamat tidak menolong** kecuali siswa buntu lebih dari 2 menit (catat sebagai "buntu" lalu bantu secukupnya).

## 5. Kriteria keberhasilan (ditetapkan SEBELUM uji, jangan diubah sesudahnya)
| Ukuran | Lulus bila |
|---|---|
| Nilai putaran 1 | median ≥ 60% |
| Kenaikan putaran 1 → 2 | median naik ≥ 15 poin |
| Soal transfer (C) | ≥ 60% siswa benar |
| Rubrik lisan (D) | median ≥ 1,3 dari 2 |
| Kartu "Cek pemahamanmu" | tidak ada kartu dengan > 50% siswa salah (kartu itu dinilai ulang) |
| Panjang | ≥ 70% siswa membaca seluruh Inti (kartu 1-14) tanpa dihentikan; ≤ 2 dari 10 siswa menyebut "terlalu panjang" |
| Hasil | ≥ 80% siswa menyebut benar apa yang terjadi pada "Lihat Kunci" |
Dengan 5-10 siswa ini **indikasi**, bukan bukti statistik; yang dicari adalah masalah besar yang berulang pada ≥ 2 siswa.

## 6. Keputusan dari hasil
- Lulus semua → kontrak v1.0 untuk topik Matematika baru.
- Gagal di panjang → pangkas batas kartu (konsep 8, prosedur 12, terapan 12) dan jadikan Lanjutan opsional di daftar.
- Gagal di transfer/lisan → tambah kartu "contoh bertahap" dan soal transfer wajib ada di tiap paket.
- Gagal di hasil → tinjau mekanik Lihat Kunci dan tombol (catatan dewan).
- Kartu tertentu bermasalah → perbaiki kartu itu, bukan kontraknya.

## 7. Etika dan keamanan data
Nama siswa tidak masuk berkas repo. Lembar uji diisi di kertas atau berkas lokal di luar repo; hanya ringkasan anonim (S1..S10) yang disimpan di `docs/uji-siswa/hasil-<tanggal>.md`.
