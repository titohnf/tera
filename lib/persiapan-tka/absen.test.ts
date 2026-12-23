/* eslint-disable @typescript-eslint/ban-ts-comment */
// @ts-nocheck
import { test } from 'node:test'
import assert from 'node:assert/strict'
import { modeSesudahAbsen, soalLama, isiMengulangDasar, BUTIR_SESI_PENDEK } from './absen.ts'

const dasar = { menjelangTka: 'biasa', hariIstirahat: false, adaRiwayat: true }
const b = (id, bloom = 2) => ({ id, topikId: 'T', peruntukan: 'latihan', bloom, isian: false })

test('mode sesudah absen: 0–2 hari biasa, 3–6 pendek, 7+ mengulang', () => {
  assert.equal(modeSesudahAbsen({ ...dasar, hariTertunda: 0 }), null)
  assert.equal(modeSesudahAbsen({ ...dasar, hariTertunda: 2 }), null)
  assert.equal(modeSesudahAbsen({ ...dasar, hariTertunda: 3 }), 'pendek')
  assert.equal(modeSesudahAbsen({ ...dasar, hariTertunda: 6 }), 'pendek')
  assert.equal(modeSesudahAbsen({ ...dasar, hariTertunda: 7 }), 'ulang')
  assert.equal(modeSesudahAbsen({ ...dasar, hariTertunda: 30 }), 'ulang')
})

test('tanpa riwayat soal, 7+ hari jatuh ke sesi pendek (tidak ada yang bisa diulang)', () => {
  assert.equal(modeSesudahAbsen({ ...dasar, hariTertunda: 10, adaRiwayat: false }), 'pendek')
})

test('menjelang TKA dan hari istirahat tidak diubah oleh aturan absen', () => {
  assert.equal(modeSesudahAbsen({ ...dasar, menjelangTka: 'ringan', hariTertunda: 9 }), null)
  assert.equal(modeSesudahAbsen({ ...dasar, menjelangTka: 'tenang', hariTertunda: 9 }), null)
  assert.equal(modeSesudahAbsen({ ...dasar, hariIstirahat: true, hariTertunda: 9 }), null)
})

test('soalLama: hanya yang pernah dilihat, yang dulu salah lebih dulu, tanpa soal baru', () => {
  const bank = [b('a'), b('b'), b('c'), b('baru')]
  const r = soalLama(bank, new Set(['a', 'b', 'c']), new Set(['c']))
  assert.deepEqual(r.map((x) => x.id), ['c', 'a', 'b'])
  assert.ok(!r.some((x) => x.id === 'baru'))
})

test('isiMengulangDasar: mendahulukan Bloom ≤ 4 bila cukup, dan membatasi jumlah', () => {
  const bank = [...Array.from({ length: 6 }, (_, i) => b(`d${i}`, 2)), b('s1', 5), b('s2', 6)]
  const lihat = new Set(bank.map((x) => x.id))
  const r = isiMengulangDasar(bank, lihat, new Set(['s1']))
  assert.equal(r.length, BUTIR_SESI_PENDEK)
  assert.ok(r.every((x) => x.bloom <= 4))
})

test('isiMengulangDasar: bila soal dasar kurang, ikut soal lama yang sulit', () => {
  const bank = [b('d1', 2), b('s1', 5), b('s2', 6)]
  const r = isiMengulangDasar(bank, new Set(['d1', 's1', 's2']), new Set())
  assert.equal(r.length, 3)
})
