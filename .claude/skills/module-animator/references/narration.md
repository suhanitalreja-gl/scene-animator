# Narration guide

> **Shared by every program.** This is the only file that holds narration rules and the shape of a segment. It replaces `writing.md`, `narration-style.md`, `script-design-principles.md`, `subtitle-writing.md` and `narrative-arc.md`. A program adds only its own vocabulary and examples, in `profiles/<name>/writing.md`, read after this file; it never changes the voice. In the animated pipeline each planned slide is one scene: read "slide" as the scene. On-screen text has its own rules in `scene-kinds.md`, "On-screen text". `scripts/check_animate.py` enforces what a machine can see (section 15); the rest is checked by reading.

## The principle

**Teaching is conceptual. Every scene states its idea and the reason it holds, precisely, to people who already build software, data and AI systems. An example appears only afterward, to show the idea applied.**

Four tests apply to every scene and every segment:

1. **Removal test.** Delete the example sentences and the scene still states the concept, defines its term and gives its reason.
2. **Order test.** The concept and its reason come first. No scene uses the example to introduce a term or to carry a step of the logic.
3. **Weight test.** Most of a scene's words go to the concept and its reasons. An example takes a few sentences, and appears only in the scenes where it adds something.
4. **Scope test.** The segment has one worked example of its own, with the same names and numbers wherever it appears, and it differs from the examples of the other segments unless the plan records a reason for reuse (section 4). The cover names the technical problem at once, with no invented names or figures.
5. **Peer test.** Read the scene aloud as a senior practitioner walking experienced colleagues through it. A sentence that explains what they already know, or that would sound condescending to them, is cut or rewritten (section 3).

The sections below apply this principle: section 4 to a single scene, section 8 to the whole segment.

## 1. Who hears it

The narration is read aloud by an AI voice, word for word, and the same words become the subtitles. The learner has the video and nothing else: not the briefs, the plan, the provenance file or this skill. The learner is an experienced software, data or AI professional. A good test for any scene: could one engineer say this to a room of senior colleagues and be taken seriously?

## 2. Every word, everywhere

These rules hold for every word this skill produces: narration, on-screen text, the reconciliation file, the plans, the review sheet, provenance notes and prose replies to the user.

- **Dashes.** Em dashes are banned everywhere. En dashes are banned in normal writing; the one permitted use is a spaced last resort when a structural break cannot be resolved by commas, semicolons, colons or parentheses, with exactly one space on each side. Hyphens are for compound words only (well-being, tool-agnostic), never to separate clauses or mark a break in thought. Prefer restructuring the sentence to any dash.
- **Active voice**, unless it is grammatically impossible. Name who acts.
- **Wry, subtle wit.** Dry understatement where it fits. No flowery speech, loud humour or performative cleverness.
- **No contrastive constructions.** Not "this isn't X, it's Y", not "not X but Y", not "not just X", "rather than just", "less about X, more about Y". State what the thing is and move on: "This is a process problem."
- **No rhetorical feints.** No set-ups, throat-clearing, or phrases that dress a statement before delivering it.
- **No evaluative filler.** Replace the adjective with the fact that earned it. The list the checker fails on is in section 9.
- **Direct statements and signal density.** Short declarative sentences. Every sentence earns its place. Do not repeat content in different forms for emphasis.
- **No framing of the reader's input.** Never open a reply by calling the user's idea significant or novel. Engage with the content.
- **Keep the user's register.** When the user has set a format or cadence, preserve it.
- **Formatting.** Tables and structured headers only where the document is defined around them (plans, reference guides, the review sheet). No icons, emoji or marketing flourishes anywhere. Emphasis comes from the words, never italics, capitals or symbols.

## 3. The voice

