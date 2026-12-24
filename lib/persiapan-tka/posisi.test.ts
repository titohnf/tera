/* eslint-disable @typescript-eslint/ban-ts-comment */
// @ts-nocheck
import test from 'node:test'
import assert from 'node:assert/strict'
import { nilaiPaket, susunPosisi, targetTopik, type PaketNilai } from './posisi.ts'

const SUMBER = 'SD Matematika'
const soal = (nomor: number, skor: number) => ({ bobot: 1, skor, kompetensi: { indikator: { nomor }, sumber: SUMBER } })
const peta = [
  { indikator: 1, topikId: 'AC-13', kekuatan: 'langsung' as const },
  { indikator: 2, topikId: 'AC-22', kekuatan: 'langsung' as const },
  { indikator: 3, topikId: 'AC-16', kekuatan: 'langsung' as const },
]
const nama = new Map([['AC-13', 'Ciri bangun'], ['AC-22', 'Pangkat'], ['AC-16', 'Data']])

test('nilaiPaket: jumlah skor per jumlah bobot', () => {
  assert.equal(nilaiPaket(null), null)
  assert.equal(nilaiPaket({ soal: [soal(1, 1), soal(2, 0)] } as PaketNilai), 50)
})

test('targetTopik: naik 30 poin, tidak lewat 70', () => {
  assert.equal(targetTopik(20), 50)
  assert.equal(targetTopik(50), 70)
})

test('susunPosisi: target hanya untuk topik dilatih; lainnya menunggu; tercapai tanpa target', () => {
  const awal = { soal: [soal(1, 0), soal(2, 0), soal(3, 1)] } as PaketNilai
  const p = susunPosisi({ awal, sekarang: null, peta, kataSumber: SUMBER, topikAktif: ['AC-13'], namaTopik: nama })
  const t = Object.fromEntries(p.bidang.flatMap((b) => b.topik).map((x) => [x.topikId, x]))
  assert.equal(t['AC-13'].status, 'dilatih')
  assert.equal(t['AC-13'].target, 30)
  assert.equal(t['AC-22'].status, 'menunggu')
  assert.equal(t['AC-22'].target, null)
  assert.equal(t['AC-16'].status, 'tercapai')
  assert.equal(t['AC-14'].status, 'belum-ada-data')
  assert.equal(p.nilaiAwal, 33)
  assert.equal(p.kategoriAwal, 'Kurang')
  assert.equal(p.turun, false)
})

test('susunPosisi: nilai turun dan semua tercapai terdeteksi', () => {
  const awal = { soal: [soal(1, 1), soal(2, 1), soal(3, 1)] } as PaketNilai
  const kini = { soal: [soal(1, 1), soal(2, 0), soal(3, 1)] } as PaketNilai
  const p = susunPosisi({ awal, sekarang: kini, peta, kataSumber: SUMBER, topikAktif: [], namaTopik: nama })
  assert.equal(p.turun, true)
  assert.equal(p.semuaTercapai, false)
  const p2 = susunPosisi({ awal, sekarang: awal, peta, kataSumber: SUMBER, topikAktif: [], namaTopik: nama })
  assert.equal(p2.semuaTercapai, true)
})

test('susunPosisi: topik yang kuat lewat latihan tidak lagi tertulis menunggu', () => {
  const awal = { soal: [soal(1, 0), soal(2, 0), soal(3, 1)] } as PaketNilai
  const p = susunPosisi({ awal, sekarang: null, peta, kataSumber: SUMBER, topikAktif: ['AC-22'], topikKuat: ['AC-13', 'AC-16'], namaTopik: nama })
  const t = Object.fromEntries(p.bidang.flatMap((b) => b.topik).map((x) => [x.topikId, x.status]))
  assert.deepEqual([t['AC-13'], t['AC-22'], t['AC-16'], t['AC-14']], ['tercapai', 'dilatih', 'tercapai', 'belum-ada-data'])
})
