import styles from './Footer.module.css'

const socials = [
  { label: 'Instagram', href: 'https://www.instagram.com/ultimadjent/' },
  { label: 'Facebook',  href: 'https://www.facebook.com/ultimadjent' },
  { label: 'YouTube',   href: 'https://www.youtube.com/channel/UCsiOmfBAclPbw7PUoNDWdpw' },
  { label: 'Spotify',   href: 'https://open.spotify.com/artist/16covOFVavN0LYXTOcu86z' },
]

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={styles.inner}>
        <div className={styles.brand}>
          <span className={styles.logo}>ULTIMA</span>
          <p>Djent · Prog Metal from Northern Italy.<br />Playing loud since 2016.</p>
        </div>

        <div className={styles.col}>
          <h4>Navigate</h4>
          <ul>
            <li><a href="#hero">Home</a></li>
            <li><a href="#about">About</a></li>
            <li><a href="#shop">Shop</a></li>
            <li><a href="#gigs">Shows</a></li>
          </ul>
        </div>

        <div className={styles.col}>
          <h4>Follow</h4>
          <div className={styles.socials}>
            {socials.map(({ label, href }) => (
              <a key={label} href={href} target="_blank" rel="noopener noreferrer" className={styles.socialBtn}>
                {label}
              </a>
            ))}
          </div>
        </div>
      </div>

      <div className={styles.bottom}>
        <p>© 2025 ULTIMA CORP. ALL RIGHTS RESERVED.</p>
        <p className={styles.tag}>DJENT.IT</p>
      </div>
    </footer>
  )
}
