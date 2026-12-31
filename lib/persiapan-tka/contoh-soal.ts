/**
 * Halaman umum /contoh-soal: topik, alamat, dan soalnya. Soal dibaca dari berkas (bukan database) supaya halamannya statis;
 * berkasnya dibuat `scripts/contoh-soal-publik.mjs`.
 */
import type { ButirTampil } from './data'
import { namaUntukAnak } from './nama-topik'
import SOAL from './contoh-soal-publik.json'

export interface SoalContoh extends ButirTampil {
  kunci: unknown
  bahas: string
  resmi: boolean
}

export type Kelompok = 'Bilangan' | 'Geometri dan pengukuran' | 'Data'

export interface TopikContoh {
  id: string
  slug: string
  nama: string
  kelompok: Kelompok
  /** Kata yang dipakai orang saat mencari, untuk judul halaman di mesin pencari. */
  cari: string
}

const t = (id: string, slug: string, kelompok: Kelompok, cari: string): TopikContoh => ({ id, slug, kelompok, cari, nama: namaUntukAnak(id, id) })
const B: Kelompok = 'Bilangan'
const G: Kelompok = 'Geometri dan pengukuran'
const D: Kelompok = 'Data'

export const TOPIK_CONTOH: TopikContoh[] = [
  t('AC-21', 'kpk-fpb', B, 'KPK, FPB, dan Bilangan Prima'),
  t('AC-17', 'kelipatan-faktor', B, 'Kelipatan dan Faktor'),
  t('AC-22', 'operasi-hitung', B, 'Operasi Hitung Bilangan Cacah'),
  t('AC-23', 'hitung-campuran-pecahan', B, 'Operasi Hitung Campuran Pecahan'),
  t('AC-18', 'membandingkan-pecahan', B, 'Membandingkan dan Mengurutkan Pecahan'),
  t('AC-19', 'pecahan', B, 'Pecahan'),
  t('AC-20', 'pecahan-desimal-persen', B, 'Pecahan, Desimal, dan Persen'),
  t('AC-24', 'persamaan', B, 'Mencari Bilangan yang Belum Diketahui'),
  t('AC-25', 'pangkat-akar', B, 'Pangkat dan Akar'),
  t('AC-30', 'lama-waktu', G, 'Lama Waktu'),
  t('AC-15', 'satuan-ukuran', G, 'Satuan Panjang, Volume, dan Berat'),
  t('AC-26', 'keliling-luas', G, 'Keliling dan Luas Bangun Datar'),
  t('AC-27', 'mencari-panjang-dari-luas', G, 'Mencari Panjang Sisi dari Luas'),
  t('AC-28', 'volume-luas-permukaan', G, 'Volume dan Luas Permukaan Kubus dan Balok'),
  t('AC-13', 'bangun-datar-bangun-ruang', G, 'Sifat Bangun Datar dan Bangun Ruang'),
  t('AC-14', 'susunan-kubus', G, 'Susunan Kubus dan Balok'),
  t('AC-29', 'sudut', G, 'Besar Sudut'),
  t('AC-16', 'diagram-batang', D, 'Diagram Batang'),
  t('AC-31', 'membaca-data', D, 'Membaca dan Menyajikan Data'),
]

export const KELOMPOK: Kelompok[] = [B, G, D]

/** Tanggal isi soal terakhir berubah, untuk sitemap. */
export const DIPERBARUI = '2026-12-31'

export const soalTopik = (id: string): SoalContoh[] =>
  ((SOAL as unknown as Record<string, Omit<SoalContoh, 'sumber'>[]>)[id] ?? []).map((x) => ({ ...x, sumber: null }))

export const judulTopik = (x: TopikContoh) => `Contoh Soal TKA Matematika SD: ${x.nama}`
