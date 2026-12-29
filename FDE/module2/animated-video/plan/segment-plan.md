# Segment plan: Context and Process Mapping

> Module-level plan. The scene tables live in `segment_plans/segment{M}.md`.

Profile: `FDE`. Unit folder: `FDE/module2`, Week 2. Inputs: `FDE/module2/module-inputs.md`, copied word for word from `research/deep-research-prompt.md` with the program owner's agreement. Briefs read: `research-brief-chatgpt.md`, `research-brief-claude.md`, `research-brief-gemini.md`. Reconciliation: `reconciliation.md`.
Audience: Working engineers and technical professionals who already write code and are moving into client-facing AI delivery. Comfortable with Python, APIs and the command line; new to discovering a client's real problem, agreeing how success is measured, and running a solution through to handover.

One segment per conceptual topic, in the inputs' order. Every segment runs cover, agenda, content, summary, with at most 9 content scenes. Concepts and their reasons come before examples. Length follows the content: about 150 words a minute, under a cap of 12 minutes.

All eight worked examples and their figures are illustrative and are told as cases to consider. Named studies are told as fact, with owner and date.

## Decisions at this gate

1. **Claims intake is not a worked example.** It is the deferred exercise, so no video describes XYZ Insurer. "Summarizing a claim against a checklist" appears once, in "Work That Fits Skills", because topic 7.3 names it.
2. **Four statements in the topics are taught with a correction** the evidence requires: a Skill's own checks need a script or a person (4.4); limits on reading and sending need runtime enforcement (5.4); a missing reviewer, more than volume, rules out a Skill (7.4); "most FDE work" becomes "usually", since nobody has measured it (8.1).
3. **Week and stage numbers stay out of the narration**, as the program's writing rules require. Topic 1.1 and 6.1 teach the carried-over ideas without naming Week 1.

Status: approved by the program owner on 29 December 2026, with decisions 1 and 2 confirmed. Transcripts are next.

## Learning outcomes

| LO | After this module, a learner can | Taught in segments |
|---|---|---|
| 1 | Understand the limitations of one-off GCS prompting: real client work needs an agent to execute a series of goals and tasks rather than just a few, and ad-hoc prompting does not scale across runs, people and cases | 1 |
| 2 | Understand how a reusable prompt file turns a good GCS prompt into a repeatable process, and why the Markdown (.md) file format matters: it is readable by both people and LLMs, and easy to version and share | 2 |
| 3 | Understand what a Skill really is - a folder with a SKILL.md file, plus optional reference files, examples and scripts, that an agent loads when the task calls for it - and how it extends a reusable prompt file | 3 |
| 4 | Understand how to curate the context an agent needs (instructions, files, examples, and what to exclude), and package expert know-how into a reusable Skill | 4 |
| 5 | Understand how to version and publish a Skill in Git, with instructions clear enough for a teammate to use it without your help, and with limits on what it can read and send | 5 |
| 6 | Understand how evaluating a Skill differs from evaluating a single prompt (does it load when it should, does it follow the required steps, does it hold up across different cases and users), using a 10-case rubric test set, but also recognize that you cannot yet see how others use a shared Skill, and so the rubric is only an indicator of how it performs in real use | 6 |
| 7 | Identify business processes that an LLM can execute one-shot (in a single run, from input to finished output) and understand why these map well to Skills, weighing build vs buy and the cost per task against doing the work by hand | 7 |
| 8 | Understand how to map a business process as it runs today (steps, hand-offs, waiting time, manual checks, data sources), and how a baseline and target KPI turn a vague problem into a measurable one | 8 |

Publishing a Skill, running the ten cases and mapping a real process are done in practice; the videos teach the concepts those tasks rest on.

## Topic coverage

