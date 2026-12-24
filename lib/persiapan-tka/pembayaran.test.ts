/* eslint-disable @typescript-eslint/ban-ts-comment */
// @ts-nocheck
import { test } from 'node:test'
import assert from 'node:assert/strict'
import { existsSync } from 'node:fs'
import { bacaIsianBayar, QRIS } from './pembayaran.ts'
import { HARGA_PAKET } from './trial.ts'
const h = '2027-01-10'
test('isian pembayaran yang wajar diterima', () => {
  assert.deepEqual(bacaIsianBayar('99000', 'qris', '2027-01-10', h), { nominal: 99000, metode: 'qris', tanggal: '2027-01-10' })
  assert.equal(bacaIsianBayar('Rp99.000', 'transfer', '2027-01-09', h)?.nominal, 99000)
})
test('isian yang salah ditolak', () => {
  for (const [n, m, t] of [['', 'qris', h], ['-99000', 'qris', h], ['99', 'qris', h], ['99,5', 'qris', h], ['99000', 'toString', h], ['99000', 'qris', '2027-01-11'], ['99000', 'qris', '10/01/2027'], ['999999999999', 'qris', h]]) assert.equal(bacaIsianBayar(n, m, t, h), null, `${n} ${m} ${t}`)
})
test('nominal di gambar QRIS sama dengan harga paket', () => {
  assert.equal(QRIS.nominal, HARGA_PAKET)
  assert.ok(QRIS.gambar.includes(String(HARGA_PAKET)))
  for (const g of [QRIS.gambar, QRIS.gambarAsli]) assert.ok(existsSync(`public${g}`), g)
})
