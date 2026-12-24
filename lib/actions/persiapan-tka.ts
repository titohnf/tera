'use server'

import { kodeCookie, umumContext } from '@/lib/umum'
import { muatKeadaan, catatAlasan, nilaiDanSimpan, selesaikan, tambahTantangan, type ButirTampil, type HasilJawaban, type RingkasanRencana } from '@/lib/persiapan-tka/data'

const ALASAN = new Set(['ceroboh', 'lupa_cara', 'tidak_paham_soal', 'menebak'])

/** Semua aksi memeriksa kode dari cookie (httpOnly) — bukan dari argumen browser. */
export async function jawabPersiapan(sesiId: string, butirId: string, jawaban: unknown): Promise<HasilJawaban | null> {
  // Tombol yang paling sering ditekan: kodenya diperiksa `nilaiDanSimpan` dan fungsi databasenya sendiri, jadi pemeriksaan
  // terpisah hanya perlu bila gagal (kode yang sudah tidak berlaku diantar ke halaman masuk).
  const hasil = await nilaiDanSimpan(await kodeCookie(), sesiId, butirId, jawaban)
  if (!hasil) await umumContext()
  return hasil
}

export async function alasanSalahPersiapan(sesiId: string, butirId: string, alasan: string): Promise<void> {
  if (!ALASAN.has(alasan)) return
  const { kode } = await umumContext()
  await catatAlasan(kode, sesiId, butirId, alasan)
}

export async function selesaiPersiapan(sesiId: string): Promise<void> {
  const { kode } = await umumContext()
  await selesaikan(kode, sesiId)
}

export async function mintaTantangan(sesiId: string): Promise<ButirTampil | null> {
  const { kode } = await umumContext()
  return tambahTantangan(kode, sesiId)
}

export type KemajuanSesi = Pick<RingkasanRencana, 'dilatih' | 'kabar' | 'soalBenar' | 'jumlahKuat' | 'jumlahTopik'>

/** Kemajuan sesudah sesi ditutup, untuk layar penutup. Null bila belum bisa dihitung: layarnya tetap utuh tanpa ini. */
export async function kemajuanSesudahSesi(): Promise<KemajuanSesi | null> {
  const { kode } = await umumContext()
  const k = await muatKeadaan(kode)
  if (k.jenis !== 'selesai_hari_ini') return null
  const { dilatih, kabar, soalBenar, jumlahKuat, jumlahTopik } = k.ringkasan
  return { dilatih, kabar, soalBenar, jumlahKuat, jumlahTopik }
}
