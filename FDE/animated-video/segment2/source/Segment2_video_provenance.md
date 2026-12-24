# Provenance: Segment 2, From Model to Agent

Module: Prompting, Discovery and Evaluations. Documents cited: module-inputs, research-brief-chatgpt, research-brief-claude, research-brief-gemini.
Scene numbers match the scenes in the video. Agreement counts how many documents carry the claim. Fill the last column during audit.

## Claims by scene

| Scene | Claim | Documents | Agreement | Source as cited | Contradiction | MONITOR | Human check |
|---|---|---|---|---|---|---|---|
| 3 | Each text generation request is independent and stateless; the application resends earlier text | research-brief-chatgpt, research-brief-claude, research-brief-gemini | 3 | https://developers.openai.com/api/docs/guides/conversation-state undated |  |  | |
| 3 | Researchers tracing knowledge cutoffs (March 2024) found the effective date can differ by topic from the reported cutoff | research-brief-chatgpt | 1 | https://arxiv.org/abs/2403.12958 2024-03-19 |  | yes | |
| 3 | A model can describe an action, and only a tool performs it | research-brief-gemini, research-brief-claude, research-brief-chatgpt | 3 | https://platform.claude.com/docs/en/agents-and-tools/tool-use/how-tool-use-works undated |  |  | |
| 4 | Anthropic (December 2024): in agents, LLMs dynamically direct their own processes and tool usage | research-brief-claude, research-brief-gemini, research-brief-chatgpt | 3 | https://www.anthropic.com/research/building-effective-agents 2024-12-19 |  |  | |
| 4 | Simon Willison (September 2025): an LLM agent runs tools in a loop to achieve a goal | research-brief-claude | 1 | https://simonwillison.net/2025/Sep/18/agents/ 2025-09-18 |  |  | |
| 4 | OpenAI's guide to building agents names the components model, tools and instructions | research-brief-chatgpt, research-brief-claude | 2 | https://openai.com/business/guides-and-resources/a-practical-guide-to-building-ai-agents/ undated | One brief dates the guide 15 January 2026; another says the PDF carries no publication date. |  | |
| 4 | Descriptions differ on whether a store that outlasts the session is a required part of an agent | research-brief-chatgpt | 1 | https://www.anthropic.com/research/components-of-agent-memory 2026-11-06 |  |  | |
| 4 | At least one agent service offers persistent memory as an optional built-in tool | research-brief-claude | 1 | https://learn.microsoft.com/en-us/azure/foundry/agents/overview 2026-12-11 | Memory is contested: the Gemini brief treats memory as one of four core components; the ChatGPT brief finds the definition defensible only if memory includes working state; the Claude brief shows Microsoft treating memory as an optional built-in tool. |  | |
| 5 | A tool call is a structured request naming an available operation and its arguments; a controller routes a permitted request and returns its result | research-brief-chatgpt, research-brief-claude, research-brief-gemini | 3 | https://openai.com/business/guides-and-resources/a-practical-guide-to-building-ai-agents/ undated |  |  | |
| 5 | The model calls a tool when the request maps to that tool's described capability | research-brief-claude, research-brief-gemini | 2 | https://platform.claude.com/docs/en/agents-and-tools/tool-use/overview undated |  |  | |
| 5 | Four kinds of tool, search, code execution, API and file access | research-brief-chatgpt, research-brief-claude | 2 | https://openai.com/business/guides-and-resources/a-practical-guide-to-building-ai-agents/ undated |  |  | |
| 5 | A proposed call and a confirmed change are different observations; check the returned evidence | research-brief-chatgpt | 1 | https://www.anthropic.com/research/demystifying-evals-for-ai-agents 2026-01-09 |  |  | |
| 6 | Working state (messages, tool results, scratchpad) against memory retained for later sessions in a file or store and brought back by retrieval | research-brief-chatgpt, research-brief-claude, research-brief-gemini | 3 | https://www.anthropic.com/research/components-of-agent-memory 2026-11-06 |  | yes | |
| 6 | Long-term memory is an optional extra; conversation history is built-in short-term memory | research-brief-claude | 1 | https://simonwillison.net/2025/Sep/18/agents/ 2025-09-18 |  |  | |
| 6 | A stored note can be stale and a summary can omit a condition; keep the source and its date | research-brief-chatgpt | 1 | https://www.anthropic.com/research/components-of-agent-memory 2026-11-06 |  |  | |
| 7 | The four stages (agentic chat assistant, GenAI workflow, agentic workflow, autonomous agent), in the unit's wording | module-inputs, research-brief-chatgpt, research-brief-claude, research-brief-gemini | 4 | not cited in the document |  |  | |
| 7 | Anthropic (December 2024): workflows run through predefined code paths; agents let the model direct the process | research-brief-claude, research-brief-gemini | 2 | https://www.anthropic.com/research/building-effective-agents 2024-12-19 |  |  | |
| 7 | Feng, McDonald and Zhang (June 2025, Knight First Amendment Institute): five levels by the user's oversight role, operator to observer | research-brief-claude, research-brief-gemini | 2 | https://arxiv.org/abs/2506.12469 2025-06-14 |  |  | |
| 7 | A fixed workflow may allow less discretion than a chat assistant, so the stages do not climb as a ladder. The four ticket triage versions are illustrative | research-brief-chatgpt, research-brief-gemini | 2 | https://www.anthropic.com/research/building-effective-agents 2024-12-19 |  |  | |

