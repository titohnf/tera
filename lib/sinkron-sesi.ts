import { coversSession, type EnrollmentWindow } from '@/lib/enrollment'
import { lineItemQty, type LineItem } from '@/lib/invoice-qty'

/**
 * Sinkron tiga arah per kelas: orang tua (invoice), sistem (sesi di kalender),
 * dan tutor (gaji).
 *
 *   A  kalender  — sesi non-batal milik kelas (dan siswanya)
 *   B  disetujui — sesi selesai yang sudah DISETUJUI di Review Gaji. Slip gaji
 *                  menghitung semua sesi yang sudah lewat tanpa menunggu
 *                  persetujuan, jadi B adalah ukuran kelayakan bayar, bukan isi slip
 *   C  ditagih   — pertemuan tertagih di invoice yang sudah terbit (privat)
 *
 * Halaman Invoice sudah membandingkan C dengan A, dan Review Gaji menilai
 * hubungan tutor dengan sesi. Di sini ketiganya disandingkan supaya yang
 * terlihat adalah SEBAB selisih: pertemuan yang tertagih tetapi tidak dibayar
 * ke tutor, dibayar tetapi tidak ditagih, atau tertahan karena jurnal.
 *
 * Ini bahan tinjauan akhir bulan, bukan alarm: sepanjang bulan berjalan
 * jumlah sesi memang masih bergerak (sesi tambahan, pembatalan, pengganti).
 * Tidak ada yang dikoreksi otomatis dan tidak ada yang diblokir.
 *
 * Aturan "sampai bulan terakhir yang sudah ditagihkan" sama dengan halaman
 * Invoice: sesi bulan yang memang belum waktunya ditagih tidak boleh ikut
 * dihitung, kalau tidak semua kelas tampak "kurang tagih" sepanjang semester.
 */

export interface KelasSinkron {
  id: string
  name: string
  class_type: string | null
}

export interface SesiSinkron {
  id: string
  class_id: string
  tutor_id: string | null
  scheduled_at: string
  status: string
  payroll_status: string
}

export interface KeanggotaanSinkron extends EnrollmentWindow {
  class_id: string
}

export interface InvoiceSinkron {
  class_id: string | null
  status: string
  issued_at: string
  line_items: LineItem[] | null
}

export interface SlipSinkron {
  tutor_id: string
  month: string
  status: string
  line_items: { sessionId?: string }[] | null
}

export interface BarisSinkron {
  classId: string
  className: string
  privat: boolean
  /** Bulan terakhir yang dihitung (privat: bulan terakhir yang sudah ditagihkan). */
  sampaiBulan: string
  kalender: number
  dibayar: number
  /** Null bila bukan kelas privat, atau belum ada invoice yang terbit. */
  ditagih: number | null
  invoiceBelumTerbit: boolean
  tertahan: { jurnalBelumLengkap: number; menungguReview: number; ditolak: number }
  slipTertinggal: number
  catatan: string[]
  berbeda: boolean
}

const bulanDari = (iso: string) => iso.slice(0, 7)

