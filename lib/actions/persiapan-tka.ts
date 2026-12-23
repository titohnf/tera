'use server'

import { umumContext } from '@/lib/umum'
import { muatKeadaan, catatAlasan, nilaiDanSimpan, selesaikan, tambahTantangan, type ButirTampil, type HasilJawaban } from '@/lib/persiapan-tka/data'

const ALASAN = new Set(['ceroboh', 'lupa_cara', 'tidak_paham_soal', 'menebak'])

/** Semua aksi memeriksa kode dari cookie (httpOnly) — bukan dari argumen browser. */
export async function jawabPersiapan(sesiId: string, butirId: string, jawaban: unknown): Promise<HasilJawaban | null> {
  const { kode } = await umumContext()
  return nilaiDanSimpan(kode, sesiId, butirId, jawaban)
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

/** Kemajuan per topik sesudah sesi selesai, untuk layar "Artinya buatmu". */
export async function kemajuanSesudahSesi(): Promise<{ nama: string; persenTryout: number | null; persenLatihan: number | null }[]> {
  const { kode } = await umumContext()
  const k = await muatKeadaan(kode)
  if (k.jenis !== 'selesai_hari_ini') return []
  return k.ringkasan.kemajuan.map((x) => ({ nama: x.nama, persenTryout: x.persenTryout, persenLatihan: x.persenLatihan }))
}
