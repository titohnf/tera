'use client'

import { useJudulKepala, useKeluarKepala } from './Kepala'

/** Memasang nama paket/latihan sebagai judul bilah selama layar sesi terbuka. Tidak merender apa pun. */
export default function JudulSesi({ judul, keluarKe }: { judul: string; keluarKe?: string }) {
  useJudulKepala(judul)
  useKeluarKepala(keluarKe ?? null)
  return null
}
