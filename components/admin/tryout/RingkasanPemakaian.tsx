import type { Pemakaian } from '@/lib/persiapan-tka/pemakaian'
import { NAMA_PRODUK } from '@/lib/persiapan-tka/merek'

/** Ringkasan di atas halaman SiapTKA admin. `p: null` = datanya gagal dibaca; jangan tampilkan nol. */
export default function RingkasanPemakaian({ p }: { p: Pemakaian | null }) {
  if (!p) return <p className="rounded-2xl border border-amber-300 bg-amber-50 p-4 text-sm text-amber-950">Ringkasan pemakaian belum bisa dibaca. Coba muat ulang halaman ini.</p>
  const rincian = [...p.tryOutPerJenjang.map((j) => `${j.anak} ${j.jenjang}`), ...(p.tryOutBimbel > 0 ? [`${p.tryOutBimbel} di antaranya siswa bimbel`] : [])].join(', ')
  const angka: { label: string; n: number; ket?: string }[] = [
    { label: 'Mengerjakan try out', n: p.tryOut, ket: rincian },
    { label: 'Mendaftar sendiri', n: p.daftarSendiri },
    { label: `Punya rencana ${NAMA_PRODUK}`, n: p.punyaRencana },
    { label: 'Mulai latihan harian', n: p.mulaiLatihan, ket: 'minimal satu soal dijawab' },
    { label: 'Menyelesaikan sesi', n: p.selesaiSesi, ket: 'minimal satu sesi latihan' },
    { label: 'Membayar', n: p.membayar },
  ]
  return (
    <section aria-labelledby="ringkasan-pemakaian" className="rounded-2xl border border-slate-200 bg-white p-5">
      <h2 id="ringkasan-pemakaian" className="font-medium text-gray-900">Ringkasan pemakaian</h2>
      <p className="mt-0.5 text-sm text-gray-500">Jumlah anak sampai hari ini, termasuk siswa bimbel. Akun penguji tidak dihitung.</p>
      <dl className="mt-4 grid grid-cols-2 gap-x-4 gap-y-5 sm:grid-cols-3">
        {angka.map((a) => (
          <div key={a.label} className="flex flex-col">
            <dt className="text-sm text-gray-700">{a.label}</dt>
            <dd className="text-2xl font-semibold tabular-nums text-gray-900">{a.n}</dd>
            {a.ket && <dd className="text-sm text-gray-500">{a.ket}</dd>}
          </div>
        ))}
      </dl>
      {(p.belumTryOut.length > 0 || p.belumLatihan.length > 0) && (
        <div className="mt-5 space-y-1 border-t border-slate-200 pt-4 text-sm text-gray-700">
          {p.belumTryOut.length > 0 && <p><span className="font-medium text-gray-900">Mendaftar sendiri, belum try out:</span> {p.belumTryOut.join(', ')}</p>}
          {p.belumLatihan.length > 0 && <p><span className="font-medium text-gray-900">Punya rencana, belum mulai latihan:</span> {p.belumLatihan.join(', ')}</p>}
        </div>
      )}
    </section>
  )
}
