import { useLayoutEffect } from 'react'
import gsap from 'gsap'

/**
 * Elemen ber-atribut data-reveal di dalam `ref` muncul (fade + naik) saat section masuk layar.
 * Memakai IntersectionObserver, jadi jalan juga di dalam layar detail yang punya scroll sendiri.
 */
export default function useReveal(ref, { y = 40, stagger = 0.12, delay = 0 } = {}) {
  useLayoutEffect(() => {
    const root = ref.current
    if (!root) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

    const items = root.querySelectorAll('[data-reveal]')
    gsap.set(items, { opacity: 0, y })

    const io = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return
        gsap.to(items, { opacity: 1, y: 0, duration: 0.9, ease: 'power3.out', stagger, delay })
        io.disconnect()
      },
      { threshold: 0.25 },
    )
    io.observe(root)

    return () => {
      io.disconnect()
      gsap.killTweensOf(items)
      gsap.set(items, { clearProps: 'opacity,transform' })
    }
  }, [ref, y, stagger, delay])
}
