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

// Admin sign-in. Only a SHA-256 hash of the passcode is stored here, never the passcode itself.
// To change it, run:  python3 tools/admin_passcode.py "your new passcode"   and paste the hash it prints.
// This keeps casual visitors out of admin mode; it is not real security (the site has no server, and
// nothing private sits behind it). Real accounts will come with sync.
export const ADMIN = { hash: '06cf0e2f8a65b42e6a810cc7590c8a6f7181f4403b3f2a86c43db9f71ab239ed' };
