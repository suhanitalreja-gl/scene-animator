# Segment 3: The Agent Loop

> Complete for this segment's worker. The module-level plan is `../segment-plan.md`; do not read it for this segment.

Module: Foundations and Prompting for Agents. Profile `maia`. Estimated length: 10 scenes, about 9.1 minutes (1540 words).

Previous segment: What an Agent Is. It closes on: that choice happens inside a loop, and the loop is short enough to read.
Next segment: Tools and Checkable Output. It opens on a form filled in badly.
Refer to other segments by content or title, never by number.

## Learning outcomes this segment serves

| LO | After this module, a learner can |
|---|---|
| 3 | Trace one run of the agent loop in code: reason, call a tool, read the result, decide the next step, stop |

## Topic and coverage

| Topic (inputs' wording) | Subtopics | This segment's scenes |
|---|---|---|
| The agent loop in code | reason, call a tool, read the result, decide the next step, stop; the three ways a run ends (done, give up, hand back to a person) | reason, call a tool, read the result, decide, stop: scenes 4, 5 and 6; the three ways a run ends: scene 7, with the outside stop in scene 8 |

## Terms this segment defines

run, step (scene 3); stop reason (5); step limit (8).

## The experience it opens on

Following a recipe you have never cooked: do one thing, look at it, decide what to do next.

## The segment

LOs: 3. Topic 3, all subtopics. Job: walk one run of the loop in plain words and then in code, and separate a run that ended from a run that worked. Opens on: cooking by tasting as you go. Closes on: read the last step of a run before you trust the answer. Hand-off: a run is only as good as what its tools send back. Folded in: the two vendors' different signals for a tool request (scene 5, one sentence); the final answer also counts as a step (scene 8). Worked example: claim 204, the hotel (scene 6), with the endings shown on claims 204, 999 and 219 (scene 7).

| Scene | Beat | Content signal | Kind | The one visual idea: what moves, what the learner sees | Labels | Narration draws from (brief, first words of passage) | Provenance |
|---|---|---|---|---|---|---|---|
| 1 | experience | act, look, decide | `cover` | A cook adds something, tastes, and decides what to add next, going round until the dish is ready. | Add; Taste; Decide | claude "This section supports LO3"; gemini "Underneath every coding assistant" | all briefs |
| 2 | agenda | segment agenda | `agenda` (5) | numbered chips appear as each item is spoken; the definitions item lists its terms as pills | Define run and step; Follow the five moves of the loop; Read the loop in code; Trace claim 204 through one run; Compare the ways a run ends | this plan | none |
| 3 | teaching | terms: run, step | `definition` | A marker goes once round a small circle for a step, and several circles join into one run from request to result. | Step; Run | claude "Anthropic's documentation describes the cycle" | claude and gemini |
| 4 | mechanism | the five moves | `process` | A marker travels a loop of five stations, returns to the first, and leaves by an exit at the stop. | Reason; Call a tool; Read the result; Decide; Stop | claude "This section supports LO3"; gemini "Mechanically, each iteration divides work"; openai "This is the *mechanical flow*" | all briefs |
| 5 | mechanism | the loop in code | `excerpt` | Twelve lines of Python; callouts light the history, the model call, the exit test, the tool call and the step count in turn. | History; Model call; Exit test; Tool runs; Step limit | claude "def run_agent(client, user_query", "Excerpt A adapts the tool loop"; gemini "create the API client and initialize message history" | all briefs for the shape; MONITOR on field names |
| 6 | mechanism, worked example | claim 204 traced | `process` | Claim 204 passes through three steps, and the story so far gains a slip at each one until the decision comes out. | Claim 204; Get claim; Check policy; Approve | claude "**Operations (constructed).** " | one brief for the shape; the case is illustrative |
| 7 | mechanism | three endings the agent chooses | `process` | One path splits into three exits, and a claim leaves by each: 204 decided, 999 not found, 219 passed to a person. | Done; Give up; Hand back | claude "The week names three ways", "**Operations (constructed).** "; openai "This loop repeats until" | partly supported (reconciliation 7, LO 3) |
| 8 | mechanism | the stop imposed from outside | `comparison` | On one card the agent walks out through its own door; on the other a barrier drops after the tenth step and halts it mid-stride. | Agent stops; Limit stops it | claude "The week names three ways", "Runs without good stopping rules"; gemini "This cycle originates in ReAct" | claude and gemini |
| 9 | click | ended is not solved | `number` | Of a full bar of runs, a small slice hit the step cap while a much larger share scored zero. | Hit the cap; Scored zero | claude "The strongest evidence concerns how runs end" | one brief; superseded models; MONITOR |
| 10 | summary, landing (beat) | recap | `summary` (5) | the points build one per line, then all stay lit | A step is one pass; The model asks, code acts; Three endings the agent chooses; Limits stop the rest; Ended is a separate fact from solved | scenes 3 to 9 | none |

MONITOR flags: API field names in the excerpt (scene 5); up to 29.8% of runs hit the cap and 40.3% to 62.2% scored zero, February 2026, superseded models (9).
Pronunciations: `stop_reason` is said stop reason; `max_steps`, max steps; APEX-Agents, apex agents.

Scene 9 wording: the shares are ranges across models. Say that at most about thirty percent of runs hit the cap, while between forty and sixty-two percent scored zero, so most failures ended normally with a wrong answer.

The picture follows the voice: when the narration moves to a new example or claim, the scene shows that one.

## The worked example, shared facts

This segment has its own illustrative case, used by no other segment, introduced as a case to consider and never as a reported event. Use these facts exactly as written:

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
