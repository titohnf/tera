import { wajibAdmin } from '@/lib/wajib-admin'
import Link from 'next/link'
import { createAdminClient } from '@/lib/supabase/server-admin'
import { buatJadwal } from '@/lib/actions/admin/jadwal-tryout'
import { belumDijadwalkan, hariWib, jamWib } from '@/lib/tryout/paket'
import { JADWAL_PINTU_MASUK } from '@/lib/tryout/pintu-masuk'
import { NAMA_PRODUK } from '@/lib/persiapan-tka/merek'

export const metadata = { title: 'Jadwal Try Out' }
export const dynamic = 'force-dynamic'

interface BarisJadwal {
  id: string
  nama: string
  catatan: string | null
  status: 'aktif' | 'arsip'
  created_at: string
  jadwal_tryout_paket: { id: string; opens_at: string | null; closes_at: string | null; created_at: string }[]
}

/**
 * Jadwal Try Out: sebuah try out bersama (mis. "Try Out Bersama Januari 2027") berisi paket-paket mapel,
 * tiap paket dengan jam buka/tutup sendiri. Paket yang sama bisa dipakai lagi di jadwal berikutnya.
 * Isi dan jam diatur di halaman jadwalnya. Jam diisi dalam WIB.
 */
export default async function JadwalTryOutPage({ searchParams }: { searchParams: Promise<{ galat?: string }> }) {
  await wajibAdmin()
  const { galat } = await searchParams
  const admin = createAdminClient()
  const { data, error } = await admin
    .from('jadwal_tryout')
    .select('id, nama, catatan, status, created_at, jadwal_tryout_paket(id, opens_at, closes_at, created_at)')
    .order('created_at', { ascending: false })

  if (error) {
    return (
      <div className="space-y-3">
        <h1 className="text-xl font-semibold text-gray-900">Jadwal Try Out</h1>
        <div className="rounded-2xl border border-amber-200 bg-amber-50 p-5 text-sm text-amber-900">
          Tabel jadwal belum ada di database. Jalankan migrasi <code className="rounded bg-white px-1">238_jadwal_tryout.sql</code> lebih dulu,
          lalu muat ulang halaman ini.
        </div>
      </div>
    )
  }

  const tersimpan = (data ?? []) as unknown as BarisJadwal[]
  // Jadwal pintu masuk SiapTKA bukan acara: ia hanya membuka Try Out 1 untuk pendaftar baru, jadi tampil terpisah.
  const pintu = tersimpan.find((j) => j.nama === JADWAL_PINTU_MASUK) ?? null
  const jadwal = tersimpan.filter((j) => j !== pintu)
  const sekarang = Date.now()
  const aktif = jadwal.filter((j) => j.status === 'aktif')
  const arsip = jadwal.filter((j) => j.status === 'arsip')
  const selesai = aktif.filter((j) => keadaan(j).teks === 'Selesai')
  const mendatang = aktif.filter((j) => keadaan(j).teks !== 'Selesai')

  function rentang(j: BarisJadwal): string {
    const terjadwal = j.jadwal_tryout_paket.filter((p) => !belumDijadwalkan(p))
    const buka = terjadwal.map((p) => p.opens_at).filter((x): x is string => !!x).sort()
    const tutup = terjadwal.map((p) => p.closes_at).filter((x): x is string => !!x).sort()
    if (buka.length === 0) return 'Jam belum diatur'
    const awal = buka[0]
    const akhir = tutup.length ? tutup[tutup.length - 1] : buka[buka.length - 1]
    const mulai = hariWib(awal) === hariWib(akhir) ? '' : ` – ${hariWib(akhir)}`
    return `${hariWib(awal)}, ${jamWib(awal)}${mulai} WIB`
  }
  function keadaan(j: BarisJadwal): { teks: string; kelas: string } {
    if (j.jadwal_tryout_paket.length === 0) return { teks: 'Kosong', kelas: 'bg-slate-100 text-slate-600' }
    // Paket yang jamnya belum diisi tertutup sementara; jangan dihitung sebagai "selesai".
    const terjadwal = j.jadwal_tryout_paket.filter((p) => !belumDijadwalkan(p))
    if (terjadwal.length === 0) return { teks: 'Jam belum diatur', kelas: 'bg-amber-100 text-amber-800' }
    const buka = terjadwal.map((p) => (p.opens_at ? new Date(p.opens_at).getTime() : null))
    const tutup = terjadwal.map((p) => (p.closes_at ? new Date(p.closes_at).getTime() : null))
    if (tutup.every((t) => t !== null && t < sekarang)) return { teks: 'Selesai', kelas: 'bg-slate-100 text-slate-600' }
    if (buka.some((b) => b === null || b <= sekarang)) return { teks: 'Berjalan', kelas: 'bg-green-100 text-green-700' }
    return { teks: 'Akan datang', kelas: 'bg-blue-100 text-blue-700' }
  }

  const Kartu = ({ j }: { j: BarisJadwal }) => {
    const k = keadaan(j)
    return (
      <Link href={`/admin/jadwal-tryout/${j.id}`} className="block rounded-2xl border border-slate-200 bg-white p-5 transition hover:border-blue-300 hover:shadow-sm">
        <div className="flex flex-wrap items-start justify-between gap-2">
          <p className="font-medium text-gray-900">{j.nama}</p>
          <span className={`rounded-full px-2.5 py-0.5 text-xs font-medium ${k.kelas}`}>{k.teks}</span>
        </div>
        <p className="mt-1 text-sm text-gray-500">{j.jadwal_tryout_paket.length} paket · {rentang(j)}</p>
        {j.catatan && <p className="mt-1 text-xs text-gray-400">{j.catatan}</p>}
      </Link>
    )
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-xl font-semibold text-gray-900">Jadwal Try Out</h1>
        <p className="mt-1 text-sm text-gray-600">
          Untuk try out bersama pada tanggal tertentu, semua jenjang dan pelajaran. Buat jadwal, isi paket dan jamnya, bagikan kode, lalu buka hasilnya setelah selesai.
        </p>
      </div>

      {galat && (
        <p className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
          {galat === 'nama' ? 'Jadwal belum dibuat: nama jadwal wajib diisi.' : 'Jadwal belum dibuat: gagal menyimpan ke database. Coba lagi.'}
        </p>
      )}

      <details open={mendatang.length === 0 || !!galat} className="rounded-2xl border border-slate-200 bg-white p-5">
        <summary className="cursor-pointer text-sm font-medium text-gray-900">Buat jadwal baru</summary>
      <form action={buatJadwal} className="mt-4 space-y-3">
        <div className="flex flex-wrap items-end gap-3">
          <label className="flex min-w-[16rem] flex-1 flex-col gap-1 text-xs text-gray-600">
            Nama jadwal
            <input name="nama" required maxLength={120} placeholder="Try Out Bersama Januari 2027" className="rounded-lg border border-slate-300 px-3 py-2 text-sm text-gray-900" />
          </label>
          <label className="flex min-w-[12rem] flex-1 flex-col gap-1 text-xs text-gray-600">
            Catatan (opsional)
            <input name="catatan" maxLength={200} className="rounded-lg border border-slate-300 px-3 py-2 text-sm text-gray-900" />
          </label>
        </div>
        {jadwal.length > 0 && (
          <div className="flex flex-wrap items-end gap-3 border-t border-slate-100 pt-3">
            <label className="flex min-w-[16rem] flex-col gap-1 text-xs text-gray-600">
              Salin paket dari jadwal (opsional)
              <select name="salin_dari" defaultValue="" className="rounded-lg border border-slate-300 px-3 py-2 text-sm text-gray-900">
                <option value="">Mulai kosong</option>
                {jadwal.map((j) => <option key={j.id} value={j.id}>{j.nama} ({j.jadwal_tryout_paket.length} paket)</option>)}
              </select>
            </label>
            <label className="flex flex-col gap-1 text-xs text-gray-600">
              Tanggal pelaksanaan baru
              <input type="date" name="tanggal" className="rounded-lg border border-slate-300 px-3 py-2 text-sm text-gray-900" />
            </label>
            <p className="max-w-xs text-xs text-gray-400">Bila tanggal diisi, jam tiap paket ikut bergeser ke tanggal itu dengan jam yang sama. Kosong = jam diisi sendiri.</p>
          </div>
        )}
        <button type="submit" className="rounded-lg bg-blue-600 px-4 py-2 text-sm font-medium text-white hover:bg-blue-700">Buat jadwal</button>
      </form>
      </details>

      <section className="space-y-3">
        <h2 className="text-lg font-semibold text-gray-900">Berjalan dan akan datang</h2>
        {mendatang.length === 0 ? (
          <p className="rounded-2xl border border-slate-200 bg-white p-5 text-sm text-gray-600">Belum ada try out yang dijadwalkan. Buat jadwal baru di atas.</p>
        ) : (
          <div className="grid gap-3 md:grid-cols-2">{mendatang.map((j) => <Kartu key={j.id} j={j} />)}</div>
        )}
      </section>

      {selesai.length > 0 && (
        <section className="space-y-3">
          <h2 className="text-lg font-semibold text-gray-900">Sudah selesai</h2>
          <div className="grid gap-3 md:grid-cols-2">{selesai.map((j) => <Kartu key={j.id} j={j} />)}</div>
        </section>
      )}

      {pintu && (
        <p className="rounded-2xl border border-slate-200 bg-slate-50 p-4 text-sm text-gray-700">
          Try Out 1 untuk pendaftar {NAMA_PRODUK} {pintu.status === 'aktif' && keadaan(pintu).teks === 'Berjalan' ? 'terbuka terus sampai menjelang TKA' : 'sedang ditutup, jadi orang tua belum bisa mendaftar sendiri'}. Ini diatur otomatis dan tidak perlu diubah untuk membuat jadwal.{' '}
          <Link href={`/admin/jadwal-tryout/${pintu.id}`} className="font-medium text-blue-700 hover:underline">Lihat pengaturannya</Link>
        </p>
      )}

      {arsip.length > 0 && (
        <details className="rounded-2xl border border-slate-200 bg-white p-5">
          <summary className="cursor-pointer text-sm font-medium text-gray-700">Diarsipkan ({arsip.length})</summary>
          <div className="mt-3 grid gap-3 md:grid-cols-2">{arsip.map((j) => <Kartu key={j.id} j={j} />)}</div>
        </details>
      )}
    </div>
  )
}
