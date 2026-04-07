/**
 * NavBar renders the sticky top navigation with anchor links and quick CTAs.
 * It keeps the portfolio single-page experience organized for rapid scanning.
 */
import { useState } from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faBars, faXmark } from '@fortawesome/free-solid-svg-icons';
import styles from './NavBar.module.css';

const NavBar = ({ profile, onBook }) => {
  const [open, setOpen] = useState(false);

  const toggleMenu = () => setOpen((prev) => !prev);
  const closeMenu = () => setOpen(false);

  return (
    <header className={styles.nav}>
      <div className="shell">
        <div className={styles.inner}>
          <div className={styles.brand}>
            <div className={styles.dot} aria-hidden />
            <div>
              <strong>{profile.name}</strong>
              <div className={styles.role}>{profile.title}</div>
            </div>
          </div>
          <button
            className={styles.menuButton}
            aria-label={open ? 'Close menu' : 'Open menu'}
            aria-expanded={open}
            onClick={toggleMenu}
          >
            <FontAwesomeIcon icon={open ? faXmark : faBars} />
          </button>

          <nav aria-label="Primary">
            <ul className={`${styles.links} ${open ? styles.open : ''}`}>
              <li>
                <a href="#about" onClick={closeMenu}>
                  About
                </a>
              </li>
              <li>
                <a href="#focus" onClick={closeMenu}>
                  Clinical focus
                </a>
              </li>
              <li>
                <a href="#cases" onClick={closeMenu}>
                  Case highlights
                </a>
              </li>
              <li>
                <a href="#research" onClick={closeMenu}>
                  Research
                </a>
              </li>
              <li>
                <a href="#contact" onClick={closeMenu}>
                  Contact
                </a>
              </li>
            </ul>
          </nav>
          <div className={styles.actions}>
            <button className={styles.ghost} type="button" onClick={onBook}>
              Schedule
            </button>
            <a className={styles.primary} href={profile.ctaPrimary}>
              Email
            </a>
          </div>
        </div>
      </div>
    </header>
  );
};

export default NavBar;
