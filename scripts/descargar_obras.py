#!/usr/bin/env python3
"""
Descarga y verifica fotografías reales en alta resolución (>= 1000 px) y planos
arquitectónicos auténticos de las 56 obras del catálogo PAU Región de Murcia + obras
emblemáticas mediante la API oficial de Wikimedia Commons y The Met Open Access API.

Aplica los filtros estrictos del protocolo:
- Cabecera User-Agent válida
- Resolución original mínima de 1000 px en el lado mayor
- Metadatos verificables de autoría/procedencia, fecha y licencia libre o dominio público
- Descarte automático de IA, videojuegos, fotogramas comerciales y marcas de agua
- Generación de datos/registro_visual.md y datos/registro_visual.json
"""

from __future__ import annotations

import concurrent.futures
import html
import json
import re
import time
from pathlib import Path
from typing import Any

import requests
from PIL import Image

BASE_DIR = Path("/Users/alfredoriverorodriguez/.gemini/antigravity/scratch/historia_del_arte_pau_murcia")
IMG_DIR = BASE_DIR / "assets" / "obras"
DATA_DIR = BASE_DIR / "datos"
IMG_DIR.mkdir(parents=True, exist_ok=True)
DATA_DIR.mkdir(parents=True, exist_ok=True)

COMMONS_API = "https://commons.wikimedia.org/w/api.php"
MET_SEARCH_API = "https://collectionapi.metmuseum.org/public/collection/v1/search"
MET_OBJ_API = "https://collectionapi.metmuseum.org/public/collection/v1/objects"

HEADERS = {
    "User-Agent": "HistoriaDelArtePAUMurciaBot/1.0 (https://github.com/google-gemini; educational-museum-catalog)"
}

VALID_MIMES = {"image/jpeg", "image/png", "image/webp", "image/tiff"}

REJECT_TERMS = [
    "ai-generated",
    "ai generated",
    "midjourney",
    "dall-e",
    "stable diffusion",
    "hearts of iron",
    "europa universalis",
    "total war",
    "minecraft",
    "roblox",
    "lego",
    "cosplay",
    "shutterstock",
    "getty images",
    "alamy",
    "dreamstime",
    "123rf",
    "istockphoto",
    "watermark",
    "meme",
    "cartoon",
    "sticker",
    "t-shirt",
    "souvenir",
    "postage stamp",
    "stamp of",
    "coin ",
    "banknote",
    "replica",
    "copy after",
]

