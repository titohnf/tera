import Link from 'next/link'
import { wajibAdmin } from '@/lib/wajib-admin'
import { createAdminClient } from '@/lib/supabase/server-admin'
import { buatKodeSiswaBimbel, tambahPesertaTryOut, tautkanPesertaKeSiswa } from '@/lib/actions/admin/peserta-tryout'
import { TRYOUT_URL_PUBLIK } from '@/lib/tryout/alamat'
import { susunPesanHasil } from '@/lib/tryout/pesan-hasil'
import { pesanKode } from '@/lib/tryout/pesan-kode'
import { hasilTryout } from '@/lib/persiapan-tka/sumber'
import { nilaiPaket } from '@/lib/persiapan-tka/nilai-paket'
import TombolPesanWa from '@/components/admin/TombolPesanWa'
import { ALAMAT_PRODUK, NAMA_PRODUK } from '@/lib/persiapan-tka/merek'

export const metadata = { title: 'Peserta dan Kode Try Out' }
export const dynamic = 'force-dynamic'

const ALAMAT_MASUK = `${new URL(TRYOUT_URL_PUBLIK).origin}/login?tab=kode`

interface Peserta {
  id: string
  name: string
  access_code: string | null
  sekolah: string | null
  jenjang: string | null
  nama_wali: string | null
  /** Terisi bila orang tuanya mendaftar sendiri lewat /coba. */
  setuju_privasi_pada: string | null
  wa: string | null
  profile_id: string | null
  created_at: string
  /** Akun untuk menguji, bukan anak sungguhan. */
  penguji: boolean | null
}

/**
 * Peserta Try Out: murid dari luar bimbel yang masuk dengan kode (bukan akun).
 *
 * Kodenya dibagikan lewat WhatsApp dan dipakai di setiap try out berikutnya,
 * jadi riwayat mereka terkumpul di satu tempat. Saat mereka berlangganan dan
 * punya akun Tera, "Tautkan" memindahkan seluruh riwayat ke siswa itu — tidak
 * ada pencocokan nama. Penawaran, latihan, dan pembayaran SiapTKA ada di /admin/siaptka.
 */
