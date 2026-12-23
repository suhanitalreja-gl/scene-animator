# Segment 8: Writing for One Reader

Module: Research and Reporting Agents (Week 2). This file is for this segment's worker alone, and everything the segment needs is in it. The module-level plan is `../segment-plan.md`; do not read it for this segment.

Previous segment: Checking Every Citation. It closes on an observation (the checker's log of dropped claims is the most useful page in the report) and hands off: the confirmed claims still have to reach someone who will act on them.
Next segment: Testing the Checker. It opens on a checker that has flagged nothing in a month, which is good news or a broken checker, and nobody can tell which.
Refer to other segments by content or title, never by number.

Audience: functional professionals, developers and analysts, technical leads (see the profile). Plain idea first, then mechanism, then cost and who decides.

Running example kept across the module: the HR agent's checked findings on the new parental-leave minimum, written up for the Head of People, who is deciding by Friday whether to adopt the new minimum before 1 March. Introduce it as a case to picture; the brief's pseudonym is never spoken.

The checker bans "brief" in narration. Call the write-up a **one-page summary**, a **memo** or the **write-up**.

## Learning outcomes this segment serves

| LO | After this module, a learner can |
|---|---|
| 6 | Write the findings up for a named reader, with every claim cited. |

Status: Partly supported in claude's audit (the citation need is sourced; the named reader is not). Gemini supports it with Google Technical Writing One and plain-writing standards; chatgpt cites the ClimbX and DataTalks Club guides. State the practice plainly; never label it as the course's.

## Topic and coverage

| Topic (inputs' wording) | Subtopics | This segment's scenes |
|---|---|---|
| 8. Writing findings up for a named reader | (no colon; drawn from the briefs) who the reader is; the same findings for two readers; answer first; every claim keeps its citation; the checker runs after the final rewrite | 3 (named reader), 4 (two readers), 5 (structure), 6 (pipeline), 7 (checker after the rewrite) |

## Terms this segment defines

named reader (scene 3). "Bottom line" is used in plain sense and needs no definition.

## The experience it opens on

The Head of People receives six pages of checked, cited findings, in the order the agent found them. Page one is background on how leave law developed. The recommendation, if there is one, is on page five. The decision meeting is on Friday.

## The segment

- **LOs:** 6.
- **Topic:** 8, subtopics as listed.
- **Job:** define the named reader, show the same findings written for two readers, build the answer-first structure, show where the reader enters the pipeline, and show that the checker runs after the last rewrite.
- **Opens on:** six pages for a reader with a Friday deadline.
- **Closes on:** a small tip (before writing, fill one line: who reads this, and what will they decide), then the hand-off: a checker we now run twice had better be one we've tested.
- **Folded in:**
  - Plain-writing targets (sentences of 20 words or fewer, acronyms defined on first use) go into scene 5's narration.
  - The free-prose against fixed-template choice goes into scene 5. A fixed template is easier to check, and it is enforced through the prompt, because Claude cannot combine citations with strict structured output.
- **Running example:** the Head of People throughout. Scene 4 adds the staff-engineer data case.

| Scene | Beat | Content signal | Kind | The one visual idea: what moves, what the learner sees | Labels | Narration draws from (brief, first words of passage) | Provenance |
|---|---|---|---|---|---|---|---|
| 1 | experience | six pages for a Friday decision | `cover` | A stack of six pages slides onto a desk beside a calendar marked Friday. The top page fills with background lines, and the pages fan to show the recommendation highlighted on page five. A person card labelled Head of People turns the first page and stops. | Head of People; Six pages; Decide by Friday | claude "For Priya Shah, Head of People: should we adopt the new parental-leave minimum before 1 March?" (role only); gemini "a CFO deciding whether to renew a software vendor wants dollar exposure" | two briefs |
| 2 | agenda | segment agenda | `agenda` (4) | Numbered chips appear as each item is spoken; the definitions item shows its terms as pills. | Define the named reader: role, decision, deadline; Write the same findings for two readers; Put the answer first, with every citation; Run the checker after the last rewrite | this plan | none |
| 3 | teaching | terms defined | `definition` | A reader card fills one line per voice line: role (Head of People), knows (current policy), decides (adopt the new minimum before 1 March), deadline (Friday). When it is complete, it is labelled **named reader**. A caption then gives the definition with its source: Google's technical-writing course puts good documentation as what the reader needs to know minus what they already know. | Role; Already knows; Decides; Deadline; Named reader | gemini "Established technical-writing standards reinforce this structure" (Google's formula); gemini "First, define the reader explicitly"; chatgpt "Similarly, ClimbX Academy advises: 'with a named reader and a purpose'"; seed "Audience: who reads or receives the output" | three briefs |
| 4 | mechanism | same findings, two readers | `comparison` | The same three cited findings sit in a small stack in the centre. They flow into two cards. "Head of People" gets cost exposure, the deadline and options first. "Regional HR partners" get the timesheet steps, no legal terms. Rows build one per line: first line, detail, vocabulary. A data case follows: a staff engineer writing up a reranker test for a technical PM leads with the trade-off and its monthly cost. | Same findings; Head of People; HR partners; Leads with | gemini "In an illustrative HR workflow, the same verified findings on 2026 regional overtime rules become two tailored memos"; gemini "In an illustrative data and engineering task, a staff engineer writes up a RAG reranker evaluation" | one brief (gemini); chatgpt carries the CFO/engineer contrast in its own words |
| 5 | mechanism | answer first, citations kept | `process` (4 steps) | A one-page summary builds top to bottom, one block per line. The answer and recommendation come first. Scope and what is out of scope follow. Then three cited findings, each with its footnote marker, and last the caveats. The six-page stack from the cover shrinks to this one page beside it. | Answer first; Scope; Cited findings; Caveats | gemini "Second, open with scope, explicit non-scope, and key points"; claude "A fixed template (decision, cited findings, caveats) is easier to verify"; claude "leads with the recommendation and three cited findings"; gemini "sentences of 20 words or fewer holding a single thought" | two briefs |
| 6 | mechanism | where the reader enters the pipeline | `process` (4 steps) | A dotted path: only confirmed claims leave the checker's tray, and the reader card joins them as they enter the writer. A draft comes out, and the draft goes back through the checker before it reaches the reader. A loop arrow marks the second check. | Confirmed claims only; Reader card in; Draft; Checked again | claude "The harness passes the reader's name, role, decision and deadline into the writing prompt, with only checker-confirmed claims"; claude "Anthropic's Research system works in the same order: synthesise first, then a citation pass" | claude, with gemini agreeing on the order |
| 7 | click | the polish is where citations fall off | `comparison` | Two cards face each other. "Checked, then polished": a verified paragraph is shortened, a hedge word ("about") fades away, two sources merge into one sentence, and one footnote marker drops off and falls. "Polished, then checked": the same rewrite runs, then the checker catches the missing footnote and restores it with a green tick. | Checked then polished; Polished then checked; Hedge dropped; Citation lost | gemini "always run the citation checker (Topic 7) after the final audience-rewriting pass"; claude "Summaries merge two sources into one sentence and cite only one. Hedges get dropped"; claude "Liu et al. found citation recall and precision 'inversely correlated with fluency and perceived utility'" | two briefs; the direct claim is the briefs' own reasoning, sourced only through Liu et al. (claude rates topic 8 not supported) |
| 8 | summary, landing (beat) | recap | `summary` (4) | The points build one per line, then all stay lit. The small reader card (the running anchor) sits beside the list. | Name the reader, decision and deadline; Same findings, different first lines; Answer first, every claim cited; Check after the last rewrite | scenes 3 to 7 | none |

MONITOR flags: none placed. Scene 4's staff-engineer case mentions a monthly reranking cost. If a figure is spoken ($1,075 a month), it needs a source entry with `monitor: true` (third-party cost model, December 2026). Otherwise say "its monthly cost" without the number.

Pronunciations: Google (an ordinary word); ClimbX (climb X), if named; PM: P M.

## Deferred: no scene, no narration

- Hands-on exercises: 1. Policy Q&A Agent over Internal Documents; 2. Market Signal Research Agent (whose output is a one-page report for a Head of Commercial Finance; no commercial-finance or freight reader appears here).
- Take-home: 1. Supplier Risk Research Agent (a renewal one-pager for a procurement lead; no procurement reader appears here).
- MLS Case Studies: 1. Competitor Pricing Brief with a Claim Checker.

The words "hands-on" never appear.
