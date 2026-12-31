# Segment 6: The Research Brief

Module: Research and Reporting Agents. Written for the worker of this segment alone: everything the segment needs is in this file. The module-level plan is `../segment-plan.md`; do not read it for this segment.

Previous segment: Prompt, RAG or Web. It closes on: Tip: write down where the answer lives before choosing the tool. Hand-off: when the answer lives on the public web, the search needs limits.
Next segment: Written for One Reader. It opens on: A report is accurate, complete and eleven pages long, and the person who asked for it still cannot decide. The one figure the decision rests on has a footnote nobody opened.
Refer to other segments by content or title, never by number. In narration and on screen, say "video", never "segment".

## Learning outcomes this segment serves

| LO | After this module, a learner can |
|---|---|
| 6 | Understand how a research brief turns an open question into a scoped web search, and write one that sets the question, source authority, time window and exclusions |

## Topic and coverage

Topic (inputs' wording): Extending to the web: the research brief (question, source authority, time window, exclusions); collecting and checking the right pages first, then reusing the same steps

| Subtopic | Scenes |
|---|---|
| the research brief (question, source authority, time window, exclusions) | 3, 4, 5 |
| collecting and checking the right pages first | 6, 7 |
| then reusing the same steps | 8 |

## Terms this segment defines

Research brief; source authority (time window and exclusions are plain words, each explained as its line is built).

## The experience it opens on

An open question goes to a web agent. The reply is confident, well written and built on a marketing page, a forum and a scheme that closed last year.

## The segment

- LOs: 6. Topic 6, all subtopics.
- Job: turn an open question into a bounded search, and show what the tool enforces and what it is only asked to do.
- Closes on: Tip: write the exclusions last, from what the first search got wrong. Hand-off: checked findings still have to be written for the person who will act on them.
- Folded in: tight against open source lists (two sentences in scene 5: more trust, less coverage); search and page-opening limits (one clause in scene 6).
- Worked example (one per segment, `example` in the spec): A fleet manager plans chargers for electric vans at three depots and asks which public grants are open. The research brief: which government grants can our three depots apply for this quarter; official government and local authority sites; pages updated in the last ninety days; leave out installer blogs, comparison sites and closed schemes. The search returns fourteen pages, nine are from official sites, six of those are recent enough, and five describe a scheme that is still open (14, 9, 6, 5). No real scheme, amount or deadline is named. Mirrors the research brief in the Market Signal and Competitor Pricing items; the function, question, sources and time window all differ.
- The example is a case to consider, never a reported event. It appears only after the concept it illustrates, and never in the cover.
- Examples other segments use, not to be reused here: sales: forty target accounts and their finance chiefs; customer support: dishwasher warranty terms; HR: a benefits manual covering twelve offices; factory maintenance: press manuals and fault F-217; legal operations: 900 store leases; data platform: a warehouse upgrade decision; communications: an annual sustainability report.
- Reason for reusing one (`example_reuse`): none.
- Estimated length: 9 scenes, about 7.9 minutes.

Briefs: `research-brief-claude`, `research-brief-chatgpt`, `research-brief-gemini`, cited below by name and the first words of the passage.

| Scene | Beat | Content signal | Kind | The one visual idea: what moves, what the learner sees | Labels | Narration draws from | Provenance |
|---|---|---|---|---|---|---|---|
| 1 | problem | an open question on the open web | `cover` | a question fans out to the whole web and three weak pages come back stamped into one confident answer | Open question; Marketing page; Forum; Closed scheme | gemini "Handing an unscoped prompt like"; chatgpt "If an agent searches blindly" | all three |
| 2 | agenda | video agenda | `agenda` | numbered chips appear as each item is spoken; the definitions item shows its terms as pills | Define research brief and source authority; Build one line by line; Separate enforced limits from requests; Check the pages, then reuse RAG | this plan | none |
| 3 | terms | research brief defined | `definition` | the term appears; an open net of web pages shrinks to a small bounded set as its limits are named | Research brief; Source authority; Bounded search | claude "A research brief is a short instruction"; gemini "A research brief is an upfront scoping" | all three |
| 4 | mechanism | the four lines | `excerpt` | a short document of eight lines or so builds in four groups; each group arrives with the weak result it prevents | Question; Source authority; Time window; Exclusions | chatgpt "**Question formulation:** rephrase the question"; gemini "specifying four fields: the decision question" | all three; the four fields as a set are a convention |
| 5 | click | a request or a limit | `comparison` | two gates: the list of allowed sites turns a page away at the tool; the date line is a note on the prompt and an old page walks past it | Enforced by tool; Asked in prompt; Allowed sites; Time window | claude "Some brief fields map to tool parameters"; claude "'Only after June 2026' in a prompt" | claude, gemini, MONITOR |
| 6 | mechanism | collect and check | `process` | fourteen pages enter and pass three checks, publisher, date and still open; nine, six, then five remain | Official site?; Recent enough?; Still open?; Kept | claude "Anthropic prompted agents to start with"; gemini "Phase 2 invokes a page fetcher" | claude, gemini; counts illustrative |
| 7 | mechanism | pages are untrusted | `process` | a fetched page carries a hidden instruction toward the agent; it is held as text to read, away from the tools that can act | Fetched page; Hidden instruction; Read only; Tools kept away | gemini "Kai Greshake et al. (May 2023)"; claude "Anthropic warns that web fetch alongside" | claude, gemini |
| 8 | mechanism | reuse the same steps | `process` | the five checked pages drop into the same index as the internal documents and follow the same path to a cited answer | Checked pages; Same index; Passages; Cited answer | claude "Collecting a checked set of pages"; gemini "Once the agent collects and verifies" | claude, gemini |
| 9 | summary | recap | `summary` | the points build one per line, then all stay lit | Four lines bound the search; Know which limits are enforced; Check pages before using them; Then the same steps | scenes 3 to 8 | none |

MONITOR flags: No publication-date filter in Anthropic's or OpenAI's web search tools (scene 5). The narration says that some search services do offer one.
Pronunciations: Always say the full phrase "research brief"; the word "brief" alone fails the checker.

## Deferred: no scene, no narration

- Hands-on exercises: Policy Q&A Agent over Internal Documents; Market Signal Research Agent
- Take-home: Supplier Risk Research Agent
- Mentored Learning Session (MLS) Case Studies: Competitor Pricing Brief with a Claim Checker
