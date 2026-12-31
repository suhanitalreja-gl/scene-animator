# Segment 6: Prompts for Agents

> Complete for this segment's worker. The module-level plan is `../segment-plan.md`; do not read it for this segment.

Module: Foundations and Prompting for Agents. Profile `maia`. Estimated length: 10 scenes, about 9.1 minutes (1540 words).

Previous segment: Task or Goal. It closes on: a goal needs a careful note, and writing one comes next.
Next segment: A Simple Harness. It opens on a new colleague with a company card.
Refer to other segments by content or title, never by number.

## Learning outcomes this segment serves

| LO | After this module, a learner can |
|---|---|
| 6 | Write a GCS prompt for a piece of your own work, with a clear goal, constraints, sources, a definition of success, and a stopping condition or hand-back trigger, and keep it as a versioned file that records why each change was made |

## Topic and coverage

| Topic (inputs' wording) | Subtopics | This segment's scenes |
|---|---|---|
| Prompt engineering for agents | the GCS pattern; system prompts, instructions and examples; stopping conditions and hand-back triggers; prompts kept as versioned code | the GCS pattern: scenes 4 and 5; system prompts, instructions and examples: 3 and 6; stopping conditions and hand-back triggers: 7; prompts kept as versioned code: 8 and 9 |

## Terms this segment defines

system prompt, instruction, example (scene 3); success criterion (5); version note (8).

## The experience it opens on

You are going on leave, and you write the note for the person covering your job.

## The segment

LOs: 6. Topic 6, all subtopics. Job: build one GCS prompt block by block, then keep it as a file whose history says why it changed. Opens on: the handover note. Closes on: write the reason beside your next prompt change, while you still remember it. Hand-off: a prompt asks, so something else has to enforce, and that is the harness. Folded in: a long instruction file costs more without a clear gain (scene 6); phrase rules as what to do (scene 4); a prompt is a request and enforces nothing (scenes 7 and 10). Worked example: the supplier review agent's prompt, built across scenes 4 to 8.

| Scene | Beat | Content signal | Kind | The one visual idea: what moves, what the learner sees | Labels | Narration draws from (brief, first words of passage) | Provenance |
|---|---|---|---|---|---|---|---|
| 1 | experience | a handover note | `cover` | A person packing for leave writes a note; the reader finds a gap in it and has nobody to ask. | Handover note; Missing line | claude "This section supports LO6"; gemini "Prompt engineering for an agent is closer" | claude and gemini |
| 2 | agenda | segment agenda | `agenda` (5) | numbered chips appear as each item is spoken; the definitions item lists its terms as pills | Define system prompt, instruction and example; Build the goal and context blocks; Write success criteria that pass or fail; Set the stop and the hand-back; Keep the prompt as a versioned file | this plan | none |
| 3 | teaching | terms: system prompt, instruction, example | `definition` | A standing card is pinned above the desk while each day's request passes beneath it, with a sample answer clipped to its side. | System prompt; Instruction; Example | claude "Standing instructions travel separately"; gemini "Mechanically, providers enforce an instruction hierarchy"; openai "Crafting prompts for agents" | all briefs |
| 4 | mechanism, worked example | goal and context | `process` | The prompt grows line by line, each new line closing a gap: who reads it, why it matters, which files count. | Goal; Reader; Situation; Sources; Limits | seed "This is everything the AI needs", "Phrase constraints positively" | seed; claude and gemini on the ingredients |
| 5 | mechanism, worked example | success criteria that pass or fail | `comparison` | A vague line gets a shrug from two reviewers; the rewritten line gets the same tick from both. | Accurate and clear; Rule for every decision | seed "One criterion, one requirement", "Make each line answerable yes or no"; claude "Anthropic's vocabulary is worth teaching" | seed and claude |
| 6 | mechanism | examples teach judgement | `process` | Three different sample applications line up, each showing one decision, and the model matches a new application to the pattern. | Approve; Refuse; Hand back | claude "Examples and stopping rules do much", "More instruction is not reliably better"; gemini "Mechanically, providers enforce an instruction hierarchy" | claude and gemini; contradicted for reasoning models (reconciliation 4, row 13) |
| 7 | mechanism | stop, and hand back | `comparison` | One card shows the last application processed and the run closing; the other shows application 63 lifted out and passed to a person. | Stopping condition; Hand-back trigger | seed "A goal prompt needs two additions"; claude "Examples and stopping rules do much", "The main error is treating" | seed, claude and gemini |
| 8 | mechanism, worked example | the versioned file | `excerpt` | A prompt file with three version notes; callouts light the change, the reason and the date of each. | Version; Change; Reason | claude "**Support (constructed).** A refund prompt", "One line can matter"; gemini "Prompt engineering for an agent is closer" | claude and gemini; the reason per change is partly supported |
| 9 | click | one line cost three percent | `number` | A single added line drops into a long prompt and a quality bar slips by 3 percent; four days later the line comes out. | One added line; 3% drop; Four days | claude "One line can matter"; gemini "Production postmortems provide concrete evidence" | claude and gemini; MONITOR |
| 10 | summary, landing (beat) | recap | `summary` (5) | the points build one per line, then all stay lit | Standing rules go in the system prompt; Build goal, context, success; Criteria pass or fail; Name the stop and the hand-back; Version it, with the reason | scenes 3 to 9 | none |

MONITOR flags: the 3% drop, April 2026, superseded models (scene 9).
Pronunciations: GCS is said as letters; Claude Opus 4.6, Claude Opus four point six.

Version notes for scene 8. Version 1: first prompt. Version 2: added the $50,000 hand-back, because version 1 approved an $80,000 contract. Version 3: refuse any application with no insurance certificate, because version 2 assumed that a missing one was valid.

The picture follows the voice: when the narration moves to a new example or claim, the scene shows that one.

## The worked example, shared facts

This segment has its own illustrative case, used by no other segment, introduced as a case to consider and never as a reported event. Use these facts exactly as written:

- A procurement team handles 300 supplier applications a month.
- The policy: a valid insurance certificate from every supplier; any contract above $50,000 goes to a person.
- Application 42: office supplier, valid certificate, $12,000 contract. Approve.
- Application 57: cleaning company, no insurance certificate. Refuse.
- Application 63: software supplier, $80,000 contract. Hand back to a person.
- The agent recommends a decision and leaves the contract to the team.

It mirrors the Refund Decision Agent (a policy, a look-up tool, three possible decisions), the Leave Request Agent (a limit that sends a case to a person) and the invoice case study (a cost and model choice). It differs from each in function, policy, file, names and amounts, and the narration never mentions them.

## Deferred: no scene, no narration

- Hands-on exercises: Refund Decision Agent; Harness Stress Test
- Mentored Learning Session (MLS) Case Studies: Choosing the Model for an Invoice Query Agent
- Take-home: Leave Request Agent
