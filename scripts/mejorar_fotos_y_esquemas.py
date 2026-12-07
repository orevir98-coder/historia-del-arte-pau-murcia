#!/usr/bin/env python3
"""
Descarga por lotes respetando los límites de Wikimedia Commons las fotografías
frontales restantes del catálogo y las fotografías reales para los esquemas
visuales de Periodos y estilos.
"""
import json
import os
import re
import subprocess
import time
import urllib.error
import urllib.parse
import urllib.request

BASE = "/Users/alfredoriverorodriguez/.gemini/antigravity/scratch/historia_del_arte_pau_murcia"
OBRAS_DIR = os.path.join(BASE, "assets", "obras")
ESQUEMAS_DIR = os.path.join(BASE, "assets", "esquemas")
META_PATH = os.path.join(BASE, "datos", "upgrades_visuales.json")
os.makedirs(ESQUEMAS_DIR, exist_ok=True)

HEADERS = {
    "User-Agent": "HistoriaDelArtePAUApp/2.1 (https://orevir98-coder.github.io/historia-del-arte-pau-murcia/; educational non-commercial)"
}

TARGETS = [
    # Remaining 6 catalog upgrades (imafronte_murcia & partenon already verified!)
    ("catalog", "teatro_cartagena", os.path.join(OBRAS_DIR, "teatro_cartagena.jpg"), [
        "File:Teatro_Romano_de_Cartagena,_España,_2014-05-23,_DD_04.JPG",
        "File:Teatro_Romano_de_Cartagena,_España,_2014-05-23,_DD_01.JPG",
        "File:Teatro_Romano_de_Cartagena_(España).jpg",
        "File:Teatro_romano_de_Cartagena.jpg",
        "File:Cartagena_Roman_Theatre.jpg",
    ], "Teatro Romano de Cartagena", 1.10, 1.75),

    ("catalog", "doriforo", os.path.join(OBRAS_DIR, "doriforo.jpg"), [
        "File:Doryphoros_MAN_Napoli_Inv6011-2.jpg",
        "File:Doryphoros_MAN_Napoli_Inv6011.jpg",
        "File:Napoli_Museo_Archeologico_Nazionale_-_Doriforo.jpg",
    ], "Doryphoros MAN Napoli", 0.42, 0.90),

    ("catalog", "coliseo", os.path.join(OBRAS_DIR, "coliseo.jpg"), [
        "File:Colosseo_2020.jpg",
        "File:Colosseum_in_Rome,_Italy_-_April_2007.jpg",
        "File:Colosseo_2008.jpg",
    ], "Colosseo Rome daytime", 1.20, 1.75),

    ("catalog", "mezquita_cordoba", os.path.join(OBRAS_DIR, "mezquita_cordoba.jpg"), [
        "File:Mezquita_de_Córdoba_desde_el_interior.jpg",
        "File:Mosque_Cordoba.jpg",
        "File:Interior_of_the_Great_Mosque_of_Cordoba.jpg",
    ], "Mezquita de Cordoba interior arcos", 1.10, 1.70),

    ("catalog", "patio_leones", os.path.join(OBRAS_DIR, "patio_leones.jpg"), [
        "File:Patio_de_los_Leones,_Alhambra,_Granada.jpg",
        "File:Courtyard_of_the_Lions,_Alhambra.jpg",
        "File:Alhambra_Patio_de_los_Leones.jpg",
    ], "Patio de los Leones Alhambra", 1.10, 1.75),

    ("catalog", "santa_maria_naranco", os.path.join(OBRAS_DIR, "santa_maria_naranco.jpg"), [
        "File:Santa_María_del_Naranco_-_fachada_oriental.jpg",
        "File:Santa_María_del_Naranco,_Oviedo,_Asturias.jpg",
        "File:Santa_Maria_del_Naranco.jpg",
        "File:Santa_María_del_Naranco_01.jpg",
    ], "Santa Maria del Naranco Oviedo", 1.05, 1.75),

    # Schema real photos
    ("schemas", "orden_dorico", os.path.join(ESQUEMAS_DIR, "orden_dorico.jpg"), [
        "File:Temple_of_Hephaestus,_Athens,_Greece.jpg",
        "File:Hephaisteion_Athens_2019.jpg",
        "File:Temple_of_Hephaestus_Athens.jpg",
    ], "Temple of Hephaestus Athens Doric", 1.00, 1.75),

    ("schemas", "orden_jonico", os.path.join(ESQUEMAS_DIR, "orden_jonico.jpg"), [
        "File:Erechtheion_Ionic_capitals.jpg",
        "File:Ionic_capitals_of_the_Erechtheion.jpg",
        "File:Erechtheion_east_porch.jpg",
    ], "Erechtheion Ionic capital", 0.70, 1.75),

    ("schemas", "orden_corintio", os.path.join(ESQUEMAS_DIR, "orden_corintio.jpg"), [
        "File:Maison_Carrée_Corinthian_capitals.jpg",
        "File:Temple_of_Olympian_Zeus_Athens_columns.jpg",
        "File:Corinthian_capital_Olympieion.jpg",
    ], "Corinthian capital temple columns", 0.70, 1.75),

    ("schemas", "planta_templo_griego", os.path.join(ESQUEMAS_DIR, "planta_templo_griego.jpg"), [
        "File:Acropolis_of_Athens_aerial_view.jpg",
        "File:Acropolis_Athens_aerial.jpg",
        "File:Parthenon_aerial_view.jpg",
    ], "Acropolis Parthenon aerial", 1.05, 1.80),

    ("schemas", "planta_cruz_latina", os.path.join(ESQUEMAS_DIR, "planta_cruz_latina.jpg"), [
        "File:Cathédrale_d'Amiens_-_vue_aérienne.jpg",
        "File:Amiens_Cathedral_aerial_view.jpg",
        "File:Cathedrale_Notre-Dame_de_Chartres_vue_aerienne.jpg",
    ], "Cathedral aerial view cross France", 1.00, 1.80),

    ("schemas", "planta_centralizada", os.path.join(ESQUEMAS_DIR, "planta_centralizada.jpg"), [
        "File:Pantheon_Rome_dome.jpg",
        "File:Pantheon_dome_interior.jpg",
        "File:Roma_Pantheon_cupola.jpg",
    ], "Pantheon Rome dome oculus", 1.00, 1.75),
]


