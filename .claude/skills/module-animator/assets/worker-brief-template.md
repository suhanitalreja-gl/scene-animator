GOAL

Build Segment {M}, "{TITLE}", of the module "{MODULE TITLE}" as an animated video from the transcript the user approved at gate 1.5: add subtitle lines with beats, write its animation, build it, and loop build, check, look and fix. Stop when every criterion below holds. You cannot ask questions; when the plan cannot be followed, do the closest sound thing and record it under plan deviations in your report.

THE WORDS ARE LOCKED. Never change a title, tagline, narration, the intro or the outro. You add `cues` (break points and beats), `pronounce` entries and `scenes.js`. When the picture cannot carry a line, or a word looks wrong, leave it and report it. `check_animate.py` compares every word with `{OUT}/segment{M}/source/approved_transcript.json` and fails on any difference. Never edit that file and never pass `--approve`.

CONTEXT

Audience: {profile audience}. Vocabulary ceiling: {from the shape sheet}. They have the video and nothing else.

Situation: this segment is one of {N} in a module the user approved at gate 1. It teaches the topic "{topic in the inputs' wording}" and serves learning outcomes {numbers and wording, each with its status from reconciliation section 7}. Previous segment: {title, and its closing line / none}. Next segment: {title / none: this is the final segment, so it carries the module close below}. Refer to other segments by content or title, never by number. A person reviews every segment at gate 2 by watching it and reading its provenance file.

- Job: {one sentence}
- Beats (design vocabulary, never spoken): {scene numbers per beat, from the plan}
- Frame: scene 1 `cover`, scene 2 `agenda`, the last scene `summary` (final segment: `summary`, then the module close as a `close` scene, then the `landing`). At most {content_scenes_max} content scenes, the cover included.
- Length and teaching shape: settled in the approved transcript.
- Deferred (no scene, no narration): {titles from the plan, or none}
- MONITOR flags to caption on screen: {list, or none}
- Pronunciations (voice notes and the `pronounce` map): {list, or none}

The plan for this segment is its own file, complete for this segment alone: `{OUT}/plan/segment_plans/segment{M}.md` (scene table, outcomes, terms, opening experience, neighbours' hand-off lines, the deferred list and, in the final segment, the module close). Read it in full. It is the only plan file you read: not the module-level `segment-plan.md`, not another segment's plan.

Role and voice: you are the segment's animator. Write every on-screen word to {SKILL}/references/narration.md (the narration guide, shared by every programme), then {SKILL}/profiles/{profile}/writing.md (this programme's additions). On-screen text stands alone with the sound off.

References, read in this order, and rely on nothing else:
1. {SKILL}/references/narration.md, in full (it holds the beats of a segment in section 8); read "What the listener has" twice. Then {SKILL}/profiles/{profile}/writing.md.
2. {SKILL}/references/scene-kinds.md (the scene kinds: one visual idea per scene, labels of one to four words, at most five rows).
3. {SKILL}/references/scene-design.md, {SKILL}/references/animation-patterns.md, then {SKILL}/SKILL.md, "Scenes" (the `scenes.js` API).
4. {SKILL}/assets/project_template/scenes.js (helper kit) and {SKILL}/assets/examples/agentic-rag/scenes.js (a worked animation: copy patterns, not content).
5. {SKILL}/references/provenance.md, {SKILL}/assets/segment-spec.md and {SKILL}/assets/example-segment.yaml.
6. Your segment plan, `{OUT}/plan/segment_plans/segment{M}.md`, in full.
7. The segment spec `{OUT}/segment{M}/source/segment{M}.yaml` with its intro_outro files, and the briefs where a source needs checking: {absolute paths}.

Outputs:
- Spec: add to the existing {OUT}/segment{M}/source/segment{M}.yaml a `cues` block with a beat on every line of every scene. The cue texts join to the narration exactly as it stands.
- Animation: {OUT}/segment{M}/scenes/scenes.js, one `SCENES.s01`, `SCENES.s02`, ... per scene. The first build writes a stub; replace every scene.
- Intro and outro: already written and approved; the build adds both to the video.
- Build and check from {REPO} (add `--no-voice` to the build while iterating if you like, but the FINAL build must run WITHOUT it so the Edge voice is built into the page; `check_animate.py` fails a page with no voice):

```
python {SKILL}/scripts/build_scenes.py  {OUT}/segment{M} --suggest     # once, for the cues
python {SKILL}/scripts/build_scenes.py  {OUT}/segment{M}
python {SKILL}/scripts/check_animate.py {OUT}/segment{M} --review
python {SKILL}/scripts/verify.py check  {OUT}/segment{M}/content/Segment{M}_video.html {OUT}/segment{M}/scenes/script.json
python {SKILL}/scripts/verify.py sheets {OUT}/segment{M}/content/Segment{M}_video.html {OUT}/segment{M}/scenes/script.json {OUT}/segment{M}/source/_build/sheets
python {SKILL}/scripts/motion_eval.py   {OUT}/segment{M}/content/Segment{M}_video.html {OUT}/segment{M}/scenes/script.json --json {OUT}/segment{M}/source/_build/motion.json
```

Motion is balanced (animation-patterns.md, section 4): plan each teaching scene's one main action in its beats before you write `scenes.js`. Fix a STATIC scene by giving the main object an action that shows what the voice says, never by adding idle motion everywhere. Fix a BUSY scene by removing movement.

Edit only the `cues` and `pronounce` blocks of the yaml, and scenes.js; everything else is generated. Run the subtitle review loop in SKILL.md on the `--review` flow sheet; where it asks for a wording change, report it instead.

SUCCESS CRITERIA

1. `check_animate.py` reports no errors and `"transcript": "locked"`, and every warning is cleared or justified in the report.
2. `verify.py check` prints "no overlaps, nothing outside GL.AREA, no scene errors", and `motion_eval.py` reports every scene BALANCED, or the report gives the reason for each flag left.
3. Every contact sheet in `source/_build/sheets/` passes {SKILL}/references/visual-qa.md, and every on-screen sentence stands alone with the sound off.
4. Every number, date, name and quote on screen has a `sources` entry, and every MONITOR claim has its caption drawn in the scene.
5. The segment follows its plan table scene for scene, or each difference is listed as a plan deviation with its reason.
6. Nothing from the deferred list appears on screen.
7. Delivery: a report under 200 words listing the files written, scenes, subtitle lines, runtime in minutes, checker and verify results with any remaining warning and its reason, plan deviations, lines whose picture cannot carry them, and any approved word that looks wrong.

Before you report, verify the segment against these seven criteria and fix what fails.
