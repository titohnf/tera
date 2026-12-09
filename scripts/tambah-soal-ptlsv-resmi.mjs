/**
 * Soal PtLSV dari buku resmi pemerintah (hanya yang berdiri tanpa gambar), masuk bank topik
 * "Pertidaksamaan Linear Satu Variabel" kelas 9 (group efb753a8…), status aktif.
 *
 * Sumber: BS = Buku Siswa Matematika SMP/MTs Kelas VII Semester 1 (K13 edisi revisi 2017, Kemdikbud), Bab 4;
 *         MOD = Modul 4 Persamaan dan Pertidaksamaan Linear (Ditsmp Kemendikdasmen).
 * Kunci DIHITUNG ULANG (bukan disalin dari buku). Dry-run bila tanpa --tulis. Aman dijalankan ulang: lewati prompt yang sudah ada.
 * Jalankan: node --env-file=.env.local scripts/tambah-soal-ptlsv-resmi.mjs [--tulis]
 */
import { createClient } from '@supabase/supabase-js'
const db = createClient(process.env.NEXT_PUBLIC_SUPABASE_URL, process.env.SUPABASE_SERVICE_ROLE_KEY)
const GROUP = 'efb753a8-bd41-4ff1-a196-5528b4de97ef'
const PEMBUAT = '28341341-d9d2-403c-9c1a-808bdff889e8'
const tulis = process.argv.includes('--tulis')

