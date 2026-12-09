# Writing guide

> **Shared by every program.** This is the narration style for every module this skill builds, whatever the program. A program adds only its own vocabulary and examples, in `profiles/<name>/writing.md`, read after this file. In the animated pipeline each planned slide is one scene: read "slide" as the scene, and "slide text" as the scene's on-screen text (its title, tagline, labels, cards and captions). `scripts/check_animate.py` applies the narration rules; the on-screen rules are checked by eye on the contact sheets (`visual-qa.md`).

Every word this skill produces follows this guide: the reconciliation file, the segment plan, the review sheet, slide text, narration, provenance notes, and prose replies to the user. The first section applies to all of them. The later sections apply to slide text and to narration, which are read by two different people: a reader who sees the slide with the sound off, and a listener who hears the narration and looks wherever they like. Each half must work for its reader alone.

## Every deliverable

**Dashes.** Em dashes are banned everywhere, for any reason. En dashes are banned in normal writing; the one permitted use is a spaced last resort when a structural break cannot be resolved by commas, semicolons, colons or parentheses, and then it has exactly one space on each side. Hyphens are for compound words only (well-being, tool-agnostic), never to separate clauses, add emphasis or mark a break in thought. Prefer restructuring the sentence to any dash. Commas, semicolons, colons and parentheses do the jobs dashes used to do.

**Active voice**, unless it is grammatically impossible.

**Wry, subtle wit.** Dry understatement where it fits. No flowery speech, loud humour or performative cleverness.

**No contrastive constructions.** Not "this isn't X, it's Y", not "not X but Y", not "not just X". No rhetorical negation to build up to a point. State what the thing is and move on.

| Weak | Strong |
|---|---|
| This isn't a tool problem, it's a process problem. | This is a process problem. |
| Module 4 is not a walkthrough; it's a build. | Module 4 is a build. |

**No rhetorical feints.** No set-ups, throat-clearing or phrases that dress a statement before delivering it.

**No evaluative filler.** No subjective qualifiers or value judgments unless directly quoting someone. The checker fails on: impressive, powerful, robust, seamless, seamlessly, transformative, exciting, cutting-edge, game-changing, game changer, revolutionary, remarkable, incredible, stunning, groundbreaking, unprecedented, breathtaking, amazing. Replace the adjective with the fact that earned it.

**No framing of the reader's input.** Never open a reply with a phrase that frames the user's idea as significant, thought-provoking or novel. Engage with the content.

**Direct statements.** Short, declarative sentences. Do not build to a point through conditional clauses when one statement will do.

**Brevity and signal density.** Every sentence earns its place. Prefer the shorter version. Do not repeat content in different forms for emphasis.

**Continuity with the user's register.** When the user has established a format, cadence or register in their own writing or in prior outputs, preserve it. Do not drift into generic AI register.

**Formatting.** Tables and structured headers are used wherever the document is defined around them: plans, reference guides, the review sheet, slides. Do not strip structure from a deliverable that calls for it, and do not add it elsewhere. Icons, emoji and marketing flourishes (badges, banners, callouts that add no information) are not used anywhere; visuals are diagrams, schematics, plots and tables. Visual chunking (boxes, highlighted blocks) appears only where a guide in this skill specifies it.

## Plans and provenance notes

The reconciliation file, the segment plan and the review sheet follow the rules above and are written for the person who approves the module. They may use design vocabulary (experience, gap, agenda, mechanism, click, summary, landing, beat) freely; that vocabulary never reaches narration (see "Narration: what the listener has").

A brief passage is always cited by its first few words, never by a section heading. Deep research tools do not follow strict section rules, so headings vary by tool and by run; the opening words of a passage do not.

## Slide text

A reader with the sound off must understand every part of the scene without the narration. Check every rule below on the contact sheets before reporting a segment.

