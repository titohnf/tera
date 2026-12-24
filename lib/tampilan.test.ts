/* eslint-disable @typescript-eslint/ban-ts-comment */
// @ts-nocheck
import { test } from 'node:test'
import assert from 'node:assert/strict'
import { hostUntuk, tampilanDariHost } from './tampilan.ts'

test('tka. dan sora. sama-sama tampilan siswa; lainnya tampilan app', () => {
  for (const h of ['tka.bimbeltera.com', 'sora.bimbeltera.com', 'sora-bimbeltera.vercel.app', 'tka.localhost:3000', 'TKA.bimbeltera.com']) assert.equal(tampilanDariHost(h), 'sora', h)
  for (const h of ['app.bimbeltera.com', 'bimbeltera.vercel.app', 'tkaku.bimbeltera.com', 'localhost:3000', null]) assert.equal(tampilanDariHost(h), 'app', String(h))
})
test('pasangan alamat: anak di tka. tetap di tka., admin diantar ke app.', () => {
  assert.equal(hostUntuk('tka.bimbeltera.com', 'sora'), 'tka.bimbeltera.com')
  assert.equal(hostUntuk('tka.bimbeltera.com', 'app'), 'app.bimbeltera.com')
  assert.equal(hostUntuk('sora.bimbeltera.com', 'app'), 'app.bimbeltera.com')
  assert.equal(hostUntuk('app.bimbeltera.com', 'sora'), 'sora.bimbeltera.com')
  assert.equal(hostUntuk('tka.localhost:3000', 'app'), 'localhost:3000')
  assert.equal(hostUntuk('sora-bimbeltera.vercel.app', 'app'), 'bimbeltera.vercel.app')
})