- **An experienced practitioner briefing peers.** Formal, precise and direct. Say "we" when working through a design decision together ("we have two failure modes and one control loop") and "you" for the learner's own decisions and actions. Never "I", "me", "my", "let me", except inside a quoted statement.
- **Use the industry's terms.** Terms in common use in software engineering, data science and AI engineering are spoken as they are, with no gloss and no nickname: API, schema, token, context window, inference, temperature, tool calling, retrieval, embedding, orchestration, state, idempotency, latency, guardrail, ground truth, precision, recall, regression test, evaluation harness, observability. Prefer the exact term to a paraphrase of it.
- **Define only what this audience is unlikely to know**: delivery and client-facing vocabulary, a term this video coins or uses in a narrower sense than usual, and a framework's own labels. Define it once, in one precise sentence, in the line that first uses it.
- **No simplification for its own sake.** No nursery nicknames for ideas, no analogies to household life, no reassurance, and no commentary on how easy or hard something is. Do not explain what a file, a server, a database or a function is.
- **Formal register.** Choose the formal word over the casual one. Use contractions sparingly. Start a sentence with So, And or But only where the logic needs it.
- **Sentences of about fifteen to twenty words.** Mix lengths. Split a sentence that packs a list inside, because the voice flattens it.
- **Signposts carry structure only.** "First", "Second", "The consequence is", "This fails when" are welcome. Lines that announce, cheer or coax are cut.
- **Never use a term, number or name before the video introduces it**, unless it is standard vocabulary as above.
- **Sentences end in a full stop or a question mark.** No exclamation marks.
- **No self-corrections or restarts:** no "sorry", "or rather", "let me be exact", mid-sentence "well,", or ellipsis.

## 4. How a scene teaches

**Concept first, example second.** The explanation stands on its own before any example arrives: a listener who skipped the example can still say what the idea is and why it holds. The example then enriches the concept; it never carries it. Most of a scene's words go to the concept and its reasons.

Every content scene makes four moves, in order. A move can take one line or several; in a long scene, deliver and show may repeat (concept, example, next concept, example) before the follow-up. The one exception is the click (section 8), which restates and moves on.

1. **Ground.** The problem or design question this scene answers, continuing the thought the last scene ended on. "In this video we'll talk about X" is throat-clearing.
2. **Deliver.** The concept, stated precisely, with its definition when the term needs one (section 3), and its reason. A point or a step without a reason is not finished.
3. **Show.** Only now the example: the concept applied to the segment's example, with its real names and numbers (section 6, "Substance"). Skip it when the concept is already concrete, or when the example would add nothing the explanation has not said.
4. **Follow.** A short restatement of the concept (not of the example), then the thought the next scene picks up.

Inside those moves, the teaching works like this:

