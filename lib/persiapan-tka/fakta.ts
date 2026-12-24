/**
 * Pemilih kalimat "Tahukah kamu?" — fungsi MURNI. Pola (urut prioritas): strategi (Hari-H dan hari tenang, mulai H-30),
 * salah itu wajar (≥3 salah berturut-turut), kemajuanmu (naik ≥15 poin dari try out), kaitan dengan TKA (topik inti punya
 * topik lanjutan), kebiasaan belajar (hari istirahat dan sesi pendek), lalu rotasi umum. Tidak ada kalimat yang dikarang
 * dari data yang tidak ada: pola yang datanya kosong dilewati.
 */
export interface Fakta {
  isi: string
  sebab: string
}

const UMUM: Fakta[] = [
  { isi: 'Belajar sedikit tiap hari lebih awet daripada belajar lama sekali dalam sehari.', sebab: 'Itu sebabnya latihanmu hanya sekitar 15 menit.' },
  { isi: 'Topik yang belum kamu kuasai akan muncul lagi di latihan berikutnya, dengan soal yang baru.', sebab: 'Jadi kamu belajar caranya, bukan menghafal jawabannya.' },
  { isi: 'Salah itu bagian dari belajar. Otak paling banyak belajar justru dari soal yang belum bisa.', sebab: 'Jadi tidak apa-apa kalau ada yang belum tepat.' },
]

export function pilihFakta(a: {
  hariKe: number
  hariLagi: number | null
  /** 'tenang' = H-3 sampai Hari-H; 'ujian' = Hari-H. */
  tenang: boolean
  ujian: boolean
  istirahat: boolean
  sesiPendek: boolean
  salahBeruntun: number
  kemajuan: { nama: string; persenTryout: number | null; persenLatihan: number | null }[]
  intiTopik: { nama: string; lanjutan: string[] } | null
}): Fakta {
  if (a.ujian) return { isi: 'Soal yang terasa sulit bisa dilewati dulu lalu dikerjakan di akhir.', sebab: 'Itu strategi, bukan menyerah. Kerjakan yang pasti bisa lebih dulu.' }
  if (a.tenang) return { isi: 'Tidur cukup dan sarapan sebelum ujian membuat kamu lebih fokus daripada belajar sampai larut.', sebab: 'Percaya pada dirimu. Semangat!' }
  if (a.salahBeruntun >= 3) return { isi: 'Salah pada soal baru itu normal.', sebab: 'Yang penting kamu tahu bagian mana yang perlu dilatih.' }
  const naik = a.kemajuan
    .filter((k) => k.persenTryout !== null && k.persenLatihan !== null && k.persenLatihan - k.persenTryout >= 15)
    .sort((p, q) => q.persenLatihan! - q.persenTryout! - (p.persenLatihan! - p.persenTryout!))[0]
  if (naik) return { isi: `Di try out, ${naik.nama} baru benar ${naik.persenTryout}%. Sekarang di latihan sudah ${naik.persenLatihan}%.`, sebab: 'Itu hasil latihanmu sendiri.' }
  if (a.hariLagi !== null && a.hariLagi <= 30) return { isi: 'Soal yang terasa sulit bisa dilewati dulu, lalu dikerjakan di akhir.', sebab: 'Kerjakan yang pasti bisa lebih dulu, itu strategi yang baik di hari TKA.' }
  if (a.sesiPendek) return { isi: 'Belajar sedikit tiap hari lebih awet daripada belajar lama sekali dalam sehari.', sebab: 'Itu sebabnya hari ini cukup sesi pendek.' }
  if (a.istirahat) return UMUM[0]
  if (a.intiTopik && a.intiTopik.lanjutan.length > 0) {
    return { isi: `Kalau kamu mantap di ${a.intiTopik.nama}, soal ${a.intiTopik.lanjutan.join(' dan ')} jadi jauh lebih mudah.`, sebab: `Itu sebabnya ${a.intiTopik.nama} jadi targetmu hari ini.` }
  }
  return UMUM[a.hariKe % UMUM.length]
}
