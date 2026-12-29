import { wajibAdmin } from '@/lib/wajib-admin'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { createAdminClient } from '@/lib/supabase/server-admin'
import {
  aturJamPaketJadwal,
  hapusJadwal,
  keluarkanPaketDariJadwal,
  tambahPaketKeJadwal,
  ubahJadwal,
} from '@/lib/actions/admin/jadwal-tryout'
import { aturHasilDibuka } from '@/lib/actions/admin/peserta-tryout'
import { TRYOUT_PATH } from '@/lib/tryout/alamat'
import { JADWAL_PINTU_MASUK } from '@/lib/tryout/pintu-masuk'
import { NAMA_PRODUK } from '@/lib/persiapan-tka/merek'
import LangkahJadwal from '@/components/admin/tryout/LangkahJadwal'
import { belumDijadwalkan, hariWib, infoPaket, jamWib, keInputWib, urutJenjang, urutMapel } from '@/lib/tryout/paket'

export const metadata = { title: 'Jadwal Try Out' }
export const dynamic = 'force-dynamic'

interface Kuis { id: string; title: string; status: string; settings: Record<string, unknown> | null }
interface BarisPaket { id: string; quiz_id: string; urutan: number; opens_at: string | null; closes_at: string | null; created_at: string; hasil_dibuka: boolean }

