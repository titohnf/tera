import test from 'node:test'
import assert from 'node:assert/strict'
import { TAHAP, tahapAnak, type KeadaanAnakTka } from './tahap.ts'
import { isiTanpaGratis } from './trial.ts'

const k = (lain: Partial<KeadaanAnakTka> = {}): KeadaanAnakTka => ({ rencana: 'aktif', belumMulai: false, trialSampai: null, buktiDikirim: false, ...lain })
const HARI = '2027-01-10'

test('tahap mengikuti keadaan rencana', () => {
  assert.equal(tahapAnak(k({ rencana: null }), 0, HARI), 'belum_tryout')
  assert.equal(tahapAnak(k({ rencana: null }), 2, HARI), 'belum_rencana')
  assert.equal(tahapAnak(k({ belumMulai: true }), 1, HARI), 'belum_mulai')
  assert.equal(tahapAnak(k({ trialSampai: HARI }), 1, HARI), 'gratis')
  assert.equal(tahapAnak(k({ trialSampai: '2027-01-09' }), 1, HARI), 'perlu_bayar')
  assert.equal(tahapAnak(k(), 1, HARI), 'penuh')
  assert.equal(tahapAnak(k({ rencana: 'jeda' }), 1, HARI), 'jeda')
})

test('bukti bayar selalu didahulukan, juga saat dijeda', () => {
  assert.equal(tahapAnak(k({ rencana: 'jeda', buktiDikirim: true, trialSampai: '2027-01-01' }), 1, HARI), 'periksa')
})

test('daftar dekat TKA (tanpa masa gratis) langsung menunggu pembayaran', () => {
  assert.equal(tahapAnak(k({ trialSampai: isiTanpaGratis(HARI).trial_sampai }), 1, HARI), 'perlu_bayar')
})

test('setiap tahap punya judul dan tindakan, tanpa ganda', () => {
  assert.equal(new Set(TAHAP.map((t) => t.kunci)).size, TAHAP.length)
  assert.ok(TAHAP.every((t) => t.judul && t.tindakan))
})
