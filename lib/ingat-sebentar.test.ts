import test from 'node:test'
import assert from 'node:assert/strict'
import { ingatSebentar } from './ingat-sebentar.ts'

test('ingatSebentar: dibaca sekali selama masih segar, dibaca lagi sesudah kedaluwarsa', async () => {
  let jam = 0
  let baca = 0
  const f = ingatSebentar(async () => ++baca, 100, () => jam)
  assert.deepEqual(await Promise.all([f(), f()]), [1, 1])
  jam = 99
  assert.equal(await f(), 1)
  jam = 100
  assert.equal(await f(), 2)
})

test('ingatSebentar: bacaan yang gagal tidak diingat', async () => {
  let baca = 0
  const f = ingatSebentar(async () => {
    if (++baca === 1) throw new Error('putus')
    return baca
  }, 1000)
  await assert.rejects(f(), /putus/)
  assert.equal(await f(), 2)
})
