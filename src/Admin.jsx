import { useEffect, useMemo, useState } from 'react';
import supabase from './lib/supabaseClient';
import useContent from './hooks/useContent';

const REQUIRED_KEYS = ['profile', 'contact', 'stats', 'specialties', 'highlights', 'cases', 'research', 'testimonials', 'publications'];

const Admin = () => {
  const { content, loading: contentLoading } = useContent();
  const [session, setSession] = useState(null);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [jsonText, setJsonText] = useState('');
  const [status, setStatus] = useState('');
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    const init = async () => {
      if (!supabase) return;
      const { data } = await supabase.auth.getSession();
      setSession(data?.session ?? null);
    };
    init();
  }, []);

  useEffect(() => {
    if (content) {
      setJsonText(JSON.stringify(content, null, 2));
    }
  }, [content]);

  const missingEnv = useMemo(() => !supabase, []);

  const handleSignIn = async (e) => {
    e.preventDefault();
    if (!supabase) return;
    setStatus('Signing in...');
    const { data, error } = await supabase.auth.signInWithPassword({ email, password });
    if (error) {
      setStatus(`Sign in failed: ${error.message}`);
    } else {
      setSession(data.session);
      setStatus('Signed in');
    }
  };

  const handleSignOut = async () => {
    if (!supabase) return;
    await supabase.auth.signOut();
    setSession(null);
    setStatus('Signed out');
  };

  const validatePayload = (obj) => {
    if (!obj || typeof obj !== 'object') throw new Error('JSON must be an object');
    const missing = REQUIRED_KEYS.filter((k) => !(k in obj));
    if (missing.length) throw new Error(`Missing keys: ${missing.join(', ')}`);
    return obj;
  };

  const replaceTable = async (table, rows) => {
    await supabase.from(table).delete().neq('id', -1);
    if (rows.length) {
      await supabase.from(table).insert(rows);
    }
  };

  const handleSave = async () => {
    if (!supabase) return;
    setSaving(true);
    setStatus('Saving...');
    try {
      const parsed = validatePayload(JSON.parse(jsonText));
      const { profile, contact, stats, specialties, highlights, cases, research, testimonials, publications } = parsed;

      const prepWithOrder = (arr) => arr.map((item, index) => ({ sort_order: index + 1, ...item }));

      const profileDb = {
        id: 1,
        ...profile,
        hero_image: profile.heroImage ?? profile.hero_image ?? '/images/hero.jpg',
        cta_primary: profile.ctaPrimary ?? profile.cta_primary,
        cta_secondary: profile.ctaSecondary ?? profile.cta_secondary,
      };
      delete profileDb.heroImage;
      delete profileDb.ctaPrimary;
      delete profileDb.ctaSecondary;

      const contactDb = {
        id: 1,
        ...contact,
      };

      await Promise.all([
        supabase.from('profile').upsert(profileDb),
        supabase.from('contact').upsert(contactDb),
        replaceTable('stats', prepWithOrder(stats)),
        replaceTable('specialties', prepWithOrder(specialties)),
        replaceTable('highlights', prepWithOrder(highlights)),
        replaceTable('cases', prepWithOrder(cases)),
        replaceTable('research', prepWithOrder(research)),
        replaceTable('testimonials', prepWithOrder(testimonials)),
        replaceTable('publications', prepWithOrder(publications)),
      ]);

      setStatus('Saved to Supabase.');
    } catch (err) {
      console.error(err);
      setStatus(`Save failed: ${err.message}`);
    } finally {
      setSaving(false);
    }
  };

  if (missingEnv) {
    return (
      <main className="shell section">
        <h1>Admin setup needed</h1>
        <p>Add <code>VITE_SUPABASE_URL</code> and <code>VITE_SUPABASE_ANON_KEY</code> to <code>.env.local</code>, then restart dev server.</p>
      </main>
    );
  }

  return (
    <main className="shell section" style={{ display: 'grid', gap: '1rem' }}>
      <h1>Content Admin</h1>
      <p>Edit the JSON below to update all sections. Save pushes to Supabase; public site reads live data.</p>

      {!session ? (
        <form onSubmit={handleSignIn} style={{ display: 'grid', gap: '0.75rem', maxWidth: 420 }}>
          <label>
            Email
            <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} required />
          </label>
          <label>
            Password
            <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} required />
          </label>
          <button type="submit" className="btn-primary" disabled={saving}>
            Sign in
          </button>
        </form>
      ) : (
        <div style={{ display: 'flex', gap: '0.75rem', alignItems: 'center' }}>
          <span>Signed in as {session.user.email}</span>
          <button className="btn-ghost" onClick={handleSignOut}>
            Sign out
          </button>
        </div>
      )}

      <label style={{ display: 'grid', gap: '0.5rem' }}>
        Content JSON
        <textarea
          rows={24}
          value={jsonText}
          onChange={(e) => setJsonText(e.target.value)}
          style={{ width: '100%', fontFamily: 'monospace', fontSize: '0.95rem' }}
        />
      </label>

      <div style={{ display: 'flex', gap: '0.75rem' }}>
        <button className="btn-primary" onClick={handleSave} disabled={saving || !session}>
          {saving ? 'Saving…' : 'Save to Supabase'}
        </button>
        <button className="btn-ghost" onClick={() => setJsonText(JSON.stringify(content, null, 2))} disabled={contentLoading}>
          Reload from Supabase
        </button>
      </div>

      {status && <p style={{ color: status.startsWith('Save failed') ? '#b91c1c' : '#2563eb' }}>{status}</p>}
    </main>
  );
};

export default Admin;
