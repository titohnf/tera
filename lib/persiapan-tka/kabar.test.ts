/* eslint-disable @typescript-eslint/ban-ts-comment */
// @ts-nocheck
import test from 'node:test'
import assert from 'node:assert/strict'
import { riwayatTopik, susunKabar } from './kabar.ts'

const j = (topikId, benar, hariIni = false) => ({ topikId, benar, hariIni })
const dasar = { kuatSebelum: new Set(), kuatSesudah: new Set(), aktifSebelum: ['A'], aktifSesudah: ['A'] }

test('topik yang terakhir salah lalu hari ini benar', () => {
  assert.deepEqual(susunKabar({ ...dasar, jawaban: [j('A', true), j('A', false), j('A', true, true)] }), [{ jenis: 'bangkit', topikId: 'A' }])
  assert.deepEqual(susunKabar({ ...dasar, jawaban: [j('A', false), j('A', true), j('A', true, true)] }), [])
})
test('tidak ada kabar baik untuk topik yang hari ini salah semua, atau bila hari ini belum ada jawaban', () => {
  assert.deepEqual(susunKabar({ ...dasar, jawaban: [j('A', false), j('A', false, true), j('B', false, true)] }), [])
  assert.deepEqual(susunKabar({ ...dasar, jawaban: [j('A', false), j('A', true)] }), [])
})
test('topik menjadi kuat membuka topik baru dan didahulukan; paling banyak tiga kabar', () => {
  const k = susunKabar({ jawaban: [j('A', false), j('D', false), j('A', true, true), j('C', true, true), j('D', true, true)], kuatSebelum: new Set(), kuatSesudah: new Set(['A']), aktifSebelum: ['A'], aktifSesudah: ['B'] })
  assert.deepEqual(k.map((x) => x.jenis + x.topikId), ['kuatA', 'terbukaB', 'bangkitD'])
})
test('riwayat per topik, dengan dan tanpa hari ini', () => {
  const s = [j('A', true), j('A', false, true)]
  assert.deepEqual(riwayatTopik(s).get('A'), [true, false])
  assert.deepEqual(riwayatTopik(s, false).get('A'), [true])
})
