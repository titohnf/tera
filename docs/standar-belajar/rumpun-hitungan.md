# Modul rumpun: mapel hitungan (Matematika, Fisika, Kimia)

Lapis 2 dari standar Belajar. Melengkapi **inti umum** di `docs/standar-materi-belajar.md`; tidak menggantikannya. Dibaca bersama inti, lalu resep topiknya (`docs/standar-belajar/resep/`). Dirumuskan dari pilot Matematika 9 PtLSV (10 Des 2026).

Ciri rumpun: jawaban bisa dihitung, jadi kunci bisa diuji dengan kode; pembahasan berupa langkah berurutan; tampilan memuat rumus dan gambar bangun/garis bilangan.

## H1. Pemeriksa kunci lapis kode (melengkapi 2.3)
- `scripts/periksa-kunci/kode-ptlsv.mjs` (+ `lib.mjs`): kondisi pada teks soal diuji pada ribuan nilai (grid) lalu dicocokkan dengan tiap pilihan; tidak menurunkan rumus. Syarat lulus: tepat satu pilihan benar dan itu kunci. `kode-coba-ptlsv.mjs` memeriksa kunci Coba jawab di materi.
- Aturan per soal ditulis di berkas kode per topik (awalan prompt → fungsi). Soal yang tak tercakup kode jatuh ke lapis penyelesai buta.
- Pustaka membaca bentuk KaTeX (`lepasTeX`). Jalankan ulang sesudah mengubah teks soal.
- Mapel hitungan lain (Fisika, Kimia) belum punya `kode-<mapel>.mjs`.

## H2. Penulisan rumus: KaTeX
Ekspresi aljabar di soal, pilihan, dan pembahasan ditulis dengan KaTeX (`$36x + 18 \le 36$`), bukan teks biasa: pada font tubuh "x" mirip "×" dan "l" mirip "1" (keputusan pemilik 10 Des 2026).
- Satuan (`20 m`, `5 g`) dan nominal rupiah tetap teks biasa. Pecahan `\frac{1}{2}`; desimal `2{,}5` (tanpa `{,}` KaTeX menambah spasi).
- Ubah **pilihan dan kunci bersama**, dan petakan juga `practice_answers.response` yang sudah ada (aturan umum 2.5 di inti).
- Alat: `scripts/katex-aljabar.py` (`konversi(teks)`): bungkus urutan token matematis yang memuat huruf variabel; melindungi URL, `[gambar: …]`, `[Sumber soal: …]`, `$…$` yang ada; satuan tak dianggap variabel. **Tinjau hasilnya** (cetak semua fragmen `$…$` dan sisa huruf tak terbungkus) sebelum menulis ke database.
- Materi HTML (kartu) memakai mesin render sendiri dan belum memakai KaTeX.

## H3. Pembahasan hitungan: bentuk di layar HP
Alat: `scripts/rapikan-pembahasan.py` (`rapikan(teks)`), dijalankan pada teks yang sudah ber-KaTeX. Aturannya:
1. **Satu kalimat satu baris.**
2. **Persamaan/pertidaksamaan (`$…$` berisi = < > ≤ ≥) satu baris sendiri**, terpisah dari teksnya. Rumus tanpa relasi tetap sebaris. Kata penghubung pendek ("jadi", "dan") menempel di depan rumusnya.
3. **Permisalan satu per baris**: "Misalkan lebar = l," / "maka panjang = l + 2" / "dan tinggi = l + 5." Bentuk "label = rumus" yang pendek (≤ 45 karakter) tetap sebaris dengan labelnya.
4. **Rantai persamaan** (label + ≥ 2 baris "= …") dalam satu blok `aligned` supaya tanda "=" rata.
5. **Langkah menyelesaikan pertidaksamaan** (≥ 2 baris rumus berurutan) dalam satu blok `aligned`: simbol relasi sejajar; nama operasi ("Bagi 5 (positif, tanda tetap)") di baris panah ↓ antar langkah, bukan di kolom kanan (meluber di HP). Hanya label berkata kerja operasi (Tambah, Kurangi, Bagi, Kalikan, Buka, Kumpulkan, Sederhanakan, Pindahkan) yang diserap; kalimat lain ("Gabungan:", "Karena …") tetap teks. Pecahan di blok memakai `\tfrac`.
6. **Tinjau di layar 375 px** (gate 4). Kasus yang gagal diparser (mis. rantai bercampur pertidaksamaan) diperbaiki manual; jangan menjalankan ulang skrip massal di atas soal yang sudah disunting manual (lewati id-nya).
Blok rumus tampil di tengah baris, teks rata kiri (bawaan KaTeX). Rumus sebaris panjang bisa terpotong di tengah pada layar sempit.

