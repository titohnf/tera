/* eslint-disable @typescript-eslint/ban-ts-comment */
// @ts-nocheck
// Jalankan: node --test lib/persiapan-tka/tes.test.ts
import { test } from 'node:test'
import assert from 'node:assert/strict'
import { hariSaran, jadwalTes, tesPantas, tesMenahanLatihan } from './tes.ts'

test('Try Out 2 dibuka di hari latihan ke-28 atau H-30, mana yang lebih dulu', () => {
  assert.deepEqual(tesPantas(27, 70, 97), [])
  assert.deepEqual(tesPantas(28, 70, 97), [1])
  assert.deepEqual(tesPantas(28, null, null), [1])
  assert.deepEqual(tesPantas(12, 31, 60), [])
  assert.deepEqual(tesPantas(12, 30, 60), [1], 'sering absen: tetap dibuka di H-30')
  assert.deepEqual(tesPantas(1, 30, 60), [], 'belum pernah latihan')
  assert.deepEqual([3, 2].map((h) => tesPantas(80, h, 100)), [[1, 2], []], 'yang terlewat bisa dikerjakan sampai H-3')
})
test('Try Out 3 dibuka H-16 sampai H-3', () => {
  assert.deepEqual([17, 16, 3, 2].map((h) => tesPantas(80, h, 100).includes(2)), [false, true, true, false])
})
test('kapan pun mulainya, Try Out 2 dan Try Out 3 selalu sempat dibuka', () => {
  for (let lama = 4; lama <= 120; lama++) {
    const buka = (nomor: number) => Array.from({ length: lama }, (_, d) => lama - d).find((h) => tesPantas(lama - h + 1, h, lama).includes(nomor))
    const [dua, tiga] = [buka(1), buka(2)]
    assert.ok(dua && tiga && tiga >= 3, `mulai H-${lama}`)
    if (lama >= 44) assert.ok(dua - tiga >= 14, `mulai H-${lama}`)
    else if (lama >= 14) assert.ok(dua - tiga >= 3, `mulai H-${lama}`)
    const j = jadwalTes(lama)
    assert.ok(j.dua > j.tiga && j.dua <= lama, `saran hari, mulai H-${lama}`)
  }
})
test('mulai seminggu sebelum TKA: keduanya terbuka sejak hari pertama, disarankan H-5 dan H-3', () => {
  assert.deepEqual(jadwalTes(7), { dua: 5, tiga: 3 })
  assert.deepEqual([hariSaran(1, 7), hariSaran(2, 7), hariSaran(1, 14), hariSaran(1, null)], [5, 3, null, null])
  assert.deepEqual([7, 3, 2].map((h) => tesPantas(1, h, 7)), [[1, 2], [1, 2], []])
  const tahan7 = (n: number, h: number, sejak?: number) => tesMenahanLatihan(n, { hariKe: 2, hariLagi: h, lama: 7, hariTertunda: 0, hariSejakTes1: sejak })
  assert.deepEqual([7, 6, 5, 4, 3].map((h) => tahan7(1, h)), [false, false, true, true, false])
  assert.deepEqual([5, 4, 3, 2].map((h) => tahan7(2, h)), [false, false, true, false])
  assert.equal(tahan7(2, 3, 1), false, 'Try Out 2 baru kemarin')
  assert.equal(tahan7(2, 3, 2), true)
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
