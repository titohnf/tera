import { randomInt } from 'node:crypto'

// Tanpa 0/O, 1/I/L: kode diketik anak dari pesan WhatsApp.
const ALFABET = 'ABCDEFGHJKMNPQRSTUVWXYZ23456789'

/** Kode peserta 6 huruf/angka. Kode ini kata sandi, jadi angkanya diambil dari pembangkit acak kriptografis. */
export const buatKode = () => Array.from({ length: 6 }, () => ALFABET[randomInt(ALFABET.length)]).join('')
