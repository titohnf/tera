import Link from 'next/link'
import { wajibAdmin } from '@/lib/wajib-admin'
import { createAdminClient } from '@/lib/supabase/server-admin'
import { nomorWa } from '@/lib/nomor-wa'
import { susunPesanHasil } from '@/lib/tryout/pesan-hasil'
import { pesanBelumTryOut } from '@/lib/tryout/pesan-kode'
import { hasilTryout } from '@/lib/persiapan-tka/sumber'
import { nilaiPaket } from '@/lib/persiapan-tka/nilai-paket'
import { muatPosisi, ringkasanUntukAdmin } from '@/lib/persiapan-tka/data'
import { muatPemakaian } from '@/lib/persiapan-tka/pemakaian'
import { HARI_REKAP, muatKunjungan } from '@/lib/persiapan-tka/kunjungan-server'
import { TAHAP, tahapAnak, type Tahap } from '@/lib/persiapan-tka/tahap'
import { METODE, type Metode } from '@/lib/persiapan-tka/pembayaran'
import { rupiah, tanggalPanjang, kalimatContoh, pesanBelumMasuk, pesanSekarang, susunPesanTrial, tanpaMasaGratis, trialHabis } from '@/lib/persiapan-tka/trial'
import { perluDibantu } from '@/lib/persiapan-tka/putaran'
import { susunPesanKemajuan } from '@/lib/persiapan-tka/kemajuan'
import { ALAMAT_PRODUK, NAMA_PRODUK, tautanMasuk, tautanOrangTua } from '@/lib/persiapan-tka/merek'
import Corong from '@/components/admin/tryout/Corong'
import { muatCorong } from '@/lib/persiapan-tka/corong-server'
import RekapKunjungan from '@/components/admin/tryout/RekapKunjungan'
import RingkasanPemakaian from '@/components/admin/tryout/RingkasanPemakaian'
import KartuAnakTka, { type AnakTka } from '@/components/admin/tryout/KartuAnakTka'

export const metadata = { title: `Anak ${NAMA_PRODUK}` }
export const dynamic = 'force-dynamic'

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

const KOLOM = 'id, name, access_code, sekolah, jenjang, nama_wali, wa, profile_id, created_at, setuju_privasi_pada, penguji'
const KOLOM_PROFIL = `${KOLOM}, profiles!learners_profile_id_fkey(role, is_active, grade, parent_name, parent_phone)`

/**
 * Anak-anak di SiapTKA (Matematika SD), dikelompokkan menurut tahapnya supaya terlihat siapa yang perlu ditindak dan
 * apa langkahnya. Yang ikut: semua yang punya rencana latihan, peserta SD dari luar bimbel yang sudah try out (calon
 * ditawari), dan yang mendaftar sendiri. Pendaftaran dan kode untuk try out bersama ada di /admin/peserta-tryout.
 */
