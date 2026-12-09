#!/usr/bin/env python3
"""test_profile_checks.py: regression tests for what module-animator adds to the engine.

    python test_profile_checks.py

Covers: profile loading, the segment frame, the profile's rule packs (narration and on-screen text), short-scene
timing, the `briefs` -> `refs` alias, the provenance section, and intake.py check on a hand-written inputs file.
"""
import json
import subprocess
import sys
import tempfile
from pathlib import Path

HERE = Path(__file__).resolve().parent
sys.path.insert(0, str(HERE))
import build_scenes as B  # noqa: E402
import check_animate as C  # noqa: E402
from profile import ProfileError, load  # noqa: E402

FAILS = []
NAR = ("We have all watched a careful plan fall apart on the second day, and the reason is rarely the plan itself. "
       "It is usually the part we never wrote down, because it felt too obvious to say out loud. ") * 3


def check(name, cond):
    print(("ok   " if cond else "FAIL ") + name)
    if not cond:
        FAILS.append(name)


def scene(layout, **kw):
    s = {"layout": layout, "title": f"A {layout} scene", "narration": kw.pop("narration", NAR)}
    s.update(kw)
    return s


def spec(layouts, **top):
    sp = {"profile": "ainp", "module": "Test", "segment": 1, "title": "Frame Test",
          "voice_notes": ["Plain pace.", "Dates in full."],
          "slides": [scene(l) for l in layouts]}
    sp.update(top)
    return B.validate(sp)


def errors_of(sp):
    e, w = [], []
    C.frame_checks(sp, e)
    C.narration_checks(sp, e, w)
    return e, w


# Profiles
check("ainp profile loads", load("ainp")["unit"] == "Week")
try:
    load("nope")
    check("unknown profile refused", False)
except ProfileError:
    check("unknown profile refused", True)
try:
    B.validate({"module": "x", "segment": 1, "title": "x", "slides": []})
    check("spec without profile refused", False)
except B.SpecError as e:
    check("spec without profile refused", "profile" in str(e))

# Frame
good = ["cover", "agenda", "two_card", "flow", "summary"]
e, _ = errors_of(spec(good))
check("valid frame passes", not [x for x in e if x.startswith("frame")])
final = ["cover", "agenda", "two_card", "summary", "three_column", "landing"]
e, _ = errors_of(spec(final))
check("valid final-segment frame passes", not [x for x in e if x.startswith("frame")])
e, _ = errors_of(spec(["cover", "two_card", "agenda", "summary"]))
check("agenda not second fails", any("scene 2 must be the `agenda`" in x for x in e))
e, _ = errors_of(spec(["cover", "agenda", "two_card", "flow"]))
check("missing summary fails", any("last scene must be the `summary`" in x for x in e))
e, _ = errors_of(spec(["cover", "agenda", "two_card", "summary", "flow", "landing"]))
check("final segment without three_column close fails", any("three_column" in x for x in e))
e, _ = errors_of(spec(["cover", "agenda"] + ["two_card"] * 6 + ["summary"]))
check("seven content scenes fail the cap of six", any("7 content scenes" in x for x in e))

# Short scenes: a 60-word agenda is fine (24 s), a 60-word content scene is under the floor
short = " ".join(NAR.split()[:60])
sp = spec(good)
sp["slides"][1]["narration"] = short
sp["slides"][2]["narration"] = short
_, w = errors_of(sp)
check("agenda uses the 20 to 60 s range", not any(x.startswith("scene 2 (agenda)") for x in w))
check("content scene uses the 60 to 150 s range", any(x.startswith("scene 3 (two_card)") and "under" in x for x in w))

# Rule packs
sp = spec(good)
sp["slides"][2]["narration"] = NAR + " The course's own test sorts the work."
sp["slides"][3]["left"] = {"head": "Old way", "body": "We sent the summary as JSON."}
e, _ = errors_of(sp)
check("course_label pack fires in narration", any("scene 3 narration: labels a course convention" in x for x in e))
check("dev_format pack fires on screen", any("scene 4 on-screen text: developer file format" in x for x in e))

# refs alias and provenance
sp = spec(good, topic="A topic", learning_outcomes=["Do a thing (supported)"])
sp["slides"][2]["narration"] = NAR + " Half of them, fifty percent, said so in twenty twenty-six."
sp["slides"][2]["sources"] = [{"claim": "Fifty percent said so", "briefs": ["research-brief-claude"]}]
sp["slides"][2]["narration"] += " 50"
sp = B.validate(sp)
check("briefs read as refs", sp["slides"][2]["sources"][0].get("refs") == ["research-brief-claude"])
with tempfile.TemporaryDirectory() as d:
    out = Path(d) / "prov.md"
    B.write_provenance(sp, out)
    t = out.read_text(encoding="utf-8")
    check("provenance lists topic and outcomes", "- Topic: A topic" in t and "Do a thing" in t)
    check("provenance has no hook section", "Hook" not in t)
check("script.json carries profile voice", B.to_script(sp)["edge_voice"] == load("ainp")["voice"]["edge_voice"])

# intake.py check on a hand-written file
with tempfile.TemporaryDirectory() as d:
    f = Path(d) / "module-inputs.md"
    f.write_text("# Module inputs\n\n## Week\n\n3\n\n## Week name\n\nTest Week\n\n## Learning outcomes\n\n"
                 "1 - Do one thing.\n2 - Do another.\n\n## Conceptual topics\n\n1 - First: a; b\n2 - Second\n\n"
                 "## Tools\n\nClaude, ChatGPT\n\n## Hands-on exercises\n\n1. An exercise\nFunction: Finance\n", encoding="utf-8")
    r = subprocess.run([sys.executable, str(HERE / "intake.py"), "check", "--profile", "ainp", str(f)],
                       capture_output=True, text=True, encoding="utf-8")
    info = json.loads(r.stdout)
    check("intake check passes a complete file", r.returncode == 0 and info["topics"] == ["First: a; b", "Second"])
    check("intake check reads deferred titles", info["deferred"]["Hands-on exercises"] == ["An exercise"])
    f.write_text("# Module inputs\n\n## Week\n\n3\n", encoding="utf-8")
    r = subprocess.run([sys.executable, str(HERE / "intake.py"), "check", "--profile", "ainp", str(f)],
                       capture_output=True, text=True, encoding="utf-8")
    check("intake check fails a file missing sections", r.returncode == 1)

print(f"\n{'all passed' if not FAILS else str(len(FAILS)) + ' failed'}")
sys.exit(1 if FAILS else 0)
