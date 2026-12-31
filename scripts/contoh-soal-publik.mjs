// Memilih 5 soal per topik untuk halaman umum /contoh-soal dan menyimpannya sebagai berkas, supaya halamannya statis.
// Jalankan ulang setelah soalnya diperbaiki di bank: node --env-file=.env.local scripts/contoh-soal-publik.mjs
// Pilihannya dikunci per id di bawah (sudah dibaca satu per satu 31 Des 2026).
import { createClient } from '@supabase/supabase-js'
import { writeFileSync } from 'node:fs'

const db = createClient(process.env.NEXT_PUBLIC_SUPABASE_URL, process.env.SUPABASE_SERVICE_ROLE_KEY)

/** Awalan id butir per topik, sesuai urutan tampil. */
const PILIHAN = {
  'AC-13': ['24a56c', '3ce001', '376a0d', '28c1f3', '83341e'],
  'AC-14': ['3145e8', '071c09', '5e450e', '49b6c4', 'c58f57'],
  'AC-15': ['ad5950', 'd78d41', '531ff9', '10b46d', '3c6009'],
  'AC-16': ['7cc574', '478f55', '612c1e', 'fa6996', 'c9e166'],
  'AC-17': ['8607bb', 'ce165a', 'e2377b', '5fe981', 'f562d8'],
  'AC-18': ['730283', '8bffba', 'ead6e1', '69a75f', '1cea64'],
  'AC-19': ['38c320', 'ba6bd4', 'd79e21', '789d4a', 'a5b6c1'],
  'AC-20': ['78eda1', '173f4b', '446741', '597c9d', 'a24c2e'],
  'AC-21': ['0a5971', 'b3b903', '9b0d5f', '963496', '01a3e8'],
  'AC-22': ['361ebb', '060a12', '503852', 'bab4a9', '291b14'],
  'AC-23': ['20affd', '8974ef', 'ce3d38', '0129a5', '458b76'],
  'AC-24': ['ff9c3f', '3f0ac8', 'ec757a', 'd6a2fc', '4714c9'],
  'AC-25': ['4b00f3', 'a0f633', 'a5ba33', '65b368', '681ed9'],
  'AC-26': ['1a48d8', 'fadd16', '5dd9a8', '171d76', 'd77d4f'],
  'AC-27': ['8ce994', '467909', '46cfd2', '5175b5', '0523fd'],
  'AC-28': ['af2d71', '8d381e', 'ce33ca', '6e3d84', '263b57'],
  'AC-29': ['2a580d', '3425ec', '44f4a6', 'a3edf6', '8c8553'],
  'AC-30': ['8d3d81', '6bd673', 'b121e7', '631f3a', 'edaca0'],
  'AC-31': ['6be792', '6e1ed9', 'd9ca38', '1d04d2', 'e3ecff'],
}

