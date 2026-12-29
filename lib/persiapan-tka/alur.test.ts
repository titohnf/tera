import test from 'node:test'
import assert from 'node:assert/strict'
import { alamatHasil, kembaliHasil, layarPenuh, tanpaBilahBawah } from './alur.ts'

const q = (s: string) => new URLSearchParams(s)

test('hasil baru satu layar penuh, hasil lama layar biasa', () => {
  assert.equal(layarPenuh('/umum/persiapan/hasil'), true)
  assert.equal(layarPenuh('/umum/persiapan/hasil', true), false)
  assert.equal(tanpaBilahBawah('/umum/persiapan/laporan'), true)
  assert.equal(tanpaBilahBawah('/umum/persiapan/laporan', true), false)
  assert.equal(tanpaBilahBawah('/umum/persiapan'), false)
})

test('panah kembali: pembahasan ke laporan, laporan ke hasil, hasil ke asalnya', () => {
  const asal = q('n=2&lihat=1&dari=progres&topik=AC-22')
  assert.equal(kembaliHasil('/umum/tryout/abc', asal), '/umum/persiapan/laporan?n=2&lihat=1&dari=progres')
  assert.equal(kembaliHasil('/umum/persiapan/laporan', asal), '/umum/persiapan/hasil?n=2&lihat=1&dari=progres')
  assert.equal(kembaliHasil('/umum/persiapan/hasil', asal), '/umum/persiapan/perjalanan')
  assert.equal(kembaliHasil('/umum/persiapan/hasil', q('n=2&lihat=1')), '/umum/persiapan')
  assert.equal(kembaliHasil('/umum/persiapan/laporan', q('n=simulasi&lihat=1')), '/umum/persiapan')
  assert.equal(kembaliHasil('/umum/tryout/abc', q('')), null)
  assert.equal(kembaliHasil('/umum/tryout/laporan', q('n=1')), null)
})

test('penanda asal ikut diteruskan, yang lain tidak', () => {
  assert.equal(alamatHasil('/x', q('n=1&topik=AC-22'), { topik: 'AC-19' }), '/x?n=1&topik=AC-19')
  assert.equal(alamatHasil('/x', q('')), '/x')
})

test('halaman bayar kembali ke halaman orang tua hanya bila dibuka dari sana', () => {
  assert.equal(kembaliHasil('/umum/persiapan/bayar', new URLSearchParams('dari=orang-tua&qris=tanpa-jumlah')), '/umum/persiapan/orang-tua')
  assert.equal(kembaliHasil('/umum/persiapan/bayar', new URLSearchParams('')), null)
})
