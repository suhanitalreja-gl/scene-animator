# How the module-animator pipeline works

Written for: team members who run or maintain the skill and need the whole flow in one place.

Module-animator turns one unit of a programme (a week or a module) into a set of narrated, animated videos on the Great Learning (GL) template. It takes one video per conceptual topic. Claude runs the pipeline. Three human approvals (gates) control it: the plan, the transcripts and the videos.

Sources: `module-animator/SKILL.md` (the workflow), `README.md`, `GENERALIZATION-PLAN.md`, and the scripts in `module-animator/scripts/` and `module-animator/pipelines/`.

---

## 1. The big picture

```
 INPUTS -> PLAN -> GATE 1 -> TRANSCRIPTS -> GATE 1.5 -> BUILD -> CHECK -> GATE 2 -> HAND OVER

 INPUTS       master sheet or module-inputs.md, plus research briefs
 PLAN         reconciliation.md, segment-plan.md, segment_plans/
 GATE 1       approve the plan
 TRANSCRIPTS  one writer per segment: words, intro, outro, provenance
 GATE 1.5     approve the words; they are then locked
 BUILD        one animator per segment: subtitle beats, scenes.js, voice, HTML
 CHECK        check_animate.py, verify.py, review-sheet.md
 GATE 2       watch, approve or amend
 HAND OVER    Segment{N}_video.html (preview, voice, MP4 + SRT export)
```

Everything runs from the repository root. In the docs below, `{SKILL}` is `module-animator/`, `{UNIT}` is the unit folder (for example `module1/`), and `{OUT}` is `{UNIT}/{output_folder}` from the profile (`animated-video` by default).

Output goes to Google Drive, not git: see section 1b.

Invocation: `/module-animator <profile> <unit folder>`, for example `/module-animator ainp_sample module5`.

---

## 1b. Where output lives: Google Drive

Module output is not committed to git. Google Drive is the source of truth; the local `module*/` folders are a gitignored working copy that the scripts build in (ffmpeg, the HTML render and the voice all need real files).

