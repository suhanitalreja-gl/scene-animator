# Scene kinds: one visual idea per scene

> **Shared by every program.** This replaces the slide layouts of the slide pipeline. A scene is not a slide with its parts animated in; it is one picture of one idea, built while the voice speaks, and then held. Audience, the module-close readers, the deferred work and the runtime limits come from the profile (`profiles/<name>/profile.yaml`). How a kind becomes an animation is in `scene-design.md`.

## The rule

Each scene teaches **one idea** and shows it as **one picture that builds**: objects that act (a person, a document, a bot, a server), a dotted path they travel along, two cards that face each other, one large number. The viewer should be able to say what the scene showed in a sentence, with the sound off, from its title, its tagline, its few labels and its subtitles. A scene that needs a table, a column of sentences or four cards to be understood has two ideas in it: split it, or move one into the narration.

How long a scene runs, and the word limit for each kind, are in `segment-planning.md`, "The segment frame".

## The frame (fixed positions)

| Kind | Position | Shows |
|---|---|---|
| `cover` | scene 1 | the situation the learner recognises, as a small sequence of objects; the question it raises |
| `agenda` | scene 2 | three to five numbered chips, one appearing as each is spoken; the definitions item lists its terms as small pills |
| `list` | segment 1, scene 3 | the module's outcomes as up to six short lines, one per voice line |
| `summary` | last | the points built one per line, in the order taught, then all lit for the hand-off; reuse the segment's running object as a small anchor |
| `close` | final segment, after the summary | three columns, one takeaway per reader the profile names |
| `landing` | the module's last scene | one small observation or tip, built clause by clause, then held |

## The teaching kinds

Pick by what the idea *is*, never by position. Within a segment, vary the kind when the ideas differ.

| Kind | Use it when the idea is | The picture | Guard |
|---|---|---|---|
| `definition` | a term the segment is about to use | the term as a large label on the line that names it, a short definition label under it, then one example object that shows it working, once the definition has been spoken | one term per scene; a framing term may be drawn as a ring with up to three small terms inside it, each shown on the segment's worked example; four separate terms are two scenes |
| `comparison` | a contrast between two things, or a before and after | two cards facing each other, the left built through its lines and then the right; on the comparing line both light; up to five short rows when the contrast has dimensions | more than two sides, or more than five rows, is two scenes |
| `process` | steps in order, a loop, or a mechanism one link at a time | objects moving along a dotted path, one step per line; a loop closes and a marker circles once | five steps at most per picture; a longer process is two scenes |
| `number` | one figure carries the idea | the figure large with its label under it, counting up on the line that says it; a bar or ring when it is a share | two competing figures make a `comparison` |
| `excerpt` | a short piece of real text or code the learner should read | five to fifteen lines in a panel, with one callout per line group appearing as the voice reaches it | never a full file; the narration says what the lines do |

An `excerpt` of code is allowed only when the profile allows it (a profile's `writing.md` and its `dev_format` rule pack decide).

## On-screen text

A reader with the sound off must follow every scene from its title, tagline, labels and subtitles. The picture carries the idea; the subtitle carries the sentences. The style rules for every word (`narration.md`, section 2) apply here too. Check these on the contact sheets before reporting a segment (`visual-qa.md`).

- **Labels are one to four words, with no full stop,** and reuse the narration's own key words, so the picture and the voice name a thing the same way. A label sits under or beside the object it names. List them in the scene's `labels` field; the checker warns on a label over four words.
- **The list kinds (`agenda`, `list`, `summary`, `close`) hold short phrases of up to eight words,** one per line, each naming its object. They hold at most five lines (six for `list`).
- **The agenda names its terms.** An item that promises definitions names every term it will define: "Define foundation model, token, next-token prediction and hallucination", never "Define four terms". The other items name their object the same way: "Compare ChatGPT, Claude and Gemini on memory", never "Compare the tools".
- **A table or list on screen holds at most five rows,** every cell a phrase of one line.
- **At most one sentence besides the subtitle**: a takeaway tile, a short quote, or a caption. It is a complete sentence with a capital and a full stop, never a paragraph. A takeaway tile is six words or more, about 100 characters at most, and understood alone.
- **Never a bare quote.** A quotation carries, in the same sentence, who said it and what follows from it.
- **Never "Label: value"** on screen (the MONITOR caption is the one exception). Name the object with a label and let the narration give the value, or draw the value as the object.
- **The subtitle carries the sentences.** The scene does not repeat the narration in captions.
- **Numbers on screen** may use digits ("3 billion", "8 September 2026"). Any scene with a digit in its text or narration needs a `sources` list (`provenance.md`). Dates are "March 2025" or "8 September 2026", with no ordinal suffixes.
- **Model and product names** appear exactly as the vendor writes them.
- **Captions carry a fact:** a source, a date, a caveat or a MONITOR flag a reader needs, never where a rule came from inside the program. Leave the slot empty when nothing else belongs there.
- **A MONITOR flag** is a small grey caption at the bottom of the content area for the whole scene, starting with the word MONITOR. Before release, each one is rewritten as a learner-facing caption starting "Note:" (set in blue), keeping only what helps the learner, or removed; the full flag stays in provenance.
- **No icons or emoji.** The kit's flat objects (`person bot server doc badge`) are diagram elements, used the way a diagram uses a box, each labelled with its name.
- **Colours** come from `GL.C`; red, green and yellow appear only where they mean stop, success or warning.

## Fields of a scene in the spec

| Field | Meaning |
|---|---|
| `layout` | one of the kinds above (the key is still called `layout`) |
| `title` | the on-screen heading, about 40 characters |
| `tagline` | one grey line, 65 characters or fewer, in the narration's words |
| `idea` | one line: the one visual idea (what moves, what the learner sees); audit only, never drawn |
| `labels` | the on-screen labels, one to four words each |
| `narration`, `cues`, `sources` | as in `assets/segment-spec.md` |

The slide layouts of the slide pipeline (`bullets`, `two_card`, `three_column`, `grid_2x2`, `numbered_list`, `table`, `stat_hero`, `two_number`, `pivotal_moment`, `timeline`, `flow`, `artifact`) are still accepted so a segment converted from slides builds unchanged. Never plan a new module with them.
