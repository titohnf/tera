/**
 * Lapis 2 pemeriksa kunci: penyelesai BUTA. Soal diekspor TANPA kunci dan TANPA pembahasan; gambar diunduh ke folder lokal.
 * Penyelesai (agen tanpa konteks) menjawab sendiri; hasilnya dibandingkan dengan kunci.
 *   node --env-file=.env.local scripts/periksa-kunci/buta.mjs ekspor <grup> <folder> <no,no,...|semua>
 *   node --env-file=.env.local scripts/periksa-kunci/buta.mjs ekspor-pembahasan <grup> <folder> <no,no,...|semua>   (soal + kunci + pembahasan, untuk 2.4)
 *   node --env-file=.env.local scripts/periksa-kunci/buta.mjs bandingkan <grup> <jawaban1.json> [jawaban2.json ...]
 * "no" = nomor urut soal aktif topik menurut created_at (sama dengan keluaran kode-ptlsv.mjs).
 * Format jawaban: {"28":"B","38":["A","C"], ...}
 */
import { createClient } from '@supabase/supabase-js'
import { mkdirSync, writeFileSync, readFileSync } from 'node:fs'
import { execFileSync } from 'node:child_process'
const db = createClient(process.env.NEXT_PUBLIC_SUPABASE_URL, process.env.SUPABASE_SERVICE_ROLE_KEY)
const [mode, GROUP, arg3, ...sisa] = process.argv.slice(2)
const { data: t } = await db.from('question_curriculum_tags').select('question_bank_item_id').eq('group_id', GROUP)
const { data: S } = await db.from('question_bank_items').select('id,type,prompt,options,correct_answer,explanation').in('id', t.map(x => x.question_bank_item_id)).eq('status_verifikasi', 'aktif').order('created_at')
const H = 'ABCDEFGH'
if (mode === 'ekspor' || mode === 'ekspor-pembahasan') {
  const folder = arg3; mkdirSync(folder + '/gambar', { recursive: true })
  const pilih = sisa[0] === 'semua' ? S.map((_, i) => i + 1) : sisa[0].split(',').map(Number)
  const keluar = []
  for (const no of pilih) {
    const s = S[no - 1]
    const lokal = txt => txt.replace(/\[gambar: (https?:[^\]]+)\]/g, (_, u) => {
      const f = `${folder}/gambar/${u.split('/').pop()}`; execFileSync('curl', ['-sf', '-o', f, u]); return `[GAMBAR: ${f}]`
    })
    const butir = { no, tipe: s.type === 'mcq_multi' ? 'pilih SEMUA jawaban yang benar' : 'satu jawaban benar', soal: lokal(s.prompt), pilihan: s.options.choices.map((c, k) => `${H[k]}. ${lokal(c)}`) }
    if (mode === 'ekspor-pembahasan') { butir.kunci = Array.isArray(s.correct_answer) ? s.correct_answer.map(c => H[s.options.choices.indexOf(c)]).join('') : H[s.options.choices.indexOf(s.correct_answer)]; butir.pembahasan = lokal(s.explanation ?? '') }
    keluar.push(butir)
  }
  writeFileSync(folder + '/soal-buta.json', JSON.stringify(keluar, null, 1)); console.log('diekspor', keluar.length, 'soal ->', folder + '/soal-buta.json')
} else if (mode === 'bandingkan') {
  const jaw = [arg3, ...sisa].map(f => JSON.parse(readFileSync(f, 'utf8')))
  const nos = [...new Set(jaw.flatMap(j => Object.keys(j)))].map(Number).sort((a, b) => a - b)
  let tepat = 0, bukan = 0
  for (const no of nos) {
    const s = S[no - 1], ch = s.options.choices
    const kunci = Array.isArray(s.correct_answer) ? s.correct_answer.map(c => H[ch.indexOf(c)]).sort().join('') : H[ch.indexOf(s.correct_answer)]
    const jawab = jaw.map(j => (Array.isArray(j[no]) ? [...j[no]].sort().join('') : j[no]))
    const ok = jawab.every(a => a === kunci)
    ok ? tepat++ : bukan++
    console.log(`${String(no).padStart(2)} ${ok ? 'SAMA' : 'BEDA'} kunci=${kunci} penyelesai=${jawab.join(' | ')} | ${s.prompt.replace(/\s+/g, ' ').slice(0, 55)}`)
  }
  console.log(`\nLapis buta: SAMA ${tepat}, BEDA ${bukan} dari ${nos.length} soal`)
}
