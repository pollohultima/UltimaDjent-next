import styles from './Gigs.module.css'

function formatDate(dateStr) {
  const d = new Date(dateStr)
  return {
    day:   d.toLocaleDateString('en', { day:   '2-digit' }),
    month: d.toLocaleDateString('en', { month: 'short'  }).toUpperCase(),
    year:  d.toLocaleDateString('en', { year:  'numeric'}),
  }
}

export default function Gigs({ gigs }) {
  const upcoming = gigs.filter(g => !g.isPast)
  const past     = gigs.filter(g =>  g.isPast)

  return (
    <section id="gigs" className={styles.section}>
      <div className={styles.header}>
        <div className="section-label reveal">Live</div>
        <h2 className="section-title reveal reveal-delay-1">SHOW UP<br />OR MISS OUT</h2>
      </div>

      {upcoming.length > 0 ? (
        <div className={`${styles.list} reveal reveal-delay-2`}>
          {upcoming.map((gig) => {
            const { day, month, year } = formatDate(gig.date)
            return (
              <div key={gig._id} className={`${styles.row} ${styles.upcoming}`}>
                <div className={styles.date}>
                  <span className={styles.day}>{day}</span>
                  <span className={styles.month}>{month}</span>
                  <span className={styles.year}>{year}</span>
                </div>
                <div className={styles.info}>
                  <span className={styles.venue}>{gig.venue}</span>
                  <span className={styles.location}>{gig.city} — {gig.country}</span>
                  {gig.supportBands?.length > 0 && (
                    <span className={styles.support}>w/ {gig.supportBands.join(', ')}</span>
                  )}
                </div>
                <span className={`${styles.badge} ${styles.badgeUpcoming}`}>Upcoming</span>
              </div>
            )
          })}
        </div>
      ) : (
        <p className={`${styles.empty} reveal`}>No upcoming shows right now — check back soon.</p>
      )}

      {past.length > 0 && (
        <>
          <div className={`${styles.pastHeader} reveal`}><span>Past Shows</span></div>
          <div className={`${styles.list} ${styles.pastList} reveal`}>
            {past.map((gig) => {
              const { day, month, year } = formatDate(gig.date)
              return (
                <div key={gig._id} className={`${styles.row} ${styles.past}`}>
                  <div className={styles.date}>
                    <span className={styles.day}>{day}</span>
                    <span className={styles.month}>{month}</span>
                    <span className={styles.year}>{year}</span>
                  </div>
                  <div className={styles.info}>
                    <span className={styles.venue}>{gig.venue}</span>
                    <span className={styles.location}>{gig.city} — {gig.country}</span>
                    {gig.supportBands?.length > 0 && (
                      <span className={styles.support}>w/ {gig.supportBands.join(', ')}</span>
                    )}
                  </div>
                  <span className={`${styles.badge} ${styles.badgePast}`}>Past</span>
                </div>
              )
            })}
          </div>
        </>
      )}
    </section>
  )
}
