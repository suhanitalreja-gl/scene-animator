# Provenance: Segment 3, The Agent Loop

Module: Prompting, Discovery and Evaluations. Documents cited: research-brief-chatgpt, research-brief-claude, research-brief-gemini.
Scene numbers match the scenes in the video. Agreement counts how many documents carry the claim. Fill the last column during audit.

## Claims by scene

| Scene | Claim | Documents | Agreement | Source as cited | Contradiction | MONITOR | Human check |
|---|---|---|---|---|---|---|---|
| 3 | Reason, act, observe, decide; a controller supplies execution and exit conditions | research-brief-chatgpt, research-brief-gemini | 2 | https://openai.com/business/guides-and-resources/a-practical-guide-to-building-ai-agents/ 2026-01-15 |  |  | |
| 3 | The stages are a teaching decomposition; a run can finish without a tool | research-brief-chatgpt | 1 | https://openai.com/business/guides-and-resources/a-practical-guide-to-building-ai-agents/ |  |  | |
| 3 | ReAct, published October 2022, interleaves reasoning and action; an agent receives an observation | research-brief-chatgpt, research-brief-gemini | 2 | https://arxiv.org/abs/2210.03629 2022-10-06 |  |  | |
| 3 | In the published ALFWorld run the first countertop has no knife and the agent moves to the second | research-brief-chatgpt | 1 | https://arxiv.org/abs/2210.03629 2022-10-06 |  |  | |
| 4 | Each set of tool results feeds back to the model for the next decision | research-brief-claude, research-brief-gemini, research-brief-chatgpt | 3 | https://code.claude.com/docs/en/agent-sdk/agent-loop |  |  | |
| 4 | A search hit is a lead; an empty result may reflect the query or scope | research-brief-chatgpt | 1 | https://arxiv.org/abs/2305.14627 2023-05-24 |  |  | |
| 4 | A closed cabinet observation and a knife found on countertop two, in the published run | research-brief-chatgpt | 1 | https://arxiv.org/abs/2210.03629 2022-10-06 |  |  | |
| 5 | Four exits (goal met, step or budget limit, error, human input) are set outside the model | research-brief-chatgpt, research-brief-claude, research-brief-gemini | 3 | https://openai.com/business/guides-and-resources/a-practical-guide-to-building-ai-agents/ |  |  | |
| 5 | Turn and budget limits live in the code around the model | research-brief-claude | 1 | https://code.claude.com/docs/en/agent-sdk/agent-loop |  |  | |
| 5 | Always bound autonomous loops; a budget checked after an iteration can be exceeded during it | research-brief-chatgpt | 1 | https://learn.microsoft.com/en-us/agent-framework/agents/looping 2026-12-18 |  |  | |
| 5 | Hitting a limit tells why work stopped without establishing that the task passed; store the exit reason with the result | research-brief-chatgpt | 1 | https://www.anthropic.com/research/demystifying-evals-for-ai-agents 2026-01-09 |  |  | |
| 5 | The four endings applied to the knife run and the cap of ten actions are illustrative | research-brief-chatgpt | 1 | not cited in the document |  |  | |
| 6 | Repeated calls without a new observation can stall a loop | research-brief-chatgpt, research-brief-claude, research-brief-gemini | 3 | https://arxiv.org/abs/2210.03629 |  |  | |
| 6 | Goal drift measured in a simulation; results vary by model and prompt (Menon et al., March 2026) | research-brief-chatgpt, research-brief-gemini | 2 | https://arxiv.org/abs/2603.03258 2026-03-03 |  |  | |
| 6 | All evaluated models showed some goal drift (Arike et al., May 2025) | research-brief-claude | 1 | https://arxiv.org/abs/2505.02709 2025-05-05 |  |  | |
| 6 | Context is a finite resource; tool output consumes space needed for relevant details | research-brief-gemini, research-brief-chatgpt | 2 | https://www.anthropic.com/research/effective-context-engineering-for-ai-agents 2025-09-29 |  |  | |
| 6 | Long-running coding agents marked work finished without end-to-end checks | research-brief-gemini | 1 | https://www.anthropic.com/research/effective-harnesses-for-long-running-agents |  |  | |
| 6 | The repeated visit, the drift to the mug and the closed cabinet read as empty are illustrative variants | research-brief-chatgpt | 1 | not cited in the document |  |  | |
| 7 | Published ReAct trajectory in a household simulator (ALFWorld, Appendix D.2.1); task "put a clean knife in countertop" | research-brief-chatgpt | 1 | https://arxiv.org/abs/2210.03629 2022-10-06 |  |  | |
| 7 | Six cabinets and three drawers visited; cabinets one, three and four hold a bowl, a glass bottle and a mug; cabinets two, five and six and all three drawers closed and never opened | research-brief-chatgpt | 1 | https://arxiv.org/abs/2210.03629 |  |  | |
| 7 | Knife on countertop two, taken, cleaned at sinkbasin one, put on countertop one; "think" lines between actions; the authors say ReAct correctly finds, cleans and places the knife | research-brief-chatgpt | 1 | https://arxiv.org/abs/2210.03629 |  |  | |
| 7 | A closed cabinet supplies no evidence about its contents; ask which decision would change if the action had failed; a replay, no new execution | research-brief-chatgpt | 1 | https://arxiv.org/abs/2210.03629 |  |  | |

