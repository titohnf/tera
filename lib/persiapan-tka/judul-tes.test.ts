/* eslint-disable @typescript-eslint/ban-ts-comment */
// @ts-nocheck
import { test } from 'node:test'
import assert from 'node:assert/strict'
import { judulTes, namaTes, nomorTesDari } from './judul-tes.ts'
test('judul lama dan baru menunjuk tes yang sama', () => {
  for (const n of [1, 2]) for (const j of judulTes(n)) assert.equal(nomorTesDari(j), n, j)
  assert.equal(namaTes(1), 'Try Out 2')
})
test('try out lain bukan tes lanjutan', () => {
  for (const j of ['Try Out TKA Matematika SD Kelas 6', 'Try Out TKA Matematika SD Kelas 6 (Simulasi Paket 2)', 'Try Out 1 Matematika SD', 'Try Out 2 Matematika SMP', 'Tes Perkembangan 2 Matematika SD (draf)']) assert.equal(nomorTesDari(j), null, j)
})
