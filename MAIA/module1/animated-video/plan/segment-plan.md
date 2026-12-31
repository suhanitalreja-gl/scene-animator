# Segment plan: Foundations and Prompting for Agents

> Module-level plan. The segment blocks live in `segment_plans/segment{M}.md`; this file never holds them.

Profile: `maia`. Unit folder: `MAIA/module2`, Week 1. Inputs: `MAIA/module2/module-inputs.md` (written by hand; the profile has no master sheet). Briefs read: `research-brief-claude`, `research-brief-gemini`, `research-brief-openai`, plus the seed `prompt-template-seed`. Reconciliation: `MAIA/module2/animated-video/plan/reconciliation.md`.

Audience: technical professionals who judge AI through a business lens; they know the industry well enough to decide which AI companies, products and projects deserve investment. They are a mixed cohort that builds agents for real work. It includes functional professionals in operations, finance, HR, sales and support who automate team workflows; developers, data analysts and data scientists; and technical leads, architects, technical PMs and delivery managers. All have used chat models. Most have not built an agent loop, written a harness or run an eval, and the functional professionals do not write code day to day.

The module is planned from the week's learning outcomes and conceptual topics, one segment per topic. Each segment defines its terms on screen before it uses them, builds the concept before the example, and gives every subtopic a scene. Every segment runs on the frame cover, agenda, content, summary. Length follows the content: agenda and summary scenes at most 60 seconds, content scenes up to about 190 words, at most nine content scenes per segment with the cover counted. Each scene is one visual idea, built in one to three phases.

Illustrative scenarios: narration introduces an illustrative example as a case to picture, never as a reported event. Named studies and vendor figures are told as fact.

## Learning outcomes

| LO | After this module, a learner can | Taught in segments |
|---|---|---|
| 1 | Explain how LLMs behave (context windows, reasoning effort, non-determinism, token cost), and use this to choose a model tier and effort level on accuracy, cost and speed | 1 |
| 2 | Understand how agents extend the core capabilities of LLMs, and what an agent really is: a model in a loop with tools and memory, as distinct from a chat or a fixed workflow | 2 |
| 3 | Trace one run of the agent loop in code: reason, call a tool, read the result, decide the next step, stop | 3 |
| 4 | Understand how tools let an agent act, and specify a tool by what it can read, do and remember, its inputs and outputs, how it fails, and a structured output that a script can check | 4 |
| 5 | Understand the difference between a task and a goal, and why task-oriented work suits a TCR (Task-Context-Result) prompt while goal-oriented agentic work needs GCS (Goal-Context-Success) | 5 |
| 6 | Write a GCS prompt for a piece of your own work, with a clear goal, constraints, sources, a definition of success, and a stopping condition or hand-back trigger, and keep it as a versioned file that records why each change was made | 6 (the pattern is defined in 5) |
| 7 | Identify examples from your own work where a goal-oriented prompt is enough, and where the work needs an agent in a simple harness with step, time and cost limits and checks on inputs and outputs | 7 (labelling is taught in 5) |
| 8 | Obtain your first understanding of how to evaluate an agent, using written success criteria and a test set of at least 20 cases built before adding features, but also recognise that the test set covers only part of the problem, and so learn how to catch and fix failures outside it (add context, raise effort, update the prompt or harness, or start a new conversation) | 8 |

Outcomes 6 and 7 ask learners to work on their own material, which happens in the deferred work. The videos teach what that rests on: the pattern built block by block, and the questions that sort work into a prompt or a harness.

## Topic coverage