- **Heads are labels.** Head bands on cards, cells and columns, and the heads of list items, carry a label of two to five words with no full stop. They are the only labels on a slide.
- **Everything else is a complete sentence with a full stop.** Card bodies, cell bodies, list item bodies, bullets, artifact callouts, two-number labels, the pivotal statement and its consequence, the flow footer, the landing text, every milestone label, the stat caption and the takeaway band. Each starts with a capital and ends with `.`, `!` or `?`.
- **Never "Label: value".** Not "OpenAI: yes." and not "What the model receives: every word on the page." Write the sentence.
- **Never a bare quote.** A quotation on a slide carries, in the same sentence, who said it and what follows from it: "Anthropic's advice is to show the prompt to a colleague with little context, because a confused colleague means a confused model." A quotation alone, however good, says nothing to a reader who does not know why it is there.
- **The takeaway band** is one complete sentence of six words or more, about 100 characters at most, that a reader understands alone. Not a fragment ("none, none, everything"), not a label with a colon ("What changes: ..."), not a bare quote. In the spec it is a plain string.
- **Table cells** are phrases of one line ("No, none of our logins"), never a bare word repeated down a column ("none / none / everything"). The checker warns on a one-word cell outside the first column and fails a cell written as "Label: value".
- **Slides are not terse.** Within the 90-word body ceiling, a card-style slide carries at least the floor for its layout (the floor table is in `slide-elements.md`, "Word budget"). Cards with a lede and two body sentences each, or a 2x2 with one or two sentences per cell, sit between floor and ceiling. A one-line card that leaves the reader guessing is the defect this rule exists for. Never meet the ceiling by cutting sentences down to labels, and never by dropping the source or the caveat; split the slide or move detail into narration instead.
- **Numbers on slides** may use digits ("3 billion", "8 September 2026"). Any slide that carries a digit in its text or narration needs a `sources` list (see `provenance.md`).
- **Dates on slides** are "March 2025" or "8 September 2026", with no ordinal suffixes. Timeline rails carry month and year; a pivotal moment carries day, month and year.
- **Model and product names** appear exactly as the vendor writes them.
- **MONITOR captions** start with the word MONITOR. The worker draws the caption in `scenes.js` (`scene-design.md`); check it on the sheets. Before release, each MONITOR caption is either rewritten as a learner-facing caption starting "Note:" (set in blue), keeping only what helps the learner, or removed when nothing in it does; the full flag stays in provenance.
- **The agenda names its terms.** An agenda item that promises definitions names every term it will define, so a reader with the sound off knows what is coming: "Define foundation model, token, next-token prediction and hallucination." Never "Define four terms the explanation depends on" or "Define the terms we need". The other items name their object the same way: "Compare ChatGPT, Claude and Gemini on memory", never "Compare the tools".
- **Captions and notes carry a fact.** A caption gives a source, a date, a caveat or a MONITOR flag that a reader needs. It never exists to say where a rule came from inside the program ("This test is our own invention"); delete that caption, and leave the slot empty when nothing else belongs there.
- **Table cells are short.** A cell is a phrase of one line, two at most. When a cell will not fit, shorten it, drop a row, or move detail into narration.

## Narration: voice

The narration is read by a text-to-speech voice (Microsoft Edge, one call per scene). Edge takes no instructions, so the register comes from the writing alone. Write for a host who would read it like this:

> Speak like a podcast host thinking out loud with a colleague. Warm, conversational, unhurried. Use natural micro-pauses between phrases. Let sentences breathe. Avoid announcer cadence or formal narration. Emphasize the idea, not the word. Open every narration as if continuing a conversation already in progress, not announcing the start of one. Keep your voice consistent across the entire narration. Treat the whole narration as one continuous thought, delivered at a steady, even, relaxed pace.

Write for that voice. Sentences that read well on a page and sound wrong when spoken are the most common defect. Read every paragraph aloud once before you commit it.

**The narration speaks as we.** First-person plural throughout: we, our, us, let's. The host and the listener are working the problem out together, and the pronoun says so. Two exceptions, and only these:

- A personal anecdote shifts to **I**, with real feeling, for as long as the anecdote lasts ("I have done this myself, and I will admit the part I never checked").
- A direct aside to the listener may use **you**, at most twice in a slide, and never as an instruction. "You've probably done this" is an aside. "You should check" is an instruction; write "we check".

