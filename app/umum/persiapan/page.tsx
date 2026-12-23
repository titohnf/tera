import { umumContext } from '@/lib/umum'
import { muatKeadaan, muatPosisi, type RingkasanRencana } from '@/lib/persiapan-tka/data'
import { pilihFakta } from '@/lib/persiapan-tka/fakta'
import KartuIngat from '@/components/persiapan/KartuIngat'
import SesiHarian from '@/components/persiapan/SesiHarian'
import { tautanWaAdmin } from '@/lib/kontak'
import {
  BilahTombol,
  Kartu,
  KartuFakta,
  KartuLatihanHariIni,
  KartuMenuju,
  KartuPerjalananDesain,
  TautanDuaKartu,
  TombolUtama,
  menitSesi,
} from '@/components/persiapan/BerandaPersiapan'

export const metadata = { title: 'Persiapan TKA' }
export const dynamic = 'force-dynamic'

/** Judul dan kalimat penyemangat Perjalananmu menurut keadaan hari ini (nada: tenang, tanpa menyalahkan). */
function sapaan(r: RingkasanRencana, keadaan: 'latihan' | 'lanjut' | 'selesai' | 'istirahat' | 'tenang' | 'tes' | 'habis' | 'tamat' | 'pendek' | 'ulang' | 'ujian' | 'mepet' | 'dekat' | 'tes1' | 'tes2' | 'hasil' | 'habisBaru'): { judul: string; sub: string; pil?: string } {
  if (keadaan === 'tamat') return { judul: 'Selamat, sudah lewat TKA! 🎉', sub: 'Apa pun hasilnya nanti, kamu sudah berusaha dengan baik. Kebiasaan belajar yang kamu bangun akan terus berguna.' }
  if (keadaan === 'ujian') return { judul: 'Hari-H TKA 🍀', sub: 'Hari ini tidak ada soal. Kamu sudah berlatih dengan tekun, jadi tarik napas dan kerjakan yang kamu bisa dulu.' }
  if (keadaan === 'ulang') return { judul: 'Yuk, kita mulai lagi pelan-pelan 🌱', sub: 'Tidak ada yang tertinggal. Kita awali dengan mengulang dasar, tanpa soal baru, sampai kamu merasa nyaman lagi.' }
  if (keadaan === 'pendek') return { judul: 'Senang kamu kembali! 🌱', sub: 'Jeda beberapa hari itu wajar, dan yang sudah kamu pelajari tidak hilang. Hari ini cukup 10 menit, kita mulai pelan-pelan.' }
  if (keadaan === 'mepet') return { judul: 'Waktunya mepet, kita fokus 💪', sub: 'Waktu yang tersisa masih cukup. Kita pilih yang paling berpengaruh saja, dan itu sudah memadai.' }
  if (keadaan === 'tenang') return { judul: 'Kamu sudah siap! 🌟', sub: 'Kamu sudah melakukan bagianmu. Hari ini tidak ada soal baru, tinggal percaya pada dirimu sendiri.' }
  if (keadaan === 'istirahat') return { judul: (() => { const m = Math.floor((r.hariKe - 1) / 7); const n = ['', '', 'Dua', 'Tiga', 'Empat', 'Lima', 'Enam', 'Tujuh', 'Delapan', 'Sembilan', 'Sepuluh', 'Sebelas', 'Dua belas'][m]; return n && r.hariKe % 7 === 1 ? `${n} minggu terlewati! 🌙` : 'Hari ini istirahat 🌙' })(), sub: 'Hari ini tidak ada soal. Istirahat juga bagian dari belajar, dan kamu masih di jalur yang tepat. Sampai ketemu besok.' }
  if (keadaan === 'selesai') return { judul: 'Terus lanjut! 🔥', sub: 'Kamu di jalur yang tepat. Latihan hari ini sudah selesai, sampai ketemu besok.' }
  if (keadaan === 'habisBaru') return { judul: 'Kamu luar biasa! 🌟', sub: 'Kamu sudah melewati semua soal baru di topik ini. Mengulang membuat yang kamu pelajari makin kuat.' }
  if (keadaan === 'dekat') return { judul: 'Tinggal sedikit lagi! 💪', sub: 'Kamu sudah di jalur yang tepat dan sudah menguasai banyak hal. Sekarang tinggal dirapikan supaya kamu makin yakin.' }
  if (keadaan === 'tes1') return { judul: 'Sudah sebulan, hebat! 🎉', sub: 'Kamu sudah di jalur yang tepat. Hari ini cukup Tes Perkembangan 1, tanpa latihan lain, untuk melihat seberapa jauh kamu maju.' }
  if (keadaan === 'tes2') return { judul: 'Cek terakhir! 🎯', sub: 'Sebentar lagi TKA. Cek ini bukan untuk menakutimu, tapi supaya kita tahu apa yang perlu dirapikan.' }
  if (keadaan === 'hasil') return { judul: 'Selesai, kerja bagus! 🎯', sub: 'Hasil ini sudah masuk ke rencana latihanmu, dipakai untuk menyusun latihan yang paling pas buatmu.' }
  if (keadaan === 'tes') return { judul: 'Terus semangat! 💪', sub: 'Tes Perkembangan menunggu, tidak apa-apa. Setelah itu kita lanjut berlatih seperti biasa.' }
  if (keadaan === 'habis') return { judul: 'Kerja bagus! 🌟', sub: 'Soal yang cocok untukmu sudah kamu kerjakan semua. Admin akan menambah soal baru.' }
  if (keadaan === 'lanjut') return { judul: 'Tinggal sedikit lagi! 💪', sub: 'Kamu di jalur yang tepat, selesaikan lalu istirahat.' }
  if (r.hariKe <= 1) return { judul: 'Selamat datang! Ini hari pertamamu 🌱', sub: 'Tidak perlu buru-buru. Hari ini soalnya ringan, kita mulai dari yang kamu bisa.', pil: 'Perjalanan latihanmu dimulai hari ini' }
  const t = r.hariTerlewat ?? 0
  if (t >= 7) return { judul: 'Yuk, kita mulai lagi pelan-pelan 🌱', sub: 'Tidak ada yang tertinggal. Kita awali pelan-pelan, sampai kamu merasa nyaman lagi.' }
  if (t >= 3) return { judul: 'Senang kamu kembali! 🌱', sub: 'Jeda beberapa hari itu wajar, dan yang sudah kamu pelajari tidak hilang. Kita mulai pelan-pelan.' }
  if (t >= 2) return { judul: 'Selamat datang kembali! 👋', sub: 'Dua hari terlewat tidak mengubah apa-apa. Kamu masih di jalur yang tepat, dan kita lanjut dari tempat terakhirmu.' }
  return { judul: 'Kamu hebat, terus lanjut! 🔥', sub: 'Kamu sudah di jalur yang tepat. Latihan 15 menit sehari seperti ini cukup untuk siap di hari TKA, tidak perlu ditambah.' }
}