## Single-source claims

- Scene 3: The stages are a teaching decomposition; a run can finish without a tool (research-brief-chatgpt)
- Scene 3: In the published ALFWorld run the first countertop has no knife and the agent moves to the second (research-brief-chatgpt)
- Scene 4: A search hit is a lead; an empty result may reflect the query or scope (research-brief-chatgpt)
- Scene 4: A closed cabinet observation and a knife found on countertop two, in the published run (research-brief-chatgpt)
- Scene 5: Turn and budget limits live in the code around the model (research-brief-claude)
- Scene 5: Always bound autonomous loops; a budget checked after an iteration can be exceeded during it (research-brief-chatgpt)
- Scene 5: Hitting a limit tells why work stopped without establishing that the task passed; store the exit reason with the result (research-brief-chatgpt)
- Scene 5: The four endings applied to the knife run and the cap of ten actions are illustrative (research-brief-chatgpt)
- Scene 6: All evaluated models showed some goal drift (Arike et al., May 2025) (research-brief-claude)
- Scene 6: Long-running coding agents marked work finished without end-to-end checks (research-brief-gemini)
- Scene 6: The repeated visit, the drift to the mug and the closed cabinet read as empty are illustrative variants (research-brief-chatgpt)
- Scene 7: Published ReAct trajectory in a household simulator (ALFWorld, Appendix D.2.1); task "put a clean knife in countertop" (research-brief-chatgpt)
- Scene 7: Six cabinets and three drawers visited; cabinets one, three and four hold a bowl, a glass bottle and a mug; cabinets two, five and six and all three drawers closed and never opened (research-brief-chatgpt)
- Scene 7: Knife on countertop two, taken, cleaned at sinkbasin one, put on countertop one; "think" lines between actions; the authors say ReAct correctly finds, cleans and places the knife (research-brief-chatgpt)
- Scene 7: A closed cabinet supplies no evidence about its contents; ask which decision would change if the action had failed; a replay, no new execution (research-brief-chatgpt)

## Contradictions and the side taken

None.

## MONITOR flags

None.

## Topic and learning outcomes

- Topic: 3. The Agent Loop: 3.1 the loop's anatomy (reason, act, observe, decide, repeat or stop); 3.2 reading tool results; 3.3 stopping conditions; 3.4 how loops fail; 3.5 walking through a live trace
- Learning outcome: Get a first glimpse of the agent loop: reason, call a tool, read the result, decide the next step, stop (supported in all three briefs; no source supports a quantified loss from failed loops, so none is stated)
