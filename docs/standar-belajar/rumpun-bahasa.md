# Modul rumpun: mapel bahasa dan bacaan (Bahasa Indonesia; dapat dipakai Bahasa Inggris dan bahasa asing dengan penyesuaian)

Lapis 2 dari standar Belajar. Melengkapi **inti umum** di `docs/standar-materi-belajar.md`; tidak menggantikannya. Dibaca bersama inti, lalu resep topiknya (`docs/standar-belajar/resep/`). Dirumuskan dari pilot kedua Bahasa Indonesia 9 (10 Des 2026, `docs/materi-tera/audit/bin9_ide-pokok.md`).

Ciri rumpun: jawaban **tidak dapat dihitung**; kebenaran kunci bergantung pada **bacaan** dan tafsir. Karena itu: (1) bacaan wajib ikut di soal, (2) kunci harus bisa dibuktikan dengan kutipan, (3) pemeriksa independen bertumpu pada penalaran manusia/agen, bukan kode.

## B1. Bacaan ikut di soal (stimulus)
- Setiap soal berbasis bacaan memuat teksnya di dalam butir: `Bacalah teks berikut!` + teks + baris `[pertanyaan]` + pertanyaan. Penanda `[pertanyaan]` dipisah oleh tampilan (`lib/belajar/teks-soal.ts`). Soal yang merujuk "Teks 1/2" tanpa teksnya **tidak boleh tayang** (8 soal PtLSV-BIN lama ditarik karena ini).
- Satu bacaan satu soal (butir mandiri) di bank Belajar. Bacaan yang dipakai beberapa soal diulang pada tiap butir, supaya soal tetap berdiri sendiri saat diacak.
- Di kartu materi, soal "Coba jawab" membawa bacaannya di dalam `.mc-tanya` (pembantu `coba_teks`), sehingga catatan belajar menyimpan teks bersama jawaban.
- Panjang bacaan: 3–6 kalimat untuk SMP; tambah bila jenjang naik.
- Bacaan **buatan sendiri** (label `Sora (Bank Soal)`) kecuali dipakai ulang dari sumber resmi; dilarang menyalin teks buku. Isi tidak memuat fakta yang harus diverifikasi (pakai tempat dan tokoh rekaan), kecuali fakta umum yang pasti benar.

## B2. Kunci dari bukti, bukan dari selera
- Tiap kunci harus dapat ditunjuk ke **kalimat bukti** di bacaan (atau ke kaidah yang diajarkan, mis. ciri ajakan). Tulis bukti itu di pembahasan.
- Pengecoh dirancang sebagai miskonsepsi yang bermakna, bukan sekadar "tidak ada di teks":
  - **detail dikira ide pokok / simpulan** (benar di teks tetapi sempit);
  - **berlebihan** ("semua", "selalu", "pasti"; teks hanya menyebut sebagian);
  - **ide paragraf lain** (benar untuk paragraf yang lain);
  - **terbalik atau tertukar** (urutan atau pelaku dibalik);
  - **tema dikira amanat**, **topik dikira ide pokok**, **tujuan dikira pesan**.
- Pengecoh yang sepenuhnya di luar topik hanya boleh satu per soal. Pemeriksa pilot melaporkan banyak pengecoh terlalu mudah dibuang; itu kelemahan yang harus dikurangi, bukan dibiarkan.
- Hindari kunci yang menyalin kalimat teks apa adanya (soal hanya menguji pencocokan kata). **Parafrasekan** kunci.
- Hindari rumusan negatif ("manakah yang bukan…") dan rumusan berlapis ("topik, bukan ide pokok"): di pilot, rumusan berlapis membuat satu pemeriksa memilih jawaban berbeda.

