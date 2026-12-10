import { useLayoutEffect } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

/**
 * Parallax untuk semua elemen ber-atribut data-speed di dalam `ref`.
 * data-speed > 0  : bergerak lebih lambat dari scroll (terasa jauh)
 * data-speed < 0  : bergerak lebih cepat (terasa dekat)
 * Pergeseran 0 saat section tepat di tengah layar, sehingga posisi sesuai desain.
 */
export default function useParallax(ref, { range = 220 } = {}) {
  useLayoutEffect(() => {
    const root = ref.current
    if (!root) return
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (reduce) return

    const ctx = gsap.context(() => {
      root.querySelectorAll('[data-speed]').forEach((el) => {
        const speed = parseFloat(el.dataset.speed || '0')
        gsap.fromTo(
          el,
          { y: -speed * range },
          {
            y: speed * range,
            ease: 'none',
            scrollTrigger: {
              trigger: root,
              start: 'top bottom',
              end: 'bottom top',
              scrub: true,
            },
          },
        )
      })
    }, root)

    return () => ctx.revert()
  }, [ref, range])
}
