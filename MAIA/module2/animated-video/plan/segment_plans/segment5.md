# Segment 5: Task or Goal

> Complete for this segment's worker. The module-level plan is `../segment-plan.md`; do not read it for this segment.

Module: Foundations and Prompting for Agents. Profile `maia`. Estimated length: 9 scenes, about 8.1 minutes (1375 words).

Previous segment: Tools and Checkable Output. It closes on: the tools are ready, so what we ask for comes next.
Next segment: Prompts for Agents. It opens on a handover note left for someone covering your job.
Refer to other segments by content or title, never by number.

## Learning outcomes this segment serves

| LO | After this module, a learner can |
|---|---|
| 5 | Understand the difference between a task and a goal, and why task-oriented work suits a TCR (Task-Context-Result) prompt while goal-oriented agentic work needs GCS (Goal-Context-Success) |

## Topic and coverage

| Topic (inputs' wording) | Subtopics | This segment's scenes |
|---|---|---|
| Task against goal | one-off prompts against long-running delegated work; TCR for tasks and GCS for goals; labelling your own work as one or the other | one-off prompts against long-running delegated work: scenes 3 and 4; TCR for tasks and GCS for goals: scenes 5 and 6; labelling your own work: scene 7 |

## Terms this segment defines

task, goal (scene 3); TCR (5); GCS, stopping condition, hand-back trigger (6).

## The experience it opens on

Two notes left for a colleague: one says print this file, the other says get the team ready for Monday.

## The segment

LOs: 5. Topic 5, all subtopics. Job: separate a task from a goal, match each to its prompt pattern, and give the learner one question for labelling their own work. Opens on: two notes left on a desk. Closes on: label three things on this week's list before writing any prompt. Hand-off: a goal needs a careful note, and writing one comes next. Folded in: the line between the two is a spectrum (scene 7); a vague wish is no goal (scene 8). Worked example: the expense claims: one table as a task, the month's claims as a goal (scenes 3 to 6).

| Scene | Beat | Content signal | Kind | The one visual idea: what moves, what the learner sees | Labels | Narration draws from (brief, first words of passage) | Provenance |
|---|---|---|---|---|---|---|---|
| 1 | experience | two notes | `cover` | Two notes land on a desk; the reader acts on the first at once and stops to think over the second. | Print this; Get us ready | seed "The first block is named"; claude "A task says what to produce" | all briefs |
| 2 | agenda | segment agenda | `agenda` (4) | numbered chips appear as each item is spoken; the definitions item lists its terms as pills | Define task and goal; Compare watched work with delegated work; Build a TCR prompt and a GCS prompt; Label work with one question | this plan | none |
| 3 | teaching | terms: task, goal | `comparison` | On one card a claims list becomes a table by a known route; on the other a month of claims must reach a finished state by a route nobody has drawn. | Task; Goal; Known steps; Open route | seed "A task is a bounded piece of work", "A goal is an outcome you want"; claude "A task says what to produce" | all briefs and seed |
| 4 | mechanism | one-off against delegated | `process` | A short job runs under a person's eye and ends; a long one runs on past the point where the person has left the room. | Watched; Unwatched; Who checks | claude "Someone writes the outcome", "The closest published pattern"; gemini "Mechanically, the framing dictates" | claude and gemini |
| 5 | mechanism, worked example | TCR for a task | `excerpt` | A three-block prompt for one table of claims; callouts light Task, Context and Result. | Task; Context; Result | seed "When you write a task, state the output"; claude "**Finance (constructed).** As TCR" | seed and the inputs; not supported outside the course |
| 6 | mechanism, worked example | GCS for a goal | `excerpt` | A three-block prompt for the month's claims; callouts light Goal, the stop, the hand-back, Context and Success. | Goal; Stop; Hand back; Context; Success | seed "A goal prompt needs two additions", "What the AI should accomplish"; claude "The closest published pattern" | seed and the inputs; not supported outside the course |
| 7 | mechanism | labelling your own work | `process` | Everyday jobs arrive one at a time at a signpost with a single question and turn off to one side or the other. | Can I write steps?; Task; Goal | seed "Ask one question: could I write the steps", "The line is not sharp" | seed |
| 8 | click | a goal needs more said | `number` | A ring of requirements nobody wrote down fills to only 41 percent. | Unstated requirements; 41% met | claude "Research does show the cost of leaving", "'Give a goal' is often"; gemini "This framework breaks down when teams confuse" | the figure: one brief; older models; MONITOR |
| 9 | summary, landing (beat) | recap | `summary` (4) | the points build one per line, then all stay lit | A task has known steps; A goal has an open route; TCR for tasks, GCS for goals; Say what nobody would guess | scenes 3 to 8 | none |

MONITOR flags: 41.1% of unstated requirements met, 2025, older models and single prompts (scene 8).
Pronunciations: TCR and GCS are said as letters.

Expand TCR as Task, Context, Result and GCS as Goal, Context, Success at first use. In the GCS prompt the stop and the hand-back sit in the Goal block and return as a check under Success, as in the seed template.

The picture follows the voice: when the narration moves to a new example or claim, the scene shows that one.

## The worked example, shared facts

The module shares one illustrative case, introduced as a case to picture and never as a reported event. Use only the facts this segment needs, exactly as written:

- A finance team handles 2,000 expense claims a month.
- The policy: hotels up to $200 a night; a receipt for anything above $25; any claim above $500 goes to a person.
- Claim 204: hotel, two nights, $380, receipt attached. Within policy ($190 a night), so approve.
- Claim 231: taxi, $60, no receipt. Outside policy, so refuse.
- Claim 219: conference fee, $640. Above $500, so hand back to a person.
- Claim 999: no such claim in the file.
- The agent has two tools, both read-only: `get_claim(claim_id)` and `check_policy(category, amount)`. It never pays anyone.
- Its output has four fields: `claim_id`, `amount`, `decision` (approve, refuse or hand_back) and `policy_rule`.

It mirrors the Refund Decision Agent (a policy, a look-up tool, three possible decisions), the Leave Request Agent (a limit that sends a case to a person) and the invoice case study (a cost and model choice). It differs from each in function, policy, file, names and amounts, and the narration never mentions them.

## Deferred: no scene, no narration

- Hands-on exercises: Refund Decision Agent; Harness Stress Test
- Mentored Learning Session (MLS) Case Studies: Choosing the Model for an Invoice Query Agent
- Take-home: Leave Request Agent