// [sumber, prompt, [pilihan...], indeks benar, pembahasan]
const S = [
  ['BS Uji Kompetensi 4 no. 14', 'Di antara nilai berikut yang merupakan salah satu selesaian dari pertidaksamaan 3 − 2y < 7 adalah ...', ['−6', '−3', '−2', '−1'], 3, 'Selesaikan: 3 − 2y < 7, jadi −2y < 4. Bagi −2 (negatif, tanda berbalik): y > −2. Dari pilihan, hanya −1 yang lebih besar dari −2.'],
  ['BS Uji Kompetensi 4 no. 17', 'Himpunan selesaian dari pertidaksamaan 2x − 1 ≤ 11 adalah ...', ['x ≤ 5', 'x ≤ 6', 'x < 5', 'x < 6'], 1, 'Tambah 1: 2x ≤ 12. Bagi 2 (positif): x ≤ 6.'],
  ['MOD Latihan 4.2 no. 2d', 'Dua kali suatu bilangan x lebih besar daripada bilangan tersebut dikurangi 21. Pertidaksamaan yang sesuai adalah ...', ['2x > x − 21', '2x < x − 21', '2x > 21 − x', 'x + 2 > x − 21'], 0, '“Dua kali bilangan” ditulis 2x. “Lebih besar daripada” memakai tanda >. “Bilangan itu dikurangi 21” ditulis x − 21. Jadi 2x > x − 21.'],
  ['BS Latihan 4.3 no. 4', 'Manakah pertidaksamaan berikut yang salah satu selesaiannya adalah −5?', ['x + 12 > 7', '1 − 2k ≤ −9', 'a ÷ 2,5 ≥ −3', 'Tidak ada yang memenuhi'], 2, 'Uji −5. (a) −5 + 12 = 7, dan 7 > 7 salah. (b) 1 − 2(−5) = 11, dan 11 ≤ −9 salah. (c) −5 ÷ 2,5 = −2, dan −2 ≥ −3 benar. Jadi (c).'],
  ['MOD Tes Akhir no. 7', 'Penyelesaian dari (7x − 3) + (−4x − 6) < 12 adalah ...', ['x > 7', 'x < 7', 'x < −7', 'x > −7'], 1, 'Sederhanakan ruas kiri: 3x − 9 < 12. Tambah 9: 3x < 21. Bagi 3: x < 7.'],
  ['MOD Tes Akhir no. 8', 'Jika −(3y − 2) ≥ 4(y + 4), maka ...', ['y ≤ 2', 'y ≤ −2', 'y ≥ −2', 'y ≥ 2'], 1, 'Buka kurung: −3y + 2 ≥ 4y + 16. Kumpulkan: −7y ≥ 14. Bagi −7 (negatif, tanda berbalik): y ≤ −2.'],
  ['MOD Tes Akhir no. 9', 'Penyelesaian dari 8x − (5x − 4) > −5 adalah ...', ['x > 3', 'x < 3', 'x > −3', 'x < −3'], 2, 'Buka kurung: 8x − 5x + 4 > −5, jadi 3x + 4 > −5. Kurangi 4: 3x > −9. Bagi 3: x > −3.'],
  ['BS Uji Kompetensi 4 uraian no. 9a', 'Penyelesaian dari 2x − 6 ≥ 8x + 5 adalah ...', ['x ≤ −1 5/6', 'x ≥ −1 5/6', 'x ≤ 1 5/6', 'x ≥ 1 5/6'], 0, 'Kurangi 8x dan tambah 6: −6x ≥ 11. Bagi −6 (negatif, tanda berbalik): x ≤ −11/6 = −1 5/6.'],
  ['BS Uji Kompetensi 4 uraian no. 9b', 'Penyelesaian dari ½x + 5 > 15 adalah ...', ['x > 20', 'x < 20', 'x > 5', 'x > 10'], 0, 'Kurangi 5: ½x > 10. Kalikan 2 (positif): x > 20.'],
  ['MOD Tes Akhir no. 10', 'Himpunan penyelesaian dari 3 − 6x ≥ 13 − x, untuk x anggota bilangan bulat, adalah ...', ['{…, −5, −4, −3}', '{−3, −2, −1, 0, …}', '{…, −5, −4, −3, −2}', '{−2, −1, 0, 1, …}'], 2, 'Kumpulkan: 3 − 13 ≥ 6x − x, jadi −10 ≥ 5x, yaitu x ≤ −2. Bilangan bulat yang memenuhi: …, −4, −3, −2 (−2 ikut karena ≤).'],
  ['BS Latihan 4.4 no. 5', 'Himpunan penyelesaian dari 6 < 2 − 4x < 10 untuk x bilangan bulat adalah ...', ['{−2, −1}', '{−1}', '{ } (tidak ada bilangan bulat yang memenuhi)', '{−2}'], 2, 'Kurangi 2: 4 < −4x < 8. Bagi −4 (negatif): tanda berbalik dan urutan tertukar, sehingga −1 > x > −2, yaitu −2 < x < −1. Tidak ada bilangan bulat di antara −2 dan −1, jadi himpunannya kosong.'],
  ['MOD Latihan 4.2 no. 3', 'Panjang suatu persegi panjang 4 cm lebih dari lebarnya, dan kelilingnya tidak lebih dari 48 cm. Jika lebarnya x cm, batas-batas nilai x adalah ...', ['0 < x ≤ 10', 'x ≤ 10', '0 < x ≤ 20', 'x ≥ 10'], 0, 'Panjang = x + 4. Keliling = 2(x + (x + 4)) = 4x + 8 ≤ 48, jadi x ≤ 10. Lebar harus positif, jadi x > 0. Batasnya 0 < x ≤ 10.'],
  ['MOD Pilihan Ganda no. 4', 'Alif memiliki uang Rp475.000,00. Ia membeli b buku seharga Rp3.000,00 per buku dan ingin menabung paling sedikit Rp275.000,00. Pertidaksamaan yang sesuai adalah ...', ['3.000b + 275.000 ≤ 475.000', '475.000 − 3.000b ≤ 275.000', '475.000 − 3.000b ≥ 275.000', '275.000 − 3.000b ≤ 475.000'], 2, 'Sisa uang = 475.000 − 3.000b. Sisa itu harus paling sedikit 275.000, jadi 475.000 − 3.000b ≥ 275.000.'],
  ['BS Uji Kompetensi 4 no. 19', 'Andri mendapat gaji Rp18.000.000, Rp23.000.000, Rp15.000.000, Rp22.000.000, dan Rp28.000.000 pada lima bulan pertama. Agar rata-rata gaji 6 bulan tidak kurang dari Rp21.000.000, gaji minimal bulan keenam adalah ...', ['Rp18.000.000', 'Rp20.000.000', 'Rp21.000.000', 'Rp24.000.000'], 1, 'Jumlah lima bulan = 106 juta. Model: (106 + x) ÷ 6 ≥ 21, jadi 106 + x ≥ 126 dan x ≥ 20. Gaji minimal Rp20.000.000.'],
  ['BS Uji Kompetensi 4 no. 20', 'Kelas membuka stan jus seharga Rp5.000,00 per gelas. Biaya pembuatan stan Rp80.000,00. Keuntungan = pendapatan − biaya stan. Jumlah minimal gelas yang harus terjual agar keuntungan Rp300.000,00 adalah ... gelas.', ['4', '44', '60', '76'], 3, 'Keuntungan: 5.000n − 80.000 ≥ 300.000. Tambah 80.000: 5.000n ≥ 380.000. Bagi 5.000: n ≥ 76. Minimal 76 gelas.'],
  ['BS Latihan 4.4 no. 8', 'Kamu memiliki Rp180.000,00 untuk membeli jeruk seharga Rp15.000,00 per kilogram. Pertidaksamaan dan banyak jeruk paling banyak yang dapat dibeli adalah ...', ['15.000j ≤ 180.000; 12 kg', '15.000j ≥ 180.000; 12 kg', '15.000j ≤ 180.000; 15 kg', '180.000j ≤ 15.000; 12 kg'], 0, 'Biaya 15.000j tidak boleh melebihi uang: 15.000j ≤ 180.000, jadi j ≤ 12. Paling banyak 12 kg.'],
  ['BS Latihan 4.4 no. 3a', 'Tanah berbentuk persegi panjang berukuran panjang 20 m dan lebar (6y − 1) m. Luas tanah tidak kurang dari 100 m². Lebar tanah minimal adalah ...', ['1 m', '5 m', '6 m', '20 m'], 1, 'Luas: 20(6y − 1) ≥ 100, jadi 6y − 1 ≥ 5. Lebar = 6y − 1, sehingga lebar minimal 5 m (saat y = 1).'],
  ['BS Latihan 4.4 no. 3b', 'Tanah seluas minimal 100 m² akan dibangun seluruhnya. Biaya membangun 1 m² adalah Rp2.000.000,00. Biaya minimal yang harus disediakan adalah ...', ['Rp100.000.000,00', 'Rp200.000.000,00', 'Rp2.000.000.000,00', 'Rp20.000.000,00'], 1, 'Luas minimal 100 m². Biaya minimal = 100 × Rp2.000.000 = Rp200.000.000.'],
  ['BS Uji Kompetensi 4 uraian no. 7a', 'Tanah berbentuk persegi panjang berukuran panjang 30 m dan lebar (2y + 1) m. Luas tanah tidak lebih dari 150 m². Lebar tanah yang paling besar adalah ...', ['2 m', '5 m', '60 m', '150 m'], 1, 'Luas: 30(2y + 1) ≤ 150, jadi 2y + 1 ≤ 5. Lebar = 2y + 1, sehingga lebar paling besar 5 m. (Nilai y paling besar adalah 2, tetapi yang ditanya lebar.)'],
  ['BS Latihan 4.4 no. 4', 'Seekor paus telah makan 150 kg ikan hari ini dan perlu paling sedikit 280 kg per hari. Satu timba memuat 30 kg ikan. Banyak timba paling sedikit yang masih harus diberikan adalah ...', ['4', '5', '9', '130'], 1, 'Model: 150 + 30t ≥ 280, jadi 30t ≥ 130 dan t ≥ 4,33. Timba harus bulat, jadi paling sedikit 5 timba.'],
  ['BS Latihan 4.4 no. 6a', 'Mobil box dapat mengangkut tidak lebih dari 2.000 kg. Berat sopir dan kernet 150 kg, dan tiap kotak 50 kg. Paling banyak kotak yang dapat diangkut sekali jalan adalah ...', ['37', '38', '40', '41'], 0, 'Model: 150 + 50k ≤ 2.000, jadi 50k ≤ 1.850 dan k ≤ 37. Paling banyak 37 kotak.'],
  ['BS Latihan 4.4 no. 6b', 'Mobil box (sekali jalan paling banyak 37 kotak) akan mengangkut 350 kotak. Paling sedikit berapa kali pengangkutan agar semua kotak terangkut?', ['9', '10', '11', '37'], 1, '350 ÷ 37 = 9,46. Pengangkutan harus bulat dan semua kotak harus terangkut, jadi dibulatkan ke atas menjadi 10 kali.'],
  ['BS Uji Kompetensi 4 uraian no. 8a', 'Mobil box berdaya angkut maksimal 1 ton. Berat sopir 50 kg dan tiap kotak 25 kg. Paling banyak kotak yang dapat diangkut sekali jalan adalah ...', ['38', '39', '40', '42'], 0, '1 ton = 1.000 kg. Model: 50 + 25k ≤ 1.000, jadi 25k ≤ 950 dan k ≤ 38. Paling banyak 38 kotak.'],
  ['BS Uji Kompetensi 4 uraian no. 8b', 'Mobil box (sekali jalan paling banyak 38 kotak) akan mengangkut 1.994 kotak. Paling sedikit berapa kali pengangkutan agar semua kotak terangkut?', ['52', '53', '54', '1.994'], 1, '1.994 ÷ 38 = 52,47. Dibulatkan ke atas, paling sedikit 53 kali.'],
  ['MOD Uraian no. 5', 'Pak Fredy (60 kg) dan Pak Franky (55 kg) mengangkut kotak seberat 20 kg per kotak dengan truk yang tidak boleh mengangkut lebih dari 800 kg. Banyak kotak maksimal yang dapat diangkut adalah ...', ['33', '34', '35', '40'], 1, 'Model: 60 + 55 + 20k ≤ 800, jadi 20k ≤ 685 dan k ≤ 34,25. Kotak harus bulat, jadi paling banyak 34.'],
  ['BS Uji Kompetensi 4 uraian no. 14', 'Panjang diagonal belah ketupat adalah (3x − 2) cm dan (x + 14) cm. Jika diagonal pertama lebih panjang daripada diagonal kedua, nilai x memenuhi ...', ['x > 8', 'x < 8', 'x > 16', 'x > 6'], 0, 'Model: 3x − 2 > x + 14. Kurangi x: 2x − 2 > 14. Tambah 2: 2x > 16. Bagi 2: x > 8.'],
]

