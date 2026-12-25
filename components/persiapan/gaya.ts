/**
 * Gaya khusus SiapTKA (diseragamkan 25 Des 2026, lihat "Pengecualian SiapTKA" di `docs/desain-siswa.md`): kartu datar
 * bergaris 2px di semua sisi. Tepi bawah tebal hanya milik tombol utama (`.tebing`). Jangan memakai `KARTU` dari
 * `components/ui/desain.tsx` di layar SiapTKA; layar yang dipakai bersama didatarkan lewat kelas `.siaptka` di `app/globals.css`.
 */
export const KARTU_TKA = 'rounded-2xl border-2 border-slate-200 bg-white'

/** Kartu yang seluruhnya bisa ditekan. Selalu disertai `PanahKartu` di kanan. */
export const KARTU_TKA_TEKAN = `${KARTU_TKA} transition active:bg-slate-100`

/** Tombol kedua ("Kembali", "Lihat Perjalananmu"): datar, garisnya sedikit lebih tua dari garis kartu. */
export const TOMBOL_KEDUA = 'flex min-h-12 items-center justify-center rounded-2xl border-2 border-slate-300 bg-white px-5 py-2.5 text-center text-base font-extrabold text-tera-tua transition active:bg-slate-100'
