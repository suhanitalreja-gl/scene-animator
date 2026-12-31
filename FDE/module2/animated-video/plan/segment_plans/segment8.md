# Segment 8: Measure Before You Build

Module: Context and Process Mapping. This file holds everything the segment's worker needs. The module-level plan is `../segment-plan.md`; do not read it for this segment.

Previous segment: Work That Fits Skills. It closes on: time the review of one draft before you price anything else.
Next segment: none: this is the final segment, so it carries the module close and the landing.
Refer to other segments by content or title, never by number. In narration, titles and taglines say "video", never "segment", and never mention weeks or stages.

## Learning outcome this segment serves

| LO | After this module, a learner can |
|---|---|
| 8 | Understand how to map a business process as it runs today (steps, hand-offs, waiting time, manual checks, data sources), and how a baseline and target KPI turn a vague problem into a measurable one |

## Topic and coverage

Topic 8, Process Mapping, Baselines and Target KPIs. Subtopics in the inputs' wording (week and stage numbers are for the plan only):

- 8.1 The process redesign lens: most FDE work improves processes designed before LLMs, rather than building new products
- 8.2 The current-state process map: steps, hand-offs, waiting time, manual checks and the data source behind each step
- 8.3 Finding where a Skill fits: marking the steps on the map that can be executed one-shot
- 8.4 Baselines: measuring time, cost and errors today, and separating working time from waiting time
- 8.5 From vague to measurable: a problem becomes measurable once you name what to measure, where it stands today (the baseline) and where it needs to be by when (the target KPI). For example, with illustrative numbers:
  - Time: "expense approvals take forever" → 5 days on average today, 2 days by the end of the quarter
  - Quality: "our invoices are full of mistakes" → 8 in 100 need correcting today, 2 in 100 within six months
  - Cost: "onboarding a supplier is too expensive" → 6 staff hours each today, 3 hours by year end
- 8.6 The problem statement: what is wrong, how big it is, what the target is, and client sign-off before anything is built

| Subtopic | Scene |
|---|---|
| 8.1 | 3 |
| 8.2 | 4 |
| 8.3 | 5 |
| 8.4 | 6 |
| 8.5 | 8 |
| 8.6 | 9 |

## Terms this segment defines

current state, hand-off, lead time, touch time, waiting time, baseline, target KPI, problem statement, sign-off.

## The experience it opens on

A client says a process is slow because reading takes too long, and nobody has measured it.

## The segment

