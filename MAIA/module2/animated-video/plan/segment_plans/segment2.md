# Segment 2: What an Agent Is

> Complete for this segment's worker. The module-level plan is `../segment-plan.md`; do not read it for this segment.

Module: Foundations and Prompting for Agents. Profile `maia`. Estimated length: 9 scenes, about 8.1 minutes (1375 words).

Previous segment: How Models Behave. It closes on: a model that only answers is half the story.
Next segment: The Agent Loop. It opens on following one claim through a run, step by step.
Refer to other segments by content or title, never by number.

## Learning outcomes this segment serves

| LO | After this module, a learner can |
|---|---|
| 2 | Understand how agents extend the core capabilities of LLMs, and what an agent really is: a model in a loop with tools and memory, as distinct from a chat or a fixed workflow |

## Topic and coverage

| Topic (inputs' wording) | Subtopics | This segment's scenes |
|---|---|---|
| What an agent is | a model in a loop with tools and memory; chat against fixed workflow against agent | a model in a loop with tools and memory: scenes 3, 4 and 5; chat against fixed workflow against agent: scenes 6, 7 and 8 |

## Terms this segment defines

agent, loop, tool (scene 3); memory (5); chat, fixed workflow (6).

## The experience it opens on

Asking a colleague a question, and handing a colleague a job to sort out.

## The segment

LOs: 2. Topic 2, all subtopics. Job: define an agent by its parts, then separate it from a chat and a fixed workflow with one test: who picks the next step. Opens on: a question asked against a job handed over. Closes on: before you say agent, ask who picks the next step. Hand-off: that choice happens inside a loop, and the loop is short enough to read. Folded in: the two vendors' different use of the word workflow (one sentence in scene 6); signs that an agent is worth it (scene 8). Worked example: claim 231, the taxi with no receipt (scene 7).

| Scene | Beat | Content signal | Kind | The one visual idea: what moves, what the learner sees | Labels | Narration draws from (brief, first words of passage) | Provenance |
|---|---|---|---|---|---|---|---|
| 1 | experience | asking against delegating | `cover` | One person asks a colleague a question and gets an answer; then they hand over a folder and the colleague walks off with it. | Ask; Hand over | claude "This section supports LO2"; gemini "A bare chat model is like" | all briefs |
| 2 | agenda | segment agenda | `agenda` (4) | numbered chips appear as each item is spoken; the definitions item lists its terms as pills | Define agent, loop, tool and memory; Show who runs the tool; Compare chat, fixed workflow and agent; Decide when an agent is worth it | this plan | none |
| 3 | teaching | terms: agent, loop, tool | `definition` | A ring forms around a model, a path circles it, and a tool clips on to the ring. | Agent; Loop; Tool | claude "A run starts with a request", "Two traps matter for teaching"; gemini "A bare chat model is like" | all briefs |
| 4 | mechanism | the model asks, the software acts | `process` | A request slip leaves the model, the software around it opens a records drawer, and the result travels back. | Model asks; Software runs; Result returns | claude "A run starts with a request"; gemini "Mechanically, each iteration divides work" | all briefs |
| 5 | mechanism | term: memory, within a run and across runs | `comparison` | On one card a notepad fills during a run and is cleared; on the other a labelled file stays in the cabinet for next time. | Within a run; Across runs | claude "Memory needs care"; gemini "Mechanically, the architectural boundary" | claude and gemini; contradicted on the definition (reconciliation 4, row 9) |
| 6 | mechanism | chat against fixed workflow | `comparison` | A person points to each next step on one card; on the other, a printed route decides every step in advance. | Chat; Fixed workflow; Who picks next | claude "\| Who picks the next step", "Two traps matter for teaching"; gemini "Mechanically, the architectural boundary" | claude and gemini |
| 7 | mechanism, worked example | an agent picks its own next step | `process` | Claim 231 moves along a path the model draws as it goes: look up the claim, find no receipt, check the policy, return a refusal with the rule. | Claim 231; No receipt; Check policy; Refuse | claude "**HR (constructed, on the pattern", "This section supports LO2" | one brief for the pattern; the case is illustrative |
| 8 | mechanism | what an agent costs, and when it is worth it | `number` | A token bar for a chat stands at one, and the agent's bar climbs to four times its height. | Chat; Agent; 4 times the tokens | claude "Agents also cost more", "Both vendors advise starting"; gemini "A technical lead choosing between chat" | the figure: one brief; the advice: claude and gemini; MONITOR |
| 9 | summary, landing (beat) | recap | `summary` (4) | the points build one per line, then all stay lit | A model in a loop; Tools let it act; Memory lives outside the model; Who picks the next step | scenes 3 to 8 | none |

MONITOR flags: four times the tokens of a chat, June 2025, one vendor's data (scene 8).
Pronunciations: Anthropic; OpenAI (open A I).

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
