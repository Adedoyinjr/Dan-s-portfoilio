/**
 * Focus groups specialties and highlight initiatives to show clinical strengths.
 * It combines concise copy with outcome metrics for credibility.
 */
import { TbBrain, TbActivity, TbMoodSmile, TbClock } from 'react-icons/tb';
import styles from './Focus.module.css';

const iconMap = {
  TbBrain: <TbBrain />,
  TbActivity: <TbActivity />,
  TbMoodSmile: <TbMoodSmile />,
  TbClock: <TbClock />,
};

const Focus = ({ specialties, highlights }) => {
  return (
    <section id="focus" className="section">
      <div className="shell">
        <div className="section-heading">
          <h2>Clinical focus</h2>
          <p>
            Programs centered on safety, speed, and patient dignity—supported by outcomes and collaborative
            workflows.
          </p>
        </div>

        <div className={styles.grid}>
          <div className={styles.specialties}>
            {specialties.map((item) => (
              <article key={item.title} className={`${styles.card} card`}>
                <div className={styles.icon}>{iconMap[item.icon] ?? <TbHeart />}</div>
                <div>
                  <h3>{item.title}</h3>
                  <p>{item.copy}</p>
                </div>
              </article>
            ))}
          </div>

          <div className={styles.highlights}>
            <h3>Program highlights</h3>
            <ul>
              {highlights.map((item) => (
                <li key={item.title} className="card">
                  <div>
                    <p className={styles.meta}>{item.metric}</p>
                    <h4>{item.title}</h4>
                    <p>{item.detail}</p>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Focus;
