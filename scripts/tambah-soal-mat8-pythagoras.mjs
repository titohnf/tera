/**
 * Soal topik Matematika 8 "Penerapan Teorema Pythagoras" (group 13e5f258…). Skill materi-belajar v0, 10 Des 2026.
 * 8 soal lama (tanpa pembahasan) DIPERBARUI di tempat (dicocokkan lewat awalan prompt lama, hanya yang bertag grup ini);
 * 14 soal baru ditambahkan. Kunci lolos pemeriksa kode independen (docs/materi-tera/soal/mat8_pythagoras_periksa.py).
 * Dry-run bila tanpa --tulis. Aman diulang (lewati prompt yang sudah sama persis).
 * Jalankan: node --env-file=.env.local scripts/tambah-soal-mat8-pythagoras.mjs [--tulis]
 */
import { createClient } from '@supabase/supabase-js'
import { readFileSync } from 'node:fs'
const db = createClient(process.env.NEXT_PUBLIC_SUPABASE_URL, process.env.SUPABASE_SERVICE_ROLE_KEY)
const GROUP = '13e5f258-7bbc-4acd-ba50-b8cc872f6f36'
const PEMBUAT = '28341341-d9d2-403c-9c1a-808bdff889e8'
const tulis = process.argv.includes('--tulis')
const S = JSON.parse(readFileSync('docs/materi-tera/soal/mat8_pythagoras_penerapan.json', 'utf8'))
const { data: tag } = await db.from('question_curriculum_tags').select('question_bank_item_id').eq('group_id', GROUP)
const { data: lama } = await db.from('question_bank_items').select('id,prompt,options,correct_answer,explanation').in('id', tag.map(t => t.question_bank_item_id))
const { data: ada } = await db.from('question_bank_items').select('id,prompt,options,correct_answer,explanation').in('prompt', S.map(s => s.prompt))
const sudah = new Map((ada ?? []).map(a => [a.prompt, a]))
const t0 = Date.now(); let n = 0, u = 0
for (const s of S) {
  const kunci = s.pilihan[s.benar]
  if (new Set(s.pilihan).size !== 4) throw new Error('pilihan kembar: ' + s.prompt)
  if (sudah.has(s.prompt)) {
    const d = sudah.get(s.prompt)
    if (JSON.stringify(d.options.choices) === JSON.stringify(s.pilihan) && d.correct_answer === kunci && d.explanation === s.pembahasan) { console.log('lewati:', s.prompt.slice(0, 50)); continue }
    const { count } = await db.from('practice_answers').select('id', { count: 'exact', head: true }).eq('question_bank_item_id', d.id)
    console.log(tulis ? 'ubah' : 'dry-ubah', '|', s.prompt.slice(0, 50), '| jawaban siswa:', count)
    if (count > 0) throw new Error('ada jawaban siswa: petakan dulu')
    if (!tulis) continue
    const { error } = await db.from('question_bank_items').update({ options: { choices: s.pilihan }, correct_answer: kunci, explanation: s.pembahasan }).eq('id', d.id)
    if (error) throw error
    u++; continue
  }
  if (s.lama) {
    const cocok = lama.filter(l => l.prompt.startsWith(s.lama))
    if (cocok.length !== 1) throw new Error(`awalan lama "${s.lama}" cocok ${cocok.length} butir`)
    const { count } = await db.from('practice_answers').select('id', { count: 'exact', head: true }).eq('question_bank_item_id', cocok[0].id)
    console.log(tulis ? 'perbarui' : 'dry-perbarui', '|', s.lama, '→', s.prompt.slice(0, 40), '| jawaban siswa:', count)
    if (count > 0) throw new Error('ada jawaban siswa: petakan dulu')
    if (!tulis) continue
    const { error } = await db.from('question_bank_items').update({ prompt: s.prompt, options: { choices: s.pilihan }, correct_answer: kunci, explanation: s.pembahasan, status_verifikasi: 'aktif', kunci_ditinjau: true, sumber_soal: 'Sora (Bank Soal)' }).eq('id', cocok[0].id)
    if (error) throw error
    u++; continue
  }
  console.log(tulis ? 'tulis' : 'dry', '|', s.prompt.slice(0, 70))
  if (!tulis) continue
  const { data: it, error } = await db.from('question_bank_items').insert({
    created_by: PEMBUAT, type: 'mcq_single', prompt: s.prompt, options: { choices: s.pilihan }, correct_answer: kunci, weight: 1,
    explanation: s.pembahasan, status_verifikasi: 'aktif', kunci_ditinjau: true, sumber_pembuatan: 'manual', sumber_soal: 'Sora (Bank Soal)', is_public: false,
    created_at: new Date(t0 + n * 1000).toISOString(),
  }).select('id').single()
  if (error) throw error
  const { error: e2 } = await db.from('question_curriculum_tags').insert({ question_bank_item_id: it.id, group_id: GROUP })
  if (e2) throw e2
  n++
}
console.log(tulis ? `Selesai: ${u} diperbarui, ${n} ditambahkan.` : 'Dry-run selesai (tambahkan --tulis).')
