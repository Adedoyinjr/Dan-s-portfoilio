/**
 * Cases presents de-identified case vignettes with approach and outcomes.
 * Cards use concise text to stay compliant while showing clinical thinking.
 */
import styles from './Cases.module.css';

const Cases = ({ cases }) => {
  return (
    <section id="cases" className="section">
      <div className="shell">
        <div className="section-heading">
          <h2>Case highlights</h2>
          <p>Representative, de-identified cases showing technique and follow-through.</p>
        </div>
        <div className={styles.list}>
          {cases.map((item, index) => (
            <article key={item.condition} className={`${styles.card} card`}>
              <div className={styles.badge}>0{index + 1}</div>
              <div className={styles.header}>
                <span className="tag">Condition</span>
                <h3>{item.condition}</h3>
              </div>
              <div className={styles.row}>
                <p className={styles.label}>Approach</p>
                <p>{item.approach}</p>
              </div>
              <div className={styles.row}>
                <p className={styles.label}>Outcome</p>
                <p>{item.outcome}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Cases;