// Pembahasan resmi hanya satu baris; di halaman umum ditulis langkah demi langkah.
const PEMBAHASAN = {
  ad5950: 'Panjang rotan 320 cm, tiap stik 15 cm.\n320 : 15 = 21 sisa 5.\nJadi, 21 stik dapat dibuat dan sisa rotan 5 cm.',
  d78d41: 'Berat mangga seluruhnya = 3 kg − 1,25 kg = 1,75 kg.\nAda 7 mangga, jadi berat satu mangga = 1,75 kg : 7 = 0,25 kg.',
  '3c6009': 'Beras 3 kg = 3.000 g. Gula 2 × 5 hg = 1.000 g. Mi 5 × 85 g = 425 g.\nTotalnya 3.000 + 1.000 + 425 = 4.425 g.\nMi 425 g kurang dari 0,5 kg. Satu kemasan gula 500 g lebih berat daripada seluruh mi.',
  '3145e8': 'Kubus bervolume 9 m³ berarti sisi × sisi × sisi = 9.\nBalok baru: (2 × sisi) × (1/2 × sisi) × sisi = sisi × sisi × sisi.\nJadi, volumenya tetap 9 m³.',
  '38c320': '3/5 dari jarak = 60%.\nAndi 0,4 = 40%, Beni 60%, Citra 1/3, dan Dika 5,5 km dari 10 km = 55%.\nJadi, yang menempuh 3/5 jarak adalah Beni.',
  ff9c3f: 'Jumlah siswa = 28 + 36 + 32 = 96.\nBuku yang dibutuhkan = 96 × 3 = 288.\nBanyak dus = 288 : 24 = 12.',
  '20affd': '120% = 1,2 dan 2 × 0,75 = 1,5.\n1,2 − 3 + 1,5 = −0,3, yaitu −3/10.\n−3/10 + 2/3 = −9/30 + 20/30 = 11/30.',
  '8974ef': 'a = 5 − 7/2 = 3/2.\nb = 3/4 − 1/2 = 1/4.\na − 2b = 3/2 − 1/2 = 1.',
  ce3d38: 'Harga buku gambar = 1/2 × Rp24.000 = Rp12.000.\nHarga buku tulis = 0,75 × Rp24.000 = Rp18.000.\nBerdua Rp30.000, lalu diskon 10% (Rp3.000) menjadi Rp27.000.',
  '0129a5': 'Produksi = 7 × 6 1/4 = 43 3/4 liter.\nSatu botol kecil setengah botol besar, jadi 15 botol kecil sama dengan 7,5 botol besar. Seluruhnya 57,5 botol besar.\nSatu botol besar = 43 3/4 : 57,5 = 35/46 liter.\nSeluruh botol kecil = 15 × 35/92 = 525/92 liter, bukan 525/46.',
  b121e7: 'Cari kelipatan persekutuan terkecil (KPK) dari 2, 3, dan 4.\nKPK = 12, jadi ketiga SD bertemu lagi setiap 12 minggu.',
  '6bd673': 'Lama perjalanan = 140 km : 80 km/jam = 1 jam 45 menit.\nDitambah berhenti 15 menit = 2 jam.\n06.00 + 2 jam = 08.00.',
  '8d3d81': '07.25 + 45 menit = 08.10.\n08.10 + 1 jam 35 menit = 09.45.\n09.45 + 20 menit = 10.05.',
  '631f3a': 'Dari 30 April ke 14 Juni ada 45 hari, sama dengan 6 minggu 3 hari.\nBelum sampai 2 bulan.',
  '263b57': 'Volume kotak harus 64 cm³.\n8 × 2 × 4 = 64 dan 4 × 4 × 4 = 64, sedangkan 4 × 3 × 5 = 60.',
  '6e3d84': '0,8 hektoliter = 80 liter.\nBak 20 liter dapat diisi 80 : 20 = 4 kali, bukan 5 kali.\n10 baris × 40 dl = 400 dl = 40 liter, yaitu setengah isi tangki.',
}

const bersih = (t) => t
  .replace(/^[ \t]*\[pertanyaan\][ \t]*$/gim, '')
  .replace(/^.*(Pilih semua jawaban benar|Jawaban benar lebih dari satu).*$/gim, '')
  .replace(/\n{3,}/g, '\n\n').trim()

async function semua(topik) {
  const r = await db.from('question_bank_items').select('id,type,prompt,options,correct_answer,explanation,sumber_soal,stimulus_images')
    .eq('topik_id', topik).eq('status_verifikasi', 'aktif').eq('kunci_ditinjau', true)
  if (r.error) throw new Error(r.error.message)
  return r.data
}

const hasil = {}
for (const [topik, daftar] of Object.entries(PILIHAN)) {
  const bank = await semua(topik)
  hasil[topik] = daftar.map((awal) => {
    const x = bank.find((b) => b.id.startsWith(awal))
    if (!x) throw new Error(`${topik}: butir ${awal} tidak ada atau tidak aktif lagi`)
    return {
      id: awal,
      tipe: x.type,
      prompt: bersih(x.prompt),
      opsi: x.options,
      kunci: x.correct_answer,
      bahas: PEMBAHASAN[awal] ?? x.explanation.replace(/\s*\[(Sumber|Kunci)[^\]]*\]/g, '').trim(),
      resmi: /Simulasi/.test(x.sumber_soal),
    }
  })
}
writeFileSync(new URL('../lib/persiapan-tka/contoh-soal-publik.json', import.meta.url), JSON.stringify(hasil, null, 1) + '\n')
console.log(Object.keys(hasil).length, 'topik,', Object.values(hasil).flat().length, 'soal')
