/** Sebaran posisi kunci A-D satu topik (soal pilihan ganda satu jawaban). Sehat: tiap posisi 15-35%.
 *  node --env-file=.env.local scripts/periksa-kunci/sebaran.mjs <grup> */
import { createClient } from '@supabase/supabase-js'
const db = createClient(process.env.NEXT_PUBLIC_SUPABASE_URL, process.env.SUPABASE_SERVICE_ROLE_KEY)
const [GROUP] = process.argv.slice(2)
const { data: t } = await db.from('question_curriculum_tags').select('question_bank_item_id').eq('group_id', GROUP)
const { data: S } = await db.from('question_bank_items').select('type,options,correct_answer,sumber_soal').in('id', t.map(x => x.question_bank_item_id)).eq('status_verifikasi', 'aktif')
const c = { A: 0, B: 0, C: 0, D: 0 }; let n = 0
for (const s of S) { if (s.type !== 'mcq_single') continue; const k = 'ABCD'[s.options.choices.indexOf(s.correct_answer)]; if (k) { c[k]++; n++ } }
for (const [k, v] of Object.entries(c)) console.log(k, v, ((100 * v) / n).toFixed(0) + '%', v / n < 0.15 || v / n > 0.35 ? '← di luar 15–35%' : '')
console.log('soal pilihan ganda satu jawaban:', n)