- **Root:** the Drive folder named in `drive.yaml` (`root_folder_id`). Each module gets one subfolder named after its week, e.g. `Week 5 - <week name>/` (the " the same relative layout as locally (`animated-video/plan/`, `animated-video/segment3/`, `module-inputs.md`, `research/`).
- **Synced:** the deliverables and the sources needed to rebuild them: MP4, SRT, `Segment{N}_video.html`, script, provenance, segment YAML, scenes source, content page, plan files, module inputs and research. **Not synced** (regenerable build output): `_build/`, `_work/`, `voice-edge/`, `voice.json`, `__pycache__/`. The list is `ignore:` in `drive.yaml`.
- **Bookkeeping:** `module-animator/scripts/drive_sync.py` works out what changed against `drive-manifest.json` (local, gitignored, maps each path to its Drive file ID and last-synced hash). The Drive connector can only be called by Claude, so Claude does the transfers it lists.
- **After a stage:** `drive_sync.py push {UNIT}` lists the new and changed files. Claude creates the missing Drive folders, uploads or updates each file, then records it with `drive_sync.py record`.
- **Edits happen in Drive:** to change anything that already exists, first re-download the Drive copy (`drive_sync.py pull {UNIT}` lists the IDs) so the working copy is current, edit, then push the change back to the same Drive file. Never push over a Drive file you have not just pulled; if the Drive copy differs from the manifest hash, stop and ask.
- **Limit:** the connector can usually only change files it created. Files someone adds by hand in Drive may be read-only to the pipeline.

## 2. What is shared and what is per programme

| Shared by every programme (never edited per programme) | Set by the profile (`profiles/<name>/profile.yaml`) |
|---|---|
| GL brand: template, palette, Montserrat, content area | Master-sheet mapping onto `module-inputs.md` |
| Narration style (`references/narration.md`) | What a unit is called (Week, Module) |
| Six-beat arc and segment frame | Audience and the three module-close readers |
| Scene kinds and scene design | Which inputs sections are deferred (get no scene) |
| Voice engine, player, MP4 export | Limits: words per minute, runtime, scene length |
| Checker core rules and the three gates | Voice, narration rule packs, `writing.md` additions |
| Prompt format: GOAL / CONTEXT / SUCCESS CRITERIA | Research glob, seed material, `intro_outro` on or off |

Profiles in the repo: `ainp_sample`, `maia`, `excel_for_beginners`, plus `_template` to copy for a new programme. A new programme needs no code changes.

---

## 3. Stage by stage

### Stage 0: Load the profile and inputs

1. `python {SKILL}/scripts/profile.py <profile>` loads and validates the profile. Unknown or misspelled settings are refused.
2. `{UNIT}/module-inputs.md` is the single input file.
   - If it is missing and the profile has a `sheet`, `intake.py sheet` writes it from the sheet row. The unit number comes from the folder name (`module5` is 5).
   - If it is missing and there is no sheet, the run stops. Copy `assets/module-inputs-template.md` and fill it in.
   - `intake.py check` always runs next. It stops on any error and returns the outcomes, topics, tools and deferred titles. Planning works from that output. A section is never rebuilt from the briefs.
3. The research briefs (the profile's `research_glob`, plus any `seed_material`) are read in full. At least one must exist.
4. The writing guides are read: `references/narration.md`, then `profiles/<name>/writing.md`. They govern every word, including the plan and Claude's replies.

### Stage 1: Plan (no segment folder exists yet)

| Step | Output |
|---|---|
| Reconcile inputs against briefs | `{OUT}/plan/reconciliation.md` (seven sections; section 7 is the status of each learning outcome) |
| Shape and spine | Outcome table, topic-coverage table, shape sheet. One segment per conceptual topic, in the inputs' order. Deferred items (hands-on, take-home, MLS) go under "Deferred" and get no scene. |
| Scene layout per segment | Cover, agenda, teaching scenes, summary. The final segment ends with summary, module close and landing. Each scene is one visual idea of about a minute, with labels of one to four words. |
| Write the plans | Module-level `{OUT}/plan/segment-plan.md` (outcomes, coverage, spine, links, deferred items, module close, checks). One complete plan per segment in `{OUT}/plan/segment_plans/segment{M}.md`. |

The segment frame is enforced later by the checker:

| Position | Scene kind |
|---|---|
| 1 | `cover` (the experience, then a gap) |
| 2 | `agenda` (three to five things the segment will do) |
| 3 to n | Teaching scenes: `list`, `definition`, `comparison`, `process`, `number`, `excerpt` (at most the profile's `content_scenes_max`) |
| last | `summary`, ending with a hand-off to the next segment |
| final segment only | `summary`, `close` (three takeaways, one per reader), then `landing` |

The narrative arc is six beats: experience then a gap, agenda, define before use, mechanism one link at a time, the click (only when the research holds a real reversal), and summary with hand-off.

### Gate 1: Approve the plan

Claude asks the user with AskUserQuestion. The question names the module plan path, the `segment_plans/` folder, the inputs file (and says when intake wrote it from the sheet), the segment and scene counts, and the estimated runtime. It loops until the plan is approved. No segment folder is created before this gate closes.

### Stage 2: Transcripts (parallel)

For every segment, Claude fills `assets/transcript-brief-template.md` and launches one subagent per segment. Each writes only words: the yaml without `cues`, the intro and outro, the transcript (`Segment{M}_video_script.md`) and the provenance file. Claude then runs `check_animate.py --transcript` on each, reads every transcript, runs the read-aloud pass across segments and writes `{OUT}/plan/transcript-review.md`.

### Gate 1.5: Approve the transcripts

Claude asks with AskUserQuestion, all segments together. You approve, or send notes per segment and the writers revise. No voice, animation or HTML exists yet. After approval, `check_animate.py --approve` saves each segment's words to `approved_transcript.json`, and the later checks fail on any change to them.

### Stage 3: Animation (parallel)

For every segment, Claude fills `assets/worker-brief-template.md` and launches a fresh subagent. It adds subtitle lines and beats, writes `scenes.js` and builds the HTML. It reports, and never fixes, a wording problem.

- A worker reads only its own segment plan. It carries no context from other segments.
- Workers cannot ask questions. All three gates stay with the main session.

### What each segment folder holds

```
{OUT}/segment{M}/
  content/                           what is handed over
    Segment{M}_video.html            generated: the self-contained player
    Segment{M}_video.srt             generated by every voiced build
    Segment{M}_video.mp4             rendered after gate 2
    <video title>.html, .pdf         the reading page, built after gate 2
  scenes/scenes.js                   the animation (hand-written SVG per scene)
  scenes/script.json                 generated
  scenes/voice.json                  generated (voice audio + line start times)
  source/segment{M}.yaml             the spec: narration, cues (subtitle lines + visual beats), pronounce map, tagline
  source/intro_outro/                Segment{M}_intro.txt and outro.yaml (when the profile sets intro_outro: true)
  source/Segment{M}_video_script.md      generated: narration scene by scene, with voice notes
  source/Segment{M}_video_provenance.md  generated: which brief passage each scene draws on
  source/_build/sheets/              contact sheets from verify.py
```

A segment built before this layout has no `source/` folder and keeps every file in `segment{M}/`.

Only two files are edited by hand: the yaml (words) and `scenes.js` (motion). Everything else is generated by `build_scenes.py`, and a rebuild overwrites it.

**Build (`scripts/build_scenes.py`)**

1. Validates the yaml (a known profile is required; `cues` joined must equal the narration exactly).
2. Splits narration into subtitle lines of 70 characters or fewer, by lowest-cost break points (or uses the worker's cues). Straight quotes become curly ones.
3. Writes `script.json`.
4. Calls `scripts/edge_voice.py` for the voice.
5. Writes the video script and provenance files.
6. Bundles the player, fonts, background, `scenes.js` and the voice into one HTML file (`build_preview.py`).

**Voice (`scripts/edge_voice.py`)**

- One free Microsoft Edge TTS call per scene (the `edge-tts` package, no API key), so each scene is read as one continuous thought.
- Edge's word timestamps give each subtitle line its start time.
- Audio is levelled to -16 LUFS and encoded as 32 kbit/s MP3 (about 0.25 MB per minute). It is embedded in the page.
- Default voice is `en-US-AndrewMultilingualNeural` at `+0%`. Never use a negative rate, because it stretches the audio. Plan the word count for the voice's natural pace (170 wpm in the profiles).
- Scenes whose text did not change are not voiced again (cache in `_build/scenes/voice-edge/`). Failed calls retry up to four times.
- The `pronounce` map in the spec respells names for the voice only, never in the subtitle.
- `--no-voice` builds a silent DRAFT page for offline iteration. The final build must have a voice, and `check_animate.py` fails a page without one.

**Animation (`scenes.js`)**

```js
SCENES.s01 = {
  build(h)  { /* create elements at their FINAL position; return state */ },
  update(h, state) { /* pure function of time: set every animated property each call */ }
};
```

- Canvas 1920 x 1080. The player draws the title block and tagline; they are never animated.
- Colours come from `GL.C` only (red, green and yellow only for meaning).
- `h.seg(lineIndex, offset, duration, ease)` ties motion to a subtitle line, so picture and voice cannot drift.
- Banned inside scenes: `Date.now`, `requestAnimationFrame`, CSS animation, `setTimeout`. Every animated element is set on every `update` call.

**Timing**

Each scene has 0.5 s before its first line and 1.0 s after its last (the finished picture holds). With a voice, each line lasts as long as its own audio.

**Subtitle review loop (per worker, before the animation)**

`check_animate.py --review` runs the subtitle checker (`check_script.py`) over `script.json` and prints a flow sheet. A worker fixes every ERROR and every WARN (or justifies it), in the yaml, rebuilds, and repeats. It stops when a round is clean or after five rounds, and records what is left.

### Stage 4: Collect and cross-check (main session)

When every worker has reported, Claude runs these for each segment:

| Tool | What it checks |
|---|---|
| `scripts/check_animate.py` | Frame order; narration rules (dashes, contrast constructions, filler, generated-sounding phrases, same opener twice, runtime cap, rule packs); subtitle checks; the build is in step (script.json matches yaml, every line has a beat, no stub scenes, HTML newer than sources); intro and outro present when required |
| `scripts/verify.py check` | Visual: overlaps, out-of-bounds elements, runtime scene errors |
| `scripts/verify.py sheets` | Contact sheets into `_build/sheets/`, which Claude reads |
| `scripts/monologue.py` | Narration read as one talk; `--joins` across segments, to catch scene joins that sound like a new report paragraph |

Cross-segment checks: titles differ; every segment has an agenda and summary; each summary hands off to the next; the module's last scene is a `landing`; every subtopic in the coverage table reached a scene; agendas name the terms their segment defines; shared running examples use the same labels; no narration names a document, a beat or a segment number. The two reading passes in `references/visual-qa.md` also run.

The result is `{OUT}/plan/review-sheet.md`: per segment, the paths, scene count, subtitle lines, words, runtime, check results and a two-line defect note.

### Gate 2: Watch and approve

One AskUserQuestion after the review sheet exists. The user opens each `Segment{N}_video.html`, watches it, reads its provenance, and either confirms the module or returns notes per segment.

- Amendments go back to each segment's worker via SendMessage (or a fresh worker with the original brief, the notes and the existing paths).
- Wording changes are never made on the page, because its subtitles are read-only. The main session changes the yaml (narration and cue together), locks the new words with `check_animate.py --approve`, and rebuilds.
- Stage 4 re-runs for amended segments and Gate 2 repeats.
- A change to segment count or order returns to Gate 1.

### Stage 5: Hand over

Only after Gate 2 closes with no amendments. For each segment, Claude prints the options below and reminds the user to watch every MP4 before it goes to the content team. For a segment with a `source/` folder, Claude then renders the MP4 and builds the reading page, so `content/` is complete.

1. **In the browser.** Open `content/Segment{N}_video.html` in Chrome or Edge. Press Play. The voice is built in and always on. *Download MP4 with voice-over* renders 1080p at 60 fps (about 2 s per second of video; keep the tab in the foreground). *Download SRT* gives the subtitles. Subtitles are never burned in.
2. **Headless.** `python {SKILL}/pipelines/generate_scene_video.py {OUT}/segment{M}` writes the MP4 and SRT into `content/` (about 4 s per second of video). It uses the same Edge voice and cache. `--voice` picks another voice, and `--list-voices en-` lists them.

---

## 4. Optional pieces

**Intro and outro** (profile `intro_outro: true`, on for `maia`). Each segment's single video runs: a blank, silent intro slot of about 30 s (the speaker's on-camera intro is laid over it later), the segment, then a voiced "Key principles" outro with a grey avatar picture-in-picture box at bottom right. The worker writes `intro_outro/Segment{N}_intro.txt` and `intro_outro/outro.yaml`. `build_scenes.py` adds both, and `check_animate.py` fails a segment without them. See `references/intro-outro.md`.

**Key-takeaways content page** (`scripts/build_content_page.py`). This is the newest stage and is not yet described in `SKILL.md`. For one segment, it reads `{segment}/content_page/content.json` (written by hand from the narration), captures a slide screenshot per listed scene from the segment's HTML, and writes a styled HTML and PDF titled by the video's own title (never by segment number). It is run per segment: `python module-animator/scripts/build_content_page.py module1/animated-video/segment1 [--recapture]`. It needs `pymupdf` as well as the main dependencies.

**Converting slide-built segments.** A unit already built by the slide pipeline (`ainp-module`) skips planning and gate 1.5, since its narration is already approved. Its plan and specs are copied into `{OUT}`, one `profile: <name>` line is added to each spec, and workers get a modified GOAL: keep every approved word, add the tagline, cues with beats and the `pronounce` map, and write `scenes.js`. Gate 2 and the checks are the same.

---

## 5. Source of truth and what not to edit

| Question | Where it is decided |
|---|---|
| What is taught | `module-inputs.md` |
| The words | the segment yaml, locked after gate 1.5 by `approved_transcript.json` |
| The motion | `scenes.js` |
| Programme settings | `profiles/<name>/profile.yaml` |
| Never hand-edit | `script.json`, the HTML, the video script, the provenance file (rebuild instead) |

## 6. Requirements

Python with PyYAML, openpyxl, edge-tts, playwright (plus `python -m playwright install chromium`) and Pillow; ffmpeg; internet access during the first build for the voice. The content page also needs pymupdf. No LibreOffice, python-pptx or API key.

## 7. Practical gotchas

- Quote any yaml value that contains `: ` or ends with a colon, and cue texts that start with a quote mark.
- Dashes in narration fail the checker (straight quotes are fixed automatically).
- On Windows the file system ignores case, so never keep two files whose names differ only in case.
- After touching `scripts/` or `player/`, run `scripts/test_profile_checks.py` and the `scripts/test_*.py` files.
- Known drift to fix: `README.md` still lists the AINP voice rate as `-10%`, but the profile and `SKILL.md` now use `+0%` (changed 15 December 2026). It also says `intro_outro` is `false` for AINP, which is still true for `ainp_sample` but not for `maia`.
- Known drift to fix: `GENERALIZATION-PLAN.md` names the profile folder `ainp/`, but the repo has `ainp_sample/`.
