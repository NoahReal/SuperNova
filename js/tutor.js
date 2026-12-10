// AI tutor: grades written answers and re-explains a section.
// Works inside Claude (no key needed) or anywhere with your own Anthropic API key, saved only in this browser.
import { S, save } from './core.js';

async function provider() {
  try { if (window.claude && claude.use) { const s = await claude.use('sample'); if (s) return async p => (await s(p, { modelTier: 'fast' })).text; } } catch (e) {}
  const key = S.settings.tutorKey; if (!key) return null;
  return async prompt => {
    const r = await fetch('https://api.anthropic.com/v1/messages', { method: 'POST', headers: { 'content-type': 'application/json', 'x-api-key': key, 'anthropic-version': '2023-06-01', 'anthropic-dangerous-direct-browser-access': 'true' },
      body: JSON.stringify({ model: S.settings.tutorModel || 'claude-haiku-5-5', max_tokens: 500, messages: [{ role: 'user', content: prompt }] }) });
    if (!r.ok) throw new Error('The tutor could not be reached (' + r.status + '). Check the key in Settings.');
    const j = await r.json(); return j.content.map(c => c.text || '').join('');
  };
}
export async function tutorReady() { return !!(await provider()); }
const lessonText = l => l.sections.map(s => `${s.h}\n${s.p.join('\n')}`).join('\n\n');

// Returns {ok: true|false, feedback}
export async function grade(lesson, question, expected, answer) {
  const ask = await provider(); if (!ask) return null;
  const out = await ask(`You are a fair, encouraging tutor. Using ONLY the lesson below, judge whether the learner's answer gets the main point of the expected answer. Minor wording, spelling or missing detail is fine; a wrong or missing main idea is not.

LESSON: ${lesson.title}
${lessonText(lesson)}

QUESTION: ${question}
EXPECTED: ${expected}
LEARNER: ${answer}

Reply as JSON only: {"ok": true or false, "feedback": "one or two short sentences: what they got right and what is missing"}`);
  try { const j = JSON.parse(out.slice(out.indexOf('{'), out.lastIndexOf('}') + 1)); return { ok: !!j.ok, feedback: String(j.feedback || '') }; } catch (e) { return { ok: null, feedback: out.slice(0, 300) }; }
}
export async function reexplain(lesson, section) {
  const ask = await provider(); if (!ask) return null;
  return ask(`Explain this part of a lesson again in a different way, in under 120 words, with one concrete example. Use only facts from the lesson. Plain words, no headings.

LESSON: ${lesson.title}
${lessonText(lesson)}

PART TO RE-EXPLAIN: ${section.h}
${section.p.join('\n')}`);
}
export function setKey(k, model) { S.settings.tutorKey = k || ''; if (model) S.settings.tutorModel = model; save(); }
