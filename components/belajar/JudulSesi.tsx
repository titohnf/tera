'use client'

import { useJudulKepala } from './Kepala'

/** Memasang nama paket/latihan sebagai judul bilah selama layar sesi terbuka. Tidak merender apa pun. */
export default function JudulSesi({ judul }: { judul: string }) {
  useJudulKepala(judul)
  return null
}
