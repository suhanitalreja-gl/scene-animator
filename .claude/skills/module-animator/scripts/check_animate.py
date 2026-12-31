#!/usr/bin/env python3
"""
check_animate.py: verify an animated segment before a human looks at it.

    python check_animate.py module5/animated-video/segment2            # JSON report, exit 1 on any error
    python check_animate.py module5/animated-video/segment2 --review   # also print the subtitle flow sheet
    python check_animate.py module5/animated-video/segment2 --transcript   # before gate 1.5: the words only
    python check_animate.py module5/animated-video/segment2 --approve      # after gate 1.5: lock the approved words

`--transcript` runs families 1 to 3 below, and the intro and outro presence checks, on a segment that has no
animation, voice or HTML yet (run build_scenes.py --no-bundle first). `--approve` runs the same checks and, when
there is no error, saves the words to segment{N}/approved_transcript.json. From then on the full check fails if a
title, tagline, narration, the intro or the outro differs from that file.

Paths here are for a segment without a source/ folder; scripts/layout.py says where they are in a split one.

Runs four families of checks on segment{N}/segment{N}.yaml and segment{N}/scenes/. Limits come from the spec's
profile (profiles/<name>/profile.yaml, `limits`); the numbers below are the defaults.

1. Frame (references/segment-planning.md, "The segment frame"): scene 1 `cover`, scene 2 `agenda`, the last scene
   `summary`, or in the final segment `summary`, the module close (`close`), then `landing`; at most the profile's content scenes.
2. Narration, per scene (references/narration.md, plus the profile's rule packs):
   ERROR  em/en dash, contrastive construction, evaluative filler, hands-on in narration, a production artefact,
          a generic source reference, arc vocabulary, a numbered segment, eye-direction, a rule-pack hit (also in
          on-screen text), first person singular, machine or marketing words, generated-sounding phrases
          (narration.md), two scenes that open with the same five words, segment over the profile's cap
   WARN   passive voice, filler, sentence rhythm, marker overuse, no questions (narration.md), label-like opener,
          self-correction, digits, a content scene over 90 s (agenda, list, summary, close and landing over
          60 s; landing over 60 words), missing first-person plural. No minimum length: a short scene
          or segment is fine when it is taught fully
   (The slide pipeline's "no digit in the first eight words" rule existed for audio alignment; the animated pipeline
   needs no alignment, so it is not checked.)
3. Subtitles (scripts/check_script.py over scenes/script.json): line length, timing, straight quotes,
   dashes, contrast, filler, logic flow of answers and questions. Its ERRORs are errors here. Its connector-variety
   WARNs stay warnings: narration opens scenes per references/narration.md, "One talk: openers and joins".
4. The build: script.json in step with the yaml (rerun build_scenes.py if not), every line has a beat, scenes.js
   defines every scene and no stub is left, Segment{N}_video.html newer than scenes.js and script.json.

The visual checks (overlaps, bounds, scene errors at runtime) are scripts/verify.py; run them too.
"""
import json
import re
import subprocess
import sys
from pathlib import Path

import yaml

HERE = Path(__file__).resolve().parent
sys.path.insert(0, str(HERE))
import build_scenes as B  # noqa: E402
import layout as L_  # noqa: E402
from narrationrules import (ARC, GENERIC_SOURCE, HANDS_ON, PRODUCTION, SEGMENT_NUMBER, label_opener,  # noqa: E402
                            scan_craft, scan_packs, segment_craft, snippet)
from textrules import CONTRASTIVE, EVALUATIVE, scan_deixis, scan_self_correction, voice_counts  # noqa: E402

SHORT = ("agenda", "summary", "landing", "list", "close")
CLOSES = ("close", "three_column")      # three_column: the module close of a segment converted from slides


