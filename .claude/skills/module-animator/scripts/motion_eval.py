"""Motion eval: is a built video too static, too busy, or balanced? Run it once the page is built.

    python motion_eval.py segment3/content/Segment3_video.html segment3/scenes/script.json [--json out.json] [--scene s05 ...]

Every teaching scene is sampled four times a second and gets one verdict (references/animation-patterns.md, section 4):
  STATIC   nothing but fades in the whole scene (NO ACTION) or very little else (LITTLE ACTION),
           no traveller in a process scene (NO TRAVEL), or a stretch with no change at all that runs too long (STILL)
  BUSY     more than two things moving at once (CROWDED), action for most of the scene (NO REST),
           or more than one object with idle motion (IDLE x2)
  BALANCED neither
An action is an object that travels, a bar or line that grows, a number that counts, or a colour that changes. A fade-in is an
entrance, not an action. The hold after the last line, the intro and the outro are not judged.
Text scenes (agenda, list, excerpt, summary, close, landing) may stay calm: no action needed, longer still stretches allowed.
Exit code 1 when a scene is STATIC or BUSY. What it cannot judge is whether a movement means something: visual-qa.md, "Motion".
"""
import argparse
import asyncio
import json
import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent))
from verify import _deps, _open, page_timeline  # noqa: E402

STEP = 0.25
CALM = {"agenda", "list", "excerpt", "summary", "close", "landing"}
STILL_MAX, STILL_MAX_CALM = 4.0, 6.0      # seconds with no change of any kind
ACTION_MIN = 0.08                         # about 5 s of action in a one-minute scene
ACTION_MAX = 0.50                         # share of the scene in which something is in action
MOVERS_MAX = 2                            # objects moving at the same time
CROWD_MIN = 0.5                           # seconds; a shorter crossing is not a crowd
TRAVEL_MIN = 60                           # px an object has to cover, while visible, to count as travelling

SNAP_JS = """async ([start, step, count]) => {
 const snap = (reset) => {
  const g = [...document.querySelectorAll('#svg > g')].find(e => e.style.display !== 'none');
  if (!g) return {fade: 0, act: [], idle: [], travel: 0};
  if (reset || !window.__mo) window.__mo = {prev: new Map(), range: new Map(), ids: new Map()};
  const M = window.__mo, now = new Map(), out = {fade: 0, act: [], idle: [], travel: 0}, movers = new Set();
  const id = el => { if (!M.ids.has(el)) M.ids.set(el, M.ids.size); return M.ids.get(el); };
  const num = s => { const f = n => { const m = new RegExp(n + '\\\\(([^)]*)\\\\)').exec(s || ''); return m ? m[1].split(',').map(parseFloat) : null; };
    const t = f('translate') || [0, 0]; return {x: t[0], y: t[1] || 0, s: (f('scale') || [1])[0], r: (f('rotate') || [0])[0]}; };
  const GROW = ['width', 'height', 'r', 'rx', 'd', 'points', 'x1', 'x2', 'y1', 'y2'], POS = ['x', 'y', 'cx', 'cy', 'transform'], COL = ['fill', 'stroke'];
  for (const el of g.querySelectorAll('*')) {
    const up = now.get(el.parentNode), own = el.style.opacity === '' ? 1 : parseFloat(el.style.opacity);
    const at = a => a.map(k => el.getAttribute(k)).join('|');
    const n = {o: own * (up ? up.o : 1), own, tf: el.style.transform, grow: at(GROW) + el.style.strokeDashoffset, pos: at(POS),
      col: at(COL) + el.style.fill + el.style.stroke, txt: el.tagName === 'text' ? el.textContent : ''};
    now.set(el, n);
    const p = M.prev.get(el);
    if (!p || Math.max(p.o, n.o) < 0.15) continue;
    if (Math.abs(p.own - n.own) > 0.01) out.fade++;
    const fading = n.o < 0.9 && Math.abs(p.o - n.o) > 0.01;            // fading in or out: an entrance or an exit
    let kind = '', key = '';
    if (p.tf !== n.tf || p.pos !== n.pos) {
      const a = num(p.tf), b = num(n.tf), R = el.getBoundingClientRect(), S = Math.max(R.width, R.height);
      const c = {x: R.left + R.width / 2, y: R.top + R.height / 2}, q = p.c || c;
      const d = p.tf !== n.tf ? Math.hypot(b.x - a.x, b.y - a.y) : Math.hypot(c.x - q.x, c.y - q.y);
      const turn = Math.abs(b.r - a.r), size = Math.abs(b.s - a.s) * S;
      if (d + size + turn > 0.05) kind = (d > 3 || size > 3 || turn > 2) ? 'act' : 'idle';
      n.c = c;
      key = [b.x - a.x, b.y - a.y].map(Math.round) + '/' + (b.s - a.s).toFixed(2);   // things moving in lockstep read as one
      n.ent = fading ? (p.ent || 0) + d : p.ent !== undefined && kind ? p.ent + d : undefined;
      if (n.o >= 0.5 && d > 0.05) {
        const w = M.range.get(el) || {x0: 1e9, x1: -1e9, y0: 1e9, y1: -1e9, hit: false};
        w.x0 = Math.min(w.x0, c.x); w.x1 = Math.max(w.x1, c.x); w.y0 = Math.min(w.y0, c.y); w.y1 = Math.max(w.y1, c.y);
        if (!w.hit && Math.hypot(w.x1 - w.x0, w.y1 - w.y0) >= TRAVEL) { w.hit = true; out.travel++; }
        M.range.set(el, w);
      }
    } else n.c = p.c;
    if (p.grow !== n.grow || p.txt !== n.txt || p.col !== n.col) kind = 'act';
    if (!kind) continue;
    let inside = false;                                                // a part of something already counted
    for (let q = el.parentNode; q && q !== g; q = q.parentNode) if (movers.has(q)) { inside = true; break; }
    movers.add(el);
    if (inside) continue;
    if ((fading || (n.ent !== undefined && n.ent < TRAVEL)) && p.grow === n.grow && p.txt === n.txt) out.fade++;
    else out[kind].push(kind === 'act' && key && key !== '0,0/0.00' ? key : id(el));
  }
  M.prev = now;
  return out;
 };
 const frames = [];
 for (let k = 0; k < count; k++) {                                     // the whole scene in one call: no round trip per frame
   await window.renderAt(start + k * step);
   const f = snap(k === 0);
   if (k) frames.push({t: k * step, ...f});
 }
 return frames;
}""".replace("TRAVEL", str(TRAVEL_MIN))


