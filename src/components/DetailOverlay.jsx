import { useRef, useState, useLayoutEffect, useEffect, useCallback } from 'react'
import gsap from 'gsap'
import { getLenis } from '../lib/lenis'
import { cloud, emblem } from '../assets'
import AboutPanel from './AboutPanel'
import Gallery from './Gallery'
import VideoPanel from './VideoPanel'
import Footer from './Footer'
import GlobalClouds from './GlobalClouds'
import styles from './DetailOverlay.module.css'

const VEIL_CLOUDS = [
  { left: '-10vw', top: '-5vh', w: '70vw', side: -1 },
  { left: '40vw', top: '10vh', w: '75vw', side: 1 },
  { left: '-5vw', top: '45vh', w: '80vw', side: -1 },
  { left: '35vw', top: '55vh', w: '70vw', side: 1 },
]

export default function DetailOverlay({ village, onClose }) {
  const root = useRef(null)
  const scroller = useRef(null)
  const veilBg = useRef(null)
  const bg = useRef(null)
  const closing = useRef(false)
  const [active, setActive] = useState(0)
  const [menu, setMenu] = useState(false)

  // Transisi masuk: awan menyapu layar, konten detail muncul di tengah-tengahnya
  useLayoutEffect(() => {
    const lenis = getLenis()
    lenis?.stop()

    const ctx = gsap.context(() => {
      const clouds = gsap.utils.toArray('[data-veil]')
      gsap.set([scroller.current, bg.current], { autoAlpha: 0 })
      gsap
        .timeline()
        .fromTo(veilBg.current, { opacity: 0 }, { opacity: 1, duration: 0.8, ease: 'power2.inOut' })
        .fromTo(
          clouds,
          { opacity: 0, scale: 0.6, xPercent: (i) => VEIL_CLOUDS[i].side * 60 },
          { opacity: 1, scale: 1.3, xPercent: 0, duration: 0.9, ease: 'power2.inOut', stagger: 0.07 },
          0,
        )
        .set([scroller.current, bg.current], { autoAlpha: 1 })
        .to(clouds, { opacity: 0, scale: 2, duration: 0.9, ease: 'power2.in', stagger: 0.05 })
        .to(veilBg.current, { opacity: 0, duration: 0.6, ease: 'power1.out' }, '<0.2')
    }, root)

    return () => {
      ctx.revert()
      lenis?.start()
    }
  }, [])

  // Transisi keluar: awan menutup lagi, lalu kembali ke halaman utama
  const close = useCallback(() => {
    if (closing.current) return
    closing.current = true
    const clouds = gsap.utils.toArray('[data-veil]', root.current)
    gsap
      .timeline({ onComplete: onClose })
      .to(veilBg.current, { opacity: 1, duration: 0.6, ease: 'power2.inOut' })
      .fromTo(
        clouds,
        { opacity: 0, scale: 2 },
        { opacity: 1, scale: 1.3, duration: 0.7, ease: 'power2.out', stagger: 0.05 },
        0,
      )
      .set([scroller.current, bg.current], { autoAlpha: 0 })
  }, [onClose])

  // Parallax: elemen ber-atribut data-px bergeser sedikit berbeda dari kecepatan scroll.
  // data-px = kecepatan (+ tertinggal, - lebih cepat), data-px-scale = pembesaran agar tepi tidak terlihat.
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const sc = scroller.current
    const tick = () => {
      const scale = parseFloat(getComputedStyle(document.documentElement).getPropertyValue('--scale')) || 1
      const mid = sc.getBoundingClientRect().top + sc.clientHeight / 2
      sc.querySelectorAll('[data-px]').forEach((el) => {
        const r = el.parentElement.getBoundingClientRect()
        const delta = r.top + r.height / 2 - mid
        const y = (-delta * parseFloat(el.dataset.px)) / scale
        const s = el.dataset.pxScale
        el.style.transform = `translate3d(0, ${y.toFixed(1)}px, 0)${s ? ` scale(${s})` : ''}`
      })
    }
    gsap.ticker.add(tick)
    return () => gsap.ticker.remove(tick)
  }, [])

  useEffect(() => {
    const onKey = (e) => e.key === 'Escape' && close()
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [close])

  const { detail } = village
  const items = [
    { id: 'd-video', label: 'Dokumenter' },
    { id: 'd-tentang', label: 'Tentang' },
    { id: 'd-galeri', label: 'Galeri' },
  ]

  // Menu aktif mengikuti bagian yang sedang berada di sekitar tengah layar
  useEffect(() => {
    const sc = scroller.current
    const onScroll = () => {
      const line = sc.getBoundingClientRect().top + sc.clientHeight * 0.4
      let cur = 0
      items.forEach((it, i) => {
        const el = sc.querySelector(`#${it.id}`)
        if (el && el.getBoundingClientRect().top <= line) cur = i
      })
      setActive(cur)
    }
    sc.addEventListener('scroll', onScroll, { passive: true })
    onScroll()
    return () => sc.removeEventListener('scroll', onScroll)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [village])

  const goTo = (id) => {
    const sc = scroller.current
    const el = sc.querySelector(`#${id}`)
    setMenu(false)
    if (!el) return
    const top = sc.scrollTop + el.getBoundingClientRect().top - sc.getBoundingClientRect().top
    sc.scrollTo({ top, behavior: 'smooth' })
  }

  return (
    <div className={styles.root} ref={root} role="dialog" aria-modal="true" aria-label={`Detail ${village.tag}`}>
      <div className={styles.bg} ref={bg}>
        <GlobalClouds scrollerRef={scroller} />
      </div>
      <div className={styles.scroller} ref={scroller} data-lenis-prevent>
        <header className={styles.bar}>
          <div className={styles.brand}>
            <img src={emblem} alt="" width="26" height="48" />
            <span>
              TEPIAN
              <br />
              MUSI
            </span>
          </div>
          <nav className={`${styles.links} ${menu ? styles.menuOpen : ''}`} aria-label="Bagian detail">
            {items.map((it, i) => (
              <button
                key={it.id}
                className={`${styles.link} ${i === active ? styles.on : ''}`}
                onClick={() => goTo(it.id)}
              >
                {it.label}
              </button>
            ))}
          </nav>
          <div className={styles.right}>
            <button className={styles.back} onClick={close} aria-label="Kembali ke halaman utama">
              <span className={styles.arrow}>←</span>
              <span className={styles.backText}> Kembali</span>
            </button>
            <button
              className={`${styles.burger} ${menu ? styles.burgerOn : ''}`}
              onClick={() => setMenu((m) => !m)}
              aria-label="Menu"
              aria-expanded={menu}
            >
              <span />
              <span />
            </button>
          </div>
        </header>

        <VideoPanel src={detail.video} poster={detail.poster} delay={1.1} />
        <AboutPanel about={detail.about} eyebrow={village.tag} />
        <Gallery photos={detail.gallery} />
        <Footer
          links={items.map((it) => ({ label: it.label, onClick: () => goTo(it.id) }))}
          onTop={() => scroller.current.scrollTo({ top: 0, behavior: 'smooth' })}
        />
      </div>

      <div className={styles.veil} aria-hidden="true">
        <div className={styles.veilBg} ref={veilBg} />
        {VEIL_CLOUDS.map((c, i) => (
          <img
            key={i}
            data-veil
            src={cloud}
            alt=""
            style={{ left: c.left, top: c.top, width: c.w, transform: c.side > 0 ? 'scaleX(-1)' : undefined }}
          />
        ))}
      </div>
    </div>
  )
}
