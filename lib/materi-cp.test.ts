// @ts-nocheck
import { describe, it, expect } from 'vitest'
import { materiCocokCp } from './materi-cp'

describe('materiCocokCp', () => {
  it('materi tanpa tanda CP berlaku untuk seluruh topik', () => {
    expect(materiCocokCp(null, ['rasio'])).toBe(true)
    expect(materiCocokCp([], ['rasio'])).toBe(true)
    expect(materiCocokCp(undefined, ['rasio'])).toBe(true)
  })
  it('materi bertanda hanya muncul bila salah satu CP-nya dicentang', () => {
    expect(materiCocokCp(['akar'], ['rasio', 'operasi'])).toBe(false)
    expect(materiCocokCp(['akar'], ['rasio', 'akar'])).toBe(true)
  })
  it('sesi tanpa CP tercentang mendapat semua materi topiknya', () => {
    expect(materiCocokCp(['akar'], [])).toBe(true)
    expect(materiCocokCp(['akar'], null)).toBe(true)
  })
})