export default async function PesertaTryOutPage() {
  await wajibAdmin()
  const admin = createAdminClient()

  const { data: pesertaMentah } = await admin
    .from('learners')
    .select('id, name, access_code, sekolah, jenjang, nama_wali, wa, profile_id, created_at, setuju_privasi_pada, penguji')
    .or('profile_id.is.null,wa.not.is.null')
    .order('created_at', { ascending: false })
  const peserta = (pesertaMentah ?? []) as Peserta[]

  const ids = peserta.map((p) => p.id)
  const selesai = new Map<string, number>()
  if (ids.length > 0) {
    const { data: percobaan } = await admin
      .from('attempts')
      .select('learner_id')
      .in('learner_id', ids)
      .not('submitted_at', 'is', null)
    for (const a of (percobaan ?? []) as { learner_id: string }[]) selesai.set(a.learner_id, (selesai.get(a.learner_id) ?? 0) + 1)
  }

  // Pesan nilai try out. Yang gagal dibaca atau hasilnya belum dibuka tidak ditawari tombolnya.
  const pesanHasil = new Map<string, string>()
  await Promise.all(
    peserta
      .filter((p) => p.access_code && p.wa && selesai.has(p.id))
      .map(async (p) => {
        const paket = (await hasilTryout(p.access_code as string).catch(() => null))?.paket ?? []
        if (paket.length > 0) pesanHasil.set(p.id, susunPesanHasil({ nama: p.name, namaWali: p.nama_wali, tautan: `${ALAMAT_PRODUK}/hasil/${p.access_code}`, tryOut: paket.map((x) => ({ judul: x.judul, dikirim: x.dikirim, jadwalNama: x.jadwal_nama, nilai: nilaiPaket(x) })) }))
      }),
  )

  // Kapan tiap pesan terakhir dibuka admin. Urut lama ke baru, jadi yang tersimpan di Map adalah yang terbaru.
  const pesanDibuka = new Map<string, string>()
  if (ids.length > 0) {
    const { data: pd } = await admin.from('pesan_wa_dibuka').select('learner_id,kunci,dibuka_pada').in('learner_id', ids).order('dibuka_pada')
    for (const d of (pd ?? []) as { learner_id: string; kunci: string; dibuka_pada: string }[]) pesanDibuka.set(`${d.learner_id}:${d.kunci}`, d.dibuka_pada)
  }
  const dibuka = (id: string, kunci: string) => pesanDibuka.get(`${id}:${kunci}`) ?? null

  const profilTertaut = new Map<string, string>()
  const idProfil = peserta.map((p) => p.profile_id).filter((x): x is string => !!x)
  if (idProfil.length > 0) {
    const { data: pr } = await admin.from('profiles').select('id, full_name').in('id', idProfil)
    for (const p of (pr ?? []) as { id: string; full_name: string | null }[]) profilTertaut.set(p.id, p.full_name ?? 'Siswa')
  }

  const { data: siswaMentah } = await admin
    .from('profiles')
    .select('id, full_name')
    .in('role', ['student', 'mandiri'])
    .order('full_name')
  const siswa = ((siswaMentah ?? []) as { id: string; full_name: string | null }[]).filter((s) => s.full_name)

  // Siswa bimbel: masuk dengan email, dan boleh juga dengan kode. Kodenya ada di baris `learners` milik mereka.
  const { data: bimbelMentah } = await admin
    .from('profiles')
    .select('id, full_name, grade, parent_phone')
    .eq('role', 'student')
    .eq('is_active', true)
    .order('full_name')
  const bimbel = (bimbelMentah ?? []) as { id: string; full_name: string | null; grade: string | number | null; parent_phone: string | null }[]
  const kodeBimbel = new Map<string, { id: string; kode: string | null }>()
  if (bimbel.length > 0) {
    const { data: lr } = await admin.from('learners').select('id, profile_id, access_code').in('profile_id', bimbel.map((b) => b.id))
    for (const l of (lr ?? []) as { id: string; profile_id: string; access_code: string | null }[]) kodeBimbel.set(l.profile_id, { id: l.id, kode: l.access_code })
  }
  const adaTanpaKode = bimbel.some((b) => !kodeBimbel.get(b.id)?.kode)
  const waBimbel = (b: { full_name: string | null; parent_phone: string | null }, kode: string) => {
    const angka = (b.parent_phone ?? '').replace(/\D/g, '')
    if (angka.length < 8) return null
    const nomor = angka.startsWith('62') ? angka : angka.startsWith('0') ? '62' + angka.slice(1) : '62' + angka
    return `https://wa.me/${nomor}?text=${encodeURIComponent(pesanKode({ nama: b.full_name ?? 'putra/putri Anda', namaWali: null, kode, alamatMasuk: ALAMAT_MASUK }))}`
  }

  return (
    <div className="space-y-5">
      <div>
        <h1 className="text-xl font-semibold text-gray-900">Peserta dan Kode</h1>
        <p className="mt-1 text-sm text-gray-500">
          Anak masuk ke try out memakai kode. Kirim kodenya sebelum hari pelaksanaan, lalu kirim nilainya setelah hasil dibuka. Untuk
          menawarkan latihan atau mencatat pembayaran, buka menu{' '}
          <Link href="/admin/siaptka" className="font-medium text-blue-700 hover:underline">{NAMA_PRODUK}</Link>.
        </p>
      </div>

      <details className="rounded-2xl border border-slate-200 bg-white p-5">
        <summary className="cursor-pointer text-sm font-medium text-gray-900">Tambah peserta dari luar bimbel</summary>
        <form action={tambahPesertaTryOut} className="mt-4 grid gap-3 sm:grid-cols-2">
          <label className="flex flex-col gap-1 text-sm text-gray-700">
            Nama lengkap siswa
            <input name="nama" required className="rounded-lg border border-slate-300 px-3 py-2 text-sm" />
          </label>
          <label className="flex flex-col gap-1 text-sm text-gray-700">
            Asal sekolah
            <input name="sekolah" className="rounded-lg border border-slate-300 px-3 py-2 text-sm" />
          </label>
          <label className="flex flex-col gap-1 text-sm text-gray-700">
            Jenjang
            <select name="jenjang" defaultValue="" className="rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm">
              <option value="">—</option>
              <option value="SD">SD</option>
              <option value="SMP">SMP</option>
              <option value="SMA">SMA</option>
            </select>
          </label>
          <label className="flex flex-col gap-1 text-sm text-gray-700">
            Nama orang tua/wali
            <input name="nama_wali" className="rounded-lg border border-slate-300 px-3 py-2 text-sm" />
          </label>
          <label className="flex flex-col gap-1 text-sm text-gray-700 sm:col-span-2">
            Nomor WhatsApp orang tua
            <input name="wa" inputMode="tel" placeholder="0812…" className="rounded-lg border border-slate-300 px-3 py-2 text-sm" />
          </label>
          <div className="sm:col-span-2">
            <button type="submit" className="rounded-lg bg-blue-600 px-4 py-2 text-sm font-medium text-white hover:bg-blue-700">
              Simpan dan buat kode
            </button>
          </div>
        </form>
      </details>

      <h2 className="pt-1 text-lg font-semibold text-gray-900">Dari luar bimbel <span className="font-normal text-gray-500">({peserta.length})</span></h2>
      {peserta.length === 0 ? (
        <p className="rounded-2xl border border-slate-200 bg-white p-6 text-sm text-gray-500">Belum ada peserta dari luar bimbel.</p>
      ) : (
        <div className="divide-y divide-slate-200 rounded-2xl border border-slate-200 bg-white">
          {peserta.map((p) => {
            const tertaut = p.profile_id ? profilTertaut.get(p.profile_id) ?? 'Siswa' : null
            const n = selesai.get(p.id) ?? 0
            return (
              <div key={p.id} className="px-5 py-4">
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div>
                    <p className="font-medium text-gray-900">{p.name}</p>
                    <p className="mt-0.5 text-sm text-gray-500">
                      {[p.sekolah, p.jenjang].filter(Boolean).join(' · ') || 'Sekolah belum diisi'}
                      {p.nama_wali ? ` · wali: ${p.nama_wali}` : ''}
                      {p.setuju_privasi_pada ? ' · daftar sendiri' : ''}
                      {p.penguji ? ' · akun penguji' : ''}
                    </p>
                    <p className="mt-0.5 text-sm text-gray-500">
                      {n} try out selesai{tertaut ? ` · tertaut ke ${tertaut}` : ''}
                    </p>
                  </div>
                  <div className="text-right">
                    {p.access_code ? (
                      <p className="font-mono text-lg font-semibold tracking-widest text-gray-900">{p.access_code}</p>
                    ) : (
                      <p className="text-sm text-gray-400">kode dipensiunkan</p>
                    )}
                    {p.access_code && p.wa && (
                      <TombolPesanWa href={`https://wa.me/${p.wa}?text=${encodeURIComponent(pesanKode({ nama: p.name, namaWali: p.nama_wali, kode: p.access_code, alamatMasuk: ALAMAT_MASUK }))}`} learnerId={p.id} kunci="kode" nama="Kode" dibuka={dibuka(p.id, 'kode')}>
                        Kirim kode lewat WhatsApp
                      </TombolPesanWa>
                    )}
                    {p.access_code && p.wa && pesanHasil.has(p.id) && (
                      <TombolPesanWa href={`https://wa.me/${p.wa}?text=${encodeURIComponent(pesanHasil.get(p.id) as string)}`} learnerId={p.id} kunci="nilai" nama="Nilai" dibuka={dibuka(p.id, 'nilai')}>
                        Kirim nilai lewat WhatsApp
                      </TombolPesanWa>
                    )}
                  </div>
                </div>

                {!p.profile_id && (
                  <details className="mt-2 text-sm">
                    <summary className="cursor-pointer text-gray-600 hover:text-gray-900">Sudah jadi siswa bimbel? Tautkan ke akunnya</summary>
                  <form action={tautkanPesertaKeSiswa} className="mt-3 flex flex-wrap items-center gap-2">
                    <input type="hidden" name="learner_id" value={p.id} />
                    <select name="student_id" required defaultValue="" className="min-w-56 rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm">
                      <option value="" disabled>
                        Tautkan ke siswa Tera…
                      </option>
                      {siswa.map((s) => (
                        <option key={s.id} value={s.id}>
                          {s.full_name}
                        </option>
                      ))}
                    </select>
                    <button type="submit" className="rounded-lg border border-slate-300 px-3 py-2 text-sm font-medium text-gray-700 hover:bg-slate-50">
                      Tautkan
                    </button>
                  </form>
                  </details>
                )}
              </div>
            )
          })}
        </div>
      )}

      <section className="space-y-3 pt-4">
        <div className="flex flex-wrap items-end justify-between gap-3">
          <div>
            <h2 className="text-lg font-semibold text-gray-900">Siswa bimbel</h2>
            <p className="mt-1 max-w-xl text-sm text-gray-500">
              Siswa bimbel boleh masuk dengan email atau dengan kode, jadi try out bersama bisa dikerjakan tanpa mengingat password.
              Hasilnya langsung tersimpan di akun siswa (tidak perlu ditautkan).
            </p>
          </div>
          {adaTanpaKode && (
            <form action={buatKodeSiswaBimbel}>
              <button type="submit" className="rounded-lg bg-blue-600 px-4 py-2 text-sm font-medium text-white hover:bg-blue-700">
                Buat kode untuk semua yang belum
              </button>
            </form>
          )}
        </div>
        {bimbel.length === 0 ? (
          <p className="rounded-2xl border border-slate-200 bg-white p-6 text-sm text-gray-500">Belum ada siswa bimbel aktif.</p>
        ) : (
          <div className="divide-y divide-slate-100 rounded-2xl border border-slate-200 bg-white">
            {bimbel.map((b) => {
              const kode = kodeBimbel.get(b.id)?.kode ?? null
              const wa = kode ? waBimbel(b, kode) : null
              return (
                <div key={b.id} className="flex flex-wrap items-center justify-between gap-3 px-5 py-3">
                  <div className="min-w-0">
                    <p className="font-medium text-gray-900">{b.full_name ?? '(tanpa nama)'}</p>
                    {b.grade && <p className="text-xs text-gray-500">Kelas {b.grade}</p>}
                  </div>
                  <div className="flex items-center gap-4 text-right">
                    {kode ? (
                      <>
                        <span className="font-mono text-base font-semibold tracking-widest text-gray-900">{kode}</span>
                        {wa ? (
                          <a href={wa} target="_blank" rel="noopener noreferrer" className="text-sm font-medium text-green-700 hover:underline">
                            Kirim lewat WhatsApp
                          </a>
                        ) : (
                          <span className="text-xs text-gray-400">nomor WA orang tua belum diisi</span>
                        )}
                      </>
                    ) : (
                      <form action={buatKodeSiswaBimbel}>
                        <input type="hidden" name="student_id" value={b.id} />
                        <button type="submit" className="rounded-lg border border-slate-300 px-3 py-1.5 text-sm font-medium text-gray-700 hover:bg-slate-50">
                          Buat kode
                        </button>
                      </form>
                    )}
                  </div>
                </div>
              )
            })}
          </div>
        )}
      </section>
    </div>
  )
}
