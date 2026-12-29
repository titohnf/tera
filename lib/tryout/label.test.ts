import { test } from 'node:test'
import assert from 'node:assert/strict'
import { judulDenganAcara, judulTampil } from './judul.ts'
import { labelSemapel, labelSingkat, labelTryOut } from './label.ts'

const TO1 = 'Try Out TKA Matematika SD Kelas 6'
const t = (judul: string, jadwalNama: string | null = null, dikirim = '2026-12-08T03:00:00Z') => ({ judul, jadwalNama, dikirim })
const nov = 'Try Out Bersama November 2026'

test('try out bersama disebut menurut jadwalnya, juga bila dikerjakan menyusul di bulan lain', () => {
  assert.equal(labelTryOut(t('Try Out TKA Matematika SMP Kelas 9', nov)), 'Try Out Bersama November')
  assert.equal(labelSingkat('Try Out Bersama November'), 'Bersama Nov')
  assert.equal(labelSingkat('Try Out 2'), 'Try Out 2')
})
test('nomor hanya milik SiapTKA', () => {
  assert.equal(labelTryOut(t(TO1, 'Persiapan TKA Matematika SD')), 'Try Out 1')
  assert.equal(labelTryOut(t(TO1)), 'Try Out 1')
  assert.equal(labelTryOut(t(TO1, nov)), 'Try Out Bersama November')
  assert.equal(labelTryOut(t('Try Out 2 Matematika SD')), 'Try Out 2')
  assert.deepEqual(labelSemapel([t(TO1, nov), t(`${TO1} (Simulasi Paket 1)`, 'Try Out Bersama Desember 2026'), t('Try Out 2 Matematika SD')]), ['Try Out 1', 'Try Out Bersama Desember', 'Try Out 2'])
})
test('judul tampilan tanpa nomor urut', () => {
  assert.equal(judulTampil(TO1), 'Try Out TKA Matematika')
  assert.equal(judulTampil('Try Out 2 Matematika SD'), 'Try Out 2 Matematika')
  assert.equal(judulTampil(`${TO1} (Simulasi Paket 1)`), `${TO1} (Simulasi Paket 1)`)
  assert.equal(judulDenganAcara(t(`${TO1} (Simulasi Paket 1)`, 'Try Out Bersama Desember 2026')), 'Try Out TKA Matematika · Try Out Bersama Desember')
  assert.equal(judulDenganAcara(t(TO1, nov)), 'Try Out TKA Matematika · Try Out Bersama November')
})
