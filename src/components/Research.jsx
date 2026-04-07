/**
 * Research lists recent research, teaching, and leadership roles in a timeline.
 * Shows credibility and ongoing academic involvement.
 */
import styles from './Research.module.css';

const Research = ({ research }) => {
  return (
    <section id="research" className="section">
      <div className="shell">
        <div className="section-heading">
          <h2>Research & teaching</h2>
          <p>Recent roles, presentations, and teaching that keep practice aligned to evidence.</p>
        </div>
        <div className={styles.timeline}>
          {research.map((item) => (
            <article key={`${item.year}-${item.title}`} className={`${styles.item} card`}>
              <div>
                <div className={styles.dot} aria-hidden />
                <div className={styles.year}>{item.year}</div>
              </div>
              <div>
                <p className={styles.role}>{item.role}</p>
                <h3>{item.title}</h3>
                <p className={styles.venue}>{item.venue}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Research;