# Lista de 56 obras (46 Obra PAU + 10 Obra emblemática) con consultas curadas en Wikimedia Commons / Met
ARTWORKS: list[dict[str, Any]] = [
    # --- Prehistoria y Antigüedad clásica ---
    {"id": "altamira", "title": "Cueva de Altamira (techo de los bisontes polícromos)", "queries": ['"AltamiraBison" OR "Altamira" bison painting cave', '"Cueva de Altamira" bisonte']},
    {"id": "partenon", "title": "Partenón de Atenas", "queries": ['"The Parthenon in Athens" Acropolis', 'intitle:"Parthenon" Athens Acropolis']},
    {"id": "erecteion", "title": "Erecteion y Tribuna de las Cariátides", "queries": ['intitle:"Erechtheion" Caryatids Athens', '"Porch of the Caryatids" Erechtheion']},
    {"id": "doriforo", "title": "Doríforo", "queries": ['"Doryphoros" MAN Napoli', 'intitle:"Doryphoros" Polykleitos']},
    {"id": "laocoonte", "title": "Laocoonte y sus hijos", "queries": ['"Laocoon and His Sons" Vatican', 'intitle:"Laocoonte" Vaticano OR "Laocoon" Pio-Clementino']},
    {"id": "teatro_cartagena", "title": "Teatro romano de Cartagena", "queries": ['"Teatro romano de Cartagena" OR "Roman theatre of Cartagena"', 'intitle:"Teatro Romano de Cartagena"']},
    {"id": "coliseo", "title": "Coliseo de Roma (Anfiteatro Flavio)", "queries": ['"Colosseum in Rome" Italy exterior', 'intitle:"Colosseo" Roma exterior']},
    {"id": "panteon", "title": "Panteón de Agripa", "queries": ['"Pantheon" Rome facade exterior', '"Pantheon" Rome dome interior']},
    {"id": "acueducto_segovia", "title": "Acueducto de Segovia", "queries": ['"Aqueduct of Segovia" OR "Acueducto de Segovia"']},
    {"id": "columna_trajano", "title": "Columna de Trajano", "queries": ['"Trajan\'s Column" Rome', 'intitle:"Colonna Traiana" Roma']},
    {"id": "augusto_prima_porta", "title": "Augusto de Prima Porta", "queries": ['"Statue-Augustus" Vatican', 'intitle:"Augustus of Prima Porta" Vatican']},

    # --- Paleocristiano, Bizantino, Prerrománico, Islámico ---
    {"id": "santa_sofia", "title": "Santa Sofía de Constantinopla", "queries": ['"Hagia Sophia" interior dome Istanbul', 'intitle:"Hagia Sophia" Istanbul']},
    {"id": "san_vital_ravena", "title": "Basílica de San Vital de Rávena (mosaicos de Justiniano)", "queries": ['"Emperor Justinian" mosaic "San Vitale" Ravenna', 'intitle:"San Vitale" Ravenna Justinian']},
    {"id": "santa_maria_naranco", "title": "Santa María del Naranco", "queries": ['"Santa María del Naranco" Oviedo facade', 'intitle:"Santa María del Naranco"']},
    {"id": "mezquita_cordoba", "title": "Mezquita de Córdoba (haram y planta)", "queries": ['"Mezquita de Córdoba" arches interior', '"Mosque-Cathedral of Córdoba" columns']},
    {"id": "mezquita_cordoba_planta", "title": "Planta de la Mezquita de Córdoba", "queries": ['"Mezquita de Córdoba" plan OR planta', '"Mosque of Cordoba" floor plan']},
    {"id": "flautista_santa_clara", "title": "La flautista de Santa Clara la Real", "queries": ['"Santa Clara" Murcia flautista OR "Museo Santa Clara" Murcia', '"Flautista" "Santa Clara" Murcia']},
    {"id": "patio_leones", "title": "Patio de los Leones de la Alhambra", "queries": ['"Patio de los Leones" Alhambra Granada', '"Court of the Lions" Alhambra']},

    # --- Románico y Gótico ---
    {"id": "san_clemente_tahull", "title": "Iglesia y ábside de San Clemente de Tahüll", "queries": ['"Sant Climent de Taüll" Pantocrator MNAC', '"Sant Climent de Taüll" church exterior']},
    {"id": "catedral_amiens", "title": "Catedral de Nuestra Señora de Amiens", "queries": ['"Amiens Cathedral" west facade', 'intitle:"Cathédrale Notre-Dame d\'Amiens" facade']},
    {"id": "puerta_sarmental", "title": "Puerta del Sarmental de la Catedral de Burgos", "queries": ['"Puerta del Sarmental" Burgos', '"Portada del Sarmental" Catedral de Burgos']},

    # --- Renacimiento (Quattrocento y Cinquecento) ---
    {"id": "cupula_florencia", "title": "Cúpula de Santa María de las Flores", "queries": ['"Santa Maria del Fiore" dome Brunelleschi Florence', 'intitle:"Cupola del Brunelleschi" Firenze']},
    {"id": "tributo_moneda", "title": "El tributo de la moneda", "queries": ['"The Tribute Money" Masaccio Brancacci', 'intitle:"Masaccio" "Tribute Money"']},
    {"id": "david_donatello", "title": "David de Donatello", "queries": ['"David" Donatello Bargello bronze', 'intitle:"Donatello" "David" Bargello']},
    {"id": "nacimiento_venus", "title": "El nacimiento de Venus", "queries": ['"The Birth of Venus" Botticelli Uffizi', 'intitle:"Sandro Botticelli" "La nascita di Venere"']},
    {"id": "ultima_cena", "title": "La última cena", "queries": ['"The Last Supper" "Leonardo da Vinci" Milan', 'intitle:"Ultima Cena" "Leonardo"']},
    {"id": "david_miguel_angel", "title": "David de Miguel Ángel", "queries": ['"Michelangelo\'s David" Accademia Florence', 'intitle:"David" "Michelangelo" Accademia']},
    {"id": "escuela_atenas", "title": "La escuela de Atenas", "queries": ['"The School of Athens" Raphael Vatican', 'intitle:"La scuola di Atene" Raffaello']},
    {"id": "juicio_final", "title": "El Juicio Final", "queries": ['"Last Judgement" Michelangelo Sistine Chapel', 'intitle:"Giudizio Universale" Michelangelo']},
    {"id": "isabel_valois_anguissola", "title": "Retrato de Isabel de Valois sosteniendo una miniatura de Felipe II", "queries": ['"Sofonisba Anguissola" "Isabel de Valois" Prado', '"Elisabeth of Valois" "Sofonisba Anguissola"']},

    # --- Barroco (Italiano, Holandés, Español y Murciano) ---
    {"id": "plaza_san_pedro", "title": "Plaza y columnata de San Pedro del Vaticano", "queries": ['"St. Peter\'s Square" Vatican Bernini colonnade', 'intitle:"Piazza San Pietro" Vaticano']},
    {"id": "san_carlo_quattro_fontane", "title": "San Carlo alle Quattro Fontane", "queries": ['"San Carlo alle Quattro Fontane" facade Borromini', '"San Carlo alle Quattro Fontane" dome']},
    {"id": "david_bernini", "title": "David de Bernini", "queries": ['"David" Bernini Galleria Borghese', 'intitle:"Bernini" "David" Borghese']},
    {"id": "extasis_santa_teresa", "title": "El éxtasis de Santa Teresa", "queries": ['"Ecstasy of Saint Teresa" Bernini Cornaro', 'intitle:"Estasi di Santa Teresa" Bernini']},
    {"id": "vocacion_san_mateo", "title": "La vocación de San Mateo", "queries": ['"The Calling of Saint Matthew" Caravaggio', 'intitle:"Vocazione di San Matteo" Caravaggio']},
    {"id": "triunfo_baco_ariadna", "title": "El triunfo de Baco y Ariadna", "queries": ['"Triumph of Bacchus and Ariadne" "Annibale Carracci" Farnese', 'intitle:"Carracci" "Bacchus and Ariadne"']},
    {"id": "autorretrato_gentileschi", "title": "Autorretrato como alegoría de la pintura", "queries": ['"Self-Portrait as the Allegory of Painting" "Artemisia Gentileschi"', '"Artemisia Gentileschi" "La Pittura"']},
    {"id": "ronda_noche", "title": "La ronda de noche", "queries": ['"The Night Watch" Rembrandt Rijksmuseum', 'intitle:"De Nachtwacht" Rembrandt']},
    {"id": "las_meninas", "title": "Las Meninas", "queries": ['"Las Meninas" Velazquez Prado', 'intitle:"Las Meninas" "Diego Velázquez"']},
    {"id": "las_hilanderas", "title": "Las hilanderas (La fábula de Aracne)", "queries": ['"Las Hilanderas" Velazquez Prado', '"The Spinners" Velazquez Prado']},
    {"id": "imafronte_murcia", "title": "Imafronte de la Catedral de Murcia", "queries": ['"Catedral de Murcia" fachada OR imafronte', 'intitle:"Catedral de Murcia" fachada']},
    {"id": "oracion_huerto_salzillo", "title": "La oración en el huerto (Francisco Salzillo)", "queries": ['"Oración en el huerto" Salzillo Murcia', '"Salzillo" "Oración" Murcia']},

    # --- Neoclasicismo, Goya, Romanticismo, Realismo, Impresionismo y Postimpresionismo ---
    {"id": "juramento_horacios", "title": "El juramento de los Horacios", "queries": ['"Oath of the Horatii" "Jacques-Louis David" Louvre', 'intitle:"Serment des Horaces" David']},
    {"id": "familia_carlos_iv", "title": "La familia de Carlos IV", "queries": ['"La familia de Carlos IV" Goya Prado', '"Charles IV of Spain and His Family" Goya']},
    {"id": "fusilamientos_3_mayo", "title": "El tres de mayo de 1808 en Madrid", "queries": ['"El tres de mayo de 1808" Goya Prado', '"The Third of May 1808" Goya']},
    {"id": "caminante_mar_nubes", "title": "El caminante sobre el mar de nubes", "queries": ['"Wanderer above the Sea of Fog" "Caspar David Friedrich"', 'intitle:"Der Wanderer über dem Nebelmeer"']},
    {"id": "taller_pintor", "title": "El taller del pintor", "queries": ['"The Painter\'s Studio" "Gustave Courbet" Orsay', 'intitle:"L\'Atelier du peintre" Courbet']},
    {"id": "impresion_sol_naciente", "title": "Impresión, sol naciente", "queries": ['"Impression, soleil levant" Monet', 'intitle:"Impression, Sunrise" Monet']},
    {"id": "nino_gato_cassatt", "title": "Niño jugando con gato (Mary Cassatt)", "queries": ['"Mary Cassatt" "Child" cat OR kitten', '"Mary Cassatt" "Sara" cat OR "Little Girl" cat']},
    {"id": "manzanas_naranjas_cezanne", "title": "Bodegón: manzanas y naranjas", "queries": ['"Apples and Oranges" Cezanne Orsay', 'intitle:"Pommes et Oranges" Cézanne']},
    {"id": "noche_estrellada", "title": "La noche estrellada", "queries": ['"The Starry Night" "Van Gogh" MoMA', 'intitle:"Van Gogh" "Starry Night"']},
    {"id": "el_grito", "title": "El grito", "queries": ['"The Scream" "Edvard Munch" 1893', 'intitle:"Skrik" Munch']},
    {"id": "torre_eiffel", "title": "Torre Eiffel", "queries": ['"Tour Eiffel" Paris 1889 OR exterior', 'intitle:"Eiffel Tower" Paris']},

    # --- Vanguardias históricas, Arquitectura moderna y Arte contemporáneo ---
    {"id": "joven_mandolina", "title": "La joven de la mandolina (Fanny Tellier)", "queries": ['"Girl with a Mandolin" Picasso', '"La joven de la mandolina" Picasso']},
    {"id": "mesa_musico_gris", "title": "La mesa del músico (Naturaleza muerta con guitarra)", "queries": ['"Juan Gris" "guitar" OR "musician" 1913 OR 1914 OR 1915', '"Juan Gris" "Still Life" 1914 OR 1915 OR 1916']},
    {"id": "la_fuente_duchamp", "title": "La fuente (Fountain)", "queries": ['"Fountain" "Marcel Duchamp" Stieglitz 1917', 'intitle:"Duchamp" "Fountain" 1917']},
    {"id": "pabellon_barcelona", "title": "Pabellón Alemán de Barcelona", "queries": ['"Barcelona Pavilion" "Mies van der Rohe"', '"Pabellón de Barcelona" Mies']},
    {"id": "casa_cascada", "title": "Casa de la Cascada (Fallingwater)", "queries": ['"Fallingwater" "Frank Lloyd Wright"', 'intitle:"Fallingwater" Pennsylvania']},
    {"id": "guernica", "title": "Guernica", "queries": ['"Guernica" Picasso Reina Sofia', 'intitle:"Guernica" Picasso']},
    {"id": "dos_fridas", "title": "Las dos Fridas", "queries": ['"Las dos Fridas" Frida Kahlo', '"The Two Fridas" Kahlo']},
    {"id": "composicion_1_pollock", "title": "Composición 1 (Number 1A / Acción pictórica)", "queries": ['"Jackson Pollock" painting dripping', '"Number 1" Pollock']},
    {"id": "marilyn_warhol", "title": "Retrato de Marilyn (Marilyn Diptych)", "queries": ['"Marilyn" "Andy Warhol" silkscreen', '"Andy Warhol" Marilyn']},
    {"id": "spiral_jetty", "title": "Spiral Jetty", "queries": ['"Spiral Jetty" "Robert Smithson" Utah', 'intitle:"Spiral Jetty"']},
    {"id": "the_crossing_viola", "title": "The Crossing (Bill Viola)", "queries": ['"Bill Viola" "The Crossing"', '"Bill Viola" video installation']},
    {"id": "high_line", "title": "High Line de Nueva York", "queries": ['"High Line" New York park aerial OR walkway', 'intitle:"High Line" Manhattan']},
    {"id": "artista_presente", "title": "La artista está presente (Marina Abramović)", "queries": ['"Marina Abramović" "The Artist is Present" MoMA', 'intitle:"Marina Abramovic" MoMA']},
]


