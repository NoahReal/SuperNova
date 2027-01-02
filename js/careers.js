// Careers: an honest picture of a job, and one path to it through the site's lessons, coding practice and real projects.
import { S, save, getJSON, passed } from './core.js';
import { labDone } from './lab.js';
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const money = n => '$' + n.toFixed(2);
// "course/lesson" is one lesson; "course#unit" is every lesson in a unit
const expand = (refs, course) => refs.flatMap(r => { const [cid, u] = r.split('#'); if (u) { const c = course(cid); return c ? c.lessons.filter(l => l.unit === u).map(l => ({ cid, l })) : []; }
  const [a, b] = r.split('/'), c = course(a), l = c && c.lessons.find(x => x.id === b); return l ? [{ cid: a, l }] : []; });
const mine = id => { S.careers = S.careers || {}; return S.careers[id] = S.careers[id] || { steps: {}, ready: {} }; };
const stepDone = k => Object.values(S.careers || {}).some(c => c.steps[k]);
function look(c, course) {
  const me = (S.careers || {})[c.id] || { steps: {}, ready: {} };
  const stages = c.stages.map(s => { const ls = expand(s.lessons, course), done = ls.filter(x => passed(x.cid, x.l.id)).length, pr = s.project, pn = pr ? pr.steps.filter((_, i) => stepDone(pr.id + i)).length : 0;
    return { ...s, ls, done, pn, all: ls.length > 0 && done === ls.length && (!pr || pn === pr.steps.length), missing: s.lessons.filter(r => r.includes('#') && !expand([r], course).length).length }; });
  const all = stages.flatMap(s => s.ls), total = all.length + stages.reduce((n, s) => n + (s.project ? s.project.steps.length : 0), 0), got = stages.reduce((n, s) => n + s.done + s.pn, 0);
  const next = all.find(x => !passed(x.cid, x.l.id));
  return { me, stages, total, got, pct: total ? Math.round(got / total * 100) : 0, next, lessons: all.length, labs: all.filter(x => x.l.lab).length, projects: stages.filter(s => s.project).length };
}
// lessons on the path you have started are always open, even when their own course would still have them locked
export async function onPath(cid, lid, course) { const c = S.career && (await getCareers()).find(x => x.id === S.career); return !!c && c.stages.some(s => expand(s.lessons, course).some(x => x.cid === cid && x.l.id === lid)); }
export const getCareers = () => getJSON('data/careers.json').catch(() => []);
export async function careerCard(course) {   // on Today, for anyone who has started a path
  const id = S.career; if (!id) return ''; const c = (await getCareers()).find(x => x.id === id); if (!c) return ''; const k = look(c, course);
  return `<a class="ecta" href="${k.next ? `#/c/${k.next.cid}/${k.next.l.id}` : `#/careers/${c.id}`}"><span><b>${esc(c.title)}: ${k.next ? esc(k.next.l.title) : 'every lesson passed'}</b><small>${k.pct}% of your path done. ${k.next ? 'This is your next step.' : 'Finish your projects to complete it.'}</small></span></a>`;
}
export async function careersView(page, course, id) {
  const all = await getCareers(), c = all.find(x => x.id === id);
  if (!c) return page('courses', `<section class="libhero"><h1>Careers</h1><p class="lead">Pick a job and see what it is really like, what it pays and every step to learn it.</p><p>A career is only here if it needs no licence, you can learn it fully online, and employers can judge it by work you show them. That makes these paths possible from home. It does not make a job certain.</p></section>
    <div class="cargrid">${all.map(x => { const k = look(x, course); return `<a class="carcard" href="#/careers/${x.id}"><h2>${esc(x.title)}</h2><p>${esc(x.line)}</p><p class="muted">${k.lessons} lessons${k.labs ? `, ${k.labs} coding exercise${k.labs > 1 ? 's' : ''}` : ''}, ${k.projects} projects${k.got ? ` · ${k.pct}% done` : ''}</p></a>`; }).join('')}</div>
    <p class="muted">Projects and lessons shared between careers count for each of them.</p>`);
  const k = look(c, course), on = S.career === c.id, p = c.pay, max = Math.max(...p.rows.map(r => r[3])) * 1.05, x = v => (v / max * 100).toFixed(1);
  const openAt = k.stages.findIndex(s => !s.all);
  page('courses', `<article class="career"><nav class="lcrumb" aria-label="Where you are"><a href="#/careers">Careers</a></nav>
   <header class="carhead"><h1>${esc(c.title)}</h1><p class="lead">${esc(c.line)}</p>
    <p class="carcount">${k.lessons} lessons${k.labs ? `, ${k.labs} coding exercise${k.labs > 1 ? 's' : ''}` : ''} and ${k.projects} projects, in order.</p>
    ${on || k.got ? `<div class="bar"><div style="width:${k.pct}%"></div></div><p class="muted">${k.pct}% done</p>` : ''}
    <p>${k.next ? `<a class="btn big" id="cargo" href="#/c/${k.next.cid}/${k.next.l.id}">${k.got ? 'Continue' : 'Start'}: ${esc(k.next.l.title)}</a>` : ''} <a class="btn ghost" href="#/code">Open the code pad</a></p></header>
   <section class="carcols"><div><h2>What the days are like</h2><ul class="plain">${c.day.map(d => `<li>${esc(d)}</li>`).join('')}</ul></div>
    <div><h2>What it pays in Canada</h2><p>${p.median ? `The national median is <b>${money(p.median)}</b> ${p.unit}. Half earn more, half earn less.` : `The middle line is the median ${p.unit}: half earn more, half earn less.`}</p>
     <div class="paybars">${p.rows.map(([n, lo, md, hi]) => `<div class="payrow"><b>${esc(n)}</b><div class="paytrack" role="img" aria-label="${esc(n)}: low ${money(lo)}, median ${money(md)}, high ${money(hi)} ${p.unit}"><i style="left:${x(lo)}%;width:${x(hi - lo)}%"></i><em style="left:${x(md)}%"></em></div><small>${money(lo)} low, <b>${money(md)}</b> median, ${money(hi)} high</small></div>`).join('')}</div>
     <p class="muted srcline"><a href="${esc(p.url)}" target="_blank" rel="noopener">${esc(p.source)}</a></p></div></section>
   <section class="cartruth"><h2>Know this before you start</h2><div>${c.truth.map(([h, t, sn, su]) => `<div><h3>${esc(h)}</h3><p>${esc(t)}${su ? ` <a href="${esc(su)}" target="_blank" rel="noopener">${esc(sn)}</a>` : ''}</p></div>`).join('')}</div></section>
   <section><h2>The tools, and how many developers use them</h2><div class="usebars">${c.tools.rows.map(([n, v]) => `<div><span>${esc(n)}</span><div><i style="width:${v}%"></i></div><b>${Math.round(v)}%</b></div>`).join('')}</div><p class="muted srcline">${esc(c.tools.note)} <a href="${esc(c.tools.url)}" target="_blank" rel="noopener">${esc(c.tools.source)}</a></p></section>
   <section><h2>Your path</h2><p class="muted">Each stage builds on the one before. Passed lessons tick themselves; you tick the project steps, so be honest with yourself.</p>
    <ol class="carpath">${k.stages.map((s, i) => `<li class="${s.all ? 'done' : i === openAt ? 'now' : ''}"><details ${i === openAt ? 'open' : ''}><summary><span class="carst"><b>${esc(s.title)}</b><small>${esc(s.goal)}</small></span><span class="carn">${s.all ? 'Done' : `${s.done + s.pn} of ${s.ls.length + (s.project ? s.project.steps.length : 0)}`}</span></summary>
      ${s.missing ? '<p class="note">More lessons for this stage are being written.</p>' : ''}<ul class="carls">${s.ls.map(({ cid, l }) => `<li><a href="#/c/${cid}/${l.id}" class="${passed(cid, l.id) ? 'on' : ''}"><span>${esc(l.title)}</span><small>${[passed(cid, l.id) ? 'Passed' : '', l.lab ? (labDone(cid + '/' + l.id) ? 'exercise solved' : 'coding exercise') : '', esc(course(cid).title)].filter(Boolean).join(', ')}</small></a></li>`).join('')}</ul>
      ${s.project ? `<fieldset class="carproj"><legend>Project: ${esc(s.project.title)}</legend><p>${esc(s.project.text)}</p>${s.project.steps.map((t, j) => `<label><input type="checkbox" data-step="${s.project.id + j}" ${stepDone(s.project.id + j) ? 'checked' : ''}> <span>${esc(t)}</span></label>`).join('')}</fieldset>` : ''}</details></li>`).join('')}</ol></section>
   <section class="carready"><h2>Are you ready to apply?</h2><p class="muted">Tick what you could do today, with nobody helping.</p>${c.ready.map((t, i) => `<label><input type="checkbox" data-ready="${i}" ${k.me.ready[i] ? 'checked' : ''}> <span>${esc(t)}</span></label>`).join('')}<p id="carrd"></p></section></article>`);
  const rd = () => { const n = c.ready.filter((_, i) => ((S.careers || {})[c.id] || { ready: {} }).ready[i]).length; document.getElementById('carrd').textContent = n === c.ready.length ? 'All of them. Start applying.' : n ? `${n} of ${c.ready.length}. The unticked ones are your study list.` : ''; }; rd();
  const go = document.getElementById('cargo'); if (go) go.onclick = () => { S.career = c.id; mine(c.id); const cid = k.next.cid; if (!S.enrolled.includes(cid) && S.enrolled.length < 3) S.enrolled.push(cid); S.setup = S.setup || true; save(); };
  document.querySelector('.career').onchange = e => { const t = e.target, m = mine(c.id); if (t.dataset.step) { Object.values(S.careers).forEach(c => { c.steps[t.dataset.step] = false; }); m.steps[t.dataset.step] = t.checked; } if (t.dataset.ready) { m.ready[t.dataset.ready] = t.checked; } S.career = S.career || c.id; save(); rd(); };
}