def api_json(params, retries=4):
    qs = urllib.parse.urlencode(params)
    url = f"https://commons.wikimedia.org/w/api.php?{qs}"
    for attempt in range(retries):
        time.sleep(1.8 + attempt * 2.5)
        try:
            req = urllib.request.Request(url, headers=HEADERS)
            with urllib.request.urlopen(req, timeout=25) as r:
                return json.loads(r.read().decode("utf-8"))
        except urllib.error.HTTPError as e:
            if e.code == 429:
                wait = 6 * (attempt + 1)
                print(f"    [429] backing off {wait}s...")
                time.sleep(wait)
                continue
            raise
    return {}


def batch_info(titles):
    if not titles:
        return []
    data = api_json({
        "action": "query",
        "titles": "|".join(titles[:10]),
        "prop": "imageinfo",
        "iiprop": "url|size|mime|extmetadata",
        "iiurlwidth": 1280,
        "format": "json",
    })
    pages = data.get("query", {}).get("pages", {})
    out = []
    for pid, page in pages.items():
        if int(pid) < 0 or "imageinfo" not in page:
            continue
        ii = page["imageinfo"][0]
        if ii.get("mime") not in ("image/jpeg", "image/png"):
            continue
        w, h = ii.get("width", 0), ii.get("height", 0)
        if max(w, h) < 850 or h == 0:
            continue
        out.append({
            "title": page["title"],
            "w": w, "h": h, "ratio": w / h,
            "size": ii.get("size", 0),
            "thumburl": ii.get("thumburl"),
            "url": ii.get("url"),
            "desc_url": ii.get("descriptionurl", ""),
            "meta": ii.get("extmetadata", {}),
        })
    return out


def search_titles(query):
    data = api_json({
        "action": "query",
        "list": "search",
        "srsearch": query,
        "srnamespace": 6,
        "srlimit": 10,
        "format": "json",
    })
    return [x["title"] for x in data.get("query", {}).get("search", [])]


def clean_html(s):
    return re.sub(r"<[^>]+>", "", s or "").strip()


def download_best(dest, infos, min_r, max_r):
    bad = ["360", "equirectangular", "panorama", "pano", "night", "noche", "back", "rear", "model", "maquette", "drawing", "sketch", "map", "logo", "stamp", "coin", "plan_"]
    for info in infos:
        tl = info["title"].lower()
        if any(b in tl for b in bad):
            continue
        r = info["ratio"]
        if not (min_r <= r <= max_r):
            continue
        dl_url = info["thumburl"] or (info["url"] if info["size"] < 15_000_000 else None)
        if not dl_url:
            continue
        tmp = dest + ".tmp"
        for attempt in range(3):
            time.sleep(1.5 + attempt * 2)
            try:
                req = urllib.request.Request(dl_url, headers=HEADERS)
                with urllib.request.urlopen(req, timeout=30) as resp:
                    raw = resp.read()
                if len(raw) < 20_000:
                    break
                with open(tmp, "wb") as f:
                    f.write(raw)
                subprocess.check_call(
                    ["sips", "-s", "format", "jpeg", "-s", "formatOptions", "84", "-Z", "1400", tmp, "--out", dest],
                    stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL,
                )
                os.remove(tmp)
                artist = clean_html(info["meta"].get("Artist", {}).get("value", "")) or "Autor no especificado"
                lic = clean_html(info["meta"].get("LicenseShortName", {}).get("value", "")) or "Wikimedia Commons"
                return {
                    "title": info["title"],
                    "credit": f"{artist} ({lic}) · Wikimedia Commons",
                    "url": info["desc_url"],
                    "w": info["w"], "h": info["h"],
                }
            except urllib.error.HTTPError as e:
                if e.code == 429:
                    time.sleep(8 * (attempt + 1))
                    continue
                if os.path.exists(tmp):
                    os.remove(tmp)
                break
            except Exception:
                if os.path.exists(tmp):
                    os.remove(tmp)
                break
    return None


def main():
    if os.path.exists(META_PATH):
        with open(META_PATH, encoding="utf-8") as f:
            meta = json.load(f)
    else:
        meta = {"catalog": {}, "schemas": {}}

    for section, key, dest, cands, query, min_r, max_r in TARGETS:
        infos = batch_info(cands)
        res = download_best(dest, infos, min_r, max_r)
        if not res:
            found = search_titles(query)
            infos2 = batch_info(found)
            res = download_best(dest, infos2, min_r, max_r)
        if res:
            meta[section][key] = res
            print(f"[OK] {key:22s} <- {res['title']} ({res['w']}x{res['h']})")
        else:
            print(f"[FAIL] {key}")
        with open(META_PATH, "w", encoding="utf-8") as f:
            json.dump(meta, f, ensure_ascii=False, indent=2)


if __name__ == "__main__":
    main()