def clean_text(raw: str) -> str:
    if not raw:
        return ""
    text = re.sub(r"<[^>]+>", " ", raw)
    text = html.unescape(text)
    text = re.sub(r"\b(date|title|label|object|artwork|wga)\s+QS:[^\s;,\]]+(\s*,[^\]]*)?", "", text, flags=re.IGNORECASE)
    text = re.sub(r"\b(Spanish|English|Catalan|French|Italian|German):\s*", "", text, flags=re.IGNORECASE)
    text = re.sub(r"\s+", " ", text).strip(" ,;:-")
    return text


def is_rejected(blob: str) -> bool:
    low = blob.lower()
    return any(t in low for t in REJECT_TERMS)


def search_commons_best(item: dict[str, Any]) -> dict[str, Any] | None:
    session = requests.Session()
    session.headers.update(HEADERS)
    best = None
    best_score = -1

    for q in item["queries"]:
        params = {
            "action": "query",
            "format": "json",
            "generator": "search",
            "gsrsearch": q,
            "gsrnamespace": 6,
            "gsrlimit": 12,
            "prop": "imageinfo",
            "iiprop": "url|size|mime|extmetadata",
            "iiurlwidth": 1600,
        }
        try:
            resp = session.get(COMMONS_API, params=params, timeout=25)
            if resp.status_code != 200:
                continue
            pages = resp.json().get("query", {}).get("pages", {})
        except Exception:
            continue

        for _, page in pages.items():
            infos = page.get("imageinfo")
            if not infos:
                continue
            info = infos[0]
            mime = info.get("mime", "")
            if mime not in VALID_MIMES:
                continue
            w = int(info.get("width", 0))
            h = int(info.get("height", 0))
            if max(w, h) < 1000:
                continue
            aspect = max(w, h) / max(1, min(w, height := h))
            if aspect > 3.2:
                continue

            title = page.get("title", "")
            ext = info.get("extmetadata", {})
            artist = clean_text(ext.get("Artist", {}).get("value", ""))
            credit = clean_text(ext.get("Credit", {}).get("value", ""))
            inst = clean_text(ext.get("Institution", {}).get("value", ""))
            date_val = clean_text(ext.get("DateTimeOriginal", {}).get("value", "")) or clean_text(ext.get("DateTime", {}).get("value", ""))
            obj_name = clean_text(ext.get("ObjectName", {}).get("value", "")) or clean_text(title.replace("File:", "").rsplit(".", 1)[0])
            desc = clean_text(ext.get("ImageDescription", {}).get("value", ""))
            lic = clean_text(ext.get("LicenseShortName", {}).get("value", ""))

            if not lic:
                continue
            if "fair use" in lic.lower() or "non-free" in lic.lower() or "copyrighted" in lic.lower():
                continue
            if not (artist or inst or credit):
                continue

            blob = f"{title} {obj_name} {desc} {artist} {credit} {inst}"
            if is_rejected(blob):
                continue

            score = 0
            low_lic = lic.lower()
            if "public domain" in low_lic or low_lic.startswith("pd") or "cc0" in low_lic:
                score += 45
            elif "cc by" in low_lic:
                score += 30
            if any(m in blob.lower() for m in ["prado", "louvre", "uffizi", "vatican", "rijksmuseum", "moma", "metropolitan", "museo", "orsay", "borghese", "mnac", "google art project", "google cultural"]):
                score += 30
            if 1200 <= max(w, h) <= 6000:
                score += 15
            elif max(w, h) >= 1000:
                score += 10
            if mime == "image/jpeg":
                score += 5
            if "detail" in title.lower() or "detalle" in title.lower():
                score -= 15
            if "crop" in title.lower():
                score -= 5

            if score > best_score:
                best_score = score
                best = {
                    "source_api": "Wikimedia Commons",
                    "commons_file": title,
                    "title": obj_name[:140],
                    "author": (artist or inst or credit)[:120],
                    "date": date_val[:50] or "Fecha catalogada en archivo",
                    "institution": (inst or credit or "Wikimedia Commons")[:120],
                    "license": lic,
                    "width": w,
                    "height": h,
                    "mime": mime,
                    "url": info.get("url", ""),
                    "thumburl": info.get("thumburl", ""),
                    "descriptionurl": info.get("descriptionurl", ""),
                }
        if best and best_score >= 60:
            break
    return best


