/**
 * Contact provides low-friction ways to reach the clinician: email, phone, form, and Calendly.
 * Form posts to Formspree (update with production ID when ready).
 */
import styles from './Contact.module.css';

const Contact = ({ contact }) => {
  return (
    <section id="contact" className="section">
      <div className="shell">
        <div className="section-heading">
          <h2>Contact & scheduling</h2>
          <p>Secure, HIPAA-safe communication options; no patient identifiers in the form, please.</p>
        </div>
        <div className={styles.grid}>
          <div className={`${styles.card} card`}>
            <h3>Direct</h3>
            <p className={styles.meta}>Email</p>
            <a className={styles.link} href={`mailto:${contact.email}`}>
              {contact.email}
            </a>
            <p className={styles.meta}>Phone</p>
            <a className={styles.link} href={`tel:${contact.phone}`}>
              {contact.phone}
            </a>
            <p className={styles.meta}>Location</p>
            <p>{contact.location}</p>
            <a className={styles.calendly} href={contact.calendly}>
              Open Calendly
            </a>
          </div>

          <form
            className={`${styles.card} card`}
            action={contact.formspree}
            method="POST"
          >
            <h3>Send a note</h3>
            <label>
              Full name
              <input name="name" type="text" required />
            </label>
            <label>
              Email
              <input name="email" type="email" required />
            </label>
            <label>
              Message (no PHI)
              <textarea name="message" rows="4" placeholder="Share goals, availability, or a short question." />
            </label>
            <button type="submit">Submit securely</button>
          </form>
        </div>
      </div>
    </section>
  );
};

export default Contact;
