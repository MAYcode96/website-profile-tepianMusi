import { useRef, useLayoutEffect } from 'react'
import gsap from 'gsap'
import { cloud } from '../assets'
import useIsMobile from '../hooks/useIsMobile'
import { stageWidth } from '../hooks/useStageScale'
import styles from './GlobalClouds.module.css'

// ---- Atur gerak awan di sini ----
// Scroll ke BAWAH -> awan ke KANAN. Scroll ke ATAS -> awan ke KIRI.
const SCROLL_FACTOR = 0.2 // seberapa jauh awan bergerak mengikuti scroll (0 = tidak bereaksi)
const MAX_PUSH = 700 // batas kecepatan dorongan scroll (px desain per detik)
const EASE = 5 // makin besar, awan makin cepat mengikuti/berhenti; makin kecil makin meluncur
// Gerak pelan saat tidak ada scroll (biar awan tidak diam). Isi 0 kalau mau diam.
const DRIFT_DIRECTION = 1 // 1 = ke kanan, -1 = ke kiri
const DRIFT_SPEED = 8 // px desain per detik

// Tiga awan (px desain 1440x1058). Hanya tiga, dipakai bersama oleh Beranda, Perigi, dan Siabang.
// `fromRight` = jarak sisi kiri awan dari tepi KANAN layar saat awal, supaya susunan awal
// (satu awan di atas, dua awan besar di belakang jembatan Ampera) tetap sama di layar selebar apa pun.
const CLOUDS = [
  { fromRight: 985, y: 95, w: 395, h: 215, opacity: 0.95, rotate: 0 },
  { fromRight: 970, y: 360, w: 600, h: 326, opacity: 0.9, rotate: 0 },
  { fromRight: 605, y: 245, w: 640, h: 348, opacity: 0.95, rotate: 0 },
]

// Formasi awan tiap halaman, dibaca dari desain Figma (px desain di panggung 1440 x ~1000).
// Urutan awan = [A kecil, B besar-kiri, C besar-kanan] seperti CLOUDS di atas.
// { x, y, w }: kiri-atas dan lebar awan. Awan di separuh kanan menempel ke tepi KANAN layar
// (jaraknya dari tepi kanan dipertahankan), sisanya ke tepi kiri, jadi aman di layar selebar apa pun.
// null = tetap di posisi hero.
const PERIGI = [{ x: 988, y: 100, w: 403 }, { x: 154, y: 238, w: 589 }, { x: -31, y: 110, w: 481 }]
const HOME = [
  null, // Beranda: awan di belakang jembatan (CLOUDS)
  PERIGI, // Kampung Perigi: dua awan di kiri (atas dan di belakang atap), satu di kanan atas
  [{ x: 988, y: 100, w: 403 }, { x: 10, y: 168, w: 630 }, { x: 815, y: 765, w: 415 }], // Kampung Siabang: awan besar di kiri, satu turun ke kanan bawah
]
// Halaman detail: Dokumenter (video), Tentang, Galeri. Dari Figma: formasi Video, About, Galeri.
const DETAIL = [
  [{ x: 914, y: 100, w: 613 }, { x: -156, y: 425, w: 897 }, { x: -339, y: 150, w: 732 }], // Dokumenter
  [{ x: 1019, y: 292, w: 403 }, { x: 185, y: 430, w: 589 }, { x: 0, y: 302, w: 481 }], // Tentang
  [{ x: 875, y: 52, w: 471 }, { x: 275, y: 495, w: 689 }, { x: 245, y: 149, w: 562 }], // Galeri
]
const FORMATION_EASE = 3 // makin besar, awan makin cepat menyusul formasi baru

const smooth = (t) => t * t * (3 - 2 * t)
const clamp01 = (v) => Math.max(0, Math.min(1, v))

// Posisi "halaman" saat ini (0 sampai 2): halaman utama = Beranda/Perigi/Siabang,
// detail = Dokumenter/Tentang/Galeri. Naik saat halaman berikutnya masuk dari bawah layar.
function pageProgress(detail) {
  const vh = window.innerHeight
  const top = (id) => document.getElementById(id)?.getBoundingClientRect().top ?? vh
  const [a, b] = detail ? ['d-tentang', 'd-galeri'] : ['perigi', 'siabang']
  return clamp01(1 - top(a) / vh) + clamp01(1 - top(b) / vh)
}

