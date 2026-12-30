/* eslint-disable @typescript-eslint/ban-ts-comment */
// @ts-nocheck
import { test } from 'node:test'
import assert from 'node:assert/strict'
import { bukanOrang, kejadianSalah, KEJADIAN_PERAMBAN, namaSaluran, perangkatDari, rekapKunjungan, saluranDari, saluranSah } from './kunjungan.ts'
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
test('rekap menjumlah lintas hari dan perangkat, dan mengurutkan menurut pendaftar', () => {
  const b = (hari, kejadian, saluran, jumlah, perangkat = 'hp') => ({ hari, kejadian, saluran, jumlah, perangkat })
  const r = rekapKunjungan(
    [b('2027-01-05', 'depan', 'google', 9, 'laptop'), b('2027-01-05', 'depan', 'wa', 2), b('2027-01-07', 'depan', 'wa', 3), b('2027-01-07', 'daftar', 'wa', 1), b('2027-01-07', 'lihat-biaya', 'wa', 4)],
    [{ saluran: 'wa', tryOut: true, latihan: true, bayar: false }],
    ['2027-01-05', '2027-01-06', '2027-01-07'],
  )
  assert.equal(r.total.depan, 14)
  assert.equal(r.total['lihat-biaya'], 4)
  assert.deepEqual(r.saluran.map((s) => [s.saluran, s.depan, s.daftar, s.tryOut, s.latihan, s.bayar]), [['wa', 5, 1, 1, 1, 0], ['google', 9, 0, 0, 0, 0]])
  assert.deepEqual(r.perangkat.hp, { depan: 5, formulir: 0, daftar: 1 })
  assert.deepEqual(r.harian.map((h) => [h.depan, h.daftar]), [[11, 0], [0, 0], [3, 1]])
  assert.equal(namaSaluran('instagram/promo'), 'Instagram (promo)')
})
test('perangkat, isian salah, dan kejadian yang boleh dikirim peramban', () => {
  assert.equal(perangkatDari('Mozilla/5.0 (iPhone; CPU iPhone OS 18_0 like Mac OS X)'), 'hp')
  assert.equal(perangkatDari('Mozilla/5.0 (Windows NT 10.0; Win64; x64) Chrome/130'), 'laptop')
  assert.equal(perangkatDari(null), 'lain')
  assert.equal(kejadianSalah('wa'), 'salah-wa')
  assert.equal(kejadianSalah('entah'), 'salah-lain')
  assert.equal(KEJADIAN_PERAMBAN.includes('daftar'), false)
})
