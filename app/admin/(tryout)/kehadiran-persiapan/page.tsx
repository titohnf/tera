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
  menit: number | null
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
    .select('id,learner_id,status,hari_ke,mulai,learner:learners(name)')
    .eq('mapel', 'Matematika')
    .in('status', ['aktif', 'jeda'])
  const rencana = (rc ?? []) as unknown as { id: string; learner_id: string; status: string; hari_ke: number; mulai: string; learner: { name: string } | { name: string }[] | null }[]
  const ids = rencana.map((r) => r.id)
  const { data: ss } = ids.length
    ? await admin.from('tka_sesi_harian').select('id,rencana_id,selesai_pada').in('rencana_id', ids).not('selesai_pada', 'is', null)
    : { data: [] }
  const sesi = new Map<string, string[]>()
  for (const s of (ss ?? []) as { rencana_id: string; selesai_pada: string }[]) sesi.set(s.rencana_id, [...(sesi.get(s.rencana_id) ?? []), hariWib(s.selesai_pada)])

  const hariIni = hariWib(new Date().toISOString())
  // Lama pengerjaan (jawaban pertama sampai terakhir) sesi 14 hari terakhir: sesi yang selesai terlalu cepat bisa berarti asal klik.
  const sesiBaru = ((ss ?? []) as { id: string; rencana_id: string; selesai_pada: string }[]).filter((s) => selisihHari(hariWib(s.selesai_pada), hariIni) < 14)
  const waktu = new Map<string, number[]>()
  for (let dari = 0; sesiBaru.length > 0; dari += 1000) {
    const { data: jj } = await admin.from('tka_jawaban').select('sesi_id,butir_id,dijawab_pada').in('sesi_id', sesiBaru.map((s) => s.id)).order('sesi_id').order('butir_id').range(dari, dari + 999)
    for (const j of (jj ?? []) as { sesi_id: string; dijawab_pada: string }[]) waktu.set(j.sesi_id, [...(waktu.get(j.sesi_id) ?? []), Date.parse(j.dijawab_pada)])
    if ((jj ?? []).length < 1000) break
  }
  const menitTengah = (rencanaId: string): number | null => {
    const m = sesiBaru.filter((s) => s.rencana_id === rencanaId).map((s) => waktu.get(s.id) ?? []).filter((w) => w.length >= 2).map((w) => (Math.max(...w) - Math.min(...w)) / 60000).sort((a, b) => a - b)
    return m.length > 0 ? Math.round(m[Math.floor((m.length - 1) / 2)]) : null
  }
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
        menit: menitTengah(r.id),
        hariTakMengerjakan: terakhir ? selisihHari(terakhir, hariIni) : lama,
      }
    })
    .sort((a, b) => b.hariTakMengerjakan - a.hariTakMengerjakan)

  return (
    <div className="space-y-4">
      <div>
        <h1 className="text-xl font-bold tracking-tight text-gray-900">Kehadiran {NAMA_PRODUK}</h1>
        <p className="mt-0.5 text-sm text-gray-500">Matematika SD. Merah bila tiga hari atau lebih tidak ada sesi yang selesai.</p>
      </div>
      {baris.length === 0 ? (
        <p className="rounded-xl bg-white p-5 text-sm text-gray-600 shadow-sm ring-1 ring-slate-200">Belum ada anak yang paketnya dibuka. Buka paket di halaman Peserta.</p>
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
                <th className="px-4 py-2">Menit per sesi</th>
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
                    <td className={`px-4 py-2 ${b.menit !== null && b.menit < 4 ? 'font-semibold text-amber-800' : 'text-gray-700'}`}>{b.menit === null ? '-' : b.menit < 4 ? `${b.menit} (terlalu cepat?)` : b.menit}</td>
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
