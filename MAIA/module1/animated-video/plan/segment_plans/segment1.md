# Segment 1: How Models Behave

> Complete for this segment's worker. The module-level plan is `../segment-plan.md`; do not read it for this segment.

Module: Foundations and Prompting for Agents. Profile `maia`. Estimated length: 11 scenes, about 9.6 minutes (1630 words).

Previous segment: none (the first segment)
Next segment: What an Agent Is. It opens on the difference between asking a colleague a question and handing them a job.
Refer to other segments by content or title, never by number.

## Learning outcomes this segment serves

| LO | After this module, a learner can |
|---|---|
| 1 | Explain how LLMs behave (context windows, reasoning effort, non-determinism, token cost), and use this to choose a model tier and effort level on accuracy, cost and speed |

## Topic and coverage

| Topic (inputs' wording) | Subtopics | This segment's scenes |
|---|---|---|
| How LLMs behave, and choosing a model | context windows, reasoning effort, non-determinism and token cost; capability against cost and speed; when a smaller model is enough | context windows: scene 4; reasoning effort: 5; non-determinism: 6 and 7; token cost: 8; capability against cost and speed: 9; when a smaller model is enough: 10 |

## Terms this segment defines

large language model, token, context window (scene 4); reasoning effort (5); non-determinism (6); model tier (9).

## The experience it opens on

You asked a chat assistant the same question twice and got two different answers, both sure of themselves.

## The segment

LOs: 1. Topic 1, all subtopics. Job: explain the four behaviours that decide what a model costs and how far to trust it, then use them to choose a tier and an effort level. Opens on: two different answers to one question. Closes on: try the cheaper model on a job you can check. Hand-off: a model that only answers is half the story, and what happens when it can act comes next. Folded in: prompt caching (one clause in scene 8); cost per completed task (scene 9). Worked example: the expense claims, as a sorting job for a model (scenes 8 to 10). Agents are undefined here, so say model.

| Scene | Beat | Content signal | Kind | The one visual idea: what moves, what the learner sees | Labels | Narration draws from (brief, first words of passage) | Provenance |
|---|---|---|---|---|---|---|---|
| 1 | experience | one question, two answers | `cover` | A person sends the same question to a chat window twice, and two different answer cards come back. | Same question; Two answers | claude "This section supports LO1"; gemini "A large language model (LLM) does not retain" | all briefs |
| 2 | agenda | segment agenda | `agenda` (5) | numbered chips appear as each item is spoken; the definitions item lists its terms as pills | Define model, token, context window, effort and non-determinism; Test whether zero randomness gives one answer; Trace where the tokens are billed; Compare model tiers on cost and speed; Decide when a smaller model is enough | this plan | none |
| 3 | module objectives | learning outcomes | `list` (6) | six lines light up one at a time | Choose a model and an effort level; Tell an agent from a chat or workflow; Trace one run of the agent loop; Specify tools with checkable output; Write and version a GCS prompt; Limit an agent and test it | the inputs file, learning outcomes | none |
| 4 | teaching | terms: LLM, token, context window | `definition` | A page of text breaks into small chips, and the chips slide into a tray of fixed size until it is nearly full. | Token; Context window; Focused input | claude "The context window holds the system prompt", "On window size, the vendors' own pages"; seed "A token is about four characters" | all briefs; the 300 against 113,000 result is one brief; MONITOR on window size |
| 5 | teaching | term: reasoning effort | `definition` | A dial turns from low to high, and a stack of hidden working grows behind a short answer. | Reasoning effort; Hidden working; Short answer | claude "Effort is set per request", "On variation, Horace He"; seed "Know what the dial controls" | claude and gemini |
| 6 | teaching | term: non-determinism | `definition` | A model picks the next word from several candidates, and two runs leave the same start on different paths. | Non-determinism; Next word; Two paths | gemini "A large language model (LLM) does not retain"; openai "When you send text to an LLM" | all briefs |
| 7 | click | temperature 0 still varies | `number` | A counter runs through 1,000 identical requests while the pile of different answers climbs to 80. | 1,000 runs; 80 different answers | claude "On variation, Horace He"; gemini "Empirical evidence overturns three" | the cause: claude and gemini; the figure 80: one brief; contradicted by openai (reconciliation 4, row 1) |
| 8 | mechanism | token cost grows with the conversation | `process` | A conversation is carried back to the model at every turn, and the bundle on its back gets thicker each trip. | Tokens in; Tokens out; Resent history | claude "The context window holds the system prompt"; seed "Every turn re-sends the whole conversation", "Output tokens cost several times more" | claude, gemini and seed |
| 9 | mechanism | capability against cost and speed | `comparison` | Two model cards face each other, a small one and a top one, and the monthly bill for the same 2,000 claims rises beside each. | Small tier; Top tier; $1.30 a month; $104 a month | claude "\| Claude Haiku 5.5", "\| Claude Fable 5.2", "A workable order (inference)"; gemini "A technical lead choosing model tier" | claude and gemini for prices; the bill is calculated; MONITOR |
| 10 | mechanism, worked example | when a smaller model is enough | `process` | Claims go to the small model first; a check passes most of them through and sends the few that fail up to a larger model. | Small model; Check; Larger model | claude "On variation, Horace He", "\| Small first, escalate"; seed "Run cheap first and re-run failures" | one brief and seed for the pattern; one benchmark; MONITOR |
| 11 | summary, landing (beat) | recap | `summary` (5) | the points build one per line, then all stay lit | The window is limited; Effort buys more working; Answers vary; History is billed again; Start strong, then step down | scenes 4 to 10 | none |

MONITOR flags: window sizes (scene 4); list prices and the monthly bill (9); the cascade result (10).
Pronunciations: Claude Haiku 5.5, Claude Fable 5.2, GPT-6 Luna (G P T six Luna), GPT-6.3 Astra (G P T six point three Astra). LLM is said as letters.

Arithmetic for scene 9: 2,000 claims, 4,000 tokens in and 500 out each, so 8 million in and 1 million out a month, no caching. Small tier ($0.10 and $0.50 per million): $0.80 + $0.50 = $1.30. Middle ($2 and $10): $26. Top ($8 and $40): $104. The top tier costs 80 times the small one. The token counts are assumed; say so in the caption.

The cover's subtitle carries the module's shared idea: An agent is a model we give a goal, tools and limits.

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
