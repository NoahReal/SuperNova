"""Build Supernova's index.html from base.html plus the feature layers, in order.

Usage (from the repo):  python3 source/build.py
Each entry in LAYERS is injected before </body> in the order listed. Later layers
may wrap functions defined by earlier ones, so order matters.
"""
import argparse, gzip, os

HERE = os.path.dirname(os.path.abspath(__file__))
ap = argparse.ArgumentParser()
ap.add_argument('--src', default=HERE)
ap.add_argument('--base', default=os.path.join(HERE, 'base.html'))
ap.add_argument('--out', default=os.path.join(HERE, '..', 'index.html'))
a = ap.parse_args()
R = lambda f: open(os.path.join(a.src, f), encoding='utf-8').read()

MAPS = ['mm_math.js', 'mm_phil.js', 'mm_hist.js', 'mm_biz.js', 'mm_cs.js', 'mm_sci.js', 'mm_health.js', 'mm_law.js',
        'mm_geo.js', 'mm_arts.js', 'mm_lang.js', 'mm_sport.js', 'mm_games.js', 'mm_life.js', 'mm_ind.js', 'mm_big.js']

# (kind, [files], joiner) -- kind 'script' / 'style' wraps the group in one tag, 'raw' inserts as-is
LAYERS = [
    ('script', ['persist.js'], ''),                    # keep every feature's progress across reloads
    ('raw',    ['sports_view.html', 'sports_view2.html'], ''),  # team and player grids, unified site styles
    ('style',  ['branches.css'], ''), ('script', ['branches.js'], ''),            # subject branches
    ('style',  ['noemoji.css', 'passkit.css', 'tasks.css', 'viz.css', 'famkit.css', 'timeline.css', 'mindmap.css', 'spine.css', 'advance.css', 'calm.css'], ''),
    ('script', ['topicart.js'], ''),                   # generated visuals for cards without a photo
    ('script', ['passmeta.js', 'codelab_tasks.js', ';', 'codelab_sols.js', 'passkit.js'], ''),  # pass system + Code Lab
    ('script', ['tasks.js'], ''),                      # applied tasks
    ('script', ['viz.js'], ''),                        # interactive explainers
    ('script', ['projects.js'], ''),                   # guided projects
    ('script', ['mm_helpers.js'] + MAPS + ['mm_rel.js'], ''),          # the 16 mind maps (content)
    ('script', ['viz2.js'], ''),                       # diagrams and process animations
    ('script', ['mindmap.js'], ''),                    # mind map views, idea pages, gated checks, atlas
    ('script', ['spine.js'], ''),                      # cards on ideas, deeper ideas, spaced review, Today
    ('script', ['fsrs.js'], ''),                       # FSRS-4.5 scheduling for cards and ideas
    ('script', ['backup.js'], ''),                     # progress export / import
    ('script', ['guide.js'], ''),
    ('script', ['loop.js'], ''),                       # Learn / Review / Explore tabs, evidence panel                      # simpler home, how-it-works, page explanations
    ('script', ['tutor.js', 'apply.js', 'plan.js'], ''),  # AI tutor, apply-it briefs, placement and course plans
    ('script', ['github.js', 'author.js', 'pilot.js', 'pwa.js'], ''),  # sync and reports, your own maps, pilot, install
    ('script', ['rel_data.js', 'relstudy.js'], ''),       # Religious Studies hub
    ('script', ['session.js', 'focus.js'], ''),       # today's session, focused home, Library tab
    ('script', ['timeline.js'], ''),                   # subject timelines
    ('script', ['famkit.js'], ''),                     # family colours and icons
    ('script', ['noemoji.js'], ''),                    # strip emoji everywhere (keep last)
]

def body(files):
    return ''.join(f if f == ';' else R(f) for f in files)

v = ''
for kind, files, _ in LAYERS:
    b = body(files)
    v += f'<script>{b}</script>' if kind == 'script' else f'<style>{b}</style>' if kind == 'style' else b

s = open(a.base, encoding='utf-8').read()
h = s.index('<head>') + 6
s = s[:h] + '<script>' + R('gzshim.js') + '</script>' + s[h:]   # loads compressed .json.gz data when possible
i = s.rindex('</body>')
out = os.path.abspath(a.out)
open(out, 'w', encoding='utf-8').write(s[:i] + v + s[i:])

# keep compressed copies of the data files in step with the originals
od = os.path.dirname(out)
for f in ['data.json', 'flags.json', 'map.json', 'media-map.json', 'cities-1m.json', 'teams.json', 'regions.json']:
    p = os.path.join(od, f)
    if os.path.exists(p):
        g = p + '.gz'
        if not os.path.exists(g) or os.path.getmtime(g) < os.path.getmtime(p):
            open(g, 'wb').write(gzip.compress(open(p, 'rb').read(), 9, mtime=0))
print('built', out)
