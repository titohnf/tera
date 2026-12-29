'use server'

import { createAdminClient } from '@/lib/supabase/server-admin'
import { getUser } from '@/lib/supabase/get-user'
import { revalidatePath } from 'next/cache'
import { buatKode } from '@/lib/kode-peserta'
import { nomorWa } from '@/lib/nomor-wa'
import { akhirHariWib } from '@/lib/tryout/paket'
import { selisihHari, TANGGAL_TKA_SD_2027 } from '@/lib/persiapan-tka/jadwal'
import { gratisMuat, isiTanpaGratis } from '@/lib/persiapan-tka/trial'
import { bacaIsianBayar } from '@/lib/persiapan-tka/pembayaran'

/**
 * Peserta try out dari luar bimbel: dibuatkan kode, dan ditautkan ke akun
 * siswa saat mereka berlangganan.
 *
 * Mereka disimpan di `learners` (profile_id null) dengan `access_code` sebagai
 * kode masuk di Sora (migrasi 227). Tabel itu hanya terbaca admin, jadi nomor
 * WA dan sekolah aman di sana.
 */

async function verifyAdmin() {
  const user = await getUser()
  if (!user) return null
  const admin = createAdminClient()
  const { data: profile } = await admin.from('profiles').select('role').eq('id', user.id).single()
  if (profile?.role !== 'admin') return null
  return { user, admin }
}

export async function tambahPesertaTryOut(formData: FormData): Promise<void> {
  const ctx = await verifyAdmin()
  if (!ctx) return
  const nama = String(formData.get('nama') ?? '').trim().replace(/\s+/g, ' ')
  if (!nama) return
  const jenjangMentah = String(formData.get('jenjang') ?? '').trim().toUpperCase()
  const jenjang = ['SD', 'SMP', 'SMA'].includes(jenjangMentah) ? jenjangMentah : null
  const baris = {
    name: nama,
    sekolah: String(formData.get('sekolah') ?? '').trim() || null,
    jenjang,
    nama_wali: String(formData.get('nama_wali') ?? '').trim() || null,
    wa: nomorWa(String(formData.get('wa') ?? '')),
  }

  // Kode bertabrakan jarang sekali (31^6), tetapi indeks unik yang memutuskan.
  for (let percobaan = 0; percobaan < 6; percobaan++) {
    const { error } = await ctx.admin.from('learners').insert({ ...baris, access_code: buatKode() })
    if (!error) break
    if (!error.message.includes('learners_access_code_key')) break
  }
  revalidatePath('/admin/peserta-tryout')
  revalidatePath('/admin/siaptka')
}

export async function tautkanPesertaKeSiswa(formData: FormData): Promise<void> {
  const ctx = await verifyAdmin()
  if (!ctx) return
  const learnerId = String(formData.get('learner_id') ?? '')
  const studentId = String(formData.get('student_id') ?? '')
  if (!learnerId || !studentId) return
  await ctx.admin.rpc('tautkan_peserta_ke_siswa', { p_learner: learnerId, p_profile: studentId })
  revalidatePath('/admin/peserta-tryout')
  revalidatePath('/admin/siaptka')
  revalidatePath('/admin/hasil-tryout')
}

/**
 * Membuka atau menutup hasil try out untuk peserta berkode. Hasil di
 * /hasil/<kode> (Sora) baru tampil bila `quizzes.settings.hasil_dibuka` true;
 * dibuka admin setelah semua sesi selesai supaya sesi pertama tidak
 * membocorkan ke sesi berikutnya. Hanya kunci itu yang diubah.
 */
export async function aturHasilDibuka(formData: FormData): Promise<void> {
  const ctx = await verifyAdmin()
  if (!ctx) return
  const quizId = String(formData.get('quiz_id') ?? '')
  const buka = String(formData.get('buka') ?? '') === '1'
  if (!quizId) return
  // Bila sebuah jadwal dipilih (migrasi 239), yang diubah bendera jadwal itu, bukan bendera paket.
  const jadwalPaketId = String(formData.get('jadwal_paket_id') ?? '')
  if (jadwalPaketId) {
    await ctx.admin.from('jadwal_tryout_paket').update({ hasil_dibuka: buka }).eq('id', jadwalPaketId).eq('quiz_id', quizId)
    revalidatePath('/admin/hasil-tryout')
    revalidatePath('/admin/jadwal-tryout')
    return
  }
  const { data: kuis } = await ctx.admin.from('quizzes').select('settings, kind').eq('id', quizId).maybeSingle()
  if (!kuis || (kuis as { kind: string }).kind !== 'tryout') return
  const settings = ((kuis as { settings: Record<string, unknown> | null }).settings ?? {}) as Record<string, unknown>
  await ctx.admin.from('quizzes').update({ settings: { ...settings, hasil_dibuka: buka } }).eq('id', quizId)
  revalidatePath('/admin/hasil-tryout')
}

