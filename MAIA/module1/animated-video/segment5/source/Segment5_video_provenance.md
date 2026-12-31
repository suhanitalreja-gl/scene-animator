# Provenance: Segment 5, Task or Goal

Module: Foundations and Prompting for Agents. Documents cited: prompt-template-seed, research-brief-claude, research-brief-gemini, research-brief-openai, segment5.
Scene numbers match the scenes in the video. Agreement counts how many documents carry the claim. Fill the last column during audit.

## Claims by scene

| Scene | Claim | Documents | Agreement | Source as cited | Contradiction | MONITOR | Human check |
|---|---|---|---|---|---|---|---|
| 3 | A task is a bounded piece of work with a known output and steps you could describe; a goal is an outcome with an open route | prompt-template-seed, research-brief-claude, research-brief-gemini, research-brief-openai | 4 | https://www.anthropic.com/research/harness-design-long-running-apps 2026-12-28 | research-brief-openai: "a *goal* is a broader, ongoing mission (e.g. “Improve department efficiency”)" |  | |
| 3 | An agent takes a step, reads what came back and decides the next step | research-brief-claude, research-brief-gemini, research-brief-openai | 3 | https://www.anthropic.com/engineering/building-effective-agents 2026-12-28 |  |  | |
| 3 | A property management team handles 1,200 repair requests a month (illustrative case, introduced with "picture") | segment5 | 1 | not cited in the document |  |  | |
| 3 | A single prompt has the lowest and most predictable cost; an agent's cost varies across turns | research-brief-gemini, research-brief-claude | 2 | https://www.anthropic.com/research/building-effective-agents 2026-12-28 |  |  | |
| 4 | What divides the two is how long the work runs unwatched, and who checks it | research-brief-claude | 1 | https://code.claude.com/docs/en/best-practices 2026-12-28 |  |  | |
| 4 | A task prompt runs in a single pass; a goal prompt in an agent loop tests each result against success criteria and stopping triggers | research-brief-gemini, research-brief-openai | 2 | https://www.honeyhive.ai/learn/prompt-engineering-techniques 2026-12-28 |  |  | |
| 4 | Without a check it can run, the model has only its own impression that the work is complete | research-brief-claude | 1 | https://code.claude.com/docs/en/best-practices 2026-12-28 |  |  | |
| 4 | "Claude stops when the work looks done." (Anthropic, Claude Code documentation) | research-brief-claude | 1 | https://code.claude.com/docs/en/best-practices 2026-12-28 |  |  | |
| 4 | Twelve hundred decisions a month (illustrative case) | segment5 | 1 | not cited in the document |  |  | |
| 4 | Before leaving a run alone, settle what counts as done, how the agent checks itself and who signs off the result | research-brief-claude | 1 | https://code.claude.com/docs/en/best-practices 2026-12-28 |  |  | |
| 5 | TCR is Task, Context, Result | prompt-template-seed, research-brief-claude, research-brief-gemini, research-brief-openai | 4 | not cited in the document | prompt-template-seed names the third block "SUCCESS CRITERIA" for both kinds of prompt |  | |
| 5 | The pattern is stated directly as practice | prompt-template-seed, research-brief-claude, research-brief-gemini | 3 | not cited in the document | research-brief-gemini: "neither TCR nor GCS is an external vendor or peer-reviewed prompting standard" |  | |
| 5 | Models follow instructions literally, so "can you suggest changes" gets suggestions and "change this function" gets changes | prompt-template-seed | 1 | not cited in the document |  |  | |
| 5 | A task prompt rarely needs a stopping condition, because the task is the boundary | prompt-template-seed, research-brief-gemini | 2 | not cited in the document | research-brief-claude: "vendors ask small tasks for a done condition as well" |  | |
| 5 | Repairs estimated above $800 go to a person (illustrative policy) | segment5 | 1 | not cited in the document |  |  | |
| 6 | GCS is Goal, Context, Success | prompt-template-seed, research-brief-claude, research-brief-gemini, research-brief-openai | 4 | https://learn.chatgpt.com/guides/best-practices 2026-12-28 | research-brief-claude: "No source tests or names GCS. Its ingredients are supported" |  | |
| 6 | A goal prompt needs two additions, a stopping condition and a hand-back trigger, in the Goal block and repeated as checks under Success | prompt-template-seed, research-brief-gemini | 2 | not cited in the document | research-brief-claude: "put sources and constraints under Context, and stopping and hand-back rules under Success" |  | |
| 6 | Success criteria are lines answerable yes or no | prompt-template-seed | 1 | not cited in the document |  |  | |
| 6 | Repairs above $800 go to a person; a water heater replacement at $1,400 goes to a person; two read-only tools (illustrative case) | segment5 | 1 | not cited in the document |  |  | |
| 7 | One question separates them, could I write the steps myself and would I want the AI to follow them | prompt-template-seed | 1 | not cited in the document |  |  | |
| 7 | Listing commitments from a call transcript is a task; finding out why operating costs came in above plan is a goal | prompt-template-seed | 1 | not cited in the document |  |  | |
| 7 | A task run as an agent loop wastes tokens and adds latency and variance; a goal forced into a step-by-step script breaks when live data deviates | research-brief-gemini, research-brief-openai | 2 | https://www.anthropic.com/research/building-effective-agents 2026-12-28 |  |  | |
| 7 | The line is a spectrum; a task that requires reading forty files behaves like a goal, and a task grows into a goal when the input outruns what you can check by eye | prompt-template-seed, research-brief-claude | 2 | not cited in the document |  |  | |
| 8 | Models met 41.1% of requirements nobody had stated (Yang and colleagues, 2025; older models, single prompts, not agents) | research-brief-claude | 1 | https://arxiv.org/html/2505.13360v2 2026-12-28 |  | yes | |
| 8 | Unstated conditional requirements, such as "if X, then do Y", did worse, at 22.9% (spoken as "even worse", no figure) | research-brief-claude | 1 | https://arxiv.org/html/2505.13360v2 2026-12-28 |  | yes | |
| 8 | A vague wish is no goal prompt, because it has no constraints and no verifiable definition of done, which leaves agents prone to early victory or drift | research-brief-gemini, research-brief-claude | 2 | https://www.anthropic.com/research/effective-harnesses-for-long-running-agents 2026-12-28 | research-brief-openai offers "Improve department efficiency" as an example of a goal |  | |

