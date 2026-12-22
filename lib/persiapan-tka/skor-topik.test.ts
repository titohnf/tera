/* eslint-disable @typescript-eslint/ban-ts-comment */
// @ts-nocheck
// Jalankan: node --test lib/persiapan-tka/*.test.ts
import { test } from 'node:test'
import assert from 'node:assert/strict'
import { skorPerTopik } from './skor-topik.ts'
import { urutanTerlemah } from './pemilih.ts'

const SUMBER = 'Pusat Asesmen Pendidikan, daya serap TKA SD Matematika 2025/2026'
const soal = (nomor, skor, sumber = SUMBER) => ({ bobot: 1, skor, kompetensi: { indikator: { nomor }, sumber } })
const peta = [
  { indikator: 1, topikId: 'AC-19', kekuatan: 'langsung' },
  { indikator: 3, topikId: 'AC-18', kekuatan: 'langsung' },
  { indikator: 3, topikId: 'AC-20', kekuatan: 'sebagian' },
  { indikator: 7, topikId: 'AC-22', kekuatan: 'kosong' },
  { indikator: 4, topikId: 'AC-22', kekuatan: 'langsung' },
]

test('skor topik dirata-rata dari soal berindikator', () => {
  const r = skorPerTopik([{ soal: [soal(1, 1), soal(1, 0), soal(1, 0)] }], peta, 'SD Matematika')
  const t = r.find((x) => x.topikId === 'AC-19')
  assert.ok(Math.abs(t.skor - 1 / 3) < 1e-9)
  assert.equal(t.jumlahButir, 3)
})
test('beberapa try out digabung', () => {
  const r = skorPerTopik([{ soal: [soal(1, 1)] }, { soal: [soal(1, 0), soal(1, 0)] }], peta, 'SD Matematika')
  assert.equal(r.find((x) => x.topikId === 'AC-19').jumlahButir, 3)
})
test('soal mapel lain atau tanpa indikator diabaikan', () => {
  const r = skorPerTopik([{ soal: [soal(1, 0, 'TKA SMP Matematika'), { bobot: 1, skor: 0, kompetensi: null }, soal(99, 0)] }], peta, 'SD Matematika')
  assert.deepEqual(r, [])
})
test('pemetaan "kosong" berbobot kecil: topik jelas lemah tetap mengalahkannya', () => {
  const r = skorPerTopik([{ soal: [soal(7, 0), soal(7, 0), soal(7, 0), soal(4, 1), soal(4, 1), soal(4, 1)] }], peta, 'SD Matematika')
  const ac22 = r.find((x) => x.topikId === 'AC-22')
  assert.ok(ac22.skor > 0.5 && ac22.skor < 1) // indikator 7 gagal menarik turun, tetapi tidak sampai nol
  assert.equal(ac22.jumlahButir, 6)
})
test('terhubung ke pemilih: topik berdata kurang tidak jadi terlemah', () => {
  const r = skorPerTopik([{ soal: [soal(1, 0), soal(3, 0), soal(3, 1), soal(3, 0)] }], peta, 'SD Matematika')
  const urut = urutanTerlemah(r)
  assert.equal(urut[urut.length - 1], 'AC-19') // 1 soal saja: data kurang dari ambang
  assert.equal(urut[0], 'AC-18')
})
