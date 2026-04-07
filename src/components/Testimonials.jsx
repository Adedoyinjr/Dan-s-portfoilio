/**
 * Testimonials provides social proof while staying HIPAA-safe with anonymized roles.
 */
import styles from './Testimonials.module.css';

const Testimonials = ({ testimonials }) => {
  return (
    <section id="testimonials" className="section">
      <div className="shell">
        <div className="section-heading">
          <h2>What patients and partners say</h2>
          <p>Short, anonymized statements that focus on clarity, empathy, and outcomes.</p>
        </div>
        <div className={styles.grid}>
          {testimonials.map((item, index) => (
            <article key={item.role} className={`${styles.card} card`}>
              <p className={styles.quote}>&ldquo;{item.quote}&rdquo;</p>
              <p className={styles.role}>{item.role}</p>
              <div className={styles.index}>0{index + 1}</div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
