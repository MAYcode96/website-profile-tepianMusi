import { useRef } from 'react'
import useReveal from '../hooks/useReveal'
import styles from './AboutPanel.module.css'

function Page({ page, id, index, flip, eyebrow }) {
  const ref = useRef(null)
  useReveal(ref, { stagger: 0.12 })
  const [lead, ...rest] = page.paragraphs

  return (
    <section id={id} className={styles.section} ref={ref}>
      <div className={`stage ${styles.stage}`}>
        <div className={`${styles.page} ${flip ? styles.flip : ''}`}>
          {/* Pembungkus untuk parallax; gambar tampil utuh (tidak dipotong) mengikuti rasio aslinya */}
          <div className={styles.photoWrap} data-px="0.12">
            <figure className={`${styles.photo} ${page.image ? '' : styles.empty}`} data-reveal>
              {page.image ? <img src={page.image} alt={page.title} /> : <span className={styles.ph}>Foto kampung</span>}
            </figure>
          </div>

          <div className={styles.text} data-px="-0.08">
            <p className={styles.eyebrow} data-reveal>
              <span className={styles.num}>{String(index + 2).padStart(2, '0')}</span>
              <i />
              <span>{eyebrow}</span>
            </p>
            <h2 data-reveal>{page.title}</h2>
            <i className={styles.rule} data-reveal />
            <p className={styles.lead} data-reveal>
              {lead}
            </p>
            {rest.map((p, i) => (
              <p key={i} className={styles.body} data-reveal>
                {p}
              </p>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

/**
 * Bagian "Tentang": tiap isi `about` jadi satu halaman (foto + teks), sisi foto berselang-seling.
 * Satu halaman bisa memuat teks panjang (paragraf pertama sebagai pembuka, sisanya padat).
 */
export default function AboutPanel({ about, eyebrow }) {
  return about.map((page, i) => (
    <Page key={i} page={page} id={i === 0 ? 'd-tentang' : `d-tentang-${i + 1}`} index={i} flip={i % 2 === 1} eyebrow={eyebrow} />
  ))
}
