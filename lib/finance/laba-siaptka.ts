import type { SupabaseClient } from '@supabase/supabase-js'
import type { FinancePeriod, OperationalExpense } from './laba-rugi'

/**
 * Laba rugi khusus program SiapTKA, basis kas. Sengaja terpisah dari laba rugi bimbel (keputusan pemilik
 * 26 Des 2026) supaya terlihat apakah programnya sendiri untung. Pembayaran akun penguji tidak dihitung.
 */
export interface BayarSiapTka {
  nama: string
  nominal: number
  /** YYYY-MM-DD */
  tanggal: string
}

export interface LabaSiapTka {
  masuk: number
  biaya: number
  laba: number
  bayar: BayarSiapTka[]
  daftarBiaya: OperationalExpense[]
  perKategori: { category: string; total: number }[]
  /** Terbaru dulu; hanya bulan yang ada isinya. Selalu seluruh riwayat, apa pun periodenya. */
  perBulan: { bulan: string; anak: number; masuk: number; biaya: number; laba: number }[]
}

export function hitungLabaSiapTka(semuaBayar: BayarSiapTka[], semuaBiaya: OperationalExpense[], periode: FinancePeriod): LabaSiapTka {
  const cocok = (t: string) => periode.kind === 'all' || t.slice(0, 7) === periode.month
  const terbaru = (a: string, b: string) => b.localeCompare(a)
  const bayar = semuaBayar.filter((b) => cocok(b.tanggal)).sort((a, b) => terbaru(a.tanggal, b.tanggal))
  const daftarBiaya = semuaBiaya.filter((b) => cocok(b.incurred_on)).sort((a, b) => terbaru(a.incurred_on, b.incurred_on))
  const masuk = bayar.reduce((n, b) => n + b.nominal, 0)
  const biaya = daftarBiaya.reduce((n, b) => n + b.amount, 0)

  const kategori = new Map<string, number>()
  for (const b of daftarBiaya) kategori.set(b.category, (kategori.get(b.category) ?? 0) + b.amount)

  const bulan = new Map<string, { anak: number; masuk: number; biaya: number }>()
  const ambil = (t: string) => {
    const k = t.slice(0, 7)
    const ada = bulan.get(k) ?? { anak: 0, masuk: 0, biaya: 0 }
    bulan.set(k, ada)
    return ada
  }
  for (const b of semuaBayar) {
    const m = ambil(b.tanggal)
    m.anak += 1
    m.masuk += b.nominal
  }
  for (const b of semuaBiaya) ambil(b.incurred_on).biaya += b.amount

  return {
    masuk,
    biaya,
    laba: masuk - biaya,
    bayar,
    daftarBiaya,
    perKategori: [...kategori].map(([category, total]) => ({ category, total })).sort((a, b) => b.total - a.total),
    perBulan: [...bulan].map(([k, v]) => ({ bulan: k, ...v, laba: v.masuk - v.biaya })).sort((a, b) => terbaru(a.bulan, b.bulan)),
  }
}

/** PostgREST memotong diam-diam di 1000 baris, jadi dibaca per halaman sampai habis. */
export async function semuaBaris<T>(ambil: (dari: number, sampai: number) => PromiseLike<{ data: unknown; error: { message: string; code?: string } | null }>): Promise<{ baris: T[]; galat: { message: string; code?: string } | null }> {
  const baris: T[] = []
  for (let i = 0; ; i += 1000) {
    const { data, error } = await ambil(i, i + 999)
    if (error) return { baris, galat: error }
    const d = (data ?? []) as T[]
    baris.push(...d)
    if (d.length < 1000) return { baris, galat: null }
  }
}

/** `biaya: null` berarti tabel biayanya belum dibuat (migrasi 294), supaya layar tidak menampilkan biaya nol yang menyesatkan. */
export async function muatLabaSiapTka(admin: SupabaseClient): Promise<{ bayar: BayarSiapTka[]; biaya: OperationalExpense[] | null }> {
  const [b, k] = await Promise.all([
    semuaBaris<{ nominal: number; dibayar_pada: string; learners: { name: string; penguji: boolean | null } }>((x, y) =>
      admin.from('tka_pembayaran').select('nominal, dibayar_pada, learners!inner(name, penguji)').order('id').range(x, y)),
    semuaBaris<OperationalExpense>((x, y) =>
      admin.from('tka_biaya').select('id, incurred_on, category, description, amount, notes').order('id').range(x, y)),
  ])
  if (b.galat) throw new Error(`Pembayaran SiapTKA gagal dibaca: ${b.galat.message}`)
  const belumAda = k.galat?.code === 'PGRST205' || k.galat?.code === '42P01'
  if (k.galat && !belumAda) throw new Error(`Biaya SiapTKA gagal dibaca: ${k.galat.message}`)
  return {
    bayar: b.baris.filter((x) => !x.learners.penguji).map((x) => ({ nama: x.learners.name, nominal: Number(x.nominal), tanggal: x.dibayar_pada })),
    biaya: belumAda ? null : k.baris.map((x) => ({ ...x, amount: Number(x.amount) })),
  }
}
