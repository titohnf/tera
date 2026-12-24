/** Pengganti kecil untuk bagian 'vitest' yang dipakai tes lama: describe, it, dan expect. Pemeriksa yang belum ada gagal keras. */
import assert from 'node:assert/strict'
import { isDeepStrictEqual } from 'node:util'
export { describe, it, test } from 'node:test'

const bersih = (x) => (Array.isArray(x) ? x.map(bersih) : x && typeof x === 'object' && Object.getPrototypeOf(x) === Object.prototype ? Object.fromEntries(Object.entries(x).filter(([, v]) => v !== undefined).map(([k, v]) => [k, bersih(v)])) : x)
const cocok = (a, b) => (Array.isArray(b) ? Array.isArray(a) && a.length === b.length && b.every((v, i) => cocok(a[i], v)) : b && typeof b === 'object' ? !!a && Object.keys(b).every((k) => cocok(a[k], b[k])) : Object.is(a, b))
function melempar(f, pola) {
  try {
    f()
  } catch (e) {
    return pola === undefined || (pola instanceof RegExp ? pola.test(e.message) : e.message.includes(pola))
  }
  return false
}

const PEMERIKSA = {
  toBe: (a, b) => Object.is(a, b),
  toEqual: (a, b) => isDeepStrictEqual(bersih(a), bersih(b)),
  toMatchObject: cocok,
  toBeNull: (a) => a === null,
  toBeDefined: (a) => a !== undefined,
  toBeUndefined: (a) => a === undefined,
  toBeGreaterThan: (a, b) => a > b,
  toBeGreaterThanOrEqual: (a, b) => a >= b,
  toContain: (a, b) => a.includes(b),
  toHaveLength: (a, b) => a.length === b,
  toThrow: melempar,
}

export function expect(nilai) {
  const susun = (balik) =>
    Object.fromEntries(Object.entries(PEMERIKSA).map(([nama, f]) => [nama, (...arg) => assert.ok(f(nilai, ...arg) !== balik, `${balik ? 'not.' : ''}${nama}: ${JSON.stringify(nilai)} vs ${JSON.stringify(arg)}`)]))
  return { ...susun(false), not: susun(true) }
}