- **The cover opens on the engineering problem; the teaching scenes open on the concept.** The cover states a situation or failure the audience will recognise from building systems, names the concept in its industry term, and states the question the segment answers. No invented names, clause numbers, dates or figures, and no story with characters. The segment's worked example arrives later, in the scene whose concept it enriches. Every teaching scene opens on the idea itself.
- **Define, then show.** A term that needs a definition (section 3) gets it before any example: "A stop condition is the predicate that ends the agent loop." The example follows, to show the rule at work. Across a segment, no scene relies on such a term before the scene that defines it.
- **Build in versions, as the example's job.** Once the concept is stated, a demonstration may show the baseline, report what it returned, name the defect and make one change, then again, so the listener sees the concept do its work. One change per subtitle line, so the picture moves with the voice.
- **Place the technique, then show where it breaks.** Say what a technique or tool does and why, then where it helps (usually three conditions, each shown on the segment's example) and where it does not (two or three). Never imply the newer technique is the better one; match the technique to the job.
- **Say how many, then walk them.** When a list is coming, say its length, then walk it with "the first", "the second", or Next, Then, Finally. A listener cannot scroll back.
- **Steps are sentences, not labels.** The step word sits inside a spoken sentence, then what happens, then why. "Next, we inspect the output against the schema", never "Inspect: the output shows what failed." Repeated steps keep one rhythm and vary the connector each time.
- **Pose a question only when the argument turns on it**, and answer it in the same breath. A question that exists to sound like a lesson is cut. The learner's likely objection may be raised and answered.
- **Hedge a rule of thumb.** Commit to the claim, then mark how firmly: "very probably", "in most cases". Never hedge in the first person.
- **Call back** to something already built when the new idea depends on it, within the same video, or to an earlier video's example under the rule below.
- **Name the kind of evidence.** A study, a vendor's own figure, a staged rollout and an illustrative case are different things. Say which it was and what it does and does not show ("one randomised trial, so a strong hint rather than a rule").
- **One example per segment, and a different one in each segment.** Each segment has its own worked example, with the same names and numbers wherever it appears; never bring in a new scenario mid-video. Vary the industry, the data and the system across the module. A later segment may refer to an earlier segment's example in one or two sentences, when the comparison explains something the new example cannot; it does not rerun it, and the sentence carries enough detail to stand alone. A segment reuses an earlier example as its main one only when its topic continues that same piece of work, and the plan says why. It appears only in the scenes where it adds something. Work the numbers out before writing, so the narration, the labels and the bar lengths agree. The spec names the example in its `example` key.
- **One idea per subtitle line, and one visual beat.** A line may hold several short sentences when they all serve that idea (a point and its reason, a point and its example). Each line anchors one thing that appears, moves or changes.

## 5. One talk: openers and joins

Write the whole segment as one continuous talk, then cut it at the scenes. Each scene carries on from the one before. Hand over between topics inside the speech ("And once the line is drawn, someone has to act on it."), never with a label or a number.

- The first sentence of every scene is a complete spoken sentence of at least eight words, with a subject and a verb, that continues the thought the previous scene ended on. If it could serve as the scene's title, rewrite it.
- Never a label ("Five lines of context"), a topic announcement ("Now the word goal", "Next, the numbers", "Here is the agenda", "To sum up") or an opener that directs the eye ("Put the two prompts side by side").
- No two scenes in a segment open with the same five words.
- The video does not open with a connector (So, But, Yes) or a pronoun (It, This) before the thing is named, and the module does not open on a rhetorical question. The cover states its question only after it has named the idea.

| Written as a label | Spoken as a sentence |
|---|---|
| Five lines of context, each with a job. | The context block carries everything the model needs for the task, and each line prevents a specific failure. |
| Now the word goal, which we have used loosely until now. | A piece of work has a goal only when its end state can be checked, and that condition shapes everything the agent does. |
| Here is the agenda for this segment. | That policy paragraph raises three questions, and we'll take them in the order a careful reader would ask them. |
| To sum up, four points. | A fluent answer is therefore unverified until it is checked, and the other results follow from that. |

**Logic flow.** The script must make sense read in order. "Yes", "No", "Correct" and "Exactly" open a line only right after a yes/no question; "Because" answers a why-question. Two open questions in a row leave the first unanswered. First, Second and Third run in order, and Finally comes near the end. The video never ends on a question nobody answers.

## 6. Substance

The narration carries the explanation; the scene is the picture the listener looks at while hearing it. The picture holds what must be seen (the two options, the number, the names, the object); the narration holds the cause and effect, the caveat and the aside. A sentence that describes the picture instead of the substance has nothing to say: cut it and write what the picture is pointing at.

**Say what the picture is for, never where it is.** A line says why the new element matters, as a fact about the thing ("The second call carries the order number the first one lacked."). It never points or reads the on-screen words back. Never name a part of the drawing: its rail, card, band, panel or cell. Tables, rows, columns and nodes that belong to the system being taught are named normally. No left, right, top, bottom, middle; no "on the slide", "on screen", "here we see", "as you can see", "in this scene"; no furniture as the subject of a sentence ("the card holds"); nothing "side by side". The checker fails the build on this vocabulary.

| Directs the eye | States the substance |
|---|---|
| Start with the left card. A task has a known output. | A task has a known output, and the verb we choose decides what we get. |
| On the left is the weak prompt. On the right is the rewrite. | The weak prompt said don't be pushy. The rewrite says what to do instead. |
| Put the two answers side by side and the trouble is easier to see. | The model gave a different date each time, and every one sounded certain. |
| The fourth cell is the one to watch. | The fourth claim is a caution, and it is the one that costs us if we miss it. |

**An example comes after the concept it enriches, and is concrete and checkable:** who did what, what the system returned, what it cost, with the real number when the briefs have one, in as few sentences as that takes. "An analyst asked an assistant to check some invoices" is a passing mention. "An accounts-payable lead asks a model to flag duplicate invoices against four criteria, is told every check passed, then spot-checks five pairs in a fresh session and finds one pair with different vendor IDs" is the account. When the briefs have no figure, the case is introduced as a case to consider, never as a reported event, and a missing number never counts against the scene. Prefer the program's own examples to a scenario a brief wrote, told as plain cases with no label saying where they came from.

**Frameworks are built, not described.** A grid, list or flow is narrated as its construction: each part arrives with the failure, decision or reason that produced it, so the listener could rebuild it from the narration alone. "Five lines make up the context block" describes; "tone follows from who reads it, so the first line names the audience" builds.

**Explain in our own voice; attribute only when it matters.** The narration teaches the concept as established engineering knowledge. It does not report what a company or an author says about it: no "Google's guidance advises", no "Anthropic puts it this way", no vendor quotation used as support or colour. A company is cited as a source only in two cases (a product or vendor that is itself the subject of the teaching is named freely):

1. **A real difference.** Two or more named companies handle the same problem in different ways, and the difference changes a design decision. State each position and what follows from the choice, in the same scene.
2. **A claim that needs its owner.** A figure, a benchmark result, a study or a documented incident is stated with who measured or reported it, and when (with the `evergreen` pack on, section 13 applies: name the owner, omit the date, state no point-in-time share).

Everything else is sourced in the provenance file and in `sources`, never in speech. Quotation marks are for text the learner must read exactly: a prompt, an output, a requirement or a stakeholder's words in the worked case.

**A name travels with its affiliation.** When a person is named under the rule above, the same sentence says where they stand. With no affiliation in the briefs, speak the role instead ("one independent study"), and where the profile requires a named owner, leave the claim out. Pseudonyms and handles are never spoken.

**Audience vocabulary.** The profile's `audience` line and its `writing.md` say which terms this audience uses, and section 3 sets the default: standard terms of the field are spoken as they are. A term outside that set is defined where it first appears. A specialist gets the specifics through the exact term, the exact figure and the named mechanism.

**Motif.** When the spec sets a `motif`, the word appears in the first scene and in the last scene's lines (`scene-design.md`, "Motif and pronunciation").

## 7. What the listener has

The checker fails the build on the vocabulary below; the rule behind each list is the thing to learn.

**Findings are spoken, sources are not.** State the fact. Never refer to where it came from in generic terms: no brief, account, report, source, record, documentation, write-up, "the primary sources", "one of them", "the record says", "unreconciled", "single-source". A specific public actor is named only in the two cases of section 6, "Explain in our own voice": "OpenAI's own system card puts it at thirty-three percent".

**Contested claims.** State the reading recorded in the source's `side_taken` plainly (`provenance.md`). The uncertainty lives in the MONITOR caption and the provenance file. Only when two named public parties disagree may both be heard, by name: "OpenAI's paper says X. Kalai and Vempala's earlier proof says Y." Never "one says X, another says Y".

| Written for the auditor | Written for the listener |
|---|---|
| One brief names Gems as Gemini's container; Google's later release note says skills replace them. | Google is replacing Gems with skills, announced on the thirtieth of September. |
| That price comes from one brief and will change. | Prices like these change every few months, so the ratio is the part to remember. |
| Each product date rests on a single brief, so verify the top rail before publishing. | (deleted; the MONITOR caption carries it) |

**Design vocabulary stays in the plan.** Experience, gap, mechanism, click, landing, hand-off, takeaway, closing tip, module close, arc, beat, reversal and summary are how a segment is built. None is spoken as a name for what the narration is doing. The click happens in the listener's head; the narration states the changed meaning and moves on.

**Production vocabulary never appears:** brief, briefs, the reconciliation file, provenance, MONITOR, "the slide says", "flagged on this slide", "verify", "before publishing", "the production build". If a sentence would only make sense to the person checking the video, delete it. The word brief in any sense trips the scan; say memo, summary or one-pager. The one exception is a phrase the program itself teaches, listed in the profile's `taught_terms` and always spoken in full.

**Segments have no numbers.** Refer back by content ("earlier, when the policy paragraph came back with invented detail") or by title, never "segment three". "This segment", "the next segment" and "the previous segment" are fine unless the profile bans the word "segment".

**Deferred work is built elsewhere.** The narration may say what the learner can now do. It never describes, runs or refers to the work the profile lists under `inputs.deferred`, and never says "hands-on".

**Program rules.** A profile's `rule_packs` may ban more vocabulary, in narration and on-screen text; the profile's `writing.md` gives the rules and reasons.

## 8. The shape of a segment, and how each beat is spoken

A segment teaches one conceptual topic to the profile's audience, who are experienced practitioners meeting this topic in this form for the first time. It moves through the same beats every time: the problem, what the segment will do, the terms, the idea built one link at a time, a click when the evidence has one, then a summary that ends smaller than the segment began. The beat names are plan vocabulary and are never spoken (section 7). The unit's topics decide how many segments a module has and what each teaches (`segment-planning.md`); the word limits per kind are in `segment-planning.md`, "The segment frame".

Each beat is conceptual first. The mechanism takes most of the segment because it is where the concepts are explained; the example enriches it and never replaces it.

**Typical proportions.** A guide to where the words go, never a quota (section 11).

| Beat | Scenes | Typical share of the segment |
|---|---|---|
| Cover | one | 12 to 15% |
| Agenda | one, short | about 8% |
| Terms and mechanism | three to five | 55 to 65% |
| Click, when the evidence has one | one | 12 to 15%, otherwise folded into the mechanism |
| Summary with closing tip | one, short | about 10% |

### Cover: the problem

Three short moves.

1. **State the problem.** The first sentence names a concrete engineering situation or failure the audience will recognise. One or two sentences at most.
2. **Name the concept.** Within the first half of the cover, give the industry term for what the segment is about. If the concept comes in kinds, name them here. No formal definition yet.
3. **Ask the question.** State the question the segment answers, after the concept is named.

The worked example does not appear in the cover. It arrives in the scene whose concept it enriches.

Test: a senior engineer hears the problem and the concept in the first half of the cover, learns nothing they are told they already do, and the segment answers the question the cover raises.

### Agenda

Opens with a full sentence that continues the cover and says why the order makes sense. It lists three to five things the segment will do, each a short sentence with a verb (define, build, compare, decide, check) that names its object, so the scene stands alone with the sound off (`scene-kinds.md`, "On-screen text"). It promises the teaching and never previews conclusions.

Test: every agenda item is delivered by a later scene, in the same order. The item that names the terms lists them in the order the first teaching scene defines them.

### Terms: define before use

The first teaching scene defines the segment's core terms that need defining (section 3), with what each changes for the learner's work. Standard terms are used without definition. Any further term is defined in the line that first uses it. Each definition is one or two precise sentences. When the field has a standard distinction (a workflow against an agent, classification against generation), the definition draws it.

Test: no term that needs a definition appears in narration before the scene that defines it.

### Mechanism: one link at a time

Most of the segment lives here. Cause and effect, in the order a careful person would need to follow it, one causal link per scene, so the learner feels they are working it out alongside the narrator. Each scene makes the four moves of section 4: the concept and its reason stand on their own, and the example follows to enrich them. A framework (a grid, table, list or flow) is narrated as its construction (section 6).

Test: each scene adds exactly one link the previous scene did not have, and removing any scene breaks the chain. The removal test from the principle passes. A listener could rebuild a framework from the narration alone, with the reason for each part.

### Click, when the evidence has one

The moment when what the learner thought was happening turns out not to be what is happening. Reasoning models were meant to check facts, and the vendor's own card shows the newer one inventing more facts about people. A long thread feels like context, and it costs more and performs worse. The click is earned by the mechanism and sourced from the briefs; reconciliation lists the candidates under "genuine reversals". When a topic has no real reversal, there is no click and the mechanism runs into the summary. A manufactured click is worse than none.

The click scene is exempt from the four moves. It restates something said earlier with the meaning changed, gives the reason, and moves on. It brings no new concept and no new example.

Test: it restates something from earlier in the segment with the meaning changed, and it cites a passage in a brief in the plan.

### Summary, with a closing tip

Restates what the segment established as connected thought, in the order taught, never a list read aloud and with no fixed sentence count. Every point was taught in an earlier scene; nothing new appears. Its last sentences carry the closing tip, one small practical action or dry observation, then the hand-off. The summary opens on its first conclusion, stated as a full sentence.

Test: the closing narration contains one concrete action or observation.

### Hand-off

The segment's last sentence points forward in one clause without announcing, by content or title: "which is where the next segment starts" is fine (with the profile's word for a segment); "in the next segment we will" is not. Never by number.

