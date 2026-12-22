/* eslint-disable @typescript-eslint/ban-ts-comment */
// @ts-nocheck
import { test } from 'node:test'
import assert from 'node:assert/strict'
import { nilaiButir, teksKunci } from './nilai.ts'

test('pilihan ganda: harus sama persis', () => {
  assert.ok(nilaiButir('mcq_single', 'segitiga', 'segitiga'))
  assert.ok(!nilaiButir('mcq_single', 'segitiga', 'persegi'))
  assert.ok(!nilaiButir('mcq_single', 'segitiga', null))
})
test('benar-salah', () => {
  assert.ok(nilaiButir('true_false', 'true', 'true'))
  assert.ok(!nilaiButir('true_false', 'true', 'false'))
})
test('isian: memakai pembanding yang toleran', () => {
  assert.ok(nilaiButir('short_answer', ['4,5'], '4.5'))
  assert.ok(nilaiButir('short_answer', ['3 1/6'], '3  1/6'))
  assert.ok(!nilaiButir('short_answer', ['4'], ''))
  assert.ok(nilaiButir('short_answer', ['1/2', '0,5'], '0,5'))
})
test('tipe lain tidak dinilai', () => {
  assert.ok(!nilaiButir('statement_grid', 'x', 'x'))
})
test('teks kunci', () => {
  assert.equal(teksKunci('true_false', 'true'), 'Benar')
  assert.equal(teksKunci('short_answer', ['1/2', '0,5']), '1/2 atau 0,5')
})
