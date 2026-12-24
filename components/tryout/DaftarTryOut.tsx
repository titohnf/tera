import { createAdminClient } from '@/lib/supabase/server-admin'
import { TRYOUT_PATH } from '@/lib/tryout/alamat'
import type { HasilTryOut } from '@/components/tryout/HasilPeserta'
import DaftarBerjadwal, { type ItemBerjadwal } from '@/components/tryout/DaftarBerjadwal'
import { judulDenganSeri, nomorSeri } from '@/lib/tryout/judul'
import { akhirHariWib, infoPaket, type InfoPaket } from '@/lib/tryout/paket'
import { saringPintuMasuk } from '@/lib/tryout/pintu-masuk'
import { entriJadwalAktif, type JadwalDikirim } from '@/lib/tryout/jadwal'
import { nomorTesDari } from '@/lib/persiapan-tka/judul-tes'

export interface PaketTersedia extends InfoPaket {
  id: string
  judul: string
  kode: string
  /** Jumlah soal; null bila tidak terbaca. */
  jumlahSoal: number | null
  /** Bila paket ini berada di sebuah jadwal aktif: baris paket-di-jadwal dan nama jadwalnya (jam buka/tutup di atas sudah dari jadwal itu). */
  jadwalPaketId?: string
  jadwalNama?: string
}

/** Try out yang sudah terbit. Dibaca dengan klien biasa; kebijakan "Public reads published quizzes" yang berlaku. */
export async function paketTryOutTerbit(supabase: { from: (t: string) => any }): Promise<PaketTersedia[]> { // eslint-disable-line @typescript-eslint/no-explicit-any
  // Dimulai bersamaan dengan daftar paketnya; dipakai di bawah.
  const jadwalAktif = entriJadwalAktif()
  const { data } = await supabase
    .from('quizzes')
    .select('id, title, share_code, settings')
    .eq('kind', 'tryout')
    .eq('status', 'published')
    .order('created_at', { ascending: false })
  const terbit = ((data ?? []) as { id: string; title: string; share_code: string | null; settings: Record<string, unknown> | null }[]).filter((q) => q.share_code && !q.title.startsWith('Cek Akhir') && nomorTesDari(q.title) === null)

  // Jumlah soal tiap try out: hanya hitungannya yang dibaca (klien admin), bukan isi soalnya.
  const admin = createAdminClient()
  const jumlah = new Map<string, number | null>()
  await Promise.all(
    terbit.map(async (q) => {
      const { count } = await admin.from('questions').select('id', { count: 'exact', head: true }).eq('quiz_id', q.id)
      jumlah.set(q.id, typeof count === 'number' ? count : null)
    }),
  )

  // Paket yang ada di jadwal aktif tampil sekali per jadwal, dengan jam dari jadwal itu. Paket yang tidak ada
  // di jadwal mana pun tampil seperti dulu (jam dari pengaturan paket).
  const jadwal = await jadwalAktif
  const perPaket = new Map<string, typeof jadwal>()
  for (const e of jadwal) perPaket.set(e.quizId, [...(perPaket.get(e.quizId) ?? []), e])
  return terbit.flatMap((q) => {
    const dasar = { id: q.id, judul: q.title, kode: q.share_code as string, jumlahSoal: jumlah.get(q.id) ?? null, ...infoPaket(q.title, q.settings) }
    const entri = perPaket.get(q.id)
    if (!entri?.length) return [dasar]
    return entri.map((e) => ({ ...dasar, jadwalPaketId: e.jadwalPaketId, jadwalNama: e.jadwalNama, bukaPada: e.bukaPada, tutupPada: e.tutupPada ?? (e.bukaPada ? akhirHariWib(e.bukaPada) : null) }))
  })
}

/**
 * Halaman Try Out: try out yang tersedia (dengan statusnya bagi orang ini) dan
 * hasilnya. Mengerjakan terjadi di Sora; di sini orang hanya memilih lalu
 * dibawa ke sana. `petunjukMasuk` mengatakan cara masuk di layar Sora (kode
 * atau akun).
 */
