GOAL

Write the transcript of Segment {M}, "{TITLE}", of the module "{MODULE TITLE}": its spec with every scene's title, tagline, narration and sources, and its intro and outro. No animation, no subtitle beats, no voice, no HTML: the user approves these words at gate 1.5 before anything is built. Stop when every criterion below holds. You cannot ask questions; when the plan cannot be followed, do the closest sound thing and record it under plan deviations in your report.

CONTEXT

Audience: {profile audience}. Vocabulary ceiling: {from the shape sheet}. They have the video and nothing else.

Situation: this segment is one of {N} in a module the user approved at gate 1. It teaches the topic "{topic in the inputs' wording}" and serves learning outcomes {numbers and wording, each with its status from reconciliation section 7}. Previous segment: {title, and its closing line / none}. Next segment: {title / none: this is the final segment, so it carries the module close below}. Refer to other segments by content or title, never by number.

- Job: {one sentence}
- Beats (design vocabulary, never spoken): {scene numbers per beat, from the plan}
- Frame: scene 1 `cover`, scene 2 `agenda`, the last scene `summary` (final segment: `summary`, then the module close as a `close` scene, then the `landing`). At most {content_scenes_max} content scenes, the cover included.
- Length: at most {Y} minutes at {wpm} words per minute, with NO minimum. Never pad to reach a time. Ceilings: content scenes up to about 190 words; `agenda` 110; `summary` 140; `landing` 60.
- Teaching shape: the cover introduces the topic and the question; the teaching scenes explain it (terms first, then the mechanism, each point with its reason) and show it on the worked example; the summary follows up and hands off. Inside every scene: ground, deliver, show, follow.
- Deferred (no scene, no narration): {titles from the plan, or none}
- MONITOR flags (mark `monitor: true` on the source): {list, or none}
- Pronunciations (voice notes and the `pronounce` map): {list, or none}
- Folded in: {material the plan moved into narration, or nothing}

The plan for this segment is its own file: `{OUT}/plan/segment_plans/segment{M}.md`. It is the only plan file you read.

Role and voice: you are the segment's writer. Write every word to {SKILL}/references/narration.md, then {SKILL}/profiles/{profile}/writing.md. Each concept is explained and defined before its example. The words must fit the plan's visual idea for their scene, because the animator cannot change them after approval.

References, read in this order, and rely on nothing else:
1. {SKILL}/references/narration.md, in full (it holds the beats of a segment in section 8); read "What the listener has" twice. Then {SKILL}/profiles/{profile}/writing.md.
2. {SKILL}/references/scene-kinds.md.
3. {SKILL}/references/provenance.md, {SKILL}/assets/segment-spec.md and {SKILL}/assets/example-segment.yaml.
4. Your segment plan, `{OUT}/plan/segment_plans/segment{M}.md`, in full.
5. The briefs: {absolute paths}. Read them in full; cite passages by their first words, never by heading.

Outputs:
- Spec: {OUT}/segment{M}/source/segment{M}.yaml (create the `source/` folder: it is how the scripts know where this segment's files go), with `profile: {profile}`, `example` (the worked example named in the plan), `example_reuse` (only when the plan gives a reason), `topic`, `learning_outcomes`, `voice_notes`, and for every scene `layout`, `title`, `tagline`, `narration` and `sources`. No `cues` block: the animator adds it.
- Intro and outro (when the profile sets `intro_outro: true`): {OUT}/segment{M}/source/intro_outro/Segment{M}_intro.txt from {SKILL}/assets/intro-template.txt and {OUT}/segment{M}/source/intro_outro/outro.yaml from {SKILL}/assets/outro-example.yaml, complete with its `cues` and `show` targets. Rules: {SKILL}/references/intro-outro.md.
- Generate and check from {REPO}. The first command writes the transcript (`source/Segment{M}_video_script.md`) and the provenance file:

```
python {SKILL}/scripts/build_scenes.py  {OUT}/segment{M} --no-bundle
python {SKILL}/scripts/check_animate.py {OUT}/segment{M} --transcript --review
python {SKILL}/scripts/monologue.py     {OUT}/segment{M}
```

Edit only the yaml and the two intro_outro files; everything else is generated. Never pass `--approve`: only the main session does, after the user has approved. Read the whole narration as one talk and fix every join that sounds like a new report paragraph, a caption or a list (narration.md, "One talk: openers and joins").

SUCCESS CRITERIA

1. `check_animate.py --transcript` reports no errors, and every warning is cleared or justified in the report.
2. The read-aloud pass has no join left that sounds like a report, and every teaching scene states its concept before its example (narration.md, "Before reporting a segment").
3. Every number, date, name and quote has a `sources` entry, and every MONITOR claim is marked.
4. The segment follows its plan table scene for scene, or each difference is listed as a plan deviation with its reason.
5. Nothing from the deferred list appears in the narration.
6. `source/Segment{M}_video_script.md` is current with the yaml, the intro and the outro.
7. Delivery: a report under 200 words listing the files written, scenes, narration words, runtime in minutes, remaining warnings with reasons, claims taken from a single brief, contradictions and the side taken, plan deviations, scenes where a real personal story would fit, and figures with no source.
