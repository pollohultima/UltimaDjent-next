import styles from './Gigs.module.css';

// Server Component — data passed as props from page.jsx
export default function Gigs({ gigs }) {
  const upcoming = gigs.filter((g) => !g.isPast);
  const past     = gigs.filter((g) =>  g.isPast);

  const formatDate = (dateStr) => {
    const d = new Date(dateStr);
    return {
      day:   d.getDate().toString().padStart(2, '0'),
      month: d.toLocaleString('en', { month: 'short' }).toUpperCase(),
      year:  d.getFullYear(),
    };
  };

  const GigRow = ({ gig, isPast }) => {
    const { day, month, year } = formatDate(gig.date);
    return (
      <div className={`${styles.row} ${isPast ? styles.past : styles.upcoming}`}>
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
        <div className={styles.status}>
          <span className={`${styles.badge} ${isPast ? styles.badgePast : styles.badgeUpcoming}`}>
            {isPast ? 'Past' : 'Upcoming'}
          </span>
        </div>
      </div>
    );
  };

  return (
    <section id="gigs" className={styles.gigs}>
      <div className={styles.header}>
        <div className="section-label reveal">Live</div>
        <h2 className="section-title reveal reveal-delay-1">SHOW UP<br />OR MISS OUT</h2>
      </div>

      {upcoming.length > 0 ? (
        <div className={`${styles.list} reveal reveal-delay-2`}>
          {upcoming.map((g) => <GigRow key={g._id} gig={g} isPast={false} />)}
        </div>
      ) : (
        <p className={`${styles.empty} reveal`}>No upcoming shows right now — check back soon.</p>
      )}

      {past.length > 0 && (
        <>
          <div className={`${styles.pastHeader} reveal`}><span>Past Shows</span></div>
          <div className={`${styles.list} ${styles.pastList} reveal`}>
            {past.map((g) => <GigRow key={g._id} gig={g} isPast={true} />)}
          </div>
        </>
      )}
    </section>
  );
}
