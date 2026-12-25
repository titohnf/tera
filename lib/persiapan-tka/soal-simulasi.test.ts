import test from 'node:test'
import assert from 'node:assert/strict'
import { KATA_SUMBER, type HasilTryout } from './dasar.ts'
import type { Butir } from './pemilih.ts'
import { bankUntukAnak, paketSumber } from './soal-simulasi.ts'

const butir = (id: string, simulasi?: number): Butir => ({ id, topikId: 'AC-13', peruntukan: 'latihan', bloom: 3, isian: false, simulasi })
const bank = [butir('biasa'), butir('p1', 1), butir('p2', 2)]
const hasil = (paket: string[], menunggu: string[] = []) => ({ paket: paket.map((judul) => ({ judul, soal: [] })), menunggu: menunggu.map((judul) => ({ judul })) }) as unknown as HasilTryout
const sisa = (h: HasilTryout) => bankUntukAnak(bank, h, KATA_SUMBER).map((b) => b.id)
const P1 = 'Try Out TKA Matematika SD Kelas 6 (Simulasi Paket 1)'

test('nomor paket dibaca dari sumber soal', () => {
  assert.equal(paketSumber('Simulasi TKA Pusmendik (Paket 1)'), 1)
  assert.equal(paketSumber('Tim penyusun soal Tera'), undefined)
  assert.equal(paketSumber(null), undefined)
})

test('soal simulasi yang sudah dikerjakan sebagai try out tidak ditawarkan lagi', () => {
  assert.deepEqual(sisa(hasil([P1])), ['biasa', 'p2'])
  assert.deepEqual(sisa(hasil([], [P1])), ['biasa', 'p2'], 'juga selama hasilnya belum dibuka')
})

test('anak yang belum ikut simulasi, atau ikut simulasi lain, tetap mendapat semuanya', () => {
  const semua = ['biasa', 'p1', 'p2']
  assert.deepEqual(sisa(null), semua)
  assert.deepEqual(sisa(hasil(['Try Out TKA Matematika SD Kelas 6'])), semua)
  assert.deepEqual(sisa(hasil(['Try Out TKA Bahasa Indonesia SD Kelas 6 (Simulasi Paket 1)'])), semua)
  assert.deepEqual(sisa(hasil(['Try Out TKA Matematika SMP Kelas 9 (Simulasi Paket 1)'])), semua)
})
