import { wajibAdmin } from '@/lib/wajib-admin'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { createAdminClient } from '@/lib/supabase/server-admin'
import { infoPaket, urutJenjang, urutMapel } from '@/lib/tryout/paket'
import { SegarkanOtomatis } from './SegarkanOtomatis'

export const metadata = { title: 'Skor Langsung Try Out' }
export const dynamic = 'force-dynamic'

interface Soal { id: string; quiz_id: string; type: string; options: unknown; correct_answer: unknown; weight: number | null }
interface Jawab { attempt_id: string; question_id: string; response: unknown }
interface Coba { id: string; quiz_id: string; guest_name: string | null; submitted_at: string | null; total_score: number | null; started_at: string }

const angka = (n: number) => n.toLocaleString('id-ID', { maximumFractionDigits: 1 })

/**
 * Skor langsung semua paket dalam satu jadwal, satu layar: nama, mapel, nilai.
 * Aturan menilai tidak ada di sini; tiap jawaban dinilai `nilai_jawaban_banyak()`
 * di database, fungsi yang sama dengan saat peserta menekan Selesai. Percobaan
 * yang sudah dikirim memakai skor akhirnya. Halaman memuat ulang diri tiap 5 detik.
 */
export default async function SkorLangsungJadwalPage({
  params,
  searchParams,
}: {
  params: Promise<{ id: string }>
  searchParams: Promise<{ jenjang?: string; mapel?: string; urut?: string }>
}) {
  await wajibAdmin()
  const { id } = await params
  const { jenjang: fJenjang, mapel: fMapel, urut } = await searchParams
  const admin = createAdminClient()
  const { data: j } = await admin.from('jadwal_tryout').select('id, nama').eq('id', id).maybeSingle()
  if (!j) notFound()
  const { data: pk } = await admin.from('jadwal_tryout_paket').select('id, quiz_id').eq('jadwal_id', id)
  const paket = (pk ?? []) as { id: string; quiz_id: string }[]
  const quizIds = [...new Set(paket.map((p) => p.quiz_id))]

  const [{ data: kz }, { data: sl }, { data: jw }, { data: cb }] = quizIds.length
    ? await Promise.all([
        admin.from('quizzes').select('id, title, settings').in('id', quizIds),
        admin.from('questions').select('id, quiz_id, type, options, correct_answer, weight').in('quiz_id', quizIds),
        admin.from('answers').select('attempt_id, question_id, response').in('quiz_id', quizIds),
        admin.from('attempts').select('id, quiz_id, guest_name, submitted_at, total_score, started_at').in('jadwal_paket_id', paket.map((p) => p.id)),
      ])
    : [{ data: [] }, { data: [] }, { data: [] }, { data: [] }]

  const kuis = new Map(((kz ?? []) as { id: string; title: string; settings: Record<string, unknown> | null }[]).map((k) => [k.id, k]))
  const soal = (sl ?? []) as Soal[]
  const soalById = new Map(soal.map((s) => [s.id, s]))
  const bobotPaket = new Map<string, number>()
  const jumlahSoal = new Map<string, number>()
  for (const s of soal) {
    bobotPaket.set(s.quiz_id, (bobotPaket.get(s.quiz_id) ?? 0) + Number(s.weight ?? 0))
    jumlahSoal.set(s.quiz_id, (jumlahSoal.get(s.quiz_id) ?? 0) + 1)
  }
  const jawabPerCoba = new Map<string, Jawab[]>()
  for (const a of (jw ?? []) as Jawab[]) {
    if (a.response === null || a.response === undefined || !soalById.has(a.question_id)) continue
    jawabPerCoba.set(a.attempt_id, [...(jawabPerCoba.get(a.attempt_id) ?? []), a])
  }

  const baris = await Promise.all(
    ((cb ?? []) as Coba[]).map(async (c) => {
      const daftar = (jawabPerCoba.get(c.id) ?? []).map((a) => {
        const s = soalById.get(a.question_id)!
        return { tipe: s.type, opsi: s.options, kunci: s.correct_answer, jawaban: a.response, bobot: s.weight }
      })
      let berjalan = 0
      if (daftar.length) {
        const { data } = await admin.rpc('nilai_jawaban_banyak', { p_daftar: daftar })
        berjalan = (Array.isArray(data) ? data : []).reduce((n: number, v: unknown) => n + (v === null || v === undefined ? 0 : Number(v)), 0)
      }
      const selesai = Boolean(c.submitted_at)
      const skor = selesai && c.total_score !== null ? Number(c.total_score) : berjalan
      const bobot = bobotPaket.get(c.quiz_id) ?? 0
      const k = kuis.get(c.quiz_id)
      return {
        c,
        selesai,
        skor,
        bobot,
        nilai: bobot > 0 ? (skor / bobot) * 100 : 0,
        dijawab: daftar.length,
        total: jumlahSoal.get(c.quiz_id) ?? 0,
        info: k ? infoPaket(k.title, k.settings) : null,
      }
    }),
  )
  baris.sort(
    (a, b) =>
      Number(a.selesai) - Number(b.selesai) ||
      (a.info ? urutJenjang(a.info.jenjang) : 9) - (b.info ? urutJenjang(b.info.jenjang) : 9) ||
      (a.info ? urutMapel(a.info.mapel) : 9) - (b.info ? urutMapel(b.info.mapel) : 9) ||
      b.nilai - a.nilai,
  )
  // Pilihan penyaring diambil dari paket di jadwal, bukan dari peserta: mapel yang belum dikerjakan siapa pun tetap bisa dipilih.
  const infoPaketJadwal = quizIds.map((q) => kuis.get(q)).filter((k): k is NonNullable<typeof k> => Boolean(k)).map((k) => infoPaket(k.title, k.settings))
  const jenjangAda = [...new Set(infoPaketJadwal.map((i) => i.jenjang))].sort((a, b) => urutJenjang(a) - urutJenjang(b))
  const mapelAda = [...new Set(infoPaketJadwal.map((i) => i.mapel))].sort((a, b) => urutMapel(a) - urutMapel(b) || a.localeCompare(b))
  const tampil = baris.filter((b) => (!fJenjang || b.info?.jenjang === fJenjang) && (!fMapel || b.info?.mapel === fMapel))
  // Urutan pilihan: kolom diklik sekali = naik/abjad, dua kali = kebalikannya, tiga kali = urutan semula.
  const [kolom, arah] = (urut ?? '').split('-')
  const kunci: Record<string, (b: (typeof baris)[number]) => string | number> = {
    nama: (b) => b.c.guest_name ?? '',
    skor: (b) => b.skor,
    nilai: (b) => b.nilai,
  }
  if (kolom in kunci) {
    const ambil = kunci[kolom]
    const kali = arah === 'z' ? -1 : 1
    tampil.sort((a, b) => {
      const x = ambil(a), y = ambil(b)
      return (typeof x === 'string' ? x.localeCompare(y as string, 'id') : x - (y as number)) * kali
    })
  }
  const linkUrut = (k: string) => href(fJenjang, fMapel, urut === k ? `${k}-z` : urut === `${k}-z` ? '' : k)
  const panah = (k: string) => (urut === k ? '▲' : urut === `${k}-z` ? '▼' : '↕')
  const href = (jenjang?: string, mapel?: string, urutan: string | undefined = urut) => {
    const q = new URLSearchParams()
    if (jenjang) q.set('jenjang', jenjang)
    if (mapel) q.set('mapel', mapel)
    if (urutan) q.set('urut', urutan)
    const t = q.toString()
    return `/admin/jadwal-tryout/${id}/skor${t ? `?${t}` : ''}`
  }
  const chip = (aktif: boolean) =>
    `rounded-full border px-3 py-1 text-xs font-medium ${aktif ? 'border-blue-600 bg-blue-600 text-white' : 'border-slate-300 bg-white text-gray-700 hover:bg-slate-50'}`
  const mengerjakan = tampil.filter((b) => !b.selesai).length

  return (
    <div className="mx-auto max-w-5xl space-y-4">
      <SegarkanOtomatis />
      <div>
        <Link href={`/admin/jadwal-tryout/${id}`} className="text-sm text-blue-700 hover:underline">← {(j as { nama: string }).nama}</Link>
        <h1 className="mt-1 text-xl font-semibold text-gray-900">Skor langsung</h1>
        <p className="text-sm text-gray-500">
          {tampil.length} peserta · {mengerjakan} sedang mengerjakan · {tampil.length - mengerjakan} selesai. Diperbarui otomatis tiap 5 detik. Skor sementara dihitung dari jawaban yang sudah masuk.
        </p>
      </div>
      <div className="flex flex-wrap items-center gap-x-6 gap-y-2">
        <div className="flex flex-wrap items-center gap-1.5">
          <span className="text-xs text-gray-500">Jenjang</span>
          <Link href={href(undefined, fMapel)} className={chip(!fJenjang)}>Semua</Link>
          {jenjangAda.map((j) => (
            <Link key={j} href={href(j, fMapel)} className={chip(fJenjang === j)}>{j}</Link>
          ))}
        </div>
        <div className="flex flex-wrap items-center gap-1.5">
          <span className="text-xs text-gray-500">Mapel</span>
          <Link href={href(fJenjang, undefined)} className={chip(!fMapel)}>Semua</Link>
          {mapelAda.map((m) => (
            <Link key={m} href={href(fJenjang, m)} className={chip(fMapel === m)}>{m}</Link>
          ))}
        </div>
      </div>
      <div className="overflow-hidden rounded-xl border border-slate-200 bg-white">
        <table className="w-full text-sm">
          <thead className="bg-slate-50 text-left text-xs font-medium text-gray-500">
            <tr>
              <th className="px-4 py-1.5">
                <Link href={linkUrut('nama')} className="inline-flex items-center gap-1 hover:text-gray-900" title="Urutkan menurut nama">
                  Nama {panah('nama')}
                </Link>
              </th>
              <th className="px-4 py-1.5">Mata pelajaran</th>
              <th className="px-4 py-1 text-right">Dijawab</th>
              <th className="px-4 py-1.5 text-right">
                <Link href={linkUrut('skor')} className="inline-flex items-center gap-1 hover:text-gray-900" title="Urutkan menurut skor">
                  Skor {panah('skor')}
                </Link>
              </th>
              <th className="px-4 py-1.5 text-right">
                <Link href={linkUrut('nilai')} className="inline-flex items-center gap-1 hover:text-gray-900" title="Urutkan menurut nilai">
                  Nilai {panah('nilai')}
                </Link>
              </th>
              <th className="px-4 py-1.5">Status</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {tampil.length === 0 && (
              <tr><td colSpan={6} className="px-4 py-6 text-gray-500">Tidak ada peserta pada penyaring ini.</td></tr>
            )}
            {tampil.map((b) => (
              <tr key={b.c.id}>
                <td className="px-4 py-1 font-medium text-gray-900">{b.c.guest_name ?? '—'}</td>
                <td className="px-4 py-1 text-gray-700">
                  {b.info ? `${b.info.mapel} · ${b.info.jenjang}${b.info.kelas ? ` Kelas ${b.info.kelas}` : ''}` : '—'}
                </td>
                <td className="px-4 py-1 text-right tabular-nums text-gray-600">{b.dijawab} / {b.total}</td>
                <td className="px-4 py-1 text-right tabular-nums text-gray-700">{angka(b.skor)} / {angka(b.bobot)}</td>
                <td className="px-4 py-1 text-right text-base font-semibold tabular-nums text-blue-800">{angka(b.nilai)}</td>
                <td className="px-4 py-2">
                  <span className={`rounded-full px-2.5 py-0.5 text-xs font-medium ${b.selesai ? 'bg-green-100 text-green-700' : 'bg-blue-100 text-blue-700'}`}>
                    {b.selesai ? 'Selesai' : 'Mengerjakan'}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}
