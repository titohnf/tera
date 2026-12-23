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
  assert.ok(!nilaiButir('ordering', ['a'], ['a']))
})
test('pilih banyak: himpunan harus persis sama', () => {
  assert.ok(nilaiButir('mcq_multi', ['A', 'C'], ['C', 'A']))
  assert.ok(!nilaiButir('mcq_multi', ['A', 'C'], ['A']))
  assert.ok(!nilaiButir('mcq_multi', ['A', 'C'], ['A', 'B', 'C']))
  assert.ok(!nilaiButir('mcq_multi', ['A'], 'A'))
})
test('kisi pernyataan: semua baris harus tepat', () => {
  const k = { answers: [true, false, true], grading_mode: 'proportional' }
  assert.ok(nilaiButir('statement_grid', k, [true, false, true]))
  assert.ok(!nilaiButir('statement_grid', k, [true, true, true]))
  assert.ok(!nilaiButir('statement_grid', k, [true, false]))
  assert.equal(teksKunci('statement_grid', k), '1. Benar; 2. Salah; 3. Benar')
  assert.equal(teksKunci('mcq_multi', ['A', 'C']), 'A dan C')
  assert.equal(teksKunci('mcq_multi', ['A', 'B', 'C']), 'A, B dan C')
})
test('teks kunci', () => {
  assert.equal(teksKunci('true_false', 'true'), 'Benar')
  assert.equal(teksKunci('short_answer', ['1/2', '0,5']), '1/2 atau 0,5')
})
