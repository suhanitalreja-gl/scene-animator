# Provenance: Segment 1, Beyond the Single Prompt

Module: Context and Process Mapping. Documents cited: module-inputs, research-brief-claude, research-brief-gemini.
Scene numbers match the scenes in the video. Agreement counts how many documents carry the claim. Fill the last column during audit.

## Claims by scene

| Scene | Claim | Documents | Agreement | Source as cited | Contradiction | MONITOR | Human check |
|---|---|---|---|---|---|---|---|
| 1 | A meaning-equivalent change of wording can change the output, so one tested prompt is one data point | research-brief-claude, research-brief-gemini | 2 | https://arxiv.org/html/2502.06065v1 2025-02-09 |  |  | |
| 3 | The six outcomes, including the ten-case evaluation, are the unit’s own learning outcomes as given in the module inputs | module-inputs | 1 | not cited in the document |  |  | |
| 4 | One tested prompt proves one wording on one input; identical runs can disagree and wording shifts accuracy | research-brief-gemini, research-brief-claude | 2 | https://arxiv.org/abs/2408.04667 2024-08 |  |  | |
| 4 | A one-off prompt is right for unique, exploratory, non-repeating tasks | research-brief-gemini | 1 | https://www.anthropic.com/research/building-effective-agents accessed 2026-12-29 | The Claude brief says of the same point: "Not measured." |  | |
| 5 | An early error stays in the context and corrupts later steps; the three-step fibre-cut triage is an illustrative case | research-brief-gemini, research-brief-claude | 2 | https://arxiv.org/abs/2509.09677 2025-09-11 |  |  | |
| 6 | 0.90 to the power of five is 59.0 percent (intermediate values 81, 72.9 and 65.6 percent by the same multiplication); three steps at 90 percent fail 27.1 percent of the time | research-brief-gemini, research-brief-claude | 2 | https://www.confident-ai.com/blog/llm-agent-evaluation-complete-guide 2026-10-15 |  |  | |
| 6 | The multiplication assumes independent steps; self-conditioning makes real chains worse and checks between steps make them better | research-brief-claude, research-brief-gemini | 2 | https://arxiv.org/abs/2509.09677 2025-09-11 |  |  | |
| 7 | Retyping prompts across chats introduces phrasing drift, and instructions vanish inside individual chat histories; the three engineers are an illustrative case | research-brief-gemini, research-brief-claude | 2 | https://arxiv.org/html/2502.06065v1 2025-02-09 | The Claude brief says of lost prompts: "No measured study exists." |  | |
| 8 | Five LLMs, eight tasks, ten runs each at temperature 0; accuracy varied by up to 15 percent across runs (Atil et al.) | research-brief-claude | 1 | https://arxiv.org/abs/2408.04667 2024-08 |  |  | |
| 8 | Dynamic batching on shared inference servers changes floating-point reduction order, which can flip a token choice at temperature 0 | research-brief-gemini | 1 | https://thinkingmachines.ai/blog/defeating-nondeterminism-in-llm-inference/ 2025-09-10 | The ChatGPT brief's claim matrix reads: "LLM outputs vary randomly unless fixed by low temperature." |  | |
| 9 | Fixing the standing instructions removes wording variance and leaves inference variance; a saved prompt makes the request repeatable across cases | research-brief-claude, research-brief-gemini | 2 | https://arxiv.org/abs/2411.10541 2024-11-15 | The Gemini brief says "saving it as a Markdown file makes it repeatable"; the Claude brief says a file "removes wording variance, but not inference variance". |  | |

## Single-source claims

- Scene 3: The six outcomes, including the ten-case evaluation, are the unit’s own learning outcomes as given in the module inputs (module-inputs)
- Scene 4: A one-off prompt is right for unique, exploratory, non-repeating tasks (research-brief-gemini)
- Scene 8: Five LLMs, eight tasks, ten runs each at temperature 0; accuracy varied by up to 15 percent across runs (Atil et al.) (research-brief-claude)
- Scene 8: Dynamic batching on shared inference servers changes floating-point reduction order, which can flip a token choice at temperature 0 (research-brief-gemini)

## Contradictions and the side taken

- Scene 4: A one-off prompt is right for unique, exploratory, non-repeating tasks. Contradiction: The Claude brief says of the same point: "Not measured.". Side taken: stated as reasoning about effort, with no figure and no claim of measurement.
- Scene 7: Retyping prompts across chats introduces phrasing drift, and instructions vanish inside individual chat histories; the three engineers are an illustrative case. Contradiction: The Claude brief says of lost prompts: "No measured study exists.". Side taken: stated as a mechanism with an illustrative case, with no figure and no claim of measurement.
- Scene 8: Dynamic batching on shared inference servers changes floating-point reduction order, which can flip a token choice at temperature 0. Contradiction: The ChatGPT brief's claim matrix reads: "LLM outputs vary randomly unless fixed by low temperature.". Side taken: temperature zero does not make output repeatable, per the two dated sources and the reconciliation’s first genuine reversal.
- Scene 9: Fixing the standing instructions removes wording variance and leaves inference variance; a saved prompt makes the request repeatable across cases. Contradiction: The Gemini brief says "saving it as a Markdown file makes it repeatable"; the Claude brief says a file "removes wording variance, but not inference variance".. Side taken: the narration says the fixed parts leave some variation in the model.

## MONITOR flags

None.

## Topic and learning outcomes

- Topic: The Limits of One-Off GCS Prompting: what one tested prompt proves; from a few goals to a series; why ad-hoc prompting does not scale; what a reusable process needs
- Learning outcome: Understand the limitations of one-off GCS prompting: real client work needs an agent to execute a series of goals and tasks rather than just a few, and ad-hoc prompting does not scale across runs, people and cases (ChatGPT brief Medium; Claude brief Partly supported, runs and wording measured, people not; Gemini brief Supported)
