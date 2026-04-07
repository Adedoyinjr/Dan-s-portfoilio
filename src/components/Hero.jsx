/**
 * Hero introduces the clinician with credentials, location, and quick CTAs.
 * It pairs primary copy with a portrait to establish trust immediately.
 */
import styles from './Hero.module.css';

const Hero = ({ profile, stats, onBook }) => {
  return (
    <section id="about" className={`${styles.hero} section`}>
      <div className="shell">
        <div className={styles.grid}>
          <div className={styles.copy}>
            <div className="pill">Neurobehavioral Medicine</div>
            <h1>
              {profile.name}{' '}
              <span className={styles.credential}>{profile.credentials}</span>
            </h1>
            <p className={styles.title}>{profile.title}</p>
            <p className={styles.headline}>{profile.headline}</p>
            <div className={styles.meta}>
              <span className="tag">{profile.location}</span>
              <span className={styles.separator} aria-hidden />
              <span className="tag">Clinic + Telehealth</span>
            </div>
            <div className={styles.actions}>
              <button className={`${styles.primary} btn-primary`} type="button" onClick={onBook}>
                Book a collaboration
              </button>
              <a className={styles.secondary} href="#research">
                View research & teaching
              </a>
            </div>
            <div className={styles.statsBar} aria-label="Key stats">
              {stats.map((item) => (
                <div key={item.label} className={styles.stat}>
                  <div className={styles.statValue}>{item.value}</div>
                  <div className={styles.statLabel}>{item.label}</div>
                </div>
              ))}
            </div>
          </div>
          <figure className={styles.portrait}>
            <img src={profile.heroImage} alt="Portrait of Dr. Daniel" />
            <figcaption>
              Board-certified • Fellow, American College of Cardiology
            </figcaption>
          </figure>
        </div>
      </div>
    </section>
  );
};

export default Hero;


