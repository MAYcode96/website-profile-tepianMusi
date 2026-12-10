import { useEffect } from 'react'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { MOBILE_MAX } from './useIsMobile'

const DESIGN_W = 1440
const DESIGN_H = 1058

// Lebar panggung dalam px desain, dipakai juga oleh awan.
export const stageWidth = () => {
  const vw = window.innerWidth
  if (vw <= MOBILE_MAX) return vw
  return Math.max(DESIGN_W, vw / Math.min(vw / DESIGN_W, window.innerHeight / DESIGN_H))
}

// Desktop: desain Figma 1440x1058 diskalakan agar satu layar desain SELALU muat utuh di jendela.
// HP / layar sempit (<= 899px): tanpa skala (1 px desain = 1 px layar) dan tiap komponen memakai
// CSS @media sendiri.
//   --scale   : pengali ukuran (px layar per px desain)
//   --stage-w : lebar jendela dalam satuan px desain
//   --stage-h : tinggi jendela dalam satuan px desain
export default function useStageScale() {
  useEffect(() => {
    let lastW = 0
    const apply = () => {
      const vw = window.innerWidth
      const vh = window.visualViewport?.height || window.innerHeight
      const mobile = vw <= MOBILE_MAX
      // Perbarui juga saat tinggi viewport berubah (mis. orientasi atau toolbar browser).
      if (mobile && vw === lastW && Math.abs(vh - (window.__stageLastH || 0)) < 80) return
      lastW = vw
      window.__stageLastH = vh
      const root = document.documentElement.style
      if (mobile) {
        root.setProperty('--scale', '1')
        root.setProperty('--stage-w', String(vw))
        root.setProperty('--stage-h', String(vh))
      } else {
        const scale = Math.min(vw / DESIGN_W, vh / DESIGN_H)
        root.setProperty('--scale', String(scale))
        root.setProperty('--stage-w', String(Math.max(DESIGN_W, vw / scale)))
        root.setProperty('--stage-h', String(Math.max(DESIGN_H, vh / scale)))
      }
      ScrollTrigger.refresh()
    }
    apply()
    window.addEventListener('resize', apply)
    window.visualViewport?.addEventListener('resize', apply)
    return () => {
      window.removeEventListener('resize', apply)
      window.visualViewport?.removeEventListener('resize', apply)
    }
  }, [])
}
