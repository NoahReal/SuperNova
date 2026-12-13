// Sync settings for this copy of Supernova. Fill these in once (see docs/SYNC.md) and every device signs in
// to the same progress. The anon key is safe to publish: row-level security lets each account see only its own row.
export const SUPABASE = { url: '', key: '' };

// Premium. Everything listed here is labelled "Premium" across the site. While `locked` is false everyone,
// including you, has full access; set it to true later to lock these behind a plan.
export const PREMIUM = {
  locked: false,
  groups: ['Pre-Course Foundations', 'Professions & Trade Craft', 'Hidden Industry Economics', 'Logistics & Infrastructure', 'Geopolitics, Geography & Law'],
  courses: [],                                   // single course ids, on top of the groups
  features: ['certificates', 'cards', 'weak']    // Premium tools: certificates, your own flashcards, the weak-spots drill
};
