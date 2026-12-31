# Visual QA checklist (animated)

`scripts/check_animate.py` catches narration, subtitle and build defects; `scripts/verify.py check` catches overlaps, anything outside `GL.AREA` and scene errors by sampling the whole video every 0.1 s. This list covers what only eyes catch. Run it on every contact sheet (`verify.py sheets`, one sheet per scene, the middle and end of every line) after every build, and fix at the source (the yaml or `scenes.js`), never in the HTML. The words were locked at gate 1.5: after that, a wording problem is reported, not fixed.

The "Picture off" pass below runs on the transcripts before gate 1.5; the sheets and "Sound off" run after the build.

For each scene sheet:

- Title on one line (about 38 characters at 60 px), tagline on one line (about 65 characters), neither touching the logo top right.
- Something changes on every line. Two consecutive frames that look the same mean a line with no visible beat.
- Each phase reads as one picture: no element from the previous phase still visible behind it, no half-faded text under new text.
- The main row sits around y 400 to 450 with a second row or stack below; no empty lower third, nothing packed at the top.
- Labels one to four words, 26 to 40 px, captions never under 22 px. No label wraps out of its tile; no tile with its text in the top third and white below.
- The scene is one idea: say what it showed in one sentence. If you need "and", it is two scenes.
- Objects act (move, reach, light up); text that merely appears is the exception. No table or list over five rows.
- Labels use the narration's own words and never contradict it (a number on screen equals the number spoken).
- Arrows meet their boxes without piercing them; arrow heads sit clear of the pill at the end of a path.
- Red, green and yellow only as stop, success, warning. No orange, no decorative colour, no emoji.
- MONITOR caption, when the slide carries one, visible for the whole scene at the bottom of the area.
- Fonts render as Montserrat (embedded). A serif or fallback sans means a font name slipped into `scenes.js`.

For anything that slides, swaps, counts up or cross-fades, grab mid-motion frames with `verify.py at ... scene:line:offset` and check that no two texts overlap at any moment of the move.

Then two reading passes.

**Sound off.** Watch the sheets with the subtitles in view and the voice off. Each scene's title, tagline and on-screen labels must make sense to someone who never hears the voice; a sentence on screen, besides the subtitle, is a complete sentence and there is at most one (`scene-kinds.md`, "On-screen text").

**Picture off.** Read `Segment{N}_video_script.md` scene by scene without the sheets, and ask of each paragraph (section numbers are in `narration.md`):

- Does it open with a full spoken sentence that continues the previous one, never a label or a topic announcement? (5)
- Does it carry the substance without pointing at anything on screen? (6)
- Does it speak as we, in business terms, with no self-correction, restart or filler? (3)
- Does it tell each example in full, with its cost and number, and build each framework part by part? (6)
- Does every person it names come with an affiliation in the same sentence? (6)
- Does its last sentence hand off to the next scene? (5, 8)
- Does any sentence only make sense to the person auditing the video, a source, a flag, a check? Delete it.

Then read the subtitle flow sheet (`check_animate.py --review`) line by line: every line reads on its own as a subtitle, no line splits a name, a number and its unit, or an article from its noun.

Record anything you could not fix in the worker report under "plan deviations".

## Motion

Run `scripts/motion_eval.py` after the build. It measures how much moves; only eyes can judge whether the movement means something. For every teaching scene, look at its action with `verify.py at` (start, middle, end) and answer:

- [ ] The eval says BALANCED, or the report gives the reason the flag stands.
- [ ] What acts is what the voice is talking about on that line.
- [ ] The movement explains: with the sound off, it shows what happens to what.
- [ ] Nothing moves only to avoid a STILL flag. Remove it and give the main object an action instead.
- [ ] There is a still moment after each action, long enough to read the labels.

## Density

- [ ] No frame has more than about six labelled objects, or more than one sentence besides the subtitle (scene-design.md, "Keep the screen light").
- [ ] No card body over four lines; no text under 22 px except the MONITOR caption.
- [ ] Nothing enters faster than 0.5 s, except the 0.4 s fade-in of a swap or a value change. Dotted lines fade in and are never drawn in. A phase change shows an empty moment between the old and the new.
