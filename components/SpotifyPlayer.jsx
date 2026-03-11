import styles from './SpotifyPlayer.module.css';

export default function SpotifyPlayer() {
    return (
        <section className={styles.spotify}>
            <div className={styles.inner}>
                <div className="section-label reveal">Listen</div>
                <h2 className="section-title reveal reveal-delay-1">TAKE A LISTEN<br />TO OUR SHIT</h2>
                <iframe
                    className={`${styles.iframe} reveal reveal-delay-2`}
                    src="https://open.spotify.com/embed/artist/16covOFVavN0LYXTOcu86z?utm_source=generator&theme=0"
                    width="100%"
                    height="352"
                    frameBorder="0"
                    allowFullScreen
                    allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture"
                    loading="lazy"
                />
            </div>
        </section>
    );
}