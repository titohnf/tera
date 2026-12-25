/** Tanggal "YYYY-MM-DD" (kalender WIB) menjadi teks — fungsi MURNI. */
const BULAN = ['Jan', 'Feb', 'Mar', 'Apr', 'Mei', 'Jun', 'Jul', 'Agu', 'Sep', 'Okt', 'Nov', 'Des']
const BULAN_PANJANG = ['Januari', 'Februari', 'Maret', 'April', 'Mei', 'Juni', 'Juli', 'Agustus', 'September', 'Oktober', 'November', 'Desember']
const HARI = ['Minggu', 'Senin', 'Selasa', 'Rabu', 'Kamis', 'Jumat', 'Sabtu']

const bulanKe = (t: string) => Number(t.slice(5, 7)) - 1
/** "5 Apr" */
export const tanggalPendek = (t: string) => `${Number(t.slice(8))} ${BULAN[bulanKe(t)]}`
/** "5 April" */
export const tanggalLengkap = (t: string) => `${Number(t.slice(8))} ${BULAN_PANJANG[bulanKe(t)]}`
/** "Senin, 28 Des" */
export const hariTanggal = (t: string) => `${HARI[new Date(`${t}T00:00:00Z`).getUTCDay()]}, ${tanggalPendek(t)}`
/** "28 sampai 31 Des", "30 Des sampai 2 Jan", atau "28 Des" bila satu hari. */
export const rentangTanggal = (dari: string, sampai: string) =>
  dari === sampai ? tanggalPendek(dari) : dari.slice(0, 7) === sampai.slice(0, 7) ? `${Number(dari.slice(8))} sampai ${tanggalPendek(sampai)}` : `${tanggalPendek(dari)} sampai ${tanggalPendek(sampai)}`