def frame_checks(spec, errors):
    """cover, agenda, content, summary; the final segment ends summary, module close, landing."""
    lays = [s["layout"] for s in spec["slides"]]
    cap = spec["_profile"]["limits"]["content_scenes_max"]
    if not lays:
        return
    if lays[0] != "cover":
        errors.append(f"frame: scene 1 is `{lays[0]}`; every segment opens on a `cover`")
    if len(lays) < 2 or lays[1] != "agenda":
        errors.append("frame: scene 2 must be the `agenda`")
    final = lays[-1] == "landing"
    want = len(lays) - 3 if final else len(lays) - 1
    if want < 0 or lays[want] != "summary":
        errors.append("frame: the last scene must be the `summary`" if not final else
                      "frame: a final segment ends `summary`, the module close (`close`), then `landing`")
    elif final and lays[-2] not in CLOSES:
        errors.append("frame: the module close before the `landing` is a `close` scene, one takeaway per reader")
    for k, lay in enumerate(lays, 1):
        if lay == "agenda" and k != 2:
            errors.append(f"frame: scene {k} is an `agenda`; the agenda is scene 2 only")
        if lay == "summary" and k - 1 != want:
            errors.append(f"frame: scene {k} is a `summary`; one summary per segment, at its end")
        if lay == "landing" and k != len(lays):
            errors.append(f"frame: scene {k} is a `landing`; only the module's last scene is")
    content = len(lays) - 2 - (2 if final else 0)      # the cover counts; agenda, summary, close and landing do not
    if content > cap:
        errors.append(f"frame: {content} content scenes (cover included); the cap is {cap}")


def example_checks(spec, folder, errors, warnings):
    """Each segment of a unit has its own worked example (references/narration.md, section 4)."""
    def key(value):
        return " ".join(str(value or "").lower().split())

    mine = key(spec.get("example"))
    if not mine:
        warnings.append("spec has no `example` key: name the segment's worked example, so reuse across segments is caught")
        return
    if spec.get("example_reuse"):                        # the plan's reason for continuing an earlier piece of work
        return
    root = L_.root(folder).resolve()
    for other in sorted(root.parent.glob("segment*")):
        if other == root or not re.fullmatch(r"segment\d+", other.name):
            continue
        for path in (other / "source" / f"{other.name}.yaml", other / f"{other.name}.yaml"):
            if path.is_file():
                theirs = yaml.safe_load(path.read_text(encoding="utf-8")) or {}
                if key(theirs.get("example")) == mine and not theirs.get("example_reuse"):
                    errors.append(f"example '{spec['example']}' is also the example of {other.name}; give this segment its "
                                  "own, or set `example_reuse` to the reason it continues that work")
                break


