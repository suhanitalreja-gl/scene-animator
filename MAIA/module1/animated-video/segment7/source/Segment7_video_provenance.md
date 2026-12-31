# Provenance: Segment 7, A Simple Harness

Module: Foundations and Prompting for Agents. Documents cited: prompt-template-seed, research-brief-claude, research-brief-gemini, research-brief-openai, segment7.
Scene numbers match the scenes in the video. Agreement counts how many documents carry the claim. Fill the last column during audit.

## Claims by scene

| Scene | Claim | Documents | Agreement | Source as cited | Contradiction | MONITOR | Human check |
|---|---|---|---|---|---|---|---|
| 1 | Nothing in a prompt is enforced, so a rule that must always hold also belongs in code outside the model | research-brief-claude, research-brief-gemini | 2 | https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/prompting-claude-opus-5-6 2026-12-28 |  |  | |
| 3 | A harness is the code around the model that lets it act as an agent | research-brief-claude, research-brief-gemini, research-brief-openai | 3 | https://anthropic.com/engineering/demystifying-evals-for-ai-agents 2026-12-28 |  |  | |
| 3 | The harness runs the loop, limits the tools, caps the run, checks what goes in and out, and logs what happened | research-brief-claude | 1 | not cited in the document |  |  | |
| 3 | An agent is a model plus a harness | research-brief-gemini, research-brief-openai | 2 | https://www.databricks.com/blog/ai-harness 2026-12-28 |  |  | |
| 3 | Two products on the same model can differ in reliability, because harness design rivals model choice | research-brief-gemini | 1 | https://www.databricks.com/blog/ai-harness 2026-12-28 |  |  | |
| 4 | A prompt can be enough when the input is supplied and a person reads the answer; a harness is needed when the agent acts, the steps cannot be listed, or it runs unwatched | research-brief-claude, research-brief-gemini, research-brief-openai | 3 | https://www.anthropic.com/engineering/building-effective-agents 2026-12-28 |  |  | |
| 4 | If the steps are known but tools are needed, build a fixed workflow, which is cheaper and easier to audit than an agent | research-brief-claude, research-brief-gemini | 2 | https://www.anthropic.com/engineering/building-effective-agents 2026-12-28 |  |  | |
| 4 | A sales operations team handles 3,000 discount requests a month, and asks for a five-line summary (illustrative case from the segment plan) | segment7 | 1 | not cited in the document |  |  | |
| 5 | The harness blocks any tool outside its allowed list | research-brief-gemini, research-brief-claude | 2 | https://openrouter.ai/blog/insights/what-is-an-agent-harness/ 2026-12-28 |  |  | |
| 5 | A refused tool call does not end the run; the model is told and usually tries another route or reports that it is stuck | research-brief-claude | 1 | https://code.claude.com/docs/en/agent-sdk/agent-loop 2026-12-28 |  |  | |
| 5 | In some toolkits an allowed list approves tools in advance and does not remove the others | research-brief-claude | 1 | https://code.claude.com/docs/en/agent-sdk/agent-loop 2026-12-28 |  |  | |
| 5 | The discount agent has two read-only tools, get_request and check_policy, and never changes a price (illustrative case from the segment plan) | segment7 | 1 | not cited in the document |  |  | |
| 6 | Early versions of Anthropic's research agent kept searching after they had enough and looked for sources that did not exist | research-brief-claude | 1 | https://www.anthropic.com/engineering/multi-agent-research-system 2025-06-13 |  |  | |
| 6 | A harness caps steps, time and cost | research-brief-claude, research-brief-gemini, research-brief-openai | 3 | https://openrouter.ai/blog/insights/what-is-an-agent-harness/ 2026-12-28 |  |  | |
| 6 | Eight steps, sixty seconds and fifty cents as starting limits | research-brief-gemini | 1 | not cited in the document | research-brief-openai suggests "max_tool_calls=5 and a 60-second total time"; research-brief-claude uses max_turns=30 with a budget of 0.50 and says "the $0.50 is illustrative" |  | |
| 6 | Limits come from observed runs, since a tight limit ends good runs with no answer | research-brief-claude | 1 | not cited in the document |  |  | |
| 6 | About $1,500 a month at most, calculated as 3,000 requests at one run each times the $0.50 budget | segment7, research-brief-gemini | 2 | not cited in the document |  |  | |
| 6 | Check the spend before each model call | research-brief-gemini | 1 | https://medium.com/@kacperwlodarczyk/guardrails-and-spend-limits-for-ai-agents-belong-outside-the-model-6bc06bb39ede 2026-12-28 | research-brief-claude, on the Claude Agent SDK: "The budget is checked after each reply, so spending can pass the cap by the cost of one reply" |  | |
| 7 | A harness checks inputs before the model sees them and outputs before they are used | research-brief-claude, research-brief-gemini, research-brief-openai | 3 | https://openai.github.io/openai-agents-python/guardrails/ 2026-12-28 |  |  | |
| 7 | Output that fits its schema can still contain mistakes | research-brief-claude, research-brief-gemini | 2 | https://developers.openai.com/api/docs/guides/structured-outputs 2026-12-28 |  |  | |
| 7 | Request 310 and the output fields request_id, discount, decision and policy_rule (illustrative case from the segment plan) | segment7 | 1 | not cited in the document |  |  | |
| 8 | A gate in code that tests steps and time, then budget, then the tool list, then the hand-back threshold | research-brief-gemini | 1 | https://medium.com/@kacperwlodarczyk/guardrails-and-spend-limits-for-ai-agents-belong-outside-the-model-6bc06bb39ede 2026-12-28 |  |  | |
| 8 | Eight steps, sixty seconds and fifty cents as the values in the gate | research-brief-gemini | 1 | not cited in the document | research-brief-openai suggests "max_tool_calls=5 and a 60-second total time"; research-brief-claude uses max_turns=30 with a budget of 0.50 and says "the $0.50 is illustrative" |  | |
| 8 | The budget test runs before the coming model call | research-brief-gemini | 1 | not cited in the document | research-brief-claude, on the Claude Agent SDK: "The budget is checked after each reply, so spending can pass the cap by the cost of one reply" |  | |
| 8 | Deterministic checks run in microseconds at near-zero cost, and a prompt cannot persuade them | research-brief-gemini | 1 | https://www.dash0.com/knowledge/what-are-ai-guardrails 2026-12-28 |  |  | |
| 8 | Discounts above 30 percent go to a person; request 326 asks for 40 percent (illustrative case from the segment plan) | segment7 | 1 | not cited in the document |  |  | |
| 9 | One agent took 20 minutes and $9 and the game did not respond; a full harness took six hours and $200 and the game could be played | research-brief-claude | 1 | https://www.anthropic.com/engineering/harness-design-long-running-apps 2026-03-24 |  | yes | |
| 9 | Compare on cost per completed task | research-brief-claude, prompt-template-seed | 2 | https://platform.claude.com/docs/en/about-claude/pricing 2026-12-28 |  |  | |
| 9 | Every component in a harness encodes an assumption about what the model cannot do, and the harness was simplified as models improved | research-brief-claude | 1 | https://www.anthropic.com/engineering/harness-design-long-running-apps 2026-03-24 |  |  | |

