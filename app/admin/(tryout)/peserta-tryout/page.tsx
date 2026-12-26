import { nomorWa } from '@/lib/nomor-wa'
import { wajibAdmin } from '@/lib/wajib-admin'
import { createAdminClient } from '@/lib/supabase/server-admin'
import { buatKodeSiswaBimbel, buktiBelumMasukTka, catatPembayaranTka, tambahPesertaTryOut, tautkanPesertaKeSiswa, ubahRencanaTka } from '@/lib/actions/admin/peserta-tryout'
import { TRYOUT_URL_PUBLIK } from '@/lib/tryout/alamat'
import { susunPesanHasil } from '@/lib/tryout/pesan-hasil'
import { hasilTryout } from '@/lib/persiapan-tka/sumber'
import { nilaiPaket } from '@/lib/persiapan-tka/nilai-paket'
import { muatPosisi, ringkasanUntukAdmin } from '@/lib/persiapan-tka/data'
import TombolPesanWa from '@/components/admin/TombolPesanWa'
import PesanTrialAdmin, { type KeadaanPesan } from '@/components/persiapan/PesanTrialAdmin'
import { METODE, type Metode } from '@/lib/persiapan-tka/pembayaran'
import { HARGA_PAKET, rupiah, tanggalPanjang, kalimatContoh, pesanBelumMasuk, pesanSekarang, susunPesanTrial, tanpaMasaGratis, trialHabis } from '@/lib/persiapan-tka/trial'
import { perluDibantu } from '@/lib/persiapan-tka/putaran'
import { susunPesanKemajuan } from '@/lib/persiapan-tka/kemajuan'
import { ALAMAT_PRODUK, NAMA_PRODUK } from '@/lib/persiapan-tka/merek'

export const metadata = { title: 'Peserta Try Out' }
export const dynamic = 'force-dynamic'

const SORA_URL = TRYOUT_URL_PUBLIK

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
}

/**
 * Peserta Try Out: murid dari luar bimbel yang masuk dengan kode (bukan akun).
 *
 * Kodenya dibagikan lewat WhatsApp dan dipakai di setiap try out berikutnya,
 * jadi riwayat mereka terkumpul di satu tempat. Saat mereka berlangganan dan
 * punya akun Tera, "Tautkan" memindahkan seluruh riwayat ke siswa itu — tidak
 * ada pencocokan nama.
 */
