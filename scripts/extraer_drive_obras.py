import os, glob, zipfile, subprocess, re

BASE = "/Users/alfredoriverorodriguez/.gemini/antigravity/scratch/historia_del_arte_pau_murcia"
FUENTES = os.path.join(BASE, "fuentes")
OUT = os.path.join(FUENTES, "extraidas_obras")
os.makedirs(OUT, exist_ok=True)

def sips_size(path):
    res = subprocess.run(["sips", "-g", "pixelWidth", "-g", "pixelHeight", path], capture_output=True, text=True)
    mw = re.search(r"pixelWidth:\s*(\d+)", res.stdout)
    mh = re.search(r"pixelHeight:\s*(\d+)", res.stdout)
    return (int(mw.group(1)), int(mh.group(1))) if (mw and mh) else (0, 0)

for docx in sorted(glob.glob(os.path.join(FUENTES, "*.docx"))):
    bname = os.path.basename(docx)
    print(f"\n=== {bname} ===")
    with zipfile.ZipFile(docx) as z:
        media = sorted([n for n in z.namelist() if n.startswith("word/media/")])
        for i, m in enumerate(media, 1):
            data = z.read(m)
            ext = os.path.splitext(m)[1].lower() or ".bin"
            safe = "".join(c if c.isalnum() else "_" for c in bname[:24]).strip("_")
            raw_path = os.path.join(OUT, f"{safe}_{i}{ext}")
            with open(raw_path, "wb") as f:
                f.write(data)
            w, h = sips_size(raw_path)
            jpg_path = os.path.join(OUT, f"{safe}_{i}_{w}x{h}.jpg")
            if w > 0 and h > 0:
                subprocess.run(["sips", "-s", "format", "jpeg", "-s", "formatOptions", "90", raw_path, "--out", jpg_path], capture_output=True)
                if raw_path != jpg_path and os.path.exists(raw_path):
                    os.remove(raw_path)
                print(f"  [{i}] {m}: {w}x{h} ({len(data)//1024} KB) -> {os.path.basename(jpg_path)}")
            else:
                print(f"  [{i}] {m}: non-raster ({len(data)//1024} KB)")

print("\n=== AUDITORÍA DE 60 IMÁGENES EXISTENTES EN assets/obras ===")
obras_dir = os.path.join(BASE, "assets", "obras")
for path in sorted(glob.glob(os.path.join(obras_dir, "*.jpg"))):
    w, h = sips_size(path)
    ratio = round(w / h, 2) if h else 0
    flag = ""
    if max(w, h) < 800 or ratio > 2.3 or ratio < 0.42:
        flag = "  <-- REVISAR"
    print(f"  {os.path.basename(path):34s} {w:4d}x{h:4d} ratio={ratio:.2f} {os.path.getsize(path)//1024:4d} KB{flag}")