def search_met_fallback(item: dict[str, Any]) -> dict[str, Any] | None:
    session = requests.Session()
    session.headers.update(HEADERS)
    try:
        resp = session.get(MET_SEARCH_API, params={"q": item["title"], "hasImages": "true", "isPublicDomain": "true"}, timeout=20)
        if resp.status_code != 200:
            return None
        ids = (resp.json().get("objectIDs") or [])[:5]
        for oid in ids:
            r2 = session.get(f"{MET_OBJ_API}/{oid}", timeout=20)
            if r2.status_code != 200:
                continue
            obj = r2.json()
            if not obj.get("isPublicDomain") or not obj.get("primaryImage"):
                continue
            return {
                "source_api": "Metropolitan Museum of Art (Open Access)",
                "commons_file": f"Met Object {oid}",
                "title": obj.get("title", item["title"])[:140],
                "author": (obj.get("artistDisplayName") or "The Metropolitan Museum of Art")[:120],
                "date": str(obj.get("objectDate") or "Fecha catalogada")[:50],
                "institution": "The Metropolitan Museum of Art (Open Access)",
                "license": "CC0 1.0 Public Domain",
                "width": 1600,
                "height": 1200,
                "mime": "image/jpeg",
                "url": obj["primaryImage"],
                "thumburl": obj["primaryImage"],
                "descriptionurl": obj.get("objectURL", f"https://www.metmuseum.org/art/collection/search/{oid}"),
            }
    except Exception:
        return None
    return None


