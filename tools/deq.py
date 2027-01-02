"""Question-and-answer paragraphs read like a quiz bot: "What is quantitative easing? A central bank...".
This turns the clear cases into the site's term form, "Quantitative easing: A central bank...". Anything unclear is left alone.
"""
import re

ART = r'(?:the |a |an )?'
VERBS = 'mean|say|measure|do|allow|show|describe|state|require|protect|cover|guarantee|represent|involve|cause|explain|predict|stand for|refer to|include|control|regulate|produce|decide|argue|claim|hold|teach|propose'
RULES = [
    (re.compile(r'^Who (?:won|was the winner of|were the winners of|is the winner of) (?:the )?(.{3,70}?)\?$', re.I), lambda m: m[1]),
    (re.compile(r'^What is the difference between (.{2,40}?) and (.{2,40}?)\?$', re.I), lambda m: f'{m[1]} vs {m[2]}'),
    (re.compile(r'^How (?:do|does) (.{2,40}?) and (.{2,40}?) differ\?$', re.I), lambda m: f'{m[1]} vs {m[2]}'),
    (re.compile(r'^What does the (?:idiom|phrase|expression|word|term|prefix|suffix|root) (.{2,50}?) mean\?$', re.I), lambda m: m[1]),
    (re.compile(r'^What (?:is|was|are|were) (?:notable|special|distinctive|unique|interesting|important|significant|remarkable) about ' + ART + r'(.{2,60}?)\?$', re.I), lambda m: m[1]),
    (re.compile(r'^What (?:is|are|was|were) ' + ART + r'(.{2,60}?) used for\?$', re.I), lambda m: m[1]),
    (re.compile(r'^What (?:is|are|was|were) ' + ART + r'([^,?]{2,60}?)(?:,? and (?:why|what|how|when|where|who)[^?]*)?\?$', re.I), lambda m: m[1]),
    (re.compile(r'^What (?:does|do|did) ' + ART + r'(.{2,60}?) (?:' + VERBS + r')\?$', re.I), lambda m: m[1]),
    (re.compile(r'^Who (?:is|are|was|were) ' + ART + r'(.{2,60}?)\?$', re.I), lambda m: m[1]),
    (re.compile(r'^Why (?:is|are|was|were) ' + ART + r'(.{2,50}?) (?:important|famous|significant|notable|remembered|known)\?$', re.I), lambda m: m[1]),
    (re.compile(r'^(?:Why|How) (?!(?:do|does|did|is|are|was|were|can|could|should|would|will|has|have|had|much|many|long|far|old|often)\b)([^?]{4,70})\?$', re.I), lambda m: m[0][:-1]),
]
Q = re.compile(r'^((?:What|Who|Which|When|Where|Why|How)\b[^?]{3,160}\?)\s+(.+)$')

def cap(t): return t[:1].upper() + t[1:]

def deq(p):
    m = Q.match(p)
    if not m: return p
    q, ans = m.group(1), m.group(2).strip()
    for rx, fn in RULES:
        r = rx.match(q)
        if r:
            lead = fn(r).strip().strip('"“”').strip()
            if not lead or ':' in lead or len(lead) > 70: return p
            if lead.lower().startswith(('the ', 'a ', 'an ')) and len(lead.split()) > 2: lead = lead.split(' ', 1)[1]
            if re.match(r'(?:Why|How|What|When|Where|Who)\b', lead) and lead.lower() != q[:-1].lower(): return p   # a question turned inside out reads as broken English; the question itself is fine
            return f'{cap(lead)}: {cap(ans)}'
    return p

# ---------- indirect questions: "Why do CPUs have cache?" -> "Why CPUs have cache" (a textbook subheading) ----------
AUX = {'is', 'are', 'was', 'were', 'do', 'does', 'did', 'can', 'could', 'should', 'would', 'will', 'has', 'have', 'had', 'may', 'might', 'must'}
IRREG = {'become': 'became', 'lead': 'led', 'make': 'made', 'bring': 'brought', 'begin': 'began', 'win': 'won', 'run': 'ran', 'take': 'took', 'give': 'gave',
         'come': 'came', 'go': 'went', 'write': 'wrote', 'build': 'built', 'fall': 'fell', 'rise': 'rose', 'mean': 'meant', 'do': 'did', 'get': 'got', 'see': 'saw',
         'think': 'thought', 'teach': 'taught', 'fight': 'fought', 'hold': 'held', 'keep': 'kept', 'find': 'found', 'grow': 'grew', 'spread': 'spread', 'put': 'put',
         'set': 'set', 'split': 'split', 'cost': 'cost', 'leave': 'left', 'lose': 'lost', 'say': 'said', 'sell': 'sold', 'send': 'sent', 'spend': 'spent', 'stand': 'stood',
         'tell': 'told', 'understand': 'understood', 'drive': 'drove', 'draw': 'drew', 'feel': 'felt', 'have': 'had', 'know': 'knew', 'meet': 'met', 'pay': 'paid',
         'shake': 'shook', 'sink': 'sank', 'strike': 'struck', 'throw': 'threw', 'undergo': 'underwent', 'withdraw': 'withdrew', 'seek': 'sought', 'buy': 'bought', 'catch': 'caught',
         'forbid': 'forbade', 'forge': 'forged', 'shut': 'shut', 'let': 'let', 'hit': 'hit', 'cut': 'cut', 'overthrow': 'overthrew', 'arise': 'arose', 'flee': 'fled'}
