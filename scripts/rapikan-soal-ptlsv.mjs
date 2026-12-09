/**
 * Merapikan bank soal topik PtLSV kelas 9 (group efb753a8…):
 *  1. Pembahasan + label sumber untuk 8 soal buatan Tim penyusun soal Tera dan 2 soal TKA.
 *  2. Urutan paket: soal bersumber resmi lebih dulu, soal TKA menutup Paket 1, soal buatan Tera di belakang.
 * Paket dipotong 10-10 menurut created_at, jadi urutan = created_at. Aman diulang. Tanpa --tulis = dry-run.
 * Format label di akhir pembahasan: "[Sumber soal: …]" (dibaca lagi bila nanti ada kolom sumber_soal).
 */
import { createClient } from '@supabase/supabase-js'
const db = createClient(process.env.NEXT_PUBLIC_SUPABASE_URL, process.env.SUPABASE_SERVICE_ROLE_KEY)
const GROUP = 'efb753a8-bd41-4ff1-a196-5528b4de97ef'
const tulis = process.argv.includes('--tulis')
const TIM = 'Tim penyusun soal Tera'

// awalan prompt -> pembahasan (soal buatan Tim penyusun soal Tera)
const BUATAN = {
  'Penyelesaian 3x - 4 ≥ 8': 'Tambah 4 di kedua ruas: 3x ≥ 12. Bagi 3 (positif, tanda tetap): x ≥ 4. Pilihan x ≥ 12 lupa membagi 3, sedangkan x ≤ 4 salah membalik tanda.',
  'Umur Ali (x) lebih dari 12': '“Lebih dari” berarti >, dan 12 tidak ikut. Jadi x > 12, artinya Ali sudah 13 tahun atau lebih.',
  'Nilai x bulat terkecil yang memenuhi x > 3': '3 tidak ikut karena tandanya >. Bilangan bulat tepat sesudah 3 adalah 4.',
  'Bilangan bulat terbesar yang memenuhi x < 7': '7 tidak ikut karena tandanya <. Bilangan bulat tepat sebelum 7 adalah 6.',
  'Penyelesaian 2x + 3 > 11': 'Kurangi 3 di kedua ruas: 2x > 8. Bagi 2 (positif, tanda tetap): x > 4. Cek: x = 5 memberi 2(5) + 3 = 13 > 11 (benar).',
  'Penyelesaian x - 5 ≤ 3': 'Tambahkan 5 di kedua ruas: x ≤ 3 + 5 = 8. Menambah bilangan tidak mengubah tanda.',
  'Penyelesaian -2x < 10': 'Bagi kedua ruas dengan −2. Karena pembaginya negatif, tanda < berbalik menjadi >: x > −5. Cek: x = 0 memberi −2(0) = 0 < 10 (benar).',
  'Jika kedua ruas dikali bilangan negatif': 'Mengalikan atau membagi dengan bilangan negatif menukar urutan bilangan, sehingga tanda pertidaksamaan berbalik (< menjadi >, ≤ menjadi ≥).',
}
const TKA = {
  'Diketahui pertidaksamaan sebagai berikut': 'Soal TKA SMP Matematika (Try Out TKA SMP Matematika Tera, no. 12; pilihan gambar)',
  'Sebuah jasa pengantaran barang': 'Soal TKA, Simulasi Pusmendik (disusun ulang menjadi pilih semua jawaban yang benar)',
}

const { data: t } = await db.from('question_curriculum_tags').select('question_bank_item_id').eq('group_id', GROUP)
const { data: its } = await db.from('question_bank_items')
  .select('id,prompt,explanation,created_at').in('id', t.map(x => x.question_bank_item_id)).eq('status_verifikasi', 'aktif').order('created_at').order('id')
const cocok = (kamus, p) => Object.keys(kamus).find(k => p.startsWith(k))

const resmi = its.filter(i => !cocok(BUATAN, i.prompt) && !cocok(TKA, i.prompt)).sort((a, b) => a.created_at.localeCompare(b.created_at))
const tka = its.filter(i => cocok(TKA, i.prompt))
const buatan = its.filter(i => cocok(BUATAN, i.prompt))
console.log(`resmi ${resmi.length}, tka ${tka.length}, buatan Tera ${buatan.length}`)
if (resmi.length !== 26 || tka.length !== 2 || buatan.length !== 8) throw new Error('jumlah tidak sesuai dugaan, berhenti')

const t8 = new Date(resmi[7].created_at).getTime()          // TKA menutup Paket 1 (soal ke-9 dan ke-10)
const akhir = new Date(resmi[resmi.length - 1].created_at).getTime() + 60_000
const rencana = []
tka.forEach((i, n) => rencana.push([i, new Date(t8 + 300 + n * 300).toISOString(), i.explanation, TKA[cocok(TKA, i.prompt)]]))
buatan.forEach((i, n) => rencana.push([i, new Date(akhir + n * 1000).toISOString(), BUATAN[cocok(BUATAN, i.prompt)], TIM]))
for (const [i, waktu, bahas, sumber] of rencana) {
  const dasar = (bahas ?? '').replace(/\s*\[Sumber soal:[^\]]*\]\s*$/, '').trim()
  const baru = `${dasar} [Sumber soal: ${sumber}.]`
  console.log(tulis ? 'ubah' : 'dry ', waktu.slice(11, 23), '|', sumber.slice(0, 40), '|', i.prompt.replace(/\s+/g, ' ').slice(0, 45))
  if (!tulis) continue
  const { error } = await db.from('question_bank_items').update({ created_at: waktu, explanation: baru }).eq('id', i.id)
  if (error) throw error
}
console.log(tulis ? 'Selesai.' : 'Dry-run selesai.')
