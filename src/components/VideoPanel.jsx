import { useRef } from 'react'
import useReveal from '../hooks/useReveal'
import SectionHeading from './SectionHeading'
import styles from './VideoPanel.module.css'

/** Layar video dokumenter, bagian pertama halaman detail. */
export default function VideoPanel({ src, poster, delay = 0 }) {
  const ref = useRef(null)
  useReveal(ref, { stagger: 0.15, delay })

  return (
    <section id="d-video" className={styles.section} ref={ref}>
      <div className={`stage ${styles.stage}`}>
        <div className={styles.inner}>
          <div data-px="-0.08">
            <SectionHeading num="01" label="Dokumenter" title="Kampung dalam Gerak" />
          </div>

          <div className={styles.screen} data-reveal>
            {src ? (
              <video src={src} poster={poster || undefined} controls playsInline preload="metadata" />
            ) : (
              <div className={styles.play} aria-hidden="true">
                <svg width="30" height="34" viewBox="0 0 30 34" fill="currentColor">
                  <path d="M3 3.2v27.6a1.6 1.6 0 0 0 2.4 1.4l23-13.8a1.6 1.6 0 0 0 0-2.8L5.4 1.8A1.6 1.6 0 0 0 3 3.2Z" />
                </svg>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}
