---
name: content-page
description: Create polished, learner-facing Great Learning PDFs that match the visual system of the supplied AINP v2 pre-work PDF, including its blue branding, Montserrat typography, page structure, code and prompt callouts, tables, checklists, and footer. Use when creating, formatting, or redesigning a PDF or source document intended to look like this Great Learning learning-material format, including video key-takeaways content pages that pair each point with a screenshot of the slide it came from. Run it as /content-page <segment folder> only after the segment's final Segment{N}_video.html and approved narration exist; module-animator does not build content pages.
---

# Great Learning PDF Authoring Skill

## Command: `/content-page <segment folder>`

Builds the key-takeaways content page for one finished animated segment, for example `/content-page module1/animated-video/segment1`. It is a separate step that runs after `/module-animator` has finished (gate 2 closed). Prerequisites, all of which must already exist:

- the final `Segment{N}_video.html` (in `content/` for a split segment)
- the approved narration: `scenes/script.json` and `*_video_script.md`

Steps: read the narration, write `content_page/content.json` by hand (format in `scripts/build_content_page.py`), run `python .claude/skills/content-page/scripts/build_content_page.py <segment folder>`, then open the PDF and check every page. The rest of this file is the design system and the rules for that page. `scripts/build_reading_page.py` is the sibling tool for hand-built reading pages that have no video.

## Context (load only this)

Work on one finished segment at a time: the folder given to `/content-page`.

- **Read:** this skill's own folder (`SKILL.md`, `scripts/`), the template fonts and background under `.claude/skills/module-animator/assets/` (the build script reads them), and from that segment only: `content/Segment{N}_video.html`, `scenes/script.json`, `*_video_script.md`, `segment{N}.yaml`.
- **Never read:** any other segment or module (earlier modules are not context for a fresh one), `.claude/skills/module-animator/` planning files (`references/`, `profiles/`, plans, research briefs), `_archive-scene-animator/`, `PIPELINE.md`, `README.md`.
- Facts on the page come only from the segment's own narration.

## Purpose

Create learner-facing PDFs in the Great Learning (GL) AINP v2 pre-work style. Treat the supplied `reading_code.pdf` as the visual reference and the AINP v2 prompt template as the required instruction architecture for planning and executing the work.

The result should look like a coherent GL learning handout: clean, calm, highly readable, instructional, and consistent across pages. Do not imitate the reference's content; reproduce its visual language and information hierarchy.

## Required prompt architecture: G/T C/S

Before creating or substantially editing a PDF, structure the work prompt in exactly these three blocks, in this order:

```text
GOAL or TASK

What the AI should accomplish, in one or two sentences.
If it is a goal, add the stopping condition or hand-back trigger.

CONTEXT

Audience: who reads or receives the output.
Situation: why this matters, what happens next, and any stakes.
Role and voice: the perspective and register to write in.
References: the exact files, documents, data, or examples to rely on, and nothing else.
Outputs: what the AI writes, saves, or sends, and where (only when the AI takes actions).

SUCCESS CRITERIA

5 to 7 lines, most important first, each answerable yes or no in under a minute.
Restate any stopping condition as a check.
Last line: the delivery criterion (format, length, and where the result lands).
```

### How to apply the three blocks

- **GOAL or TASK:** State the finished outcome first. Use a task for bounded work with a known output. Use a goal when the route is open-ended and the AI must decide what to inspect or do. For a goal, include a stopping condition and any hand-back trigger.
- **CONTEXT:** Specify the learner audience, instructional situation, intended role/voice, source files and examples, and the exact deliverable. Treat named references as the complete source set unless the user explicitly authorizes additional research. Do not silently invent facts or examples.
- **SUCCESS CRITERIA:** Write 5–7 observable, yes/no checks, ordered by importance. Keep one requirement per line. Include source fidelity, instructional usefulness, visual consistency, and the delivery criterion. Restate the stopping condition when one exists.
- Phrase constraints positively. Make the output easy to audit.
- If the job has more than 5–7 hard constraints or combines substantial reasoning with strict formatting, split it into two prompts: first resolve content and evidence; then apply the PDF design system.
- Before delivery, check the result against the success criteria. Do not treat the model's self-check as a substitute for reviewing the rendered PDF.

## Visual reference and design system

