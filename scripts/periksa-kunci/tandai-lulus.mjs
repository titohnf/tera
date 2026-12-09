/**
 * Setelah SEMUA soal aktif satu topik lolos pemeriksa kunci (kode + buta, 2.3), tandai kunci_ditinjau = true.
 * Pakai: node --env-file=.env.local scripts/periksa-kunci/tandai-lulus.mjs <grup> [--tulis]
 * Dijalankan manual setelah hasil pemeriksaan dibaca; skrip tidak memeriksa apa pun sendiri.
 */
import { createClient } from '@supabase/supabase-js'
const db = createClient(process.env.NEXT_PUBLIC_SUPABASE_URL, process.env.SUPABASE_SERVICE_ROLE_KEY)
const [GROUP] = process.argv.slice(2); const tulis = process.argv.includes('--tulis')
const { data: t } = await db.from('question_curriculum_tags').select('question_bank_item_id').eq('group_id', GROUP)
const ids = t.map(x => x.question_bank_item_id)
const { data: S } = await db.from('question_bank_items').select('id,kunci_ditinjau').in('id', ids).eq('status_verifikasi', 'aktif')
const belum = S.filter(s => !s.kunci_ditinjau)
console.log(`aktif ${S.length}, belum bertanda ${belum.length}`)
if (tulis && belum.length) { const { error } = await db.from('question_bank_items').update({ kunci_ditinjau: true }).in('id', belum.map(s => s.id)); if (error) throw error; console.log('ditandai true:', belum.length) }
