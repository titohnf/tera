/**
 * Pakai: node --env-file=.env.local scripts/salin-soal-misi.mjs <group_id> <berkas-ids.json> [--tulis] [--tandai-lama]
 * Menyalin butir bank soal Misi (aktif + kunci_ditinjau) ke topik Belajar
 * (group <group_id>) dan menautkan salinannya lewat question_curriculum_tags.
 * Tidak mengubah butirnya. Dengan --tandai-lama, butir lama di grup yang kunci_ditinjau=false DITANDAI true: hanya setelah kuncinya dihitung ulang dan benar (periksa dulu, jangan jalankan buta).
 * Dry-run bila tanpa --tulis. Aman diulang.
 */
import { createClient } from '@supabase/supabase-js'
import { readFileSync } from 'node:fs'
const db = createClient(process.env.NEXT_PUBLIC_SUPABASE_URL, process.env.SUPABASE_SERVICE_ROLE_KEY)
const GROUP = process.argv[2]
const tulis = process.argv.includes('--tulis')
const ids = JSON.parse(readFileSync(process.argv[3], 'utf8'))
const { data: ada } = await db.from('question_curriculum_tags').select('question_bank_item_id').eq('group_id', GROUP)
const sudah = new Set(ada.map(a => a.question_bank_item_id))
// Butir Misi (bertopik_id AC-xx) tidak boleh ditautkan ke grup (pemicu basis data), jadi disalin sebagai butir Belajar baru: isi dan kunci sama.
const { data: sumber } = await db.from('question_bank_items').select('*').in('id', ids)
const { data: dup } = await db.from('question_bank_items').select('id,prompt').in('prompt', sumber.map(x => x.prompt)).is('topik_id', null)
const adaPrompt = new Map((dup ?? []).map(d => [d.prompt, d.id]))
let baru = 0, t0 = Date.now()
for (const x of sumber) {
  if (adaPrompt.has(x.prompt)) { if (!sudah.has(adaPrompt.get(x.prompt)) && tulis) await db.from('question_curriculum_tags').insert({ question_bank_item_id: adaPrompt.get(x.prompt), group_id: GROUP }); continue }
  baru++
  if (!tulis) continue
  const { data: it, error } = await db.from('question_bank_items').insert({
    created_by: x.created_by, type: x.type, prompt: x.prompt, options: x.options, correct_answer: x.correct_answer, weight: x.weight, explanation: x.explanation,
    bloom_level: x.bloom_level, elemen_proses: x.elemen_proses, is_public: false, status_verifikasi: 'aktif', sumber_pembuatan: x.sumber_pembuatan,
    sumber_soal: 'Sora (Bank Soal)', kunci_ditinjau: true, created_at: new Date(t0 + baru * 1000).toISOString(),
  }).select('id').single()
  if (error) throw error
  const { error: e2 } = await db.from('question_curriculum_tags').insert({ question_bank_item_id: it.id, group_id: GROUP })
  if (e2) throw e2
}
console.log(`butir sumber ${sumber.length}; disalin baru ${baru}`)
const { data: lama } = await db.from('question_bank_items').select('id,prompt').in('id', [...sudah]).eq('kunci_ditinjau', false)
console.log('butir lama kunci_ditinjau=false:', lama.length)
if (tulis && lama.length && process.argv.includes('--tandai-lama')) { const { error } = await db.from('question_bank_items').update({ kunci_ditinjau: true }).in('id', lama.map(l => l.id)); if (error) throw error }
console.log(tulis ? 'DITULIS' : 'DRY-RUN')