Use `reading_code.pdf` as the primary visual reference. It is a 7-page A4 portrait learning handout. Match its overall style and proportions; the measurements below are practical targets, not permission to distort content to force a page count.

### Page and grid

- Page size: A4 portrait (approximately 595.9 × 842.9 pt).
- Use a consistent left and right content margin of approximately 12–16 mm (about 34–45 pt); align major content blocks to a common left edge.
- Keep a generous white canvas. Avoid dense, edge-to-edge layouts.
- Maintain consistent vertical rhythm between headings, paragraphs, cards, tables, and page breaks.
- Keep page numbers centered at the bottom in small, muted text: `Page X of Y`.
- Use a discreet top-right Great Learning logo/wordmark on every page. Use an official supplied logo asset if available. Never redraw, approximate, or fabricate the logo. If no approved logo asset is available, reserve the space or omit the logo rather than inventing one.
- Use a strong full-width deep-blue course banner near the top of each page, with the course/program label in white bold text. The reference shows a compact white logo area above the banner.
- On the first page, place a small uppercase blue eyebrow (for example, `PRE-WORK · TOPIC 4`), then a prominent title, a short introductory paragraph, and a compact metadata line (outcome, estimated time, tools/files).

### Brand palette

Use these sampled reference colors as the core palette:

| Role | Color | Hex |
|---|---|---|
| GL primary / banner blue | Deep royal blue | `#0D38A8` |
| Secondary blue / links | Bright blue | `#1873D1` |
| Main body text | Near-black | `#212121` |
| Secondary text | Slate | `#5B6478` |
| Pale blue panel | Very light blue | `#F4F6FB` |
| Alternate pale panel | Cool light grey | `#F5F7FA` |
| Borders / table rules | Light grey | `#DADFE7` |
| Code panel background | Soft grey | `#F1F2F6` |
| Success text | Green | `#2E7D32` |
| Success panel | Pale green | `#E7F5EC` |

Use the deep blue for major headings, section titles, banner, and strong accents. Use bright blue sparingly for links, small labels, and prompt-card accents. Use pale fills for grouping, not as large decorative backgrounds. Green is reserved for completion/success states. Keep body text dark and high contrast.

### Typography

- Primary typeface: **Montserrat** throughout. Use a genuine Montserrat font file where available; embed it in the PDF if the PDF toolchain supports embedding.
- If Montserrat is unavailable, use a metrically and visually close sans-serif substitute and state the substitution in the delivery notes. Do not claim the substitute is Montserrat.
- Body copy: target **12 pt** with comfortable leading (approximately 1.45–1.6).
- Introductory lead paragraph: target **13 pt** with generous line spacing.
- Main page title: target **24 pt**, bold/extra-bold, deep blue.
- Major section headings: target **16–17 pt**, bold, deep blue.
- Subsection headings: target **13 pt**, bold, deep blue.
- Eyebrow / topic label: target **10 pt**, bold, uppercase, bright blue, with modest letter spacing.
- Course banner label: target **11–12 pt**, bold, white.
- Metadata and footer: target **9–10 pt**, slate or deep blue.
- Code: use **Consolas** or a close monospace face, approximately **10–11 pt**, with clear line spacing.
- Keep text sizes consistent across pages. Avoid oversized headings, tiny body text, and unnecessary font-size variation.

### Components and treatments

#### Section headings
- Use bold deep-blue headings with clear spacing above and below.
- Use a consistent hierarchy: page title → major section → subsection → body.
- Do not use oversized display typography.

#### Table of contents / on-this-page panel
- Use a pale-blue rounded rectangle.
- Include a bold dark heading such as `On this page`.
- Use a numbered list of section names. Links should be blue and visibly underlined when the PDF supports links.
- Keep padding generous and the list easy to scan.

#### Code blocks
- Use a very light cool-grey fill (`#F1F2F6` or similar), a thin light-grey border, and a strong narrow blue rule on the left.
- Use Consolas/monospace text with comfortable padding.
- Preserve indentation and line breaks exactly. Avoid code clipping; wrap only when the language and meaning permit.
- Use syntax highlighting sparingly; prioritize legibility and consistency.

#### Prompt cards
- Use a white or near-white card with a thin pale-blue border and a narrow bright-blue left accent.
- Add a small uppercase `PROMPT` label in bright blue.
- Set the prompt text in dark, readable type with selective bolding only where useful.
- Preserve prompt text exactly when reproducing a supplied prompt.

