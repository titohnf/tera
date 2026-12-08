// Merakit butir bank (sudah diimpor sebagai draf) menjadi satu paket try out DRAF.
//   node --env-file=.env.local docs/tka-simulasi/rakit.mjs sma-wajib-7
import { readFileSync } from 'node:fs'
import { createClient } from '@supabase/supabase-js'
const slug = process.argv[2]; const p = new URL('./paket/' + slug + '/', import.meta.url)
const db = createClient(process.env.NEXT_PUBLIC_SUPABASE_URL, process.env.SUPABASE_SERVICE_ROLE_KEY, { auth: { persistSession: false } })
const sumber = JSON.parse(readFileSync(new URL('butir-impor-final.json', p), 'utf8')).butir
const K = JSON.parse(readFileSync(new URL('kunci.json', p), 'utf8'))
const { data: ada } = await db.from('quizzes').select('id').eq('title', K.judul)
if (ada?.length) { console.error('Judul sudah ada:', ada.map(a => a.id).join(',')); process.exit(1) }
const { data: bank, error: e0 } = await db.from('question_bank_items').select('id, type, prompt, options, correct_answer, weight, explanation, stimulus_images')
  .eq('status_verifikasi', 'draf').is('topik_id', null).order('created_at', { ascending: false }).limit(400)
if (e0) { console.error(e0.message); process.exit(1) }
const urut = []
for (const [i, s] of sumber.entries()) {
  const c = bank.filter(b => b.prompt === s.prompt && b.type === s.type)
  if (c.length !== 1) { console.error(`soal ${i + 1}: cocok ${c.length} butir bank, dihentikan`); process.exit(1) }
  urut.push(c[0])
}
const { data: admin } = await db.from('profiles').select('id').eq('role', 'admin').order('created_at').limit(1)
const { data: kuis, error: e1 } = await db.from('quizzes').insert({
  created_by: admin?.[0]?.id ?? null, title: K.judul, description: K.deskripsi, status: 'draft', kind: 'tryout',
  settings: { cbt_mode: true, opens_at: null, closes_at: null, max_attempts: null, sequential_mode: false, shuffle_choices: false, shuffle_questions: false, time_limit_minutes: Math.max(30, urut.length * 2), show_score_immediately: false },
}).select('id').single()
if (e1) { console.error('Gagal membuat paket:', e1.message); process.exit(1) }
const { error: e2 } = await db.from('questions').insert(urut.map((b, i) => ({ quiz_id: kuis.id, type: b.type, prompt: b.prompt, options: b.options, correct_answer: b.correct_answer, weight: b.weight, order_index: i, explanation: b.explanation, stimulus_images: b.stimulus_images ?? [], bank_item_id: b.id })))
if (e2) { await db.from('quizzes').delete().eq('id', kuis.id); console.error('Gagal mengisi soal:', e2.message); process.exit(1) }
console.log('Paket draf dibuat:', kuis.id, '|', urut.length, 'soal')
