"""Guided visuals: a scene (court, rink, pitch...) whose parts light up as the lesson reaches them.

Each paragraph of a lesson is one possible step. A step lights the regions whose words the paragraph uses.
Hand lines in tools/guided.txt set or override a lesson's steps:
  course/lesson | scene | 0.1=paint,ftline ; 1.0=three        (section.paragraph = regions)
The region ids must match js/scenes.js.
"""
import os, re

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))

# scene per course, and each region's words (lowercase; matched as whole words or phrases)
SCENES = {
    'court': {
        'courses': {'basketball'},
        'regions': {
            'basket': ['hoop', 'rim', 'basket', 'backboard', 'goaltending', 'dunk', 'dunked', 'alley-oop', 'layup', 'lay-up', 'rebound', 'rebounds', 'blocked shot'],
            'paint': ['paint', 'the key', 'the lane', 'three-second', 'three second', 'post', 'center (c', 'power forward', 'big man', 'rim protector'],
            'restricted': ['restricted area', 'charge', 'block', 'charge vs block'],
            'ftline': ['free throw', 'free throws', 'foul shot', 'and-one', 'bonus', 'team fouls'],
            'three': ['three-point', 'three point', '3-point', 'three-pointer', 'three-pointers', 'from three', 'from deep', 'shooting guard', 'stretch big', 'sharpshooter'],
            'corner3': ['corner three', 'corner 3'],
            'halfcourt': ['half court', 'half-court', 'backcourt', '8-second', 'eight-second', 'brings the ball up', 'frontcourt'],
            'center': ['jump ball', 'tip-off', 'tip off', 'centre circle', 'center circle'],
            'sideline': ['out of bounds', 'sideline', 'inbound', 'baseline', 'travelling', 'traveling', 'double dribble'],
            'wing': ['wing', 'wings', 'small forward'],
            'top': ['point guard', 'top of the key', 'pick-and-roll', 'pick and roll', 'ball handler', 'floor general', 'runs the offence', 'combo guard'],
        }},
    'rink': {
        'courses': {'hockey'},
        'regions': {
            'net': ['the net', 'into the net', 'empty net', 'empty-net', 'shootout', 'penalty shot', 'scores a goal', 'hat trick', 'hat-trick'],
            'crease': ['crease', 'goalie', 'goaltender', 'goaltenders', 'goalies', 'save percentage', 'shutout', 'shutouts', 'saves'],
            'blue': ['blue line', 'blue lines', 'offside', 'defenceman', 'defencemen', 'defenseman', 'defensemen', 'the point'],
            'red': ['red line', 'centre line', 'center line', 'two-line pass'],
            'goalline': ['goal line', 'icing'],
            'faceoff': ['faceoff', 'faceoffs', 'face-off', 'face-offs', 'centre (c)', 'center (c)', 'centreman'],
            'centre': ['opening faceoff', 'centre ice', 'center ice', 'puck drop'],
            'neutral': ['neutral zone', 'the trap', 'neutral-zone'],
            'ozone': ['offensive zone', 'attacking zone', 'forecheck', 'forechecking', 'power play', 'power-play', 'winger', 'wingers', 'left wing', 'right wing', 'forwards', 'cycle'],
            'dzone': ['defensive zone', 'penalty kill', 'penalty-kill', 'shorthanded', 'short-handed', 'blocked shots'],
            'boards': ['boards', 'body check', 'bodycheck', 'checking', 'hit', 'hits', 'glass', 'board battle'],
            'box': ['penalty box', 'minor penalty', 'major penalty', 'misconduct', 'two minutes', 'five minutes', 'sin bin', 'penalties', 'penalty minutes'],
            'bench': ['bench', 'line change', 'line changes', 'change on the fly', 'coach', 'pulled the goalie', 'extra attacker'],
        }},
    'pitch': {
        'courses': {'football'},
        'regions': {
            'goal': ['the goal', 'goal line', 'own goal', 'crossbar', 'post', 'scores', 'header'],
            'box': ['penalty area', 'penalty box', '18-yard', 'eighteen-yard', 'goalkeeper', 'keeper', 'goalkeepers', 'handball'],
            'six': ['six-yard', 'six yard', 'goal area', 'goal kick', 'goal kicks'],
            'spot': ['penalty kick', 'penalty kicks', 'penalty spot', 'spot kick', 'penalty shootout', 'shootout', 'penalties'],
            'centre': ['kick-off', 'kickoff', 'kick off', 'centre circle', 'center circle', 'centre spot'],
            'halfway': ['halfway line', 'own half', 'offside', 'offside trap'],
            'wings': ['wing', 'winger', 'wingers', 'full-back', 'fullback', 'full-backs', 'wing-back', 'wing-backs', 'flank', 'cross', 'crosses', 'overlap'],
            'corner': ['corner kick', 'corner kicks', 'corner flag', 'corners'],
            'touch': ['throw-in', 'throw-ins', 'touchline', 'touchlines', 'out of play'],
            'midfield': ['midfield', 'midfielder', 'midfielders', 'playmaker', 'number 10', 'holding midfielder', 'box-to-box', 'regista'],
            'defence': ['centre-back', 'centre-backs', 'center back', 'back four', 'back three', 'defender', 'defenders', 'sweeper', 'libero', 'high line'],
            'attack': ['striker', 'strikers', 'centre-forward', 'center forward', 'number 9', 'false nine', 'false 9', 'target man', 'poacher'],
        }},
    'gridiron': {
        'courses': {'american-football'},
        'regions': {
            'endzone': ['end zone', 'end zones', 'touchdown', 'touchdowns', 'two-point', '2-point', 'safety', 'touchback'],
            'posts': ['field goal', 'field goals', 'extra point', 'extra points', 'goalposts', 'goal posts', 'uprights', 'kicker', 'kickers', 'pat'],
            'scrimmage': ['line of scrimmage', 'snap', 'snapped', 'offensive line', 'offensive linemen', 'defensive line', 'defensive linemen', 'lineman', 'linemen', 'centre', 'center', 'guard', 'tackle', 'tackles', 'nose tackle', 'defensive end', 'sack', 'sacks', 'blitz', 'false start', 'offside', 'encroachment', 'neutral zone'],
            'firstdown': ['first down', 'first downs', '10 yards', 'ten yards', 'four downs', 'third down', 'fourth down', 'downs', 'chains', 'line to gain'],
            'pocket': ['quarterback', 'quarterbacks', 'pocket', 'running back', 'running backs', 'handoff', 'hand-off', 'fullback', 'backfield', 'shotgun'],
            'deep': ['wide receiver', 'wide receivers', 'receiver', 'receivers', 'cornerback', 'cornerbacks', 'free safety', 'strong safety', 'safeties', 'secondary', 'deep pass', 'hail mary', 'interception', 'interceptions', 'pass interference', 'tight end', 'linebacker', 'linebackers'],
            'midfield': ['50-yard line', 'fifty-yard line', 'midfield', 'coin toss'],
            'redzone': ['red zone'],
            'hash': ['hash marks', 'hashmarks', 'hash'],
            'sideline': ['sideline', 'sidelines', 'out of bounds', 'punt', 'punts', 'punter', 'kickoff', 'kick-off', 'onside kick', 'return', 'returner'],
        }},
    'diamond': {
        'courses': {'baseball'},
        'regions': {
            'home': ['home plate', 'catcher', 'catchers', 'batter', 'batters', 'strike zone', "batter's box", 'umpire', 'strike', 'strikes', 'strikeout', 'strikeouts', 'walk', 'walks', 'ball four', 'hit by pitch', 'designated hitter', 'batting average', 'at-bat', 'at bat', 'scores a run', 'run scores', 'rbi', 'rbis'],
            'mound': ['pitcher', 'pitchers', 'pitch', 'pitches', 'pitching', 'mound', 'era', 'earned run', 'starter', 'starters', 'reliever', 'relievers', 'closer', 'bullpen', 'no-hitter', 'perfect game', 'balk', 'fastball', 'curveball', 'slider'],
            'first': ['first base', 'first baseman', 'single', 'singles'],
            'second': ['second base', 'second baseman', 'double', 'doubles', 'shortstop', 'shortstops', 'double play', 'double plays'],
            'third': ['third base', 'third baseman', 'hot corner', 'triple', 'triples'],
            'infield': ['infield', 'infielder', 'infielders', 'ground ball', 'grounder', 'groundout', 'infield fly'],
            'outfield': ['outfield', 'outfielder', 'outfielders', 'fly ball', 'fly out', 'flyout', 'centre field', 'center field', 'left field', 'right field', 'centre fielder', 'center fielder', 'gold glove'],
            'fence': ['home run', 'home runs', 'homer', 'homers', 'grand slam', 'walk-off', 'the wall', 'fence', 'warning track'],
            'foul': ['foul ball', 'foul line', 'foul pole', 'fair ball', 'foul'],
            'dugout': ['dugout', 'dugouts', 'manager', 'managers', 'bench'],
            'paths': ['base path', 'baserunner', 'baserunners', 'runner', 'runners', 'steal', 'steals', 'stolen base', 'stolen bases', 'tag out', 'force out', 'run scored'],
        }},
    'tennis': {
        'courses': {'olympics-tennis-golf'},
        'regions': {
            'baseline': ['baseline', 'baseliner', 'groundstroke', 'groundstrokes', 'rally', 'rallies', 'forehand', 'backhand'],
            'service': ['service box', 'service line', 'serve', 'serves', 'serving', 'ace', 'aces', 'double fault', 'fault', 'second serve', 'break point', 'break of serve', 'hold serve'],
            'net': ['net', 'volley', 'volleys', 'serve-and-volley', 'let', 'drop shot'],
            'alley': ['doubles alley', 'alley', 'tramlines', 'doubles'],
            'mark': ['centre mark', 'center mark', 'foot fault'],
            'court': ['grass court', 'clay court', 'hard court', 'court surface'],
        }},
}
BY_COURSE = {c: sid for sid, s in SCENES.items() for c in s['courses']}