#### Callout / worked example panels
- Use pale-blue panels for explanations, traces, examples, and expandable-style worked answers.
- Use a blue heading or narrow blue accent to identify the panel.
- Keep callouts distinct from ordinary paragraphs without overusing them.
- Use pale green panels only for completion states, answer checks, or `Done when` checklists.

#### Tables
- Use a pale-blue header row, deep-blue header text, light-grey gridlines, and white or very light alternating body rows.
- Keep cell padding comfortable and text left-aligned unless numeric alignment improves readability.
- Avoid heavy dark grids and cramped cells.
- Repeat table headers across pages when possible.

#### Checklists
- Use simple empty square checkboxes for learner actions.
- Present the final completion checklist in a pale-green panel with a green heading and border.
- Make each item independently checkable.

#### Inline code and file names
- Render filenames, commands, variables, and short code references as compact light-grey inline-code chips with monospace text.
- Keep chips subtle; they should support scanning rather than dominate the page.

#### Navigation and footer
- If the handout is part of a sequence, use a restrained previous/next navigation row at the end.
- Use blue for linked lesson names, slate for `Previous` / `Next` labels.
- Center the page number footer consistently.

## Content and instructional style

- Write for working professionals and adult learners unless the brief specifies another audience.
- Use plain, direct English. Explain technical language when first introduced.
- Prefer short paragraphs, numbered procedures, worked examples, and clear tables.
- Make the learner's action explicit: what to open, inspect, ask, run, compare, predict, or submit.
- Use realistic examples, but only when supported by the supplied source material or explicitly requested.
- Preserve the source's terminology, organization, and level of detail. Do not silently correct, reconcile, or supplement source content.
- Distinguish source-supported facts from assumptions. If a needed detail is absent, flag it or ask rather than fabricate it.
- Keep each section purposeful. Remove filler and repeated explanations.
- When presenting prompts for learners, use the prompt-card treatment and make the prompt copyable.
- Include a concrete `Your turn` or practice section when the source or learning objective calls for learner application.
- End practice material with a concise `Done when` checklist where appropriate.

## PDF production workflow

1. **Read the brief and references.** Inspect the complete source materials, including rendered pages and visual elements. Identify the learner, learning outcome, required sections, examples, and any constraints.
2. **Draft the G/T C/S prompt.** Use the three required blocks above. Do not start laying out pages until the goal/task, context, and success criteria are clear.
3. **Resolve content before design.** Build the instructional narrative and verify every claim against the named references. Keep a short source ledger during research-heavy work.
4. **Create a page plan.** Decide the order of sections, where examples/tables/prompts/checklists belong, and sensible page breaks. Avoid orphan headings and split code blocks.
5. **Apply the GL design system.** Use A4 portrait, Montserrat, the sampled blue palette, repeated header/banner, consistent spacing, code panels, prompt cards, tables, and footer.
6. **Generate the PDF.** Prefer a workflow that produces selectable text and embedded fonts rather than flattening pages into images.
7. **Render and inspect every page.** Check for clipping, overflow, awkward page breaks, inconsistent margins, missing glyphs, broken links, tiny text, and misaligned elements. Inspect the actual rendered pages, not only the source document.
8. **Revise and re-render.** Fix all visible defects. Re-check every page after the final change.
9. **Deliver the PDF and editable source when requested.** State any font substitution or missing brand asset. Never claim exact brand compliance if the logo or Montserrat font was unavailable.

## Video key-takeaways pages (Scene Animator segments)

Use this mode when the brief is a content page that restates the key points of an animated segment video (`Segment{N}_video.html`) and shows where each point came from. Everything above (A4, Montserrat, palette, banner, logo, footer, components) still applies. The approved sample is `module1/animated-video/segment1/content_page/Segment1_content.pdf`; match its structure. **Never write a segment number or the word "segment" in the page text** (eyebrow, banner, lead, captions, bullets, the closing line): segments are reused in any order, so refer to "the video" and to scene numbers only. Name the output files after the video title (`The Agent Loop.pdf`, `The Agent Loop.html`), which the build script does.