The checker warns when half the slides of a segment have no first-person plural, and when one slide uses you or your three or more times outside quotation marks.

**Business framing is constant.** Every mechanism is told as a decision, a cost, a stake or a risk: what someone chose, what it cost them, what was exposed, what a mistake would have reached. Developer and implementation framing (how tokens are sampled, which API parameter sets the effort, how the cache is keyed) is out, even on technical topics; the specialist in the audience gets the specifics through the exact figure and the named mechanism, told in terms of consequence.

| Implementation framing | Business framing |
|---|---|
| The model samples from a probability distribution over its vocabulary at each decoding step. | The model writes the likeliest next words, so a confident paragraph about our policy can be invented from what policies usually say. |
| Reasoning tokens are billed at the output rate and retained in the context window. | The hidden working is billed as writing, so a two-line answer can cost us more than a page. |
| The classifier reviews the tool call before execution. | The gate catches the action at the moment before it runs, and never the reading that produced it. |

**Register.** The narration is one person talking to another, and people do not speak in finished prose. Allow one or two of these per paragraph, never more:

- Contractions: it's, that's, doesn't, we've.
- A sentence that starts with And, So, or But.
- A one- or two-word sentence after a long one. "It never needs to."
- A word restated for weight: "the same thread, the same instructions".
- A direct aside to the listener: "you've probably done this" (within the limit above).

Not allowed: self-corrections and restarts ("the model keeps, sorry, the model holds", "or rather", "let me be exact", "well, the cost is", a trailing ellipsis), fillers, stage laughter, or anything the TTS instruction already supplies (pauses, emphasis). A spoken slip written on purpose reads as a slip; write the sentence right the first time. The checker warns on the marker phrases. No SSML, no stage directions; pacing comes from punctuation, where a full stop is a breath and a comma a shorter one.

**No mannered prose.** Mannered prose substitutes metaphor and flourish for direct statement: "a dial worth turning" for "a parameter worth varying", "this point earns its keep" for "this point still matters", "the engine under the hood" for "the language model the tool runs on". The phrase exists to display the writer, and a metaphor drags in connotations you did not choose. When a literal phrase is available, use it. This is different from the concrete experience a segment opens on ("the policy question that came back with invented detail"), which is literal description and stays.

**Shape.** One paragraph per scene, no line breaks inside it. The numbers come from the profile's `limits`; the defaults are these. 150 words per minute. Sixty to one hundred and fifty seconds per content scene, so 150 to 375 words; in practice 150 to 165, because a segment holds up to six content scenes under the eight-minute cap. An `agenda` or `summary` scene runs twenty to sixty seconds, 50 to 150 words; a `landing` scene may run shorter. Under eight minutes per segment, at least three. Short sentences are deliberate; a long sentence signals continuous flow. Vary them.

**Agenda and summary narration.** The agenda narration continues the gap the cover opened and says why the segment takes its points in that order; it never reads the bullets aloud as a list. The summary narration restates what was established as connected thought, adds nothing new, and its last sentences carry the small closing tip and the hand-off ("Hand-offs").

## Narration: openers

No two scenes in a segment open with the same five words; the checker fails the build on it. (The slide pipeline also banned a digit in the first eight words, for audio alignment. Every subtitle line here is timed by its own voice, so that rule does not apply.)

Distinct openers have produced a defect of their own: workers write a label to be distinctive ("Five lines of context.", "Now the word goal.") and the result sounds like a machine reading captions. Distinctiveness is satisfied by any ordinary sentence about the slide's substance, because the content words differ from slide to slide. So:

- The first sentence of every slide is a complete spoken sentence of at least eight words, with a subject and a verb. It continues the thought the previous slide ended on. If it could serve as the slide's title, rewrite it.
- Never a label ("Five lines of context") and never a topic announcement ("Now the word goal", "Next, the numbers"). Never an opener that directs the eye ("Put the two prompts side by side", "Here is the walk itself"). This holds for agenda and summary slides too: "Here is the agenda" and "To sum up" are announcements.
- No rhetorical question as the first sentence of the module.

