import { cache } from 'react'
import { cookies } from 'next/headers'
import { redirect } from 'next/navigation'
import { createClient } from '@/lib/supabase/server'
import { createAdminClient } from '@/lib/supabase/server-admin'
import { namaPendek } from '@/lib/nama'
import { periksaKode, type HasilKode } from '@/lib/tryout/batas-kode'

/**
 * Peserta umum yang masuk dengan KODE (tanpa akun).
 *
 * Satu orang yang sama dengan pengguna umum berakun: baris `learners`-nya
 * sama, hanya cara masuknya yang berbeda. Kodenya (`learners.access_code`)
 * adalah kredensialnya, jadi cookie cukup menyimpan kode itu (httpOnly) dan
 * setiap permintaan memeriksanya ulang lewat `masuk_peserta()` — tidak ada
 * status sesi lain yang bisa menyimpang. Data dibaca lewat fungsi database
 * berkunci kode, bukan lewat tabel, jadi tidak ada pelonggaran RLS.
 */
export const COOKIE_KODE = 'kode_peserta'

/** 180 hari: cukup sampai TKA, supaya anak yang berlatih tiap hari tidak tiba-tiba diminta mengetik kode lagi. */
export const opsiCookieKode = {
  httpOnly: true,
  secure: true,
  sameSite: 'lax' as const,
  path: '/',
  maxAge: 60 * 60 * 24 * 180,
}

export interface KonteksUmum {
  kode: string
  nama: string
  namaPendek: string
  /**
   * Kode ini milik orang yang SUDAH punya akun Tera (siswa bimbel atau pelanggan): barisnya
   * `learners` terpaut ke profil. Mereka tidak perlu diajak berlangganan atau membuat akun,
   * dan Latihan, Misi, serta Materi dibuka dengan masuk lewat email.
   */
  punyaAkun: boolean
  /** Id profil siswa bimbel AKTIF pemilik kode ini, atau null (peserta luar, pelanggan mandiri, atau yang sudah berhenti bimbel). */
  studentId: string | null
}

/** Kode dari cookie, BELUM diperiksa ke database: hanya untuk bacaan yang memeriksa kodenya sendiri. */
export async function kodeCookie(): Promise<string> {
  const kode = (await cookies()).get(COOKIE_KODE)?.value
  if (!kode) redirect('/login?tab=kode')
  return kode
}

/** `cache`: rangka dan halaman sama-sama memanggilnya, tetapi database cukup ditanya sekali per tampilan. */
export const umumContext = cache(async (): Promise<KonteksUmum> => {
  const kode = await kodeCookie()
  // Pemilik akun dibaca bersamaan dengan pemeriksaan kode; hasilnya baru dipakai sesudah kodenya terbukti benar.
  const akun = bacaAkun(kode)
  let hasil: HasilKode | null = null
  for (let percobaan = 0; !hasil; percobaan++) {
    try {
      hasil = await periksaKode(kode, 'cookie')
    } catch (e) {
      // Gangguan jaringan bukan "kode tidak dikenal": anak tidak boleh dilempar ke halaman masuk karenanya.
      if (percobaan >= 2) throw e
      await new Promise((r) => setTimeout(r, 250 * (percobaan + 1)))
    }
  }
  const { nama } = hasil
  if (!nama) redirect(`/login?tab=kode&galat=${hasil.terbatas ? 2 : 1}`)
  const { profilId, siswa } = await akun
  return { kode, nama, namaPendek: namaPendek({ full_name: nama, nickname: null }), punyaAkun: !!profilId, studentId: siswa ? profilId : null }
})

async function bacaAkun(kode: string): Promise<{ profilId: string | null; siswa: boolean }> {
  // Nama hubungannya wajib disebut: `learners` dan `profiles` terhubung lewat lebih dari satu jalan.
  const { data, error } = await createAdminClient().from('learners').select('profile_id,profiles!learners_profile_id_fkey(role,is_active)').eq('access_code', kode).maybeSingle()
  if (error) console.error('Akun pemilik kode gagal dibaca:', error.message)
  const l = data as unknown as { profile_id: string | null; profiles: { role: string; is_active: boolean } | null } | null
  return { profilId: l?.profile_id ?? null, siswa: l?.profiles?.role === 'student' && l.profiles.is_active }
}

/**
 * Siswa bimbel yang masuk dengan kode punya sesi akun keluarganya, dan tampilannya adalah beranda
 * siswa (`/siswa/<anak>`), bukan halaman peserta kode. Tetapi Sora mengarahkan orang kembali ke
 * `/umum/...` setelah selesai mengerjakan (ia hanya tahu cookie kode). Fungsi ini menutup celah
 * itu: bila pemilik kode adalah siswa bimbel DAN yang login memang keluarganya, ia dialihkan ke
 * tempat yang setara di tampilan siswa. Tanpa sesi akun, halaman peserta kode tetap dipakai.
 */
export async function alihkanKeTampilanSiswa(studentId: string | null, tujuan: (studentId: string) => string): Promise<void> {
  if (!studentId) return
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()
  if (!user) return
  const { data } = await supabase.from('family_students').select('student_id').eq('student_id', studentId).limit(1)
  if ((data ?? []).length > 0) redirect(tujuan(studentId))
}
