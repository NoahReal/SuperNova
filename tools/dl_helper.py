import hashlib, urllib.parse, urllib.request, time
UA = "SupernovaStudyApp/1.2 (personal noncommercial flashcards)"
def commons_fetch(fn, sizes=(500, 330, 250), rounds=4):
    f = fn.replace(" ", "_"); h = hashlib.md5(f.encode()).hexdigest(); q = urllib.parse.quote(f)
    ext = ".png" if f.lower().endswith((".svg", ".tif", ".tiff")) else ""
    for r in range(rounds):
        for w in sizes:
            try:
                with urllib.request.urlopen(urllib.request.Request(f"https://upload.wikimedia.org/wikipedia/commons/thumb/{h[0]}/{h[:2]}/{q}/{w}px-{q}{ext}", headers={"User-Agent": UA}), timeout=30) as resp:
                    return resp.read()
            except urllib.error.HTTPError as e:
                if e.code == 404 and w == sizes[-1]: return None
            except Exception: pass
            time.sleep(0.3)
        time.sleep(4 + 4 * r)
    return None
