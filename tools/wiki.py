"""Find and download a free-licensed lead photo for each Knowledge Quest card.

Usage: python3 fetch_photos.py picks.json outdir
Writes outdir/img/<n>.webp and outdir/media-map.json
"""
import json, os, re, sys, time, io, html
import urllib.parse, urllib.request
from concurrent.futures import ThreadPoolExecutor
from PIL import Image

UA = "KnowledgeQuestStudyApp/1.1 (personal non-commercial flashcards; contact via claude.ai) python-urllib"
WP = "https://en.wikipedia.org/w/api.php"
CM = "https://commons.wikimedia.org/w/api.php"
PERSON = re.compile(r"\((born|b\.|c\.|died|d\.)?\s*\d{3,4}\s*(BC|BCE|AD)?\s*[–-]|\(born |\bborn\s+\d{4}", re.I)


NOTPERSON = re.compile(r"empire|state|kingdom|dynasty|war|battle|civili[sz]ation|period|era\b|city|country|culture|polity|revolution|treaty|conflict|caliphate|confederacy|republic|sultanate|siege|campaign|pandemic|epidemic|famine|earthquake|eruption|disaster|crisis|movement|style|painting|sculpture|statue|building|church|temple|ship|event|invasion|conquest|rebellion|genocide|uprising|union|council|expedition|people|tribe|nation|league|alliance|regime|government|colony|settlement|site|monument|structure", re.I)


ROLE = re.compile(r"\b(founder|king|queen|emperor|empress|ruler|pharaoh|general|politician|leader|philosopher|writer|poet|painter|scientist|explorer|actor|actress|singer|player|athlete|footballer|president|prime minister|monarch|saint|prophet|pope|mathematician|inventor|composer|artist|architect|engineer|businessman|businesswoman|activist|journalist|author|novelist|physicist|chemist|biologist|astronaut|cosmonaut|sultan|caliph|shah|tsar|czar|prince|princess|duke|lord|admiral|commander|conqueror|statesman|economist|psychologist|historian|theologian|director|comedian|musician|rapper|model)\b", re.I)


def person_desc(desc):
    d = desc or ""
    return bool(PERSON.search(d)) and (bool(ROLE.search(d)) or not NOTPERSON.search(d))


def is_person(p):
    return bool(PERSON.search(p.get("pageprops", {}).get("wikibase-shortdesc", "")))


SKIP_FILE = re.compile(r"(flag|coat[_ ]of[_ ]arms|locator|location_map|logo|seal_of|emblem)", re.I)


import hashlib
CACHE = os.path.join(os.path.dirname(os.path.dirname(os.path.abspath(__file__))), "cache")
os.makedirs(CACHE, exist_ok=True)
_last = [0.0]


def get(url, params, tries=8):
    q = url + "?" + urllib.parse.urlencode(params)
    cp = os.path.join(CACHE, hashlib.sha1(q.encode()).hexdigest() + ".json")
    if os.path.exists(cp):
        return json.load(open(cp))
    for i in range(tries):
        wait = 1.1 - (time.time() - _last[0])
        if wait > 0:
            time.sleep(wait)
        _last[0] = time.time()
        try:
            req = urllib.request.Request(q, headers={"User-Agent": UA})
            with urllib.request.urlopen(req, timeout=30) as r:
                d = json.loads(r.read())
                json.dump(d, open(cp, "w"))
                return d
        except Exception as e:
            print("api retry", i, str(e)[:60], flush=True)
            ra = getattr(e, "headers", None)
            time.sleep(int((ra.get("Retry-After") if ra else None) or 15) + 1)
    return {}


def fetch_bytes(url, tries=12):
    url = url.replace("https://thumb.wikimedia.org/", "https://upload.wikimedia.org/").split("?")[0]
    pace(0.4)
    for i in range(tries):
        try:
            req = urllib.request.Request(url, headers={"User-Agent": UA})
            with urllib.request.urlopen(req, timeout=60) as r:
                return r.read()
        except urllib.error.HTTPError as e:
            if e.code in (400, 404):
                return None
            time.sleep(int(e.headers.get("Retry-After") or 15) + 1)
        except Exception:
            time.sleep(10 * (i + 1))
    return None


def clean(t):
    t = re.sub(r"\s*\((?:[^)]*)\)\s*$", "", t).strip()  # drop trailing (note)
    return t.split(" / ")[0].strip()


import threading
_lk = threading.Lock()
_lt = [0.0]


def pace(gap):
    with _lk:
        w = gap - (time.time() - _lt[0])
        if w > 0:
            time.sleep(w)
        _lt[0] = time.time()