/**
 * Jadwal sebuah try out: kapan tombol Mulai bisa dipakai (`opens_at`) dan, bila perlu,
 * kapan ditutup (`closes_at`, kosong = 23.59 WIB di hari jam buka). Jam diisi dalam WIB. Setelah jam tutup peserta tidak bisa mulai dan kartu pindah ke "Sudah lewat". Hanya dua
 * kunci itu yang diubah; database yang menahan peserta sebelum jamnya
 * (`mulai_percobaan_peserta` memeriksa `opens_at`).
 */
export async function aturJadwalTryOut(formData: FormData): Promise<void> {
  const ctx = await verifyAdmin()
  if (!ctx) return
  const quizId = String(formData.get('quiz_id') ?? '')
  if (!quizId) return
  const keIso = (v: FormDataEntryValue | null): string | null | undefined => {
    const t = String(v ?? '').trim()
    if (!t) return null
    const d = new Date(`${t.length === 16 ? t + ':00' : t}+07:00`)
    return Number.isNaN(d.getTime()) ? undefined : d.toISOString()
  }
  const buka = keIso(formData.get('opens_at'))
  const tutupIsi = keIso(formData.get('closes_at'))
  if (buka === undefined || tutupIsi === undefined) return
  // Jam tutup kosong: tutup 23.59 WIB di hari yang sama dengan jam buka (peserta terlambat tidak boleh mulai).
  const tutup = tutupIsi ?? (buka ? akhirHariWib(buka) : null)
  if (buka && tutup && new Date(tutup) <= new Date(buka)) return
  const { data: kuis } = await ctx.admin.from('quizzes').select('settings, kind').eq('id', quizId).maybeSingle()
  if (!kuis || (kuis as { kind: string }).kind !== 'tryout') return
  const settings = ((kuis as { settings: Record<string, unknown> | null }).settings ?? {}) as Record<string, unknown>
  await ctx.admin.from('quizzes').update({ settings: { ...settings, opens_at: buka, closes_at: tutup } }).eq('id', quizId)
  revalidatePath('/admin/jadwal-tryout')
  revalidatePath('/umum/tryout')
  revalidatePath('/mandiri/tryout')
}

/**
 * Kode try out untuk siswa bimbel. Mereka sudah punya akun (email + password), dan kini boleh
 * masuk dengan kode juga, seperti peserta dari luar. Kodenya disimpan di baris `learners`
 * MILIK siswa itu (`profile_id` terisi; dibuat bila belum ada), jadi percobaan try out lewat
 * kode otomatis tersimpan di akunnya dan muncul di akun keluarga dan halaman admin, tanpa
 * penautan manual. `student_id` kosong = semua siswa bimbel aktif yang belum punya kode.
 * Kode yang sudah ada tidak pernah diganti.
 */
export async function buatKodeSiswaBimbel(formData: FormData): Promise<void> {
  const ctx = await verifyAdmin()
  if (!ctx) return
  const satu = String(formData.get('student_id') ?? '')
  let q = ctx.admin.from('profiles').select('id, full_name').eq('role', 'student').eq('is_active', true)
  if (satu) q = q.eq('id', satu)
  const { data: siswa } = await q
  for (const s of (siswa ?? []) as { id: string; full_name: string | null }[]) {
    const { data: ada } = await ctx.admin.from('learners').select('id, access_code').eq('profile_id', s.id).maybeSingle()
    const baris = ada as { id: string; access_code: string | null } | null
    if (baris?.access_code) continue
    // Kode bertabrakan jarang sekali (31^6), tetapi indeks unik yang memutuskan.
    for (let percobaan = 0; percobaan < 6; percobaan++) {
      const kode = buatKode()
      const { error } = baris
        ? await ctx.admin.from('learners').update({ access_code: kode }).eq('id', baris.id).is('access_code', null)
        : await ctx.admin.from('learners').insert({ profile_id: s.id, name: s.full_name ?? 'Murid', access_code: kode })
      if (!error) break
      if (!error.message.includes('learners_access_code_key')) break
    }
  }
  revalidatePath('/admin/peserta-tryout')
  revalidatePath('/admin/siaptka')
}

/**
 * Membuka atau menjeda paket Persiapan TKA (Matematika SD) untuk satu peserta. Membuka = saklar per anak:
 * kartu di beranda anak baru muncul bila rencananya aktif. Menjeda tidak menghapus riwayat; membuka lagi
 * melanjutkan dari hari yang sama.
 */
