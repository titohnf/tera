// @ts-nocheck
import { describe, it, expect } from 'vitest'
import { sesiMilikTutor } from './sesi-tutor'

describe('sesiMilikTutor', () => {
  const mapel = new Set(['mtk'])
  it('mapel yang dipegang ikut, juga saat digantikan tutor lain', () => {
    expect(sesiMilikTutor({ subject_id: 'mtk', tutor_id: 'lain' }, mapel, 'saya')).toBe(true)
  })
  it('sesi yang diajar sendiri ikut walau mapelnya di luar slot', () => {
    expect(sesiMilikTutor({ subject_id: 'ipa', tutor_id: 'saya' }, mapel, 'saya')).toBe(true)
  })
  it('mapel lain yang diajar tutor lain tidak ikut', () => {
    expect(sesiMilikTutor({ subject_id: 'ipa', tutor_id: 'lain' }, mapel, 'saya')).toBe(false)
    expect(sesiMilikTutor({ subject_id: null, tutor_id: 'lain' }, mapel, 'saya')).toBe(false)
  })
  it('kelas lama tanpa mapel di slot tidak disaring', () => {
    expect(sesiMilikTutor({ subject_id: 'ipa', tutor_id: 'lain' }, new Set(), 'saya')).toBe(true)
    expect(sesiMilikTutor({ subject_id: 'ipa', tutor_id: 'lain' }, undefined, 'saya')).toBe(true)
  })
})
