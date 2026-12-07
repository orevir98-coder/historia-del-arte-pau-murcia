#!/usr/bin/env python3
"""Descarga la fachada principal (Imafronte) de la Catedral de Murcia y exporta js/data/visual_registry.js."""

from __future__ import annotations

import html
import json
import re
from pathlib import Path

import requests
from PIL import Image

BASE = Path("/Users/alfredoriverorodriguez/.gemini/antigravity/scratch/historia_del_arte_pau_murcia")
API = "https://commons.wikimedia.org/w/api.php"
SESSION = requests.Session()
SESSION.headers.update({"User-Agent": "HistoriaDelArtePAUMurciaBot/1.0 (https://github.com/google-gemini; academic)"})


def cl(v: str) -> str:
    t = html.unescape(re.sub(r"<[^>]+>", " ", v or ""))
    t = re.sub(r"\b(date|title|label|object|artwork|wga)\s+QS:[^\s;,\]]+(\s*,[^\]]*)?", "", t, flags=re.IGNORECASE)
    return re.sub(r"\s+", " ", t).strip(" ,;:-")[:120]


def main() -> None:
    reg_path = BASE / "datos" / "registro_visual.json"
    reg = json.loads(reg_path.read_text(encoding="utf-8"))

    # Buscar fotografía verificada del Imafronte de la Catedral de Murcia
    r = SESSION.get(
        API,
        params={
            "action": "query",
            "format": "json",
            "generator": "search",
            "gsrsearch": '"Catedral de Murcia" fachada OR imafronte OR Belluga',
            "gsrnamespace": 6,
            "gsrlimit": 20,
            "prop": "imageinfo",
            "iiprop": "url|size|mime|extmetadata",
            "iiurlwidth": 1600,
        },
        timeout=25,
    )
    pages = r.json().get("query", {}).get("pages", {})
    best = None
    for _, p in pages.items():
        infos = p.get("imageinfo")
        if not infos:
            continue
        info = infos[0]
        title = p.get("title", "")
        w, h = int(info.get("width", 0)), int(info.get("height", 0))
        if max(w, h) < 1200 or info.get("mime") not in {"image/jpeg", "image/png"}:
            continue
        low = title.lower()
        if any(b in low for b in ["interior", "claustro", "capilla", "museo", "apóstoles", "organo", "órgano", "coro"]):
            continue
        if any(g in low for g in ["fachada", "imafronte", "catedral de murcia", "catedral_de_murcia", "murcia cathedral"]):
            ext = info.get("extmetadata", {})
            lic = ext.get("LicenseShortName", {}).get("value", "")
            if lic and "fair use" not in lic.lower():
                best = (title, info, ext, lic)
                break

    if best:
        title, info, ext, lic = best
        dl = info.get("thumburl") or info.get("url")
        resp = SESSION.get(dl, timeout=45)
        resp.raise_for_status()
        tmp = BASE / "assets" / "obras" / "imafronte_murcia.tmp"
        tmp.write_bytes(resp.content)
        out = BASE / "assets" / "obras" / "imafronte_murcia.jpg"
        with Image.open(tmp) as im:
            im = im.convert("RGB")
            if max(im.size) > 1800:
                im.thumbnail((1800, 1800), Image.Resampling.LANCZOS)
            sw, sh = im.size
            im.save(out, format="JPEG", quality=88, optimize=True)
        tmp.unlink(missing_ok=True)
        w, h = info["width"], info["height"]
        for item in reg:
            if item["id"] == "imafronte_murcia":
                item.update(
                    {
                        "status": "VALIDADA",
                        "local_file": "assets/obras/imafronte_murcia.jpg",
                        "commons_file": title,
                        "author": cl(ext.get("Artist", {}).get("value", "")) or "Wikimedia Commons",
                        "date": cl(ext.get("DateTimeOriginal", {}).get("value", ""))[:40] or "Fecha catalogada",
                        "institution": "Wikimedia Commons",
                        "license": cl(lic),
                        "orig_size": f"{w}x{h}",
                        "saved_size": f"{sw}x{sh}",
                        "url": info.get("descriptionurl", ""),
                    }
                )
        print(f"OK imafronte_murcia -> {title} ({w}x{h})")
    else:
        print("No se halló imagen libre de fachada para imafronte_murcia")

    reg_path.write_text(json.dumps(reg, ensure_ascii=False, indent=2), encoding="utf-8")

    # Exportar js/data/visual_registry.js
    reg_map = {r["id"]: r for r in reg}
    (BASE / "js" / "data" / "visual_registry.js").write_text(
        "// Registro visual verificado generado automáticamente desde datos/registro_visual.json\n"
        "export const VISUAL_REGISTRY = "
        + json.dumps(reg_map, ensure_ascii=False, indent=2)
        + ";\n",
        encoding="utf-8",
    )

    # Actualizar datos/registro_visual.md
    ok_c = sum(1 for r in reg if r["status"] == "VALIDADA")
    pend_c = len(reg) - ok_c
    lines = [
        "# Registro visual de obras y planos verificados",
        "",
        f"- **Total de recursos procesados:** {len(reg)}",
        f"- **Imágenes validadas (≥ 1000 px y licencia verificada):** {ok_c}",
        f"- **Recursos pendientes de selección manual (derechos de autor vigentes o sin copia libre ≥ 1000 px):** {pend_c}",
        "",
        "| ID | Obra / plano | Estado | Archivo local | Autor de la foto / obra | Fecha | Institución / procedencia | Licencia | Resolución original | Enlace de origen |",
        "| :--- | :--- | :---: | :--- | :--- | :--- | :--- | :--- | :---: | :--- |",
    ]
    for r in reg:
        def esc(x: object) -> str:
            return str(x).replace("|", "\\|").replace("\n", " ").strip()

        u = r.get("url", "")
        link = f"[Fuente]({u})" if u.startswith("http") else "—"
        lf = r.get("local_file", "")
        loc = f"`{lf}`" if lf else "—"
        lines.append(
            f"| `{r['id']}` | {esc(r['artwork'])} | {r['status']} | {loc} | {esc(r['author'])} | {esc(r['date'])} | {esc(r['institution'])} | {esc(r['license'])} | {esc(r['orig_size'])} | {link} |"
        )
    (BASE / "datos" / "registro_visual.md").write_text("\n".join(lines) + "\n", encoding="utf-8")
    print(f"Final: {ok_c}/{len(reg)} validadas, {pend_c} pendientes")


if __name__ == "__main__":
    main()
