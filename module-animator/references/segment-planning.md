# Segment planning guide

> **Shared by every program.** In this skill each planned slide becomes one animated scene (`scene-design.md`); read "slide" as the scene. Audience, the module-close readers, the deferred work and the runtime limits come from the profile (`profiles/<name>/profile.yaml`).

A module teaches one unit of a programme (a week, for AINP). Two inputs decide it. The unit's learning outcomes and conceptual topics, in `{unit}/module-inputs.md`, decide what is taught and in what order. The research briefs decide what is said about each topic: the definitions, the evidence, the figures, the worked examples and the misreadings. The plan never adds a topic the inputs lack, never drops one they carry, and never reorders them.

Read every brief in full, as free text. Deep research tools do not follow strict section rules, so never look for a heading by name; find the material by what it says, and cite a passage by its first few words, never by a heading (`writing.md`, "Plans and provenance notes"). The briefs are the files the profile's `research_glob` names (default `research/research-brief-*.md`), plus any seed material the profile lists.

## Step 0: inputs

`{unit}/module-inputs.md` is required. It is written from the unit's row in the program's master sheet (`scripts/intake.py sheet`) or by hand from `assets/module-inputs-template.md`; `scripts/intake.py check` reads both the same way. If it is missing and the profile has no sheet, the run stops before anything else happens. It holds: the unit number and name, learning outcomes, conceptual topics with their subtopics, tools, and the deferred sections the profile names (hands-on exercises, case studies, take-home), of which planning reads only the titles. A topic line such as "Goal versus task: literal instruction following in tasks; stopping conditions and hand-back triggers in goals; the reversible-versus-shared rule; the one-question test" names its subtopics after the colon, separated by semicolons or commas. A topic with no colon, such as "Introduction to AI and generative AI", has its subtopics drawn from the briefs' section for it (the definitions, the mechanism, the worked example, the misreadings), and the plan lists them.

The module title is the unit name. There is no hook and no value proposition.

## Step 1: reconcile the briefs

Before planning, write `{unit}/{output_folder}/plan/reconciliation.md`. It is the provenance source every worker reads.

Sections:

1. **Claims in every brief.** Facts all briefs state. Confirmed by agreement.
2. **Claims in two briefs.** Likely sound; note which brief lacks it. With only two briefs this section is empty by construction; say so.
3. **Claims in one brief.** Keep when the claim has substance and a source. Mark the brief.
4. **Contradictions.** Where briefs disagree on a number, a date, a product name or a reading. Keep both sides verbatim and record the side the plan takes and why. A brief that names products outside its stated product window loses to a brief with dated vendor pages inside it. A quotation whose attribution and citation disagree is not used.
5. **MONITOR flags.** Every time-sensitive claim any brief flagged, with the claim text. Add any pricing, limit, availability or benchmark claim the briefs did not flag, and any figure that rests only on a citation the brief says it did not retrieve.
6. **Genuine reversals.** Places where the material overturns an expectation: the vendor's own data undercutting the obvious reading, a number that cuts against how the unit frames a topic, a misreading the evidence corrects. Candidates for a click.
7. **Learning outcomes and topics.** One row per learning outcome with its status in each brief's claim audit (Supported, Partly supported, Not supported). Then list the topic claims the briefs rate partly supported or course conventions. This list is for the auditor and the provenance file. Slides and narration state these conventions directly as practice and never label them as the course's, a framework's or a rule of thumb (`writing.md`, "Course conventions are stated, never labelled").

No merged prose brief is written. Workers read the raw briefs plus this file.

## Step 2: coverage tables and shape sheet

Three tables open the plan, in this order.

**Learning outcomes.** One row per outcome, in the inputs' wording, with the segments that teach it. Every outcome has at least one segment. An outcome whose verb is done in the hands-on ("set up a project", "write a prompt for their own work") is taught as the concepts it rests on; say so under the table.

**Topic coverage.** One row per conceptual topic: the topic in the inputs' wording, its subtopics, and the segment and slides that carry each. Every subtopic has a slide.

**Shape sheet.** These signals, read per topic, decide the slides inside each segment.

| Signal | What to extract | What it decides |
|---|---|---|
| Framework cardinality | how many distinct parts each topic's core idea has (2, 3, 4, 5, 6, none) | which layouts are in or out for that segment (a 2x2 needs exactly four peers, a numbered list three to five) |
| Terms to define | the terms each topic introduces | the teaching slide that defines them before first use |
| Chronology | dated events, how many, how many threads | whether a timeline is earned, one rail or two, or a single pivotal moment |
| Binaries | genuine either/or contrasts | where a `two_card` carries the idea |
| Worked example | the concrete cases the briefs give, the course framework's own examples first | which slide tells an example in full |
| Tensions and costs | whether costs are a topic of their own or a clause | a cost slide or a cost sentence |
| Reversal | the strongest genuine reversal per topic, from reconciliation | where a click lands, if anywhere |
| Experience | the situation the learner has lived that each topic answers | each segment's cover |
| Audience | the profile's `audience`, and the three readers in its `module_close_readers` | the vocabulary ceiling: terms that are taught then used, and terms that stay out |

