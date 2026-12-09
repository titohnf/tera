/**
 * Memasang materi Tera (HTML) ke menu Belajar TANPA migrasi SQL.
 *   python3 docs/materi-tera/bangun.py m_informatika2 informatika   # -> docs/materi-tera/hasil/informatika.json
 *   node --env-file=.env.local scripts/impor-materi-tera.mjs informatika            # periksa saja
 *   node --env-file=.env.local scripts/impor-materi-tera.mjs informatika --tulis    # tulis
 * Banyak berkas sekaligus: beri semua namanya, atau "semua".
 * Aman diulang: topik yang sudah punya materi Tera DIPERBARUI isinya; yang belum, ditambah.
 * Materi dari Drive tidak disentuh. Syarat: migrasi 257 (kolom konten_html) sudah dijalankan.
 */
import { readFileSync, readdirSync } from 'node:fs'
import { createClient } from '@supabase/supabase-js'
const db = createClient(process.env.NEXT_PUBLIC_SUPABASE_URL, process.env.SUPABASE_SERVICE_ROLE_KEY, { auth: { persistSession: false } })
const tulis = process.argv.includes('--tulis')
const dir = new URL('../docs/materi-tera/hasil/', import.meta.url).pathname
let nama = process.argv.slice(2).filter(a => !a.startsWith('--'))
if (nama.includes('semua')) nama = readdirSync(dir).filter(f => f.endsWith('.json')).map(f => f.slice(0, -5))
const { data: mapel } = await db.from('subjects').select('id,name')
const idMapel = new Map(mapel.map(s => [s.name, s.id]))
let tambah = 0, ganti = 0, hilang = 0
for (const n of nama) {
  for (const m of JSON.parse(readFileSync(dir + n + '.json', 'utf8'))) {
    const sid = idMapel.get(m.mapel)
    const { data: g } = await db.from('curriculum_topic_groups').select('id,subject_id,curriculum,grade_level,semester,theme,topic')
      .eq('subject_id', sid).eq('curriculum', m.kurikulum).eq('grade_level', m.kelas).eq('semester', m.semester).eq('topic', m.topik)
    if (!g?.length) { hilang++; console.error('TOPIK TAK ADA:', m.mapel, m.kelas, m.semester, m.topik); continue }
    for (const t of g) {
      const { data: ada } = await db.from('curriculum_resources').select('id').eq('group_id', t.id).eq('kind', 'materi').like('link_url', 'tera:materi/%')
      if (ada?.length) {
        ganti++
        if (tulis) { const { error } = await db.from('curriculum_resources').update({ konten_html: m.html, title: m.judul, readable_at: new Date().toISOString() }).eq('id', ada[0].id); if (error) throw error }
      } else {
        tambah++
        if (tulis) {
          const { error } = await db.from('curriculum_resources').insert({ subject_id: t.subject_id, curriculum: t.curriculum, grade_level: t.grade_level, semester: t.semester, theme: t.theme, topic: t.topic, group_id: t.id, kind: 'materi', title: m.judul, link_url: 'tera:materi/' + t.id, konten_html: m.html, readable_at: new Date().toISOString() })
          if (error) throw error
        }
      }
    }
  }
}
console.log(`${tulis ? 'DITULIS' : 'PERIKSA SAJA'}: tambah ${tambah}, perbarui ${ganti}, topik tak ada ${hilang}`)