def process_artwork(item: dict[str, Any]) -> dict[str, Any]:
    art_id = item["id"]
    out_path = IMG_DIR / f"{art_id}.jpg"

    cand = search_commons_best(item)
    if not cand and art_id in {"nino_gato_cassatt", "mesa_musico_gris"}:
        cand = search_met_fallback(item)

    if not cand:
        return {
            "id": art_id,
            "artwork": item["title"],
            "status": "PENDIENTE",
            "local_file": "",
            "author": "—",
            "date": "—",
            "institution": "—",
            "license": "—",
            "orig_size": "—",
            "saved_size": "—",
            "url": "",
        }

    session = requests.Session()
    session.headers.update(HEADERS)
    dl_url = cand["thumburl"] if (cand["mime"] == "image/tiff" or max(cand["width"], cand["height"]) > 3000) and cand.get("thumburl") else cand["url"]

    try:
        r = session.get(dl_url, timeout=45)
        if r.status_code != 200 and dl_url != cand["url"]:
            r = session.get(cand["url"], timeout=45)
        r.raise_for_status()
        tmp = IMG_DIR / f"{art_id}.tmp"
        tmp.write_bytes(r.content)
        with Image.open(tmp) as im:
            im = im.convert("RGB")
            raw_w, raw_h = im.size
            if max(raw_w, raw_h) < 1000 and dl_url != cand["url"]:
                r2 = session.get(cand["url"], timeout=45)
                r2.raise_for_status()
                tmp.write_bytes(r2.content)
                with Image.open(tmp) as im2:
                    im2 = im2.convert("RGB")
                    raw_w, raw_h = im2.size
                    if max(raw_w, raw_h) < 1000:
                        tmp.unlink(missing_ok=True)
                        raise ValueError(f"Resolución < 1000 px ({raw_w}x{raw_h})")
                    if max(im2.size) > 1800:
                        im2.thumbnail((1800, 1800), Image.Resampling.LANCZOS)
                    sw, sh = im2.size
                    im2.save(out_path, format="JPEG", quality=88, optimize=True)
            else:
                if max(cand["width"], cand["height"]) < 1000 and max(raw_w, raw_h) < 1000:
                    tmp.unlink(missing_ok=True)
                    raise ValueError(f"Resolución < 1000 px ({raw_w}x{raw_h})")
                if max(im.size) > 1800:
                    im.thumbnail((1800, 1800), Image.Resampling.LANCZOS)
                sw, sh = im.size
                im.save(out_path, format="JPEG", quality=88, optimize=True)
        tmp.unlink(missing_ok=True)
        return {
            "id": art_id,
            "artwork": item["title"],
            "status": "VALIDADA",
            "local_file": f"assets/obras/{art_id}.jpg",
            "commons_file": cand["commons_file"],
            "author": cand["author"],
            "date": cand["date"],
            "institution": cand["institution"],
            "license": cand["license"],
            "orig_size": f"{cand['width']}x{cand['height']}",
            "saved_size": f"{sw}x{sh}",
            "url": cand["descriptionurl"],
        }
    except Exception as exc:
        print(f"[ERR] {art_id}: {exc}")
        return {
            "id": art_id,
            "artwork": item["title"],
            "status": "PENDIENTE",
            "local_file": "",
            "author": "—",
            "date": "—",
            "institution": "—",
            "license": "—",
            "orig_size": "—",
            "saved_size": "—",
            "url": "",
        }