## Single-source claims

- Scene 3: Researchers tracing knowledge cutoffs (March 2024) found the effective date can differ by topic from the reported cutoff (research-brief-chatgpt)
- Scene 4: Simon Willison (September 2025): an LLM agent runs tools in a loop to achieve a goal (research-brief-claude)
- Scene 4: Descriptions differ on whether a store that outlasts the session is a required part of an agent (research-brief-chatgpt)
- Scene 4: At least one agent service offers persistent memory as an optional built-in tool (research-brief-claude)
- Scene 5: A proposed call and a confirmed change are different observations; check the returned evidence (research-brief-chatgpt)
- Scene 6: Long-term memory is an optional extra; conversation history is built-in short-term memory (research-brief-claude)
- Scene 6: A stored note can be stale and a summary can omit a condition; keep the source and its date (research-brief-chatgpt)

## Contradictions and the side taken

- Scene 4: OpenAI's guide to building agents names the components model, tools and instructions. Contradiction: One brief dates the guide 15 January 2026; another says the PDF carries no publication date.. Side taken: No date is spoken for the guide.
- Scene 4: At least one agent service offers persistent memory as an optional built-in tool. Contradiction: Memory is contested: the Gemini brief treats memory as one of four core components; the ChatGPT brief finds the definition defensible only if memory includes working state; the Claude brief shows Microsoft treating memory as an optional built-in tool.. Side taken: Keeps the unit's wording, a model in a loop with tools and memory, and says that designs differ on the persistent store. The triage agent reading a ticket and querying the configuration database is illustrative.

## MONITOR flags

- Scene 3: Researchers tracing knowledge cutoffs (March 2024) found the effective date can differ by topic from the reported cutoff
- Scene 6: Working state (messages, tool results, scratchpad) against memory retained for later sessions in a file or store and brought back by retrieval

## Topic and learning outcomes

- Topic: 2. From LLM to Agent: what a plain LLM can't do; the agent definition, a model in a loop with tools and memory; tools and how the model chooses one; short-term and long-term memory; the autonomy spectrum
- Learning outcome: Understand how Agentic LLMs (or Agents) extend the core capabilities of LLMs, and what agents really are, a model in a loop with tools and memory (partly supported in the ChatGPT and Gemini briefs; the Claude brief supports the extension and partly supports memory)