export default async function PesertaTryOutPage() {
  await wajibAdmin()
  const admin = createAdminClient()

  const { data: pesertaMentah } = await admin
    .from('learners')
    .select('id, name, access_code, sekolah, jenjang, nama_wali, wa, profile_id, created_at, setuju_privasi_pada')
    .or('profile_id.is.null,wa.not.is.null')
    .order('created_at', { ascending: false })
  // Siswa bimbel yang memakai SiapTKA, dan yang baru berhenti bimbel: pesannya juga dikirim dari sini.
  const { data: rencanaSiswa } = await admin
    .from('tka_rencana')
    .select('learners!inner(id, name, access_code, sekolah, jenjang, nama_wali, wa, profile_id, created_at, setuju_privasi_pada, profiles!learners_profile_id_fkey(role, is_active, parent_name, parent_phone))')
    .eq('mapel', 'Matematika')
    .in('status', ['aktif', 'jeda'])
    .not('learners.profile_id', 'is', null)
  const dariBimbel = ((rencanaSiswa ?? []) as unknown as { learners: Peserta & { profiles: { role: string; is_active: boolean; parent_name: string | null; parent_phone: string | null } | null } }[]).map(({ learners: { profiles: pr, ...l } }) => ({ ...l, wa: l.wa ?? nomorWa(pr?.parent_phone ?? ''), nama_wali: l.nama_wali ?? pr?.parent_name ?? null, siswaBimbel: pr?.role === 'student' && pr.is_active }))
  const adaDi = new Set(dariBimbel.map((p) => p.id))
  const peserta: (Peserta & { siswaBimbel?: boolean })[] = [...((pesertaMentah ?? []) as Peserta[]).filter((p) => !adaDi.has(p.id)), ...dariBimbel].sort((a, b) => b.created_at.localeCompare(a.created_at))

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
        if (paket.length > 0) pesanHasil.set(p.id, susunPesanHasil({ nama: p.name, namaWali: p.nama_wali, tautan: `${ALAMAT_PRODUK}/hasil/${p.access_code}`, tryOut: paket.map((x) => ({ judul: x.judul, dikirim: x.dikirim, nilai: nilaiPaket(x) })) }))
      }),
  )

  // Kapan tiap pesan terakhir dibuka admin. Urut lama ke baru, jadi yang tersimpan di Map adalah yang terbaru.
  const pesanDibuka = new Map<string, string>()
  if (ids.length > 0) {
    const { data: pd } = await admin.from('pesan_wa_dibuka').select('learner_id,kunci,dibuka_pada').in('learner_id', ids).order('dibuka_pada')
    for (const d of (pd ?? []) as { learner_id: string; kunci: string; dibuka_pada: string }[]) pesanDibuka.set(`${d.learner_id}:${d.kunci}`, d.dibuka_pada)
  }
  const dibuka = (id: string, kunci: string) => pesanDibuka.get(`${id}:${kunci}`) ?? null

  const statusTka = new Map<string, string>()
  if (ids.length > 0) {
    const { data: rc } = await admin.from('tka_rencana').select('learner_id,status,hari_ke').eq('mapel', 'Matematika').in('learner_id', ids)
    for (const r of (rc ?? []) as { learner_id: string; status: string; hari_ke: number }[]) statusTka.set(r.learner_id, `${r.status}:${r.hari_ke}`)
  }

  const bayar = new Map<string, { nominal: number; metode: Metode; dibayar_pada: string }>()
  if (ids.length > 0) {
    const { data: by } = await admin.from('tka_pembayaran').select('learner_id,nominal,metode,dibayar_pada').in('learner_id', ids).order('dibuat_pada')
    for (const b of (by ?? []) as { learner_id: string; nominal: number; metode: Metode; dibayar_pada: string }[]) bayar.set(b.learner_id, b)
  }

  // Pesan ringkasan kemajuan untuk orang tua, hanya untuk rencana yang sudah berjalan (ada sesi).
  const pesanKemajuan = new Map<string, string>()
  const bantu = new Map<string, { nama: string; pada: string }[]>()
  const trial = new Map<string, KeadaanPesan & { bukti: boolean; bisaBayar: boolean }>()
  const hariIni = new Date(new Date().getTime() + 7 * 3600e3).toISOString().slice(0, 10)
  await Promise.all(
    peserta
      .filter((p) => statusTka.has(p.id))
      .map(async (p) => {
        const h = await ringkasanUntukAdmin(p.id)
        if (!h) return
        const macet = perluDibantu(h.r.topik, hariIni)
        if (macet.length > 0) bantu.set(p.id, macet)
        const contoh = { bisa: h.contoh.bisa?.topik ?? null, belum: h.contoh.belum?.topik ?? null }
        const topik = h.r.topikAktif
        if (h.r.trialSampai || h.r.belumMulai || h.r.siswaBimbel) {
          const posisi = await muatPosisi(h.kode)
          const pesan = susunPesanTrial({ nama: h.nama, namaWali: p.nama_wali, kode: h.kode, alamatMasuk: ALAMAT_PRODUK, dibuat: h.dibuat, mulai: h.r.mulai, sampai: h.r.trialSampai, tanggalTka: h.r.tanggalTka, nilaiTryout: posisi?.nilaiAwal ?? null, topik, sesi: h.r.hariLatihan, soal: h.r.soalDikerjakan, contoh, siswaBimbel: h.r.siswaBimbel, berhentiBimbel: h.berhentiBimbel, daftarSendiri: !!p.setuju_privasi_pada, hariLagi: h.r.hariLagi })
          const habis = trialHabis(h.r.trialSampai, hariIni)
          trial.set(p.id, {
            judul: h.r.siswaBimbel ? 'Siswa bimbel: gratis' : h.r.trialSampai === null ? 'Latihan pertamanya belum dikerjakan, masa gratis belum berjalan' : tanpaMasaGratis(h.r.mulai, h.r.trialSampai) ? 'Daftar dekat TKA: tanpa masa gratis, terbuka setelah pembayaran dicatat' : habis ? `Masa gratis selesai ${tanggalPanjang(h.r.trialSampai)}` : `Masa gratis sampai ${tanggalPanjang(h.r.trialSampai)}`,
            pesan: h.r.buktiDikirim ? [{ kunci: 'belum-masuk', judul: 'Uangnya belum terlihat masuk', tanggal: hariIni, teks: pesanBelumMasuk({ nama: h.nama, namaWali: p.nama_wali }), butuhHarga: false }, ...pesan] : pesan,
            sekarang: h.r.buktiDikirim ? null : pesanSekarang(pesan, hariIni),
            bukti: h.r.buktiDikirim,
            bisaBayar: h.r.trialSampai !== null,
          })
        }
        if (h.r.soalDikerjakan === 0) return
        pesanKemajuan.set(
          p.id,
          susunPesanKemajuan({
            nama: h.nama,
            hariLatihan: h.r.hariLatihan,
            soal: h.r.soalDikerjakan,
            hariLagi: h.r.hariLagi,
            topik,
            contoh: kalimatContoh(contoh),
            tes: h.r.cekAkhir.filter((c) => c.selesai && c.persenCek !== null).map((c) => ({ nomor: c.nomor, persenTes: c.persenCek as number, persenTryout: c.persenTryout })),
          }),
        )
      }),
  )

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
  const alamatMasuk = `${new URL(SORA_URL).origin}/login?tab=kode`
  const waBimbel = (b: { full_name: string | null; parent_phone: string | null }, kode: string) => {
    const angka = (b.parent_phone ?? '').replace(/\D/g, '')
    if (angka.length < 8) return null
    const nomor = angka.startsWith('62') ? angka : angka.startsWith('0') ? '62' + angka.slice(1) : '62' + angka
    const pesan = `Assalamu'alaikum Bapak/Ibu. Kode Try Out TKA Bimbel Tera untuk ${b.full_name ?? 'putra/putri Anda'}: *${kode}*. Buka ${alamatMasuk}, pilih tab "Kode", lalu masukkan kode tersebut. Kode ini juga dipakai untuk try out berikutnya. Terima kasih.`
    return `https://wa.me/${nomor}?text=${encodeURIComponent(pesan)}`
  }

  const { data: paket } = await admin
    .from('quizzes')
    .select('title, share_code')
    .eq('kind', 'tryout')
    .eq('status', 'published')
    .order('created_at', { ascending: false })
    .limit(1)
  const tautanTryOut = paket?.[0]?.share_code ? `${SORA_URL}/q/${paket[0].share_code}` : SORA_URL

  const pesan = (p: Peserta) =>
    `Assalamu'alaikum Bapak/Ibu${p.nama_wali ? ' ' + p.nama_wali : ''}. Berikut kode peserta Try Out TKA Bimbel Tera untuk ${p.name}: *${p.access_code}*. ` +
    `Buka ${tautanTryOut}?kode=${p.access_code} untuk langsung ke halaman persiapan (atau buka ${tautanTryOut}, pilih "Kode peserta", lalu masukkan kode tersebut). Kode ini juga dipakai untuk try out berikutnya. Terima kasih.`

  const menungguBukti = peserta.filter((p) => trial.get(p.id)?.bukti)
  const perluBantuan = peserta.filter((p) => bantu.has(p.id))

  return (
    <div className="space-y-5">
      <div>
        <h1 className="text-xl font-semibold text-gray-900">Peserta Try Out</h1>
        <p className="mt-1 text-sm text-gray-500">
          Murid dari luar bimbel masuk dengan kode peserta. Kirim kodenya lewat WhatsApp, dan tautkan ke akun siswa saat
          mereka berlangganan supaya seluruh riwayat try out ikut.
        </p>
      </div>

      <details className="rounded-2xl border border-slate-200 bg-white p-5">
        <summary className="cursor-pointer text-sm font-medium text-gray-900">+ Tambah peserta</summary>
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

      {menungguBukti.length > 0 && (
        <p className="rounded-2xl border border-amber-300 bg-amber-50 p-4 text-sm font-medium text-amber-950">
          Menunggu diperiksa: {menungguBukti.map((p) => p.name).join(', ')}
        </p>
      )}

      {perluBantuan.length > 0 && (
        <p className="rounded-2xl border border-slate-300 bg-slate-50 p-4 text-sm font-medium text-slate-900">
          Perlu dibantu di {NAMA_PRODUK}: {perluBantuan.map((p) => p.name).join(', ')}
        </p>
      )}

      {peserta.length === 0 ? (
        <p className="rounded-2xl border border-slate-200 bg-white p-6 text-sm text-gray-500">Belum ada peserta dari luar bimbel.</p>
      ) : (
        <div className="space-y-3">
          {peserta.map((p) => {
            const tertaut = p.profile_id ? profilTertaut.get(p.profile_id) ?? 'Siswa' : null
            const n = selesai.get(p.id) ?? 0
            return (
              <div key={p.id} className="rounded-2xl border border-slate-200 bg-white p-5">
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div>
                    <p className="font-medium text-gray-900">{p.name}</p>
                    <p className="mt-0.5 text-sm text-gray-500">
                      {[p.sekolah, p.jenjang].filter(Boolean).join(' · ') || 'Sekolah belum diisi'}
                      {p.nama_wali ? ` · wali: ${p.nama_wali}` : ''}
                      {p.setuju_privasi_pada ? ' · daftar sendiri' : ''}
                      {p.siswaBimbel ? ' · siswa bimbel' : ''}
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
                      <TombolPesanWa href={`https://wa.me/${p.wa}?text=${encodeURIComponent(pesan(p))}`} learnerId={p.id} kunci="kode" nama="Kode" dibuka={dibuka(p.id, 'kode')}>
                        Kirim kode lewat WhatsApp
                      </TombolPesanWa>
                    )}
                    {p.access_code && p.wa && pesanHasil.has(p.id) && (
                      <TombolPesanWa href={`https://wa.me/${p.wa}?text=${encodeURIComponent(pesanHasil.get(p.id) as string)}`} learnerId={p.id} kunci="nilai" nama="Pesan 1" dibuka={dibuka(p.id, 'nilai')}>
                        Pesan 1: kirim nilai try out lewat WhatsApp
                      </TombolPesanWa>
                    )}
                  </div>
                </div>

                {/* SiapTKA baru berisi Matematika SD: tidak ditawarkan ke SMP dan SMA. Rencana yang sudah ada tetap bisa diatur. */}
                {n > 0 && (statusTka.has(p.id) || !p.jenjang || p.jenjang === 'SD') && (
                  <form action={ubahRencanaTka} className="mt-4 flex flex-wrap items-center gap-3 border-t border-slate-100 pt-4">
                    <input type="hidden" name="learner_id" value={p.id} />
                    <span className="text-sm text-gray-600">
                      {NAMA_PRODUK} (Matematika SD):{' '}
                      {(() => {
                        const [st, hari] = (statusTka.get(p.id) ?? '').split(':')
                        return st === 'aktif' ? `aktif, hari ke-${hari}` : st === 'jeda' ? `dijeda di hari ke-${hari}` : 'belum dibuka'
                      })()}
                    </span>
                    {p.wa && pesanKemajuan.get(p.id) && (
                      <TombolPesanWa href={`https://wa.me/${p.wa}?text=${encodeURIComponent(pesanKemajuan.get(p.id) as string)}`} learnerId={p.id} kunci="kemajuan" nama="Ringkasan" dibuka={dibuka(p.id, 'kemajuan')}>
                        Kirim ringkasan kemajuan lewat WhatsApp
                      </TombolPesanWa>
                    )}
                    {!statusTka.has(p.id) && (
                      <button name="aksi" value="trial" type="submit" className="rounded-lg bg-blue-600 px-3 py-1.5 text-sm font-medium text-white hover:bg-blue-700">
                        Siapkan rencana latihannya
                      </button>
                    )}
                    {!statusTka.has(p.id) && <p className="order-last w-full text-sm text-gray-500">Tekan &quot;Siapkan rencana latihannya&quot; untuk memunculkan Pesan 2 (tawaran {NAMA_PRODUK}). Kalau tidak ditawari, anak bisa membuat rencananya sendiri lewat tombol &quot;Racik Latihan&quot;. &quot;Buka paket penuh&quot; membuka semuanya tanpa bayar.</p>}
                    {statusTka.get(p.id)?.startsWith('aktif') ? (
                      <button name="aksi" value="jeda" type="submit" className="rounded-lg border border-slate-300 px-3 py-1.5 text-sm font-medium text-gray-700 hover:bg-slate-50">
                        Jeda
                      </button>
                    ) : (
                      <button name="aksi" value="buka" type="submit" className="rounded-lg border border-slate-300 px-3 py-1.5 text-sm font-medium text-gray-700 hover:bg-slate-50">
                        {statusTka.has(p.id) ? 'Lanjutkan yang dijeda' : 'Buka paket penuh'}
                      </button>
                    )}
                  </form>
                )}
                {bantu.has(p.id) && (
                  <div className="mt-3 rounded-xl border border-slate-300 bg-slate-50 p-4 text-sm text-slate-900">
                    <p className="font-medium">Perlu dibantu. Topik ini diganti dulu karena hasilnya belum membaik:</p>
                    <ul className="mt-1 list-disc pl-5">
                      {bantu.get(p.id)!.map((t) => (
                        <li key={t.nama}>{t.nama}, {tanggalPanjang(t.pada)}</li>
                      ))}
                    </ul>
                  </div>
                )}
                {bayar.has(p.id) && (
                  <p className="mt-2 text-sm font-medium text-green-700">
                    Lunas {rupiah(bayar.get(p.id)!.nominal)}, {tanggalPanjang(bayar.get(p.id)!.dibayar_pada)} ({METODE[bayar.get(p.id)!.metode]})
                  </p>
                )}
                {trial.get(p.id)?.bukti && (
                  <form action={buktiBelumMasukTka} className="mt-3 flex flex-wrap items-center gap-3 rounded-xl border border-amber-300 bg-amber-50 p-4 text-sm text-amber-950">
                    <input type="hidden" name="learner_id" value={p.id} />
                    <span className="font-medium">Orang tua sudah mengirim bukti bayar. Cocokkan dengan rekening, lalu catat di bawah.</span>
                    <button type="submit" className="rounded-lg border border-amber-400 bg-white px-3 py-1.5 font-medium">Uangnya belum masuk</button>
                  </form>
                )}
                {/* Hanya masa gratis yang sudah berjalan yang bisa dilanjutkan dengan pembayaran. */}
                {trial.get(p.id)?.bisaBayar && (
                  <form action={catatPembayaranTka} className="mt-3 flex flex-wrap items-end gap-3 rounded-xl bg-green-50 p-4 text-sm">
                    <input type="hidden" name="learner_id" value={p.id} />
                    <label className="text-gray-700">
                      Jumlah (Rp)
                      <input name="nominal" required inputMode="numeric" defaultValue={HARGA_PAKET ?? ''} className="mt-1 block w-28 rounded-lg border border-slate-300 bg-white px-3 py-1.5" />
                    </label>
                    <label className="text-gray-700">
                      Cara
                      <select name="metode" defaultValue="transfer" className="mt-1 block rounded-lg border border-slate-300 bg-white px-3 py-1.5">
                        {Object.entries(METODE).map(([k, v]) => (
                          <option key={k} value={k}>{v}</option>
                        ))}
                      </select>
                    </label>
                    <label className="text-gray-700">
                      Tanggal bayar
                      <input name="tanggal" type="date" required defaultValue={hariIni} max={hariIni} className="mt-1 block rounded-lg border border-slate-300 bg-white px-3 py-1.5" />
                    </label>
                    <button type="submit" className="rounded-lg bg-green-600 px-3 py-2 font-medium text-white hover:bg-green-700">Uang sudah masuk, lanjutkan paket</button>
                  </form>
                )}
                {trial.has(p.id) && <PesanTrialAdmin t={trial.get(p.id)!} wa={p.wa} learnerId={p.id} dibuka={Object.fromEntries(trial.get(p.id)!.pesan.map((x) => [x.kunci, dibuka(p.id, x.kunci)]))} />}

                {!p.profile_id && (
                  <form action={tautkanPesertaKeSiswa} className="mt-4 flex flex-wrap items-center gap-2 border-t border-slate-100 pt-4">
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
