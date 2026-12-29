# Provenance: Segment 3, The Agent Loop

Module: Foundations and Prompting for Agents. Documents cited: research-brief-claude, research-brief-gemini, research-brief-openai, segment3.
Scene numbers match the scenes in the video. Agreement counts how many documents carry the claim. Fill the last column during audit.

## Claims by scene

| Scene | Claim | Documents | Agreement | Source as cited | Contradiction | MONITOR | Human check |
|---|---|---|---|---|---|---|---|
| 1 | An agent is a short piece of code that repeats until the model answers; the whole pattern fits in a dozen or so lines | research-brief-claude, research-brief-gemini, research-brief-openai | 3 | https://code.claude.com/docs/en/agent-sdk/agent-loop 2026-12-28 | claude: "The whole pattern fits in about 15 lines." gemini: "a 15–30 line raw SDK loop" |  | |
| 2 | Claim 204 is the module's shared illustrative case, not a reported event | segment3 | 1 | not cited in the document |  |  | |
| 3 | Every step is another model call, so tokens and latency build up per step (calculated example in the brief, doubling the steps roughly triples an uncached bill) | research-brief-claude, research-brief-gemini | 2 | https://openai.com/index/unrolling-the-codex-agent-loop/ 2026-01-23 |  |  | |
| 3 | One pass through the loop is a step; a run goes from the request to the final result | research-brief-claude, research-brief-gemini | 2 | https://code.claude.com/docs/en/agent-sdk/agent-loop 2026-12-28 | "the Claude Agent SDK calls it a \"turn\", but OpenAI's Codex team uses \"turn\" for everything between a user's message and the final reply" |  | |
| 4 | The loop is reason, call a tool, read the result, decide, stop | research-brief-claude, research-brief-gemini, research-brief-openai | 3 | https://code.claude.com/docs/en/agent-sdk/agent-loop 2026-12-28 |  |  | |
| 4 | The pattern is known as reason and act, from the ReAct paper | research-brief-claude, research-brief-gemini | 2 | https://arxiv.org/abs/2210.03629 2022-10-06 |  |  | |
| 4 | The model never runs the tool; it asks, and the surrounding code runs it | research-brief-claude, research-brief-gemini, research-brief-openai | 3 | https://platform.claude.com/docs/en/agents-and-tools/tool-use/handle-tool-calls 2026-12-28 |  |  | |
| 4 | The model keeps nothing between calls, so the full history is sent each time | research-brief-claude, research-brief-gemini | 2 | https://platform.claude.com/docs/en/claude_api_primer 2026-12-28 |  |  | |
| 5 | The shape of the loop (history, model call, exit test, tool run, results appended, cap of ten steps), adapted and shortened from the brief's Excerpt A; variable names and the "out_of_steps" label are ours | research-brief-claude, research-brief-gemini, research-brief-openai | 3 | https://platform.claude.com/docs/en/build-with-claude/handling-stop-reasons 2026-12-28 |  |  | |
| 5 | Anthropic signals a tool request with stop_reason "tool_use" | research-brief-claude, research-brief-gemini | 2 | https://platform.claude.com/docs/en/build-with-claude/handling-stop-reasons 2026-12-28 |  | yes | |
| 5 | The loop is small; limits, approvals and logs are what a team must add around it (inference in the brief) | research-brief-claude | 1 | https://code.claude.com/docs/en/agent-sdk/agent-loop 2026-12-28 |  |  | |
| 5 | With OpenAI, the code looks for function_call items in the response output | research-brief-claude, research-brief-gemini, research-brief-openai | 3 | https://developers.openai.com/api/docs/guides/function-calling 2026-12-28 |  | yes | |
| 6 | Claim 204: hotel, two nights, $380, receipt attached; the policy allows hotels up to $200 a night; $190 a night, so approve (illustrative case from the plan) | segment3 | 1 | not cited in the document |  |  | |
| 6 | Two tool calls and a final answer make three steps, the shape of the purchase order trace | research-brief-claude | 1 | https://code.claude.com/docs/en/agent-sdk/agent-loop 2026-12-28 |  |  | |
| 7 | A run can end done, give up, or hand back to a person | research-brief-claude, research-brief-gemini, research-brief-openai | 3 | https://www.anthropic.com/engineering/building-effective-agents 2026-12-28 | claude: "no source opened counts exactly three, and the list leaves out the case where the harness stops the run"; gemini: "real API and harness loops add a fourth category of hard infrastructure stops" |  | |
| 7 | Claim 999 is not in the file; claim 219 is a conference fee of $640; the policy sends any claim above $500 to a person (illustrative case from the plan) | segment3 | 1 | not cited in the document |  |  | |
| 7 | To the loop's exit test, all three endings look the same, a reply with no tool request (inference from the excerpt) | research-brief-claude, research-brief-gemini | 2 | https://platform.claude.com/docs/en/build-with-claude/handling-stop-reasons 2026-12-28 |  |  | |
| 8 | A step, time or cost limit stops a run from outside, a fourth kind of ending | research-brief-claude, research-brief-gemini | 2 | https://code.claude.com/docs/en/agent-sdk/agent-loop 2026-12-28 | The inputs name three ways a run ends; claude: "A better teaching set is four: done, gave up, handed back, stopped by a limit or error" |  | |
| 8 | The history is resent at each step, so length costs money | research-brief-claude, research-brief-gemini | 2 | https://openai.com/index/unrolling-the-codex-agent-loop/ 2026-01-23 |  |  | |
| 8 | An early version of Anthropic's research agent looked endlessly for sources that did not exist | research-brief-claude | 1 | https://www.anthropic.com/engineering/multi-agent-research-system 2025-06-13 |  |  | |
| 8 | The Claude Agent SDK sets no step limit unless asked, while OpenAI's Agents SDK stops at 10 by default | research-brief-claude | 1 | https://openai.github.io/openai-agents-python/running_agents/ 2026-12-28 |  | yes | |
| 8 | The final text-only reply counts as a step, so a limit equal to the number of tool steps ends the run without an answer | research-brief-claude | 1 | https://code.claude.com/docs/en/agent-sdk/agent-loop 2026-12-28 |  |  | |
| 8 | Claim 204 took two tool calls and three steps (illustrative case from the plan) | segment3 | 1 | not cited in the document |  |  | |
| 9 | APEX-Agents (Mercor, version 3, February 2026) set tasks in investment banking, consulting and law, with up to 250 steps for each agent | research-brief-claude | 1 | https://arxiv.org/pdf/2601.14242v3 2026-02-23 |  | yes | |
| 9 | 0.0% to 29.8% of runs hit the cap, by model, while 40.3% to 62.2% scored zero; the models are superseded | research-brief-claude | 1 | https://arxiv.org/pdf/2601.14242v3 2026-02-23 |  | yes | |
| 9 | For most models the usual failure was a run that finished normally with a wrong answer; a "success" result means only that the loop ended | research-brief-claude | 1 | https://code.claude.com/docs/en/agent-sdk/agent-loop 2026-12-28 |  |  | |

