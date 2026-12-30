/**
 * Peragaan tablet di halaman depan: empat adegan, masing-masing deretan langkah [lama tampil (ms), sasaran jari, ditekan].
 * Markupnya di `Peragaan.tsx`: `data-d`/`data-k` = langkah muncul/hilang, `data-y` = "langkah:tujuan gulir",
 * `data-sasar` = nama yang ditunjuk jari. Tidak jalan di luar layar, dan diam bila pengunjung meminta gerak dikurangi.
 */
type Langkah = [lama: number, sasaran?: string, tekan?: 1]

const ADEGAN: Langkah[][] = [
  [[1200], [1200], [800, 'jawab'], [200, 'jawab', 1], [650, 'jawab'], [800, 'lanjut1'], [200, 'lanjut1', 1], [1400], [800, 'selesai'], [200, 'selesai', 1], [1200], [800, 'kirim'], [200, 'kirim', 1], [2300], [3400]],
  [[1900], [2300], [1300], [800, 'perjalanan'], [200, 'perjalanan', 1], [1800], [2700], [4200]],
  [[1000], [1200], [800, 'opsi'], [200, 'opsi', 1], [500, 'opsi'], [800, 'periksa'], [200, 'periksa', 1], [1300], [3000], [800, 'lanjut'], [200, 'lanjut', 1], [2000], [3600]],
  [[1700], [1300], [800, 'tes'], [200, 'tes', 1], [3200], [3800]],
]
/** Layar yang ditampilkan bila gerak dikurangi: akhir ceritanya. */
const LANGKAH_DIAM = [14, 7, 8, 4]

interface Layar {
  i: number
  langkah: number
  timer: ReturnType<typeof setTimeout> | 0
  mulai: number
  /** Sisa waktu langkah ini; null = belum dimulai. */
  sisa: number | null
  layar: HTMLElement
  jari: HTMLElement
}

const tanda = (e: Element, nama: string, ya: boolean) => { e.toggleAttribute(nama, ya) }
const lamaAdegan = (i: number) => ADEGAN[i].reduce((a, b) => a + b[0], 0)

