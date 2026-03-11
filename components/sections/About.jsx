import Image from 'next/image'
import styles from './About.module.css'

const stats = [
  { num: '2016', label: 'Founded'   },
  { num: '30K+', label: 'Views'     },
  { num: '3+',   label: 'Countries' },
]

export default function About() {
  return (
    <section id="about" className={styles.about}>
      <div className={styles.watermark}>ULTIMA</div>

      <div className={styles.grid}>
        <div className={`${styles.imageWrap} reveal`}>
          <Image src="/images/ULTIMA2025.jpg" alt="Ultima Band" fill
            className={styles.img} style={{ objectFit: 'cover' }} />
          <span className={`${styles.bracket} ${styles.tl}`} />
          <span className={`${styles.bracket} ${styles.tr}`} />
          <span className={`${styles.bracket} ${styles.bl}`} />
          <span className={`${styles.bracket} ${styles.br}`} />
        </div>

        <div className={styles.text}>
          <div className="section-label reveal">The Band</div>
          <h2 className="section-title reveal reveal-delay-1">BORN FROM<br />RIFFS &amp;<br />PIXELS</h2>

          <div className="reveal reveal-delay-2">
            <p><strong>Ultima</strong> was born from two obsessions: heavy riffs and videogames.</p>
            <p>Founded in <strong>2019</strong>, the band grew into a full five-piece djent force.</p>
            <p>The debut album <strong>&ldquo;Bloom The Ego&rdquo;</strong> is now on every platform.</p>
            <p>FFO: <strong>Periphery, Monuments, Volumes, Tesseract.</strong></p>
          </div>

          {/*<div className={`${styles.stats} reveal reveal-delay-3`}>*/}
          {/*  {stats.map(({ num, label }) => (*/}
          {/*    <div key={label} className={styles.statBox}>*/}
          {/*      <span className={styles.statNum}>{num}</span>*/}
          {/*      <span className={styles.statLabel}>{label}</span>*/}
          {/*    </div>*/}
          {/*  ))}*/}
          {/*</div>*/}
        </div>
      </div>
    </section>
  )
}