### The module as a whole

- The first segment opens on the module's shared problem, framed as in the cover above. Its cover's subtitle is the line that names that idea. Its agenda follows, then the module objectives scene, then the formal introduction to the module's subject. The objectives scene is spoken as full sentences about what the learner will be able to do, and never describes deferred work (section 7).
- Every segment runs its own arc and ends on its summary, whose last sentence hands off to the next segment by content or title. Live modules show titles only.
- The module's strongest reversal goes wherever its topic sits. Do not move it to the end.
- The final segment ends with the summary, the module close, then the landing.
- **Module close.** States the big idea once, then three one-line takeaways, one for each reader in the profile's `module_close_readers`.
- **Landing.** The module's last scene and the last thing heard: one small observation or tip, under sixty words, with no forward pointer. It ends on a limit, a thought or an invitation to try something. Never a slogan, a flourish or a claim of mastery, and none of "transform", "future", "journey", "power".

## 9. Banned, because it sounds generated or sells

The checker fails the build on these, in narration, including inside quotations. Where a quoted requirement or output contains one, paraphrase it and mark the paraphrase in provenance.

- **Evaluative words:** impressive, powerful, robust, seamless, seamlessly, transformative, exciting, cutting-edge, game-changing, game changer, revolutionary, remarkable, incredible, stunning, groundbreaking, unprecedented, breathtaking, amazing.
- **Machine words:** leverage, empower, delve, holistic, synergy, paradigm, streamline, elevate, unpack, "deep dive", "dive into", "navigate the landscape", "in today's fast-paced world", "in conclusion", "to sum up".
- **Phrases:** "here's the thing" and its kin, "the catch is", "the real question is", "notice that / notice how", quietly, surprisingly, "exactly why / what", "it turns out", "let that sink in", "the truth is".
- **Shapes:** a question answered by a negated fragment ("Did it work? Not at all."), a verbless punchline ("Same tool, opposite result."), and the same recap or closing line in every video. The checker finds the first; the other two are checked by reading.
- **Condescending or classroom phrasing:** "something you have probably done", "most of us have", "let's start with something", "in plain words", "in everyday words", "in simple terms", "put simply", "think of it like", "a fancy word for", "don't worry", "the good news", "let's break it down", "the loud way", "the sneaky one".
- **Reported guidance:** one company's advice, definition or opinion spoken as support for a point (section 6, "Explain in our own voice").
- **First person singular**, outside a quotation.