## H4. Strategi menjawab / jalan pintas (pelengkap)
Untuk mapel hafalan/bacaan (Sejarah, PPKn, Bahasa) diganti dengan *strategi menjawab* yang setara (mis. cara mencari kata kunci di bacaan, mengeliminasi pengecoh), atau dilewati.
Soal TKA dibatasi waktu, jadi materi melampirkan **jalan pintas** yang benar, setelah konsepnya diajarkan.
Aturan:
1. **Konsep dulu, trik sesudahnya.** Kartu trik berjudul "Jalan pintas: ..." dan ditaruh setelah kartu konsep yang mendasarinya.
2. **Benar secara matematis.** Setiap trik diperiksa: mengapa ia selalu benar, dan **kapan gagal**. Tulis syarat berlakunya dan satu contoh ketika trik tidak boleh dipakai. Trik yang hanya kebetulan benar pada beberapa soal tidak dimasukkan.
3. **Terbukti dari soal.** Tunjukkan trik itu pada soal nyata di paket (resmi/TKA), dengan perbandingan langkah panjang vs jalan pintas.
4. **Ada Coba jawab** yang melatih trik, dan bila mungkin satu Coba jawab jebakan ketika trik tidak berlaku.
5. Satu kartu satu trik, bahasa ringan ("Biar cepat…"). Bukan pengganti pembahasan: pembahasan soal tetap menjelaskan jalan penuh, dan boleh menambahkan baris "Jalan pintas: ...".
6. Trik adalah isi pedagogi buatan sendiri, bukan kutipan sumber. Tidak diberi label sumber resmi, dan diperiksa oleh penyusun dengan menghitung ulang pada contoh uji.
Contoh pada PtLSV: uji pilihan jawaban dengan substitusi nilai batas; tebak tanda dari kata kunci ("paling sedikit" = ≥, "kurang dari" = <); periksa kebenaran jawaban dengan satu nilai uji (mis. 0); bulatan penuh/kosong menentukan sama dengan atau tidak; pada pilihan garis bilangan, tentukan dulu titik batas, baru arah.
Hasil audit cakupan (1.5a) memuat kolom "ada trik?" untuk tiap jenis soal.


## H5. Visual khas hitungan
- Generator `docs/materi-tera/svg.py`: `garis_bilangan`, `timbangan`, `cermin_bilangan`, `langkah_aljabar`, `peta_simbol`, `alur`, `kisi`.
- Pilihan jawaban bergambar (mis. garis bilangan): dibuat sendiri sebagai PNG berukuran ramah HP (viewBox 300–340, angka besar, strip lebar tampil selebar kolom), bukan potongan PDF lebar. Bucket `quiz-uploads` menolak SVG: render ke PNG 4x. Gambar yang dipotong dari PDF diperiksa: tidak boleh memuat serpihan teks buku di tepinya.
- Gambar langkah aljabar: catatan panjang dibungkus, tinggi dihitung dinamis, batas tinggi 380 px.

## H6. Membangun materi
Jalankan dari akar repo: `PYTHONPATH=docs/materi-tera python3 docs/materi-tera/bangun.py <modul> <nama>` (jalur keluaran relatif; dari folder lain hasilnya tersasar). Lalu `node --env-file=.env.local scripts/impor-materi-tera.mjs <nama> --tulis`. Foto berlisensi: pembantu `foto()` di `svg.py` (standar 1.4b).