def past(v):
    if v in IRREG: return IRREG[v]
    if v.endswith('e'): return v + 'd'
    if re.search(r'[^aeiou]y$', v): return v[:-1] + 'ied'
    if re.search(r'^[^aeiou]*[aeiou][bdgmnprt]$', v) and len(v) <= 4: return v + v[-1] + 'ed'
    return v + 'ed'
def third(v):
    if v == 'have': return 'has'
    if v in ('do', 'go'): return v + 'es'
    if re.search(r'(s|sh|ch|x|z|o)$', v): return v + 'es'
    if re.search(r'[^aeiou]y$', v): return v[:-1] + 'ies'
    return v + 's'
VERB = set('work differ affect change form happen matter help cause spread reduce increase protect keep make get use create lead compare relate move travel grow reach become stay '
           'show mean say express signal capture measure do need require allow determine explain predict describe control drive shape influence protect produce depend '
           'fail succeed last end start begin rise fall win lose collapse emerge survive spread recommend paint write invent discover build found establish introduce '
           'achieve prove reveal argue claim believe want try hope seek face handle solve avoid prevent enable support limit raise lower set fix earn pay cost run '
           'remain decline expand combine separate respond react adapt evolve develop involve include indicate suggest represent contain contribute transform replace '
           'unite divide split join leave enter open close hold take give bring send turn play stand sit lie look sound feel seem appear tell teach learn read speak '
           'see know think understand matter differ apply operate function behave interact compete trade invest borrow lend save spend sell buy charge price grow'.split())
def indirect(q):
    t = q[:-1].strip(); w = t.split()
    if len(w) < 3: return None
    wh = w[0]
    # "What makes Hamlet enduring?", "Who wrote X?": already in statement order
    if wh in ('What', 'Who') and w[1].lower() not in AUX and re.search(r'(s|ed|ote|ew|ade|ught|ound|ept|ilt|an|ame|ave|ook|ent|eld|aw|ost|ent|old)$', w[1].lower()): return t
    m = re.match(r'^(Why|How|What|When|Where) (do|does|did) (.+)$', t)
    if m:
        wh, aux, rest = m.groups(); rw = rest.split()
        if rw and rw[0] == 'you': return None
        # the verb: the first known verb after at least one subject word
        for k in range(1, len(rw)):
            v = rw[k].lower()
            if v == 'not' and k + 1 < len(rw) and rw[k + 1].lower() in VERB:
                return f"{wh} {' '.join(rw[:k])} {aux} not {' '.join(rw[k + 1:])}"
            if v in VERB:
                verb = rw[k] if aux == 'do' else third(v) if aux == 'does' else past(v)
                return f"{wh} {' '.join(rw[:k])} {verb} {' '.join(rw[k + 1:])}".strip()
        return None
    m = re.match(r'^(Why|How) (is|are|was|were) (.+?) (important|essential|useful|dangerous|difficult|hard|controversial|significant|necessary|valuable|popular|famous|considered|called|seen|used|measured|calculated|made|formed|chosen|elected|appointed|decided|set|determined|regulated|funded|structured|organised|organized|different|unique|special|risky|central|key|so \w+)( .*)?$', t)
    if m:
        wh, aux, subj, adj, tail = m.groups()
        return f"{wh} {subj} {aux} {adj}{tail or ''}"
    return None
_old_deq = deq
def deq(p):
    out = _old_deq(p)
    if out != p: return out
    m = Q.match(p)
    if not m: return p
    q, ans = m.group(1), m.group(2).strip()
    r = re.match(r'^Which prime minister is (?:linked|associated) (?:to|with) (.+?)\?$', q)
    if r: lead = r.group(1)
    else:
        r = re.match(r'^How do you say (.+?) in ([A-Z]\w+)\?$', q)
        lead = f'"{r.group(1)}" in {r.group(2)}' if r else indirect(q)
    if not lead or ':' in lead or len(lead) > 90: return p
    return f'{cap(lead)}: {cap(ans)}'
