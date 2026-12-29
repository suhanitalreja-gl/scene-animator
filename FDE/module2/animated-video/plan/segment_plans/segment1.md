# Segment 1: Beyond the Single Prompt

Module: Context and Process Mapping. This file holds everything the segment's worker needs. The module-level plan is `../segment-plan.md`; do not read it for this segment.

Previous segment: none (the first segment).
Next segment: Prompts as Files. It opens on: a prompt that works lives in one person's chat history, and nobody can say which version is in use.
Refer to other segments by content or title, never by number. In narration, titles and taglines say "video", never "segment", and never mention weeks or stages.

## Learning outcome this segment serves

| LO | After this module, a learner can |
|---|---|
| 1 | Understand the limitations of one-off GCS prompting: real client work needs an agent to execute a series of goals and tasks rather than just a few, and ad-hoc prompting does not scale across runs, people and cases |

## Topic and coverage

Topic 1, The Limits of One-Off GCS Prompting. Subtopics in the inputs' wording (week and stage numbers are for the plan only):

- 1.1 Where Week 1 left off: you can now write a GCS prompt and test its output, but that proves one prompt on one problem, and repeated runs are the first signal that you've outgrown it
- 1.2 From a few goals to a series: why client work is a chain of goals and tasks, each depending on the one before
- 1.3 Why ad-hoc prompting doesn't scale: rewriting the prompt each time, different people getting different results, and know-how lost in chat histories
- 1.4 What a reusable process needs: the same instructions, the same context and the same definition of success on every run

| Subtopic | Scene |
|---|---|
| 1.1 | 4 |
| 1.2 | 5, 6 |
| 1.3 | 7 |
| 1.4 | 9 |

## Terms this segment defines

one-off prompt, reusable process (GCS is named as Goal, Context, Success, with no reteaching).

## The experience it opens on

A prompt that passed its test gives a different answer when a colleague types their own version.

## The segment

- Job: show why a tested prompt solves one case, and what must stay the same for a process to repeat.
- Closes on: write down the prompt you retyped most often this month; a file is the first place to keep it, then the hand-off.
- Folded in: when a one-off prompt is still the right choice (scene 4); the formal introduction to the module (scene 3).
- Worked example (`example`): a telecoms operations centre. Three engineers triage a fibre cut from network alarms in three steps: find the failed node, set the severity, write the dispatch note. Illustrative.
- Examples other segments use, not to be reused: retail, supplier product rows, catalogue clean-up; banking, loan certificates, covenant check; software support, tickets, escalation rules; healthcare, discharge summaries, completeness audit; logistics, commercial invoices, customs codes; legal, supplier contracts, clause review; power and energy, connection requests, CRM log; claims intake at XYZ Insurer.
- Reason for reusing one (`example_reuse`): none.
- When the narration names a different example (a subtopic's own cases), the picture changes with it.

| Scene | Beat | Content signal | Kind | The one visual idea | Labels | Narration draws from | Provenance |
|---|---|---|---|---|---|---|---|
| 1 | experience | a tested prompt fails to transfer | `cover` | One prompt card earns a pass mark, then two colleagues type their own versions and three different answers come back. | Passed once; Three wordings; Three answers | claude, "A prompt that worked once is one data point" | two briefs |
| 2 | agenda | agenda | `agenda` (4) | Numbered chips appear as each item is spoken; the definitions item shows its terms as pills. | Define one-off prompt and reusable process; Follow one incident through dependent steps; Find where ad-hoc prompting loses know-how; Test whether temperature zero fixes it | this plan | none |
| 3 | objectives | module outcomes | `list` (6) | Six numbered lines appear one per voice line. | Turn a prompt into a file; Package know-how as a Skill; Share a Skill with enforced limits; Evaluate a Skill on ten cases; Choose processes that suit a Skill; Map a process and set its target | this plan | inputs |
| 4 | teaching | 1.1 | `definition` | One test stamp covers a single dot in a large field of cases, and the uncovered dots stay grey. | One-off prompt; One wording; One problem; Repeated runs | gemini, "prompt tested in a chat window proves only"; claude, "none of the LLMs consistently delivers" | two briefs |
| 5 | mechanism | 1.2 | `process` | Three linked tasks pass a dispatch ticket along a dotted path; a wrong node in the first task turns the later two red. | Find the node; Set severity; Write dispatch; Error carried forward | gemini, "A single misidentified aggregation switch"; claude, "Per-step accuracy of models degrades" | two briefs |
| 6 | mechanism | 1.2, the arithmetic | `number` | A bar shrinks step by step from 90% to 59% as five steps multiply. | 90% per step; 59% after five; Assumes independent steps | gemini, "Under the idealized assumption that n steps"; claude, "This assumes independent steps" | two briefs |
| 7 | mechanism | 1.3 | `process` | Three engineers send the same alarm through three privately worded prompts; the chat windows close and their rules disappear. | Rewritten each time; Different results; Lost in chat | gemini, "Re-typing or copy-pasting prompts across chat"; claude, "Lost prompts. No measured study exists" | two briefs |
| 8 | click | temperature zero | `comparison` | One card expects identical answers at temperature zero; the other shows runs drifting apart as other requests join the server batch. | Expected: identical; Observed: varied; Shared server batch | claude, "Five LLMs ran eight tasks, 10 runs"; gemini, "inference non-determinism persists even under" | one brief each |
| 9 | mechanism | 1.4 | `definition` | A ring labelled reusable process gathers three fixed parts while different incidents pass through it. | Same instructions; Same context; Same success definition | claude, "A file fixes the standing instructions"; gemini, "saving it as a Markdown file makes it repeatable" | two briefs |
| 10 | summary, landing (beat) | recap | `summary` (4) | The points build one per line beside a small anchor from the running example, then all stay lit. | One test covers one case; Errors travel down a chain; Private prompts lose know-how; Three things stay fixed | this plan | none |

MONITOR flags: none.
Pronunciations: GCS as letters.
Every made-up figure in the worked example is introduced as a case to consider, never as a reported result. Contradictions and the sides taken are in `../reconciliation.md`, section 4.

## Deferred: no scene, no narration

Hands-on exercises: "Claims Intake Process Mapping for XYZ Insurer", in full. Mentored Learning Session (MLS) Case Studies: none supplied. Also deferred: every brief passage about the exercise, such as "Hands-on lab context (Claims Intake Process Mapping" and "During the mentored session, students conducted", and every worked example set at XYZ Insurer.
