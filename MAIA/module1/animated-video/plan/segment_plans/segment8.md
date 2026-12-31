# Segment 8: Testing an Agent

> Complete for this segment's worker. The module-level plan is `../segment-plan.md`; do not read it for this segment.

Module: Foundations and Prompting for Agents. Profile `maia`. Estimated length: 12 scenes, about 10.2 minutes (1730 words).

Previous segment: A Simple Harness. It closes on: limits contain a bad run, and a test tells us how often one happens.
Next segment: none: this is the final segment, so it carries the module close and the landing.
Refer to other segments by content or title, never by number.

## Learning outcomes this segment serves

| LO | After this module, a learner can |
|---|---|
| 8 | Obtain your first understanding of how to evaluate an agent, using written success criteria and a test set of at least 20 cases built before adding features, but also recognise that the test set covers only part of the problem, and so learn how to catch and fix failures outside it (add context, raise effort, update the prompt or harness, or start a new conversation) |

## Topic and coverage

| Topic (inputs' wording) | Subtopics | This segment's scenes |
|---|---|---|
| Evals and guardrails for this week | success criteria you can check in a few minutes; a first test set before features; saved runs (traces); what a test set cannot tell you; matching the fix to the failure | success criteria you can check in a few minutes: scene 4; a first test set before features: 5; saved runs (traces): 6; what a test set cannot tell you: 7 and 8; matching the fix to the failure: 9; guardrails: 8 |

## Terms this segment defines

eval, test set, trace (scene 3); guardrail (8).

## The experience it opens on

A driving test: a set route, written marks, and an examiner who does not take your word for it.

## The segment

LOs: 8. Topic 8, all subtopics. Job: build a first test of an agent, read what it can and cannot show, and pick the fix that matches the failure. Opens on: the driving test. Closes on: add the next surprise to the set as case twenty-one. The module close and the landing follow. Folded in: run each case more than once (scene 5); grade the result in the records, never the agent's word (scene 4); write a small set first, then learn from failures (scene 5); privacy of saved runs (scene 6). Worked example: the event permit agent and its twenty applications (scenes 4 to 9).

| Scene | Beat | Content signal | Kind | The one visual idea: what moves, what the learner sees | Labels | Narration draws from (brief, first words of passage) | Provenance |
|---|---|---|---|---|---|---|---|
| 1 | experience | a driving test | `cover` | A learner drives a set route while an examiner marks a card, and the quiet road beyond the route stays untested. | Set route; Mark card | claude "This section supports LO8" | one brief; everyday frame |
| 2 | agenda | segment agenda | `agenda` (5) | numbered chips appear as each item is spoken; the definitions item lists its terms as pills | Define eval, test set and trace; Write criteria that take minutes to check; Build twenty cases before the first feature; Read what the score leaves out; Match the fix to the failure | this plan | none |
| 3 | teaching | terms: eval, test set, trace | `definition` | A tray of permit applications feeds the agent, each run leaves a printed record, and a mark lands on each one. | Eval; Test set; Trace | claude "Anthropic's vocabulary is worth teaching"; gemini "Because LLMs are non-deterministic and agents"; openai "Evaluating an agent means defining" | all briefs |
| 4 | mechanism | criteria checked in minutes | `comparison` | A fuzzy criterion splits two reviewers; a yes-or-no criterion checked against the expected output settles in seconds. | Handles applications well; Decision matches the file | seed "Keep every check under a minute"; claude "Anthropic's vocabulary is worth teaching"; gemini "Mechanically, effective agent evaluation" | seed, claude and gemini; the few minutes are a course convention |
| 5 | mechanism, worked example | twenty cases before features | `process` | Twenty applications sort themselves into five trays, from routine approvals to applications that argue with the policy. | 8 routine; 5 outside policy; 3 missing data; 2 above limit; 2 argue back | claude "**Support (constructed).** A refund agent. Criteria", "The figure of 20 is a sensible start", "Building the set before adding features"; gemini "Strong empirical evidence supports both" | claude and gemini; 20 is partly supported |
| 6 | mechanism | reading a trace | `excerpt` | The saved run for one failed application; callouts light the look-up, the missing policy check and the wrong decision. | Look-up; Skipped check; Wrong decision | claude "Anthropic's vocabulary is worth teaching", "After a run, read the failures"; openai "Evaluating an agent means defining" | all briefs |
| 7 | click | what 18 out of 20 shows | `number` | A score of 18 out of 20 settles on a scale, then widens into a band from 70 to 97 percent. | 18 of 20; 70% to 97% | claude "The figure of 20 is a sensible start" | one brief; recalculated for this plan |
| 8 | mechanism | an eval and a guardrail | `comparison` | On one card twenty finished runs are marked at a desk; on the other a gate stops a live application that no test covered. | Eval, before release; Guardrail, during work | claude "This section supports LO8", "A test set covers what you thought of" | claude; coverage limits in all briefs |
| 9 | mechanism | match the fix to the failure | `process` | Five failures arrive in turn, and each takes a different path to its own fix. | Add context; Raise effort; Update the prompt; Update the harness; Start fresh | claude "After a run, read the failures", "\| Builds the wrong thing"; gemini "Failure Observed in Traces"; seed "The diagnostic at the bottom saves" | claude, gemini and seed |
| 10 | summary | recap | `summary` (5) | the points build one per line, then all stay lit | Write criteria that pass or fail; Twenty cases before features; Read the saved runs; A score is a range; Match the fix to the failure | scenes 3 to 9 | none |
| 11 | module close | one takeaway per reader | `close` (3) | three columns build, one for each reader | Functional professional; Developer or analyst; Technical lead | the module close below | none |
| 12 | landing | one small observation | `landing` | The landing sentence builds clause by clause and holds. | none | claude "A test set covers what you thought of" | none |

MONITOR flags: none on prices or products. The band in scene 7 is a calculation (Wilson 95% interval) and carries its method in the caption.
Pronunciations: Eval is said ee-val.

The band in scene 7: 18 of 20 gives 69.9% to 97.2%, spoken as about seventy to ninety-seven percent. A fault in one application out of a hundred has an 18% chance of appearing in twenty random cases; use it as the second fact if the scene has room.

Fixes for scene 9, with the failure each one answers: a fact was missing, add context; an easy-to-miss detail was skipped, raise effort; the instruction was unclear, update the prompt; a rule that must always hold was broken, update the harness; the same mistake survived two corrections, start a new conversation.

The picture follows the voice: when the narration moves to a new example or claim, the scene shows that one.

## The worked example, shared facts

This segment has its own illustrative case, used by no other segment, introduced as a case to consider and never as a reported event. Use these facts exactly as written:

- A city permits office handles 1,000 event applications a month.
- The policy: events up to six hours; a traffic plan for any road closure; any event above 500 guests goes to a person.
- Application 41: park concert, 80 guests, four hours. Within policy, so approve.
- Application 53: street market that closes a road, no traffic plan. Outside policy, so refuse. The agent wrongly approves it.
- Application 62: music festival, 800 guests. Above 500, so hand back to a person.
- A live application that gives its attendance as "several hundred" goes to a person.
- The agent looks up an application with `get_application` and checks it with `check_policy`.

It mirrors the Refund Decision Agent (a policy, a look-up tool, three possible decisions), the Leave Request Agent (a limit that sends a case to a person) and the invoice case study (a cost and model choice). It differs from each in function, policy, file, names and amounts, and the narration never mentions them.

## Deferred: no scene, no narration

- Hands-on exercises: Refund Decision Agent; Harness Stress Test
- Mentored Learning Session (MLS) Case Studies: Choosing the Model for an Invoice Query Agent
- Take-home: Leave Request Agent

## Module close (final segment only)

- Big idea, stated once: An agent is a model we give a goal, tools and limits, and our job is to say what done looks like and check that it got there.
- After this module, a functional professional can, in their team's workflow: label a piece of work as a task or a goal, and write the prompt that fits it, stop and hand-back included.
- After this module, a developer, analyst or data scientist can, in code: read and trace an agent loop, define a tool, and check its output before the next step uses it.
- After this module, a technical lead or delivery manager can decide: which model tier to pay for, whether the work needs a harness, and what the first twenty cases should cover.
- Landing line: Pick one small job this week and write down how you would know it was done. If that takes longer than doing the job, you have found the part worth writing.
