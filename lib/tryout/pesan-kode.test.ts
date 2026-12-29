import test from 'node:test'
import assert from 'node:assert/strict'
import { kodeDariHash, tautanMasuk, tautanOrangTua } from '../persiapan-tka/merek.ts'
import { pesanBelumTryOut, pesanKeHpAnak, pesanKode } from './pesan-kode.ts'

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
  assert.match(t, /di HP-nya sendiri/)
})

test('pesan ke HP anak memuat tautan berkode, kode yang bisa diketik, dan lamanya', () => {
  const t = pesanKeHpAnak({ nama: 'Muhammad Raka Putra', kode: 'ABC234', alamat: tautanMasuk('ABC234'), produk: 'SiapTKA' })
  assert.match(t, /^Halo Muhammad Raka,/)
  assert.match(t, /\/login#ABC234\n/)
  assert.match(t, /\*ABC234\*/)
  assert.match(t, /75 menit/)
})

test('kode dibaca dari tautan masuk; isi lain diabaikan', () => {
  assert.deepEqual(kodeDariHash(new URL(tautanMasuk('ABC234')).hash), { kode: 'ABC234', orangTua: false })
  assert.deepEqual(kodeDariHash('#abc234'), { kode: 'ABC234', orangTua: false })
  assert.deepEqual(kodeDariHash(new URL(tautanOrangTua('ABC234')).hash), { kode: 'ABC234', orangTua: true })
  for (const x of ['', '#', '#a', '#<b>halo</b>', '#%41BC234', '#cara-kerja', '#-orang-tua']) assert.equal(kodeDariHash(x), null)
})
