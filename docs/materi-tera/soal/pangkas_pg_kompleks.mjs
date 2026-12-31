// 31 Des 2026: pilihan ganda kompleks "format TKA" buatan Tim Tera disamakan dengan Simulasi resmi SD: 3 pilihan, 2 benar.
// Salinan asli: asli_pg_kompleks_sebelum_31des2026.json. Tanpa argumen hanya memeriksa; dengan "tulis" menyimpan ke bank soal.
import { createClient } from '@supabase/supabase-js'
import { readFileSync } from 'node:fs'

const DIR = new URL('.', import.meta.url)
const asli = JSON.parse(readFileSync(new URL('asli_pg_kompleks_sebelum_31des2026.json', DIR)))

// [nomor urut di berkas asli, posisi pilihan yang dipertahankan, pembahasan baru]
const P = [
[0,[0,3,4],'Pada jajargenjang, sudut yang berhadapan sama besar dan dua sudut yang berdekatan jumlahnya 180°. Kedua diagonalnya umumnya tidak sama panjang (itu ciri persegi panjang).'],
[1,[1,2,3],'Balok memiliki 12 rusuk. Limas segi enam juga 12 rusuk (6 di alas dan 6 rusuk tegak). Limas segi empat hanya 8 rusuk.'],
[2,[3,4,5],'Belah ketupat dan persegi panjang masing-masing memiliki 2 sumbu simetri. Persegi memiliki 4.'],
[3,[1,2,3],'Persegi dan belah ketupat memiliki empat sisi sama panjang. Persegi panjang hanya sama panjang pada sisi yang berhadapan.'],
[4,[1,3,5],'Perkalian ketiga ukuran harus 24. 1 x 4 x 6 = 24 dan 2 x 3 x 4 = 24, sedangkan 3 x 3 x 3 = 27.'],
[5,[0,2,5],'Banyak bidang pada jaring-jaring sama dengan banyak sisi bangun ruangnya. Limas segi lima 5 + 1 = 6 sisi dan kubus 6 sisi. Limas segi empat hanya 5 sisi.'],
[6,[0,1,2],'2 kg = 2.000 g. 2,1 kg (2.100 g) dan 2.001 g lebih dari 2.000 g, sedangkan 2 kg sama dengan 2 kg, bukan lebih.'],
[7,[0,1,3],'3 melon = 15 jeruk, jadi 1 melon = 5 jeruk. 1 semangka = 2 melon = 10 jeruk, sehingga 2 semangka = 20 jeruk dan 1 melon lebih ringan daripada 1 semangka.'],
[8,[2,3,4],'2 liter = 2.000 cm3 = 2 dm3. 2 m3 = 2.000 liter, jauh lebih besar.'],
[9,[1,2,4],'Rata-rata 24 botol per hari. Rabu (30) dan Kamis (36) lebih dari 24. Senin tepat 24, sama dengan rata-rata, sehingga tidak lebih banyak.'],
[10,[0,1,3],'Rabu (30) lebih banyak dari Selasa (18): benar. Kamis (36) = 2 x Selasa (18): benar. Jumlah seluruhnya 24 + 18 + 30 + 36 + 12 = 120, bukan 100.'],
[11,[0,3,4],'Detik yang dicari harus kelipatan 6 sekaligus kelipatan 9, yaitu kelipatan 18: 18 dan 36. 30 hanya kelipatan 6.'],
[12,[0,4,6],'Banyak kursi tiap baris harus faktor dari 36, yaitu 12 dan 18. 24 bukan faktor dari 36.'],
[13,[0,2,4],'Bilangan habis dibagi 4 bila dua angka terakhirnya habis dibagi 4. 124 dan 316 memenuhi, sedangkan 518 menyisakan 2 pensil.'],
[14,[3,4,5],'36 habis dibagi 4 dan 9. 36 dibagi 8 menyisakan 4, jadi 8 kelompok tidak bisa.'],
[15,[0,3,4],'3/5 = 6/10 = 9/15 (pembilang dan penyebut dikali bilangan yang sama). 6/15 = 2/5, tidak sama dengan 3/5.'],
[16,[0,1,4],'3/4 = 6/8 = 9/12 (pembilang dan penyebut dikali 2 dan 3). 8/12 = 2/3, tidak sama dengan 3/4.'],
[17,[1,2,3],'Dengan penyebut 24: 1/2 = 12/24 dan 3/4 = 18/24. 5/8 = 15/24 dan 7/12 = 14/24 berada di antaranya, sedangkan 4/5 lebih besar dari 3/4.'],
[18,[0,2,3],'6 dari 16 bagian = 3/8 = 0,375 = 37,5%. 1/3 kira-kira 0,33, tidak sama.'],
[19,[1,2,3],'8/12 disederhanakan menjadi 2/3. 4/6 dan 6/9 juga sama dengan 2/3. 4/9 nilainya lebih kecil.'],
[20,[1,2,5],'9/12 = 3/4 = 6/8. 12/9 lebih dari satu, jadi bukan bagian kue yang terjual.'],
[21,[1,3,4],'0,65 dan 3/4 = 0,75 lebih besar dari 0,6. Kartu 0,6 sama besar, bukan lebih besar.'],
[22,[0,1,3],'3/4 = 75% = 6/8. 0,7 lebih kecil dari 0,75.'],
[23,[2,3,5],'Faktor persekutuan 24 dan 36 adalah 1, 2, 3, 4, 6, dan 12. Maka 6 dan 12 benar. 8 faktor dari 24 tetapi bukan faktor dari 36.'],
[24,[1,3,4],'Bilangan prima hanya punya dua faktor, yaitu 1 dan bilangan itu sendiri. 11 dan 23 prima, sedangkan 21 = 3 x 7.'],
[25,[0,1,4],'2 menghasilkan 10 dan 9 menghasilkan 22, keduanya genap. 8 menghasilkan 19, ganjil.'],
[26,[0,2,4],'3.200 + 2.150 = 5.350 dan 9.000 - 3.750 = 5.250, lebih dari 5.000. 1.250 x 4 = 5.000, sama dengan 5.000, jadi tidak lebih.'],
[27,[0,2,4],'(6 + 4) x 5 = 50 dan 6 + 4 x 5 = 6 + 20 = 26. 24 : 4 + 2 = 6 + 2 = 8, bukan 4.'],
[28,[0,1,4],'15 - 2/5 x 10 = 15 - 4 = 11 dan 2/3 x 18 + 4 = 12 + 4 = 16. 20 - 3/4 x 8 = 20 - 6 = 14, bukan 12.'],
[29,[0,1,5],'30 - 4/5 x 25 = 30 - 20 = 10 dan 4 + 3/2 x 4 = 4 + 6 = 10. 3/4 x 8 + 2 = 8.'],
[30,[1,3,4],'x - 3 = 6 memberi x = 9 dan 4 x x = 36 memberi x = 9. x : 3 = 2 memberi x = 6.'],
[31,[0,1,4],'Kelereng mula-mula ditambah 275 sama dengan 1.040: n + 275 = 1.040, sama maknanya dengan 1.040 − n = 275. n − 275 = 1.040 berarti kelerengnya berkurang.'],
[32,[0,2,3],'18 - 8 = 10 dan 18 + 12 = 30 benar. 18 : 3 = 6, bukan 5.'],
[33,[0,1,2],'3² + 4² = 9 + 16 = 25 dan √625 = 25. 10² : 5 = 100 : 5 = 20.'],
[34,[1,3,4],'36 = 6 x 6 dan 81 = 9 x 9. 48 tidak dapat ditulis sebagai bilangan bulat dikali dirinya sendiri.'],
[35,[1,2,3],'2 x 2 x 2 = 8 dan 4 x 4 x 4 = 64. 3 pangkat dua = 9, bukan 6.'],
[36,[0,1,3],'Keliling bangun harus 24 cm. Persegi sisi 6 cm: 4 × 6 = 24 cm. Segitiga sama sisi 8 cm: 3 × 8 = 24 cm. Persegi panjang 6 cm × 4 cm kelilingnya 20 cm; yang 24 adalah luasnya.'],
[37,[1,2,4],'Segitiga (16 x 6) : 2 = 48 cm² dan persegi panjang 12 x 4 = 48 cm². Persegi 7 x 7 = 49 cm².'],
[38,[1,2,3],'Luas jajargenjang = alas x tinggi. 14 x 6 = 84 dan 12 x 7 = 84, sedangkan 10 x 8 = 80.'],
[39,[2,3,4],'Luas = panjang x lebar. 6 x 8 = 48 dan 4 x 12 = 48, sedangkan 5 x 10 = 50.'],
[40,[1,3,4],'Volume balok = panjang x lebar x tinggi. 6 x 5 x 4 = 120 dan 10 x 4 x 3 = 120, sedangkan 8 x 5 x 4 = 160.'],
[41,[0,1,4],'Kubus rusuk 4 cm: 6 × 4 × 4 = 96 cm². Balok 11 × 2 × 2: 2 × (22 + 22 + 4) = 96 cm². Balok 8 × 4 × 3 luas permukaannya 136 cm²; yang 96 adalah volumenya.'],
[42,[0,1,5],'Volume harus 72. 6 x 4 x 3 = 72 dan 12 x 3 x 2 = 72, sedangkan 6 x 6 x 3 = 108.'],
[43,[1,2,4],'Sudut 45° lancip dan 100° tumpul. 120° lebih dari 90°, jadi tumpul, bukan lancip.'],
[44,[0,1,3],'Sudut 90° berarti jarak 3 angka, yaitu pada pukul 03.00 dan 09.00. Pukul 02.00 membentuk 60°.'],
[45,[0,3,4],'Pukul 03.00 dan 09.00 jarumnya membentuk 90°. Pukul 04.00 membentuk 120°.'],
[46,[0,1,2],'Sudut ketiga = 180° dikurangi dua sudut lainnya. 30° dan 40° menyisakan 110°, 25° dan 60° menyisakan 95°, keduanya tumpul. 50° dan 45° menyisakan 85°, lancip.'],
[47,[0,2,3],'08.00 + 2 jam 20 menit = 10.20 dan 09.10 + 1 jam 10 menit = 10.20. 09.40 + 50 menit = 10.30, bukan 10.20.'],
[48,[0,1,4],'10.15 - 11.45 dan 13.30 - 15.00 masing-masing 1 jam 30 menit. 16.20 - 17.40 hanya 1 jam 20 menit.'],
[49,[0,3,4],'Seperempat dari 40 adalah 10, sama dengan peminat futsal. Pramuka (14) paling banyak dipilih. Selisih pramuka dan tari 14 − 6 = 8, bukan 6.'],
[50,[1,2,3],'Anggur (18) paling banyak disukai dan apel (12) dua kali pisang (6). Jeruk (9) lebih sedikit daripada mangga (15).'],
[51,[0,3,4],'Sepak bola 40% x 200 = 80 siswa dan basket 25% x 200 = 50 siswa. Renang 20% x 200 = 40 siswa, bukan 50.'],
[52,[1,2,3],'September: 35 + 30 = 65. Nonfiksi paling sedikit pada November (20). Nonfiksi tidak selalu lebih banyak: pada Agustus 25 lebih sedikit dari 40.'],
]

