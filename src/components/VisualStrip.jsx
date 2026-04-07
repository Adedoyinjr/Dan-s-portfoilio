/**
 * VisualStrip shows a curated set of hero-supporting images to add visual richness.
 * Uses external, license-free URLs to avoid bundling large assets.
 */
import styles from './VisualStrip.module.css';

const images = [
  {
    src: 'https://images.unsplash.com/photo-1506126613408-eca07ce68773?auto=format&fit=crop&w=900&q=80',
    alt: 'Calm consultation setting',
  },
  {
    src: 'https://images.unsplash.com/photo-1524504388940-b1c1722653e1?auto=format&fit=crop&w=900&q=80',
    alt: 'Portrait of a professional clinician',
  },
  {
    src: 'https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?auto=format&fit=crop&w=900&q=80',
    alt: 'Comfortable patient room',
  },
];

const VisualStrip = () => {
  return (
    <section className={`${styles.strip} section`} aria-label="Visual highlights">
      <div className="shell">
        <div className={styles.grid}>
          {images.map((img) => (
            <figure key={img.src} className={styles.card}>
              <img src={img.src} alt={img.alt} loading="lazy" />
              <figcaption>{img.alt}</figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
};

export default VisualStrip;
