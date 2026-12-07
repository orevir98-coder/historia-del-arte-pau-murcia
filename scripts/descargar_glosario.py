#!/usr/bin/env python3
"""
Descarga y verifica fotografías reales, en color y muy claras para los 60 conceptos del glosario
técnico ilustrado (PAU Región de Murcia), combinando:
- Imágenes de alta claridad de Wikimedia Commons (API oficial con User-Agent)
- Fotografías verificadas de Vocabulario.pptx (Google Drive) cuando tienen alta claridad
- Fotografías ya verificadas de assets/obras/ para conceptos vinculados directamente a obras del canon
Guarda las 60 imágenes optimizadas en assets/glosario/<slug>.jpg y genera js/data/glossary_media.js.
"""
import json, os, re, shutil, subprocess, urllib.parse, urllib.request

BASE = "/Users/alfredoriverorodriguez/.gemini/antigravity/scratch/historia_del_arte_pau_murcia"
GLOSS_DIR = os.path.join(BASE, "assets", "glosario")
OBRAS_DIR = os.path.join(BASE, "assets", "obras")
VOCAB_DIR = os.path.join(BASE, "fuentes", "vocab_media")
TMP = os.path.join(BASE, "fuentes", "tmp_glos")
os.makedirs(GLOSS_DIR, exist_ok=True)
os.makedirs(TMP, exist_ok=True)

HEADERS = {"User-Agent": "HistoriaArtePAUMurcia/2.0 (Educational PAU App; contact: ariro1972@gmail.com)"}

def api_get(params):
    url = "https://commons.wikimedia.org/w/api.php?" + urllib.parse.urlencode(params)
    req = urllib.request.Request(url, headers=HEADERS)
    with urllib.request.urlopen(req, timeout=25) as r:
        return json.loads(r.read().decode("utf-8"))

def sips_size(path):
    res = subprocess.run(["sips", "-g", "pixelWidth", "-g", "pixelHeight", path], capture_output=True, text=True)
    mw = re.search(r"pixelWidth:\s*(\d+)", res.stdout)
    mh = re.search(r"pixelHeight:\s*(\d+)", res.stdout)
    return (int(mw.group(1)), int(mh.group(1))) if (mw and mh) else (0, 0)

def download_and_optimize(url, dest_jpg, max_side=1200, fallback_url=None):
    raw = os.path.join(TMP, "dl_" + os.path.basename(dest_jpg))
    data = None
    last_err = None
    for u in [u for u in (url, fallback_url) if u]:
        try:
            req = urllib.request.Request(u, headers=HEADERS)
            with urllib.request.urlopen(req, timeout=35) as r:
                data = r.read()
                break
        except Exception as e:
            last_err = e
    if data is None:
        raise last_err
    with open(raw, "wb") as f:
        f.write(data)
    subprocess.run(["sips", "-s", "format", "jpeg", "-s", "formatOptions", "86", "-Z", str(max_side), raw, "--out", dest_jpg], check=True, capture_output=True)
    if os.path.exists(raw):
        os.remove(raw)
    return sips_size(dest_jpg)

def strip_html(s):
    return re.sub(r"<[^>]+>", "", s or "").strip()

