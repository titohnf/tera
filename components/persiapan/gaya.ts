/**
 * Gaya khusus SiapTKA (diseragamkan 25 Des 2026, lihat "Pengecualian SiapTKA" di `docs/desain-siswa.md`): kartu datar
 * bergaris 2px di semua sisi. Tepi bawah tebal hanya milik tombol utama (`.tebing`). Jangan memakai `KARTU` dari
 * `components/ui/desain.tsx` di layar SiapTKA; layar yang dipakai bersama didatarkan lewat kelas `.siaptka` di `app/globals.css`.
 */
export const KARTU_TKA = 'rounded-2xl border-2 border-slate-200 bg-white'

/** Kartu yang seluruhnya bisa ditekan. Selalu disertai `PanahKartu` di kanan. */
export const KARTU_TKA_TEKAN = `${KARTU_TKA} transition active:bg-slate-100`

/** Judul kartu yang dipisah garis selebar kartu dari isinya. Hanya di kartu berjarak isi 20px (`p-5`). */
export const JUDUL_KARTU = '-mx-5 border-b-2 border-slate-200 px-5 pb-3.5 text-base font-extrabold text-slate-900'

/** Semua tombol SiapTKA: tinggi 48px, sudut 12px, huruf 16px tebal. */
const TOMBOL = 'flex min-h-12 w-full items-center justify-center rounded-xl px-5 text-center text-base font-extrabold'
export const TOMBOL_UTAMA = `tebing ${TOMBOL} bg-tera py-3 text-white disabled:opacity-40`

/** Tombol yang membuka WhatsApp sebagai aksi utama. */
export const TOMBOL_WA = `tebing ${TOMBOL} bg-[#008236] [--tebing:#14532d] py-3 text-white disabled:opacity-40`

/** Tombol kedua ("Ke Beranda", "Lihat Detail Progres"): datar. `!`: aturan `button { border-color }` tidak berlapis. */
export const TOMBOL_KEDUA = `${TOMBOL} border-2 border-slate-300! bg-white py-2.5 text-tera-tua transition active:bg-slate-100`