export default async function SiapTkaAdminPage() {
  await wajibAdmin()
  const admin = createAdminClient()
  // Dimulai lebih dulu supaya berjalan bersamaan dengan pembacaan lain di bawah.
  const pemakaianDibaca = muatPemakaian(admin).catch((e) => {
    console.error(e instanceof Error ? e.message : e)
    return null
  })
  const kunjunganDibaca = muatKunjungan(admin).catch((e) => {
    console.error(e instanceof Error ? e.message : e)
    return null
  })

  const corongDibaca = muatCorong(admin, HARI_REKAP).catch((e) => {
    console.error(e instanceof Error ? e.message : e)
    return null
  })

  const [luar, berencana, pembayaran, tanda] = await Promise.all([
    admin.from('learners').select(KOLOM_PROFIL).or('profile_id.is.null,wa.not.is.null'),
    admin
      .from('tka_rencana')
      .select(`status, learners!inner(${KOLOM_PROFIL})`)
      .eq('mapel', 'Matematika')
      .in('status', ['aktif', 'jeda']),
    admin.from('tka_pembayaran').select('learner_id,nominal,metode,dibayar_pada').order('dibuat_pada'),
    // Terbaru dulu: PostgREST memotong di 1000 baris, dan yang dipakai hanya tanda terakhir tiap pesan.
    admin.from('pesan_wa_dibuka').select('learner_id,kunci,dibuka_pada').order('dibuka_pada', { ascending: false }),
  ])
  const galat = luar.error ?? berencana.error ?? pembayaran.error ?? tanda.error
  if (galat) throw new Error(`Daftar ${NAMA_PRODUK} gagal dibaca: ${galat.message}`)

  type Profil = { role: string; is_active: boolean; grade: number | null; parent_name: string | null; parent_phone: string | null } | null
  const rencana = new Map<string, { status: 'aktif' | 'jeda' }>()
  type Mentah = Peserta & { profiles: Profil }
  const rapikan = ({ profiles: pr, ...l }: Mentah) => ({
    ...l,
    // Siswa yang tertaut ke akun memakai kelas di profilnya bila jenjang pesertanya kosong.
    jenjang: l.jenjang ?? (pr?.grade ? (pr.grade <= 6 ? 'SD' : 'SMP/SMA') : null),
    wa: l.wa ?? nomorWa(pr?.parent_phone ?? ''),
    nama_wali: l.nama_wali ?? pr?.parent_name ?? null,
    siswaBimbel: pr?.role === 'student' && pr.is_active,
  })
  const semua = new Map<string, ReturnType<typeof rapikan>>()
  for (const p of (luar.data ?? []) as unknown as Mentah[]) semua.set(p.id, rapikan(p))
  for (const r of (berencana.data ?? []) as unknown as { status: 'aktif' | 'jeda'; learners: Mentah }[]) {
    const l = r.learners
    if (rencana.get(l.id)?.status !== 'aktif') rencana.set(l.id, { status: r.status })
    semua.set(l.id, rapikan(l))
  }

  const ids = [...semua.keys()]
  const selesai = new Map<string, number>()
  if (ids.length > 0) {
    const { data, error } = await admin.from('attempts').select('learner_id').in('learner_id', ids).not('submitted_at', 'is', null)
    if (error) throw new Error(`Try out selesai gagal dibaca: ${error.message}`)
    for (const a of (data ?? []) as { learner_id: string }[]) selesai.set(a.learner_id, (selesai.get(a.learner_id) ?? 0) + 1)
  }
  const bayar = new Map<string, { nominal: number; metode: Metode; dibayar_pada: string }>()
  for (const b of (pembayaran.data ?? []) as { learner_id: string; nominal: number; metode: Metode; dibayar_pada: string }[]) bayar.set(b.learner_id, b)
  const dibuka = new Map<string, Record<string, string>>()
  for (const d of (tanda.data ?? []) as { learner_id: string; kunci: string; dibuka_pada: string }[]) {
    const m = dibuka.get(d.learner_id) ?? {}
    m[d.kunci] ??= d.dibuka_pada
    dibuka.set(d.learner_id, m)
  }

  // SiapTKA baru berisi Matematika SD: SMP dan SMA tidak ditawari. Yang belum try out hanya tampil bila mendaftar sendiri.
  const peserta = [...semua.values()].filter((p) => rencana.has(p.id) || ((!p.jenjang || p.jenjang === 'SD') && ((selesai.get(p.id) ?? 0) > 0 || p.setuju_privasi_pada !== null)))
  const hariIni = new Date(new Date().getTime() + 7 * 3600e3).toISOString().slice(0, 10)

  const anak: AnakTka[] = await Promise.all(
    peserta.map(async (p) => {
      const n = selesai.get(p.id) ?? 0
      const st = rencana.get(p.id) ?? null
      const dasar = {
        id: p.id,
        nama: p.name,
        ket: [p.sekolah ?? 'Sekolah belum diisi', p.nama_wali ? `wali: ${p.nama_wali}` : null, p.setuju_privasi_pada ? 'daftar sendiri' : null, p.siswaBimbel ? 'siswa bimbel' : null].filter(Boolean).join(' · '),
        kode: p.access_code,
        wa: p.wa,
        penguji: p.penguji === true,
        rencana: st?.status ?? null,
        hariIni,
        dibuka: dibuka.get(p.id) ?? {},
        lunas: bayar.has(p.id) ? `Lunas ${rupiah(bayar.get(p.id)!.nominal)}, ${tanggalPanjang(bayar.get(p.id)!.dibayar_pada)} (${METODE[bayar.get(p.id)!.metode]})` : null,
      }
      // Satu anak yang gagal dibaca tidak boleh merobohkan seluruh daftar.
      const h = st
        ? await ringkasanUntukAdmin(p.id).then(async (x) => {
            const perluPesan = !!x && (!!x.r.trialSampai || x.r.belumMulai || x.r.siswaBimbel)
            // Ikut di sini supaya pesan untuk orang tua tidak tersusun tanpa nilai bila nilainya gagal dibaca.
            return x && { ...x, perluPesan, posisi: perluPesan ? await muatPosisi(x.kode) : null }
          }).catch((e) => {
            console.error(e instanceof Error ? e.message : e)
            return null
          })
        : null
      if (!st || !h) {
        const paket = !st && p.access_code && n > 0 ? ((await hasilTryout(p.access_code).catch(() => null))?.paket ?? []) : []
        return {
          ...dasar,
          tahap: st ? 'gagal_dibaca' : tahapAnak({ rencana: null, belumMulai: false, trialSampai: null, buktiDikirim: false }, n, hariIni),
          keadaan: st ? 'Rinciannya belum bisa dibaca. Muat ulang halaman ini.' : n > 0 ? `${n} try out selesai` : `Mendaftar ${tanggalPanjang(p.created_at.slice(0, 10))}`,
          pesan: null,
          pesanNilai: paket.length > 0 ? susunPesanHasil({ nama: p.name, namaWali: p.nama_wali, tautan: `${ALAMAT_PRODUK}/hasil/${p.access_code}`, tryOut: paket.map((x) => ({ judul: x.judul, dikirim: x.dikirim, jadwalNama: x.jadwal_nama, nilai: nilaiPaket(x) })) }) : null,
          pesanIngat: !st && n === 0 && p.access_code ? pesanBelumTryOut({ nama: p.name, namaWali: p.nama_wali, kode: p.access_code, alamat: tautanMasuk(p.access_code), produk: NAMA_PRODUK }) : null,
          pesanKemajuan: null,
          bantu: [],
          bisaBayar: false,
        }
      }

      const { r } = h
      const contoh = { bisa: h.contoh.bisa?.topik ?? null, belum: h.contoh.belum?.topik ?? null }
      const topik = r.topikAktif
      let pesan: AnakTka['pesan'] = null
      if (h.perluPesan) {
        const daftar = susunPesanTrial({ nama: h.nama, namaWali: p.nama_wali, kode: h.kode, alamatMasuk: tautanMasuk(h.kode), alamatOrangTua: tautanOrangTua(h.kode), dibuat: h.dibuat, mulai: r.mulai, sampai: r.trialSampai, tanggalTka: r.tanggalTka, nilaiTryout: h.posisi?.nilaiAwal ?? null, topik, sesi: r.hariLatihan, soal: r.soalDikerjakan, contoh, siswaBimbel: r.siswaBimbel, berhentiBimbel: h.berhentiBimbel, daftarSendiri: !!p.setuju_privasi_pada, hariLagi: r.hariLagi })
        pesan = {
          judul: 'Pesan untuk orang tua',
          pesan: r.buktiDikirim ? [{ kunci: 'belum-masuk', judul: 'Uangnya belum terlihat masuk', tanggal: hariIni, teks: pesanBelumMasuk({ nama: h.nama, namaWali: p.nama_wali }), butuhHarga: false }, ...daftar] : daftar,
          sekarang: r.buktiDikirim ? null : pesanSekarang(daftar, hariIni),
        }
      }
      const masa = r.trialSampai === null ? null : tanpaMasaGratis(r.mulai, r.trialSampai) ? 'daftar dekat TKA tanpa masa gratis' : trialHabis(r.trialSampai, hariIni) ? `masa gratis selesai ${tanggalPanjang(r.trialSampai)}` : `masa gratis sampai ${tanggalPanjang(r.trialSampai)}`
      const gratis = masa && `${r.buktiDikirim ? 'Bukti bayar perlu diperiksa' : 'Belum bayar'}, ${masa}`
      return {
        ...dasar,
        tahap: tahapAnak({ rencana: st.status, belumMulai: r.belumMulai, trialSampai: r.trialSampai, buktiDikirim: r.buktiDikirim }, n, hariIni),
        keadaan: [r.belumMulai ? `Rencana dibuat ${tanggalPanjang(h.dibuat)}` : `${r.hariLatihan} hari latihan, ${r.soalDikerjakan} soal`, gratis].filter(Boolean).join(' · '),
        pesan,
        pesanNilai: null,
        pesanIngat: null,
        pesanKemajuan:
          r.soalDikerjakan === 0
            ? null
            : susunPesanKemajuan({ nama: h.nama, hariLatihan: r.hariLatihan, soal: r.soalDikerjakan, hariLagi: r.hariLagi, topik, contoh: [kalimatContoh(contoh), `Lengkapnya: ${tautanOrangTua(h.kode)}`].filter(Boolean).join(' '), tes: r.cekAkhir.filter((c) => c.selesai && c.persenCek !== null).map((c) => ({ nomor: c.nomor, persenTes: c.persenCek as number, persenTryout: c.persenTryout })) }),
        bantu: perluDibantu(r.topik, hariIni).map((t) => `${t.nama}, ${tanggalPanjang(t.pada)}`),
        bisaBayar: r.trialSampai !== null,
      }
    }),
  )
  anak.sort((a, b) => a.nama.localeCompare(b.nama, 'id'))

  const asli = anak.filter((a) => !a.penguji)
  const penguji = anak.filter((a) => a.penguji)
  const di = (t: Tahap) => asli.filter((a) => a.tahap === t)
  const kelompok = (perlu: boolean) => TAHAP.filter((t) => t.perluTindakan === perlu && di(t.kunci).length > 0)
  const butuhBantuan = asli.filter((a) => a.bantu.length > 0)

  const bagian = (judul: string, kosong: string, perlu: boolean) => {
    const isi = kelompok(perlu)
    return (
      <section className="space-y-5">
        <h2 className="text-lg font-semibold text-gray-900">
          {judul} <span className="font-normal text-gray-500">({isi.reduce((n, t) => n + di(t.kunci).length, 0)} anak)</span>
        </h2>
        {isi.length === 0 && <p className="rounded-2xl border border-slate-200 bg-white p-5 text-sm text-gray-600">{kosong}</p>}
        {isi.map((t) => (
          <div key={t.kunci} className="space-y-2">
            <h3 className="font-medium text-gray-900">{t.judul} <span className="font-normal text-gray-500">({di(t.kunci).length})</span></h3>
            <p className="text-sm text-gray-600">{t.tindakan}</p>
            <div className="divide-y divide-slate-200 rounded-2xl border border-slate-200 bg-white">
              {di(t.kunci).map((a) => <KartuAnakTka key={a.id} a={a} />)}
            </div>
          </div>
        ))}
      </section>
    )
  }

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-xl font-semibold text-gray-900">{NAMA_PRODUK}</h1>
        <p className="mt-1 text-sm text-gray-600">
          Program latihan Matematika SD menuju TKA. Mulai dari &quot;Perlu ditindak&quot;, lalu ketuk nama anak untuk mengirim pesan atau mencatat pembayaran. Untuk try out bersama, buka menu{' '}
          <Link href="/admin/jadwal-tryout" className="font-medium text-blue-700 hover:underline">Try Out</Link>.
        </p>
      </div>

      {bagian('Perlu ditindak', 'Tidak ada yang perlu ditindak sekarang.', true)}

      {butuhBantuan.length > 0 && (
        <p className="rounded-2xl border border-slate-300 bg-slate-50 p-4 text-sm text-slate-900">
          <span className="font-medium">Kesulitan di topik tertentu:</span> {butuhBantuan.map((a) => a.nama).join(', ')}. Topiknya ada di rincian anak.
        </p>
      )}

      {bagian('Berjalan', 'Belum ada anak yang sedang latihan.', false)}

      <Corong r={await kunjunganDibaca} c={await corongDibaca} hari={HARI_REKAP} />

      <RekapKunjungan r={await kunjunganDibaca} hari={HARI_REKAP} />

      <RingkasanPemakaian p={await pemakaianDibaca} />

      {penguji.length > 0 && (
        <details className="rounded-2xl border border-slate-200 bg-white">
          <summary className="cursor-pointer p-5 text-sm font-medium text-gray-700">Akun penguji ({penguji.length})</summary>
          <div className="divide-y divide-slate-200 border-t border-slate-200">{penguji.map((a) => <KartuAnakTka key={a.id} a={a} />)}</div>
        </details>
      )}
    </div>
  )
}
