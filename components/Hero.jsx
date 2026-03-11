import Image from 'next/image';
import styles from './Hero.module.css';

// This is a Server Component (no 'use client') — renders on server, zero JS sent
// Think of it like a pure Blazor component with no @code interactivity
export default function Hero() {
  const songs = ['Monsoon','Snakes And Promises','Annihilation','Blood Sign Prospects','Space Spectre','Defendant'];

  return (
    <section id="hero" className={styles.hero}>
      <div className={styles.grid} />
      <div className={styles.glow} />

      <div className={styles.content}>
        <div className={styles.label}>Djent · Prog Metal · Italy</div>
        <h1 className={styles.title}>
          <span className={styles.glitch}>ULTIMA</span><br />
        </h1>
        <p className={styles.sub}>
          Heavy riffs meet videogame aesthetics. Djenty grooves,
          massive breakdowns, and synth chaos from Northern Italy.
        </p>
        <div className={styles.actions}>
          <a href="#shop"  className="btn-primary">Get Merch</a>
          <a href="#about" className="btn-outline">Our Story</a>
        </div>
      </div>

      <div className={styles.imageWrap}>
        <div className={styles.brackets}>
          <span className={`${styles.bracket} ${styles.tl}`} />
          <span className={`${styles.bracket} ${styles.tr}`} />
          <span className={`${styles.bracket} ${styles.bl}`} />
          <span className={`${styles.bracket} ${styles.br}`} />
        </div>
        {/* Next.js Image component — auto-optimises, lazy loads, correct sizing */}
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

      <div className={styles.ticker}>
        <div className={styles.tickerTrack}>
          {[...Array(2)].map((_, i) =>
            songs.map((s) => (
              <span key={`${i}-${s}`}>
                <span className={styles.tickerItem}>{s}</span>
                <span className={styles.tickerSep}>✦</span>
              </span>
            ))
          )}
        </div>
      </div>
    </section>
  );
}