export function hitungSinkron(input: {
  kelas: KelasSinkron[]
  sesi: SesiSinkron[]
  keanggotaan: KeanggotaanSinkron[]
  invoice: InvoiceSinkron[]
  slip: SlipSinkron[]
  /** YYYY-MM: dihitung sampai akhir bulan ini. */
  bulan: string
  sekarang: Date
}): BarisSinkron[] {
  const { bulan, sekarang } = input

  const sesiPerKelas = new Map<string, SesiSinkron[]>()
  for (const s of input.sesi) {
    if (s.status === 'cancelled') continue
    const arr = sesiPerKelas.get(s.class_id) ?? []
    arr.push(s)
    sesiPerKelas.set(s.class_id, arr)
  }

  const anggotaPerKelas = new Map<string, KeanggotaanSinkron[]>()
  for (const k of input.keanggotaan) {
    const arr = anggotaPerKelas.get(k.class_id) ?? []
    arr.push(k)
    anggotaPerKelas.set(k.class_id, arr)
  }

  const invoicePerKelas = new Map<string, InvoiceSinkron[]>()
  for (const i of input.invoice) {
    if (!i.class_id || i.status === 'cancelled') continue
    const arr = invoicePerKelas.get(i.class_id) ?? []
    arr.push(i)
    invoicePerKelas.set(i.class_id, arr)
  }

  // Sesi yang sudah masuk slip, dan status slip tiap (tutor, bulan).
  const sesiDiSlip = new Set<string>()
  const statusSlip = new Map<string, string>()
  for (const p of input.slip) {
    statusSlip.set(`${p.tutor_id}|${p.month}`, p.status)
    for (const x of p.line_items ?? []) if (x.sessionId) sesiDiSlip.add(x.sessionId)
  }

  const baris: BarisSinkron[] = []

  for (const k of input.kelas) {
    if (k.class_type === 'yayasan') continue
    let sesi = (sesiPerKelas.get(k.id) ?? []).filter(s => bulanDari(s.scheduled_at) <= bulan)
    if (sesi.length === 0) continue

    const privat = k.class_type === 'private'

    // Kelas privat: hanya sesi yang jatuh di rentang keanggotaan siswanya,
    // seperti halaman Invoice. Tanpa keanggotaan sama sekali, semua sesi dipakai.
    if (privat) {
      const anggota = anggotaPerKelas.get(k.id) ?? []
      if (anggota.length > 0) {
        const tercakup = sesi.filter(s => anggota.some(a => coversSession(a, s.scheduled_at)))
        sesi = tercakup
      }
    }

    // Invoice yang sudah terbit (bukan draft: isinya otomatis mengikuti jadwal).
    const terbit = privat
      ? (invoicePerKelas.get(k.id) ?? []).filter(i => i.status !== 'draft' && bulanDari(i.issued_at) <= bulan)
      : []
    const bulanTagihTerakhir = terbit.reduce((m, i) => (bulanDari(i.issued_at) > m ? bulanDari(i.issued_at) : m), '')
    const invoiceBelumTerbit = privat && terbit.length === 0

    // Privat dihitung sampai bulan terakhir yang sudah ditagihkan; lainnya
    // sampai bulan yang dipilih.
    const sampai = privat && bulanTagihTerakhir ? bulanTagihTerakhir : bulan
    const sesiHitung = sesi.filter(s => bulanDari(s.scheduled_at) <= sampai)

    const dibayarList = sesiHitung.filter(s => s.status === 'completed' && s.payroll_status === 'approved')
    const A = sesiHitung.length
    const B = dibayarList.length
    const C = privat && !invoiceBelumTerbit
      ? terbit.reduce((sum, i) => sum + lineItemQty(i.line_items), 0)
      : null

    // Sesi yang sudah waktunya tetapi belum disetujui, sampai bulan yang dipilih.
    const tertahan = { jurnalBelumLengkap: 0, menungguReview: 0, ditolak: 0 }
    for (const s of sesi) {
      if (new Date(s.scheduled_at) >= sekarang) continue
      if (s.status === 'completed' && s.payroll_status === 'approved') continue
      if (s.status !== 'completed') tertahan.jurnalBelumLengkap++
      else if (s.payroll_status === 'rejected') tertahan.ditolak++
      else tertahan.menungguReview++
    }

    // Disetujui, slip bulannya sudah terkirim/dibayar, tetapi sesinya tidak ada di slip.
    const slipTertinggal = dibayarList.filter(s => {
      if (!s.tutor_id) return false
      const st = statusSlip.get(`${s.tutor_id}|${bulanDari(s.scheduled_at)}`)
      return (st === 'sent' || st === 'paid') && !sesiDiSlip.has(s.id)
    }).length

    const catatan: string[] = []

    if (invoiceBelumTerbit) {
      catatan.push('Belum ada invoice yang terbit (masih draft atau belum dibuat).')
    } else if (C !== null && C !== A) {
      if (A > C) {
        const selisih = A - C
        const sudahDibayar = Math.max(0, B - C)
        catatan.push(
          `Kurang tagih ${selisih} pertemuan` +
            (sudahDibayar > 0 ? ` — ${sudahDibayar} di antaranya sudah disetujui untuk gaji tutor.` : '.'),
        )
      } else {
        catatan.push(`Lebih tagih ${C - A} pertemuan (tertagih ${C}, di kalender ${A}).`)
      }
    }

    const bagian: string[] = []
    if (tertahan.jurnalBelumLengkap) bagian.push(`${tertahan.jurnalBelumLengkap} jurnal belum lengkap`)
    if (tertahan.menungguReview) bagian.push(`${tertahan.menungguReview} menunggu review`)
    if (tertahan.ditolak) bagian.push(`${tertahan.ditolak} ditolak`)
    if (bagian.length) catatan.push(`Belum disetujui untuk gaji: ${bagian.join(', ')}.`)

    if (slipTertinggal) catatan.push(`${slipTertinggal} sesi disetujui belum masuk slip yang sudah terkirim.`)

    baris.push({
      classId: k.id,
      className: k.name,
      privat,
      sampaiBulan: sampai,
      kalender: A,
      dibayar: B,
      ditagih: C,
      invoiceBelumTerbit,
      tertahan,
      slipTertinggal,
      catatan,
      berbeda: catatan.length > 0,
    })
  }

  // Yang berbeda lebih dulu, lalu menurut nama.
  return baris.sort((a, b) => Number(b.berbeda) - Number(a.berbeda) || a.className.localeCompare(b.className, 'id'))
}
