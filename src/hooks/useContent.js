import { useEffect, useState } from 'react';
import supabase from '../lib/supabaseClient';
import fallbackContent from '../content';

/**
 * Fetches live content from Supabase; falls back to bundled content when unavailable.
 */
const useContent = () => {
  const [content, setContent] = useState(fallbackContent);
  const [loading, setLoading] = useState(Boolean(supabase));
  const [error, setError] = useState(null);
  const [fromFallback, setFromFallback] = useState(!supabase);

  useEffect(() => {
    if (!supabase) return;

    const fetchData = async () => {
      setLoading(true);
      try {
        const [
          profileRes,
          contactRes,
          statsRes,
          specialtiesRes,
          highlightsRes,
          casesRes,
          researchRes,
          testimonialsRes,
          publicationsRes,
        ] = await Promise.all([
          supabase.from('profile').select('*').limit(1).maybeSingle(),
          supabase.from('contact').select('*').limit(1).maybeSingle(),
          supabase.from('stats').select('*').order('sort_order'),
          supabase.from('specialties').select('*').order('sort_order'),
          supabase.from('highlights').select('*').order('sort_order'),
          supabase.from('cases').select('*').order('sort_order'),
          supabase.from('research').select('*').order('sort_order'),
          supabase.from('testimonials').select('*').order('sort_order'),
          supabase.from('publications').select('*').order('sort_order'),
        ]);

        const anyError =
          profileRes.error ||
          contactRes.error ||
          statsRes.error ||
          specialtiesRes.error ||
          highlightsRes.error ||
          casesRes.error ||
          researchRes.error ||
          testimonialsRes.error ||
          publicationsRes.error;

        if (anyError) throw anyError;

        const profileRow = profileRes.data;
        const contactRow = contactRes.data;

        const normalizeProfile = (row) => {
          const base = row || {};
          const heroFromRow = base.hero_image || base.heroImage;
          const hero =
            (heroFromRow && (heroFromRow.startsWith('http') || heroFromRow.startsWith('/')))
              ? heroFromRow
              : (fallbackContent.profile.heroImage || '/images/hero.jpg');
          const ctaPrimary = base.cta_primary || base.ctaPrimary || fallbackContent.profile.ctaPrimary;
          const ctaSecondary = base.cta_secondary || base.ctaSecondary || fallbackContent.profile.ctaSecondary;
          return {
            ...fallbackContent.profile,
            ...base,
            heroImage: hero,
            ctaPrimary,
            ctaSecondary,
          };
        };

        const normalizeContact = (row) => {
          if (!row) return fallbackContent.contact;
          return {
            ...fallbackContent.contact,
            ...row,
            calendly: row.calendly || fallbackContent.contact.calendly,
            formspree: row.formspree || fallbackContent.contact.formspree,
          };
        };

        const rowsOrFallback = (res, fallback) =>
          res.data && res.data.length > 0 ? res.data : fallback;

        const live = {
          profile: normalizeProfile(profileRow),
          contact: normalizeContact(contactRow),
          stats: rowsOrFallback(statsRes, fallbackContent.stats),
          specialties: rowsOrFallback(specialtiesRes, fallbackContent.specialties),
          highlights: rowsOrFallback(highlightsRes, fallbackContent.highlights),
          cases: rowsOrFallback(casesRes, fallbackContent.cases),
          research: rowsOrFallback(researchRes, fallbackContent.research),
          testimonials: rowsOrFallback(testimonialsRes, fallbackContent.testimonials),
          publications: rowsOrFallback(publicationsRes, fallbackContent.publications),
        };

        setContent(live);
        setFromFallback(false);
      } catch (err) {
        console.error('Supabase content fetch failed; using fallback', err);
        setContent(fallbackContent);
        setFromFallback(true);
        setError(err);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  return { content, loading, error, fromFallback };
};

export default useContent;