def judge(kind, frames, cues, step=STEP):
    """frames: one dict per sample after the first: {t, fade, act, idle, travel}. Returns the scene's figures and flags."""
    calm = kind in CALM
    first, last = (cues[0][0], cues[-1][1]) if cues else (0.0, 0.0)
    body = [f for f in frames if first <= f["t"] <= last]
    still = run = 0.0
    still_at = first
    for f in body:
        run = 0.0 if (f["fade"] or f["act"] or f["idle"]) else run + step
        if run > still:
            still, still_at = run, f["t"] - run
    crowd = run = 0.0
    crowd_at = first
    for f in body:
        run = run + step if len(set(f["act"]) | set(f["idle"])) > MOVERS_MAX else 0.0
        if run > crowd:
            crowd, crowd_at = run, f["t"] - run
    share = sum(1 for f in body if f["act"]) / len(body) if body else 0.0
    actions = sum(1 for f in body if f["act"])
    # an object easing in or out of a move looks idle for a sample or two, so idle needs a full second to count
    count = {}
    for f in body:
        for i in f["idle"]:
            count[i] = count.get(i, 0) + 1
    idlers = {i for i, c in count.items() if c * step >= 1.0}
    pair = sum(1 for f in body if len(idlers & set(f["idle"])) > 1) * step
    travel = sum(f["travel"] for f in body)
    line = lambda t: next((n for n, (a, z) in enumerate(cues, 1) if t < z), len(cues))  # noqa: E731
    static, busy = [], []
    if not calm and not actions:
        static.append("NO ACTION: only fades; give the main object something to do")
    elif not calm and share < ACTION_MIN:
        static.append(f"LITTLE ACTION: something is in action only {share:.0%} of the time, the floor is {ACTION_MIN:.0%}")
    if kind == "process" and actions and not travel:
        static.append("NO TRAVEL: a process scene needs one thing that moves from step to step")
    if still > (STILL_MAX_CALM if calm else STILL_MAX):
        static.append(f"STILL: nothing changes for {still:.1f} s from line {line(still_at)}")
    if crowd >= CROWD_MIN:
        busy.append(f"CROWDED: more than {MOVERS_MAX} things move at once for {crowd:.1f} s at line {line(crowd_at)}")
    if share > ACTION_MAX:
        busy.append(f"NO REST: something is in action {share:.0%} of the time")
    if pair >= 1.0:
        busy.append("IDLE x2: more than one object has idle motion")
    verdict = "STATIC+BUSY" if static and busy else "STATIC" if static else "BUSY" if busy else "BALANCED"
    return {"kind": kind, "verdict": verdict, "longest_still_s": round(still, 2), "action_share": round(share, 2),
            "travelling": travel, "flags": static + busy}


async def evaluate(html, script_path, only=()):
    async_playwright, _, _ = _deps()
    kinds = {s["id"]: s.get("layout", "") for s in json.loads(Path(script_path).read_text(encoding="utf-8-sig"))["scenes"]}
    res = {}
    async with async_playwright() as p:
        browser, page, errs = await _open(p, html)
        for sc in await page_timeline(page, script_path):
            if sc["id"] in ("intro", "outro") or (only and sc["id"] not in only):
                continue
            frames = await page.evaluate(SNAP_JS, [sc["start"], STEP, int(sc["dur"] / STEP)])
            res[sc["id"]] = judge(kinds.get(sc["id"], ""), frames, sc["cues"])
        await browser.close()
    if errs:
        raise SystemExit("PAGE ERROR " + errs[0])
    return res


def main():
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    ap.add_argument("html"); ap.add_argument("script"); ap.add_argument("--json"); ap.add_argument("--scene", nargs="*", default=[])
    a = ap.parse_args()
    res = asyncio.run(evaluate(a.html, a.script, set(a.scene)))
    print(f"{'scene':7}{'kind':12}{'verdict':13}{'still s':>8}{'action':>8}{'travel':>8}")
    for sid, r in res.items():
        print(f"{sid:7}{r['kind']:12}{r['verdict']:13}{r['longest_still_s']:8.1f}{r['action_share']:8.0%}{r['travelling']:8d}")
        for f in r["flags"]:
            print("         - " + f)
    ok = sum(r["verdict"] == "BALANCED" for r in res.values())
    print(f"motion: {ok} of {len(res)} scenes balanced")
    if a.json:
        Path(a.json).parent.mkdir(parents=True, exist_ok=True)
        Path(a.json).write_text(json.dumps(res, indent=2), encoding="utf-8")
    sys.exit(0 if res and ok == len(res) else 1)


if __name__ == "__main__":
    main()
