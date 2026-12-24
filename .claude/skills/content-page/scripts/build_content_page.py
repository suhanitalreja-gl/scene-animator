#!/usr/bin/env python3
"""Build the key-takeaways content page (HTML + PDF) for one animated segment.

    python .claude/skills/content-page/scripts/build_content_page.py module1/animated-video/segment1 [--recapture]

Reads  <segment>/content_page/content.json  (written by hand from the segment's narration; format below),
captures one slide screenshot per listed scene from Segment{N}_video.html into content_page/slides/s{NN}.png
(only when missing, or with --recapture), and writes <video title>.html and .pdf (for example "The Agent Loop.pdf") into <segment>/content/ (content_page/ for an unsplit segment).
The page never names a segment number: it is titled by the video's own title.

content.json
  lead          one to three sentences, 13 pt, page 1
  outcomes      the learning outcomes this video serves, one sentence
  reading_time  e.g. "about 10 minutes"
  skipped_note  optional; which scenes are not repeated (agenda, roadmap)
  scenes        [{scene: 4, title, sub, caption, html, slide_width?}]  html is the takeaways below the slide

Needs: pip install playwright pymupdf pillow && playwright install chromium. Style rules: .claude/skills/content-page/SKILL.md.
"""
import argparse, asyncio, base64, json, re, sys
from pathlib import Path
from playwright.async_api import async_playwright
from PIL import Image
sys.path.insert(0, str(Path(__file__).resolve().parents[4] / ".claude/skills/module-animator/scripts"))   # shared segment-folder layout
import layout  # noqa: E402

ROOT = Path(__file__).resolve().parents[4]
FONTS = ROOT / ".claude/skills/module-animator/assets/fonts"
BG = ROOT / ".claude/skills/module-animator/assets/backgrounds/bg.png"

def face(w):
    b = base64.b64encode((FONTS / f"montserrat-{w}.woff2").read_bytes()).decode()
    return f"@font-face{{font-family:Montserrat;font-weight:{w};src:url(data:font/woff2;base64,{b}) format('woff2')}}"

CSS = "".join(face(w) for w in (500,600,700)) + """
@page{size:A4;margin:0}
*{box-sizing:border-box}
html,body{margin:0;padding:0}
body{font:500 10.5pt/1.5 Montserrat,Arial,sans-serif;color:#212121;-webkit-print-color-adjust:exact;print-color-adjust:exact}
.page{width:210mm;height:297mm;position:relative;overflow:hidden;page-break-after:always;background:#fff}
.page:last-child{page-break-after:auto}
.logo{position:absolute;top:7mm;right:15mm;height:11mm}
.banner{position:absolute;top:21mm;left:0;right:0;height:9mm;background:#0D38A8;color:#fff;font-weight:700;font-size:11pt;display:flex;align-items:center;padding:0 15mm;justify-content:space-between}
.banner span:last-child{font-weight:600;font-size:9pt;opacity:.9}
.body{position:absolute;top:37mm;left:15mm;right:15mm;bottom:17mm}
.foot{position:absolute;bottom:7mm;left:0;right:0;text-align:center;font-size:9pt;color:#5B6478;font-weight:500}
.eyebrow{font-size:10pt;font-weight:700;letter-spacing:.12em;text-transform:uppercase;color:#1873D1;margin:2mm 0 2mm}
h1{font-size:24pt;line-height:1.2;font-weight:700;color:#0D38A8;margin:0 0 4mm}
h2{font-size:16.5pt;line-height:1.25;font-weight:700;color:#0D38A8;margin:0 0 1.5mm}
h3{font-size:13pt;font-weight:700;color:#0D38A8;margin:4mm 0 1.5mm}
p{margin:0 0 3mm}
.lead{font-size:13pt;line-height:1.55}
.meta{font-size:9.5pt;color:#5B6478;margin:0 0 5mm}
.meta b{color:#0D38A8}
.toc{background:#F4F6FB;border:1px solid #DADFE7;border-radius:3mm;padding:5mm 6mm;margin:5mm 0}
.toc .t{font-weight:700;font-size:12pt;margin-bottom:2mm}
.toc ol{margin:0;padding-left:6mm}
.toc li{margin:1mm 0;font-weight:600}.toc a{color:#1873D1;text-decoration:underline}
.toc li span{color:#5B6478;text-decoration:none;font-weight:500}
.panel{background:#F4F6FB;border:1px solid #DADFE7;border-left:1.2mm solid #1873D1;border-radius:2mm;padding:4mm 5mm;margin:4mm 0}
.panel .t{font-weight:700;color:#0D38A8;margin-bottom:1mm}
.panel p:last-child,.panel ul:last-child{margin-bottom:0}
.scenetag{display:inline-block;font-size:9pt;font-weight:700;letter-spacing:.08em;text-transform:uppercase;color:#1873D1;margin-bottom:1mm}
.sub{font-size:11pt;color:#5B6478;margin:0 0 3.5mm}
figure{margin:0 0 1mm}
figure img{display:block;width:100%;border:1px solid #DADFE7;border-radius:2mm}
figcaption{font-size:8.5pt;color:#5B6478;margin:1.2mm 0 3mm}
figcaption b{color:#0D38A8;font-weight:700}
ul{margin:0 0 3mm;padding-left:5mm}
li{margin-bottom:1.6mm}
li::marker{color:#1873D1}
b{font-weight:700}
table{width:100%;border-collapse:collapse;margin:2mm 0 4mm;font-size:9.5pt}
th{background:#F4F6FB;color:#0D38A8;text-align:left;font-weight:700;padding:2.2mm 3mm;border:1px solid #DADFE7}
td{padding:2.2mm 3mm;border:1px solid #DADFE7;vertical-align:top}
tr:nth-child(even) td{background:#FAFBFD}
td.n,th.n{text-align:right;white-space:nowrap}
code{font:500 9pt Consolas,'Courier New',monospace;background:#F1F2F6;border:1px solid #DADFE7;border-radius:1mm;padding:0 1.2mm}
pre{margin:2mm 0 3mm;background:#F1F2F6;border:1px solid #DADFE7;border-left:1.2mm solid #1873D1;border-radius:1.5mm;padding:3mm 4mm;font:500 8.4pt/1.5 Consolas,'Courier New',monospace;color:#212121}
.done{background:#E7F5EC;border:1px solid #2E7D32;border-radius:2mm;padding:4mm 5mm;margin:4mm 0}
.done .t{color:#2E7D32;font-weight:700;margin-bottom:2mm}
.done div{display:flex;gap:3mm;margin-bottom:1.5mm}
.done i{flex:none;width:3.6mm;height:3.6mm;border:1.4px solid #2E7D32;border-radius:.6mm;background:#fff;margin-top:1.2mm}
.src{font-size:8.5pt;color:#5B6478}
"""


