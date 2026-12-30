/* eslint-disable @typescript-eslint/ban-ts-comment */
// @ts-nocheck
import { test } from 'node:test'
import assert from 'node:assert/strict'
import { bukanOrang, namaSaluran, rekapKunjungan, saluranDari, saluranSah } from './kunjungan.ts'
const H = 'tka.bimbeltera.com'
test('utm didahulukan daripada perujuk, dan dirapikan', () => {
  assert.equal(saluranDari('?utm_source=WhatsApp', 'https://www.google.com/', H), 'wa')
  assert.equal(saluranDari('?utm_source=ig&utm_campaign=Promo Januari!', '', H), 'instagram/promo-januari')
  assert.equal(saluranDari('?utm_source=%20%20', '', H), 'langsung')
})
test('perujuk dikenali; situs sendiri dan kosong berarti langsung', () => {
  assert.equal(saluranDari('', 'https://l.instagram.com/?u=x', H), 'instagram')
  assert.equal(saluranDari('', 'https://www.google.co.id/', H), 'google')
  assert.equal(saluranDari('', 'https://notinstagram.com/', H), 'notinstagram-com')
  assert.equal(saluranDari('', `https://${H}/coba`, H), 'langsung')
  assert.equal(saluranDari('', '', H), 'langsung')
})
test('hasilnya selalu lolos pola database', () => {
  for (const q of ['a'.repeat(80), '---', 'é ñ', '<script>', 'a/b/c', `${'a'.repeat(29)}-b`]) {
    const s = saluranDari(`?utm_source=${encodeURIComponent(q)}&utm_campaign=${encodeURIComponent(q)}`, '', H)
    assert.ok(saluranSah(s), s)
  }
  for (const s of ['', 'A', 'a/b/c', 'a b', null, 'a'.repeat(31)]) assert.equal(saluranSah(s), false)
})
test('pratinjau tautan tidak dihitung, peramban di dalam aplikasi dihitung', () => {
  assert.equal(bukanOrang('WhatsApp/2.23.20 A'), true)
  assert.equal(bukanOrang('facebookexternalhit/1.1'), true)
  assert.equal(bukanOrang(null), true)
  assert.equal(bukanOrang('Mozilla/5.0 (Linux; Android 14) AppleWebKit/537.36 Chrome/130 Mobile Safari/537.36 Instagram 300.0'), false)
})
test('rekap menjumlah lintas hari dan mengurutkan menurut pendaftar', () => {
  const r = rekapKunjungan([
    { kejadian: 'depan', saluran: 'google', jumlah: 9 }, { kejadian: 'depan', saluran: 'wa', jumlah: 2 },
    { kejadian: 'depan', saluran: 'wa', jumlah: 3 }, { kejadian: 'daftar', saluran: 'wa', jumlah: 1 },
  ], ['wa'])
  assert.equal(r.total.depan, 14)
  assert.deepEqual(r.saluran.map((s) => [s.saluran, s.depan, s.daftar, s.bayar]), [['wa', 5, 1, 1], ['google', 9, 0, 0]])
  assert.equal(namaSaluran('instagram/promo'), 'Instagram (promo)')
})
