import test from 'node:test'
import assert from 'node:assert/strict'
import { pesanBelumTryOut, pesanKode } from './pesan-kode.ts'

test('pesan kode menuju halaman masuk, bukan satu paket try out', () => {
  const t = pesanKode({ nama: 'Rani Putri', namaWali: 'Nina', kode: 'ABC234', alamatMasuk: 'https://contoh.test/login?tab=kode' })
  assert.match(t, /Bapak\/Ibu Nina\./)
  assert.match(t, /\*ABC234\*/)
  assert.doesNotMatch(t, /\/q\//)
})

test('pengingat Try Out 1 memuat alamat dan kode, juga tanpa nama wali', () => {
  const t = pesanBelumTryOut({ nama: 'Muhammad Raka Putra', namaWali: null, kode: 'ABC234', alamat: 'https://contoh.test', produk: 'SiapTKA' })
  assert.match(t, /^Assalamu'alaikum Bapak\/Ibu\. /)
  assert.match(t, /mendaftarkan Muhammad Raka di SiapTKA/)
  assert.match(t, /https:\/\/contoh\.test\nKode: \*ABC234\*/)
})
