/* eslint-disable @typescript-eslint/ban-ts-comment */
// @ts-nocheck
import { test } from 'node:test'
import assert from 'node:assert/strict'
import { bacaPeminat } from './peminat.ts'
test('nomor yang wajar dirapikan', () => {
  for (const wa of ['0812 3456 7890', '+62 812-3456-7890', '6281234567890', '812 3456 7890']) assert.deepEqual(bacaPeminat({ jenjang: 'SMP', wa }), { jenjang: 'SMP', wa: '6281234567890' })
})
test('jenjang diperiksa lebih dulu, lalu nomor', () => {
  assert.equal(bacaPeminat({ jenjang: '', wa: '' }).isian, 'jenjang')
  assert.equal(bacaPeminat({ jenjang: 'TK', wa: '081234567890' }).isian, 'jenjang')
  for (const wa of ['', '0812', '021 7654321', 'abc', '+62 812-3456-7890x99999']) assert.equal(bacaPeminat({ jenjang: 'SD', wa }).isian, 'wa', wa)
})