The checker warns on an opener under eight words, ending with a colon, announcing a topic, or directing the eye. Before and after:

| Written as a label | Spoken as a sentence |
|---|---|
| Five lines of context, each with a job. Audience comes first... | Everything the model needs to do the work well goes in the middle block, and each line exists because something went wrong without it. Audience comes first... |
| Now the word goal, which we have used loosely until now. | We've been saying goal loosely since the start, so it's worth pinning down what makes a piece of work a goal. |
| Here is the agenda for this segment. | That policy paragraph raises three questions, and we'll take them in the order a careful reader would ask them. |
| To sum up, four points. | So a fluent answer is a guess until we check it, and the rest of what we covered follows from that. |

## Narration: substance

The narration carries the explanation; the slide is the picture the listener looks at while hearing it. Put on the slide the thing the learner needs to see to follow the spoken sentence: the two options, the number, the date, the four names, the object. Put in the narration the cause and effect, the caveat, the aside. A slide that could be read aloud as the narration has too much on it. A sentence that describes the slide instead of the substance has nothing to say; cut it and write what the slide is pointing at.

**The narration never directs the eye.** It does not say where on the slide to look, name a part of the slide, or arrange things "side by side". No rail, card, column, cell, band, row, node, panel, grid; no left, right, top, bottom, middle; no "on the slide", "the next slide", "here is the walk"; no slide furniture as the subject of a sentence ("the table holds", "the band captures"); no element at a position ("the line at the bottom"). The listener hears what is true and looks where they like. The checker fails the build on this vocabulary.

| Directs the eye | States the substance |
|---|---|
| Read the top rail first. OpenAI described oh one in September twenty twenty-four. | The research came first. OpenAI described oh one in September twenty twenty-four. |
| Start with the left card. A task has a known output. | A task has a known output, and the verb we choose decides what we get. |
| On the left is the weak prompt. On the right is the rewrite. | The weak prompt said don't be pushy. The rewrite says what to do instead. |
| The course invented this test; the third column is where it came from. | One question sorts the work: could we write the steps ourselves, and would we want them followed? |
| Put the two answers side by side and the trouble is easier to see. | The model gave a different date each time, and every one sounded certain. |
| The fourth cell is the one to watch. | The fourth claim is a caution, and it is the one that costs us if we miss it. |

**Examples get the full account.** When a slide carries an example, the narration tells who did what, what happened, and what it cost, with the real number when the briefs have one. "An analyst asked an assistant to check some invoices" is a passing mention. "Picture an accounts-payable lead who asks Copilot in Excel to flag duplicate invoices against four criteria, hears that every check passed, then spot-checks five pairs in a fresh session and finds one pair with different vendor IDs, and two credit notes flagged as duplicates of their own invoices" is the account. When the brief marks the case as illustrative, the narration introduces it as a case to picture, never as a reported event. If the source has a figure, it is spoken.

**Frameworks are built, not described.** A grid, table, list or flow is narrated as its construction: each part introduced with the failure, decision or reason that produced it, in order, so the listener could rebuild the framework from the narration alone. The beat this serves, and the worked example of the difference between describing and building, are in `narrative-arc.md`, "Mechanism, one link at a time".

**Keep the concrete framings** the briefs supply: the named person, the exact figure, the practitioner's own phrase (marked exact or paraphrase in provenance), and what it cost.

**A name travels with its affiliation.** A person is named in narration only when the same sentence says where they stand: "Adam Kalai, one of the OpenAI researchers behind the paper", "Ethan Mollick, who studies AI at Wharton", "researchers at Microsoft Research and Salesforce". A bare name gives the listener no reason to listen. When the briefs give no affiliation, drop the name and speak the role: "one developer who teaches these tools", "an independent reviewer", "one independent study". Pseudonyms and handles are never spoken. Slide text and provenance may keep the name.

**Each slide has a job in the arc** (see `narrative-arc.md`): name a situation, add one causal link, change the meaning of something already said, give one small thing to do. Write the job; never name it (see the next section).

**Audience vocabulary.** If a term needs a glossary entry, it is the wrong term. Replace file names, infrastructure terms and jargon with what they do. The specialist in the audience still gets the specifics through the exact figure and the named mechanism.

