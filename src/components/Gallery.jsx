import { useRef, useState, useEffect } from 'react'
import gsap from 'gsap'
import useReveal from '../hooks/useReveal'
import useIsMobile from '../hooks/useIsMobile'
import SectionHeading from './SectionHeading'
import styles from './Gallery.module.css'

const pad = (n) => String(n).padStart(2, '0')

// Bentuk kartu dibuat tidak seragam: ukuran, kemiringan, dan tinggi berbeda-beda (berulang tiap 5 foto).
// w, h = px desain; r = derajat kemiringan; y = turun dari atas barisan.
const SHAPES = [
  { w: 270, h: 350, r: -5, y: 30 },
  { w: 320, h: 400, r: 3, y: 100 },
  { w: 250, h: 330, r: -2, y: 0 },
  { w: 290, h: 370, r: 5, y: 80 },
  { w: 260, h: 340, r: -4, y: 40 },
]
const GAP = 36
const DRIFT = 14 // px/detik, mengalir pelan ke kanan
const SCROLL_FACTOR = 0.5
const MAX_PUSH = 420
const EASE = 5

/**
 * Kartu foto mengalir pelan seperti awan (ke kanan saat scroll turun, ke kiri saat scroll naik).
 * Kursor diarahkan ke foto: aliran berhenti, foto menegak, dan penjelasannya muncul.
 * Di layar sentuh, ketuk foto untuk membuka/menutup penjelasan.
 */
export default function Gallery({ photos }) {
  const ref = useRef(null)
  const track = useRef(null)
  const paused = useRef(false)
  const [open, setOpen] = useState(null) // foto yang penjelasannya dibuka lewat ketukan
  const mobile = useIsMobile()
  const m = mobile ? 0.7 : 1 // skala ukuran kartu
  useReveal(ref, { stagger: 0.1 })

  useEffect(() => {
    paused.current = open !== null
  }, [open])

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const scroller = ref.current.closest('[data-lenis-prevent]') || window
    const getTop = () => (scroller === window ? window.scrollY : scroller.scrollTop)
    const setW = photos.reduce((sum, _, i) => sum + Math.round(SHAPES[i % SHAPES.length].w * m) + GAP * m, 0)
    let x = -setW
    let last = getTop()
    let push = 0
    let flow = 1 // 1 = mengalir, 0 = berhenti (saat kursor di atas foto)

    const tick = (_, dtMs) => {
      const dt = Math.min(dtMs, 64) / 1000
      const top = getTop()
      const vel = dt ? (top - last) / dt : 0 // + = scroll turun
      last = top
      const target = Math.max(-MAX_PUSH, Math.min(MAX_PUSH, vel * SCROLL_FACTOR))
      push += (target - push) * Math.min(1, EASE * dt)
      flow += ((paused.current ? 0 : 1) - flow) * Math.min(1, 6 * dt)
      x += (DRIFT + push) * flow * dt
      x = ((((x + setW) % setW) + setW) % setW) - setW // tetap di rentang [-setW, 0)
      track.current.style.transform = `translate3d(${x}px,0,0)`
    }
    gsap.ticker.add(tick)
    return () => gsap.ticker.remove(tick)
  }, [photos, m])

  // Barisan diulang 3x supaya putarannya tak terputus
  const loop = [0, 1, 2].flatMap((c) => photos.map((p, i) => ({ ...p, i, key: `${c}-${i}` })))

  return (
    <section id="d-galeri" className={styles.section} ref={ref}>
      <div className={`stage ${styles.stage}`}>
        <div className={styles.head} data-px="-0.08">
          <SectionHeading num="03" label="Galeri" title="Potret Keseharian" />
        </div>

        <div className={styles.viewport} data-reveal>
          <div className={styles.track} ref={track} style={{ gap: GAP * m }}>
            {loop.map(({ src, title, caption, i, key }) => {
              const s = SHAPES[i % SHAPES.length]
              const isOpen = open === key
              return (
                <figure
                  key={key}
                  className={`${styles.card} ${isOpen ? styles.open : ''}`}
                  style={{ width: s.w * m, height: s.h * m, marginTop: s.y * m, '--r': `${s.r}deg` }}
                  tabIndex={0}
                  onMouseEnter={() => (paused.current = true)}
                  onMouseLeave={() => (paused.current = open !== null)}
                  onFocus={() => (paused.current = true)}
                  onBlur={() => (paused.current = open !== null)}
                  onClick={() => setOpen(isOpen ? null : key)}
                >
                  {src && <img src={src} alt={title} draggable="false" />}
                  <span className={styles.num}>{pad(i + 1)}</span>
                  <figcaption className={styles.cap}>
                    <strong>{title}</strong>
                    <span>{caption}</span>
                  </figcaption>
                </figure>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}
