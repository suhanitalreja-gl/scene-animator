# Segment 7: A Simple Harness

> Complete for this segment's worker. The module-level plan is `../segment-plan.md`; do not read it for this segment.

Module: Foundations and Prompting for Agents. Profile `maia`. Estimated length: 10 scenes, about 9.1 minutes (1540 words).

Previous segment: Prompts for Agents. It closes on: a prompt asks, so something else has to enforce, and that is the harness.
Next segment: Testing an Agent. It opens on a driving test.
Refer to other segments by content or title, never by number.

## Learning outcomes this segment serves

| LO | After this module, a learner can |
|---|---|
| 7 | Identify examples from your own work where a goal-oriented prompt is enough, and where the work needs an agent in a simple harness with step, time and cost limits and checks on inputs and outputs |

## Topic and coverage

| Topic (inputs' wording) | Subtopics | This segment's scenes |
|---|---|---|
| A simple harness, and when you need one | where a prompt alone is enough; the tools an agent may use; limits on steps, time and cost; checks on inputs and outputs | where a prompt alone is enough: scene 4; the tools an agent may use: 5; limits on steps, time and cost: 6; checks on inputs and outputs: 7, with all of them in code in 8 |

## Terms this segment defines

harness (scene 3); allowed tools (5); step, time and cost limits (6); input check, output check (7).

## The experience it opens on

A new colleague gets a company card, and the card has a limit.

## The segment

LOs: 7. Topic 7, all subtopics. Job: say when a prompt is enough, then build the smallest set of controls an unwatched agent needs. Opens on: the company card with a limit. Closes on: set the limit before the first unwatched run. Hand-off: limits contain a bad run, and a test tells us how often one happens. Folded in: a fixed workflow when the steps are known (scene 4); a refused tool call leaves the run going (scene 5); limits come from observed runs (scene 6). Worked example: the discount request agent: read-only tools, eight steps, sixty seconds, fifty cents (scenes 5 to 8).

| Scene | Beat | Content signal | Kind | The one visual idea: what moves, what the learner sees | Labels | Narration draws from (brief, first words of passage) | Provenance |
|---|---|---|---|---|---|---|---|
| 1 | experience | a card with a limit | `cover` | A new colleague receives a company card, and a small limit is printed on its corner. | New colleague; Card limit | claude "This section supports LO7"; gemini "If the model is the brain" | all briefs |
| 2 | agenda | segment agenda | `agenda` (5) | numbered chips appear as each item is spoken; the definitions item lists its terms as pills | Define harness; Decide where a prompt alone is enough; Choose the tools an agent may use; Set limits on steps, time and cost; Add checks on inputs and outputs | this plan | none |
| 3 | teaching | term: harness | `definition` | A model sits still until a frame closes around it, bringing the loop, the tools, the limits and the log. | Harness; Loop; Limits; Log | claude "Anthropic defines an agent harness"; gemini "If the model is the brain"; openai "A *harness* is the code" | all briefs |
| 4 | mechanism | a prompt alone, or a harness | `comparison` | On one card a pasted table goes in and a person reads the summary; on the other an agent looks things up while the chair beside it is empty. | Prompt alone; Agent in harness | claude "Four questions sort most work", "**Finance (constructed).** A prompt is enough"; gemini "If the model is the brain" | all briefs |
| 5 | mechanism | the tools an agent may use | `process` | The agent reaches along a rack of tools: the two reading tools unlock, and the price-change tool stays behind a bar. | Get request; Check policy; Change price | claude "Support for each limit varies"; gemini "Mechanically, a simple harness enforces" | claude and gemini |
| 6 | mechanism | limits on steps, time and cost | `process` | A run moves forward while three meters fill, and the first to reach its mark stops it. | 8 steps; 60 seconds; $0.50 | claude "\| Steps \|", "Runs without good stopping rules"; gemini "Minimal Python code excerpt (pure-Python harness gate" | all briefs for the idea; the values are illustrative, from one brief |
| 7 | mechanism | checks on inputs and outputs | `process` | A discount request with no account number is turned back at the way in, and a decision with no policy rule is turned back at the way out. | Input check; Output check | claude "Anthropic defines an agent harness"; gemini "Mechanically, a simple harness enforces"; openai "The harness runs the agent loop" | all briefs |
| 8 | mechanism, worked example | the gate in code | `excerpt` | Ten lines of Python; callouts light the step and time test, the budget test, the tool list and the hand-back. | Steps and time; Budget; Allowed tools; Hand back | gemini "def guarded_step(step, started", "Line 3 restricts execution" | one brief for the code; the pattern is in all |
| 9 | mechanism | what more harness costs | `comparison` | Two builds of the same small game: a cheap quick one that does not respond, and a slow costly one that plays. | 20 minutes, $9; 6 hours, $200 | claude "A fuller harness can produce better work", "Limits contain damage" | one brief; one run of each; MONITOR |
| 10 | summary, landing (beat) | recap | `summary` (5) | the points build one per line, then all stay lit | Read it yourself, and a prompt is enough; Allow only the tools it needs; Cap steps, time and cost; Check what goes in and out; Add controls the job needs | scenes 3 to 9 | none |

MONITOR flags: 20 minutes and $9 against six hours and $200, March 2026, one run of each, superseded model (scene 9).
Pronunciations: Prithvi Rajasekaran only if named, with his affiliation: an engineer at Anthropic.

Scene 8 adapts the gemini gate to this case: allowed tools are `get_request` and `check_policy`, and a discount above 30 percent returns hand_back. Check the spend before each model call, so the last call cannot pass the budget.

The picture follows the voice: when the narration moves to a new example or claim, the scene shows that one.

## The worked example, shared facts

This segment has its own illustrative case, used by no other segment, introduced as a case to consider and never as a reported event. Use these facts exactly as written:

- A sales operations team handles 3,000 discount requests a month from its account managers.
- The policy: any discount above 30 percent goes to a person.
- Request 310: approved with an empty policy rule, so output validation blocks it.
- Request 326: asks for 40 percent, so hand back to a person.
- A request with no account number is rejected at input validation.
- The agent has two tools, both read-only: `get_request` and `check_policy`. It never changes a price.
- Its output has four fields: `request_id`, `discount`, `decision` (approve, refuse or hand_back) and `policy_rule`.
- The budget: 3,000 requests at up to $0.50 a run is about $1,500 a month.

It mirrors the Refund Decision Agent (a policy, a look-up tool, three possible decisions), the Leave Request Agent (a limit that sends a case to a person) and the invoice case study (a cost and model choice). It differs from each in function, policy, file, names and amounts, and the narration never mentions them.

## Deferred: no scene, no narration

- Hands-on exercises: Refund Decision Agent; Harness Stress Test
- Mentored Learning Session (MLS) Case Studies: Choosing the Model for an Invoice Query Agent
- Take-home: Leave Request Agent
