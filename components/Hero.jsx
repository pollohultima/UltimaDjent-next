import Image from 'next/image';
import styles from './Hero.module.css';

export default function Hero() {
  const songs = ['Monsoon','Snakes And Promises','Annihilation','Blood Sign Prospects','Space Spectre','Defendant'];

    return (
        <section id="hero" className={styles.hero}>

            {/* Background image */}
            <div className={styles.bgWrap}>
                <Image
                    src="/images/FullMeme.jpg"
                    alt="Ultima Band"
                    fill
                    priority
                    className={styles.bg}
                />
                <div className={styles.overlay} />
                <div className={styles.vignette} />
            </div>

            {/* Grid lines on top */}
            <div className={styles.grid} />

            {/* Content */}
            <div className={styles.content}>
                <div className={styles.label}>Djent &middot; Prog Metalcore &middot; Italy</div>
                <h1 className={styles.title}>
                    <Image
                        src="/images/UltimaWhite.png"
                        alt="Ultima"
                        width={380}
                        height={100}
                        priority
                        className={styles.logoGlitch}
                    />
                    <br />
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

            {/* Song ticker at bottom */}
            <div className={styles.ticker}>
                <div className={styles.tickerTrack}>
                    {[...Array(2)].map((_, i) =>
                            songs.map((s) => (
                                <span key={`${i}-${s}`}>
                <span className={styles.tickerItem}>{s}</span>
                <span className={styles.tickerSep}>&#10022;</span>
              </span>
                            ))
                    )}
                </div>
            </div>

        </section>
    );
}