export default async function DetailJadwalTryOutPage({ params }: { params: Promise<{ id: string }> }) {
  await wajibAdmin()
  const { id } = await params
  const admin = createAdminClient()
  const { data: j } = await admin.from('jadwal_tryout').select('id, nama, catatan, status').eq('id', id).maybeSingle()
  if (!j) notFound()
  const jadwal = j as { id: string; nama: string; catatan: string | null; status: 'aktif' | 'arsip' }

  const [{ data: pk }, { data: semua }, { data: dipakai }] = await Promise.all([
    admin.from('jadwal_tryout_paket').select('id, quiz_id, urutan, opens_at, closes_at, created_at, hasil_dibuka').eq('jadwal_id', id),
    admin.from('quizzes').select('id, title, status, settings').eq('kind', 'tryout').in('status', ['published', 'draft']),
    admin.from('jadwal_tryout_paket').select('quiz_id').neq('jadwal_id', id),
  ])
  const paket = ((pk ?? []) as BarisPaket[]).slice()
  const kuis = new Map(((semua ?? []) as Kuis[]).map((k) => [k.id, k]))
  const pakaiDiLain = new Map<string, number>()
  for (const d of (dipakai ?? []) as { quiz_id: string }[]) pakaiDiLain.set(d.quiz_id, (pakaiDiLain.get(d.quiz_id) ?? 0) + 1)

  // Percobaan yang sudah selesai per paket-di-jadwal (menentukan boleh tidaknya paket dikeluarkan).
  const selesai = new Map<string, number>()
  const mulai = new Map<string, number>()
  if (paket.length) {
    const { data: at } = await admin.from('attempts').select('jadwal_paket_id, submitted_at').in('jadwal_paket_id', paket.map((p) => p.id))
    for (const a of (at ?? []) as { jadwal_paket_id: string; submitted_at: string | null }[]) {
      mulai.set(a.jadwal_paket_id, (mulai.get(a.jadwal_paket_id) ?? 0) + 1)
      if (a.submitted_at) selesai.set(a.jadwal_paket_id, (selesai.get(a.jadwal_paket_id) ?? 0) + 1)
    }
  }
  const adaPercobaan = [...mulai.values()].some((n) => n > 0)
  const pintuMasuk = jadwal.nama === JADWAL_PINTU_MASUK
  const tanpaJam = paket.filter((p) => belumDijadwalkan(p)).length
  const belumDibuka = paket.filter((p) => !p.hasil_dibuka).length
  const kirim = [...selesai.values()].reduce((n, x) => n + x, 0)

  const baris = paket
    .map((p) => {
      const k = kuis.get(p.quiz_id)
      return { p, judul: k?.title ?? '(paket tidak lagi terbit)', info: k ? infoPaket(k.title, k.settings) : null }
    })
    .sort((a, b) => {
      const ao = a.p.opens_at ? new Date(a.p.opens_at).getTime() : Infinity
      const bo = b.p.opens_at ? new Date(b.p.opens_at).getTime() : Infinity
      return ao - bo || a.p.urutan - b.p.urutan
    })

  const sudahMasuk = new Set(paket.map((p) => p.quiz_id))
  const tersedia = [...kuis.values()]
    .filter((k) => !sudahMasuk.has(k.id))
    .map((k) => ({ k, ...infoPaket(k.title, k.settings) }))
    .sort((a, b) => urutJenjang(a.jenjang) - urutJenjang(b.jenjang) || urutMapel(a.mapel) - urutMapel(b.mapel) || a.mapel.localeCompare(b.mapel))
  const kelompok = new Map<string, typeof tersedia>()
  for (const t of tersedia) kelompok.set(t.jenjang, [...(kelompok.get(t.jenjang) ?? []), t])

  const sekarang = Date.now()
  const status = (p: BarisPaket) => {
    if (belumDijadwalkan(p)) return { teks: 'Jam belum diatur · tertutup', kelas: 'bg-amber-100 text-amber-800' }
    const b = p.opens_at ? new Date(p.opens_at).getTime() : null
    const t = p.closes_at ? new Date(p.closes_at).getTime() : null
    if (t !== null && t < sekarang) return { teks: 'Sudah ditutup', kelas: 'bg-slate-100 text-slate-600' }
    if (b !== null && b > sekarang) return { teks: 'Belum dibuka', kelas: 'bg-blue-100 text-blue-700' }
    return { teks: 'Sedang dibuka', kelas: 'bg-green-100 text-green-700' }
  }

  return (
    <div className="space-y-6">
      <div>
        <Link href="/admin/jadwal-tryout" className="text-sm text-blue-600 hover:underline">← Semua jadwal</Link>
        <h1 className="mt-1 text-xl font-semibold text-gray-900">{jadwal.nama}</h1>
      </div>

      {pintuMasuk ? (
        <p className="rounded-2xl border border-amber-300 bg-amber-50 p-4 text-sm text-amber-950">
          Jadwal ini dipakai {NAMA_PRODUK} untuk membuka Try Out 1 bagi pendaftar baru, jadi namanya tidak bisa diganti. Kalau jamnya ditutup atau statusnya diarsipkan, pendaftaran {NAMA_PRODUK} ikut tertutup.
        </p>
      ) : (
        <LangkahJadwal
          langkah={[
            { teks: 'Pilih paket', ket: paket.length > 0 ? `${paket.length} paket` : 'Di bagian "Tambah paket"', selesai: paket.length > 0 },
            { teks: 'Isi jam buka', ket: tanpaJam > 0 ? `${tanpaJam} paket belum punya jam` : 'Dalam WIB', selesai: paket.length > 0 && tanpaJam === 0 },
            { teks: 'Bagikan kode', ket: kirim > 0 ? `${kirim} jawaban sudah masuk` : 'Kirim lewat WhatsApp', selesai: kirim > 0, href: '/admin/peserta-tryout' },
            { teks: 'Buka hasil', ket: belumDibuka === 0 && paket.length > 0 ? 'Nilai sudah bisa dilihat anak' : 'Setelah semua sesi selesai, supaya pembahasan tidak bocor', selesai: paket.length > 0 && belumDibuka === 0 },
          ]}
        />
      )}

      <form action={ubahJadwal} className="flex flex-wrap items-end gap-3 rounded-2xl border border-slate-200 bg-white p-5">
        <input type="hidden" name="id" value={jadwal.id} />
        <label className="flex min-w-[14rem] flex-1 flex-col gap-1 text-xs text-gray-600">
          Nama jadwal
          <input name="nama" required readOnly={pintuMasuk} defaultValue={jadwal.nama} maxLength={120} className="rounded-lg border border-slate-300 px-3 py-2 text-sm text-gray-900 read-only:bg-slate-100 read-only:text-gray-600" />
        </label>
        <label className="flex min-w-[12rem] flex-1 flex-col gap-1 text-xs text-gray-600">
          Catatan
          <input name="catatan" defaultValue={jadwal.catatan ?? ''} maxLength={200} className="rounded-lg border border-slate-300 px-3 py-2 text-sm text-gray-900" />
        </label>
        <label className="flex flex-col gap-1 text-xs text-gray-600">
          Status
          <select name="status" defaultValue={jadwal.status} className="rounded-lg border border-slate-300 px-3 py-2 text-sm text-gray-900">
            <option value="aktif">Aktif</option>
            <option value="arsip">Diarsipkan (tidak dipakai lagi)</option>
          </select>
        </label>
        <button type="submit" className="rounded-lg bg-blue-600 px-4 py-2 text-sm font-medium text-white hover:bg-blue-700">Simpan</button>
      </form>

      <section className="space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h2 className="text-base font-semibold text-gray-900">Paket di jadwal ini ({baris.length})</h2>
          {baris.length > 0 && (
            <Link href={`/admin/jadwal-tryout/${jadwal.id}/skor`} className="rounded-lg bg-blue-600 px-3 py-1.5 text-sm font-medium text-white hover:bg-blue-700">
              Skor langsung semua paket →
            </Link>
          )}
        </div>
        {baris.length === 0 ? (
          <p className="rounded-2xl border border-slate-200 bg-white p-6 text-sm text-gray-500">Belum ada paket. Pilih paket di bagian bawah.</p>
        ) : (
          <p className="text-sm text-gray-600">Jam dalam WIB. Jam buka kosong = langsung terbuka. Jam tutup kosong = 23.59 di hari yang sama.</p>
        )}
        {baris.length > 0 && (
          baris.map(({ p, judul, info }) => {
            const s = status(p)
            const mulaiN = mulai.get(p.id) ?? 0
            const selesaiN = selesai.get(p.id) ?? 0
            return (
              <div key={p.id} className="rounded-2xl border border-slate-200 bg-white p-5">
                <div className="flex flex-wrap items-start justify-between gap-2">
                  <div>
                    <p className="font-medium text-gray-900">
                      {info ? info.mapel : judul} {info && <span className="text-gray-500">· {info.jenjang}{info.kelas ? ` Kelas ${info.kelas}` : ''}</span>}
                      <span className={`ml-2 rounded-full px-2.5 py-0.5 text-xs font-medium ${s.kelas}`}>{s.teks}</span>
                    </p>
                    <p className="mt-0.5 text-xs text-gray-500">
                      {judul}
                      {kuis.get(p.quiz_id)?.status === 'draft' ? ' (draf: belum terbit, peserta belum melihatnya)' : ''}
                      {info?.menit ? ` · ${info.menit} menit` : ''}
                      {' · '}
                      {belumDijadwalkan(p)
                        ? 'isi jam di bawah supaya paket dibuka (kosongkan keduanya = terbuka tanpa menunggu)'
                        : <>
                            {p.opens_at ? `dibuka ${hariWib(p.opens_at)} pukul ${jamWib(p.opens_at)} WIB` : 'tanpa jam buka'}
                            {p.closes_at ? `, ditutup pukul ${jamWib(p.closes_at)} WIB` : ''}
                          </>}
                      {' · '}
                      {mulaiN} mulai, {selesaiN} selesai
                    </p>
                  </div>
                  <a href={`${TRYOUT_PATH}/dashboard/quizzes/${p.quiz_id}/live`} target="_blank" rel="noopener noreferrer" className="rounded-lg border border-slate-300 px-3 py-1.5 text-sm font-medium text-gray-700 hover:bg-slate-50">
                    Pantau langsung ↗
                  </a>
                </div>
                <form action={aturJamPaketJadwal} className="mt-3 flex flex-wrap items-end gap-3">
                  <input type="hidden" name="id" value={p.id} />
                  <label className="flex flex-col gap-1 text-xs text-gray-600">
                    Tombol Mulai aktif mulai
                    <input type="datetime-local" name="opens_at" defaultValue={keInputWib(p.opens_at)} className="rounded-lg border border-slate-300 px-3 py-2 text-sm text-gray-900" />
                  </label>
                  <label className="flex flex-col gap-1 text-xs text-gray-600">
                    Ditutup
                    <input type="datetime-local" name="closes_at" defaultValue={belumDijadwalkan(p) ? '' : keInputWib(p.closes_at)} className="rounded-lg border border-slate-300 px-3 py-2 text-sm text-gray-900" />
                  </label>
                  <button type="submit" className="rounded-lg bg-blue-600 px-4 py-2 text-sm font-medium text-white hover:bg-blue-700">Simpan jam</button>
                </form>
                <div className="mt-3 flex flex-wrap items-center gap-3 border-t border-slate-100 pt-3">
                  <form action={aturHasilDibuka} className="flex items-center gap-2">
                    <input type="hidden" name="quiz_id" value={p.quiz_id} />
                    <input type="hidden" name="jadwal_paket_id" value={p.id} />
                    <input type="hidden" name="buka" value={p.hasil_dibuka ? '0' : '1'} />
                    <span className="text-xs text-gray-600">
                      Hasil untuk murid: <b>{p.hasil_dibuka ? 'sudah dibuka' : 'belum dibuka'}</b>
                    </span>
                    <button type="submit" className="rounded-lg border border-slate-300 px-2.5 py-1 text-xs font-medium text-gray-700 hover:bg-slate-50">
                      {p.hasil_dibuka ? 'Tutup hasil' : 'Buka hasil'}
                    </button>
                  </form>
                  <Link href={`/admin/hasil-tryout?quiz=${p.quiz_id}&jadwal=${p.id}`} className="text-xs font-medium text-blue-700 hover:underline">Lihat analisis jadwal ini →</Link>
                </div>
                <form action={keluarkanPaketDariJadwal} className="mt-2">
                  <input type="hidden" name="id" value={p.id} />
                  <button type="submit" disabled={mulaiN > 0} title={mulaiN > 0 ? 'Sudah ada murid yang mengerjakan di jadwal ini' : undefined} className="text-xs text-red-600 hover:underline disabled:cursor-not-allowed disabled:text-slate-400 disabled:no-underline">
                    Keluarkan dari jadwal
                  </button>
                </form>
              </div>
            )
          })
        )}
      </section>

      <section className="space-y-3">
        <h2 className="text-base font-semibold text-gray-900">Tambah paket</h2>
        {tersedia.length === 0 ? (
          <p className="rounded-2xl border border-slate-200 bg-white p-6 text-sm text-gray-500">Semua paket try out sudah masuk jadwal ini (atau belum ada paketnya).</p>
        ) : (
          <form action={tambahPaketKeJadwal} className="space-y-4 rounded-2xl border border-slate-200 bg-white p-5">
            <input type="hidden" name="jadwal_id" value={jadwal.id} />
            {[...kelompok.entries()].map(([jenjang, daftar]) => (
              <fieldset key={jenjang}>
                <legend className="mb-1.5 text-sm font-medium text-gray-900">{jenjang}</legend>
                <div className="grid gap-1.5 sm:grid-cols-2">
                  {daftar.map((t) => (
                    <label key={t.k.id} className="flex items-start gap-2 rounded-lg border border-slate-200 px-3 py-2 text-sm hover:bg-slate-50">
                      <input type="checkbox" name="quiz_id" value={t.k.id} className="mt-0.5" />
                      <span>
                        <span className="text-gray-900">{t.mapel}{t.kelas ? ` · Kelas ${t.kelas}` : ''}</span>
                        <span className="block text-xs text-gray-500">
                          {t.k.title}{t.k.status === 'draft' ? ' · draf' : ''}{t.menit ? ` · ${t.menit} menit` : ''}
                          {pakaiDiLain.get(t.k.id) ? ` · dipakai di ${pakaiDiLain.get(t.k.id)} jadwal lain` : ''}
                        </span>
                      </span>
                    </label>
                  ))}
                </div>
              </fieldset>
            ))}
            <p className="text-xs text-gray-400">Paket draf boleh dijadwalkan lebih dulu, tapi baru terlihat peserta setelah diterbitkan. Paket yang baru masuk tertutup sampai jamnya diisi.</p>
            <button type="submit" className="rounded-lg bg-blue-600 px-4 py-2 text-sm font-medium text-white hover:bg-blue-700">Masukkan yang dipilih</button>
          </form>
        )}
      </section>

      <section className="rounded-2xl border border-red-100 bg-white p-5">
        <h2 className="text-sm font-semibold text-gray-900">Hapus jadwal</h2>
        <p className="mt-1 text-xs text-gray-500">
          {adaPercobaan ? 'Sudah ada murid yang mengerjakan di jadwal ini, jadi tidak bisa dihapus. Arsipkan saja lewat kolom Status di atas.' : 'Jadwal kosong dari percobaan boleh dihapus. Paketnya sendiri tidak ikut terhapus.'}
        </p>
        <form action={hapusJadwal} className="mt-2">
          <input type="hidden" name="id" value={jadwal.id} />
          <button type="submit" disabled={adaPercobaan} className="rounded-lg border border-red-300 px-3 py-1.5 text-sm font-medium text-red-700 hover:bg-red-50 disabled:cursor-not-allowed disabled:border-slate-200 disabled:text-slate-400 disabled:hover:bg-transparent">
            Hapus jadwal
          </button>
        </form>
      </section>
    </div>
  )
}
