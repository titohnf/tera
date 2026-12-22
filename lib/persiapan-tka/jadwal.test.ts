/* eslint-disable @typescript-eslint/ban-ts-comment */
// @ts-nocheck
import { test } from 'node:test'
import assert from 'node:assert/strict'
import { hitungWaktu, modeMenjelangTka, selisihHari } from './jadwal.ts'

test('selisih hari kalender', () => {
  assert.equal(selisihHari('2026-12-23', '2027-04-05'), 103)
  assert.equal(selisihHari('2027-04-05', '2027-04-05'), 0)
})
test('hari menuju TKA dan bagian yang lewat', () => {
  const w = hitungWaktu('2026-12-23', '2027-04-05', '2027-02-01')
  assert.equal(w.hariLagi, 63)
  assert.ok(w.bagianLewat > 0.3 && w.bagianLewat < 0.4)
  assert.equal(w.selesai, false)
})
test('selesai setelah hari ujian terakhir (8 April)', () => {
  assert.equal(hitungWaktu('2026-12-23', '2027-04-05', '2027-04-08').selesai, false)
  assert.equal(hitungWaktu('2026-12-23', '2027-04-05', '2027-04-09').selesai, true)
})
test('tanpa tanggal TKA: tidak ada batas', () => {
  const w = hitungWaktu('2026-12-23', null, '2027-06-01')
  assert.deepEqual(w, { hariLagi: null, bagianLewat: null, selesai: false })
})

test('modeMenjelangTka: biasa, ringan H-7..H-4, tenang H-3 sampai hari ujian', () => {
  assert.equal(modeMenjelangTka(null), 'biasa')
  assert.equal(modeMenjelangTka(30), 'biasa')
  assert.equal(modeMenjelangTka(8), 'biasa')
  assert.equal(modeMenjelangTka(7), 'ringan')
  assert.equal(modeMenjelangTka(4), 'ringan')
  assert.equal(modeMenjelangTka(3), 'tenang')
  assert.equal(modeMenjelangTka(1), 'tenang')
  assert.equal(modeMenjelangTka(0), 'tenang')
  assert.equal(modeMenjelangTka(-3), 'tenang')
})
