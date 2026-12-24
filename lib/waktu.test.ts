import { test } from 'node:test'
import assert from 'node:assert/strict'
import { isianWib } from './waktu.ts'

test('isian formulir sesi memakai jam WIB, bukan jam server', () => {
  assert.deepEqual(isianWib('2026-12-08T08:00:00+00:00'), { tanggal: '2026-12-08', jam: '15:00', hari: 2, menit: 900 })
})

test('sesi sebelum pukul 07.00 WIB tetap di hari WIB-nya', () => {
  assert.deepEqual(isianWib('2026-11-30T23:30:00Z'), { tanggal: '2026-12-01', jam: '06:30', hari: 2, menit: 390 })
})