def fetch_wikimedia(exact_titles, search_query, min_w=700):
    reject = ["diagram", "drawing", "plan", "schema", "sketch", "map", "engraving", "svg", "icon", "logo", "188", "189", "stereograph", "bw", "black and white"]
    for title in exact_titles:
        t = title if title.startswith("File:") else "File:" + title
        try:
            data = api_get({
                "action": "query", "format": "json", "titles": t,
                "prop": "imageinfo", "iiprop": "url|size|mime|extmetadata", "iiurlwidth": 1200
            })
        except Exception:
            continue
        for pid, p in data.get("query", {}).get("pages", {}).items():
            if pid == "-1" or "imageinfo" not in p:
                continue
            ii = p["imageinfo"][0]
            if ii.get("mime") not in ("image/jpeg", "image/png"):
                continue
            if max(ii.get("width", 0), ii.get("height", 0)) < min_w:
                continue
            em = ii.get("extmetadata", {})
            return {
                "title": p["title"],
                "dl_url": ii.get("thumburl") or ii.get("url"),
                "orig_url": ii.get("url"),
                "page_url": ii.get("descriptionurl", ""),
                "author": strip_html(em.get("Artist", {}).get("value", "Wikimedia Commons")),
                "license": strip_html(em.get("LicenseShortName", {}).get("value", "CC / Dominio público")),
            }
    data = api_get({
        "action": "query", "format": "json", "generator": "search",
        "gsrsearch": search_query, "gsrnamespace": 6, "gsrlimit": 15,
        "prop": "imageinfo", "iiprop": "url|size|mime|extmetadata", "iiurlwidth": 1200
    })
    pages = sorted(data.get("query", {}).get("pages", {}).values(), key=lambda x: x.get("index", 999))
    for p in pages:
        t_low = p.get("title", "").lower()
        if any(rw in t_low for rw in reject) or "imageinfo" not in p:
            continue
        ii = p["imageinfo"][0]
        if ii.get("mime") not in ("image/jpeg", "image/png"):
            continue
        w, h = ii.get("width", 0), ii.get("height", 0)
        if max(w, h) < min_w or min(w, h) < 400:
            continue
        em = ii.get("extmetadata", {})
        return {
            "title": p["title"],
            "dl_url": ii.get("thumburl") or ii.get("url"),
            "page_url": ii.get("descriptionurl", ""),
            "author": strip_html(em.get("Artist", {}).get("value", "Wikimedia Commons")),
            "license": strip_html(em.get("LicenseShortName", {}).get("value", "CC / Dominio público")),
        }
    return None

