/** Tahap seorang anak di SiapTKA menurut apa yang perlu dikerjakan admin. Fungsi MURNI; urutan daftar = urutan tampil. */
export type Tahap = 'gagal_dibaca' | 'periksa' | 'perlu_bayar' | 'belum_rencana' | 'belum_tryout' | 'belum_mulai' | 'gratis' | 'penuh' | 'jeda'

export const TAHAP: { kunci: Tahap; judul: string; tindakan: string; /** Perlu dikerjakan admin; selain itu cukup dipantau. */ perluTindakan: boolean }[] = [
  { kunci: 'gagal_dibaca', judul: 'Rinciannya belum terbaca', tindakan: 'Sambungan ke database terputus sesaat. Muat ulang halaman ini.', perluTindakan: true },
  { kunci: 'periksa', judul: 'Bukti bayar perlu diperiksa', tindakan: 'Cocokkan dengan rekening, lalu catat pembayarannya.', perluTindakan: true },
  { kunci: 'perlu_bayar', judul: 'Latihan terkunci, menunggu pembayaran', tindakan: 'Kirim pesan yang bertanda "giliran ini". Kalau uangnya sudah masuk, catat pembayarannya.', perluTindakan: true },
  { kunci: 'belum_rencana', judul: 'Sudah try out, belum ditawari latihan', tindakan: 'Kirim Pesan 1 (nilai), tekan "Siapkan rencana latihannya", lalu kirim Pesan 2 (tawaran) yang muncul.', perluTindakan: true },
  { kunci: 'belum_tryout', judul: 'Mendaftar sendiri, belum Try Out 1', tindakan: 'Kirim pesan pengingat berisi kodenya.', perluTindakan: true },
  { kunci: 'belum_mulai', judul: 'Rencana siap, belum mulai latihan', tindakan: 'Kirim pesan yang bertanda "giliran ini". Masa gratisnya baru dihitung saat latihan pertama dikerjakan.', perluTindakan: true },
  { kunci: 'gratis', judul: 'Sedang masa gratis', tindakan: 'Pantau saja. Kirim pesan kalau ada yang bertanda "giliran ini".', perluTindakan: false },
  { kunci: 'penuh', judul: 'Latihan terbuka penuh', tindakan: 'Sudah membayar, siswa bimbel, atau dibuka admin. Kirim ringkasan kemajuan sesekali.', perluTindakan: false },
  { kunci: 'jeda', judul: 'Dijeda', tindakan: 'Buka lagi kalau anaknya siap melanjutkan.', perluTindakan: false },
]

export interface KeadaanAnakTka {
  rencana: 'aktif' | 'jeda' | null
  belumMulai: boolean
  trialSampai: string | null
  buktiDikirim: boolean
}

export function tahapAnak(k: KeadaanAnakTka, tryOutSelesai: number, hariIni: string): Tahap {
  if (k.rencana === null) return tryOutSelesai > 0 ? 'belum_rencana' : 'belum_tryout'
  if (k.buktiDikirim) return 'periksa'
  if (k.rencana === 'jeda') return 'jeda'
  // Tanpa masa gratis, `trialSampai` disimpan sehari sebelum mulai, jadi ikut terbaca "sudah lewat".
  if (k.trialSampai !== null) return hariIni > k.trialSampai ? 'perlu_bayar' : 'gratis'
  return k.belumMulai ? 'belum_mulai' : 'penuh'
}
