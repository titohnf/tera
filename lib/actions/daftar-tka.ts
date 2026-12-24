'use server'

import { cookies, headers } from 'next/headers'
import { redirect } from 'next/navigation'
import { createAdminClient } from '@/lib/supabase/server-admin'
import { buatKode } from '@/lib/kode-peserta'
import { COOKIE_KODE, opsiCookieKode, umumContext } from '@/lib/umum'
import { learnerIdDariKode, muatPosisi, tryOut1Terbuka } from '@/lib/persiapan-tka/data'
import { hitungWaktu, TANGGAL_TKA_SD_2027 } from '@/lib/persiapan-tka/jadwal'
import { bacaPendaftaran, MAKS_ANAK_PER_WA, namaBanding } from '@/lib/persiapan-tka/pendaftaran'
import { akhirTrial, HARI_MINIMAL_TRIAL } from '@/lib/persiapan-tka/trial'

export interface KeadaanDaftar {
  galat: string | null
  /** Anak ini sudah punya kode: layar menawarkan masuk atau meminta kodenya lewat admin. Kodenya tidak pernah ditampilkan. */
  sudahAda?: boolean
  isi?: { nama: string; sekolah: string; wali: string; wa: string }
}

const hariWib = () => new Date(Date.now() + 7 * 3600e3).toISOString().slice(0, 10)

// Pembatas sebisanya per jaringan (memori instance), ditambah batas harian yang dihitung dari database.
const JENDELA_MS = 60 * 60 * 1000
const MAKS_PER_IP = 40
const MAKS_PER_HARI = 300
const daftarPerIp = new Map<string, number[]>()

/** Pendaftaran mandiri oleh orang tua: membuat peserta SD, langsung masuk, lalu menampilkan kodenya. */
export async function daftarMandiri(_: KeadaanDaftar, formData: FormData): Promise<KeadaanDaftar> {
  const teks = (k: string) => String(formData.get(k) ?? '').slice(0, 300)
  const isi = { nama: teks('nama'), sekolah: teks('sekolah'), wali: teks('wali'), wa: teks('wa') }
  // Kolom jebakan: tersembunyi dari manusia, sering diisi robot.
  if (teks('situs')) return { galat: 'Pendaftaran belum berhasil. Coba lagi sebentar lagi.', isi }
  const d = bacaPendaftaran({ ...isi, setuju: formData.get('setuju') === 'on' })
  if ('galat' in d) return { galat: d.galat, isi }

  const ip = ((await headers()).get('x-forwarded-for') ?? '').split(',')[0].trim() || 'tak-dikenal'
  const kini = Date.now()
  const baruIni = (daftarPerIp.get(ip) ?? []).filter((t) => kini - t < JENDELA_MS)
  if (baruIni.length >= MAKS_PER_IP) return { galat: 'Terlalu banyak pendaftaran dari jaringan ini. Coba lagi satu jam lagi, atau hubungi admin.', isi }

  if (!(await tryOut1Terbuka())) return { galat: 'Pendaftaran sedang ditutup. Hubungi admin lewat WhatsApp, ya.', isi }
  const admin = createAdminClient()
  const [sama, hariIni] = await Promise.all([
    admin.from('learners').select('name').eq('wa', d.wa),
    admin.from('learners').select('id', { count: 'exact', head: true }).gte('setuju_privasi_pada', new Date(kini - 86400e3).toISOString()),
  ])
  if (sama.error || hariIni.error) return { galat: 'Pendaftaran belum berhasil. Periksa internetmu, lalu coba lagi.', isi }
  const terdaftar = (sama.data ?? []) as { name: string }[]
  if (terdaftar.some((x) => namaBanding(x.name) === namaBanding(d.nama))) return { galat: null, sudahAda: true, isi }
  if (terdaftar.length >= MAKS_ANAK_PER_WA) return { galat: 'Nomor WhatsApp ini sudah dipakai untuk beberapa anak. Hubungi admin untuk menambah.', isi }
  if ((hariIni.count ?? 0) >= MAKS_PER_HARI) return { galat: 'Pendaftaran hari ini sudah penuh. Coba lagi besok, atau hubungi admin.', isi }

  let kode: string | null = null
  for (let i = 0; i < 6 && !kode; i++) {
    const calon = buatKode()
    const { error } = await admin
      .from('learners')
      .insert({ name: d.nama, sekolah: d.sekolah, jenjang: 'SD', nama_wali: d.wali, wa: d.wa, access_code: calon, setuju_privasi_pada: new Date(kini).toISOString() })
    if (!error) kode = calon
    else if (!error.message.includes('learners_access_code_key')) break
  }
  if (!kode) return { galat: 'Pendaftaran belum berhasil. Coba lagi sebentar lagi, atau hubungi admin.', isi }
  daftarPerIp.set(ip, [...baruIni, kini])
  ;(await cookies()).set(COOKIE_KODE, kode, opsiCookieKode)
  redirect('/umum/mulai')
}

/** Trial 14 hari yang dimulai sendiri. Satu kali per anak, sesudah Try Out 1, dan selama TKA belum terlalu dekat. */
export async function mulaiTrialSendiri(): Promise<void> {
  const { kode, studentId } = await umumContext()
  const learnerId = await learnerIdDariKode(kode)
  const mulai = hariWib()
  const sisa = hitungWaktu(mulai, TANGGAL_TKA_SD_2027, mulai).hariLagi ?? 0
  if (learnerId && !studentId && sisa >= HARI_MINIMAL_TRIAL && (await muatPosisi(kode))) {
    const admin = createAdminClient()
    const { count, error } = await admin.from('tka_rencana').select('id', { count: 'exact', head: true }).eq('learner_id', learnerId).eq('mapel', 'Matematika')
    if (error) throw new Error(`Trial belum bisa dibuka: ${error.message}`)
    if (count === 0) {
      const { error: galat } = await admin.from('tka_rencana').insert({ learner_id: learnerId, mapel: 'Matematika', jenjang: 'SD', tanggal_tka: TANGGAL_TKA_SD_2027, mulai, trial_sampai: akhirTrial(mulai) })
      // Tombol tertekan dua kali: indeks unik menolak yang kedua, dan rencananya memang sudah ada.
      if (galat && galat.code !== '23505') throw new Error(`Trial belum bisa dibuka: ${galat.message}`)
    }
  }
  redirect('/umum/persiapan')
}