## Single-source claims

- Scene 3: The harness runs the loop, limits the tools, caps the run, checks what goes in and out, and logs what happened (research-brief-claude)
- Scene 3: Two products on the same model can differ in reliability, because harness design rivals model choice (research-brief-gemini)
- Scene 4: A sales operations team handles 3,000 discount requests a month, and asks for a five-line summary (illustrative case from the segment plan) (segment7)
- Scene 5: A refused tool call does not end the run; the model is told and usually tries another route or reports that it is stuck (research-brief-claude)
- Scene 5: In some toolkits an allowed list approves tools in advance and does not remove the others (research-brief-claude)
- Scene 5: The discount agent has two read-only tools, get_request and check_policy, and never changes a price (illustrative case from the segment plan) (segment7)
- Scene 6: Early versions of Anthropic's research agent kept searching after they had enough and looked for sources that did not exist (research-brief-claude)
- Scene 6: Eight steps, sixty seconds and fifty cents as starting limits (research-brief-gemini)
- Scene 6: Limits come from observed runs, since a tight limit ends good runs with no answer (research-brief-claude)
- Scene 6: Check the spend before each model call (research-brief-gemini)
- Scene 7: Request 310 and the output fields request_id, discount, decision and policy_rule (illustrative case from the segment plan) (segment7)
- Scene 8: A gate in code that tests steps and time, then budget, then the tool list, then the hand-back threshold (research-brief-gemini)
- Scene 8: Eight steps, sixty seconds and fifty cents as the values in the gate (research-brief-gemini)
- Scene 8: The budget test runs before the coming model call (research-brief-gemini)
- Scene 8: Deterministic checks run in microseconds at near-zero cost, and a prompt cannot persuade them (research-brief-gemini)
- Scene 8: Discounts above 30 percent go to a person; request 326 asks for 40 percent (illustrative case from the segment plan) (segment7)
- Scene 9: One agent took 20 minutes and $9 and the game did not respond; a full harness took six hours and $200 and the game could be played (research-brief-claude)
- Scene 9: Every component in a harness encodes an assumption about what the model cannot do, and the harness was simplified as models improved (research-brief-claude)

## Contradictions and the side taken

- Scene 6: Eight steps, sixty seconds and fifty cents as starting limits. Contradiction: research-brief-openai suggests "max_tool_calls=5 and a 60-second total time"; research-brief-claude uses max_turns=30 with a budget of 0.50 and says "the $0.50 is illustrative". Side taken: Kept eight, sixty and fifty cents as illustrative values, and the narration calls them only a starting point.
- Scene 6: Check the spend before each model call. Contradiction: research-brief-claude, on the Claude Agent SDK: "The budget is checked after each reply, so spending can pass the cap by the cost of one reply". Side taken: Check before each call, because a check after the reply lets the last call pass the budget.
- Scene 8: Eight steps, sixty seconds and fifty cents as the values in the gate. Contradiction: research-brief-openai suggests "max_tool_calls=5 and a 60-second total time"; research-brief-claude uses max_turns=30 with a budget of 0.50 and says "the $0.50 is illustrative". Side taken: Same illustrative values as the scene on limits, where the narration calls them a starting point.
- Scene 8: The budget test runs before the coming model call. Contradiction: research-brief-claude, on the Claude Agent SDK: "The budget is checked after each reply, so spending can pass the cap by the cost of one reply". Side taken: Check before the call. The gate also adds the likely cost of that call, because testing only the money already spent (spent_usd >= 0.50) would still let the last call pass the budget.

## MONITOR flags

- Scene 9: One agent took 20 minutes and $9 and the game did not respond; a full harness took six hours and $200 and the game could be played

## Topic and learning outcomes

- Topic: A simple harness, and when you need one: where a prompt alone is enough; the tools an agent may use; limits on steps, time and cost; checks on inputs and outputs
- Learning outcome: Identify examples from your own work where a goal-oriented prompt is enough, and where the work needs an agent in a simple harness with step, time and cost limits and checks on inputs and outputs (supported; built-in time and cost limits partly supported)