## 10. Spoken forms and pronunciation

- **Numbers** are written as spoken: "fifty percent", "three billion", "one point four percent", "two to four times", never "50%" or "2x". No symbols ($ % & = +) in narration.
- **Dates:** "the eighth of September, twenty twenty-six"; "March twenty twenty-five".
- **Currency:** "fifteen hundred dollars a month", "eight cents per session hour".
- **Acronyms** are spelled out on first use in the module, then said as letters if that is how they are said in practice.
- **Product names** are written as spoken, with a pronunciation line in the voice notes: "GPT-5.6 Sol is read G P T five point six Sol". Names that are ordinary words (Sonnet, Opus, Gems) need a line saying so.

**Voice notes.** Every spec carries `voice_notes`, two lines or more: the pace and tone in one line ("Measured pace, a practitioner briefing peers. Direct and formal."), the pronunciation of every proper noun and model name, and the number and date conventions used. Edge reads no instructions, so every respelling also goes into the spec's `pronounce` map (`scene-design.md`, "Motif and pronunciation").

## 11. Length

The content sets the length, never a clock. There is no minimum: a scene or a segment is as long as it takes to teach its point fully, and never padded to reach a time. The proportions in section 8 describe where words usually go, and bind nothing. Short never means skipped: every content scene still makes the four moves, and every segment still runs cover, agenda, definitions, mechanism and summary. The ceilings are about 90 seconds a content scene (longer, split it), 60 seconds for an agenda or summary, 60 words for the landing, the word limits per kind in `segment-planning.md`, and the profile's `segment_minutes` cap at its `wpm`.