## Single-source claims

- Scene 3: A property management team handles 1,200 repair requests a month (illustrative case, introduced with "picture") (segment5)
- Scene 4: What divides the two is how long the work runs unwatched, and who checks it (research-brief-claude)
- Scene 4: Without a check it can run, the model has only its own impression that the work is complete (research-brief-claude)
- Scene 4: "Claude stops when the work looks done." (Anthropic, Claude Code documentation) (research-brief-claude)
- Scene 4: Twelve hundred decisions a month (illustrative case) (segment5)
- Scene 4: Before leaving a run alone, settle what counts as done, how the agent checks itself and who signs off the result (research-brief-claude)
- Scene 5: Models follow instructions literally, so "can you suggest changes" gets suggestions and "change this function" gets changes (prompt-template-seed)
- Scene 5: Repairs estimated above $800 go to a person (illustrative policy) (segment5)
- Scene 6: Success criteria are lines answerable yes or no (prompt-template-seed)
- Scene 6: Repairs above $800 go to a person; a water heater replacement at $1,400 goes to a person; two read-only tools (illustrative case) (segment5)
- Scene 7: One question separates them, could I write the steps myself and would I want the AI to follow them (prompt-template-seed)
- Scene 7: Listing commitments from a call transcript is a task; finding out why operating costs came in above plan is a goal (prompt-template-seed)
- Scene 8: Models met 41.1% of requirements nobody had stated (Yang and colleagues, 2025; older models, single prompts, not agents) (research-brief-claude)
- Scene 8: Unstated conditional requirements, such as "if X, then do Y", did worse, at 22.9% (spoken as "even worse", no figure) (research-brief-claude)

## Contradictions and the side taken

- Scene 3: A task is a bounded piece of work with a known output and steps you could describe; a goal is an outcome with an open route. Contradiction: research-brief-openai: "a *goal* is a broader, ongoing mission (e.g. “Improve department efficiency”)". Side taken: A goal is an outcome with an end you can state, as in the seed and the other two briefs; an ongoing mission with no stated end is the vague wish of scene 8..
- Scene 5: TCR is Task, Context, Result. Contradiction: prompt-template-seed names the third block "SUCCESS CRITERIA" for both kinds of prompt. Side taken: Taught as Result, the exact output with its checks, which keeps the seed's idea of a checkable third block under the name in the learning outcome..
- Scene 5: The pattern is stated directly as practice. Contradiction: research-brief-gemini: "neither TCR nor GCS is an external vendor or peer-reviewed prompting standard". Side taken: Narration states the pattern as practice and claims no outside standard; the status is held here and in the learning outcome..
- Scene 5: A task prompt rarely needs a stopping condition, because the task is the boundary. Contradiction: research-brief-claude: "vendors ask small tasks for a done condition as well". Side taken: The seed's "rarely" is kept, and the Result block carries the checks that say when the output is right..
- Scene 6: GCS is Goal, Context, Success. Contradiction: research-brief-claude: "No source tests or names GCS. Its ingredients are supported". Side taken: Narration states the pattern as practice and claims no outside standard; the closest published pattern is OpenAI's goal, context, constraints and "done when"..
- Scene 6: A goal prompt needs two additions, a stopping condition and a hand-back trigger, in the Goal block and repeated as checks under Success. Contradiction: research-brief-claude: "put sources and constraints under Context, and stopping and hand-back rules under Success". Side taken: The seed's placement, in the Goal block and restated under Success; that brief says it had not seen the seed..
- Scene 8: A vague wish is no goal prompt, because it has no constraints and no verifiable definition of done, which leaves agents prone to early victory or drift. Contradiction: research-brief-openai offers "Improve department efficiency" as an example of a goal. Side taken: A wish with no stated end is taught as no goal yet, following the seed's need for a stopping condition..

## MONITOR flags

- Scene 8: Models met 41.1% of requirements nobody had stated (Yang and colleagues, 2025; older models, single prompts, not agents)
- Scene 8: Unstated conditional requirements, such as "if X, then do Y", did worse, at 22.9% (spoken as "even worse", no figure)

## Topic and learning outcomes

- Topic: Task against goal: one-off prompts against long-running delegated work; TCR for tasks and GCS for goals; labelling your own work as one or the other
- Learning outcome: Understand the difference between a task and a goal, and why task-oriented work suits a TCR (Task-Context-Result) prompt while goal-oriented agentic work needs GCS (Goal-Context-Success) (difference supported or partly supported; TCR and GCS have no source outside the programme)
