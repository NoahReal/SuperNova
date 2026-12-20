"""Question-and-answer paragraphs read like a quiz bot: "What is quantitative easing? A central bank...".
This turns the clear cases into the site's term form, "Quantitative easing: A central bank...". Anything unclear is left alone.
"""
import re

ART = r'(?:the |a |an )?'
VERBS = 'mean|say|measure|do|allow|show|describe|state|require|protect|cover|guarantee|represent|involve|cause|explain|predict|stand for|refer to|include|control|regulate|produce|decide|argue|claim|hold|teach|propose'
RULES = [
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
            return f'{cap(lead)}: {cap(ans)}'
    return p