- Job: map a process as it runs today, measure it, and agree a target before building.
- Closes on: module close and landing.
- Folded in: combining interviews, documents and logs (scene 4); median, 90th percentile and open cases (scene 6); guardrail measures (scene 9).
- Worked example (`example`): an electricity network company. One new-connection request passes five steps: 150 minutes of work and 10 working days of waiting (1, 3, 4 and 2 days between steps). Illustrative.
- Examples other segments use, not to be reused: telecoms, network alarms, incident triage; retail, supplier product rows, catalogue clean-up; banking, loan certificates, covenant check; software support, tickets, escalation rules; healthcare, discharge summaries, completeness audit; logistics, commercial invoices, customs codes; legal, supplier contracts, clause review; claims intake at XYZ Insurer.
- Reason for reusing one (`example_reuse`): none.
- When the narration names a different example (a subtopic's own cases), the picture changes with it.

| Scene | Beat | Content signal | Kind | The one visual idea | Labels | Narration draws from | Provenance |
|---|---|---|---|---|---|---|---|
| 1 | experience | an unmeasured cause | `cover` | A slow process carries a confident label, slow reading, and the measurement beside it is blank. | Slow process; Assumed cause; No measurement | gemini, "Before writing automation code, an FDE maps" | one brief |
| 2 | agenda | agenda | `agenda` (5) | Numbered chips appear as each item is spoken; the definitions item shows its terms as pills. | Define current state, hand-off, lead and waiting time; Map the steps and their data sources; Mark where a Skill fits; Measure a baseline and set a target; Write the problem statement | this plan | none |
| 3 | teaching | 8.1 | `definition` | An existing process, drawn before language models existed, is opened and its steps are questioned one at a time. | Current state; Existing process; Redesign | gemini, "Bolting an AI drafting step onto"; claude, "Current state: how the process runs today" | two briefs; no share stated |
| 4 | mechanism | 8.2 | `process` | A request crosses five steps in different teams; each hand-off adds a wait, and each step shows where its data lives. | Log; Check documents; Assess capacity; Prepare quote; Approve | gemini, "Swimlane FlowchartCross-functional"; claude, "Hand-off: work passing between people" | two briefs |
| 5 | mechanism | 8.3 | `process` | A marker moves along the same map and lights only the steps one run can finish. | Check documents; Draft quote; Needs a wait | claude, "Not one-shot: "wait for police report""; gemini, "maps the checklist summary as a one-shot" | two briefs |
| 6 | mechanism | 8.4 | `number` | One long bar splits into a thin strip of 150 minutes worked and 80 hours waiting. | Lead time; Touch time: 150 minutes; Waiting time: 80 hours; Errors and cost | gemini, "Total elapsed time from process start"; claude, "Report the median and the 90th percentile" | two briefs, arithmetic ours |
| 7 | click | faster reading barely helps | `comparison` | The document check halves and the total barely moves; one wait shortens and the bar visibly shrinks. | 15 minutes saved; Three days saved | gemini, "halving a 50-minute touch step"; claude, "Faster form-reading shortens end-to-end" | two briefs, arithmetic ours |
| 8 | mechanism | 8.5 | `comparison` | Three vague complaints each become a baseline and a target with a date. | Approvals, 2 days; Invoices, 2 in 100; Suppliers, 3 hours | gemini, "A named business outcome linking"; claude, "Target KPI: the value to reach" | inputs, illustrative |
| 9 | mechanism | 8.6 | `excerpt` | A five-line problem statement for connection requests with four callouts, then a signature. | What is wrong; How big; Target; Sign-off | claude, "Problem statement: what is wrong"; gemini, "A defensible target KPI names" | two briefs |
| 10 | summary | recap | `summary` (5) | The points build one per line beside a small anchor from the running example, then all stay lit. | Map the current state; Mark one-run steps; Separate work from waiting; Baseline, target, date; Sign before building | this plan | none |
| 11 | module close | three readers | `close` | Three columns, each built on the line that addresses its reader. | Package know-how; Test and limit it; Measure the process | this plan | module plan |
| 12 | landing | one observation | `landing` | A single waiting request is lit in a quiet queue as the sentence builds. | Look at the queue | this plan | module plan |

MONITOR flags: none.
Pronunciations: KPI and CRM as letters.
Every made-up figure in the worked example is introduced as a case to consider, never as a reported result. Contradictions and the sides taken are in `../reconciliation.md`, section 4.

## Deferred: no scene, no narration

Hands-on exercises: "Claims Intake Process Mapping for XYZ Insurer", in full. Mentored Learning Session (MLS) Case Studies: none supplied. Also deferred: every brief passage about the exercise, such as "Hands-on lab context (Claims Intake Process Mapping" and "During the mentored session, students conducted", and every worked example set at XYZ Insurer.

## Module close

- Big idea, stated once: Know-how becomes reliable when it is written down, tested and limited, and it earns its place only when the process around it has been measured.
- After this module, a developer or software engineer moving into client-facing work can turn an expert's unwritten judgment into a Skill that a teammate can run.
- After this module, a data, ML or cloud engineer adding agentic AI to their stack can test whether a Skill loads and holds up, and enforce its limits in the runtime.
- After this module, a solution architect or technical consultant who still codes can map a process, measure its waiting time, and agree a target before anything is built.
- Landing line: A request that sits in a queue for three days looks the same to every model. Look at the queue first.
