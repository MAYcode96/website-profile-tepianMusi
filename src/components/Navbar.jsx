import { useEffect, useState } from 'react'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { scrollToSection } from '../lib/lenis'
import { emblem } from '../assets'
import styles from './Navbar.module.css'

const LINKS = [
  { id: 'beranda', label: 'Beranda' },
  { id: 'perigi', label: 'Kampung Perigi' },
  { id: 'siabang', label: 'Kampung Siabang' },
]

export default function Navbar() {
  const [active, setActive] = useState('beranda')
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const triggers = LINKS.map(({ id }) =>
      ScrollTrigger.create({
        trigger: `#${id}`,
        start: 'top 50%',
        end: 'bottom 50%',
        onToggle: (self) => self.isActive && setActive(id),
      }),
    )
    return () => triggers.forEach((t) => t.kill())
  }, [])

  return (
    <header className={styles.wrap}>
      <nav className={styles.nav}>
        <button className={styles.brand} onClick={() => scrollToSection('beranda')} aria-label="Ke atas">
          <img src={emblem} alt="" width="26" height="48" className={styles.emblem} />
          <span>
            TEPIAN MUSI
          </span>
        </button>
        <button
          className={`${styles.burger} ${open ? styles.burgerOn : ''}`}
          onClick={() => setOpen((o) => !o)}
          aria-label="Menu"
          aria-expanded={open}
        >
          <span />
          <span />
        </button>
        <ul className={`${styles.links} ${open ? styles.open : ''}`}>
          {LINKS.map(({ id, label }) => (
            <li key={id}>
              <button
                className={`${styles.link} ${active === id ? styles.active : ''}`}
                onClick={() => {
                  setOpen(false)
                  scrollToSection(id)
                }}
              >
                {label}
              </button>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  )
}