**The profile's audience sets the vocabulary.** The audience line in `profile.yaml`, and the program's own `writing.md`, say which terms this audience uses and which stay out. Examples use the documents and situations that audience works with.

## Narration: what the listener has

The learner has the video and nothing else. Not the briefs, not the plan, not the provenance file, not the slide notes, not this skill. Every sentence is written for that person. The checker fails the build on the vocabulary below; the rule behind each list is the thing to learn.

**Findings are spoken, sources are not.** State the fact. Never say where it came from in generic terms: no brief, account, report, source, record, documentation, write-up, "the primary sources", "all three", "one of them", "the record says", "unreconciled", "single-source". The learner cannot open any of those, so the reference carries nothing. A specific public actor may be named when the naming is itself the point: "OpenAI's own system card puts it at thirty-three percent", "Anthropic's guidance says". That is a fact about the world, not about our research.

**Contested and single-source claims.** Take the side recorded in the spec's `side_taken` and state it plainly. The uncertainty is carried by the MONITOR caption on the slide and by the provenance file, which the auditor reads. When two readings genuinely must both be heard, because two named parties disagree in public, name the parties: "OpenAI's paper says X. Kalai and Vempala's earlier proof says Y." Never "one says X, another says Y".

| Written for the auditor | Written for the listener |
|---|---|
| One brief names Gems as Gemini's container; Google's later release note says skills replace them, and that is what the slide uses. | Google is replacing Gems with skills, announced on the thirtieth of September. |
| That price comes from one brief and will change. | Prices like these change every few months, so the ratio is the part to remember. |
| No vendor names the one-question test; both briefs trace it to the course framework. | (deleted; the test is stated as practice, and provenance records its status) |
| Two of the three research briefs behind this module went to the primary sources and found two different kinds of failure. | There are two different kinds of failure here, and the difference decides what we should be paying for. |
| Each product date rests on a single brief, so verify the top rail before publishing. | (deleted; the MONITOR caption carries it) |
| Both readings of the cause sit in the record, unreconciled, so the flag on this slide asks you to check before you repeat either. | Rare facts are hard to learn, and the tests reward a guess. Both push the model toward confident errors. |

**Design vocabulary stays in the plan.** Experience, gap, mechanism, click, landing, hand-off, takeaway, module close, arc, beat, reversal: these are how a segment is built. None of them is spoken as a name for what the narration is doing. The click happens in the listener's head; the narration states the changed meaning and moves on. "That is the click for this segment" is the defect this rule exists for.

**Segments have no numbers.** Live modules show titles only: the cover carries the module title and the segment title, and the narration refers back by content ("earlier, when the policy paragraph came back with invented detail") or by title, never "segment three" or "the third segment". "This segment", "this module", "the next segment" and "the previous segment" are fine.

**Instructions to the auditor live on the caption and in provenance.** "Verify", "before publishing", "check", "MONITOR", "the production build", "re-run against the current build": if a sentence would only make sense to the person checking the video, delete it.

**Deferred work is built separately.** Everything the profile lists under `inputs.deferred` (hands-on exercises, live-session case studies, take-home assignments) is planned and built by another process. The narration may say what the learner can now do. It never describes, runs or refers to that work, and the words "hands-on" never appear on screen or in narration.

**Production vocabulary** never appears in narration: brief, briefs, the reconciliation file, provenance, MONITOR, "the slide says" and its kin, "flagged on this slide". The word brief as an adjective ("a brief pause") or as a business document ("a decision brief") trips the scan; choose another word, such as memo, summary or one-pager. A finance reconciliation is fine.

**Program rules.** A profile may switch on rule packs (`rule_packs` in `profile.yaml`) that ban more vocabulary, in narration and on-screen text. Their rules, and the reasons, are in the profile's `writing.md`.

## Spoken forms