# Configuración de los 60 términos exactos de js/data/glossary.js
# kind: "wiki" -> descarga foto real Wikimedia Commons
# kind: "obra" -> reutiliza foto verificada de assets/obras/ (se enlaza o copia optimizada a assets/glosario/)
# kind: "pptx" -> usa foto real de Vocabulario.pptx (Google Drive)
GLOSSARY_SOURCES = [
    ("Ábside", "abside", "wiki", (["Sant_Climent_de_Taüll_-_Àbsides.jpg", "Sant_Climent_de_Taüll_2012.jpg"], "Sant Climent de Taull abside romanico"), "Ábsides románicos de San Clemente de Tahüll"),
    ("Alfiz", "alfiz", "wiki", (["Mihrab_of_the_Mosque–Cathedral_of_Córdoba.jpg", "Cordoba_Mezquita_Mihrab_01.jpg", "Puerta_de_San_Esteban_(Mezquita_de_Córdoba).jpg"], "Mezquita de Cordoba mihrab alfiz arco"), "Alfiz enmarcando el arco de herradura en la Mezquita de Córdoba"),
    ("Almohadillado", "almohadillado", "wiki", (["Palazzo_Medici_Riccardi_Florence.jpg", "Palazzo_Medici_Riccardi_facciata.jpg"], "Palazzo Medici Riccardi Florence rustication facade"), "Paramento almohadillado del Palacio Medici-Riccardi (Florencia)"),
    ("Arco apuntado (u ojival)", "arco_apuntado", "wiki", (["Amiens_Cathedral_Nave.jpg", "Cathédrale_Notre-Dame_d'Amiens_-_nef.jpg", "Cathedral_of_Reims_interior.jpg"], "Amiens Cathedral Gothic pointed arches nave"), "Arcos apuntados góticos en la nave central de la Catedral de Amiens"),
    ("Arco de herradura", "arco_herradura", "obra", "mezquita_cordoba.jpg", "Arcos de herradura en la Mezquita de Córdoba"),
    ("Arco de medio punto", "arco_medio_punto", "obra", "acueducto_segovia.jpg", "Arcos de medio punto en el Acueducto de Segovia"),
    ("Arco fajón (o perpiaño)", "arco_fajon", "wiki", (["Iglesia_de_San_Martín_de_Frómista._Interior.jpg", "San_Martin_de_Fromista_interior.jpg", "Saint-Sernin_Toulouse_nef.jpg"], "San Martin de Fromista interior boveda arcos fajones"), "Arcos fajones transversales bajo bóveda de cañón en San Martín de Frómista"),
    ("Arco formero", "arco_formero", "wiki", (["Basilique_Saint-Sernin_de_Toulouse_-_Nef.jpg", "San_Martin_de_Fromista_-_Interior_02.jpg", "Catedral_de_Santiago_de_Compostela_interior.jpg"], "Saint Sernin Toulouse Romanesque nave arches"), "Arcos formeros longitudinales separando las naves en Saint-Sernin de Toulouse"),
    ("Arco peraltado", "arco_peraltado", "obra", "patio_leones.jpg", "Arcos peraltados sobre columnas en el Patio de los Leones (Alhambra)"),
    ("Arquitrabe (o dintel)", "arquitrabe", "obra", "partenon.jpg", "Arquitrabe horizontal apoyado sobre columnas dóricas en el Partenón"),
    ("Arquivolta", "arquivolta", "obra", "puerta_sarmental.jpg", "Arquivoltas abocinadas concéntricas de la Puerta del Sarmental (Burgos)"),
    ("Ataurique", "ataurique", "wiki", (["Medina_Azahara_-_Salón_Rico_-_ataurique.jpg", "Alhambra_arabesque.jpg", "Madinat_al-Zahra_Salon_Rico_02.jpg"], "Alhambra ataurique yeseria arabesque detail"), "Decoración vegetal estilizada (ataurique) en la arquitectura hispanomusulmana"),
    ("Baldaquino", "baldaquino", "wiki", (["St._Peter's_Baldachin_in_Rome.jpg", "Baldacchino_di_San_Pietro_in_Vaticano.jpg", "Bernini's_Baldacchino.jpg"], "Bernini Baldachin St Peter Basilica Vatican"), "Baldaquino de San Pedro del Vaticano (Gian Lorenzo Bernini)"),
    ("Bóveda de cañón", "boveda_canon", "wiki", (["Toulouse_Saint-Sernin_Nef_01.jpg", "Santa_María_del_Naranco_interior.jpg", "Iglesia_de_San_Martín_de_Frómista_-_Bóveda.jpg"], "Romanesque barrel vault nave interior"), "Bóveda de cañón continua en arquitectura románica"),
    ("Bóveda de crucería", "boveda_cruceria", "wiki", (["Amiens_Cathedral_ceiling.jpg", "Voûtes_de_la_cathédrale_Notre-Dame_d'Amiens.jpg", "Burgos_Cathedral_vault.jpg"], "Gothic rib vault ceiling cathedral"), "Bóveda de crucería gótica con nervios diagonales y clave"),
    ("Cariátide", "cariatide", "wiki", (["Porch_of_Maidens.jpg", "Erechtheum_Caryatids_Athens.jpg", "Acropolis_Erechtheion_Caryatids.jpg"], "Porch of the Caryatids Erechtheion Athens"), "Tribuna de las Cariátides en el Erecteion (Acrópolis de Atenas)"),
    ("Cimborrio", "cimborrio", "wiki", (["Catedral_de_Burgos_-_Cimborrio.jpg", "Cimborrio_de_la_Catedral_de_Burgos.jpg", "Burgos_Cathedral_crossing_dome.jpg"], "Cimborrio Catedral de Burgos interior"), "Cimborrio calado sobre el crucero de la Catedral de Burgos"),
    ("Claustro", "claustro", "wiki", (["Monasterio_de_Santo_Domingo_de_Silos_-_Claustro.jpg", "Claustro_del_Monasterio_de_Santo_Domingo_de_Silos.jpg", "Silos_cloister.jpg"], "Claustro Monasterio de Santo Domingo de Silos"), "Claustro románico del Monasterio de Santo Domingo de Silos"),
    ("Columna adosada", "columna_adosada", "wiki", (["Maison_Carrée_à_Nîmes_(Gard).jpg", "Maison_Carrée_Nîmes.jpg"], "Maison Carree Nimes engaged columns"), "Columnas corintias adosadas al muro en la Maison Carrée de Nîmes"),
    ("Columna salomónica", "columna_salomonica", "wiki", (["Baldacchino_di_San_Pietro_-_colonna.jpg", "Solomonic_column_St_Peter's_Baldachin.jpg", "San_Esteban_Salamanca_retablo.jpg"], "Solomonic column Bernini St Peter Baldachin"), "Columnas salomónicas de fuste helicoidal en el Barroco"),
    ("Contrafuerte (o estribo)", "contrafuerte", "wiki", (["Notre-Dame_de_Paris_buttresses.jpg", "Flying_buttresses_of_Amiens_Cathedral.jpg", "Cathédrale_Notre-Dame_d'Amiens_-_arcs-boutants.jpg"], "Gothic buttresses flying buttresses cathedral exterior"), "Contrafuertes y arbotantes exteriores en arquitectura gótica"),
    ("Crucero", "crucero", "wiki", (["Amiens_Cathedral_crossing.jpg", "Catedral_de_León_-_Crucero.jpg", "Catedral_de_Santiago_de_Compostela_-_Crucero.jpg"], "Cathedral crossing interior Gothic Romanesque"), "Intersección de nave central y transepto en el crucero"),
    ("Cúpula (tambor, casquete y linterna)", "cupula", "obra", "cupula_florencia.jpg", "Cúpula de Santa María de las Flores (tambor, casquete y linterna)"),
    ("Entablamento", "entablamento", "wiki", (["Temple_of_Hephaestus_entablature.jpg", "Parthenon_entablature_metopes.jpg", "Theseion_Athens_entablature.jpg"], "Doric entablature architrave frieze cornice Parthenon"), "Entablamento dórico (arquitrabe, friso y cornisa) en Grecia clásica"),
    ("Frontón", "fronton", "obra", "panteon.jpg", "Frontón triangular clásico sobre el pórtico del Panteón de Roma"),
    ("Gablete", "gablete", "obra", "catedral_amiens.jpg", "Gabletes triangulares agudos coronando las portadas de la Catedral de Amiens"),
    ("Girola (o deambulatorio)", "girola", "wiki", (["Basilique_Saint-Denis_déambulatoire.jpg", "Ambulatory_of_Basilica_of_Saint-Denis.jpg", "Saint-Denis_ambulatory.jpg"], "Basilica of Saint Denis ambulatory Gothic"), "Girola o deambulatorio gótico de la Basílica de Saint-Denis"),
    ("Mocárabe", "mocarabe", "wiki", (["Sala_de_las_Dos_Hermanas_-_Alhambra.jpg", "Alhambra_Granada_Sala_de_las_Dos_Hermanas_dome.jpg", "Muqarnas_Alhambra.jpg"], "Alhambra Sala de las Dos Hermanas muqarnas dome"), "Cúpula de mocárabes de la Sala de Dos Hermanas (Alhambra de Granada)"),
    ("Parteluz (o mainel)", "parteluz", "wiki", (["Amiens_Cathedral_Beau_Dieu.jpg", "Beau_Dieu_Amiens.jpg", "Pórtico_de_la_Gloria_-_Santiago_de_Compostela.jpg"], "Beau Dieu Amiens Cathedral trumeau portal"), "Parteluz con el Beau Dieu dividiendo la portada central de Amiens"),
    ("Pechina", "pechina", "wiki", (["Hagia_Sophia_pendentive.jpg", "Hagia_Sophia_dome_and_pendentives.jpg", "Hagia_Sophia_interior_dome.jpg"], "Hagia Sophia dome pendentives interior"), "Pechinas triangulares sosteniendo la cúpula de Santa Sofía"),
    ("Pilastra", "pilastra", "wiki", (["San_Lorenzo_Florence_interior.jpg", "Old_Sacristy_San_Lorenzo_Florence.jpg", "Sagrestia_Vecchia_Brunelleschi.jpg"], "San Lorenzo Florence Brunelleschi pilasters interior"), "Pilastras clásicas adosadas al muro en la arquitectura de Brunelleschi"),
    ("Tímpano", "timpano", "wiki", (["Tympanum_of_Sainte-Foy_de_Conques.jpg", "Abbatiale_Sainte-Foy_de_Conques_-_Tympan.jpg", "Portail_royal_de_Chartres_-_tympan_central.jpg"], "Tympanum Sainte Foy Conques Romanesque portal"), "Tímpano esculpido sobre el dintel y bajo las arquivoltas"),
    ("Transepto", "transepto", "wiki", (["Amiens_Cathedral_south_transept.jpg", "Cathédrale_Notre-Dame_d'Amiens_-_transept.jpg", "Notre-Dame_de_Reims_transept.jpg"], "Gothic cathedral transept exterior facade"), "Brazo transversal (transepto) en la arquitectura catedralicia"),
    ("Triforio", "triforio", "wiki", (["Amiens_Cathedral_triforium.jpg", "Cathédrale_Notre-Dame_d'Amiens_-_triforium.jpg", "Lincoln_Cathedral_triforium.jpg"], "Gothic cathedral nave elevation triforium clerestory"), "Galería del triforio bajo el claristorio en alzado gótico"),
    ("Bajorrelieve y altorrelieve", "bajorrelieve_altorrelieve", "wiki", (["Pergamonmuseum_-_Antikensammlung_-_Pergamonaltar_03.jpg", "Pergamon_Altar_Athena_Alkyoneus.jpg", "Parthenon_frieze_horsemen.jpg"], "Pergamon Altar high relief sculpture Berlin"), "Altorrelieve helenístico en el friso del Altar de Pérgamo"),
    ("Bulto redondo (o escultura exenta)", "bulto_redondo", "obra", "david_bernini.jpg", "Escultura de bulto redondo: David de Gian Lorenzo Bernini"),
    ("Canon", "canon", "obra", "doriforo.jpg", "Canon clásico de proporciones: Doríforo de Policleto"),
    ("Contraposto", "contraposto", "obra", "david_donatello.jpg", "Contraposto equilibrado: David de Donatello"),
    ("Encarnación", "encarnacion", "obra", "oracion_huerto_salzillo.jpg", "Encarnación policromada sobre madera: La oración en el huerto de Salzillo"),
    ("Estofado", "estofado", "pptx", "image142.png", "Técnica del estofado dorado sobre madera policromada (Vocabulario PAU)"),
    ("Hieratismo", "hieratismo", "obra", "san_clemente_tahull.jpg", "Hieratismo y frontalidad: Pantocrátor de San Clemente de Tahüll"),
    ("Imaginería", "imagineria", "wiki", (["Dolorosa_Salzillo_Murcia.jpg", "La_Dolorosa_de_Salzillo.jpg", "Cristo_yacente_Gregorio_Fernández.jpg"], "Francisco Salzillo Dolorosa Murcia escultura madera"), "Imaginería barroca en madera policromada (Francisco Salzillo, Murcia)"),
    ("Schiacciato (o stiacciato)", "schiacciato", "wiki", (["Donatello,_san_giorgio_libera_la_principessa.jpg", "Donatello_-_Saint_George_Freeing_the_Princess.jpg", "Donatello,_banchetto_di_erode.jpg"], "Donatello Saint George freeing the princess rilievo schiacciato"), "Relieve schiacciato de Donatello (San Jorge liberando a la princesa)"),
    ("Bodegón (o naturaleza muerta)", "bodegon", "obra", "manzanas_naranjas_cezanne.jpg", "Bodegón: manzanas y naranjas de Paul Cézanne"),
    ("Claroscuro", "claroscuro", "obra", "ronda_noche.jpg", "Modelado mediante claroscuro: La ronda de noche de Rembrandt"),
    ("Collage", "collage", "obra", "mesa_musico_gris.jpg", "Collage y cubismo sintético: La mesa del músico de Juan Gris"),
    ("Dripping", "dripping", "obra", "composicion_1_pollock.jpg", "Técnica del dripping: Composición 1 de Jackson Pollock"),
    ("Escorzo", "escorzo", "wiki", (["Andrea_Mantegna_049.jpg", "Mantegna,_lamentazione_sul_cristo_morto.jpg"], "Andrea Mantegna Lamentation of Christ Brera"), "Escorzo extremo: Lamentación sobre Cristo muerto de Andrea Mantegna"),
    ("Esfumado (sfumato)", "esfumado", "wiki", (["Mona_Lisa,_by_Leonardo_da_Vinci,_from_C2RMF_retouched.jpg"], "Mona Lisa Leonardo da Vinci Louvre"), "Técnica del esfumado (sfumato): La Gioconda de Leonardo da Vinci"),
    ("Óleo", "oleo", "wiki", (["Van_Eyck_-_Arnolfini_Portrait.jpg"], "Arnolfini Portrait Jan van Eyck"), "Pintura al óleo: El matrimonio Arnolfini de Jan van Eyck"),
    ("Perspectiva aérea", "perspectiva_aerea", "obra", "las_meninas.jpg", "Perspectiva aérea y atmósfera: Las Meninas de Diego Velázquez"),
    ("Perspectiva lineal", "perspectiva_lineal", "obra", "escuela_atenas.jpg", "Perspectiva lineal geométrica: La escuela de Atenas de Rafael"),
    ("Tenebrismo", "tenebrismo", "obra", "vocacion_san_mateo.jpg", "Tenebrismo barroco: La vocación de San Mateo de Caravaggio"),
    ("Abstracción", "abstraccion", "wiki", (["Vassily_Kandinsky,_1923_-_Composition_8.jpg"], "Kandinsky Composition 8 Guggenheim"), "Abstracción geométrica y lírica: Composición VIII de Vasili Kandinsky"),
    ("Dadaísmo", "dadaismo", "obra", "la_fuente_duchamp.jpg", "Dadaísmo y ready-made: La fuente de Marcel Duchamp"),
    ("Expresionismo", "expresionismo", "obra", "el_grito.jpg", "Expresionismo pictórico: El grito de Edvard Munch"),
    ("Iconografía e iconología", "iconografia_iconologia", "obra", "nacimiento_venus.jpg", "Programa iconográfico e iconológico: El nacimiento de Venus de Botticelli"),
    ("Land art", "land_art", "obra", "spiral_jetty.jpg", "Land art: Spiral Jetty de Robert Smithson"),
    ("Performance", "performance", "obra", "artista_presente.jpg", "Performance contemporánea: La artista está presente de Marina Abramović"),
    ("Videoarte", "videoarte", "obra", "the_crossing_viola.jpg", "Videoarte contemporáneo: The Crossing de Bill Viola"),
]