| Topic (inputs' wording) | Subtopics | Segment, scenes |
|---|---|---|
| 1. The Limits of One-Off GCS Prompting | Where Week 1 left off; From a few goals to a series; Why ad-hoc prompting doesn't scale; What a reusable process needs | 1: 1.1 in 4; 1.2 in 5, 6; 1.3 in 7; 1.4 in 9 |
| 2. Reusable Prompt Files and Markdown | The reusable prompt file; What stays fixed and what changes; Why Markdown (.md); Markdown basics for prompt files; Where a single prompt file falls short | 2: 2.1 in 3; 2.2 in 4; 2.3 in 5; 2.4 in 6; 2.5 in 8 |
| 3. What a Skill Really Is | The definition; Anatomy of a SKILL.md; Supporting files; How a Skill loads; Extending the Week 1 decision framework | 3: 3.1 in 3; 3.2 in 4; 3.3 in 5; 3.4 in 6, 7; 3.5 in 9 |
| 4. Curating Context and Packaging Expert Know-How | The parts of good context; What to exclude; Making tacit knowledge explicit; From GCS to Skill; When packaging creates value; Know-how, not a script | 4: 4.1 in 3; 4.2 in 4; 4.3 in 5, 6; 4.4 in 7; 4.5 in 9; 4.6 in 10 |
| 5. Versioning, Publishing and Sharing Skills | Versioning a Skill in Git; Writing for a teammate; Ownership; Sharing safely | 5: 5.1 in 3; 5.2 in 4; 5.3 in 5; 5.4 in 7, 8 |
| 6. Evaluating Skills | What carries over from Week 1; What is different; The 10-case rubric test set; Scoring with a rubric; Tracing a failure to its fix; The limits of Stage 1 | 6: 6.1 in 3; 6.2 in 4; 6.3 in 5; 6.4 in 6; 6.5 in 8; 6.6 in 9 |
| 7. Business Processes That Map Well to Skills | What one-shot execution means; Signs of a good fit; Examples; Signs of a poor fit; Build vs. buy, and cost per task | 7: 7.1 in 3; 7.2 in 4; 7.3 in 5; 7.4 in 6; 7.5 in 7, 8 |
| 8. Process Mapping, Baselines and Target KPIs | The process redesign lens; The current-state process map; Finding where a Skill fits; Baselines; From vague to measurable; The problem statement | 8: 8.1 in 3; 8.2 in 4; 8.3 in 5; 8.4 in 6; 8.5 in 8; 8.6 in 9 |

## Shape sheet

| Signal | Reading from the briefs |
|---|---|
| Framework cardinality | 1: three fixed parts. 2: two (standing, run-time). 3: three loading stages, four approaches. 4: three parts of context, four exclusions. 5: four README items. 6: three case kinds. 7: four signs of fit, three of poor fit. 8: five steps, three measures. |
| Terms to define | 1: one-off prompt, reusable process (GCS is named as Goal, Context, Success, with no reteaching). 2: prompt file, standing instructions, run-time input. 3: Skill, description, progressive disclosure; covenant in one clause. 4: context curation, tacit knowledge, escalate (one clause). 5: release tag, Skill owner, enforced limit, sandbox (one clause). 6: rubric, should-not-load case; gold test set, precision and recall used as standard terms. 7: one-shot execution, build versus buy (one clause). 8: current state, hand-off, lead time, touch time, waiting time, baseline, target KPI, problem statement, sign-off. |
| Chronology | None earned. The Skill format's history is one sentence. |
| Binaries | Standing and run-time; written rule and enforced limit; with and without the Skill; build and buy; work and waiting. |
| Worked example | 1: telecoms, network alarms, incident triage. 2: retail, supplier product rows, catalogue clean-up. 3: banking, loan certificates, covenant check. 4: software support, tickets, escalation rules. 5: healthcare, discharge summaries, completeness audit. 6: logistics, commercial invoices, customs codes. 7: legal, supplier contracts, clause review. 8: power and energy, connection requests, CRM log. |
| Tensions and costs | Cost per task has two scenes in segment 7; token cost has one in segment 3. |
| Reversal (click candidate) | One per segment; reconciliation, section 6. |
| Experience (opening) | 1: a prompt that passed its test gives a different answer when a colleague types their own version. 2: a prompt that works lives in one person's chat history, and nobody can say which version is in use. 3: a prompt file has outgrown itself: rules, reference tables and a calculation compete for one page. 4: a shared drive is copied into a Skill and the answers get worse. 5: a Skill sent as a zip file is edited by three colleagues, and one copy starts missing a check. 6: a Skill gives a perfect answer in the demo and never loads for a colleague. 7: a client lists twelve processes to automate, and only some suit a single run. 8: a client says a process is slow because reading takes too long, and nobody has measured it. |
| Audience vocabulary ceiling | Used freely: Git, diff, YAML, token, context window, temperature, precision, recall. Taught first: hand-off, lead time, touch time, baseline, target KPI, problem statement, sign-off, tacit knowledge. Kept out: cycle time, BPMN, SIPOC, process cycle efficiency, confidence-interval method names. |

## Spine

| # | Title | Job | LOs | Scenes | Est. minutes |
|---|---|---|---|---|---|
| 1 | Beyond the Single Prompt | Show why a tested prompt solves one case, and what must stay the same for a process to repeat <- topic 1 | 1 | 10 | 9.5 |
| 2 | Prompts as Files | Turn a good prompt into a file that people can run, review and improve <- topic 2 | 2 | 9 | 8.5 |
| 3 | Inside a Skill | Explain what a Skill contains, how it loads, and when to choose one <- topic 3 | 3 | 10 | 9.5 |
| 4 | Writing Down Know-How | Choose what goes into a Skill and turn unwritten expert judgment into rules <- topic 4 | 4 | 11 | 10.5 |
| 5 | Sharing Skills Safely | Version, document, own and limit a Skill that other people depend on <- topic 5 | 5 | 9 | 9.5 |
| 6 | Ten Cases, One Skill | Test whether a Skill loads, follows its steps and holds up, and read the score honestly <- topic 6 | 6 | 10 | 9.5 |
| 7 | Work That Fits Skills | Recognise a process that suits a Skill and work out whether it pays <- topic 7 | 7 | 10 | 9.5 |
| 8 | Measure Before You Build | Map a process as it runs today, measure it, and agree a target before building <- topic 8 | 8 | 12 | 11 |

Total: 81 scenes, about 77.5 minutes of narration, before intros and outros.

## Segment plans

| # | Segment plan | Scenes, estimated length |
|---|---|---|
| 1 | [Beyond the Single Prompt](segment_plans/segment1.md) | 10 scenes, 9.5 min |
| 2 | [Prompts as Files](segment_plans/segment2.md) | 9 scenes, 8.5 min |
| 3 | [Inside a Skill](segment_plans/segment3.md) | 10 scenes, 9.5 min |
| 4 | [Writing Down Know-How](segment_plans/segment4.md) | 11 scenes, 10.5 min |
| 5 | [Sharing Skills Safely](segment_plans/segment5.md) | 9 scenes, 9.5 min |
| 6 | [Ten Cases, One Skill](segment_plans/segment6.md) | 10 scenes, 9.5 min |
| 7 | [Work That Fits Skills](segment_plans/segment7.md) | 10 scenes, 9.5 min |
| 8 | [Measure Before You Build](segment_plans/segment8.md) | 12 scenes, 11 min |

## Deferred

Hands-on exercises: "Claims Intake Process Mapping for XYZ Insurer", in full. Mentored Learning Session (MLS) Case Studies: none supplied. Also deferred: every brief passage about the exercise, such as "Hands-on lab context (Claims Intake Process Mapping" and "During the mentored session, students conducted", and every worked example set at XYZ Insurer.

## Module close (final segment only)

- Big idea, stated once: Know-how becomes reliable when it is written down, tested and limited, and it earns its place only when the process around it has been measured.
- After this module, a developer or software engineer moving into client-facing work can turn an expert's unwritten judgment into a Skill that a teammate can run.
- After this module, a data, ML or cloud engineer adding agentic AI to their stack can test whether a Skill loads and holds up, and enforce its limits in the runtime.
- After this module, a solution architect or technical consultant who still codes can map a process, measure its waiting time, and agree a target before anything is built.
- Landing line: A request that sits in a queue for three days looks the same to every model. Look at the queue first.

## Checks run before presenting this plan

- [x] every conceptual topic has a segment, in the inputs' order, and no segment carries two topics
- [x] every subtopic has a scene; every learning outcome has a segment (checked by script)
- [x] every segment has a cover, an agenda as scene 2, at most 9 content scenes including the cover, and a summary (checked by script)
- [x] every agenda's definitions item names its core terms; any further term is defined in the scene that first uses it
- [x] every content scene names one visual idea and labels of one to four words (checked by script)
- [x] no scene breaks a rule in the profile's `writing.md`
- [x] segment 1 opens on an experience and carries the module objectives scene
- [x] every segment has its own file, complete for that segment alone
- [x] every cited passage was found in its brief (checked by script)
- [x] one `landing`, on the module's last scene
- [x] every MONITOR claim on a scene is marked
- [x] each segment is under the 12-minute cap by estimate; segments 4 and 8 pass the advised 10 minutes
- [x] every deferred item is listed; no scene carries one
