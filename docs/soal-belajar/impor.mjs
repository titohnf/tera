// Memasukkan soal buatan (mat.py, lain.py) ke bank sebagai AKTIF dan memasangnya ke topik menu Belajar.
//   python3 -c "import json,mat,lain;..." menghasilkan soal.json; lalu: node --env-file=.env.local docs/soal-belajar/impor.mjs [--tulis]
import { readFileSync, writeFileSync } from 'node:fs'
import { createClient } from '@supabase/supabase-js'
const db = createClient(process.env.NEXT_PUBLIC_SUPABASE_URL, process.env.SUPABASE_SERVICE_ROLE_KEY, { auth: { persistSession: false } })
const d = new URL('.', import.meta.url).pathname
const arg = n => process.argv.find(a => a.startsWith('--' + n + '='))?.split('=')[1]
const target = JSON.parse(readFileSync(d + (arg('target') ?? 'target.json'), 'utf8')); const soal = JSON.parse(readFileSync(d + (arg('soal') ?? 'soal.json'), 'utf8'))
const tulis = process.argv.includes('--tulis')
const { data: admin } = await db.from('profiles').select('id').eq('role', 'admin').order('created_at').limit(1)
const peta = []; let galat = 0
for (const [idx, daftar] of Object.entries(soal)) {
  const t = target[idx]; if (!t) { console.error('indeks', idx, 'tak ada'); galat++; continue }
  const { data: ada } = await db.from('question_curriculum_tags').select('question_bank_items(prompt)').eq('group_id', t.gid)
  const sudah = new Set((ada ?? []).map(a => a.question_bank_items?.prompt))
  const baru = daftar.filter(q => !sudah.has(q.prompt))
  for (const q of baru) {
    if (!q.choices.includes(q.answer) || new Set(q.choices).size !== q.choices.length) { console.error('kunci rusak', idx, q.prompt); galat++ }
    const { data: n } = await db.rpc('nilai_jawaban', { p_tipe: 'mcq_single', p_opsi: { choices: q.choices }, p_kunci: q.answer, p_jawaban: q.answer, p_bobot: 1, p_skema: 'pengukuran' })
    if (Number(n) !== 1) { console.error('penilai menolak', idx, q.prompt); galat++ }
  }
  console.log(idx, t.mapel, t.kelas, t.topik.slice(0, 40), '->', baru.length, 'baru')
  if (!tulis || galat) continue
  if (!baru.length) continue
  const { data: masuk, error } = await db.from('question_bank_items').insert(baru.map(q => ({
    created_by: admin?.[0]?.id ?? null, type: 'mcq_single', prompt: q.prompt, options: { choices: q.choices }, correct_answer: q.answer, weight: 1,
    explanation: q.why || null, status_verifikasi: 'aktif', sumber_pembuatan: 'manual', stimulus_images: [],
  }))).select('id')
  if (error) { console.error('gagal', idx, error.message); process.exit(1) }
  const { error: e2 } = await db.from('question_curriculum_tags').insert(masuk.map(m => ({ question_bank_item_id: m.id, group_id: t.gid })))
  if (e2) { console.error('tag gagal', idx, e2.message); process.exit(1) }
  masuk.forEach(m => peta.push({ bank: m.id, gid: t.gid, topik: t.topik }))
}
if (tulis && !galat) { writeFileSync(d + (arg('keluar') ?? 'butir-dimasukkan.json'), JSON.stringify(peta, null, 1)); console.log('masuk bank (aktif):', peta.length) }
if (galat) { console.error(galat, 'masalah; tidak ada yang ditulis penuh'); process.exit(1) }