/** `scrollerRef`: kalau diisi, awan bereaksi ke scroll elemen itu (dipakai di halaman detail), bukan ke window. */
export default function GlobalClouds({ scrollerRef }) {
  const layer = useRef(null)
  const mobile = useIsMobile()
  const k = mobile ? 0.5 : 1 // di HP awan dikecilkan
  const clouds = CLOUDS.map((c) => ({ ...c, fromRight: c.fromRight * k, y: c.y * k, w: c.w * k, h: c.h * k }))

  useLayoutEffect(() => {
    const els = gsap.utils.toArray('[data-cloud]', layer.current)
    const pos = clouds.map((c) => stageWidth() - c.fromRight)
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches

    els.forEach((el, i) => gsap.set(el, { x: pos[i], rotation: clouds[i].rotate }))
    if (reduce) return

    const getY = () => (scrollerRef?.current ? scrollerRef.current.scrollTop : window.scrollY)
    let lastY = getY()
    const forms = scrollerRef ? DETAIL : HOME
    const off = clouds.map(() => ({ x: 0, y: 0, s: 1 })) // formasi saat ini (menyusul pelan)
    // Posisi awan menurut satu formasi, sebagai selisih dari posisi hero: { x, y, s }
    const formTarget = (form, i, sw) => {
      if (!form) return { x: 0, y: 0, s: 1 }
      const e = form[i]
      const c = clouds[i]
      const right = e.x + e.w / 2 > 720
      const tx = right ? sw - (1440 - e.x - e.w) * k - e.w * k : e.x * k
      return { x: tx - (sw - c.fromRight), y: e.y * k - c.y, s: (e.w * k) / c.w }
    }
    let push = 0 // dorongan dari scroll (px/detik), positif = ke kanan
    const tick = (_time, deltaTime) => {
      const dt = Math.min(deltaTime, 100) / 1000
      if (dt <= 0) return
      const y = getY()
      const scrollSpeed = (y - lastY) / dt // positif = scroll ke bawah
      lastY = y

      // Dorongan dilunakkan: awan mulai bergerak halus dan meluncur pelan saat scroll berhenti
      const target = Math.max(-MAX_PUSH, Math.min(MAX_PUSH, scrollSpeed * SCROLL_FACTOR))
      push += (target - push) * Math.min(1, dt * EASE)

      const move = (DRIFT_DIRECTION * DRIFT_SPEED + push) * dt
      const sw = stageWidth()
      // Formasi halaman: campur dua formasi bertetangga sesuai posisi scroll
      const p = pageProgress(!!scrollerRef)
      const a = Math.min(1, Math.floor(p))
      const t = smooth(p - a)
      const ease = Math.min(1, dt * FORMATION_EASE)
      els.forEach((el, i) => {
        const from = formTarget(forms[a], i, sw)
        const to = formTarget(forms[a + 1], i, sw)
        off[i].x += (from.x + (to.x - from.x) * t - off[i].x) * ease
        off[i].y += (from.y + (to.y - from.y) * t - off[i].y) * ease
        off[i].s += (from.s + (to.s - from.s) * t - off[i].s) * ease

        // Keluar dari tepi kanan -> muncul lagi dari kiri (dan sebaliknya)
        pos[i] = gsap.utils.wrap(-clouds[i].w - 40, sw + 40, pos[i] + move)
        // Hasil akhir juga dibungkus, jadi awan yang tergeser formasi melewati tepi muncul lagi dari sisi lain
        const x = gsap.utils.wrap(-clouds[i].w - 40, sw + 40, pos[i] + off[i].x)
        gsap.set(el, { x, y: off[i].y, scale: off[i].s, transformOrigin: '0 0' })
      })
    }
    gsap.ticker.add(tick)
    return () => gsap.ticker.remove(tick)
  }, [mobile])

  return (
    <div className={styles.layer} ref={layer} aria-hidden="true">
      {clouds.map((c, i) => (
        <img
          key={i}
          data-cloud
          src={cloud}
          alt=""
          style={{ top: c.y, width: c.w, height: c.h, opacity: c.opacity }}
        />
      ))}
    </div>
  )
}
