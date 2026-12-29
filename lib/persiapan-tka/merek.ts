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

/** Kebalikannya: kode dari `location.hash`, atau null bila isinya bukan kode. */
export function kodeDariHash(hash: string): string | null {
  const kode = hash.replace(/^#/, '').toUpperCase()
  return /^[A-Z0-9]{4,12}$/.test(kode) ? kode : null
}
