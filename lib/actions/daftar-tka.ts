'use server'

import { cookies, headers } from 'next/headers'
import { redirect } from 'next/navigation'
import { after } from 'next/server'
import { revalidatePath } from 'next/cache'
import { createAdminClient } from '@/lib/supabase/server-admin'
import { buatKode } from '@/lib/kode-peserta'
import { alamatPengunjung } from '@/lib/tryout/batas-kode'
import { COOKIE_KODE, opsiCookieKode, umumContext } from '@/lib/umum'
import { learnerIdDariKode, muatPosisi, tryOut1Terbuka } from '@/lib/persiapan-tka/data'
import { selisihHari, TANGGAL_TKA_SD_2027 } from '@/lib/persiapan-tka/jadwal'
import { bacaPendaftaran, MAKS_ANAK_PER_WA, namaBanding, type IsianDaftar } from '@/lib/persiapan-tka/pendaftaran'
import { SALURAN_TIM, saluranSah } from '@/lib/persiapan-tka/kunjungan'
import { catatKunjunganTka, diAlamatProduk } from '@/lib/persiapan-tka/kunjungan-server'
import { bisaRacik, gratisMuat, isiTanpaGratis, tambahHari } from '@/lib/persiapan-tka/trial'

export interface KeadaanDaftar {
  galat: string | null
  /** Isian yang ditolak; kosong bila sebabnya bukan isian (pendaftaran penuh, gangguan). */
  isian?: IsianDaftar
  /** Anak ini sudah punya kode: layar menawarkan masuk atau meminta kodenya lewat admin. Kodenya tidak pernah ditampilkan. */
  sudahAda?: boolean
  isi?: { nama: string; sekolah: string; wali: string; wa: string; setuju: boolean }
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
  const isi = { nama: teks('nama'), sekolah: teks('sekolah'), wali: teks('wali'), wa: teks('wa'), setuju: formData.get('setuju') === 'on' }
  // Kolom jebakan: tersembunyi dari manusia, sering diisi robot.
  if (teks('situs')) return { galat: 'Pendaftaran belum berhasil. Coba lagi sebentar lagi.', isi }
  const d = bacaPendaftaran(isi)
  if ('galat' in d) return { galat: d.galat, isian: d.isian, isi }

  const ip = await alamatPengunjung()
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
  const asal = teks('asal')
  const contoh = teks('contoh')
  if (saluranSah(asal) && asal.split('/')[0] !== SALURAN_TIM && (await diAlamatProduk())) {
    const kodeBaru = kode
    const ua = (await headers()).get('user-agent')
    // Sesudah layarnya terkirim, dan terpisah dari pembuatan pesertanya: gagal di sini tidak membatalkan pendaftaran.
    after(async () => {
      const [, { error }] = await Promise.all([catatKunjunganTka('daftar', asal, ua), admin.from('learners').update({ asal_saluran: asal }).eq('access_code', kodeBaru)])
      if (error) console.error('Asal pendaftar gagal disimpan:', error.message)
      // Terpisah dari asal salurannya: kolomnya baru ada sesudah migrasi 298.
      if (/^[a-z0-9-]{1,40}$/.test(contoh)) {
        const r = await admin.from('learners').update({ asal_contoh: contoh }).eq('access_code', kodeBaru)
        if (r.error) console.error('Asal contoh soal gagal disimpan:', r.error.message)
      }
    })
  }
  redirect('/umum/mulai')
}

/**
 * "Racik Latihan": membuat rencana latihan dari hasil Try Out 1. Satu kali per anak. Masa gratisnya BELUM berjalan di
 * sini; ia baru dihitung saat soal latihan pertamanya dijawab (migrasi 293).
 *
 * Yang baru menyelesaikan Try Out 1 hari ini mulai besok (30 soal sudah cukup untuk sehari); yang hasilnya sudah ada
 * dari dulu boleh mulai hari ini. Kurang dari 27 hari sebelum TKA tidak ada masa gratis: rencananya dibuat terkunci sampai
 * admin mencatat pembayaran. Siswa bimbel selalu gratis.
 */
export async function racikLatihan(): Promise<{ ok: boolean }> {
  const { kode, studentId } = await umumContext()
  const [learnerId, posisi] = await Promise.all([learnerIdDariKode(kode), muatPosisi(kode)])
  if (!learnerId || !posisi) return { ok: false }
  const hariIni = hariWib()
  const sisa = selisihHari(hariIni, TANGGAL_TKA_SD_2027)
  if (!bisaRacik(sisa)) return { ok: false }
  const admin = createAdminClient()
  const { count, error } = await admin.from('tka_rencana').select('id', { count: 'exact', head: true }).eq('learner_id', learnerId).eq('mapel', 'Matematika')
  if (error) return { ok: false }
  if ((count ?? 0) > 0) return { ok: true }
  const mulai = posisi.tryOut1Pada === hariIni ? tambahHari(hariIni, 1) : hariIni
  const { error: galat } = await admin
    .from('tka_rencana')
    .insert({ learner_id: learnerId, mapel: 'Matematika', jenjang: 'SD', tanggal_tka: TANGGAL_TKA_SD_2027, ...(studentId || gratisMuat(sisa) ? { mulai, trial_sampai: null, menunggu_mulai: true } : isiTanpaGratis(hariIni)) })
  // Tombol tertekan dua kali: indeks unik menolak yang kedua, dan rencananya memang sudah ada.
  if (galat && galat.code !== '23505') {
    console.error('Rencana gagal dibuat:', galat.message)
    return { ok: false }
  }
  return { ok: true }
}

/** Orang tua menekan "Kirim Bukti Lewat WhatsApp": layar bayar dan beranda anak berubah menjadi "sedang diperiksa". */
export async function tandaiBuktiDikirim(): Promise<void> {
  const { kode } = await umumContext()
  const learnerId = await learnerIdDariKode(kode)
  if (!learnerId) return
  const { error } = await createAdminClient()
    .from('tka_rencana')
    .update({ bukti_dikirim_pada: new Date().toISOString() })
    .eq('learner_id', learnerId)
    .eq('mapel', 'Matematika')
    .in('status', ['aktif', 'jeda'])
    .not('trial_sampai', 'is', null)
  if (error) {
    console.error('Tanda bukti gagal disimpan:', error.message)
    // Dilempar supaya lembar "Sudah membayar?" memberi tahu orang tua, bukan diam saja.
    throw new Error('Status bukti belum tersimpan.')
  }
  revalidatePath('/umum/persiapan', 'layout')
}
