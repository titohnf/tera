import { wajibAdmin } from '@/lib/wajib-admin'
import { createAdminClient } from '@/lib/supabase/server-admin'
import { selisihHari } from '@/lib/persiapan-tka/jadwal'
import { NAMA_PRODUK } from '@/lib/persiapan-tka/merek'

export const metadata = { title: `Kehadiran ${NAMA_PRODUK}` }
export const dynamic = 'force-dynamic'

const hariWib = (iso: string) => new Date(new Date(iso).getTime() + 7 * 3600e3).toISOString().slice(0, 10)

interface Baris {
  nama: string
  status: string
  hariKe: number
  mulai: string
  selesaiTerakhir: string | null
  selesaiDuaMinggu: number
  persenIsi: number
  hariTakMengerjakan: number
}

/**
 * Kehadiran Persiapan TKA: satu baris per anak yang paketnya aktif atau dijeda. "Persen hari terisi" =
 * sesi yang selesai (termasuk hari istirahat) dibanding hari kalender sejak mulai. Merah bila tiga hari
 * atau lebih tidak ada sesi yang selesai: saatnya admin menghubungi orang tua.
 */
export default async function KehadiranPersiapan() {
  await wajibAdmin()
  const admin = createAdminClient()
  const { data: rc } = await admin
    .from('tka_rencana')
    .select('id,learner_id,status,hari_ke,mulai,learner:learners!inner(name,penguji)')
    .eq('mapel', 'Matematika')
    .in('status', ['aktif', 'jeda'])
    .not('learner.penguji', 'is', true)
  const rencana = (rc ?? []) as unknown as { id: string; learner_id: string; status: string; hari_ke: number; mulai: string; learner: { name: string } | { name: string }[] | null }[]
  const ids = rencana.map((r) => r.id)
  const { data: ss } = ids.length
    ? await admin.from('tka_sesi_harian').select('rencana_id,selesai_pada').in('rencana_id', ids).not('selesai_pada', 'is', null)
    : { data: [] }
  const sesi = new Map<string, string[]>()
  for (const s of (ss ?? []) as { rencana_id: string; selesai_pada: string }[]) sesi.set(s.rencana_id, [...(sesi.get(s.rencana_id) ?? []), hariWib(s.selesai_pada)])

  const hariIni = hariWib(new Date().toISOString())
  const baris: Baris[] = rencana
    .map((r) => {
      const hari = sesi.get(r.id) ?? []
      const terakhir = hari.length ? [...hari].sort().at(-1)! : null
      const lama = Math.max(1, selisihHari(r.mulai, hariIni) + 1)
      const nama = Array.isArray(r.learner) ? r.learner[0]?.name : r.learner?.name
      return {
        nama: nama ?? 'Peserta',
        status: r.status,
        hariKe: r.hari_ke,
        mulai: r.mulai,
        selesaiTerakhir: terakhir,
        selesaiDuaMinggu: hari.filter((h) => selisihHari(h, hariIni) < 14).length,
        persenIsi: Math.min(100, Math.round((new Set(hari).size / lama) * 100)),
        hariTakMengerjakan: terakhir ? selisihHari(terakhir, hariIni) : lama,
      }
    })
    .sort((a, b) => b.hariTakMengerjakan - a.hariTakMengerjakan)

  return (
    <div className="space-y-4">
      <div>
        <h1 className="text-xl font-bold tracking-tight text-gray-900">Kehadiran {NAMA_PRODUK}</h1>
        <p className="mt-0.5 text-sm text-gray-500">Matematika SD, tanpa akun penguji. Merah bila tiga hari atau lebih tidak ada sesi yang selesai.</p>
      </div>
      {baris.length === 0 ? (
        <p className="rounded-xl bg-white p-5 text-sm text-gray-600 shadow-sm ring-1 ring-slate-200">Belum ada anak yang paketnya dibuka. Siapkan rencananya di tab Anak.</p>
      ) : (
        <div className="overflow-x-auto rounded-xl bg-white shadow-sm ring-1 ring-slate-200">
          <table className="min-w-full text-left text-sm">
            <thead className="bg-slate-50 text-xs uppercase tracking-wide text-slate-500">
              <tr>
                <th className="px-4 py-2">Anak</th>
                <th className="px-4 py-2">Status</th>
                <th className="px-4 py-2">Hari ke-</th>
                <th className="px-4 py-2">Terakhir selesai</th>
                <th className="px-4 py-2">Sesi 14 hari</th>
                <th className="px-4 py-2">Hari terisi</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {baris.map((b) => {
                const merah = b.status === 'aktif' && b.hariTakMengerjakan >= 3
                return (
                  <tr key={`${b.nama}-${b.mulai}`} className={merah ? 'bg-red-50' : ''}>
                    <td className="px-4 py-2 font-medium text-gray-900">{b.nama}</td>
                    <td className="px-4 py-2 text-gray-700">{b.status === 'aktif' ? 'Aktif' : 'Dijeda'}</td>
                    <td className="px-4 py-2 text-gray-700">{b.hariKe}</td>
                    <td className={`px-4 py-2 ${merah ? 'font-semibold text-red-700' : 'text-gray-700'}`}>
                      {b.selesaiTerakhir ? `${b.selesaiTerakhir} (${b.hariTakMengerjakan} hari lalu)` : `belum pernah (sejak ${b.mulai})`}
                    </td>
                    <td className="px-4 py-2 text-gray-700">{b.selesaiDuaMinggu}</td>
                    <td className="px-4 py-2 text-gray-700">{b.persenIsi}%</td>
                  </tr>
                )
              })}
            </tbody>
          </table>
        </div>
      )}
    </div>
  )
}