### Sources and scope
- Content comes only from the segment's own files: `scenes/script.json` (narration per scene), the segment's `*_video_script.md`, and `segment{N}.yaml`. Do not add facts from elsewhere. Keep named sources (study, author, year) exactly as the narration gives them, and say "source named in the video" when citing.
- Include the teaching scenes and the recap. Leave out the agenda and the module-roadmap scenes, and say so on page 1. Segments 9 and 10 are not videos; they have their own hand-built content pages and are not generated by this mode.
- Do not give video timestamps. The standalone `Segment{N}_video.html` has no intro slot, so times would not match the final MP4. Reference by scene number and slide title.

### Slide screenshots
- Capture each slide with Playwright from the built `Segment{N}_video.html` opened with `?export`: read `window.getTimeline()`, then `window.renderAt(sc.start + sc.dur - 1.2)` so every object has built in, then screenshot the clip `{x:0,y:0,width:1920,height:1080}`.
- Take the scene's start and length from `getTimeline()`, not from cue `end` values or `script.json` `dur`; they differ.
- Save as `content_page/slides/s{NN}.png` (scene number, two digits). Look at the result: confirm the slide title matches the scene before using it.
- The page logo is cropped from the template `.claude/skills/module-animator/assets/backgrounds/bg.png` (region x 1630-1885, y 18-128) and saved as `content_page/gl-logo.png`. Never redraw it.

### Page structure
1. **Page 1:** eyebrow `VIDEO KEY TAKEAWAYS`, title (the segment title), a 13 pt lead of one to three sentences, a meta line (outcomes, source, reading time), the "On this page" panel with clickable links to each section, and a "How to use this page" panel.
2. **One page per scene:** scene tag (`SCENE N · FROM THE VIDEO`), scene title as H2, the scene tagline as a grey subtitle, the slide screenshot at full content width with a caption (`Slide from the video: Scene N of M, "title".` plus one sentence on what the slide shows), then the takeaways.
3. **Takeaways:** a table where the scene compares options or traces turns; bullets with a bold lead phrase for the rest; a code block for code the video reads out, copied exactly from `scenes/scenes.js`; a pale-blue panel for the one rule or fix the scene lands on; a small grey source line for any named study.
4. **Last page:** the recap scene's points as a numbered list, then a pale-green `Done when` checklist of three or four items that restate the segment's own points (no new claims).
5. Banner label is the module name from `script.json` (`module`); the right side of the banner is the video title. Footer is `Page X of Y`. Build pages as fixed A4 `.page` blocks and check for overflow (`.body` scrollHeight against clientHeight) before exporting; shrink the slide width on code-heavy pages rather than the text.

### Build
- Write the content by hand into `segment{N}/content_page/content.json` (lead, outcomes, reading_time, skipped_note, and per scene: scene, title, sub, caption, html, optional slide_width), then run `python .claude/skills/content-page/scripts/build_content_page.py module1/animated-video/segment{N}`. The script captures the slides, builds the HTML and PDF, and reports overflow. Do not point to the next video or name another segment in any text.

### Output and checks
- Write the editable `<video title>.html` and the `<video title>.pdf` (Playwright `page.pdf`, `print_background`, `prefer_css_page_size`) into `module1/animated-video/segment{N}/content_page/`.
- Render pages with PyMuPDF and look at them. Confirm Montserrat is embedded, there is no overflow, the slide on each page is the one named in its caption, and every number and name matches the narration.

## Accessibility and quality safeguards

- Maintain strong contrast and readable type sizes.
- Do not rely on color alone to communicate meaning; pair color with labels or structure.
- Keep reading order logical and headings semantic in the source document.
- Avoid placing essential text inside images.
- Ensure links are descriptive and, where possible, clickable.
- Do not use the GL logo without an approved source asset.
- Do not invent brand marks, course codes, learning outcomes, or program labels.

## Final pre-delivery checklist

Use 5–7 concise, yes/no checks in the final production prompt. At minimum, verify:

1. Every required section and learning outcome from the brief is present.
2. Every checkable claim is supported by the named references or explicitly flagged.
3. The PDF follows the A4 portrait GL layout, blue palette, and Montserrat typography (or clearly reports a substitute).
4. Headings, body text, code, prompt cards, tables, and callouts follow the hierarchy and component treatments above.
5. Every page has consistent branding/header treatment and a centered `Page X of Y` footer, where approved assets are available.
6. The rendered PDF has no clipping, overflow, broken layout, unreadable text, or awkward page breaks.
7. Delivery: the final PDF (and editable source if requested) is saved to the specified location and named as requested.
