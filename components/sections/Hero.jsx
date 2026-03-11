import Image from 'next/image'
import styles from './Hero.module.css'

const songs = ['Bloom The Ego', "I Won't Hide", 'Four Mornings', 'Inadequate', 'Malasomni', 'Iconoclasm']

export default function Hero() {
  return (
    <section id="hero" className={styles.hero}>
      <div className={styles.grid} />
      <div className={styles.glow} />

      {/* Left: text */}
      <div className={styles.content}>
        <div className={styles.label}>Djent · Prog Metal · Italy</div>
        <h1 className={styles.title}>
          <span className={styles.glitch}>ULTIMA</span><br />
          DJENT.
        </h1>
        <p className={styles.sub}>
          Heavy riffs meet videogame aesthetics. Djenty grooves,
          massive breakdowns, and synth chaos from Northern Italy.
          New album <strong>&ldquo;Bloom The Ego&rdquo;</strong> — out now on all platforms.
        </p>
        <div className={styles.actions}>
          <a href="#shop"  className="btn-primary">Get Merch</a>
          <a href="#about" className="btn-outline">Our Story</a>
        </div>
      </div>

      {/* Right: band photo */}
      <div className={styles.imageWrap}>
        <div className={styles.brackets}>
          <span className={`${styles.bracket} ${styles.tl}`} />
          <span className={`${styles.bracket} ${styles.tr}`} />
          <span className={`${styles.bracket} ${styles.bl}`} />
          <span className={`${styles.bracket} ${styles.br}`} />
        </div>
        <Image
          src="/images/FullBand.jpg"
          alt="Ultima Band"
          fill
          className={styles.img}
          style={{ objectFit: 'cover', objectPosition: 'center 30%' }}
          priority
        />
        <div className={styles.overlay} />
      </div>

      {/* Song ticker */}
      <div className={styles.ticker}>
        <div className={styles.tickerTrack}>
          {[...songs, ...songs].map((s, i) => (
            <span key={i}>
              <span className={styles.tickerItem}>{s}</span>
              <span className={styles.tickerSep}>✦</span>
            </span>
          ))}
        </div>
      </div>
    </section>
  )
}