## Single-source claims

- Scene 2: Claim 204 is the module's shared illustrative case, not a reported event (segment3)
- Scene 5: The loop is small; limits, approvals and logs are what a team must add around it (inference in the brief) (research-brief-claude)
- Scene 6: Claim 204: hotel, two nights, $380, receipt attached; the policy allows hotels up to $200 a night; $190 a night, so approve (illustrative case from the plan) (segment3)
- Scene 6: Two tool calls and a final answer make three steps, the shape of the purchase order trace (research-brief-claude)
- Scene 7: Claim 999 is not in the file; claim 219 is a conference fee of $640; the policy sends any claim above $500 to a person (illustrative case from the plan) (segment3)
- Scene 8: An early version of Anthropic's research agent looked endlessly for sources that did not exist (research-brief-claude)
- Scene 8: The Claude Agent SDK sets no step limit unless asked, while OpenAI's Agents SDK stops at 10 by default (research-brief-claude)
- Scene 8: The final text-only reply counts as a step, so a limit equal to the number of tool steps ends the run without an answer (research-brief-claude)
- Scene 8: Claim 204 took two tool calls and three steps (illustrative case from the plan) (segment3)
- Scene 9: APEX-Agents (Mercor, version 3, February 2026) set tasks in investment banking, consulting and law, with up to 250 steps for each agent (research-brief-claude)
- Scene 9: 0.0% to 29.8% of runs hit the cap, by model, while 40.3% to 62.2% scored zero; the models are superseded (research-brief-claude)
- Scene 9: For most models the usual failure was a run that finished normally with a wrong answer; a "success" result means only that the loop ended (research-brief-claude)

## Contradictions and the side taken

- Scene 1: An agent is a short piece of code that repeats until the model answers; the whole pattern fits in a dozen or so lines. Contradiction: claude: "The whole pattern fits in about 15 lines." gemini: "a 15–30 line raw SDK loop". Side taken: "about a dozen", because the excerpt shown in this segment is twelve lines long.
- Scene 3: One pass through the loop is a step; a run goes from the request to the final result. Contradiction: "the Claude Agent SDK calls it a \"turn\", but OpenAI's Codex team uses \"turn\" for everything between a user's message and the final reply". Side taken: say step for one pass and never turn, because the vendors use turn in two senses.
- Scene 7: A run can end done, give up, or hand back to a person. Contradiction: claude: "no source opened counts exactly three, and the list leaves out the case where the harness stops the run"; gemini: "real API and harness loops add a fourth category of hard infrastructure stops". Side taken: three endings the agent chooses here, then the stop imposed from outside in the next scene, as the user confirmed at gate 1.
- Scene 8: A step, time or cost limit stops a run from outside, a fourth kind of ending. Contradiction: The inputs name three ways a run ends; claude: "A better teaching set is four: done, gave up, handed back, stopped by a limit or error". Side taken: three the agent chooses, plus the limit, as the user confirmed at gate 1.

## MONITOR flags

- Scene 5: Anthropic signals a tool request with stop_reason "tool_use"
- Scene 5: With OpenAI, the code looks for function_call items in the response output
- Scene 8: The Claude Agent SDK sets no step limit unless asked, while OpenAI's Agents SDK stops at 10 by default
- Scene 9: APEX-Agents (Mercor, version 3, February 2026) set tasks in investment banking, consulting and law, with up to 250 steps for each agent
- Scene 9: 0.0% to 29.8% of runs hit the cap, by model, while 40.3% to 62.2% scored zero; the models are superseded

## Topic and learning outcomes

- Topic: The agent loop in code: reason, call a tool, read the result, decide the next step, stop; the three ways a run ends (done, give up, hand back to a person)
- Learning outcome: LO3: Trace one run of the agent loop in code: reason, call a tool, read the result, decide the next step, stop (supported; the three endings are partly supported, and two briefs add the stop imposed from outside)
