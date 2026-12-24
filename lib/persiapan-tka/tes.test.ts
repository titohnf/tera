/* eslint-disable @typescript-eslint/ban-ts-comment */
// @ts-nocheck
// Jalankan: node --test lib/persiapan-tka/tes.test.ts
import { test } from 'node:test'
import assert from 'node:assert/strict'
import { tesPantas, tesMenahanLatihan } from './tes.ts'

test('Tes 1 muncul sejak hari ke-28 selama masih lebih dari 7 hari menuju TKA', () => {
  assert.deepEqual(tesPantas(27, 70), [])
  assert.deepEqual(tesPantas(28, 70), [1])
  assert.deepEqual(tesPantas(40, 50), [1])
  assert.deepEqual(tesPantas(28, null), [1])
  assert.deepEqual(tesPantas(80, 6), [], 'H-7 dan sesudahnya tidak ada tes baru')
})
test('Tes 2 muncul H-16 sampai H-8, bersama Tes 1 bila Tes 1 belum dikerjakan', () => {
  assert.deepEqual(tesPantas(80, 17), [1])
  assert.deepEqual(tesPantas(80, 16), [1, 2])
  assert.deepEqual(tesPantas(80, 8), [1, 2])
  assert.deepEqual(tesPantas(90, 7), [])
})
test('tes menahan latihan paling lama lima hari kalender', () => {
  assert.equal(tesMenahanLatihan(1, 27, 70, 0), false, 'belum waktunya')
  assert.equal(tesMenahanLatihan(1, 28, 70, 0), true)
  assert.equal(tesMenahanLatihan(1, 28, 70, 4), true)
  assert.equal(tesMenahanLatihan(1, 28, 70, 5), false, 'lima hari tak dikerjakan: latihan dibuka lagi')
  assert.equal(tesMenahanLatihan(1, 29, 69, 1), false, 'sesudah latihan dibuka lagi, tes tidak mengunci ulang')
  assert.equal(tesMenahanLatihan(1, 45, 50, 1), false)
  assert.equal(tesMenahanLatihan(2, 85, 16, 0), true)
  assert.equal(tesMenahanLatihan(2, 89, 12, 3), true)
  assert.equal(tesMenahanLatihan(2, 90, 11, 0), false)
  assert.equal(tesMenahanLatihan(2, 85, null, 0), false)
})
