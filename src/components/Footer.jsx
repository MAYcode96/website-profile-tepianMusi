import { scrollToSection } from '../lib/lenis'
import { emblem } from '../assets'
import styles from './Footer.module.css'

const LINKS = [
  { id: 'beranda', label: 'Beranda' },
  { id: 'perigi', label: 'Kampung Perigi' },
  { id: 'siabang', label: 'Kampung Siabang' },
]

/**
 * Tanpa props: footer halaman utama. Di halaman detail, `links` ([{label, onClick}]) dan `onTop`
 * mengganti tujuan menu dan tombol "Kembali ke atas" supaya menggulir di dalam detail.
 */
export default function Footer({ links, onTop }) {
  const items = links || LINKS.map(({ id, label }) => ({ label, onClick: () => scrollToSection(id) }))
  const toTop = onTop || (() => scrollToSection('beranda'))
  return (
    <footer className={styles.footer}>
      <div className={styles.inner}>
        <div className={styles.top}>
          <div className={styles.brand}>
            <img src={emblem} alt="" width="34" height="62" />
            <div>
              <strong>
                  TEPIAN MUSI
              </strong>
              <p>Cerita kehidupan di tepi Sungai Musi, Palembang.</p>
            </div>
          </div>

          <nav className={styles.col} aria-label="Jelajahi">
            <h4>Jelajahi</h4>
            <ul>
              {items.map(({ label, onClick }) => (
                <li key={label}>
                  <button onClick={onClick}>{label}</button>
                </li>
              ))}
            </ul>
          </nav>

          <div className={styles.col}>
            <h4>Kontak</h4>
            <ul>
              <li>Palembang, Sumatera Selatan</li>
              <li>halo@kampungperigi.id</li>
              <li>+62 000 0000 0000</li>
            </ul>
          </div>
        </div>

        <div className={styles.bottom}>
          <span>© {new Date().getFullYear()} Kampung Perigi. Palembang Heritage Journal.</span>
          <button onClick={toTop}>Kembali ke atas ↑</button>
        </div>
      </div>
    </footer>
  )
}
