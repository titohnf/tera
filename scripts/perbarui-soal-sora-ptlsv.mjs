/**
 * Audit cakupan PtLSV (T12, T13): 8 soal Sora (Bank Soal) yang identik/mirip kartu "Coba jawab" diganti varian angka baru,
 * posisi kunci diacak agar sebaran sehat. Baris diperbarui di tempat (id dan urutan paket tetap).
 * Sesudah menjalankan: periksa ulang dengan scripts/periksa-kunci/kode-ptlsv.mjs dan sebaran.mjs.
 * node --env-file=.env.local scripts/perbarui-soal-sora-ptlsv.mjs [--tulis]
 */
import { createClient } from '@supabase/supabase-js'
const db = createClient(process.env.NEXT_PUBLIC_SUPABASE_URL, process.env.SUPABASE_SERVICE_ROLE_KEY)
const tulis = process.argv.includes('--tulis')
const FOOT = ' [Sumber soal: Sora (Bank Soal).]'
// [awalan prompt lama, prompt baru, pilihan, indeks benar, pembahasan]
const G = [
  ['Penyelesaian -2x < 10', 'Penyelesaian −3x < 12 adalah ...', ['x < −4', 'x > 4', 'x < 4', 'x > −4'], 3, 'Bagi kedua ruas dengan −3 (negatif), tanda berbalik: x > 12 ÷ (−3) = −4. Jawaban x < −4 muncul bila tanda lupa dibalik.'],
  ['Jika kedua ruas dikali bilangan negatif', 'Jika kedua ruas pertidaksamaan 6 < 10 dibagi −2, hasil yang benar adalah ...', ['−3 < −5', '3 > 5', '−3 > −5', '−5 > −3'], 2, '6 ÷ (−2) = −3 dan 10 ÷ (−2) = −5. Karena dibagi bilangan negatif, tanda berbalik: −3 > −5. Di garis bilangan, −3 memang berada di kanan −5.'],
  ['Umur Ali (x) lebih dari 12', 'Tinggi badan Raka (t) paling banyak 140 cm. Model yang tepat adalah ...', ['t < 140', 't ≥ 140', 't > 140', 't ≤ 140'], 3, '"Paling banyak" berarti boleh 140 cm atau kurang, sehingga t ≤ 140. Tanda < tidak memuat 140, dan ≥ atau > menunjukkan arah yang salah.'],
  ['Bilangan bulat terbesar yang memenuhi x < 7', 'Bilangan bulat terbesar yang memenuhi x ≤ −3,5 adalah ...', ['−3', '−4', '−3,5', '−5'], 1, 'Nilai x harus kurang dari atau sama dengan −3,5. −3 lebih besar dari −3,5, jadi tidak memenuhi. −3,5 bukan bilangan bulat. Bilangan bulat terbesar yang memenuhi adalah −4.'],
  ['Nilai x bulat terkecil yang memenuhi x > 3', 'Bilangan bulat terkecil yang memenuhi 2x − 1 > 7 adalah ...', ['4', '6', '5', '3'], 2, 'Tambah 1: 2x > 8. Bagi 2: x > 4. Angka 4 tidak ikut karena tandanya >, jadi bilangan bulat terkecil adalah 5.'],
  ['Penyelesaian 3x - 4 ≥ 8', 'Penyelesaian 5x + 3 ≥ 18 adalah ...', ['x ≥ 15', 'x ≤ 3', 'x ≥ 4,2', 'x ≥ 3'], 3, 'Kurangi 3: 5x ≥ 15. Bagi 5: x ≥ 3. Jawaban x ≥ 4,2 muncul bila 3 ditambahkan (bukan dikurangkan), dan x ≥ 15 bila lupa membagi 5.'],
  ['Penyelesaian 2x + 3 > 11', 'Penyelesaian 7 − 2x > 1 adalah ...', ['x > 3', 'x < −3', 'x > −3', 'x < 3'], 3, 'Kurangi 7: −2x > −6. Bagi −2 (negatif), tanda berbalik: x < 3. Cek x = 0: 7 − 0 = 7 dan 7 > 1 benar.'],
  ['Penyelesaian x - 5 ≤ 3', 'Penyelesaian x + 9 ≥ 4 adalah ...', ['x ≥ 13', 'x ≤ −5', 'x ≥ 5', 'x ≥ −5'], 3, 'Kurangi 9 di kedua ruas: x ≥ 4 − 9 = −5. Menambah atau mengurangi tidak mengubah tanda.'],
]
const { data: t } = await db.from('question_curriculum_tags').select('question_bank_item_id').eq('group_id', 'efb753a8-bd41-4ff1-a196-5528b4de97ef')
const { data: S } = await db.from('question_bank_items').select('id,prompt,sumber_soal').in('id', t.map(x => x.question_bank_item_id)).eq('status_verifikasi', 'aktif')
for (const [lama, baru, pil, k, bahas] of G) {
  const s = S.find(x => x.prompt.startsWith(lama) && x.sumber_soal === 'Sora (Bank Soal)')
  if (!s) { console.log('TIDAK KETEMU / sudah diganti:', lama); continue }
  console.log(tulis ? 'ganti' : 'dry  ', '|', lama, '->', baru)
  if (!tulis) continue
  const { error } = await db.from('question_bank_items').update({ prompt: baru, options: { choices: pil }, correct_answer: pil[k], explanation: bahas + FOOT, kunci_ditinjau: false }).eq('id', s.id)
  if (error) throw error
}
