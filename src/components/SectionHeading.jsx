import styles from './SectionHeading.module.css'

/** Judul bagian: nomor aksen + label kecil, judul serif besar, dan satu kalimat pengantar. */
export default function SectionHeading({ num, label, title, text, plain = false }) {
  return (
    <header className={styles.head} {...(plain ? {} : { 'data-reveal': true })}>
      <p className={styles.eyebrow}>
        <span className={styles.num}>{num}</span>
        <i />
        <span>{label}</span>
      </p>
      <h2 className={styles.title}>{title}</h2>
      {text && <p className={styles.text}>{text}</p>}
    </header>
  )
}
