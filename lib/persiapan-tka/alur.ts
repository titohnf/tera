/** Alamat layar penuh SiapTKA: tanpa bilah atas dan bawah, satu langkah dengan satu tombol utama. Fungsi MURNI. */
const LAYAR_PENUH = new Set(['/umum/mulai', '/umum/mulai/giliran', '/umum/persiapan/hasil', '/umum/persiapan/rencana'])
export const layarPenuh = (jalur: string) => LAYAR_PENUH.has(jalur.replace(/\/$/, ''))
