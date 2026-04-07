/**
 * Footer reiterates credentials and provides quick links for compliance and socials.
 */
import styles from './Footer.module.css';

const Footer = ({ profile }) => {
  return (
    <footer className={styles.footer}>
      <div className="shell">
        <div className={styles.grid}>
          <div>
            <p className={styles.name}>
              {profile.name} — {profile.credentials}
            </p>
            <p className={styles.meta}>
              Board-certified | Fellow, American College of Cardiology | Boston, MA
            </p>
          </div>
          <div className={styles.links}>
            <a href={profile.ctaPrimary}>Email</a>
            <a href={profile.ctaSecondary}>Schedule</a>
            <a href="#contact">Privacy</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