| Topic (inputs' wording) | Subtopics | Segment, scenes |
|---|---|---|
| 1. How LLMs behave, and choosing a model | context windows; reasoning effort; non-determinism; token cost; capability against cost and speed; when a smaller model is enough | 1: 4; 5; 6 and 7; 8; 9; 10 |
| 2. What an agent is | a model in a loop with tools and memory; chat against fixed workflow against agent | 2: 3, 4 and 5; 6, 7 and 8 |
| 3. The agent loop in code | reason, call a tool, read the result, decide the next step, stop; the three ways a run ends | 3: 3 to 6; 7 to 9 |
| 4. Tools and structured outputs | tool definitions, input schemas and tool results; what happens when a tool fails; schemas the next step can check; handling malformed output | 4: 3, 4 and 5; 6; 7 and 9; 8 |
| 5. Task against goal | one-off prompts against long-running delegated work; TCR for tasks and GCS for goals; labelling your own work as one or the other | 5: 3 and 4; 5, 6 and 8; 7 |
| 6. Prompt engineering for agents | the GCS pattern; system prompts, instructions and examples; stopping conditions and hand-back triggers; prompts kept as versioned code | 6: 4 and 5; 3 and 6; 7; 8 and 9 |
| 7. A simple harness, and when you need one | where a prompt alone is enough; the tools an agent may use; limits on steps, time and cost; checks on inputs and outputs | 7: 4; 5; 6 and 9; 7, with all in code in 8 |
| 8. Evals and guardrails for this week | success criteria you can check in a few minutes; a first test set before features; saved runs (traces); what a test set cannot tell you; matching the fix to the failure | 8: 4; 5; 3 and 6; 7 and 8; 9 |

## Shape sheet

| Signal | Reading from the briefs |
|---|---|
| Framework cardinality | 1: four behaviours. 2: three parts and one test. 3: five moves, three endings plus one outside stop. 4: three parts of a tool, three ways to specify it. 5: two kinds of work, three blocks each. 6: three blocks. 7: three limits, two checks, one tool list. 8: five fixes |
| Terms to define | 1: large language model, token, context window, reasoning effort, non-determinism, model tier. 2: agent, loop, tool, memory, chat, fixed workflow. 3: run, step, stop reason, step limit. 4: tool definition, input schema, tool result, structured output. 5: task, goal, TCR, GCS, stopping condition, hand-back trigger. 6: system prompt, instruction, example, version note. 7: harness, input check, output check. 8: eval, test set, trace, guardrail |
| Chronology | None earns a timeline |
| Binaries | small and top tier; chat and fixed workflow; within a run and across runs; agent stops and limit stops it; blank and useful error; right shape and wrong amount; task and goal; prompt alone and harness; eval and guardrail |
| Worked example | One per segment, none reused. 1: a marketplace's product listings. 2: an IT team's system access requests. 3: a finance team's expense claims. 4: a logistics team's freight quotes. 5: a property team's repair requests. 6: a procurement team's supplier applications. 7: a sales team's discount requests. 8: a city's event permit applications. Together they mirror the Refund Decision Agent, the Leave Request Agent and the invoice case study in shape, and each differs from all three in function, policy, file and amounts |
| Tensions and costs | Cost carries scenes in 1 (history, tier), 2 (four times the tokens) and 7 (limits, $9 against $200) |
| Reversal (click candidate) | 1: 80 answers at temperature 0. 3: ended is not solved. 4: valid is not true. 5: a goal needs more said. 6: one line cost 3%. 8: what 18 of 20 shows. None in 2 and 7 |
| Experience (opening) | 1: one question, two answers. 2: asking against handing over. 3: cooking by tasting. 4: a badly filled form. 5: two notes on a desk. 6: a leave handover note. 7: a company card with a limit. 8: a driving test |
| Audience vocabulary ceiling | Taught then used: every term above, plus JSON and schema with a plain gloss. The industry's working vocabulary is used in every scene, glossed once at first use (the list per segment is in `register-revision.md`). Kept out: research-depth terms such as batch invariance, constrained decoding and pass@k, and SDK class names |

## Spine

Eight segments, one per conceptual topic, in the inputs' order. Every segment: cover, agenda, content, summary.

| # | Title | Job | LOs | Scenes | Est. minutes |
|---|---|---|---|---|---|
| 1 | How Models Behave | decision <- topic 1: four behaviours, the temperature 0 experiment, December 2026 prices | 1 | 11 | 9.6 |
| 2 | What an Agent Is | definition <- topic 2: the parts of an agent and the test of who picks the next step | 2 | 9 | 8.1 |
| 3 | The Agent Loop | process walkthrough <- topic 3: twelve lines of code, one traced claim, how runs end | 3 | 10 | 9.1 |
| 4 | Tools and Checkable Output | mechanism <- topic 4: the job card for a tool, useful errors, a record a script can check | 4 | 10 | 9.1 |
| 5 | Task or Goal | framework <- topic 5: the seed's one question, TCR and GCS | 5 | 9 | 8.1 |
| 6 | Prompts for Agents | worked example <- topic 6: one GCS prompt built and versioned | 6 | 10 | 9.1 |
| 7 | A Simple Harness | decision and mechanism <- topic 7: when a prompt is enough, then the limits and checks | 7 | 10 | 9.1 |
| 8 | Testing an Agent | first eval and synthesis <- topic 8: criteria, twenty cases, traces, the matching fix | 8 | 12 | 10.2 |

Total: 81 scenes, about 72 minutes of narration at 170 words a minute, planned at about 165 words a content scene. The cap is 12 minutes a segment.

## Segment plans

One file per segment in `segment_plans/`. A segment's worker reads its file and nothing else from this plan.

| # | Segment plan | Scenes, estimated length |
|---|---|---|
| 1 | [How Models Behave](segment_plans/segment1.md) | 11 scenes, 9.6 min |
| 2 | [What an Agent Is](segment_plans/segment2.md) | 9 scenes, 8.1 min |
| 3 | [The Agent Loop](segment_plans/segment3.md) | 10 scenes, 9.1 min |
| 4 | [Tools and Checkable Output](segment_plans/segment4.md) | 10 scenes, 9.1 min |
| 5 | [Task or Goal](segment_plans/segment5.md) | 9 scenes, 8.1 min |
| 6 | [Prompts for Agents](segment_plans/segment6.md) | 10 scenes, 9.1 min |
| 7 | [A Simple Harness](segment_plans/segment7.md) | 10 scenes, 9.1 min |
| 8 | [Testing an Agent](segment_plans/segment8.md) | 12 scenes, 10.2 min |

## Deferred

- Hands-on exercises: Refund Decision Agent; Harness Stress Test
- Mentored Learning Session (MLS) Case Studies: Choosing the Model for an Invoice Query Agent
- Take-home: Leave Request Agent
- Seed passages that are learner exercises: "I have written the goal or task and the context" (the success criteria planner) and "I have a piece of knowledge work" (the prompt planner)
- Set-up of VS Code, Claude Code or Codex, and the Python starter repository. The inputs list them as tools and no topic teaches them. The repository was not supplied to any brief

None of these gets a scene or narration.

## Module close (final segment only)

- Big idea, stated once: An agent is a model we give a goal, tools and limits, and our job is to say what done looks like and check that it got there.
- After this module, a functional professional can, in their team's workflow: label a piece of work as a task or a goal, and write the prompt that fits it, stop and hand-back included.
- After this module, a developer, analyst or data scientist can, in code: read and trace an agent loop, define a tool, and check its output before the next step uses it.
- After this module, a technical lead or delivery manager can decide: which model tier to pay for, whether the work needs a harness, and what the first twenty cases should cover.
- Landing line: Pick one small job this week and write down how you would know it was done. If that takes longer than doing the job, you have found the part worth writing.

## Decisions for the person approving this plan

1. **Unit number.** The folder is `module2` and the inputs say Week 1. The plan follows the inputs. Nothing on screen or in narration states a week number.
2. **How a run ends.** The inputs name three ways. Both briefs with sources add a fourth, the stop imposed by a limit or an error. "The Agent Loop" teaches the three as the endings an agent chooses, then the outside stop in its own scene.
3. **What TCR stands for.** The inputs say Task-Context-Result; the seed template calls its third block Success Criteria for tasks and goals alike. The plan uses the inputs' wording and teaches Result as the exact output with its checks.
4. **Prices on screen.** "How Models Behave" shows a monthly bill worked out from December 2026 list prices. It dates quickly; the alternative is to show only the ratio of 80 to 1.

## Checks run before presenting this plan

Checked by script: all 250 cited passages were found in the brief or seed they name; labels and list items are within length; every segment is within nine content scenes with the cover counted; no dashes. The rest was checked by reading.

- [x] every conceptual topic has a segment, in the inputs' order, and no segment carries two topics
- [x] every subtopic has a scene; every learning outcome has a segment
- [x] every segment has a cover, an agenda as scene 2, at most nine content scenes including the cover, and a summary
- [x] every agenda's definitions item names its terms
- [x] every content scene names one visual idea and its labels, each one to four words
- [x] no scene breaks a rule in the profile's `writing.md`
- [x] segment 1 scene 1 names an experience; segment 1 carries the module objectives scene
- [x] every segment has its own file in `segment_plans/`, complete for that segment alone
- [x] every scene names a brief passage by its first words (agenda, objectives, summary and close excepted)
- [x] one `landing`, on the module's last scene
- [x] every MONITOR claim on a scene is marked in its segment plan
- [x] each segment is within the 12-minute cap by the runtime arithmetic
- [x] every deferred item is listed under "Deferred"; no scene and no narration carries one
