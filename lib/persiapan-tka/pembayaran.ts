/** Tujuan pembayaran paket Persiapan TKA. Satu sumber untuk halaman cara bayar dan pesan WhatsApp. */
export const REKENING = { bank: 'BSI (Bank Syariah Indonesia)', nomor: '7253105202', atasNama: 'Yayasan Tera Inspirasi Bangsa' }
/**
 * `gambar` sudah memuat nominalnya, jadi jumlahnya langsung muncul saat dipindai. Bila harga berubah, gambarnya wajib
 * dibuat ulang (dijaga tes). `gambarAsli` adalah QRIS cetak tanpa nominal, cadangan bila aplikasi pembayar menolak.
 */
export const QRIS = { gambar: '/qris-tera-99000.png', nominal: 99000, gambarAsli: '/qris-tera.jpg', nama: 'YYS TERA INSPIRASI BANGSA' }
/** Batas hari meminta uang kembali penuh setelah bayar. BELUM DITETAPKAN pemilik: selama null, tidak ditampilkan. */
export const HARI_UANG_KEMBALI: number | null = null

export const METODE = { transfer: 'Transfer', qris: 'QRIS', tunai: 'Tunai' } as const
export type Metode = keyof typeof METODE

export interface IsianBayar {
  nominal: number
  metode: Metode
  tanggal: string
}

/** Memeriksa isian admin. Tanggal tidak boleh di masa depan; nominal boleh diketik "99.000". */
export function bacaIsianBayar(nominal: string, metode: string, tanggal: string, hariIni: string): IsianBayar | null {
  const angka = /^\s*(Rp\s*)?\d[\d.]*\s*$/i.test(nominal) ? Number(nominal.replace(/\D/g, '')) : 0
  if (!Number.isSafeInteger(angka) || angka < 1000 || angka > 10_000_000) return null
  if (!Object.hasOwn(METODE, metode)) return null
  if (!/^\d{4}-\d{2}-\d{2}$/.test(tanggal) || Number.isNaN(Date.parse(tanggal)) || tanggal > hariIni) return null
  return { nominal: angka, metode: metode as Metode, tanggal }
}
