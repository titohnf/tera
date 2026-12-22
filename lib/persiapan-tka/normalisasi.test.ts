/* eslint-disable @typescript-eslint/ban-ts-comment */
// @ts-nocheck
// Jalankan: node --test lib/persiapan-tka/
import { test } from 'node:test'
import assert from 'node:assert/strict'
import { samaJawaban } from './normalisasi.ts'

test('bilangan: titik atau koma desimal sama saja', () => {
  assert.ok(samaJawaban('4.5', '4,5'))
  assert.ok(samaJawaban('4,5', '4,5'))
  assert.ok(samaJawaban(' 4,50 ', '4,5'))
  assert.ok(!samaJawaban('45', '4,5'))
})
test('bilangan: titik ribuan dibaca ribuan bila kunci bulat', () => {
  assert.ok(samaJawaban('1.500', '1500'))
  assert.ok(samaJawaban('1500', '1.500'))
  assert.ok(!samaJawaban('1.5', '1500'))
  assert.ok(samaJawaban('Rp 12.000', '12000'))
})
test('pecahan: bentuk harus sama, nilai setara tidak cukup', () => {
  assert.ok(samaJawaban('2/3', '2/3'))
  assert.ok(samaJawaban('2 / 3', '2/3'))
  assert.ok(!samaJawaban('4/6', '2/3'))
  assert.ok(!samaJawaban('0,5', '1/2'))
  assert.ok(samaJawaban('3  1/6', '3 1/6'))
  assert.ok(!samaJawaban('19/6', '3 1/6'))
})
test('pecahan: kunci ganda membolehkan bentuk lain', () => {
  assert.ok(samaJawaban('0,5', ['1/2', '0,5']))
})
test('faktor: tanda dan urutan tidak dipersoalkan', () => {
  assert.ok(samaJawaban('2x3x3', '2 x 3 x 3'))
  assert.ok(samaJawaban('3 × 2 × 3', '2 x 3 x 3'))
  assert.ok(!samaJawaban('2 x 3', '2 x 3 x 3'))
})
test('kata: huruf besar, spasi dan tanda hubung tidak dipersoalkan', () => {
  assert.ok(samaJawaban('Limas Segi Empat', 'limas segiempat'))
  assert.ok(samaJawaban('segi-empat', 'segiempat'))
  assert.ok(samaJawaban('Trapesium.', 'trapesium'))
  assert.ok(!samaJawaban('persegi', 'trapesium'))
})
test('sisa pembagian dan kosong', () => {
  assert.ok(samaJawaban('336 Sisa 1', '336 sisa 1'))
  assert.ok(!samaJawaban('', '0'))
  assert.ok(!samaJawaban('   ', 'x'))
})