## 12. Subtitle lines

The narration stays one paragraph per scene and is the source of truth. Its `cues` split it into subtitle lines (`scene-design.md`, "Lines and beats in the spec"):

- The cue texts joined with single spaces equal the narration exactly.
- A subtitle frame holds 70 characters at most, split at a sentence or clause break where a speaker would breathe, never between a name or number and its noun. Never cut words to meet the limit: move the break.
- Every line has a `beat`.
- Typographic quotes and apostrophes (’ “ ”), no straight quotes, no arrow glyphs.

## 13. Honesty

**Never invent a personal story.** The voice does not tell a story about a past student, a classroom or the host's own work, because none happened. Where one would fit, list the scene in the hand-off note and write the scene without it.

**Evergreen content (a profile switch).** A program whose recordings must stay true for years switches on the `evergreen` rule pack: no years, "currently", "today", "the latest", forecasts or point-in-time shares; describe the pattern, not the number. When it is off, a figure still carries its date and source, and prices and versions are marked as changing.

## 14. Before reporting a segment

1. Run `scripts/check_animate.py` (with `--transcript` before gate 1.5); fix every error, and clear every warning or justify it in the report. After gate 1.5 the words are locked: report a wording problem, do not fix it.
2. Read all the narration in order as one talk (`python {SKILL}/scripts/monologue.py {segment}`) and fix every join that sounds like a new report paragraph, a slide caption or a list; the same word three times running; the same idea closing one scene and opening the next; two scenes opening on the same word; any sentence that talks down to an experienced practitioner; any company cited where the concept could simply be explained.
3. Check by reading what the machine cannot, using the five tests of the principle: every teaching scene states its concept, defines the terms that need it and gives its reason before its example; the explanation would still make sense with the example removed; the four moves in every scene (the click excepted); a reason for every step; one example per segment, different from the other segments' unless a reuse reason is recorded, used only where it adds something.