const { data: ada } = await db.from('question_bank_items').select('prompt').in('prompt', S.map(s => s[1]))
const sudah = new Set((ada ?? []).map(a => a.prompt))
let n = 0
const t0 = Date.now()
for (const [sumber, prompt, pil, benar, bahas] of S) {
  if (sudah.has(prompt)) { console.log('lewati (sudah ada):', prompt.slice(0, 50)); continue }
  if (new Set(pil).size !== pil.length) throw new Error('pilihan kembar: ' + prompt)
  console.log(tulis ? 'tulis' : 'dry', '|', sumber, '|', prompt.slice(0, 60))
  if (!tulis) continue
  const { data: it, error } = await db.from('question_bank_items').insert({
    created_by: PEMBUAT, type: 'mcq_single', prompt, options: { choices: pil }, correct_answer: pil[benar], weight: 1,
    explanation: `${bahas} [Sumber soal: ${sumber}, ${sumber.startsWith('MOD') ? 'Modul 4 Ditsmp Kemendikdasmen' : 'Buku Siswa Matematika VII Smt 1 K13 rev. 2017, Kemdikbud'}. Kunci dihitung ulang.]`,
    status_verifikasi: 'aktif', sumber_pembuatan: 'manual', is_public: false,
    created_at: new Date(t0 + n * 1000).toISOString(),
  }).select('id').single()
  if (error) throw error
  const { error: e2 } = await db.from('question_curriculum_tags').insert({ question_bank_item_id: it.id, group_id: GROUP })
  if (e2) throw e2
  n++
}
console.log(tulis ? `Selesai: ${n} soal ditambahkan.` : 'Dry-run selesai (tambahkan --tulis).')
