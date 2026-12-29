/** Nama produk latihan TKA untuk umum. Satu sumber, supaya mudah diganti bila mereknya berubah. */
export const NAMA_PRODUK = 'SiapTKA'
export const PEMILIK_PRODUK = 'by Bimbel Tera'
export const NAMA_PRODUK_LENGKAP = `${NAMA_PRODUK} ${PEMILIK_PRODUK}`
export const ALAMAT_PRODUK = 'https://tka.bimbeltera.com'
export const ALAMAT_MASUK_PRODUK = `${ALAMAT_PRODUK}/login`

/**
 * Tautan ke layar masuk dengan kode yang sudah terisi; anak tinggal menekan "Masuk". Kodenya sesudah `#` supaya tidak ikut
 * terkirim ke server, catatan akses, atau pratinjau WhatsApp. Sengaja tidak masuk otomatis.
 */
export const tautanMasuk = (kode: string) => `${ALAMAT_MASUK_PRODUK}#${encodeURIComponent(kode)}`

const PENANDA_ORTU = '-orang-tua'
export const JALUR_ORANG_TUA = '/umum/persiapan/orang-tua'

/**
 * Tautan untuk orang tua: langsung ke halamannya bila HP-nya sudah masuk. Bila belum, pengalihan ke layar masuk membawa
 * bagian sesudah `#`, jadi kodenya terisi dan sesudah masuk ia tetap mendarat di halaman orang tua.
 */
export const tautanOrangTua = (kode: string) => `${ALAMAT_PRODUK}${JALUR_ORANG_TUA}#${encodeURIComponent(kode)}${PENANDA_ORTU}`

/** Kebalikannya: isi `location.hash`, atau null bila bukan kode. */
export function kodeDariHash(hash: string): { kode: string; orangTua: boolean } | null {
  const isi = hash.replace(/^#/, '')
  const orangTua = isi.endsWith(PENANDA_ORTU)
  const kode = (orangTua ? isi.slice(0, -PENANDA_ORTU.length) : isi).toUpperCase()
  return /^[A-Z0-9]{4,12}$/.test(kode) ? { kode, orangTua } : null
}