def narration_checks(spec, errors, warnings):
    lim = spec["_profile"]["limits"]
    WPM = lim["wpm"]
    packs = spec["_profile"]["rule_packs"]
    taught = [t.lower() for t in spec["_profile"].get("taught_terms") or []]
    no_we = 0
    nars = [s["narration"] for s in spec["slides"]]
    for i, nar in enumerate(nars, 1):
        low = nar.lower()
        if "—" in nar:
            errors.append(f"scene {i} narration: em dash")
        if "–" in nar:
            errors.append(f"scene {i} narration: en dash")
        for pat, name in CONTRASTIVE:
            m = re.search(pat, low)
            if m:
                errors.append(f"scene {i} narration: contrastive construction ({name}): \"{nar[max(0, m.start() - 10):m.end() + 10].strip()}\"")
        for w in EVALUATIVE:
            if re.search(rf"\b{re.escape(w)}\b", low):
                errors.append(f"scene {i} narration: evaluative filler '{w}'")
        for group, kind in ((HANDS_ON, "hands-on exercise"), (PRODUCTION, "production artefact"),
                            (GENERIC_SOURCE, "generic source reference"), (ARC, "arc vocabulary spoken"),
                            (SEGMENT_NUMBER, "numbered segment")):
            # A taught phrase is blanked at equal length, so a snippet still points at the right words.
            scanned = low
            for t in taught if group is PRODUCTION else []:
                scanned = re.sub(rf"\b{re.escape(t)}s?\b", lambda x: " " * len(x.group()), scanned)
            for pat, name in group:
                m = re.search(pat, scanned)
                if m:
                    errors.append(f"scene {i} narration: {kind} ({name}): \"{snippet(nar, m)}\"")
                    break
        for name, hit in scan_deixis(nar):
            errors.append(f"scene {i} narration: directs the eye ({name}): \"{hit}\"")
        for name, hit in scan_packs(nar, packs):
            errors.append(f"scene {i} narration: {name}: \"{hit}\"")
        for name, hit in scan_packs(B.slide_text(spec["slides"][i - 1]), packs):
            errors.append(f"scene {i} on-screen text: {name}: \"{hit}\"")
        for level, msg in scan_craft(nar):
            (errors if level == "error" else warnings).append(f"scene {i} narration: {msg}")
        for name, hit in scan_self_correction(nar):
            warnings.append(f"scene {i} narration: self-correction or filler ({name}): \"{hit}\"")
        cap = 8 if spec["slides"][i - 1]["layout"] in ("agenda", "list", "summary", "close") else 4
        for lab in spec["slides"][i - 1].get("labels") or []:
            if len(lab.split()) > cap:
                warnings.append(f"scene {i} label \"{lab}\" has {len(lab.split())} words; on-screen labels are {'phrases of up to eight words' if cap == 8 else 'one to four words'} that reuse the narration's own")
        op = label_opener(nar)
        if op:
            warnings.append(f"scene {i}: opener reads as a label ({op[1]}): \"{op[0]}\"")
        lay = spec["slides"][i - 1]["layout"]
        lo, hi = lim["short_scene_seconds"].get(lay, lim["content_scene_seconds"]) if lay in SHORT else lim["content_scene_seconds"]
        secs = len(nar.split()) / WPM * 60
        if secs > hi:
            warnings.append(f"scene {i} ({lay}): {len(nar.split())} words, {secs:.0f}s, over the {hi}s ceiling")
        if lay == "landing" and len(nar.split()) > 60:
            warnings.append(f"scene {i} (landing): {len(nar.split())} words, over the 60-word ceiling")
        if re.search(r"\d", nar):
            warnings.append(f"scene {i}: digits in narration; spell numbers out (the subtitle shows what the voice says)")
        we, _ = voice_counts(nar)
        no_we += we == 0
    for msg in segment_craft(nars, [s["layout"] for s in spec["slides"]]):
        warnings.append(msg)
    if nars and no_we * 2 >= len(nars):
        warnings.append(f"first-person plural absent from {no_we} of {len(nars)} scenes")
    seen = {}
    for i, nar in enumerate(nars, 1):
        key = " ".join(re.sub(r"[^\w\s]", "", nar.lower()).split()[:5])
        if key in seen:
            errors.append(f"scenes {seen[key]} and {i} open with the same five words: \"{key}\"")
        seen.setdefault(key, i)
    words = sum(len(n.split()) for n in nars)
    mn, mx = lim["segment_minutes"]
    if words / WPM > mx:
        errors.append(f"segment runs {words / WPM:.1f} min at {WPM} wpm, cap is {mx}")
    # no minimum length: a short segment is fine when every point is taught (intro, explanation, example, follow-up)
    return words


def subtitle_checks(proj, errors, warnings, review):
    import os
    env = dict(os.environ, PYTHONUTF8="1", PYTHONIOENCODING="utf-8")   # Windows: the child would print cp1252
    r = subprocess.run([sys.executable, str(HERE / "check_script.py"), str(proj)] + (["--review"] if review else []),
                       capture_output=True, text=True, encoding="utf-8", errors="replace", env=env)
    sheet = []
    for line in r.stdout.splitlines():
        if line.startswith("ERROR "):
            errors.append("subtitles: " + line[6:].strip())
        elif line.startswith("WARN "):
            msg = line[5:].strip()
            if "no \"beat\"" in msg:
                continue                                  # reported once, below, as an error
            warnings.append("subtitles: " + msg)
        elif review:
            sheet.append(line)
    if r.returncode not in (0, 1):
        errors.append(f"check_script.py failed: {r.stderr.strip()[-400:]}")
    return sheet


