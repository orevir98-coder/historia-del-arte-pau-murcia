import os, zipfile, xml.etree.ElementTree as ET, re, subprocess

BASE = "/Users/alfredoriverorodriguez/.gemini/antigravity/scratch/historia_del_arte_pau_murcia"
PPTX = os.path.join(BASE, "fuentes", "Vocabulario.pptx")
OUT = os.path.join(BASE, "fuentes", "vocab_media")
os.makedirs(OUT, exist_ok=True)

def sips_size(path):
    res = subprocess.run(["sips", "-g", "pixelWidth", "-g", "pixelHeight", path], capture_output=True, text=True)
    mw = re.search(r"pixelWidth:\s*(\d+)", res.stdout)
    mh = re.search(r"pixelHeight:\s*(\d+)", res.stdout)
    return (int(mw.group(1)), int(mh.group(1))) if (mw and mh) else (0, 0)

with zipfile.ZipFile(PPTX) as z:
    for n in z.namelist():
        if n.startswith("ppt/media/"):
            outp = os.path.join(OUT, os.path.basename(n))
            if not os.path.exists(outp):
                with open(outp, "wb") as f:
                    f.write(z.read(n))

    slides = sorted([n for n in z.namelist() if re.match(r"ppt/slides/slide\d+\.xml$", n)],
                    key=lambda x: int(re.search(r"(\d+)", x).group(1)))
    for s in slides:
        num = int(re.search(r"(\d+)", s).group(1))
        root = ET.fromstring(z.read(s))
        txt = " ".join(t.text.strip() for t in root.iter() if t.tag.endswith("}t") and t.text and t.text.strip())
        rels_path = f"ppt/slides/_rels/slide{num}.xml.rels"
        img_infos = []
        if rels_path in z.namelist():
            rroot = ET.fromstring(z.read(rels_path))
            for rel in rroot:
                tgt = rel.attrib.get("Target", "")
                if "media/" in tgt:
                    fname = os.path.basename(tgt)
                    w, h = sips_size(os.path.join(OUT, fname))
                    img_infos.append(f"{fname}({w}x{h})")
        print(f"S{num:03d} | {', '.join(img_infos):58s} | {txt[:70]}")
