import { useState } from 'react';
import styles from './BookingModal.module.css';

const BookingModal = ({ contact, onClose }) => {
  const [message, setMessage] = useState('');
  const [email, setEmail] = useState('');
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [status, setStatus] = useState('');
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    setStatus('Sending...');
    try {
      const formData = new FormData();
      formData.append('name', name);
      formData.append('email', email);
      formData.append('phone', phone);
      formData.append('message', message);
      formData.append('_subject', 'Collaboration request from portfolio');
      const res = await fetch(contact.formspree, {
        method: 'POST',
        headers: { Accept: 'application/json' },
        body: formData,
      });
      if (!res.ok) throw new Error('Network error');
      setStatus('Sent! You’ll get a reply shortly.');
      setName('');
      setEmail('');
      setPhone('');
      setMessage('');
    } catch (err) {
      setStatus('Could not send. Please try again or use email/Calendly.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className={styles.overlay} role="dialog" aria-modal="true">
      <div className={styles.modal}>
        <header className={styles.header}>
          <div>
            <p className={styles.kicker}>Collaborate</p>
            <h3>Share your project and contact</h3>
          </div>
          <button className={styles.close} onClick={onClose} aria-label="Close">
            ✕
          </button>
        </header>

        <div className={styles.options}>
          <a
            className={styles.option}
            href={`mailto:${contact.email}?subject=Collaboration%20request&body=Hi%20Dr.%20Simon,%0D%0A%0D%0AI'm%20interested%20in%20a%20collaboration.%20Here%20are%20the%20details:%0D%0AName:%20${encodeURIComponent(
              name || '',
            )}%0D%0APhone/WhatsApp:%20${encodeURIComponent(phone || '')}%0D%0ADetails:%20${encodeURIComponent(
              message || '',
            )}%0D%0A%0D%0AThank%20you!`}
            rel="noreferrer"
          >
            <div className={styles.badge}>Direct email</div>
            <h4>Email Dr. Simon</h4>
            <p>Opens your email app with a prefilled collaboration note.</p>
          </a>
        </div>

        <form className={styles.form} onSubmit={handleSubmit}>
          <div className={styles.row}>
            <label>
              Name
              <input value={name} onChange={(e) => setName(e.target.value)} required />
            </label>
            <label>
              Email
              <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} required />
            </label>
          </div>
          <div className={styles.row}>
            <label>
              Phone / WhatsApp
              <input
                type="tel"
                placeholder="+234..."
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                required
              />
            </label>
            <label>
              Best time to reach you (optional)
              <input
                placeholder="e.g., Tue/Thu mornings, WAT"
                value={''}
                readOnly
                style={{ background: '#f8fafc', cursor: 'not-allowed' }}
              />
            </label>
          </div>
          <label>
            Notes (no PHI)
            <textarea
              rows={4}
              placeholder="Share goals, concerns, or a brief case summary."
              value={message}
              onChange={(e) => setMessage(e.target.value)}
            />
          </label>
          <button className="btn-primary" type="submit" disabled={submitting}>
            {submitting ? 'Sending…' : 'Send request'}
          </button>
          {status && <p className={styles.status}>{status}</p>}
        </form>
      </div>
    </div>
  );
};

export default BookingModal;