The hand-off note reports, beside the scene list and checker results: the scenes where a real personal story would fit, every figure the narration states with no source in the provenance file, and any scene where the picture cannot carry the line being spoken.

## 15. What the checker enforces

`scripts/check_animate.py` scans the spec's narration and on-screen text and runs `scripts/check_script.py` over the subtitle lines. The scan is case-insensitive. `check_script.py`'s connector-variety warnings ("first line of a scene should open with a connector") are advisory, because openers follow section 5; its logic-flow errors are errors.

| Rule | Level | Applies to | Section |
|---|---|---|---|
| Segment frame: cover, agenda, content, summary; final segment summary, module close, landing; content scenes over the cap | error | the spec | `segment-planning.md`, "The segment frame" |
| Em dash or en dash | error | narration and subtitles | 2 |
| Contrastive construction | error | narration | 2 |
| Evaluative word, machine word, generated or condescending phrase or shape, first person singular | error | narration | 9 |
| A scene that reports exactly one company's guidance or opinion (a product behaviour phrased with says, lists or treats also trips it: state what the product does) | error | narration | 6 |
| A segment whose `example` another segment of the unit already uses, with no `example_reuse` reason | error | the spec | 4 |
| No `example` key | warning | the spec | 4 |
| Production vocabulary; generic source reference; design vocabulary spoken as a name; numbered segment; "hands-on" | error | narration | 7 |
| Eye direction | error | narration | 6 |
| A rule-pack hit | error | narration and on-screen text | 7 |
| Two scenes open with the same five words | error | narration | 5 |
| Segment over the profile's cap (default eight minutes at 170 words per minute) | error | narration | 11 |
| Subtitle line over 70 characters, straight quotes, a line without a beat, an answer with no question before it, the video opening on a connector | error | subtitles | 5, 12 |
| A date, "currently", "today" or a forecast, when the `evergreen` pack is on | error | narration and on-screen text | 13 |
| Passive voice, "instead of" or "the point is", a vocal filler, sentences averaging over 24 or under 9 words, "in other words" more than twice, "simply" more than three times, "so far, so good" or "try this out" more than once | warning | narration | 3, 4 |
| Opener under eight words, ending with a colon, a topic announcement, or eye direction | warning | narration | 5 |
| Self-correction or restart marker | warning | narration | 3 |
| First-person plural absent from half the scenes | warning | narration | 3 |
| Content scene over 90 seconds; `agenda`, `summary`, `list` or `close` over 60 seconds; `landing` over 60 words | warning | narration | 11 |
| Digits or symbols anywhere in narration | warning | narration | 10 |