## B3. Pemeriksa kunci independen untuk bacaan (melengkapi 2.3)
Prosedur yang dipakai pilot dan dianggap baku:
1. Bangun berkas soal **tanpa kunci**, dengan urutan pilihan diacak dan teks soal utuh. Kunci disimpan di berkas lain.
2. Dua pemeriksa buta, **model berbeda** (mis. Sonnet dan Opus), masing-masing mengerjakan seluruh soal dari berkas itu saja, dilarang membuka berkas lain. Keluaran: jawaban, status JELAS/AMBIGU, kutipan bukti, catatan pengecoh.
3. Bandingkan dengan kunci. Selisih apa pun: telaah rumusannya dulu (biasanya soal berbelit), baru kuncinya. Bila kedua pemeriksa cocok dengan kunci dan tidak ada AMBIGU, soal lulus.
4. Perbaiki rumusan yang ditandai (istilah meleset, kalimat berulang), lalu **catat bahwa perbaikan itu belum diperiksa ulang** bila tidak dijalankan lagi.
5. Soal yang kuncinya tidak bisa dibuktikan dari bacaan tidak diaktifkan, atau diberi status `draf`.
Hasil putaran dicatat di dokumen audit topik. Ingat: kecocokan dua agen belum berarti benar mutlak bila soal bertafsir (puisi, amanat); soal bertafsir diberi tinjauan guru bila ada.

## B4. Sebaran kunci
Sebarkan kunci rata (A, B, C, D sama banyak) dengan urutan acak deterministik (`random.seed`). Dalam kartu materi pakai pengurutan sasaran per soal (`_POS` di `m_bin9_ide_pokok.py`) agar tidak ada huruf yang kosong. Periksa hasil jadi (`HTML`/DB), bukan hanya data sumber.

## B5. Kartu materi: bentuk khas
- Satu kartu satu konsep; urutan: **pembuka konteks nyata** (teks di sekitar kita) → konsep dengan tabel pembeda → cara menemukan → Coba jawab berbacaan.
- Tabel pembeda dua konsep yang sering tertukar (topik/ide pokok, tema/amanat) dengan kolom "Cakupan" dan "Bentuk". Di HP tabel tampil bertumpuk; boleh, tetapi baris pembanding perlu singkat.
- Kartu memuat baris **Rujukan** kecil: buku dan bab yang menjadi dasar, serta penegasan bagian yang dirumuskan Tim penyusun (bukan istilah buku). Jangan mengaku "menurut buku" untuk istilah yang tidak ada di buku.
- Tidak perlu foto bila teks nyata (pengumuman, brosur, label) sudah memberi konteks; foto 1.4b dipakai bila benar-benar menambah pemahaman.
- Judul topik TKA bisa sangat panjang: pastikan CSS memecah kata (`overflow-wrap:anywhere` pada h1).

## B6. Cakupan dan rujukan
- Audit cakupan: indikator kisi-kisi → konsep di buku (cari dengan grep istilah pada teks hasil ekstraksi) → soal yang ada → kebutuhan kartu dan soal. Catat istilah yang **tidak** diajarkan buku; itu risiko "soal menguji hal yang tidak dibimbing".
- Buku Siswa Merdeka tiap kelas hanya memuat sebagian konsep; konsep dasar (mis. ide pokok) bisa ada di kelas lebih rendah. Periksa kelas di bawahnya sebelum menyimpulkan "tidak ada".
- Unduh buku: lihat registri `BS-MRD-BIN` (alamat yang bekerja dan yang mati). Izin unduh per berkas.
- Soal Simulasi/TKA tidak berlabel indikator. Pemetaannya berdasarkan kalimat pertanyaan dan harus dikonfirmasi per soal; soal Simulasi yang dipakai ulang tetap melewati pemeriksa buta sebelum aktif.

## B7. Yang belum diputuskan
- Soal pilihan ganda kompleks (benar/salah per pernyataan, pilih semua) yang banyak di TKA belum punya bentuk kartu di Belajar; pilot memakai pilihan ganda tunggal.
- Bahasa Inggris dan bahasa asing: belum diuji; kemungkinan butuh aturan tambahan (kosakata, tata bahasa, audio).
