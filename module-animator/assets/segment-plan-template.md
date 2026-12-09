# Segment plan: {UNIT NAME}

Profile: `{profile}`. Unit folder: `{unit}`, {unit label} {N}. Inputs: `{unit}/module-inputs.md`. Briefs read: {list the files the profile's research_glob found, plus seed material}. Reconciliation: `{unit}/{output_folder}/plan/reconciliation.md`.
Audience: {the profile's audience}.

The module is planned from the unit's learning outcomes and conceptual topics, one segment per topic, and teaches each topic formally: terms are defined on screen before use, the concept is built before the example, and every subtopic has a scene. Every segment runs on the frame cover, agenda, content, summary (`references/segment-planning.md`, "The segment frame"). Agenda and summary scenes run 20 to 60 seconds; content scenes 150 to 165 words; at most {content_scenes_max} content scenes per segment, cover included. Each scene is an animation built in two to four phases (`references/scene-design.md`).

Illustrative scenarios: narration introduces a brief's illustrative example as a case to picture, never as a reported event. Named studies and vendor figures are told as fact.

## Learning outcomes

| LO | After this module, a learner can | Taught in segments |
|---|---|---|
| 1 | {outcome, in the inputs' wording} | {segments} |

{One line on any outcome whose verb is done in the deferred work, and which concepts the video teaches for it.}

## Topic coverage

| Topic (inputs' wording) | Subtopics | Segment, scenes |
|---|---|---|
| 1. {topic} | {subtopics after the colon, or drawn from the briefs when the topic has none} | {segment}: {scenes} |

## Shape sheet

| Signal | Reading from the briefs |
|---|---|
| Framework cardinality | {per topic} |
| Terms to define | {per topic} |
| Chronology | |
| Binaries | |
| Worked example | |
| Tensions and costs | |
| Reversal (click candidate) | |
| Experience (opening) | |
| Audience vocabulary ceiling | {terms taught then used; terms kept out} |

## Spine

{N} segments, one per conceptual topic, in the inputs' order. Each line: job <- the topic and brief content it carries. Every segment: cover, agenda, content, summary.

| # | Title (2 to 4 words) | Job | LOs | Scenes | Est. minutes |
|---|---|---|---|---|---|
| 1 | | | | | |

Total: {scenes} scenes, about {X} to {Y} minutes of narration.

## Segment {M}: {Title}

LOs: {numbers}. Topic {n}, {all subtopics, or which}. Job: {one sentence}. Opens on: {the experience, or the hand-off from the previous segment}. Closes on: {the small closing tip and the hand-off}. Folded in: {material moved into a neighbour's narration, or "nothing"}. Running example kept across the segment: {who or what, or none}.

| Scene | Beat | Content signal | Layout | On screen, phase by phase | Narration draws from (brief, first words of passage) | Provenance |
|---|---|---|---|---|---|---|
| 1 | experience | | `cover` | | | |
| 2 | agenda | segment agenda | `agenda` (3 to 5) | "In this segment we will:" {items written out; the definitions item names every term scene 3 defines} | this plan | none |
| 3 | teaching | terms defined | | | | |
| 4 | mechanism | | | | | |
| 5 | mechanism | | | | | |
| 6 | mechanism | | | | | |
| 7 | click | | | | | |
| 8 | summary, landing (beat) | recap | `summary` (3 to 5) | {one sentence per point taught, built one per line} | scenes 3 to 7 | |

"On screen, phase by phase" names the two to four pictures the scene builds through, for example "the weak list; the five-line rewrite; the one check that failed". Omit the click row when reconciliation lists no genuine reversal for this topic. Segment 1 adds the module objectives scene (`bullets`) after its agenda. In the final segment the summary is followed by the module close (`three_column`) and the module's one `landing` scene.

MONITOR flags: {claims, each with the scene it lands on}.
Pronunciations: {names and model names}.

{repeat the block per segment}

## Deferred

{Every item in the profile's deferred sections of the inputs file, by section and title, plus any brief passage (first words) that describes a learner exercise. None gets a scene or narration; another process plans and builds them.}

## Module close (final segment only)

- Big idea, stated once: {one sentence}
- After this module, {reader 1 from the profile}: {one line}
- After this module, {reader 2 from the profile}: {one line}
- After this module, {reader 3 from the profile}: {one line}
- Landing line: {one small observation or tip, under sixty words of narration}

The three takeaways describe what the learner can now do. They never describe or refer to the deferred work.

## Checks run before presenting this plan

- [ ] every conceptual topic has a segment, in the inputs' order, and no segment carries two topics
- [ ] every subtopic has a scene (topic coverage table); every learning outcome has a segment
- [ ] every segment has a cover, an agenda as scene 2, at most {content_scenes_max} content scenes including the cover, and a summary
- [ ] every agenda's definitions item names its terms
- [ ] every scene names two to four on-screen phases
- [ ] no scene breaks a rule in the profile's `writing.md`
- [ ] segment 1 scene 1 names an experience, not a product; segment 1 carries the module objectives scene
- [ ] every scene names a brief passage by its first words, not a heading (agenda and summary excepted)
- [ ] one `landing` layout, on the module's last scene
- [ ] every MONITOR claim on a scene is marked here
- [ ] each segment within the profile's runtime limits by the runtime arithmetic
- [ ] every deferred item is listed under "Deferred"; no scene and no narration carries one
