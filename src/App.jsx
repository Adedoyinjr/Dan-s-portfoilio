/**
 * App orchestrates the one-page portfolio layout using shared content data.
 * Keeps sections in a clear sequence: intro → focus → cases → research → social proof → contact.
 */
import { useState } from 'react';
import NavBar from './components/NavBar';
import Hero from './components/Hero';
import Focus from './components/Focus';
import Cases from './components/Cases';
import Research from './components/Research';
import Testimonials from './components/Testimonials';
import Publications from './components/Publications';
import Contact from './components/Contact';
import Footer from './components/Footer';
import useContent from './hooks/useContent';
import Admin from './Admin';
import VisualStrip from './components/VisualStrip';
import ScrollTopButton from './components/ScrollTopButton';
import BookingModal from './components/BookingModal';
import BookingFab from './components/BookingFab';

const App = () => {
  const isAdminRoute = window.location.pathname.startsWith('/admin');
  const [showBooking, setShowBooking] = useState(false);
  const { content, loading, fromFallback } = useContent();

  if (isAdminRoute) {
    return <Admin />;
  }

  if (loading) {
    return (
      <main className="shell section">
        <p>Loading content…</p>
      </main>
    );
  }

  const { profile, stats, specialties, highlights, cases, research, testimonials, publications, contact } =
    content;

  return (
    <div className="page">
      {fromFallback && (
        <div style={{ textAlign: 'center', padding: '0.5rem', background: '#fff4de', color: '#92400e' }}>
          Using bundled content (Supabase not configured). Add environment keys to load live data.
        </div>
      )}
      <NavBar profile={profile} onBook={() => setShowBooking(true)} />
      <main>
        <Hero profile={profile} stats={stats} onBook={() => setShowBooking(true)} />
        <VisualStrip />
        <Focus specialties={specialties} highlights={highlights} />
        <Cases cases={cases} />
        <Research research={research} />
        <Testimonials testimonials={testimonials} />
        <Publications publications={publications} />
        <Contact contact={contact} />
      </main>
      <Footer profile={profile} />
      <ScrollTopButton />
      <BookingFab onBook={() => setShowBooking(true)} />
      {showBooking && <BookingModal contact={contact} onClose={() => setShowBooking(false)} />}
    </div>
  );
};

export default App;

