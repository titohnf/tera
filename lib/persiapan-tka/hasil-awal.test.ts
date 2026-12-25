/* eslint-disable @typescript-eslint/ban-ts-comment */
// @ts-nocheck
import test from 'node:test'
import assert from 'node:assert/strict'
import { ringkasHasilAwal } from './hasil-awal.ts'
import { bagianTepat, nilaiButir } from './nilai.ts'

const t = (nama, awal, status) => ({ topikId: nama, nama, awal, sekarang: null, target: null, status })

test('hasil biasa: yang kuat dan yang dilatih, didahului topik yang pertama dikerjakan', () => {
  const h = ringkasHasilAwal([t('A', 0, 'menunggu'), t('B', 50, 'dilatih'), t('C', 100, 'tercapai'), t('D', 80, 'tercapai'), t('E', null, 'belum-ada-data')])
  assert.deepEqual(h, { ragam: 'biasa', kuat: ['C', 'D'], latih: ['B', 'A'] })
})
test('semua benar dan hampir semua salah punya layar sendiri', () => {
  assert.equal(ringkasHasilAwal([t('A', 100, 'tercapai')]).ragam, 'sempurna')
  const h = ringkasHasilAwal([t('A', 0, 'dilatih'), t('B', 0, 'dilatih'), t('C', 50, 'menunggu'), t('D', 0, 'menunggu'), t('E', 0, 'menunggu')])
  assert.deepEqual(h, { ragam: 'rendah', kuat: ['C'], latih: ['A', 'B', 'D'] })
})
test('benar sebagian: dihitung bagian yang tepat, nilainya tetap semua atau tidak', () => {
  assert.deepEqual(bagianTepat('mcq_multi', ['a', 'b', 'c'], ['a', 'c', 'x']), { tepat: 2, dari: 3 })
  assert.equal(nilaiButir('mcq_multi', ['a', 'b', 'c'], ['a', 'c', 'x']), false)
  assert.deepEqual(bagianTepat('statement_grid', { answers: [true, false, null] }, [true, true, false]), { tepat: 1, dari: 2 })
  assert.equal(bagianTepat('mcq_multi', ['a'], ['x']), null)
  assert.equal(bagianTepat('mcq_single', 'a', 'b'), null)
})