export async function ubahRencanaTka(formData: FormData): Promise<void> {
  const ctx = await verifyAdmin()
  if (!ctx) return
  const learnerId = String(formData.get('learner_id') ?? '')
  const aksi = String(formData.get('aksi') ?? '')
  if (!learnerId || !['trial', 'buka', 'jeda'].includes(aksi)) return
  const { data: ada } = await ctx.admin
    .from('tka_rencana')
    .select('id,status')
    .eq('learner_id', learnerId)
    .eq('mapel', 'Matematika')
    .in('status', ['aktif', 'jeda'])
    .order('dibuat_pada', { ascending: false })
    .limit(1)
    .maybeSingle()
  const r = ada as { id: string; status: string } | null
  if (aksi === 'trial') {
    // Satu kali per anak: tidak dibuka lagi bila pernah punya rencana apa pun. Masa gratisnya baru dihitung saat ia mengerjakan latihan pertamanya.
    const { count } = await ctx.admin.from('tka_rencana').select('id', { count: 'exact', head: true }).eq('learner_id', learnerId).eq('mapel', 'Matematika')
    if (count === 0) {
      const mulai = new Date(Date.now() + 7 * 3600e3).toISOString().slice(0, 10)
      const { error } = await ctx.admin.from('tka_rencana').insert({ learner_id: learnerId, mapel: 'Matematika', jenjang: 'SD', tanggal_tka: TANGGAL_TKA_SD_2027, ...(gratisMuat(selisihHari(mulai, TANGGAL_TKA_SD_2027)) ? { mulai, menunggu_mulai: true } : isiTanpaGratis(mulai)) })
      if (error) throw new Error(`Trial gagal dibuka: ${error.message}`)
    }
  } else if (aksi === 'buka') {
    if (r && r.status === 'jeda') await ctx.admin.from('tka_rencana').update({ status: 'aktif' }).eq('id', r.id)
    else if (!r) await ctx.admin.from('tka_rencana').insert({ learner_id: learnerId, mapel: 'Matematika', jenjang: 'SD', tanggal_tka: TANGGAL_TKA_SD_2027, mulai: new Date(Date.now() + 7 * 3600e3).toISOString().slice(0, 10) })
  } else if (r && r.status === 'aktif') {
    await ctx.admin.from('tka_rencana').update({ status: 'jeda' }).eq('id', r.id)
  }
  revalidatePath('/admin/peserta-tryout')
  revalidatePath('/admin/siaptka')
}

/**
 * Mencatat uang masuk dan mengubah trial menjadi paket penuh. Trial dilepas lebih dulu dengan syarat "masih trial",
 * jadi tombol yang terkirim dua kali tidak menggandakan catatan; bila catatannya gagal, trialnya dikembalikan.
 */
export async function catatPembayaranTka(formData: FormData): Promise<void> {
  const ctx = await verifyAdmin()
  if (!ctx) return
  const learnerId = String(formData.get('learner_id') ?? '')
  const hariIni = new Date(Date.now() + 7 * 3600e3).toISOString().slice(0, 10)
  const isian = bacaIsianBayar(String(formData.get('nominal') ?? ''), String(formData.get('metode') ?? ''), String(formData.get('tanggal') ?? ''), hariIni)
  if (!learnerId) return
  if (!isian) throw new Error('Pembayaran belum dicatat: periksa jumlah, cara bayar, dan tanggalnya.')
  const { data: ada } = await ctx.admin
    .from('tka_rencana')
    .select('id,status,trial_sampai')
    .eq('learner_id', learnerId)
    .eq('mapel', 'Matematika')
    .in('status', ['aktif', 'jeda'])
    .not('trial_sampai', 'is', null)
    .order('dibuat_pada', { ascending: false })
    .limit(1)
    .maybeSingle()
  const r = ada as { id: string; status: string; trial_sampai: string } | null
  if (!r) return
  const { data: dilepas, error } = await ctx.admin.from('tka_rencana').update({ trial_sampai: null, status: 'aktif', bukti_dikirim_pada: null }).eq('id', r.id).not('trial_sampai', 'is', null).select('id')
  if (error) throw new Error(`Paket gagal dilanjutkan: ${error.message}`)
  if ((dilepas ?? []).length === 0) return
  const { error: galat } = await ctx.admin
    .from('tka_pembayaran')
    .insert({ learner_id: learnerId, rencana_id: r.id, nominal: isian.nominal, metode: isian.metode, dibayar_pada: isian.tanggal, dicatat_oleh: ctx.user.id })
  if (galat) {
    await ctx.admin.from('tka_rencana').update({ trial_sampai: r.trial_sampai, status: r.status }).eq('id', r.id)
    throw new Error(`Pembayaran belum tercatat: ${galat.message}`)
  }
  revalidatePath('/admin/peserta-tryout')
  revalidatePath('/admin/siaptka')
}

/** Bukti sudah dikirim orang tua, tetapi uangnya tidak ada di rekening: layar "sedang kami periksa" dikembalikan ke cara bayar. */
export async function buktiBelumMasukTka(formData: FormData): Promise<void> {
  const ctx = await verifyAdmin()
  if (!ctx) return
  const learnerId = String(formData.get('learner_id') ?? '')
  if (!learnerId) return
  const { error } = await ctx.admin.from('tka_rencana').update({ bukti_dikirim_pada: null }).eq('learner_id', learnerId).eq('mapel', 'Matematika').in('status', ['aktif', 'jeda'])
  if (error) throw new Error(`Tanda bukti gagal dihapus: ${error.message}`)
  revalidatePath('/admin/peserta-tryout')
  revalidatePath('/admin/siaptka')
}
