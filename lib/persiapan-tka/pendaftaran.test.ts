/* eslint-disable @typescript-eslint/ban-ts-comment */
// @ts-nocheck
import { test } from 'node:test'
import assert from 'node:assert/strict'
import { bacaPendaftaran, namaBanding } from './pendaftaran.ts'
const m = { nama: '  Anak   Uji ', sekolah: '', wali: 'Wali Uji', wa: '0812-3456-7890', setuju: true }
test('pendaftaran wajar dirapikan', () => {
  assert.deepEqual(bacaPendaftaran(m), { nama: 'Anak Uji', sekolah: null, wali: 'Wali Uji', wa: '6281234567890' })
  for (const wa of ['+62 812 3456 7890', '6281234567890', '81234567890']) assert.equal(bacaPendaftaran({ ...m, wa }).wa, '6281234567890')
})
test('isian yang salah ditolak dengan alasan', () => {
  for (const x of [{ nama: '' }, { nama: '123' }, { nama: 'a'.repeat(81) }, { wali: '' }, { wa: '021 555 1234' }, { wa: '12' }, { wa: '0812345678901234' }, { setuju: false }]) assert.ok(bacaPendaftaran({ ...m, ...x }).galat, JSON.stringify(x))
})
test('nama dibandingkan tanpa peduli huruf besar dan spasi', () => assert.equal(namaBanding(' ANAK  uji'), namaBanding('Anak Uji')))
test('penolakan menyebut isian yang salah', () => {
  for (const [x, isian] of [[{ nama: '' }, 'nama'], [{ wali: '' }, 'wali'], [{ wa: '12' }, 'wa'], [{ setuju: false }, 'setuju'], [{ sekolah: 'a'.repeat(121) }, 'sekolah']]) assert.equal(bacaPendaftaran({ ...m, ...x }).isian, isian)
})
