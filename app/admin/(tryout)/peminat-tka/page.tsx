import { createAdminClient } from '@/lib/supabase/server-admin'
import { wajibAdmin } from '@/lib/wajib-admin'

export const metadata = { title: 'Peminat TKA' }
export const dynamic = 'force-dynamic'

const waktuWib = (iso: string) => new Date(iso).toLocaleString('id-ID', { timeZone: 'Asia/Jakarta', day: 'numeric', month: 'short', year: 'numeric', hour: '2-digit', minute: '2-digit' })

/** Orang tua yang menunggu pelajaran lain, dari formulir "Kabari saya" di halaman depan tka.bimbeltera.com. */
export default async function PeminatTka() {
  await wajibAdmin()
  const { data, error } = await createAdminClient().from('tka_peminat').select('id,jenjang,wa,dibuat_pada').order('dibuat_pada', { ascending: false }).limit(1000)
  const baris = (data ?? []) as { id: string; jenjang: string; wa: string; dibuat_pada: string }[]
  const jumlah = ['SD', 'SMP', 'SMA'].map((j) => `${j} ${baris.filter((b) => b.jenjang === j).length}`).join(', ')
  return (
    <div className="space-y-4">
      <div>
        <h1 className="text-xl font-bold tracking-tight text-gray-900">Peminat TKA</h1>
        <p className="mt-0.5 text-sm text-gray-500">Orang tua yang minta dikabari saat pelajaran lain siap.{baris.length > 0 && ` ${jumlah}.`}</p>
      </div>
      {error ? (
        <p className="rounded-xl bg-amber-50 p-5 text-sm text-amber-900 ring-1 ring-amber-200">Daftarnya belum bisa dibuka. Pastikan migrasi 289 sudah dijalankan.</p>
      ) : baris.length === 0 ? (
        <p className="rounded-xl bg-white p-5 text-sm text-gray-600 shadow-sm ring-1 ring-slate-200">Belum ada yang mendaftar.</p>
      ) : (
        <div className="overflow-x-auto rounded-xl bg-white shadow-sm ring-1 ring-slate-200">
          <table className="min-w-full text-left text-sm">
            <thead className="bg-slate-50 text-xs uppercase tracking-wide text-slate-500">
              <tr>
                <th className="px-4 py-2">Nomor WhatsApp</th>
                <th className="px-4 py-2">Jenjang</th>
                <th className="px-4 py-2">Waktu</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {baris.map((b) => (
                <tr key={b.id}>
                  <td className="px-4 py-2"><a href={`https://wa.me/${b.wa}`} target="_blank" rel="noopener noreferrer" className="font-medium text-blue-700 underline underline-offset-4">+{b.wa}</a></td>
                  <td className="px-4 py-2 text-gray-700">{b.jenjang}</td>
                  <td className="px-4 py-2 text-gray-700">{waktuWib(b.dibuat_pada)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  )
}
