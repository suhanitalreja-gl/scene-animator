"""Tests for motion_eval.py: the verdicts, then the sampler on a small page whose motion is known. python test_motion_eval.py"""
import asyncio, json, sys, tempfile
from pathlib import Path
sys.path.insert(0, str(Path(__file__).resolve().parent))
from motion_eval import STEP, evaluate, judge

bad = 0
def ok(name, cond, info=""):
    global bad
    bad += not cond
    print(("ok   " if cond else "FAIL ") + name + ("" if cond else f"  {info}"))

def run(kind, f):
    fr = [{"t": k * STEP, "fade": 0, "act": [], "idle": [], "travel": 0, **f(k * STEP)} for k in range(1, 81)]
    return judge(kind, fr, [(0.5, 19.0)])
beat = lambda t: {"act": [1]} if t % 4 < 1 else {}
r = run("definition", beat); ok("one short action every 4 s is balanced", r["verdict"] == "BALANCED", r)
r = run("definition", lambda t: {"fade": 1} if t % 4 < 1 else {}); ok("only fades is static", "NO ACTION" in str(r), r)
r = run("agenda", lambda t: {"fade": 1} if t % 4 < 1 else {}); ok("an agenda may only fade", r["verdict"] == "BALANCED", r)
r = run("definition", lambda t: {"act": [1]} if t < 3 else {}); ok("a long freeze is static", "STILL" in str(r), r)
r = run("definition", lambda t: {"act": [1]}); ok("constant action is busy", "NO REST" in str(r), r)
r = run("definition", lambda t: {"act": [1, 2, 3]} if t % 4 < 1 else {}); ok("three movers are crowded", "CROWDED" in str(r), r)
r = run("definition", lambda t: {**beat(t), "idle": [7, 8]}); ok("two idle objects are busy", "IDLE x2" in str(r), r)
r = run("process", beat); ok("a process scene needs a traveller", "NO TRAVEL" in str(r), r)

HTML = """<!DOCTYPE html><svg id="svg" width="1920" height="1080"><g id="a"><g id="box"><rect x="100" y="400" width="80" height="80"/></g>
<g id="lab"><text x="900" y="600">Label</text></g></g></svg><div id="err" hidden></div><script>
const S=[['fades',0],['travels',1],['floats',2]], L=14, box=document.getElementById('box'), lab=document.getElementById('lab');
window.getTimeline=()=>({scenes:S.map(([id],i)=>({id,start:i*L,dur:L,cues:[{start:i*L+.5,end:i*L+13}]}))});
const c=v=>Math.max(0,Math.min(1,v));
window.renderAt=T=>{const i=Math.min(2,Math.floor(T/L+1e-9)),t=T-i*L; let x=0,y=0;
 if(i===1) x=600*(c((t-3)/1)+c((t-8)/1))/2; if(i===2) y=4*Math.sin(t*1.8);
 box.style.opacity=c(t/.6); box.style.transform=`translate(${x}px,${y}px)`;
 const p=c((t-5)/.6); lab.style.opacity=p; lab.style.transform=`translate(0px,${20*(1-p)}px)`;};
window.__ready=true;</script>"""
with tempfile.TemporaryDirectory() as d:
    h, s = Path(d, "p.html"), Path(d, "s.json")
    h.write_text(HTML, encoding="utf-8"); s.write_text(json.dumps({"scenes": [{"id": i, "layout": "definition"} for i in ("fades", "travels", "floats")]}), encoding="utf-8")
    r = asyncio.run(evaluate(str(h), str(s)))
ok("page: fade with a small slide is an entrance", r["fades"]["action_share"] == 0, r["fades"])
ok("page: a moving box travels", r["travels"]["travelling"] == 1 and r["travels"]["verdict"] == "BALANCED", r["travels"])
ok("page: idle float is not an action", "NO ACTION" in str(r["floats"]) and "STILL" not in str(r["floats"]), r["floats"])
print("\nall passed" if not bad else f"\n{bad} failed"); sys.exit(bool(bad))