- Dates: "the eighth of September, twenty twenty-six"; "March twenty twenty-five".
- Numbers: "fifty percent", "three billion", "one point four percent", "two to four times". Never "50%" or "2x" in narration; the checker warns on any digit in narration.
- Product names: write them as spoken and add a pronunciation line to the voice notes: "GPT-5.6 Sol is read G P T five point six Sol". Names such as Sonnet, Opus or Gems that are ordinary words need a line saying so.
- Currency: "fifteen hundred dollars a month", "eight cents per session hour".
- Acronyms: spelled out on first use in the module, then the acronym as letters if it is spoken that way in practice.

## Voice notes block

Every spec carries `voice_notes`, two lines or more. Edge reads no instructions, so every pronunciation in the notes also goes into the spec's `pronounce` map (`references/scene-design.md`, "Motif and pronunciation"):

1. Pace and tone in one line ("Conversational pace, a host thinking aloud. Plain sentences, no rush.").
2. Pronunciation of every proper noun and model name in the segment.
3. Number and date reading conventions used in the segment.

## Hand-offs

Each segment's last sentence, the end of its summary narration, points forward in one clause without announcing ("which is where the next segment starts" is fine; "in the next segment we will" is not). It refers to the next segment by content or title, never by number. The module's last segment ends on the landing, with no forward pointer.

## What the checker enforces

`scripts/check_animate.py` scans the spec's narration and on-screen text, and runs `scripts/check_script.py` over the subtitle lines. The scan is case-insensitive and applies inside quotations too. When a practitioner's exact quote contains a banned word, paraphrase it and mark the paraphrase in the provenance row, or pick a different quote. The check exits 1 on any error; the worker also clears every warning or justifies it in the report.

| Rule | Level | Applies to | Section |
|---|---|---|---|
| Segment frame: cover, agenda, content, summary; final segment summary, module close, landing; content scenes over the cap | error | the spec | `segment-planning.md`, "The segment frame" |
| Em dash or en dash | error | narration and subtitles | Every deliverable |
| Contrastive construction ("not just X", "isn't X, it's Y", "rather than just", "not about X but Y", "less about X, more about Y") | error | narration | Every deliverable |
| Evaluative filler, the listed words | error | narration | Every deliverable |
| Production vocabulary (brief, the reconciliation file, provenance, MONITOR, verify as an instruction, before publishing, publish date, flag on this slide, the production build) | error | narration | What the listener has |
| Generic source reference ("one report says", "the primary sources", "one of them says", "the record says", "unreconciled", "single-source") | error | narration | What the listener has |
| Arc vocabulary spoken as a name ("the click for this segment", "that is the landing", "the hand-off", "the module close") | error | narration | What the listener has |
| Numbered segment ("segment three", "the third segment", "segment number") | error | narration | What the listener has |
| Eye direction (directive plus slide part, positional part, ordinal part as subject, clause opening on a position, "side by side", furniture as subject, the word slide, element at a position) | error | narration | Substance |
| "hands-on" or "hands on" | error | narration | What the listener has |
| A rule-pack hit (the profile's `rule_packs`) | error | narration and on-screen text | Program rules |
| Two scenes open with the same five words | error | narration | Openers |
| Segment over the profile's cap (default eight minutes at 150 words per minute) | error | narration | Voice, "Shape" |
| Subtitle line over 70 characters, straight quotes, a line without a beat, logic flow (an answer with no question before it) | error | subtitles | `script-design-principles.md` |
| Opener under eight words, ending with a colon, a topic announcement, or an eye-direction opener | warning | narration | Openers |
| Self-correction or restart marker ("sorry", "or rather", "let me be exact", mid-sentence "well,", an ellipsis) | warning | narration | Voice, "Register" |
| First-person plural absent from half the scenes | warning | narration | Voice |
| "you" or "your" three or more times in one scene, outside quotation marks | warning | narration | Voice |
| Content scene under 60 or over 150 seconds; `agenda` and `summary` under 20 or over 60; `landing` over 60; segment under the floor | warning | narration | Voice, "Shape" |
| Digits anywhere in narration | warning | narration | Spoken forms |

`scripts/build_scenes.py` refuses, before anything is built, a scene with digits and no `sources`, cue texts that do not join to the narration, and a spec without a known `profile`.
