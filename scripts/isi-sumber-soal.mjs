/**
 * Mengisi question_bank_items.sumber_soal (migrasi 276) menurut aturan berurutan.
 * Tanpa --tulis = dry-run (hanya melaporkan jumlah per label). Aman diulang: baris yang sudah berlabel dilewati.
 *
 * Aturan (yang pertama cocok menang):
 *  1. soal topik PtLSV yang pembahasannya berakhiran "[Sumber soal: …]" -> label dari isi footer; footer ditulis ulang baku
 *  2. paket_kunci form:/doc:                       -> Sora (Asesmen)
 *  3. anggota paket_topik_item atau peruntukan 'probe' -> Sora (Misi)
 *  4. dibuat 2026-12-09 pukul 04:30 (bank dari draf asesmen) -> Sora (Asesmen)
 *  5. aktif, manual, bertag topik Belajar, dibuat 2026-12-09 -> Sora (Bank Soal)
 *  Sisanya (soal draf yang belum tayang) dibiarkan kosong dan dilaporkan.
 * Soal TKA di kuis/try out (tabel questions) BELUM dilabeli di sini.
 */
import { createClient } from '@supabase/supabase-js'
const db = createClient(process.env.NEXT_PUBLIC_SUPABASE_URL, process.env.SUPABASE_SERVICE_ROLE_KEY)
const tulis = process.argv.includes('--tulis')
const BUKU = 'Resmi (Buku Siswa Matematika VII Smt 1, Kemdikbud 2017)'
const MODUL = 'Resmi (Modul 4 Persamaan dan Pertidaksamaan Linear, Ditsmp Kemendikdasmen)'
const TKA = 'Resmi (TKA Kemendikdasmen 2026)'
const SIM = 'Resmi (Simulasi TKA Pusmendik)'
async function semua(tabel, kolom, f) { const o = []; for (let a = 0; ; a += 1000) { let q = db.from(tabel).select(kolom).range(a, a + 999); if (f) q = f(q); const { data, error } = await q; if (error) throw error; o.push(...data); if (data.length < 1000) break } return o }

const B = await semua('question_bank_items', 'id,created_at,sumber_soal,paket_kunci,peruntukan,status_verifikasi,sumber_pembuatan,explanation')
const tag = new Set((await semua('question_curriculum_tags', 'question_bank_item_id')).map(x => x.question_bank_item_id))
const misi = new Set((await semua('paket_topik_item', 'question_bank_item_id')).map(x => x.question_bank_item_id))

const rencana = new Map() // id -> {label, explanation?}
const footer = /\s*\[Sumber soal:([^\]]*)\]\s*$/
for (const b of B) {
  if (b.sumber_soal) continue
  const m = (b.explanation ?? '').match(footer)
  if (m && tag.has(b.id)) {
    const isi = m[1].trim()
    let label, detail
    if (/^BS /.test(isi)) { label = BUKU; detail = isi.replace(/^BS /, '').split(', Buku Siswa')[0] }
    else if (/^MOD /.test(isi)) { label = MODUL; detail = isi.replace(/^MOD /, '').split(', Modul 4')[0] }
    else if (/^Tim penyusun/.test(isi)) { label = 'Sora (Bank Soal)'; detail = '' }
    else if (/TKA SMP Matematika/.test(isi)) { label = TKA; detail = 'Try Out TKA SMP Matematika, no. 12; pilihan gambar' }
    else if (/Simulasi Pusmendik/.test(isi)) { label = SIM; detail = 'disusun ulang menjadi pilih semua jawaban yang benar' }
    else continue
    detail = detail.replace(/\.$/, '').replace(/\s*Kunci dihitung ulang\.?$/, '').trim()
    const dasar = b.explanation.replace(footer, '').trim()
    const baru = `${dasar} [Sumber soal: ${label}${detail ? `; ${detail}` : ''}.]`
    rencana.set(b.id, { label, explanation: baru }); continue
  }
  if (b.paket_kunci && /^(form|doc):/.test(b.paket_kunci)) { rencana.set(b.id, { label: 'Sora (Asesmen)' }); continue }
  if (misi.has(b.id) || b.peruntukan === 'probe') { rencana.set(b.id, { label: 'Sora (Misi)' }); continue }
  if (b.created_at.startsWith('2026-12-09T04:30')) { rencana.set(b.id, { label: 'Sora (Asesmen)' }); continue }
  if (b.status_verifikasi === 'aktif' && b.sumber_pembuatan === 'manual' && tag.has(b.id) && b.created_at.startsWith('2026-12-09')) { rencana.set(b.id, { label: 'Sora (Bank Soal)' }); continue }
}
const hit = {}; for (const { label } of rencana.values()) hit[label] = (hit[label] || 0) + 1
console.log('total baris bank', B.length, '| sudah berlabel', B.filter(b => b.sumber_soal).length)
console.log('rencana label:'); Object.entries(hit).sort((a, b) => b[1] - a[1]).forEach(([k, v]) => console.log(' ', String(v).padStart(5), k))
const sisa = B.filter(b => !b.sumber_soal && !rencana.has(b.id))
const per = {}; for (const b of sisa) { const k = `${b.status_verifikasi}/${b.sumber_pembuatan}/${(b.created_at || '').slice(0, 10)}`; per[k] = (per[k] || 0) + 1 }
console.log('tanpa label (dibiarkan):', sisa.length, per)
if (!tulis) { console.log('Dry-run selesai.'); process.exit(0) }

const kelompok = new Map(); for (const [id, r] of rencana) { if (r.explanation) continue; (kelompok.get(r.label) ?? kelompok.set(r.label, []).get(r.label)).push(id) }
for (const [label, ids] of kelompok) for (let i = 0; i < ids.length; i += 200) {
  const { error } = await db.from('question_bank_items').update({ sumber_soal: label }).in('id', ids.slice(i, i + 200)); if (error) throw error
}
for (const [id, r] of rencana) if (r.explanation) { const { error } = await db.from('question_bank_items').update({ sumber_soal: r.label, explanation: r.explanation }).eq('id', id); if (error) throw error }
console.log('Selesai ditulis.')
