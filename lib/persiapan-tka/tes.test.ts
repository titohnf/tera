/* eslint-disable @typescript-eslint/ban-ts-comment */
// @ts-nocheck
// Jalankan: node --test lib/persiapan-tka/tes.test.ts
import { test } from 'node:test'
import assert from 'node:assert/strict'
import { MIN_PROGRAM_TES_1, tesPantas, tesMenahanLatihan } from './tes.ts'

test('Try Out 2 dibuka di hari latihan ke-28 atau H-30, mana yang lebih dulu', () => {
  assert.deepEqual(tesPantas(27, 70, 97), [])
  assert.deepEqual(tesPantas(28, 70, 97), [1])
  assert.deepEqual(tesPantas(28, null, null), [1])
  assert.deepEqual(tesPantas(12, 31, 60), [])
  assert.deepEqual(tesPantas(12, 30, 60), [1], 'sering absen: tetap dibuka di H-30')
  assert.deepEqual(tesPantas(1, 30, 60), [], 'belum pernah latihan')
  assert.deepEqual(tesPantas(80, 7, 100), [], 'H-7 dan sesudahnya tidak ada tes baru')
})
test('Try Out 3 dibuka H-16 sampai H-8', () => {
  assert.deepEqual([17, 16, 8, 7].map((h) => tesPantas(80, h, 100).includes(2)), [false, true, true, false])
})
test('kapan pun mulainya: Try Out 2 dibuka sekurang-kurangnya 14 hari sebelum Try Out 3, atau tidak sama sekali', () => {
  for (let lama = 14; lama <= 120; lama++) {
    const buka = (nomor: number) => Array.from({ length: lama }, (_, d) => lama - d).find((h) => tesPantas(lama - h + 1, h, lama).includes(nomor))
    const dua = buka(1)
    if (lama < MIN_PROGRAM_TES_1) assert.equal(dua, undefined, `mulai H-${lama}`)
    else assert.ok(dua! - buka(2)! >= 14, `mulai H-${lama}`)
  }
})
const tahan = (nomor: number, hariKe: number, hariLagi: number | null, hariTertunda = 0, hariSejakTes1?: number) => tesMenahanLatihan(nomor, { hariKe, hariLagi, hariTertunda, hariSejakTes1 })
test('tes menahan latihan paling lama lima hari kalender, dan sekali saja', () => {
  assert.deepEqual([0, 4, 5].map((t) => tahan(1, 28, 70, t)), [true, true, false])
  assert.equal(tahan(1, 29, 69, 1), false, 'sesudah latihan dibuka lagi, tes tidak mengunci ulang')
  assert.deepEqual([30, 26, 25].map((h) => tahan(1, 12, h)), [true, true, false])
  assert.equal(tahan(1, 28, 20), false, 'hari ke-28 datang sesudah kunci H-30 lewat')
  assert.equal(tahan(1, 40, 30), false, 'sudah ditawarkan sejak hari ke-28')
  assert.deepEqual([16, 12, 11].map((h) => tahan(2, 85, h)), [true, true, false])
  assert.equal(tahan(2, 85, null), false)
  assert.deepEqual([6, 7].map((n) => tahan(2, 85, 14, 0, n)), [false, true], 'Try Out 2 baru dikerjakan')
})
