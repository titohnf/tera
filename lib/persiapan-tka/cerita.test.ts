/* eslint-disable @typescript-eslint/ban-ts-comment */
// @ts-nocheck
import { test } from 'node:test'
import assert from 'node:assert/strict'
import { ceritaTampil } from './cerita.ts'
test('cerita karangan tidak pernah tampil di situs', () => {
  assert.ok(ceritaTampil().every((c) => !c.contoh))
  const asli = { judul: 'a', isi: 'b', nama: 'c', asal: 'd', gambar: 'e', warna: 'f' }
  assert.equal(ceritaTampil([asli, asli, { ...asli, contoh: true }]).length, 0)
  assert.equal(ceritaTampil([asli, asli, asli]).length, 3)
})