def rest_summary(title):
    t = urllib.parse.quote(title.replace(" ", "_"), safe="")
    cp = os.path.join(CACHE, "rs_" + hashlib.sha1(t.encode()).hexdigest() + ".json")
    if os.path.exists(cp):
        return json.load(open(cp))
    for i in range(12):
        pace(1.3)
        try:
            req = urllib.request.Request("https://en.wikipedia.org/api/rest_v1/page/summary/" + t + "?redirect=true",
                                         headers={"User-Agent": UA})
            with urllib.request.urlopen(req, timeout=30) as r:
                d = json.loads(r.read())
        except urllib.error.HTTPError as e:
            if e.code in (404, 400):
                d = {}
            else:
                time.sleep(int(e.headers.get("Retry-After") or 15) + 1); continue
        except Exception:
            time.sleep(5 * (i + 1)); continue
        json.dump(d, open(cp, "w"))
        return d
    return {}


def one(title):
    d = rest_summary(title)
    if not d or d.get("type") != "standard":
        return None
    if person_desc(d.get("description", "")):
        return None
    th = d.get("thumbnail", {}).get("source", "")
    if "/wikipedia/commons/" not in th:
        return None
    m = re.search(r"/commons/thumb/\w/\w\w/([^/]+)/", th) or re.search(r"/commons/\w/\w\w/([^/]+)$", th)
    if not m:
        return None
    fname = urllib.parse.unquote(m.group(1))
    if SKIP_FILE.search(fname):
        return None
    big = re.sub(r"/(\d+)px-", "/500px-", th) if "/thumb/" in th else th
    return (d.get("title", title), fname, big)


def lookup_titles(titles):
    res = {}
    with ThreadPoolExecutor(3) as ex:
        for t, r in zip(titles, ex.map(one, titles)):
            if r:
                res[t] = r
    return res


def search_one(query):
    return None


def credits(files):
    out = {}
    files = list(files)
    for i in range(0, len(files), 50):
        b = files[i:i + 50]
        d = get(CM, {"action": "query", "format": "json", "titles": "|".join("File:" + f for f in b),
                     "prop": "imageinfo", "iiprop": "extmetadata"}, tries=2)
        for p in d.get("query", {}).get("pages", {}).values():
            ii = (p.get("imageinfo") or [{}])[0].get("extmetadata", {})
            art = re.sub(r"<[^>]+>", "", html.unescape(ii.get("Artist", {}).get("value", ""))).strip()
            lic = ii.get("LicenseShortName", {}).get("value", "")
            name = p["title"][5:].replace(" ", "_")
            out[name] = (art[:80] + (" · " if art and lic else "") + lic).strip()
    return out


def words(t):
    return {w for w in re.findall(r"\w+", t.lower()) if len(w) > 3}


def main(picks_path, outdir):
    os.makedirs(outdir + "/img", exist_ok=True)
    cards = []  # (key, query, hint)
    for line in open(picks_path, encoding="utf-8"):
        line = line.strip()
        if not line:
            continue
        dk, hint, titles = line.split("|", 2)
        for t in titles.split(";"):
            t = t.strip()
            if not t:
                continue
            title, _, wiki = t.partition("=")
            cards.append((dk + "::" + title, wiki or clean(title), hint))
    print("cards", len(cards))
    found = lookup_titles(sorted({q for _, q, _ in cards}))
    print("direct hits", len(found))
    miss = [c for c in cards if c[1] not in found]
    print("misses", len(miss), flush=True)

    def srch(c):
        key, q, hint = c
        for v in (f"{q} ({hint.split()[-1]})", f"{q} ({hint.split()[0]})", f"{q} ({hint})"):
            r = one(v)
            if r:
                return key, r
        return key, None

    hits = {}
    with ThreadPoolExecutor(3) as ex:
        for key, r in ex.map(srch, miss):
            if r:
                hits[key] = r
    chosen = {}
    for key, q, hint in cards:
        r = found.get(q) or hits.get(key)
        if r:
            chosen[key] = r
    print("chosen", len(chosen))
    cred = credits({r[1].replace(" ", "_") for r in chosen.values()})
    uniq = list(dict.fromkeys(r[2] for r in chosen.values()))
    names = {u: f"img/{i}.webp" for i, u in enumerate(uniq)}

    def dl(u):
        p = os.path.join(outdir, names[u])
        if os.path.exists(p):
            return u, True
        b = fetch_bytes(u)
        if not b:
            return u, False
        try:
            im = Image.open(io.BytesIO(b)).convert("RGB")
            im.thumbnail((480, 480))
            im.save(p, "WEBP", quality=68, method=4)
            return u, True
        except Exception:
            return u, False

    ok = {}
    with ThreadPoolExecutor(3) as ex:
        for u, good in ex.map(dl, uniq):
            ok[u] = good
    items = {}
    for key, (ptitle, fname, thumb) in chosen.items():
        if ok.get(thumb):
            f = fname.replace(" ", "_")
            items[key] = {"imageUrl": names[thumb], "imageAlt": ptitle,
                          "credit": cred.get(f, "") or "Wikimedia Commons",
                          "src": "https://commons.wikimedia.org/wiki/File:" + urllib.parse.quote(f)}
    json.dump({"items": items}, open(os.path.join(outdir, "media-map.json"), "w"), ensure_ascii=False)
    print("final", len(items), "of", len(cards), "unique images", sum(ok.values()))


if __name__ == "__main__":
    main(sys.argv[1], sys.argv[2])
