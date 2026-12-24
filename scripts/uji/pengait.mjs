/**
 * Membuat `node --test` memahami cara impor repo ini: '@/...', impor tanpa akhiran berkas, dan 'vitest' (paketnya tidak
 * dipasang; penggantinya `harap.mjs`). Dipakai `npm test`, yang juga berjalan sebelum setiap `npm run build`.
 */
import { existsSync, statSync } from 'node:fs'
import { registerHooks } from 'node:module'
import { fileURLToPath, pathToFileURL } from 'node:url'

const AKAR = fileURLToPath(new URL('../../', import.meta.url))
const berkas = (p) => ['', '.ts', '.tsx', '/index.ts'].map((x) => p + x).find((x) => existsSync(x) && statSync(x).isFile())

registerHooks({
  resolve(alamat, konteks, lanjut) {
    if (alamat === 'vitest') return lanjut(new URL('./harap.mjs', import.meta.url).href, konteks)
    const induk = konteks.parentURL
    let jalur = null
    if (alamat.startsWith('@/')) jalur = AKAR + alamat.slice(2)
    else if (alamat.startsWith('.') && induk?.startsWith('file:') && !induk.includes('/node_modules/')) jalur = fileURLToPath(new URL(alamat, induk))
    const ada = jalur && berkas(jalur)
    return lanjut(ada ? pathToFileURL(ada).href : alamat, konteks)
  },
})
