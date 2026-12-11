"""Build the trainer and offline downloads using the Python standard library."""
from pathlib import Path
from zipfile import ZIP_DEFLATED, ZipFile
import base64
import json

root = Path(__file__).resolve().parent
src = root / "src"
out = root / "dist"
out.mkdir(exist_ok=True)
name = "DNO.TestSystem_MOKO"
modules = ["models", "models8", "examview", "main", "timing", "ocr", "teacher"]

def read(path):
    return path.read_text(encoding="utf-8-sig")

materials = ZipFile(root / "materials.zip")
data = json.loads(materials.read("bank.json"))
for grade, size, count in [(7, 13, 42), (8, 11, 92)]:
    variants = data["variants"][str(grade)]
    assert len(variants) == count
    for ids in variants.values():
        assert len(ids) == size
        for number, key in enumerate(ids, 1):
            task = data["bank"][key]
            assert (task["g"], task["n"]) == (grade, number)

assets = {Path(name).stem: base64.b64encode(materials.read(name)).decode("ascii")
          for name in sorted(materials.namelist()) if name.startswith("assets/")}
parts = {"<!--LIBS-->":materials.read("libraries.html").decode("utf-8-sig"),
         "BANKDATA":json.dumps(data, ensure_ascii=False, separators=(",",":")),
         "ASSETDATA":json.dumps(assets, separators=(",",":")),
         "APPLOGIC":"\n".join(read(src / (m+".js")) for m in modules),
         "LICENSE_TEXT":materials.read("notices.txt").decode("utf-8-sig")}
template = read(src / "template.html").replace("</style>", read(src / "exam.css")+"</style>")
def assemble(links):
    html = template.replace("<!--DOWNLOADS-->", links)
    for marker, value in parts.items():
        assert html.count(marker) == 1, marker
        html = html.replace(marker, value)
    return html.encode("utf-8")

offline = assemble("")
(out / (name+".html")).write_bytes(offline)
with ZipFile(out / (name+".zip"), "w", ZIP_DEFLATED, compresslevel=7) as archive:
    archive.writestr(name+".html", offline)
links = '<nav class="downloads" aria-label="Скачать тренажёр"><a download href="./'+name+'.html">Скачать HTML</a><a download href="./'+name+'.zip">Скачать ZIP</a></nav>'
(out / "index.html").write_bytes(assemble(links))
