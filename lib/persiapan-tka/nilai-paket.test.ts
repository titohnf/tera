/* eslint-disable @typescript-eslint/ban-ts-comment */
// @ts-nocheck
import test from 'node:test'
import assert from 'node:assert/strict'
import { nilaiPaket } from './nilai-paket.ts'

test('nilaiPaket: jumlah skor per jumlah bobot', () => {
  assert.equal(nilaiPaket(null), null)
  assert.equal(nilaiPaket({ soal: [{ bobot: 1, skor: 1 }, { bobot: 1, skor: 0 }] }), 50)
})