def intro_outro_checks(spec, folder, proj, script, errors):
    """One video = blank intro + segment + outro (build_scenes.add_intro_outro). Required when the profile says so."""
    d, n = folder / "intro_outro", spec["segment"]
    ids = [s["id"] for s in script["scenes"]]
    for f, sid, what in ((d / f"Segment{n}_intro.txt", "intro", "intro"), (d / "outro.yaml", "outro", "outro")):
        if f.is_file() and sid not in ids:
            errors.append(f"{f.name} exists but the video has no {what}: rerun build_scenes.py")
        elif not f.is_file() and spec["_profile"].get("intro_outro"):
            errors.append(f"intro_outro/{f.name} missing: the profile puts the {what} in the video "
                          f"({'assets/intro-template.txt' if sid == 'intro' else 'assets/outro-example.yaml'}; references/intro-outro.md)")
    if ids and "intro" in ids and ids[0] != "intro":
        errors.append("the intro must be the first scene")
    if ids and "outro" in ids and ids[-1] != "outro":
        errors.append("the outro must be the last scene")


def build_checks(spec, folder, proj, errors, warnings):
    sj, js = proj / "script.json", proj / "scenes.js"
    if not sj.is_file():
        errors.append(f"{sj} missing: run build_scenes.py")
        return None
    script = json.loads(sj.read_text(encoding="utf-8-sig"))
    want = B.to_script(spec)
    full = script
    script = {**script, "scenes": [s for s in script["scenes"] if s["id"] not in ("intro", "outro")]}
    intro_outro_checks(spec, L_.source(folder), proj, full, errors)
    have_ids = [s["id"] for s in script["scenes"]]
    if have_ids != [s["id"] for s in want["scenes"]] or \
            [[q["text"] for q in s["cues"]] for s in script["scenes"]] != [[q["text"] for q in s["cues"]] for s in want["scenes"]] or \
            [(s["title"], s["tagline"]) for s in script["scenes"]] != [(s["title"], s["tagline"]) for s in want["scenes"]]:
        errors.append("scenes/script.json is out of step with the yaml (or was edited by hand): rerun build_scenes.py. "
                      "Edits made in the page come back as a saved script.json; copy their text into the yaml cues, never into script.json")
    nob = [f"{s['id']}:{k}" for s in script["scenes"] for k, q in enumerate(s["cues"], 1) if not (q.get("beat") or "").strip()]
    if nob:
        errors.append(f"{len(nob)} lines without a beat (first: {', '.join(nob[:5])}): write a `cues:` block per slide in the yaml")
    if not js.is_file():
        errors.append(f"{js} missing")
        return script
    src = js.read_text(encoding="utf-8")
    for i in have_ids:
        if f"SCENES.{i}" not in src and f'SCENES["{i}"]' not in src:
            errors.append(f"scenes.js has no SCENES.{i}")
    stubs = re.findall(r"SCENES\.(\w+) = \{ build\(h\) \{ return \{\}; \}, update\(h, s\) \{ \} \};", src)
    if stubs:
        errors.append(f"scenes.js still has {len(stubs)} stub scene(s): {', '.join(stubs[:8])}")
    if "Date.now" in src or "requestAnimationFrame" in src or "setTimeout" in src:
        errors.append("scenes.js uses Date.now / requestAnimationFrame / setTimeout; update() must be a pure function of h.t")
    vf = proj / "voice.json"
    if not vf.is_file():
        errors.append("scenes/voice.json missing: the page has no voice. Run build_scenes.py without --no-voice (the final build must carry the voice)")
    else:
        v = json.loads(vf.read_text(encoding="utf-8"))
        stale = [s["id"] for s in full["scenes"] if (v.get("scenes", {}).get(s["id"], {}).get("texts") != [q["text"] for q in s["cues"]])]
        if stale:
            errors.append(f"the voice is out of date for scene(s) {', '.join(stale)}: rerun build_scenes.py")
    html = L_.content(folder) / f"Segment{spec['segment']}_video.html"
    srt = html.with_suffix(".srt")
    if not html.is_file():
        errors.append(f"{html.name} missing: run build_scenes.py")
    elif vf.is_file() and "window.__VOICE__=" not in html.read_text(encoding="utf-8"):
        errors.append(f"{html.name} has no voice built in: rerun build_scenes.py without --no-voice")
    elif html.stat().st_mtime + 1 < max(f.stat().st_mtime for f in (js, sj, *(L_.source(folder) / "intro_outro").glob("*")) if f.is_file()):
        errors.append(f"{html.name} is older than scenes.js or script.json: rerun build_scenes.py")
    if L_.is_split(folder) and vf.is_file() and not srt.is_file():
        errors.append(f"content/{srt.name} missing: rerun build_scenes.py")
    return script


