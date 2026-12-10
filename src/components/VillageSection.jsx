import { useRef, useLayoutEffect } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import useIsMobile from '../hooks/useIsMobile'
import styles from './VillageSection.module.css'

gsap.registerPlugin(ScrollTrigger)

const pad = (n) => String(n).padStart(2, '0')

// Awalnya foto besar di tengah layar (lebih besar & di tengah bingkai), kartu belum terlihat.
const START_SCALE = 1.45
const START_SCALE_MOBILE = 1.3
// Jarak (px desain) untuk menggeser pusat foto ke tengah layar
const centerShift = () => {
  if (window.innerWidth <= 899) return 0 // HP: foto sudah selebar layar, tidak perlu digeser
  const w = parseFloat(getComputedStyle(document.documentElement).getPropertyValue('--stage-w')) || 1440
  const photoW = Math.min(1300, Math.max(840, w * 0.55)) // sama dengan lebar .photo di CSS
  return w / 2 - photoW / 2
}

/**
 * Satu "layar" kampung dengan efek scroll:
 *  1. Foto tampil besar di tengah layar (gambar dulu).
 *  2. Layar ditahan sementara saat di-scroll: foto mengecil & bergeser ke samping,
 *     lalu kartu teks muncul.
 * `flip` menukar sisi foto/kartu supaya Perigi dan Siabang berselang-seling.
 */
export default function VillageSection({ village, index, flip, onExplore }) {
  const ref = useRef(null)
  const mobile = useIsMobile()

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      // Di HP, gunakan alur dokumen normal. Pinning satu layar penuh membuat
      // teks panjang dan foto saling berebut ruang serta memperpanjang scroll.
      if (mobile || window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
        gsap.set('[data-hint]', { display: 'none' })
        gsap.set('[data-photo]', { clearProps: 'all' })
        gsap.set('[data-card], [data-reveal]', { clearProps: 'all', autoAlpha: 1, y: 0 })
        return
      }

      const dir = flip ? -1 : 1
      const startScale = mobile ? START_SCALE_MOBILE : START_SCALE
      gsap.set('[data-photo]', { x: dir * centerShift(), scale: startScale, transformOrigin: '50% 100%' })
      gsap.set('[data-card]', { autoAlpha: 0, y: 70 })
      gsap.set('[data-reveal]', { autoAlpha: 0, y: 24 })

      // Sebelum layar ditahan, rumah naik pelan dari bawah: hero terasa menyambung ke halaman ini
      gsap.fromTo(
        '[data-photo]',
        { y: 160 },
        { y: 0, ease: 'none', scrollTrigger: { trigger: ref.current, start: 'top bottom', end: 'top top', scrub: true } },
      )

      gsap
        .timeline({
          defaults: { ease: 'power2.inOut' },
          scrollTrigger: {
            trigger: ref.current,
            start: 'top top',
            end: () => '+=' + Math.round(window.innerHeight * 1.3),
            pin: true,
            scrub: 0.8,
            anticipatePin: 1,
            invalidateOnRefresh: true,
          },
        })
        .to('[data-hint]', { autoAlpha: 0, duration: 0.15 }, 0)
        .fromTo('[data-photo]', { x: () => dir * centerShift(), scale: startScale }, { x: 0, scale: 1, duration: 0.6 }, 0.1)
        .to('[data-card]', { autoAlpha: 1, y: 0, duration: 0.4, ease: 'power3.out' }, 0.5)
        .to('[data-reveal]', { autoAlpha: 1, y: 0, duration: 0.35, stagger: 0.06, ease: 'power3.out' }, 0.62)
    }, ref)
    return () => ctx.revert()
  }, [flip, mobile])

  return (
    <section id={village.id} className="section-clip" ref={ref}>
      <div className={`${styles.stage} ${flip ? styles.flip : ''}`}>
        <div className={styles.frame}>
          <div className={styles.glow} />

          <div className={styles.photo} data-photo>
            <img src={village.photo} alt={`Suasana ${village.tag}`} />
          </div>

          <div className={styles.hint} data-hint>
            <span>{village.tag}</span>
            <i />
            <span>Scroll</span>
          </div>

          <article className={`${styles.card}`} data-card>
            <div className={styles.eyebrow} data-reveal>
              <span className={styles.num}>{pad(index + 1)}</span>
              <i />
              <span>{village.tag}</span>
            </div>

            <h2 className={styles.quote} data-reveal>
              {village.quote}
            </h2>

            <i className={styles.rule} data-reveal />

            <p className={styles.desc} data-reveal>
              {village.description}
            </p>

            <button className={styles.cta} onClick={() => onExplore(village)} data-reveal>
              <span>Jelajahi Lebih</span>
              <svg width="38" height="16" viewBox="0 0 38 16" fill="none" aria-hidden="true">
                <path d="M1 8h35M29 1l7 7-7 7" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </button>
          </article>
        </div>
      </div>
    </section>
  )
}
