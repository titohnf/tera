/* eslint-disable @typescript-eslint/ban-ts-comment */
// @ts-nocheck
import { test } from 'node:test'
import assert from 'node:assert/strict'
import { corongAnak, corongDatang, tabelContoh } from './corong.ts'

test('corong datang: kehilangan terbesar ditandai, formulir lewat jalan lain tidak minus', () => {
  const l = corongDatang({ depan: 100, tombol: 20, formulir: 30, isi: 12, daftar: 10 })
  assert.deepEqual(l.map((x) => x.ket), ['', '80 pergi sebelumnya', '', '18 tidak mengisi', '2 batal saat mengisi'])
  assert.deepEqual(l.map((x) => x.utama), [false, true, false, false, false])
  assert.ok(corongDatang({ depan: 0, tombol: 0, formulir: 0, isi: 0, daftar: 0 }).every((x) => !x.utama && x.ket === ''))
})

test('corong anak: hilang dihitung per anak, bukan selisih jumlah', () => {
  const a = (o) => ({ mulaiTryOut: false, selesaiTryOut: false, latihan: false, latihanPekanIni: false, lihatBayar: false, bayar: false, ...o })
  const l = corongAnak([a({}), a({ mulaiTryOut: true, lihatBayar: true }), a({ bayar: true })])
  assert.deepEqual(l.map((x) => x.n), [3, 1, 0, 0, 0, 1, 1])
  assert.equal(l[1].ket, '2 belum pernah mulai')
  assert.equal(l[1].utama, true)
  assert.equal(l[5].ket, 'dari 3 yang mendaftar')
  assert.equal(l[6].ket, '1 melihat, belum bayar')
})

test('tabel contoh soal digabung per halaman dan diurutkan dari yang paling banyak dibuka', () => {
  const t = tabelContoh(
    [{ kejadian: 'contoh', topik: 'a', jumlah: 2 }, { kejadian: 'contoh', topik: 'b', jumlah: 5 }, { kejadian: 'contoh-cek', topik: 'b', jumlah: 3 }, { kejadian: 'contoh-daftar', topik: 'a', jumlah: 1 }, { kejadian: 'depan', topik: '', jumlah: 9 }],
    ['a', null],
    (x) => x.toUpperCase(),
  )
  assert.deepEqual(t, [{ topik: 'b', nama: 'B', dibuka: 5, cek: 3, tombol: 0, daftar: 0 }, { topik: 'a', nama: 'A', dibuka: 2, cek: 0, tombol: 1, daftar: 1 }])
})