const baru = P.map(([n, pakai, teks]) => {
  const s = asli[n]
  const choices = pakai.map((i) => s.options.choices[i])
  const kunci = choices.filter((c) => s.correct_answer.includes(c))
  if (choices.some((c) => c === undefined) || choices.length !== 3 || kunci.length !== 2) throw new Error(`soal #${n}: ${kunci.length} benar dari ${choices.length}`)
  const sumber = s.explanation.match(/ \[Sumber[^\]]*\]$/)?.[0] ?? ''
  return { asli: s, ubah: { options: { ...s.options, choices }, correct_answer: kunci, explanation: teks + sumber } }
})
if (baru.length !== 53 || new Set(P.map((x) => x[0])).size !== 53) throw new Error('jumlah soal tidak cocok')
console.log('lolos periksa:', baru.length, 'soal, semuanya 2 benar dari 3 pilihan')

// Sumber pembuatan ulang ikut disamakan supaya pilihan lama tidak masuk lagi.
if (process.argv[2] === 'tulis') {
  const db = createClient(process.env.NEXT_PUBLIC_SUPABASE_URL, process.env.SUPABASE_SERVICE_ROLE_KEY)
  let ok = 0
  for (const { asli: s, ubah } of baru) {
    const r = await db.from('question_bank_items').update({ ...ubah, updated_at: new Date().toISOString() }).eq('id', s.id).eq('updated_at', s.updated_at).select('id')
    if (r.error) throw new Error(r.error.message)
    ok += r.data.length
  }
  console.log('tersimpan di bank soal:', ok, 'dari', baru.length)
  const cek = await db.from('question_bank_items').select('options,correct_answer').in('id', asli.map((s) => s.id))
  console.log('dibaca ulang, 3 pilihan dan 2 benar:', cek.data.filter((x) => x.options.choices.length === 3 && x.correct_answer.length === 2).length)
}