`scripts/build_scenes.py` refuses, before anything is built, a scene with digits and no `sources`, cue texts that do not join to the narration, and a spec without a known `profile`.

## 16. Same content, two scripts

Topic: why a classifier needs a second metric.

| Wrong for this voice | In this voice |
|---|---|
| Let's start with something simple. A screening test can be right a lot and still miss things. Google's guidance says accuracy isn't enough, so let's look at two helpful friends, precision and recall. | Accuracy reports the share of predictions that are correct, and under class imbalance it can hide the errors that matter most. Screening therefore needs a second metric, recall: the fraction of actual positives the classifier identifies. Consider a condition with one percent prevalence and a model that predicts negative for every case. Its accuracy is ninety-nine percent and its recall is zero. Accuracy is dominated by the majority class, so it cannot show whether the model detects anything. We report recall alongside it, and set the decision threshold against the cost of a missed positive. |

The second script assumes the listener knows what a classifier and a prediction are. It states the problem in the field's terms, gives the reason, and only then brings in an example the listener can check. It reports no company's opinion. The first script coaxes, leans on a vendor for a textbook point and names its terms without saying what they measure.

**Turning a flat line into a spoken one.** Find the fact. State the condition it applies under. Give the mechanism that makes it true. Then show it on the example. A script sounds robotic when every line states a fact with nothing connecting it to the last; the fix is the reason and the consequence, not friendlier words.
