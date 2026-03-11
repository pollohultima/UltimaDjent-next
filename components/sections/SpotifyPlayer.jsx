import styles from './SpotifyPlayer.module.css'

export default function SpotifyPlayer() {
  return (
    <section id="music" className={styles.section}>
      <div className="section-label reveal">Music</div>
      <h2 className="section-title reveal reveal-delay-1">TAKE A LISTEN</h2>
      <div className={`${styles.player} reveal reveal-delay-2`}>
        <iframe
          src="https://open.spotify.com/embed/artist/16covOFVavN0LYXTOcu86z?utm_source=generator"
          width="100%" height="352" frameBorder="0"
          allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture"
          loading="lazy"
          style={{ borderRadius: '4px' }}
        />
      </div>
    </section>
  )
}
