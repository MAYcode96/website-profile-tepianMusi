import { useRef, useLayoutEffect } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { ampera } from '../assets'
import styles from './Hero.module.css'

gsap.registerPlugin(ScrollTrigger)

export default function Hero() {
  const ref = useRef(null)

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('[data-intro]', {
        y: 40,
        opacity: 0,
        duration: 1.1,
        ease: 'power3.out',
        stagger: 0.15,
        delay: 0.2,
      })

      // Parallax saat scroll: tiap lapisan bergerak dengan kecepatan berbeda, lalu hero memudar ke bawah
      if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
      const tl = gsap.timeline({
        defaults: { ease: 'none' },
        scrollTrigger: { trigger: ref.current, start: 'top top', end: 'bottom top', scrub: 0.6 },
      })
      tl.to('[data-p="title"]', { y: 110, opacity: 0.1, duration: 1 }, 0)
        .to('[data-p="bridge"]', { y: 200, scale: 1.06, transformOrigin: '100% 100%', duration: 1 }, 0)
        .to('[data-stage]', { '--fade': 1, duration: 0.6 }, 0)
    }, ref)
    return () => ctx.revert()
  }, [])

  return (
    <section id="beranda" className="section-clip" ref={ref}>
      <div className={styles.stage} data-stage>
        <div className={styles.tint} />
        <div className={styles.bridge} data-p="bridge">
          <div className={styles.bridgeIn} data-intro>
            <img src={ampera} alt="Jembatan Ampera, Palembang" />
          </div>
        </div>
        <div className={styles.intro} data-p="title">
          <div className={styles.label} data-intro>
            <span>Cerita Tepian sungai</span>
            <i />
          </div>
          <h1 className={styles.title} data-intro>
            A Hidden
            <br />
            Chapter of
            <br />
            Palembang
          </h1>
          <p className={styles.desc} data-intro>
            Cerita kehidupan di tepi Sungai Musi, Palembang.
          </p>
        </div>
      </div>
    </section>
  )
}
