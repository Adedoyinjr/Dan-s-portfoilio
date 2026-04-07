import styles from './BookingFab.module.css';

const BookingFab = ({ onBook }) => {
  return (
    <button className={styles.fab} onClick={onBook} aria-label="Book a collaboration">
      Book
    </button>
  );
};

export default BookingFab;
