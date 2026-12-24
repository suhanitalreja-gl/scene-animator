#!/usr/bin/env python3
"""Build an A4 branded content-page PDF from a hand-built reading page (no video, so no slide screenshots).

    python .claude/skills/content-page/scripts/build_reading_page.py "module1/content-pages/09 Tiers and Prices.html" [more.html ...]

Reads the web-style page (header + <section> blocks), re-lays it out in the same A4 / Montserrat / banner / logo / footer
style as build_content_page.py, packing sections onto pages by measured height, and writes <same name>.pdf beside it.
"""
import asyncio, base64, re, sys
from pathlib import Path
from playwright.async_api import async_playwright
sys.path.insert(0, str(Path(__file__).parent))
from build_content_page import CSS, BG
from PIL import Image
import io

EXTRA = """
.callout{background:#F4F6FB;border:1px solid #DADFE7;border-left:1.2mm solid #1873D1;border-radius:2mm;padding:3.5mm 5mm;margin:3.5mm 0;font-weight:700;color:#0D38A8}
.price-note{background:#FFF6EA;border:1px solid #F0C48A;border-left:1.2mm solid #C25E00;border-radius:2mm;padding:3mm 4.5mm;font-size:9pt;margin:3.5mm 0}
.price-note b{color:#C25E00}
.grid{display:flex;gap:4mm;margin:3mm 0 4mm}
.card{flex:1;background:#F4F6FB;border:1px solid #DADFE7;border-radius:2mm;padding:3.5mm 4.5mm}
.card.hl{background:#E8F0FB;border-color:#1873D1}
.card .term,.card h3{font-weight:700;color:#0D38A8;font-size:11pt;margin:0 0 1.5mm}
.card p{margin:0 0 2mm;font-size:9.5pt}.card ul{font-size:9.5pt;margin:0 0 2mm}.card li{margin-bottom:.8mm}
.big{font-size:26pt;font-weight:700;color:#1873D1;line-height:1.1;margin:0 0 1mm}
.bar{display:flex;align-items:center;gap:3mm;margin:1.6mm 0;font-size:9.5pt}
.bar .l{width:38mm;flex:none;font-weight:600}.bar .t{flex:1;background:#F1F2F6;border-radius:1.5mm;height:5.5mm;overflow:hidden}
.bar .t i{display:block;height:100%;background:#1873D1;border-radius:1.5mm}.bar .t i.n{background:#0D38A8}
.bar .v{width:32mm;flex:none;text-align:right;font-weight:700;color:#0D38A8}
.steps{list-style:none;padding:0;counter-reset:s}
.steps li{counter-increment:s;display:flex;gap:3mm;margin-bottom:2mm}
.steps li:before{content:counter(s);flex:none;width:6mm;height:6mm;border-radius:50%;background:#0D38A8;color:#fff;font-weight:700;font-size:9pt;display:flex;align-items:center;justify-content:center}
.sec h2{margin-top:2mm}
.sec{margin-bottom:5mm}
.takeaways{background:#E7F5EC;border:1px solid #2E7D32;border-radius:2mm;padding:4mm 5mm}
.takeaways h2{color:#2E7D32}
"""

async def main(files):
    logo = "data:image/png;base64," + base64.b64encode(
        (lambda b: (Image.open(BG).crop((1630, 18, 1885, 128)).save(b, "PNG"), b.getvalue())[1])(io.BytesIO())).decode()
    async with async_playwright() as p:
        br = await p.chromium.launch()
        for f in files:
            f = Path(f).resolve(); src = f.read_text(encoding="utf-8")
            title = re.search(r"<h1>(.*?)</h1>", src).group(1)
            kicker = re.search(r'class="kicker">(.*?)</div>', src).group(1).strip()
            sub = re.search(r"<header>.*?<p>(.*?)</p>", src, re.S).group(1)
            secs = re.findall(r"<section[^>]*>(.*?)</section>", src, re.S)
            foot = re.search(r"<footer>(.*?)</footer>", src, re.S).group(1)
            tk = [i for i, s in enumerate(secs) if "Key takeaways" in s[:60]]
            secs = [f'<div class="sec{" takeaways" if i in tk else ""}">{s}</div>' for i, s in enumerate(secs)]
            secs[-1] += f'<p class="src">{foot}</p>'
            head = f'<div class="eyebrow">Content page</div><h1>{title}</h1><p class="lead" style="color:#5B6478">{sub}</p>'
            pg = await br.new_page(viewport={"width": 1000, "height": 1400})
            await pg.set_content(f"<style>{CSS}{EXTRA}</style><div class='body' id='m' style='position:static;width:180mm'></div>")
            # measure each block's height at content width, then pack greedily into 243mm-tall pages
            blocks = [head] + secs
            hs = []
            for b in blocks:
                await pg.evaluate("(h)=>{document.getElementById('m').innerHTML=h}", b)
                hs.append(await pg.evaluate("document.getElementById('m').getBoundingClientRect().height"))
            mm = 96 / 25.4; cap = (297 - 37 - 17) * mm
            pages, cur, used = [], [], 0
            for b, h in zip(blocks, hs):
                if cur and used + h > cap: pages.append(cur); cur, used = [], 0
                cur.append(b); used += h + 2
            pages.append(cur)
            n = len(pages)
            body = "".join(
                f'<div class="page"><img class="logo" src="{logo}"><div class="banner"><span>{kicker}</span><span>{title}</span></div>'
                f'<div class="body">{"".join(pgs)}</div><div class="foot">Page {i+1} of {n}</div></div>' for i, pgs in enumerate(pages))
            html = f'<!DOCTYPE html><html lang="en"><head><meta charset="utf-8"><title>{title}</title><style>{CSS}{EXTRA}</style></head><body>{body}</body></html>'
            tmp = f.with_name(f.stem + ".build.html"); tmp.write_text(html, encoding="utf-8")
            pg2 = await br.new_page(); await pg2.goto(tmp.as_uri()); await pg2.wait_for_timeout(1200)
            bad = await pg2.evaluate("""()=>[...document.querySelectorAll('.page')].map((p,i)=>{const b=p.querySelector('.body');return b.scrollHeight>b.clientHeight+1?[i+1,b.scrollHeight-b.clientHeight]:null}).filter(Boolean)""")
            out = f.with_suffix(".pdf")
            await pg2.pdf(path=str(out), format="A4", print_background=True, prefer_css_page_size=True)
            tmp.unlink()
            print(f"{out.name}: {n} pages; overflow: {bad or 'none'}")
        await br.close()

asyncio.run(main(sys.argv[1:]))
