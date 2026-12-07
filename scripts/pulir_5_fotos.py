#!/usr/bin/env python3
import json, os, re, subprocess, time, urllib.error, urllib.parse, urllib.request

BASE = "/Users/alfredoriverorodriguez/.gemini/antigravity/scratch/historia_del_arte_pau_murcia"
OBRAS = os.path.join(BASE, "assets", "obras")
ESQ = os.path.join(BASE, "assets", "esquemas")
META_PATH = os.path.join(BASE, "datos", "upgrades_visuales.json")

HEADERS = {
    "User-Agent": "HistoriaDelArtePAUApp/2.2 (https://orevir98-coder.github.io/historia-del-arte-pau-murcia/; educational)"
}

JOBS = [
    ("catalog", "teatro_cartagena", os.path.join(OBRAS, "teatro_cartagena.jpg"),
     "Teatro Romano de Cartagena", 1.15, 1.75,
     ["recreaci", "3d", "maqueta", "plano", "plan", "museo", "capitel", "estatua", "altar", "placa", "pano", "360", "noche", "night"]),

    ("catalog", "patio_leones", os.path.join(OBRAS, "patio_leones.jpg"),
     "Fuente de los Leones Alhambra Patio", 1.15, 1.75,
     ["detail", "detalle", "capitel", "columns", "arches", "360", "pano", "noche", "night", "190", "189", "vintage", "engraving", "plan"]),

    ("schemas", "orden_jonico", os.path.join(ESQ, "orden_jonico.jpg"),
     "Temple of Athena Nike Acropolis columns", 1.00, 1.75,
     ["18", "190", "sepia", "drawing", "plan", "sketch", "frieze", "relief", "damaged", "broken"]),

    ("schemas", "orden_corintio", os.path.join(ESQ, "orden_corintio.jpg"),
     "Temple of Olympian Zeus Athens columns", 1.00, 1.75,
     ["18", "190", "sepia", "drawing", "plan", "sketch", "broken", "fragment", "fence", "night"]),

    ("schemas", "planta_cruz_latina", os.path.join(ESQ, "planta_cruz_latina.jpg"),
     "Catedral de Santiago de Compostela vista aerea", 1.00, 1.80,
     ["plan", "plano", "drawing", "map", "maqueta", "model", "night", "interior"]),
]

FALLBACK_QUERIES = {
    "planta_cruz_latina": "Cathedral aerial view cross Gothic",
    "orden_jonico": "Erechtheion North Porch columns Athens",
    "orden_corintio": "Maison Carree Nimes columns facade",
}


def api(params):
    url = "https://commons.wikimedia.org/w/api.php?" + urllib.parse.urlencode(params)
    for att in range(4):
        time.sleep(2.0 + att * 2.5)
        try:
            req = urllib.request.Request(url, headers=HEADERS)
            with urllib.request.urlopen(req, timeout=25) as r:
                return json.loads(r.read().decode("utf-8"))
        except urllib.error.HTTPError as e:
            if e.code == 429:
                time.sleep(8 * (att + 1))
                continue
            raise
    return {}


def clean_html(s):
    return re.sub(r"<[^>]+>", "", s or "").strip()


def run_job(section, key, dest, query, min_r, max_r, bad_words):
    queries = [query]
    if key in FALLBACK_QUERIES:
        queries.append(FALLBACK_QUERIES[key])
    for q in queries:
        res = api({"action": "query", "list": "search", "srsearch": q, "srnamespace": 6, "srlimit": 15, "format": "json"})
        titles = [x["title"] for x in res.get("query", {}).get("search", [])]
        filtered = []
        for t in titles:
            tl = t.lower()
            if not tl.endswith((".jpg", ".jpeg")):
                continue
            if any(b in tl for b in bad_words):
                continue
            filtered.append(t)
        if not filtered:
            continue
        info_data = api({
            "action": "query",
            "titles": "|".join(filtered[:10]),
            "prop": "imageinfo",
            "iiprop": "url|size|mime|extmetadata",
            "iiurlwidth": 1280,
            "format": "json",
        })
        pages = list(info_data.get("query", {}).get("pages", {}).values())
        # Keep search order
        by_title = {p["title"]: p for p in pages if "imageinfo" in p}
        for t in filtered:
            p = by_title.get(t)
            if not p:
                continue
            ii = p["imageinfo"][0]
            w, h = ii.get("width", 0), ii.get("height", 0)
            if max(w, h) < 900 or h == 0:
                continue
            r = w / h
            if not (min_r <= r <= max_r):
                continue
            dl = ii.get("thumburl") or (ii.get("url") if ii.get("size", 0) < 15_000_000 else None)
            if not dl:
                continue
            tmp = dest + ".tmp"
            try:
                time.sleep(1.5)
                req = urllib.request.Request(dl, headers=HEADERS)
                with urllib.request.urlopen(req, timeout=30) as resp:
                    raw = resp.read()
                if len(raw) < 25_000:
                    continue
                with open(tmp, "wb") as f:
                    f.write(raw)
                subprocess.check_call(
                    ["sips", "-s", "format", "jpeg", "-s", "formatOptions", "84", "-Z", "1400", tmp, "--out", dest],
                    stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL,
                )
                os.remove(tmp)
                meta = ii.get("extmetadata", {})
                artist = clean_html(meta.get("Artist", {}).get("value", "")) or "Autor no especificado"
                lic = clean_html(meta.get("LicenseShortName", {}).get("value", "")) or "Wikimedia Commons"
                print(f"[OK] {key:22s} <- {t} ({w}x{h}, r={r:.2f})")
                return {
                    "title": t,
                    "credit": f"{artist} ({lic}) · Wikimedia Commons",
                    "url": ii.get("descriptionurl", ""),
                    "w": w, "h": h,
                }
            except Exception as e:
                if os.path.exists(tmp):
                    os.remove(tmp)
                print(f"  [retry] {t}: {e}")
    print(f"[FAIL] {key}")
    return None


def main():
    meta = json.load(open(META_PATH, encoding="utf-8")) if os.path.exists(META_PATH) else {"catalog": {}, "schemas": {}}
    for job in JOBS:
        r = run_job(*job)
        if r:
            meta[job[0]][job[1]] = r
            with open(META_PATH, "w", encoding="utf-8") as f:
                json.dump(meta, f, ensure_ascii=False, indent=2)

if __name__ == "__main__":
    main()
