import Lenis from 'lenis'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

let lenis = null

export function initLenis() {
  if (lenis) return lenis
  lenis = new Lenis({
    lerp: 0.1,
    smoothWheel: true,
    // Biarkan gestur sentuh native agar scroll HP tidak terasa tertahan.
    syncTouch: false,
    smoothTouch: false,
  })
  lenis.on('scroll', ScrollTrigger.update)
  gsap.ticker.add((time) => lenis.raf(time * 1000))
  gsap.ticker.lagSmoothing(0)
  return lenis
}

export function getLenis() {
  return lenis
}

export function scrollToSection(id) {
  const el = document.getElementById(id)
  if (!el) return
  // Section yang ditahan (pin) berpindah posisi saat di-scroll, jadi tujuan diambil dari awal pin-nya
  const pinned = ScrollTrigger.getAll().find((t) => t.trigger === el && t.pin)
  if (lenis) lenis.scrollTo(pinned ? pinned.start : el, { duration: 1.4 })
  else if (pinned) window.scrollTo({ top: pinned.start, behavior: 'smooth' })
  else el.scrollIntoView({ behavior: 'smooth' })
}
