# Segment 7: Work That Fits Skills

Module: Context and Process Mapping. This file holds everything the segment's worker needs. The module-level plan is `../segment-plan.md`; do not read it for this segment.

Previous segment: Ten Cases, One Skill. It closes on: write the two cases where your Skill should stay silent before the eight where it should work.
Next segment: Measure Before You Build. It opens on: a client says a process is slow because reading takes too long, and nobody has measured it.
Refer to other segments by content or title, never by number. In narration, titles and taglines say "video", never "segment", and never mention weeks or stages.

## Learning outcome this segment serves

| LO | After this module, a learner can |
|---|---|
| 7 | Identify business processes that an LLM can execute one-shot (in a single run, from input to finished output) and understand why these map well to Skills, weighing build vs buy and the cost per task against doing the work by hand |

## Topic and coverage

Topic 7, Business Processes That Map Well to Skills. Subtopics in the inputs' wording (week and stage numbers are for the plan only):

- 7.1 What one-shot execution means: one run takes the input to a finished output, with no mid-way approvals or waiting on other systems (not the same as one-shot prompting, which means giving one example)
- 7.2 Signs of a good fit: clear inputs and outputs, known steps, expert judgment that can be written down, and a person who reviews the result
- 7.3 Examples: summarizing a claim against a checklist, reviewing a contract against a standard, preparing a first-draft proposal
- 7.4 Signs of a poor fit: high volume with no one reviewing, fixed steps that must run the same way every time, or many systems involved, which is where Week 3's deterministic workflows begin
- 7.5 Build vs. buy, and cost per task: when an off-the-shelf product is enough, and what a Skill run costs compared with doing the task by hand

| Subtopic | Scene |
|---|---|
| 7.1 | 3 |
| 7.2 | 4 |
| 7.3 | 5 |
| 7.4 | 6 |
| 7.5 | 7, 8 |

## Terms this segment defines

one-shot execution, build versus buy (one clause).

## The experience it opens on

A client lists twelve processes to automate, and only some suit a single run.

## The segment

- Job: recognise a process that suits a Skill and work out whether it pays.
- Closes on: time the review of one draft before you price anything else, then the hand-off.
- Folded in: model calls inside one run (scene 3); keeping rules and test cases in-house when buying (scene 7).
- Worked example (`example`): an in-house legal team. A Skill reviews supplier contracts against a 25-clause standard; 150 a month, 40 minutes each by hand, 12 minutes to review a draft. Illustrative.
- Examples other segments use, not to be reused: telecoms, network alarms, incident triage; retail, supplier product rows, catalogue clean-up; banking, loan certificates, covenant check; software support, tickets, escalation rules; healthcare, discharge summaries, completeness audit; logistics, commercial invoices, customs codes; power and energy, connection requests, CRM log; claims intake at XYZ Insurer.
- Reason for reusing one (`example_reuse`): none.
- When the narration names a different example (a subtopic's own cases), the picture changes with it.

| Scene | Beat | Content signal | Kind | The one visual idea | Labels | Narration draws from | Provenance |
|---|---|---|---|---|---|---|---|
| 1 | experience | twelve candidates | `cover` | Twelve process cards arrive from a client and only a few settle into the single-run slot. | Twelve processes; Which ones fit? | claude, "Skills suit repeated judgment tasks" | one brief |
| 2 | agenda | agenda | `agenda` (5) | Numbered chips appear as each item is spoken; the definitions item shows its terms as pills. | Define one-shot execution; Check four signs of a good fit; Compare claims, contracts and proposals; Spot three signs of a poor fit; Work out the cost per task | this plan | none |
| 3 | teaching | 7.1 | `comparison` | One side shows a prompt with a single example inside; the other shows an input running through to a finished output with no pause. | One-shot prompting; One-shot execution; One example; One run | gemini, "cleanly separate three similar-sounding terms"; claude, "One-shot execution" means no mid-run" | two briefs |
| 4 | mechanism | 7.2 | `process` | A contract passes four signs in turn and each lights as it is met. | Clear input and output; Known steps; Judgment written down; A person reviews | gemini, "start with high-frequency, playbook-driven"; claude, "Skills suit repeated judgment tasks where" | two briefs |
| 5 | mechanism | 7.3 | `process` | Three inputs each travel through one run to a draft and a named reviewer; the picture changes with each example. | Claim and checklist; Contract and standard; First-draft proposal; Reviewer | gemini, "One uninterrupted Skill run extracts"; claude, "One-shot candidate: "summarise against" | two briefs, illustrative |
| 6 | mechanism | 7.4 | `comparison` | Three processes are turned away from the Skill and handed to a fixed workflow. | No reviewer; Identical every time; Many systems | gemini, "The real disqualifier is unverified"; claude, "The main risk is the missing review" | two briefs |
| 7 | mechanism | 7.5, build or buy | `comparison` | A standard need goes to a ready product; a need full of the client's own rules goes to a Skill. | Buy: standard need; Build: own rules | gemini, "Practitioner analysis favors a hybrid boundary" | one brief |
| 8 | mechanism | 7.5, cost per task | `comparison` | Two cost stacks on one scale: 40 dollars by hand, 19 with the Skill, where the model is a sliver. | 40 dollars; 19 dollars; Review 12; Build and upkeep 7; Model nine cents | claude, "Token cost per run"; gemini, "Accurate unit economics measure total cost" | two briefs, arithmetic ours, MONITOR |
| 9 | click | review time decides | `number` | The review bar grows minute by minute until the two stacks meet at about 33 minutes. | 33 minutes; Saving gone | claude, "Review time and volume, not tokens"; gemini, "human review cancels the entire saving" | two briefs, arithmetic ours |
| 10 | summary, landing (beat) | recap | `summary` (5) | The points build one per line beside a small anchor from the running example, then all stay lit. | One run, no pauses; Four signs of fit; A reviewer is required; Buy standard, build specific; Review time sets the saving | this plan | none |

MONITOR flags: model price behind the nine-cent run (scene 8).
Pronunciations: none.
Every made-up figure in the worked example is introduced as a case to consider, never as a reported result. Contradictions and the sides taken are in `../reconciliation.md`, section 4.

## Deferred: no scene, no narration

Hands-on exercises: "Claims Intake Process Mapping for XYZ Insurer", in full. Mentored Learning Session (MLS) Case Studies: none supplied. Also deferred: every brief passage about the exercise, such as "Hands-on lab context (Claims Intake Process Mapping" and "During the mentored session, students conducted", and every worked example set at XYZ Insurer.