## Step 3: spine

A module is a sequence of segments, one per conceptual topic, in the inputs' order. Each segment is a self-contained animated video, within the profile's `segment_minutes` (default 3 to 8 minutes of speech at 150 words per minute).

- Never merge two topics into one segment, even when they are short or closely linked; link them through the hand-off instead.
- Split a topic into two segments only when its subtopics will not fit the profile's `content_scenes_max` (default six) content slides. Title the halves by content, never "part one" and "part two".
- Justify each segment in one line: "job <- the topic and the brief content it carries", with its learning outcomes.

Jobs are named from the content. A non-exhaustive palette: introduction, definition and mechanism, landscape, framework, deep dive, decision, process walkthrough, costs, worked example, synthesis.

Titles: two to four words drawn from the topic. Across a module, do not let titles fall into one template.

Deferred work is planned and built by another process. Every item in the profile's deferred sections of the inputs file (for AINP: hands-on exercises, take-home, MLS case studies) goes under "Deferred" by name, with any brief passage that also describes a learner exercise (a card to fill, a planner to paste, the learner's own prompt to write). They get no slide and no narration. The video may say what the learner will be able to do; it never runs, describes or refers to the deferred work.

## Step 4: the segment frame and the slides

### The segment frame

Every segment uses the same frame (`check_animate.py` fails a spec that breaks it):

| Position | Layout | Job | Narration |
|---|---|---|---|
| 1 | `cover` | a situation the learner recognises, and the question it raises | 150 to 165 words |
| 2 | `agenda` | three to five things this segment will do, as sentences that name their objects; the definitions item lists every term slide 3 defines | 80 to 110 words, 20 to 60 seconds |
| 3 to 6 or 7 | content layouts | teaching, mechanism, examples, click | 150 to 165 words each |
| last | `summary` | three to five one-sentence points the segment established | 100 to 140 words, closing on the landing beat and the hand-off |

The final segment places the summary before two more slides: the module close (`three_column`, one column per reader, the big idea as the takeaway band) and the module's one `landing` slide.

**Runtime arithmetic.** Eight minutes is 1,200 words. Six content slides at about 155 words (930), an agenda (about 95) and a summary (about 120) come to about 1,145 words, 7.6 minutes. So a segment holds at most six content slides, the cover included. When a topic has more material than that, fold the lowest-priority slide into a neighbour's narration and record it under "Folded in" in the plan; split the topic only when folding would leave a subtopic without a slide.

**Inside the content slides:**

- Segment 1 carries a module objectives slide (`bullets`, "By the end of this module we will be able to:") right after its agenda, restating the learning outcomes in six bullets or fewer.
- The first content slide after the agenda in every segment defines the topic's terms (`three_column` for three terms, `two_card` for a formal definition against its neighbour, an `artifact` for nested terms), unless the cover and agenda already carry them.
- Then the mechanism, one link per slide, with at least one worked example told in full. The course framework's own examples come before any illustrative scenario a brief wrote.
- A click only where reconciliation lists a genuine reversal for the topic. Without one, the mechanism runs into the summary.

For every slide record: beat, content signal, layout (by trigger, see `slide-elements.md`), what goes on screen phase by phase (two to four pictures the scene builds through, `scene-design.md`; for the agenda, the items written out with the terms named), which brief passages the narration draws on (first few words; never a heading), and the provenance level (both briefs, one brief, contradicted, MONITOR). Agenda and summary slides draw on the plan itself and on the segment's own slides.

Layout is chosen by content signal, never by position. Within a segment, vary the layout when the parts differ in kind. If three consecutive content slides would all be two cards, one of them is really an object or a figure.

The final segment carries the module-close block: the big idea in one sentence, three one-line takeaways (one for each reader in the profile's `module_close_readers`), and the landing line.

## Step 5: write the plan

Use `assets/segment-plan-template.md`. The plan goes to the user for approval before any segment folder exists.

## Validity checks before presenting the plan

- Every conceptual topic in the inputs has a segment, in the inputs' order, and no segment carries two topics.
- Every subtopic has a slide; every learning outcome has a segment.
- Every segment has a cover, an agenda as slide 2, at most six content slides including the cover, and a summary.
- Every agenda's definitions item names the terms its teaching slide defines.
- No slide plan breaks a rule in the profile's `writing.md` (for AINP: a labelled course convention, a developer file format).
- Segment 1 slide 1 names an experience, not a product; segment 1 carries the module objectives slide.
- Every slide names a brief passage, not a heading (agenda and summary excepted).
- Exactly one `landing` layout, on the module's last slide.
- Every MONITOR claim placed on a slide is marked MONITOR in the plan.
- Every deferred item from the inputs is under "Deferred"; no slide and no narration carries one.
- Runtime per segment within the profile's `segment_minutes` by the arithmetic above.
