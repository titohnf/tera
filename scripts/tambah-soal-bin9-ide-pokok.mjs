/**
 * Soal baru topik BIN 9 "Menyimpulkan ide pokok/…" (group 094dc97c…), status aktif setelah dua pemeriksa buta
 * (Sonnet + Opus, 24/24 cocok, 10 Des 2026). Sumber data: docs/materi-tera/soal/bin9_ide_pokok.json (dibangun dari .py).
 * Aman diulang: lewati prompt yang sudah ada. Dry-run bila tanpa --tulis.
 * Jalankan: node --env-file=.env.local scripts/tambah-soal-bin9-ide-pokok.mjs [--tulis]
 */
import { createClient } from '@supabase/supabase-js'
import { readFileSync } from 'node:fs'
const db = createClient(process.env.NEXT_PUBLIC_SUPABASE_URL, process.env.SUPABASE_SERVICE_ROLE_KEY)
const GROUP = '094dc97c-6d40-4252-bfc0-7143228785f0'
const PEMBUAT = '28341341-d9d2-403c-9c1a-808bdff889e8'
const tulis = process.argv.includes('--tulis')
const S = JSON.parse(readFileSync('docs/materi-tera/soal/bin9_ide_pokok.json', 'utf8'))
const { data: ada } = await db.from('question_bank_items').select('prompt').in('prompt', S.map(s => s.prompt))
const sudah = new Set((ada ?? []).map(a => a.prompt))
const t0 = Date.now(); let n = 0
for (const s of S) {
  if (sudah.has(s.prompt)) { console.log('lewati:', s.prompt.slice(25, 70)); continue }
  if (new Set(s.pilihan).size !== 4) throw new Error('pilihan kembar')
  console.log(tulis ? 'tulis' : 'dry', '| TKA', s.indikator, '|', s.prompt.slice(25, 70).replace(/\n/g, ' '))
  if (!tulis) continue
  const { data: it, error } = await db.from('question_bank_items').insert({
    created_by: PEMBUAT, type: 'mcq_single', prompt: s.prompt, options: { choices: s.pilihan }, correct_answer: s.pilihan[s.benar], weight: 1,
    explanation: s.pembahasan, status_verifikasi: 'aktif', sumber_pembuatan: 'manual', sumber_soal: 'Sora (Bank Soal)', is_public: false,
    created_at: new Date(t0 + n * 1000).toISOString(),
  }).select('id').single()
  if (error) throw error
  const { error: e2 } = await db.from('question_curriculum_tags').insert({ question_bank_item_id: it.id, group_id: GROUP })
  if (e2) throw e2
  n++
}
console.log(tulis ? `Selesai: ${n} soal ditambahkan.` : 'Dry-run selesai (tambahkan --tulis).')
