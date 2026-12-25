/* eslint-disable @typescript-eslint/ban-ts-comment */
// @ts-nocheck
import { test } from 'node:test'
import assert from 'node:assert/strict'
import { KARTU_INGAT, kartuIngat } from './ingat-dulu.ts'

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