function Kepala({ r, tamat = false, ...sap }: { r: RingkasanRencana; tamat?: boolean; judul: string; sub: string; pil?: string }) {
  return (
    <>
      <KartuMenuju r={r} tamat={tamat} />
      <KartuPerjalananDesain r={r} {...sap} />
    </>
  )
}

const poinTopik = (a: number | null, b: number | null) => (a !== null && b !== null ? b - a : null)

/** Hasil dan ajakan Tes Perkembangan (bergaya desain: naik / stabil / turun), serta hasil cek kemajuan. */
async function KartuTes({ r, kode }: { r: RingkasanRencana; kode: string }) {
  const adaHasil = r.cekAkhir.some((c) => c.selesai)
  const posisi = adaHasil ? await muatPosisi(kode) : null
  return (
    <>
      {r.cekAkhir.map((c) => {
        if (!c.selesai) {
          const tunda = (r.hariTerlewat ?? 0) >= 1 && r.hariKe > 28
          return (
            <Kartu key={c.nomor} className="space-y-2 !py-4">
              <p className="text-xs font-bold tracking-[.04em] text-slate-600">TES PERKEMBANGAN {c.nomor}</p>
              {tunda ? (
                <>
                  <p className="text-base font-extrabold leading-snug">Satu langkah lagi sebelum latihan berikutnya</p>
                  <p className="text-[13px] leading-relaxed text-slate-700">Latihan harianmu terbuka lagi setelah soal ini selesai. Kerjakan kapan kamu siap, boleh sebagian dulu dan dilanjutkan nanti. Tidak ada lulus atau gagal, hanya untuk melihat posisimu.</p>
                </>
              ) : c.nomor === 1 ? (
                <>
                  <p className="text-base font-extrabold leading-snug">Yuk, kerjakan soal baru untuk melihat kemajuanmu</p>
                  <p className="text-[13px] leading-relaxed text-slate-700">Kamu akan mengerjakan 30 soal yang belum pernah kamu lihat. Tidak ada lulus atau gagal: kerjakan santai, hasilnya hanya untuk melihat posisimu dibanding Try Out 1 dan menyusun latihanmu berikutnya.</p>
                </>
              ) : (
                <>
                  <p className="text-base font-extrabold leading-snug">Cek terakhir sebelum TKA</p>
                  <p className="text-[13px] leading-relaxed text-slate-700">Soal-soal baru lagi. Hasilnya dibandingkan dengan Tes Perkembangan 1 dan Try Out 1. Hari ini tidak ada latihan lain.</p>
                </>
              )}
              <p className="text-xs font-semibold text-slate-500">{tunda ? 'Batas waktu 75 menit' : 'Batas waktu 75 menit, tanpa latihan lain hari ini'}</p>
            </Kartu>
          )
        }
        const awal = posisi?.nilaiAwal ?? c.persenTryout
        const kini = posisi?.nilaiSekarang ?? c.persenCek
        const d = awal !== null && kini !== null ? kini - awal : null
        const arah = d === null ? 'stabil' : d >= 3 ? 'naik' : d <= -3 ? 'turun' : 'stabil'
        const topik = (posisi?.bidang ?? []).flatMap((x) => x.topik).filter((t) => t.awal !== null && t.sekarang !== null)
        const naik = topik.filter((t) => (poinTopik(t.awal, t.sekarang) ?? 0) >= 10).sort((p, q) => (poinTopik(q.awal, q.sekarang) ?? 0) - (poinTopik(p.awal, p.sekarang) ?? 0)).slice(0, 3)
        const perlu = topik.filter((t) => (t.sekarang ?? 100) < 70).sort((p, q) => (p.sekarang ?? 0) - (q.sekarang ?? 0)).slice(0, 3)
        const judul = arah === 'naik' ? `Naik ${d} poin dari Try Out 1` : arah === 'stabil' ? `Kamu stabil di ${kini}%` : `Kamu di ${kini}%, dan itu informasi yang berguna`
        const isi =
          arah === 'naik'
            ? 'Kamu mengerjakan soal-soal baru dan hasilnya lebih baik. Itu bukti latihanmu bekerja.'
            : arah === 'stabil'
              ? 'Hasilnya hampir sama dengan Try Out 1. Itu wajar: soalnya baru dan lebih bervariasi.'
              : 'Soal di tes ini baru dan lebih bervariasi, jadi angkanya bisa naik turun. Bukan berarti usahamu sia-sia: sekarang kita tahu persis bagian mana yang perlu dilatih lagi.'
        const labelNaik = arah === 'naik' ? 'PALING BERKEMBANG' : arah === 'stabil' ? 'YANG MULAI NAIK' : 'YANG SUDAH ADA KEMAJUANNYA'
        return (
          <Kartu key={c.nomor} className="space-y-3 !py-4">
            <p className="text-xs font-bold tracking-[.04em] text-slate-600">HASIL TES PERKEMBANGAN {c.nomor}</p>
            <p className="text-lg font-extrabold leading-snug">{judul}</p>
            <p className="text-[13px] leading-relaxed text-slate-700">{isi}</p>
            {awal !== null && kini !== null && (
              <div className="flex gap-2.5">
                <div className="flex-1 rounded-xl bg-slate-100 px-3 py-2.5">
                  <p className="text-[11px] font-semibold text-slate-600">Try Out 1</p>
                  <p className="text-xl font-extrabold">{awal}%</p>
                </div>
                <div className="flex-1 rounded-xl bg-blue-50 px-3 py-2.5">
                  <p className="text-[11px] font-semibold text-blue-700">Tes Perkembangan {c.nomor}</p>
                  <p className="text-xl font-extrabold text-blue-700">{kini}%</p>
                </div>
              </div>
            )}
            {naik.length > 0 && (
              <div className="border-t border-slate-200 pt-2.5">
                <p className="mb-1.5 text-xs font-bold tracking-[.04em] text-slate-600">{labelNaik}</p>
                <ul className="space-y-1 text-sm text-slate-800">
                  {naik.map((t) => (
                    <li key={t.topikId} className="flex items-start justify-between gap-3">
                      <span className="min-w-0 break-words">{t.nama}</span>
                      <span className="shrink-0 font-bold">{t.awal}% → {t.sekarang}%</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}
            {perlu.length > 0 && (
              <div className="border-t border-slate-200 pt-2.5">
                <p className="mb-1 text-xs font-bold tracking-[.04em] text-slate-600">YANG KITA KUATKAN BERIKUTNYA</p>
                <p className="text-[13px] leading-relaxed text-slate-700">{perlu.map((t) => t.nama).join(', ')}. Latihanmu dua minggu ke depan kita arahkan ke sini{c.nomor === 1 ? ', dan kita lihat lagi di Tes Perkembangan 2' : ''}.</p>
              </div>
            )}
          </Kartu>
        )
      })}
      {r.cek && r.cek.topik.length > 0 && (
        <Kartu className="space-y-1.5 !py-4">
          <p className="text-xs font-bold tracking-[.04em] text-slate-600">CEK KEMAJUAN HARI KE-{r.cek.hari}</p>
          <ul className="space-y-1 text-sm text-slate-800">
            {r.cek.topik.map((t) => (
              <li key={t.nama}>
                {t.nama}: {t.persenTryout !== null ? `${t.persenTryout}% di try out → ` : ''}
                <span className="font-extrabold">{t.persenCek}%</span> di cek
              </li>
            ))}
          </ul>
        </Kartu>
      )}
    </>
  )
}

function tautanTes(r: RingkasanRencana, kode: string): { href: string; nomor: number } | null {
  const c = r.cekAkhir.find((x) => !x.selesai)
  return c ? { href: `/tryout/q/${c.kode}?kode=${encodeURIComponent(kode)}`, nomor: c.nomor } : null
}

const LEMBAR_SAKTI: { judul: string; isi: string[] }[] = [
  { judul: 'Bangun datar', isi: ['Keliling persegi = 4 × sisi', 'Keliling persegi panjang = 2 × (panjang + lebar)', 'Luas persegi panjang = panjang × lebar', 'Luas segitiga = ½ × alas × tinggi', 'Jumlah sudut segitiga = 180°'] },
  { judul: 'Bangun ruang', isi: ['Volume kubus = sisi × sisi × sisi', 'Volume balok = panjang × lebar × tinggi', 'Luas permukaan kubus = 6 × sisi × sisi'] },
  { judul: 'Pecahan dan persen', isi: ['Pecahan senilai: kali atau bagi pembilang dan penyebut dengan bilangan yang sama', 'Membandingkan pecahan: samakan penyebutnya dulu', '½ = 50%, ¼ = 25%, ¾ = 75%, ⅕ = 20%'] },
  { judul: 'Bilangan', isi: ['KPK = kelipatan persekutuan terkecil, FPB = faktor persekutuan terbesar', 'Bilangan prima punya tepat dua faktor: 2, 3, 5, 7, 11, ...', 'Urutan hitung: kurung, lalu kali atau bagi, lalu tambah atau kurang'] },
  { judul: 'Satuan dan data', isi: ['1 km = 1.000 m, 1 m = 100 cm, 1 kg = 1.000 g, 1 jam = 60 menit', 'Sudut siku-siku 90°, lancip kurang dari 90°, tumpul lebih dari 90°', 'Rata-rata = jumlah semua data ÷ banyak data'] },
]

function LembarSakti() {
  return (
    <details className="group rounded-[18px] border border-[#e6edf5] bg-white px-5 py-4 shadow-[0_1px_3px_rgba(15,23,42,.08)]">
      <summary className="cursor-pointer list-none space-y-1">
        <p className="text-xs font-bold tracking-[.04em] text-slate-600">LEMBAR SAKTI</p>
        <p className="text-base font-extrabold leading-snug text-slate-900">Rumus ringkas untuk dibaca pelan-pelan</p>
        <p className="text-[13px] leading-relaxed text-slate-700">Bangun datar, bangun ruang, pecahan dan persen, bilangan, satuan, dan data. Tanpa soal dan tanpa nilai.</p>
        <span className="inline-block text-sm font-bold text-blue-700 group-open:hidden">Buka Lembar sakti</span>
      </summary>
      <div className="mt-3 space-y-3 border-t border-slate-200 pt-3">
        {LEMBAR_SAKTI.map((b) => (
          <div key={b.judul}>
            <p className="text-sm font-bold text-slate-800">{b.judul}</p>
            <ul className="mt-1 list-disc space-y-0.5 pl-5 text-sm text-slate-700">
              {b.isi.map((x) => (
                <li key={x}>{x}</li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </details>
  )
}

export default async function PersiapanTka({ searchParams }: { searchParams: Promise<{ mulai?: string }> }) {
  const { kode, nama } = await umumContext()
  const { mulai } = await searchParams
  const k = await muatKeadaan(kode)

  if (k.jenis === 'tanpa_rencana') {
    return (
      <Kartu className="space-y-1.5">
        <p className="font-extrabold text-slate-900">Persiapan TKA belum dibuka</p>
        <p className="text-sm text-slate-700">
          Latihan harian yang disesuaikan dengan hasil try out-mu dibuka oleh admin.{' '}
          <a href={tautanWaAdmin(`Halo Bimbel Tera, saya ${nama} (kode peserta ${kode}). Saya ingin tahu rencana belajar menuju TKA di Tera.`)} target="_blank" rel="noopener noreferrer" className="font-bold text-green-700 hover:underline">
            Tanya admin lewat WhatsApp
          </a>
        </p>
      </Kartu>
    )
  }
  if (k.jenis === 'jeda') {
    return (
      <div className="space-y-3.5">
        <Kartu className="space-y-2">
          <p className="text-xs font-bold tracking-[.04em] text-slate-600">PAKETMU SEDANG DIJEDA</p>
          <p className="text-[22px] font-extrabold leading-tight">Latihan harian berhenti sementara</p>
          <p className="text-[13px] leading-relaxed text-slate-700">Kemajuanmu tetap tersimpan. Kalau sudah siap lanjut, kabari admin supaya dibukakan lagi.</p>
          <a href={tautanWaAdmin(`Halo Bimbel Tera, saya ${nama} (kode peserta ${kode}). Paket Persiapan TKA saya sedang dijeda, saya ingin melanjutkan.`)} target="_blank" rel="noopener noreferrer" className="inline-block text-sm font-bold text-green-700 hover:underline">
            Kabari admin lewat WhatsApp
          </a>
        </Kartu>
        <TautanDuaKartu />
      </div>
    )
  }
  if (k.jenis === 'belum_ada_hasil') {
    return (
      <div className="space-y-3.5">
        <Kartu className="space-y-2">
          <p className="text-xs font-bold tracking-[.04em] text-slate-600">LANGKAH PERTAMA</p>
          <p className="text-[22px] font-extrabold leading-tight">Kerjakan Try Out 1 dulu</p>
          <p className="text-[13px] leading-relaxed text-slate-700">Hasilnya dipakai untuk mengetahui posisi awalmu, supaya latihan harianmu pas. Belum ada soal latihan sebelum itu.</p>
          <TombolUtama href="/umum/tryout">Buka Try Out 1</TombolUtama>
        </Kartu>
        <Kartu className="space-y-1.5 !py-4">
          <p className="text-xs font-bold tracking-[.04em] text-slate-600">BELUM BISA DIKERJAKAN?</p>
          <p className="text-[13px] text-slate-700">Tanya admin lewat WhatsApp. Kami bantu.</p>
          <a href={tautanWaAdmin(`Halo Bimbel Tera, saya ${nama} (kode peserta ${kode}). Saya belum bisa mengerjakan Try Out 1.`)} target="_blank" rel="noopener noreferrer" className="text-sm font-bold text-green-700 hover:underline">
            Tanya admin lewat WhatsApp
          </a>
        </Kartu>
      </div>
    )
  }
  if (k.jenis === 'tes_menunggu') {
    const t = tautanTes(k.ringkasan, kode)
    return (
      <div className="space-y-3.5">
        <Kepala r={k.ringkasan} {...sapaan(k.ringkasan, (k.ringkasan.hariTerlewat ?? 0) >= 1 && k.ringkasan.hariKe > 28 ? 'tes' : (tautanTes(k.ringkasan, kode)?.nomor ?? 1) === 2 ? 'tes2' : 'tes1')} />
        <KartuTes r={k.ringkasan} kode={kode} />
        <TautanDuaKartu />
        {t && (
          <BilahTombol>
            <TombolUtama href={t.href}>Mulai Tes Perkembangan {t.nomor}</TombolUtama>
          </BilahTombol>
        )}
      </div>
    )
  }
  if (k.jenis === 'habis') {
    return (
      <div className="space-y-3.5">
        <Kepala r={k.ringkasan} {...sapaan(k.ringkasan, 'habis')} />
        <KartuTes r={k.ringkasan} kode={kode} />
        <TautanDuaKartu />
      </div>
    )
  }
  if (k.jenis === 'tamat') {
    return (
      <div className="space-y-3.5">
        <Kepala r={k.ringkasan} tamat {...sapaan(k.ringkasan, 'tamat')} />
        <KartuTes r={k.ringkasan} kode={kode} />
        <Kartu className="space-y-2 !py-4">
          <p className="text-xs font-bold tracking-[.04em] text-slate-600">RINGKASAN PERJALANANMU</p>
          <div className="flex justify-between text-sm"><span>Hari latihan</span><span className="font-extrabold">{k.ringkasan.hariLatihan} hari</span></div>
          <div className="flex justify-between text-sm"><span>Soal dikerjakan</span><span className="font-extrabold">{k.ringkasan.soalDikerjakan} soal</span></div>
        </Kartu>
        <Kartu className="space-y-1.5 !py-4">
          <p className="text-xs font-bold tracking-[.04em] text-slate-600">LEMBAR SAKTI TETAP BISA DIBUKA</p>
          <p className="text-[13px] text-slate-700">Rumus ringkas masih tersedia kalau kamu ingin mengulang.</p>
        </Kartu>
        <LembarSakti />
        <TautanDuaKartu />
      </div>
    )
  }
  if (k.jenis === 'selesai_hari_ini') {
    const keadaan = k.tenang && k.ringkasan.hariLagi === 0 ? 'ujian' : k.tenang ? 'tenang' : k.hasilTes ? 'hasil' : k.istirahat ? 'istirahat' : 'selesai'
    return (
      <div className="space-y-3.5">
        <Kepala r={k.ringkasan} {...sapaan(k.ringkasan, keadaan)} />
        {!k.istirahat && (
          <Kartu className="space-y-1.5 !py-4">
            <p className="text-xs font-bold tracking-[.04em] text-slate-600">LATIHAN HARI INI SELESAI</p>
            <p className="text-lg font-extrabold">{k.benar} dari {k.total} soal benar</p>
            <p className="text-[13px] leading-relaxed text-slate-700">Kerja bagus. Besok kita lanjut dengan soal berikutnya.</p>
          </Kartu>
        )}
        <KartuTes r={k.ringkasan} kode={kode} />
        {k.tenang && k.ringkasan.hariLagi !== null && k.ringkasan.hariLagi >= 1 && <LembarSakti />}
        {k.tenang && k.ringkasan.hariLagi === 0 && (
          <Kartu className="space-y-2 !py-4">
            <p className="text-xs font-bold tracking-[.04em] text-slate-600">SEBELUM BERANGKAT</p>
            <ul className="space-y-1 text-sm text-slate-800">
              <li>✓ Alat tulis dan kartu peserta</li>
              <li>✓ Sarapan dan air minum</li>
              <li>✓ Datang lebih awal</li>
            </ul>
          </Kartu>
        )}
        <KartuFakta fakta={pilihFakta({ hariKe: k.ringkasan.hariKe, hariLagi: k.ringkasan.hariLagi, tenang: !!k.tenang, ujian: !!k.tenang && k.ringkasan.hariLagi === 0, istirahat: k.istirahat, sesiPendek: false, salahBeruntun: k.ringkasan.salahBeruntun, kemajuan: k.ringkasan.kemajuan, intiTopik: null })} />
        <TautanDuaKartu />
      </div>
    )
  }
  // Sesi berjalan. Layar soal hanya muncul setelah anak menekan "Mulai latihan" (?mulai=1).
  if (mulai === '1') {
    return (
      <div className="space-y-4">
        <SesiHarian sesiId={k.sesiId} butir={k.butir} sudahDijawab={k.sudahDijawab} total={k.total} sisaAlasan={k.sisaAlasan} cek={k.jenisHari === 'cek'} />
      </div>
    )
  }
  const lanjut = k.sudahDijawab > 0
  const sisa = k.butir.length
  const hl = k.ringkasan.hariLagi
  const mepet = hl !== null && hl <= 14 && (k.mode === 'pendek' || k.mode === 'ulang')
  const dekat = hl !== null && hl <= 21 && hl > 0
  const keadaanSapa = lanjut ? 'lanjut' : k.mode === 'habis' ? 'habisBaru' : mepet ? 'mepet' : k.mode === 'ulang' ? 'ulang' : k.mode === 'pendek' ? 'pendek' : dekat && (k.ringkasan.hariTerlewat ?? 0) < 2 ? 'dekat' : 'latihan'
  const inti = k.butir.find((x) => x.bagian === 'inti')
  const fakta = pilihFakta({
    hariKe: k.ringkasan.hariKe,
    hariLagi: hl,
    tenang: false,
    ujian: false,
    istirahat: false,
    sesiPendek: k.mode === 'pendek' || k.mode === 'ulang',
    salahBeruntun: k.ringkasan.salahBeruntun,
    kemajuan: k.ringkasan.kemajuan,
    intiTopik: inti?.topik ? { nama: inti.topik, lanjutan: inti.lanjutan } : null,
  })
  const judulKartu = k.mode === 'habis' ? 'Mengulang soal yang dulu salah' : k.mode === 'ulang' ? 'Mengulang dasar' : k.mode === 'pendek' ? 'Sesi pendek' : k.jenisHari === 'cek' ? 'Cek kemajuan' : k.jenisHari === 'campuran' ? 'Latihan campuran' : 'Latihan hari ini'
  return (
    <div className="space-y-3.5">
      <Kepala r={k.ringkasan} {...sapaan(k.ringkasan, keadaanSapa)} />
      <KartuTes r={k.ringkasan} kode={kode} />
      {lanjut ? (
        <Kartu className="space-y-1.5 !py-4">
          <p className="text-xs font-bold tracking-[.04em] text-slate-600">LATIHAN HARI INI</p>
          <p className="text-lg font-extrabold">Kamu sudah {k.sudahDijawab} dari {k.total} soal</p>
          <p className="text-[13px] leading-relaxed text-slate-700">Sisa {sisa} soal, sekitar {menitSesi(sisa)} menit. Jawabanmu tadi sudah tersimpan.</p>
        </Kartu>
      ) : (
        <>
          {k.ingat.map((t) => (
            <KartuIngat key={t} topikId={t} nama={k.butir.find((b) => b.topikId === t)?.topik ?? null} />
          ))}
          <KartuLatihanHariIni butir={k.butir} judul={judulKartu} />
        </>
      )}
      {k.mode === 'ulang' && (
        <Kartu className="space-y-1.5 !py-4">
          <p className="text-xs font-bold tracking-[.04em] text-slate-600">ADA KENDALA?</p>
          <p className="text-[13px] text-slate-700">Kalau kode masuk atau soalnya terasa sulit, tanya admin lewat WhatsApp. Kami siap membantu.</p>
          <a href={tautanWaAdmin(`Halo Bimbel Tera, saya ${nama} (kode peserta ${kode}). Saya sempat berhenti berlatih Persiapan TKA dan ingin tanya.`)} target="_blank" rel="noopener noreferrer" className="text-sm font-bold text-green-700 hover:underline">
            Tanya admin lewat WhatsApp
          </a>
        </Kartu>
      )}
      <KartuFakta fakta={fakta} />
      <TautanDuaKartu />
      <BilahTombol>
        {lanjut ? <p className="mb-1.5 text-center text-xs font-semibold text-slate-600">Sisa {sisa} soal</p> : k.mode === 'pendek' || k.mode === 'ulang' ? <p className="mb-1.5 text-center text-xs font-semibold text-slate-600">Cukup {menitSesi(k.total)} menit hari ini</p> : null}
        <TombolUtama href="/umum/persiapan?mulai=1">{lanjut ? 'Lanjutkan latihan' : k.mode === 'habis' ? 'Mulai mengulang' : k.mode === 'ulang' ? 'Mulai mengulang dasar' : k.mode === 'pendek' ? 'Mulai sesi pendek' : (k.ringkasan.hariTerlewat ?? 0) >= 2 && k.ringkasan.hariKe > 1 ? 'Lanjut latihan' : k.ringkasan.hariKe <= 1 ? 'Mulai latihan pertamaku' : 'Mulai latihan'}</TombolUtama>
      </BilahTombol>
    </div>
  )
}
