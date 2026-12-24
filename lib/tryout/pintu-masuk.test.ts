/* eslint-disable @typescript-eslint/ban-ts-comment */
// @ts-nocheck
import { test } from 'node:test'
import assert from 'node:assert/strict'
import { JADWAL_PINTU_MASUK, saringPintuMasuk } from './pintu-masuk.ts'
const lama = { id: 'to1', jadwalPaketId: 'nov', jadwalNama: 'Bersama' }
const pintu = { id: 'to1', jadwalPaketId: 'pintu', jadwalNama: JADWAL_PINTU_MASUK }
const lain = { id: 'bin', jadwalPaketId: 'bin-nov', jadwalNama: 'Bersama' }
const id = (d) => saringPintuMasuk([lama, pintu, lain], new Set(d)).map((p) => p.jadwalPaketId)
test('peserta baru hanya melihat pintu masuk', () => assert.deepEqual(id([]), ['pintu', 'bin-nov']))
test('yang sudah mengerjakan di jadwal lama tidak ditawari lagi', () => assert.deepEqual(id(['nov']), ['nov', 'bin-nov']))
test('yang mengerjakan lewat pintu masuk melihat hasilnya saja', () => assert.deepEqual(id(['pintu']), ['pintu', 'bin-nov']))
test('tanpa jadwal pintu masuk tidak ada yang berubah', () => assert.equal(saringPintuMasuk([lama, lain], new Set()).length, 2))
