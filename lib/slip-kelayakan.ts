import type { SupabaseClient } from '@supabase/supabase-js'

/**
 * Apakah sebuah slip DRAF layak dibayar, dinilai dari isinya sekarang.
 *
 * Slip menghitung semua sesi yang sudah lewat tanpa menunggu persetujuan jurnal
 * (lihat `hasTakenPlace` di payroll-journal.ts); status jurnal hanya keterangan.
 * Draf juga hanya dihitung ulang saat halaman slip bulan itu dibuka, sehingga
 * draf lama bisa tertinggal dari jadwal. Contoh nyata (Des 2026): draf Juli
 * seorang tutor memuat tiga item yang menunjuk sesi yang sudah terhapus karena
 * jadwal kelas dibuat ulang, dan draf Agustusnya hanya berisi sesi yang belum
 * disetujui.
 *
 * Tiga keadaan dibedakan karena sikap yang pantas berbeda:
 *  - `hilang`   item menunjuk sesi yang sudah dihapus atau dibatalkan. Angka di
 *               slip pasti salah: BLOKIR sampai slip dibangkitkan ulang.
 *  - `tertinggal` sesi tutor bulan itu yang sudah lewat tetapi belum ada di slip.
 *               Slip tertinggal dari jadwal: BLOKIR sampai dibangkitkan ulang.
 *  - `belumDisetujui` sesi ada di slip tetapi jurnalnya belum disetujui. Ini
 *               keputusan admin (boleh dibayar dulu), jadi cukup MINTA KONFIRMASI.
 */

export interface KelayakanSlip {
  jumlahItem: number
  hilang: number
  tertinggal: number
  belumDisetujui: { total: number; jurnalBelumLengkap: number; menungguReview: number; ditolak: number }
}

const UKURAN_POTONGAN = 100

export async function periksaKelayakanSlip(
  admin: SupabaseClient,
  slip: { tutor_id: string; month: string; line_items: { sessionId?: string }[] | null },
  nowIso: string = new Date().toISOString(),
): Promise<KelayakanSlip> {
  const ids = [...new Set((slip.line_items ?? []).map(i => i.sessionId).filter((x): x is string => !!x))]

  type Sesi = { id: string; status: string; payroll_status: string }
  const ada = new Map<string, Sesi>()
  for (let i = 0; i < ids.length; i += UKURAN_POTONGAN) {
    const { data } = await admin
      .from('sessions')
      .select('id, status, payroll_status')
      .in('id', ids.slice(i, i + UKURAN_POTONGAN))
    for (const s of (data ?? []) as Sesi[]) ada.set(s.id, s)
  }

  let hilang = 0
  const belum = { total: 0, jurnalBelumLengkap: 0, menungguReview: 0, ditolak: 0 }
  for (const id of ids) {
    const s = ada.get(id)
    if (!s || s.status === 'cancelled') { hilang++; continue }
    if (s.status === 'completed' && s.payroll_status === 'approved') continue
    belum.total++
    if (s.status !== 'completed') belum.jurnalBelumLengkap++
    else if (s.payroll_status === 'rejected') belum.ditolak++
    else belum.menungguReview++
  }

  // Rentang bulan sama persis dengan generatePayslip (batas UTC) dan
  // aturan "sudah lewat" yang sama, supaya yang dianggap tertinggal di sini
  // memang yang akan dimasukkan generator.
  const [tahun, bulan] = slip.month.split('-').map(Number)
  const mulai = `${slip.month}-01T00:00:00.000Z`
  const akhir = new Date(Date.UTC(tahun, bulan, 1)).toISOString()
  const { data: sesiBulan } = await admin
    .from('sessions')
    .select('id')
    .eq('tutor_id', slip.tutor_id)
    .neq('status', 'cancelled')
    .gte('scheduled_at', mulai)
    .lt('scheduled_at', akhir)
    .lte('scheduled_at', nowIso)
  const diSlip = new Set(ids)
  const tertinggal = ((sesiBulan ?? []) as { id: string }[]).filter(s => !diSlip.has(s.id)).length

  return { jumlahItem: ids.length, hilang, tertinggal, belumDisetujui: belum }
}

/** Alasan blokir (harus dibangkitkan ulang) dan/atau pertanyaan konfirmasi, atau null bila bersih. */
export function pesanKelayakanSlip(k: KelayakanSlip): { blokir?: string; konfirmasi?: string } {
  const hasil: { blokir?: string; konfirmasi?: string } = {}

  const sebab: string[] = []
  if (k.hilang > 0) sebab.push(`${k.hilang} item menunjuk sesi yang sudah dihapus atau dibatalkan`)
  if (k.tertinggal > 0) sebab.push(`${k.tertinggal} sesi bulan ini sudah lewat tetapi belum masuk slip`)
  if (sebab.length > 0) {
    hasil.blokir =
      `Slip ini tidak cocok dengan jadwal: ${sebab.join('; ')}. ` +
      'Buat ulang slip bulan ini dari halaman Slip Gaji, periksa angkanya, lalu coba lagi.'
  }

  const b = k.belumDisetujui
  if (b.total > 0) {
    const rinci: string[] = []
    if (b.jurnalBelumLengkap) rinci.push(`${b.jurnalBelumLengkap} jurnal belum lengkap`)
    if (b.menungguReview) rinci.push(`${b.menungguReview} menunggu review`)
    if (b.ditolak) rinci.push(`${b.ditolak} ditolak`)
    hasil.konfirmasi =
      `${b.total} dari ${k.jumlahItem} sesi di slip ini belum disetujui jurnalnya (${rinci.join(', ')}). ` +
      'Slip tetap menghitung sesi itu. Lanjutkan?'
  }

  return hasil
}