export function mulaiPeragaan(alur: HTMLElement): () => void {
  const satu = <T extends HTMLElement>(q: string) => alur.querySelector<T>(q)!
  const cari = (q: string) => [...alur.querySelectorAll<HTMLElement>(q)]
  const diam = matchMedia('(prefers-reduced-motion: reduce)').matches
  const pemutus = new AbortController()
  const { signal } = pemutus
  const rel = satu('.f-rel')
  const titik = cari('.a-titik')
  const kata = cari('.a-kata>div')
  const layar: Layar[] = cari('.f-layar').map((l, i) => ({ i, langkah: 0, timer: 0, mulai: 0, sisa: null, layar: l, jari: l.querySelector<HTMLElement>('.f-sentuh')! }))
  let n = 0
  let kunci = false // sesudah pengunjung memilih langkah, langkah itu diulang dan tidak berpindah sendiri
  let jeda = false
  let lihat = false
  let laju: Animation[] = []

  // Isi layar digambar pada lebar asli HP, lalu diperkecil supaya pas di tablet.
  const lebarAsli = () => (getComputedStyle(alur).display === 'grid' ? 390 : 425)
  const ukur = () => { if (rel.clientWidth) rel.style.setProperty('--z', (rel.clientWidth / lebarAsli()).toFixed(4)) }

  const atur = (o: Layar, s: number, langsung = false) => {
    if (langsung) o.layar.setAttribute('data-langsung', '')
    const tampak = new Set(o.layar.querySelectorAll('.n-hal[data-on]'))
    const geser = new Map<Element, number>()
    o.langkah = s
    o.sisa = null
    o.layar.setAttribute('data-s', String(s))
    o.layar.querySelectorAll<HTMLElement>('[data-d]').forEach((e) => tanda(e, 'data-on', s >= Number(e.dataset.d) && s < Number(e.dataset.k || 99)))
    const z = o.layar.clientWidth / lebarAsli()
    // Ukuran di dalam `zoom` dilaporkan Chrome sesudah diperkecil, tetapi oleh Safari sebelum diperkecil. Dibagi
    // `satuan`, keduanya menjadi piksel asli halaman; tanpa ini Safari menggulir terlalu jauh dan bawahnya kosong.
    const satuan = (hal: Element) => hal.getBoundingClientRect().width / lebarAsli()
    o.layar.querySelectorAll<HTMLElement>('.n-gulir').forEach((e) => {
      const hal = e.parentElement!
      if (!hal.hasAttribute('data-on')) return
      const tuju = (e.dataset.y ?? '').split('|').map((x) => x.split(':')).filter((x) => x[1] && s >= Number(x[0])).pop()?.[1]
      let y = 0
      if (tuju) {
        const a = e.getBoundingClientRect()
        const t = e.querySelector(`[data-ke="${tuju}"]`)!.getBoundingClientRect()
        const kaki = [...hal.querySelectorAll<HTMLElement>('.n-kaki')].find((x) => !x.dataset.d || x.hasAttribute('data-on'))
        const u = satuan(hal)
        const lapang = o.layar.clientHeight / z - (kaki ? kaki.getBoundingClientRect().height / u : 0)
        y = Math.max(0, Math.min((t.top - a.top) / u - (tuju === 'tanya' ? 4 : 16), a.height / u - lapang))
        if (y < 24) y = 0
      }
      geser.set(e, y * satuan(hal))
      const halamanBaru = !tampak.has(hal)
      if (halamanBaru) e.style.transition = 'none'
      e.style.transform = `translateY(-${y.toFixed(1)}px)`
      if (halamanBaru) {
        void e.offsetHeight
        e.style.transition = ''
      }
    })
    const [, nama, tekan] = ADEGAN[o.i][s]
    tanda(o.jari, 'data-ada', !!nama)
    tanda(o.jari, 'data-tekan', !!tekan)
    o.layar.querySelectorAll<HTMLElement>('[data-sasar]').forEach((e) => tanda(e, 'data-tekan', !!tekan && e.dataset.sasar === nama))
    if (nama && !tekan) {
      const el = [...o.layar.querySelectorAll<HTMLElement>(`[data-sasar="${nama}"]`)].pop()!
      const b = el.getBoundingClientRect()
      const gulir = el.closest('.n-gulir')
      const hal = el.closest('.n-hal')!
      const p = hal.getBoundingClientRect()
      const r = satuan(hal) / z
      const atas = gulir ? b.top - gulir.getBoundingClientRect().top - (geser.get(gulir) ?? 0) : b.top - p.top
      o.jari.style.translate = `${((b.left - p.left + b.width * (/^(opsi|jawab)$/.test(nama) ? 0.4 : 0.62)) / r).toFixed(1)}px ${((atas + b.height * 0.6) / r).toFixed(1)}px`
    }
    if (langsung) {
      void o.layar.offsetHeight
      o.layar.removeAttribute('data-langsung')
    }
  }

  /** Waktu yang sudah berjalan di adegan ini, untuk garis kemajuannya. */
  const lalu = () => {
    const o = layar[n]
    const penuh = ADEGAN[n][o.langkah][0]
    const sisa = o.sisa === null ? penuh : o.timer ? Math.max(0, o.sisa - (performance.now() - o.mulai)) : o.sisa
    return ADEGAN[n].slice(0, o.langkah).reduce((a, b) => a + b[0], 0) + penuh - sisa
  }
  const isiGaris = () => {
    if (diam) return
    laju.forEach((a) => a.cancel())
    const arah = lebarAsli() === 390 ? 'scaleY' : 'scaleX'
    laju = [titik[n], kata[n]].map((e) => {
      const a = e.querySelector('.a-garis>i')!.animate([{ transform: `${arah}(0)` }, { transform: `${arah}(1)` }], { duration: lamaAdegan(n), fill: 'both' })
      a.currentTime = lalu()
      if (!layar[n].timer) a.pause()
      return a
    })
  }
  const garis = () => {
    titik.forEach((x, i) => {
      tanda(x, 'data-aktif', i === n)
      tanda(x, 'data-lewat', i < n)
      tanda(kata[i], 'data-lewat', i < n)
    })
    isiGaris()
  }

  const jalan = () => {
    const o = layar[n]
    if (o.timer || jeda || !lihat || diam) return
    tanda(alur, 'data-jalan', true)
    const sisa = o.sisa ?? ADEGAN[n][o.langkah][0]
    o.sisa = sisa
    o.mulai = performance.now()
    o.timer = setTimeout(() => {
      o.timer = 0
      if (o.langkah < ADEGAN[n].length - 1) atur(o, o.langkah + 1)
      else if (!kunci) return pilih(n + 1)
      else {
        atur(o, 0)
        garis()
      }
      jalan()
    }, sisa)
    laju.forEach((a) => {
      const t = lalu()
      if (Math.abs(Number(a.currentTime) - t) > 60) a.currentTime = t
      if (a.playState !== 'running') a.play()
    })
  }
  const henti = () => {
    const o = layar[n]
    laju.forEach((a) => a.pause())
    tanda(alur, 'data-jalan', false)
    if (!o.timer) return
    clearTimeout(o.timer)
    o.timer = 0
    o.sisa = Math.max(60, (o.sisa ?? 0) - (performance.now() - o.mulai))
  }
  function pilih(k: number) {
    henti()
    n = (k + layar.length) % layar.length
    rel.style.transform = `translateX(-${n * 100}%)`
    kata.forEach((x, i) => tanda(x, 'data-aktif', i === n))
    if (!diam) atur(layar[n], 0, true)
    garis()
    jalan()
  }
  const aturJeda = (v: boolean) => {
    jeda = v
    tanda(alur, 'data-jeda', v)
    satu('.f-jeda').setAttribute('aria-label', v ? 'Putar peragaan' : 'Jeda peragaan')
    if (v) henti()
    else jalan()
  }
  const ke = (k: number) => {
    kunci = true
    if (jeda) aturJeda(false)
    pilih(k)
  }

  titik.forEach((x, i) => x.addEventListener('click', () => ke(i), { signal }))
  kata.forEach((x, i) => x.querySelector('.a-pilih')!.addEventListener('click', () => ke(i), { signal }))
  cari('.a-panah').forEach((x, i) => x.addEventListener('click', () => ke(n + (i ? 1 : -1)), { signal }))
  satu('.f-jeda').addEventListener('click', () => aturJeda(!jeda), { signal })
  let awal: [number, number] | null = null
  alur.addEventListener('touchstart', (e) => { awal = [e.touches[0].clientX, e.touches[0].clientY] }, { passive: true, signal })
  alur.addEventListener('touchend', (e) => {
    if (!awal) return
    const x = e.changedTouches[0].clientX - awal[0]
    const y = e.changedTouches[0].clientY - awal[1]
    awal = null
    if (Math.abs(x) > 40 && Math.abs(x) > Math.abs(y) * 1.4) ke(n + (x < 0 ? 1 : -1))
  }, { passive: true, signal })

  ukur()
  const ukuran = new ResizeObserver(ukur)
  ukuran.observe(rel)
  layar.forEach((o) => atur(o, diam ? LANGKAH_DIAM[o.i] : 0, true))
  garis()
  const terlihat = new IntersectionObserver((l) => {
    lihat = l[l.length - 1].isIntersecting
    if (lihat) jalan()
    else henti()
  }, { threshold: 0.5 })
  if (!diam) terlihat.observe(satu('.a-tablet'))

  return () => {
    pemutus.abort()
    ukuran.disconnect()
    terlihat.disconnect()
    henti()
    laju.forEach((a) => a.cancel())
  }
}
