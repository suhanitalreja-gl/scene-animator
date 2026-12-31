# Segment 7: Written for One Reader

Module: Research and Reporting Agents. Written for the worker of this segment alone: everything the segment needs is in this file. The module-level plan is `../segment-plan.md`; do not read it for this segment.

Previous segment: The Research Brief. It closes on: Tip: write the exclusions last, from what the first search got wrong. Hand-off: checked findings still have to be written for the person who will act on them.
Next segment: Testing the Citation Checker. It opens on: A team adds an automatic check on every citation, and the reports start going out faster. Nobody has measured what the check misses.
Refer to other segments by content or title, never by number. In narration and on screen, say "video", never "segment".

## Learning outcomes this segment serves

| LO | After this module, a learner can |
|---|---|
| 7 | Write up findings for a named reader, with every claim cited, and understand why a citation is not proof until someone has opened the source and confirmed the claim |

## Topic and coverage

Topic (inputs' wording): Writing for a named reader: what the reader needs to decide; a citation for every claim; what a citation does and does not prove

| Subtopic | Scenes |
|---|---|
| what the reader needs to decide | 3, 4, 5 |
| a citation for every claim | 6 |
| what a citation does and does not prove | 7, 8, 9 |

## Terms this segment defines

Named reader; claim (a statement that could be checked and found false).

## The experience it opens on

A report is accurate, complete and eleven pages long, and the person who asked for it still cannot decide. The one figure the decision rests on has a footnote nobody opened.

## The segment

- LOs: 7. Topic 7, all subtopics.
- Job: show how a report is shaped around one decision, and why its citations need opening before anyone relies on them.
- Closes on: Tip: open the source behind the claim the decision rests on, before any other. Hand-off: opening every source by hand does not scale, and a checker can do the first pass.
- Folded in: citation features in vendor tools, which guarantee the address and leave the meaning unchecked (two sentences in scene 7).
- Worked example (one per segment, `example` in the spec): Priya Nair, who heads a data platform team, must decide whether to upgrade the reporting warehouse to version nine this quarter. The report opens with the recommendation to wait one quarter, and gives three cited reasons. One draft claim says the billing connector is supported in version nine, with a working link to the release notes. The release notes say the connector is supported in version nine as a read-only preview, and the nightly jobs write data. Refer to Priya Nair by name or role; no pronoun is given. Mirrors the reader-facing reports in the deferred items (a head of commercial finance, a procurement lead); the function, decision, sources and reader all differ.
- The example is a case to consider, never a reported event. It appears only after the concept it illustrates, and never in the cover.
- Examples other segments use, not to be reused here: sales: forty target accounts and their finance chiefs; customer support: dishwasher warranty terms; HR: a benefits manual covering twelve offices; factory maintenance: press manuals and fault F-217; legal operations: 900 store leases; fleet operations: grants for van chargers; communications: an annual sustainability report.
- Reason for reusing one (`example_reuse`): none.
- Estimated length: 10 scenes, about 8.8 minutes.

Briefs: `research-brief-claude`, `research-brief-chatgpt`, `research-brief-gemini`, cited below by name and the first words of the passage.

| Scene | Beat | Content signal | Kind | The one visual idea: what moves, what the learner sees | Labels | Narration draws from | Provenance |
|---|---|---|---|---|---|---|---|
| 1 | problem | complete and unusable | `cover` | a thick report lands in front of a reader whose decision card stays blank; one footnote glows, unopened | Report; Reader; Decision; Unopened footnote | gemini "audience mismatch (handing an executive"; claude "A report is written for one person" | claude, gemini |
| 2 | agenda | video agenda | `agenda` | numbered chips appear as each item is spoken; the definitions item shows its terms as pills | Define named reader and claim; Lead with the decision; Cite every claim; Test what a citation proves | this plan | none |
| 3 | terms | terms defined | `definition` | a reader stands in a ring beside one decision; a sentence below is tagged as a claim because it could be found false | Named reader; Decision; Claim | gemini "A research report is only useful when"; chatgpt "The writer should ask: what decisions" | all three; reader-first contested, stated as practice |
| 4 | mechanism | decision first | `comparison` | the same findings in two orders: one follows the research, the other opens on the recommendation with its reasons beneath | In research order; Decision first; Recommendation; Reasons | gemini "lead with the main point (put"; claude "so it leads with what that person" | claude, gemini |
| 5 | mechanism | the opening of the report | `excerpt` | about eight lines of the report build in groups: recommendation, three cited reasons, and one item marked as unconfirmed | Recommendation; Cited reasons; Not confirmed | gemini "opens with a three-line recommendation"; claude "a one-page note for the CFO" | illustrative case |
| 6 | mechanism | which sentences need a source | `process` | sentences pass one test, whether they could be found false; facts pick up an address, and the recommendation is marked as judgement | Sentence; Could be false?; Add citation; Mark as judgement | gemini "carefully distinguishing verifiable factual assertions"; chatgpt "After each assertion, add a reference" | all three |
| 7 | mechanism | what a citation proves | `comparison` | a claim and its source face each other, joined by a working link; the source opens and its next few words do not match | Claim; Release notes; Link works; Read-only preview | claude "a valid pointer shows where the text"; gemini "a citation is only a pointer" | all three |
| 8 | mechanism | opening the source | `process` | one claim passes three checks in order: the page opens, the passage is there, the passage supports the claim; it stops at the third | Page opens; Passage is there; Supports the claim | chatgpt "They outline failure modes"; claude "Liu, Zhang and Liang define citation recall" | all three |
| 9 | click | good writing hides weak support | `number` | 51.5 percent counts up on a ring; then a line for how well an answer reads rises as the line for its support falls | Sentences fully supported; Reads well; Well supported | claude "Auditing Bing Chat, NeevaAI, perplexity.ai" | claude only, MONITOR |
| 10 | summary | recap | `summary` | the points build one per line, then all stay lit | One reader, one decision; Recommendation comes first; Cite what could be false; Open the source | scenes 3 to 9 | none |

MONITOR flags: 51.5% and the link between fluency and weak citations come from a 2023 audit of four search products (scene 9). The narration names the authors' study, gives the year and says the products have changed since.
Pronunciations: "Priya Nair" is read "PREE yah nah EER".

## Deferred: no scene, no narration

- Hands-on exercises: Policy Q&A Agent over Internal Documents; Market Signal Research Agent
- Take-home: Supplier Risk Research Agent
- Mentored Learning Session (MLS) Case Studies: Competitor Pricing Brief with a Claim Checker
