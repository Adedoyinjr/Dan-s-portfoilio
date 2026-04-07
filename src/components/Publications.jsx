/**
 * Publications lists selected papers to support credibility and invite deeper reading.
 */
import styles from './Publications.module.css';

const Publications = ({ publications }) => {
  return (
    <section id="publications" className="section">
      <div className="shell">
        <div className="section-heading">
          <h2>Selected publications</h2>
          <p>Representative peer-reviewed work; full CV available on request.</p>
        </div>
        <ul className={styles.list}>
          {publications.map((item) => (
            <li key={item.title} className={`${styles.item} card`}>
              <div className={styles.dot} aria-hidden />
              <div>
                <h3>{item.title}</h3>
                <p>{item.venue}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
};

export default Publications;