export default function DaftarTryOut({
  paket: semuaPaket,
  hasil,
  petunjukMasuk,
  hrefHasil,
  kode,
  lewatiJadwal = false,
  nilai,
  selesaiJadwal = [],
}: {
  paket: PaketTersedia[]
  hasil: HasilTryOut | null
  petunjukMasuk: string
  /** Halaman hasil satu try out (di Tera, tanpa kode atau login lagi). */
  hrefHasil: (quizId: string, jadwalPaketId?: string) => string
  kode?: string
  /** Akun penguji: tombol Mulai tidak menunggu jadwal. */
  lewatiJadwal?: boolean
  /** Skor akhir tiap try out yang sudah dikerjakan dan dibuka hasilnya (kunci: id try out). */
  nilai?: Record<string, number | null>
  /** Paket-di-jadwal yang sudah dikirim orang ini: paket yang sama di jadwal lain tetap "belum dikerjakan". */
  selesaiJadwal?: JadwalDikirim[]
}) {
  const paket = saringPintuMasuk(semuaPaket, new Set(selesaiJadwal.map((d) => d.id)))
  const selesaiBuka = new Set((hasil?.paket ?? []).map((p) => p.quiz_id))
  const selesaiTunggu = new Set((hasil?.menunggu ?? []).map((m) => m.quiz_id).filter(Boolean) as string[])
  const judulTunggu = new Set((hasil?.menunggu ?? []).map((m) => m.judul))

  const sekarang = Date.now()
  const awal = (p: PaketTersedia) => `${TRYOUT_PATH}/q/${p.kode}${kode ? `?kode=${encodeURIComponent(kode)}` : '?akun=1'}`

  // `paket` terurut dari yang terbaru dibuat; seri (Try Out I, II, ...) dihitung dari jam buka, lalu waktu dibuat.
  const kunciDari = (p: PaketTersedia) => p.jadwalPaketId ?? p.id
  const seri = nomorSeri(paket.map((p, i) => ({ id: kunciDari(p), jenjang: p.jenjang, mapel: p.mapel, bukaPada: p.bukaPada, dibuat: paket.length - 1 - i })))

  const dikirimDiJadwal = new Map(selesaiJadwal.map((d) => [d.id, d.hasilDibuka]))
  const item: ItemBerjadwal[] = paket.map((p) => ({
    id: p.id,
    kunci: kunciDari(p),
    jadwalNama: p.jadwalNama,
    judul: judulDenganSeri(p.judul, seri.get(kunciDari(p)) ?? 1),
    jenjang: p.jenjang,
    kelas: p.kelas,
    mapel: p.mapel,
    menit: p.menit,
    jumlahSoal: p.jumlahSoal,
    bukaPada: p.bukaPada,
    tutupPada: p.tutupPada,
    // Paket di jadwal: keadaannya mengikuti percobaan DI JADWAL ITU (dan bendera hasil milik jadwal itu).
    // Paket tanpa jadwal: seperti dulu, menurut hasil per paket.
    keadaan: p.jadwalPaketId
      ? !dikirimDiJadwal.has(p.jadwalPaketId) ? 'belum' : dikirimDiJadwal.get(p.jadwalPaketId) ? 'selesai' : 'menunggu'
      : selesaiBuka.has(p.id) ? 'selesai' : selesaiTunggu.has(p.id) || judulTunggu.has(p.judul) ? 'menunggu' : 'belum',
    hrefMulai: awal(p),
    hrefHasil: hrefHasil(p.id, p.jadwalPaketId),
    nilai: p.jadwalPaketId ? (dikirimDiJadwal.get(p.jadwalPaketId) ? (nilai?.[`jp:${p.jadwalPaketId}`] ?? null) : null) : selesaiBuka.has(p.id) ? (nilai?.[p.id] ?? null) : null,
  }))

  return paket.length === 0 ? (
    <p className="rounded-xl bg-white p-5 text-sm text-gray-500 shadow ring-1 ring-gray-900/5">Belum ada try out. Nanti muncul di sini begitu dibuka.</p>
  ) : (
    <DaftarBerjadwal paket={item} petunjukMasuk={petunjukMasuk} sekarangServer={sekarang} lewatiJadwal={lewatiJadwal} />
  )
}