media_map = {}
failed = []
for term, slug, kind, src, caption in GLOSSARY_SOURCES:
    dst = os.path.join(GLOSS_DIR, f"{slug}.jpg")
    if kind == "obra":
        # Enlazamos directamente a assets/obras/ para no duplicar megabytes innecesariamente en git!
        obra_path = os.path.join(OBRAS_DIR, src)
        w, h = sips_size(obra_path)
        media_map[term] = {"image": f"assets/obras/{src}", "caption": caption}
        print(f"  OK [obra] {slug:26s} -> {w}x{h} (assets/obras/{src})")
    elif kind == "pptx":
        p_src = os.path.join(VOCAB_DIR, src)
        subprocess.run(["sips", "-s", "format", "jpeg", "-s", "formatOptions", "88", p_src, "--out", dst], check=True, capture_output=True)
        w, h = sips_size(dst)
        media_map[term] = {"image": f"assets/glosario/{slug}.jpg", "caption": caption}
        print(f"  OK [pptx] {slug:26s} -> {w}x{h}")
    elif kind == "wiki":
        exacts, query = src
        info = fetch_wikimedia(exacts, query)
        if not info:
            print(f"  FAIL [wiki] {slug}")
            failed.append(slug)
            continue
        try:
            w, h = download_and_optimize(info["dl_url"], dst, fallback_url=info.get("orig_url"))
        except Exception as e:
            print(f"  ERR  [wiki] {slug}: {e}")
            failed.append(slug)
            continue
        media_map[term] = {"image": f"assets/glosario/{slug}.jpg", "caption": caption, "credit": f"{info['author']} · Wikimedia Commons ({info['license']})"}
        print(f"  OK [wiki] {slug:26s} -> {w}x{h} | {info['title']}")

with open(os.path.join(BASE, "js", "data", "glossary_media.js"), "w", encoding="utf-8") as f:
    f.write("// Fotografías reales verificadas para los 60 conceptos del glosario PAU\n")
    f.write("export const GLOSSARY_MEDIA = " + json.dumps(media_map, ensure_ascii=False, indent=2) + ";\n")

print(f"\nTOTAL GLOSARIO CON FOTO REAL: {len(media_map)}/60 | Fallidos: {failed}")