def build(seg: Path, recapture: bool):
    seg = layout.root(seg)
    split = layout.is_split(seg)
    out = layout.source(seg) / "content_page"           # working files: content.json, logo, slide screenshots
    dest = layout.content(seg) if split else out        # where the finished .html and .pdf go
    dest.mkdir(parents=True, exist_ok=True)
    cj = json.loads((out / "content.json").read_text(encoding="utf-8"))
    sj = json.loads((seg / "scenes/script.json").read_text(encoding="utf-8"))
    module = sj["module"]
    title = sj["title"].split(": ", 1)[-1]
    n_scenes = len([s for s in sj["scenes"] if s["id"] not in ("intro", "outro")])
    num = re.search(r"(\d+)$", seg.name).group(1)
    html_in = layout.content(seg) / f"Segment{num}_video.html"
    (out / "slides").mkdir(parents=True, exist_ok=True)
    logo_p = out / "gl-logo.png"
    if not logo_p.exists():
        Image.open(BG).crop((1630, 18, 1885, 128)).save(logo_p)   # official logo from the GL template, never redrawn
    logo = "data:image/png;base64," + base64.b64encode(logo_p.read_bytes()).decode()

    async def shots():
        need = [s["scene"] for s in cj["scenes"] if recapture or not (out / "slides" / f"s{s['scene']:02d}.png").exists()]
        if not need: return
        async with async_playwright() as p:
            b = await p.chromium.launch(); pg = await b.new_page(viewport={"width": 1920, "height": 1080})
            await pg.goto(html_in.resolve().as_uri() + "?export"); await pg.wait_for_timeout(6000)
            tl = await pg.evaluate("window.getTimeline()")
            for k in range(len(tl["scenes"])):
                tl = await pg.evaluate("window.getTimeline()")   # layout can change after audio loads: re-read each time
                sc = tl["scenes"][k]
                n = int(sc["id"][1:]) if re.fullmatch(r"s\d+", sc["id"]) else None
                if n in need:
                    want = next(x["title"] for x in sj["scenes"] if x["id"] == sc["id"])
                    for attempt in range(3):                          # the slide's own title must be the scene's title
                        tl = await pg.evaluate("window.getTimeline()"); sc = tl["scenes"][k]
                        await pg.evaluate(f"window.renderAt({sc['start'] + sc['dur'] - 1.2})"); await pg.wait_for_timeout(500)
                        got = (await pg.evaluate("document.getElementById('titleEl').textContent") or "").strip()
                        if got == want: break
                    else:
                        print(f"WARNING scene {n}: slide shows '{got}', expected '{want}'")
                    await pg.screenshot(path=str(out / "slides" / f"s{n:02d}.png"), clip={"x": 0, "y": 0, "width": 1920, "height": 1080})
            await b.close()
    asyncio.run(shots())

    def scene_html(s):
        n = s["scene"]; w = s.get("slide_width"); st = f' style="width:{w}"' if w else ""
        src = f"slides/s{n:02d}.png"
        if split:                                       # embedded, so the page works on its own in content/
            src = "data:image/png;base64," + base64.b64encode((out / src).read_bytes()).decode()
        fig = (f'<figure{st}><img src="{src}" alt="Slide for scene {n}: {s["title"]}"><figcaption>'
               f'<b>Slide from the video:</b> Scene {n} of {n_scenes}, \u201c{s["title"]}\u201d. {s["caption"]}</figcaption></figure>')
        return (f'<div class="scenetag">Scene {n} \u00b7 from the video</div><h2>{s["title"]}</h2>'
                f'<p class="sub">{s["sub"]}</p>{fig}{s["html"]}')

    toc = "".join(f'<li><a href="#pg{i+2}">{s["title"]}</a> <span>\u00b7 Scene {s["scene"]}</span></li>' for i, s in enumerate(cj["scenes"]))
    skipped = " " + cj["skipped_note"] if cj.get("skipped_note") else ""
    first = f"""
<div class="eyebrow">Video key takeaways</div>
<h1>{title}</h1>
<p class="lead">{cj["lead"]}</p>
<p class="meta"><b>Outcomes:</b> {cj["outcomes"]} &nbsp;\u00b7&nbsp; <b>Source:</b> the video, {n_scenes} scenes &nbsp;\u00b7&nbsp; <b>Reading time:</b> {cj["reading_time"]}</p>
<div class="toc"><div class="t">On this page</div><ol>{toc}</ol></div>
<div class="panel"><div class="t">How to use this page</div>
<p>Each section shows the slide it comes from, with its scene number, so you can find the same moment in the video. The points below each slide restate what the narration says about it.{skipped}</p></div>"""
    pages = [first] + [scene_html(s) for s in cj["scenes"]]
    total = len(pages)
    body = "".join(
        f'<div class="page" id="pg{i+1}"><img class="logo" src="{logo}" alt="Great Learning"><div class="banner"><span>{module}</span><span>{title}</span></div>'
        f'<div class="body">{p}</div><div class="foot">Page {i+1} of {total}</div></div>' for i, p in enumerate(pages))
    html = f'<!DOCTYPE html><html lang="en"><head><meta charset="utf-8"><title>{title}: key takeaways</title><style>{CSS}</style></head><body>{body}</body></html>'
    fname = re.sub(r'[<>:"/\\|?*]', "", title).strip()          # file name = the video's title, e.g. "The Agent Loop.pdf"
    for old in (out / f"Segment{num}_content.html", out / f"Segment{num}_content.pdf"):
        old.unlink(missing_ok=True)                                # earlier naming
    hp = dest / f"{fname}.html"; hp.write_text(html, encoding="utf-8")

    async def pdf():
        async with async_playwright() as p:
            b = await p.chromium.launch(); pg = await b.new_page()
            await pg.goto(hp.resolve().as_uri()); await pg.wait_for_timeout(1200)
            bad = await pg.evaluate("""()=>[...document.querySelectorAll('.page')].map((p,i)=>{const b=p.querySelector('.body');return b.scrollHeight>b.clientHeight+1?[i+1,b.scrollHeight-b.clientHeight]:null}).filter(Boolean)""")
            await pg.pdf(path=str(dest / f"{fname}.pdf"), format="A4", print_background=True, prefer_css_page_size=True)
            await b.close()
            return bad
    bad = asyncio.run(pdf())
    print(f"{seg.name}: wrote {dest / (fname + '.pdf')} ({total} pages); overflow (page, px): {bad or 'none'}")
    return 1 if bad else 0

if __name__ == "__main__":
    ap = argparse.ArgumentParser(); ap.add_argument("segment"); ap.add_argument("--recapture", action="store_true")
    a = ap.parse_args(); sys.exit(build(Path(a.segment).resolve(), a.recapture))