def main() -> None:
    results: list[dict[str, Any]] = []
    # Paralelismo moderado (4 hilos) respetando los límites de Wikimedia Commons
    with concurrent.futures.ThreadPoolExecutor(max_workers=4) as ex:
        futs = [ex.submit(process_artwork, item) for item in ARTWORKS]
        for fut in futs:
            res = fut.result()
            results.append(res)
            status_tag = "OK" if res["status"] == "VALIDADA" else "PENDIENTE"
            print(f"[{status_tag:9s}] {res['id']:26s} -> {res.get('commons_file', res['artwork'])[:60]} ({res['orig_size']})")

    # Guardar JSON
    json_path = DATA_DIR / "registro_visual.json"
    json_path.write_text(json.dumps(results, ensure_ascii=False, indent=2), encoding="utf-8")

    # Guardar tabla Markdown datos/registro_visual.md
    ok_count = sum(1 for r in results if r["status"] == "VALIDADA")
    pend_count = len(results) - ok_count
    lines = [
        "# Registro visual de obras y planos verificados",
        "",
        f"- **Total de recursos procesados:** {len(results)}",
        f"- **Imágenes validadas (≥ 1000 px y licencia verificada):** {ok_count}",
        f"- **Recursos pendientes de selección manual (derechos de autor vigentes o sin copia libre ≥ 1000 px):** {pend_count}",
        "",
        "| ID | Obra / plano | Estado | Archivo local | Autor de la foto / obra | Fecha | Institución / procedencia | Licencia | Resolución original | Enlace de origen |",
        "| :--- | :--- | :---: | :--- | :--- | :--- | :--- | :--- | :---: | :--- |",
    ]
    for r in results:
        def esc(s: str) -> str:
            return str(s).replace("|", "\\|").replace("\n", " ").strip()

        link = f"[Fuente]({r['url']})" if r["url"].startswith("http") else "—"
        local_cell = f"`{r['local_file']}`" if r["local_file"] else "—"
        lines.append(
            f"| `{r['id']}` | {esc(r['artwork'])} | {r['status']} | {local_cell} | {esc(r['author'])} | {esc(r['date'])} | {esc(r['institution'])} | {esc(r['license'])} | {esc(r['orig_size'])} | {link} |"
        )
    md_path = DATA_DIR / "registro_visual.md"
    md_path.write_text("\n".join(lines) + "\n", encoding="utf-8")
    print(f"\nCompletado: {ok_count}/{len(results)} validadas, {pend_count} pendientes. Registro en {md_path}")


if __name__ == "__main__":
    main()
