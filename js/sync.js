// Sync across devices through a Supabase project (free tier is plenty).
// Progress is one JSON row per account. Each device merges what it has with what the server has, so
// studying on a phone and a laptop on the same day loses nothing. Secrets (the tutor key) never leave the device.
import { S, replaceState } from './core.js';
import { SUPABASE } from './config.js';

const CKEY = 'supernova-sync';
const cfg = () => { try { return { url: SUPABASE.url, key: SUPABASE.key, ...JSON.parse(localStorage.getItem(CKEY) || '{}') }; } catch (e) { return { ...SUPABASE }; } };
const setCfg = o => localStorage.setItem(CKEY, JSON.stringify({ ...JSON.parse(localStorage.getItem(CKEY) || '{}'), ...o }));
export const syncInfo = () => { const c = cfg(); return { configured: !!(c.url && c.key), signedIn: !!c.refresh, email: c.email || '', last: c.last || 0, error: c.error || '', pending: c.pending || '' }; };
export function configure(url, key) { setCfg({ url: url.trim().replace(/\/+$/, ''), key: key.trim(), error: '' }); }

async function call(path, opt = {}, auth = false) {
  const c = cfg(), headers = { apikey: c.key, 'Content-Type': 'application/json', ...(opt.headers || {}) };
  if (auth) headers.Authorization = 'Bearer ' + await token();
  const r = await fetch(c.url + path, { ...opt, headers });
  const t = await r.text(); let j = null; try { j = t ? JSON.parse(t) : null; } catch (e) {}
  if (!r.ok) throw new Error((j && (j.msg || j.message || j.error_description || j.error)) || `Server said ${r.status}`);
  return j;
}
function keep(j, email) { setCfg({ access: j.access_token, refresh: j.refresh_token, exp: Date.now() + (j.expires_in || 3600) * 1000, user: j.user && j.user.id, email: email || (j.user && j.user.email) || cfg().email, error: '', pending: '' }); }
async function token() {
  const c = cfg();
  if (c.access && c.exp > Date.now() + 60e3) return c.access;
  if (!c.refresh) throw new Error('Not signed in');
  keep(await call('/auth/v1/token?grant_type=refresh_token', { method: 'POST', body: JSON.stringify({ refresh_token: c.refresh }) }));
  return cfg().access;
}
// Sign in with a 6-digit code sent by email (works inside Claude and on any device, no redirect needed).
export async function sendCode(email) { await call('/auth/v1/otp', { method: 'POST', body: JSON.stringify({ email, create_user: true }) }); setCfg({ pending: email }); }
export async function verifyCode(email, code) { keep(await call('/auth/v1/verify', { method: 'POST', body: JSON.stringify({ type: 'email', email, token: code.trim() }) }), email); return syncNow(); }
export function signOut() { const c = cfg(); localStorage.setItem(CKEY, JSON.stringify({ url: c.url, key: c.key })); }

// ---------- merging two copies of progress ----------
const newer = (a, b) => ((a && a.last) || 0) >= ((b && b.last) || 0) ? a : b;
function eachKey(a = {}, b = {}, pick) { const o = {}; new Set([...Object.keys(a), ...Object.keys(b)]).forEach(k => { o[k] = k in a && k in b ? pick(a[k], b[k], k) : (k in a ? a[k] : b[k]); }); return o; }
const maxNum = (a, b) => typeof a === 'number' && typeof b === 'number' ? Math.max(a, b) : (a ?? b);
export function mergeState(local, remote) {
  if (!remote || remote.v !== 2) return local;
  const base = (remote.mod || 0) > (local.mod || 0) ? remote : local;      // settings, courses, goal: the most recent edit wins
  return { ...base,
    settings: { ...base.settings, tutorKey: local.settings && local.settings.tutorKey, tutorModel: local.settings && local.settings.tutorModel },
    lessons: eachKey(local.lessons, remote.lessons, (a, b) => a.passed && b.passed ? (a.passed <= b.passed ? a : b) : a.passed ? a : b.passed ? b : a),
    q: eachKey(local.q, remote.q, newer), drills: eachKey(local.drills, remote.drills, newer),
    log: eachKey(local.log, remote.log, (a, b) => eachKey(a, b, maxNum)), time: eachKey(local.time, remote.time, maxNum),
    journal: eachKey(local.journal, remote.journal, (a, b) => String(a).length >= String(b).length ? a : b),
    levels: { ...remote.levels, ...local.levels }, units: { ...remote.units, ...local.units }, mergedDone: { ...remote.mergedDone, ...local.mergedDone },
    feedback: [...(remote.feedback || []), ...(local.feedback || [])].filter((f, i, all) => all.findIndex(g => JSON.stringify(g) === JSON.stringify(f)) === i),
    cards: [...new Map([...(remote.cards || []), ...(local.cards || [])].map(c => [c.id, c])).values()],
    freezes: Math.max(local.freezes || 0, remote.freezes || 0),
    mod: Math.max(local.mod || 0, remote.mod || 0) };
}
const forServer = s => ({ ...s, settings: { ...s.settings, tutorKey: undefined } });

// ---------- syncing ----------
let busy = false, timer = null, lastSent = '';
export async function syncNow() {
  const c = cfg(); if (!c.url || !c.key || !c.refresh || busy) return false;
  busy = true;
  try {
    await token(); const uid = cfg().user;
    const rows = await call(`/rest/v1/progress?select=state&user_id=eq.${uid}`, {}, true);
    const before = JSON.stringify(S), merged = mergeState(S, rows && rows[0] && rows[0].state);
    const changed = JSON.stringify(merged) !== before;
    if (changed) replaceState(merged);
    const body = JSON.stringify(forServer(merged));
    if (body !== lastSent) {
      await call('/rest/v1/progress', { method: 'POST', headers: { Prefer: 'resolution=merge-duplicates,return=minimal' }, body: JSON.stringify({ user_id: uid, state: JSON.parse(body), updated_at: new Date().toISOString() }) }, true);
      lastSent = body;
    }
    setCfg({ last: Date.now(), error: '' });
    if (changed) dispatchEvent(new Event('sn-synced'));
    return true;
  } catch (e) { setCfg({ error: e.message || 'Sync failed' }); return false; }
  finally { busy = false; }
}
// Sync a few seconds after each change, when the page opens, comes back into view, or the connection returns.
addEventListener('sn-saved', () => { if (busy) return; clearTimeout(timer); timer = setTimeout(syncNow, 6000); });
addEventListener('online', () => syncNow());
document.addEventListener('visibilitychange', () => { if (document.visibilityState === 'visible') syncNow(); });
setTimeout(syncNow, 500);
