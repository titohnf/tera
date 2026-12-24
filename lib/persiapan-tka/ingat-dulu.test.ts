/* eslint-disable @typescript-eslint/ban-ts-comment */
// @ts-nocheck
import { test } from 'node:test'
import assert from 'node:assert/strict'
import { KARTU_INGAT, kartuIngat, perluIngat } from './ingat-dulu.ts'

const kata = (k) => [k.inti, ...k.langkah, ...k.contoh.flatMap((c) => [c.soal, c.jawab])].join(' ').split(/\s+/).length

test('19 topik AC-13..AC-31 masing-masing punya satu kartu', () => {
  const ids = KARTU_INGAT.map((k) => k.topikId)
  assert.equal(new Set(ids).size, 19)
  for (let i = 13; i <= 31; i++) assert.ok(kartuIngat(`AC-${i}`), `AC-${i}`)
})
test('kartu ringkas: ≤ 330 kata, 4–10 langkah, 1–3 contoh', () => {
  for (const k of KARTU_INGAT) {
    assert.ok(kata(k) <= 330, `${k.topikId} ${kata(k)} kata`)
    assert.ok(k.langkah.length >= 4 && k.langkah.length <= 10, k.topikId)
    assert.ok(k.contoh.length >= 1 && k.contoh.length <= 3 && k.contoh.every((c) => c.soal && c.jawab), k.topikId)
  }
})
test('yang langsung terlihat: tepat 3 langkah berbeda, paling banyak 85 kata', () => {
  for (const k of KARTU_INGAT) {
    assert.equal(new Set(k.utama).size, 3, k.topikId)
    assert.ok(k.utama.every((i) => k.langkah[i]), k.topikId)
    const n = k.utama.map((i) => k.langkah[i]).join(' ').split(/\s+/).length
    assert.ok(n <= 85, `${k.topikId} ${n} kata`)
  }
})
test('perluIngat: topik baru muncul; topik yang kemarin sulit muncul; selain itu tidak', () => {
  const r = new Map([
    ['AC-13', [{ soal: 3, salah: 0 }]],
    ['AC-14', [{ soal: 3, salah: 1 }, { soal: 3, salah: 2 }]],
    ['AC-15', [{ soal: 3, salah: 3 }, { soal: 3, salah: 0 }]],
  ])
  assert.deepEqual(perluIngat(['AC-13', 'AC-14', 'AC-15', 'AC-16'], r, 5), ['AC-14', 'AC-16'])
})
test('perluIngat: dibatasi maks dan tidak ganda; topik tanpa kartu dilewati', () => {
  assert.equal(perluIngat(['AC-16', 'AC-17', 'AC-18'], new Map()).length, 2)
  assert.deepEqual(perluIngat(['AC-16', 'AC-16'], new Map()), ['AC-16'])
  assert.deepEqual(perluIngat(['AC-05'], new Map()), [])
})