APPROVED = "approved_transcript.json"


def transcript_checks(spec, folder, proj, errors):
    """The words-only counterpart of build_checks: script.json is current and the intro and outro are in it."""
    sj = proj / "script.json"
    if not sj.is_file():
        errors.append(f"{sj} missing: run build_scenes.py --no-bundle")
        return None
    full = json.loads(sj.read_text(encoding="utf-8-sig"))
    script = {**full, "scenes": [s for s in full["scenes"] if s["id"] not in ("intro", "outro")]}
    want = B.to_script(spec)

    def words_of(sc):
        return [(s["id"], s["title"], s["tagline"], [q["text"] for q in s["cues"]]) for s in sc["scenes"]]

    if words_of(script) != words_of(want):
        errors.append("scenes/script.json is out of step with the yaml: rerun build_scenes.py --no-bundle")
    intro_outro_checks(spec, folder, proj, full, errors)
    return script


def approved_checks(spec, folder, errors):
    """Compare the words with the ones approved at gate 1.5. Returns 'locked', or 'not approved' when there is no file."""
    f = folder / APPROVED
    if not f.is_file():
        return "not approved"
    old = json.loads(f.read_text(encoding="utf-8"))
    new = json.loads(json.dumps(B.spoken_words(spec, folder)))
    changed = []
    if len(old["scenes"]) != len(new["scenes"]):
        changed.append(f"the number of scenes ({len(old['scenes'])} approved, {len(new['scenes'])} now)")
    else:
        for i, (a, b) in enumerate(zip(old["scenes"], new["scenes"]), 1):
            changed += [f"scene {i} {k}" for k in ("title", "tagline", "narration") if a[k] != b[k]]
    changed += [f"the {k}" for k in ("intro", "outro") if old[k] != new[k]]
    if changed:
        errors.append(f"words differ from the transcript approved at gate 1.5: {', '.join(changed)}. Restore them; "
                      "only a change the user has agreed to is locked again with --approve")
    return "locked"


def main():
    args = [a for a in sys.argv[1:] if not a.startswith("--")]
    review = "--review" in sys.argv[1:]
    approve = "--approve" in sys.argv[1:]
    words_only = approve or "--transcript" in sys.argv[1:]
    if len(args) != 1:
        sys.exit(__doc__)
    try:
        spec, path = B.load_spec(args[0])
        spec = B.validate(spec)
    except B.SpecError as e:
        print(json.dumps({"errors": [f"SPEC ERROR: {e}"], "warnings": [], "info": {}}, indent=2))
        sys.exit(1)
    folder = path.parent                                # where the yaml, the intro and outro and the approval are
    proj = L_.root(folder) / "scenes"
    errors, warnings = [], []
    frame_checks(spec, errors)
    example_checks(spec, folder, errors, warnings)
    words = narration_checks(spec, errors, warnings)
    if words_only:
        script = transcript_checks(spec, folder, proj, errors)
    else:
        script = build_checks(spec, folder, proj, errors, warnings)
        transcript = approved_checks(spec, folder, errors)
    sheet = subtitle_checks(proj, errors, warnings, review) if script else []
    wpm = spec["_profile"]["limits"]["wpm"]
    info = {"profile": spec["profile"], "scenes": len(spec["slides"]), "narration_words": words,
            f"runtime_minutes_at_{wpm}wpm": round(words / wpm, 2)}
    if not words_only:
        info["transcript"] = transcript
    elif approve and not errors:
        (folder / APPROVED).write_text(json.dumps(B.spoken_words(spec, folder), ensure_ascii=False, indent=2) + "\n",
                                       encoding="utf-8")
        info["transcript"] = "locked"
    if script:
        info["subtitle_lines"] = sum(len(s["cues"]) for s in script["scenes"])
        info["longest_line"] = max((len(q["text"]) for s in script["scenes"] for q in s["cues"]), default=0)
    print(json.dumps({"errors": errors, "warnings": warnings, "info": info}, indent=2, ensure_ascii=False))
    if review and sheet:
        print("\n".join(sheet))
    sys.exit(1 if errors else 0)


if __name__ == "__main__":
    main()
