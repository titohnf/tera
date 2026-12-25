import { IKON_TKA, type NamaIkonTka } from './ikon-tka'

/** Ikon SiapTKA untuk layar hasil. Hiasan: artinya selalu ditulis di judul di bawahnya. */
export default function IkonTka({ nama, ukuran = 96, kelas = 'mx-auto' }: { nama: NamaIkonTka; ukuran?: number; kelas?: string }) {
  return <svg className={`ik block shrink-0 overflow-visible ${kelas}`} aria-hidden width={ukuran} height={ukuran} viewBox="0 0 120 120" dangerouslySetInnerHTML={{ __html: IKON_TKA[nama] }} />
}