def _pats(words):
    return [re.compile(r'(?<![a-z0-9])' + re.escape(w) + r'(?![a-z0-9])') for w in words]
PATS = {sid: {rid: _pats(ws) for rid, ws in s['regions'].items()} for sid, s in SCENES.items()}
FACT = re.compile(r'^([^:]{2,60}): (.+)$')

def load_hand(path=os.path.join(ROOT, 'tools', 'guided.txt')):
    out = {}
    if not os.path.exists(path): return out
    for line in open(path, encoding='utf-8'):
        line = line.strip()
        if not line or line.startswith('#'): continue
        key, scene, steps = [x.strip() for x in line.split('|', 2)]
        st = []
        for part in steps.split(';'):
            if '=' not in part: continue
            k, rs = part.split('=', 1)
            rs, _, label = rs.partition('=')
            st.append({'k': k.strip(), 'r': [r.strip() for r in rs.split(',') if r.strip()], 't': label.strip()})
        out[key] = {'kind': 'guide', 'arg': {'scene': scene, 'steps': st}}
    return out
HAND = load_hand()

def make(cid, lesson):
    """A guide visual for this lesson, or None."""
    key = f'{cid}/{lesson["id"]}'
    if key in HAND: return HAND[key]
    sid = BY_COURSE.get(cid)
    if not sid: return None
    steps = []
    for i, sec in enumerate(lesson['sections']):
        for j, p in enumerate(sec['p']):
            m = FACT.match(p)
            head, text = (m.group(1), p) if m else ('', p)
            low = text.lower()
            # a "Term: definition" paragraph is about its term first: match the term, then the definition
            regs = [rid for rid, ps in PATS[sid].items() if any(pt.search(head.lower()) for pt in ps)]
            if not regs: regs = [rid for rid, ps in PATS[sid].items() if any(pt.search(low) for pt in ps)][:2]
            if regs and not (i == 0 and low.startswith('in this lesson')):
                steps.append({'k': f'{i}.{j}', 'r': regs[:3], 't': head})
    if sid == 'tennis' and 'tennis' not in ' '.join(p for sec in lesson['sections'] for p in sec['p']).lower(): return None
    if len(steps) < 2 or len({r for s in steps for r in s['r'] if r != 'court'}) < 2: return None
    return {'kind': 'guide', 'arg': {'scene': sid, 'steps': steps[:16]}}
