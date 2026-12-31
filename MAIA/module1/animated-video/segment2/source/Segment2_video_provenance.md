# Provenance: Segment 2, What an Agent Is

Module: Foundations and Prompting for Agents. Documents cited: research-brief-claude, research-brief-gemini, research-brief-openai, segment2.
Scene numbers match the scenes in the video. Agreement counts how many documents carry the claim. Fill the last column during audit.

## Claims by scene

| Scene | Claim | Documents | Agreement | Source as cited | Contradiction | MONITOR | Human check |
|---|---|---|---|---|---|---|---|
| 1 | A chat model answers once and waits for the person; an agent directs its own next actions toward a goal | research-brief-claude, research-brief-gemini, research-brief-openai | 3 | https://www.anthropic.com/engineering/building-effective-agents 2026-12-28 |  |  | |
| 3 | An agent is a language model that runs tools in a loop to reach a goal | research-brief-claude, research-brief-gemini, research-brief-openai | 3 | https://simonwillison.net/2025/Sep/18/agents/ 2025-09-18 |  |  | |
| 3 | A model on its own only generates text; tools let it query live data or act on software | research-brief-claude, research-brief-gemini, research-brief-openai | 3 | https://www.anthropic.com/engineering/building-effective-agents 2026-12-28 |  |  | |
| 4 | The model never runs the tool itself; the surrounding software runs it and passes the result back | research-brief-claude, research-brief-gemini, research-brief-openai | 3 | https://code.claude.com/docs/en/agent-sdk/agent-loop 2026-12-28 |  |  | |
| 4 | The surrounding software can refuse a tool request or pause it for a person's approval | research-brief-claude, research-brief-gemini | 2 | https://openai.github.io/openai-agents-python/running_agents/ 2026-12-28 |  |  | |
| 4 | Instructions in a prompt are not enforced, so a rule that must always hold belongs in the application code | research-brief-claude, research-brief-gemini | 2 | https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/prompting-claude-opus-5-6 2026-12-28 |  |  | |
| 5 | Memory is part of what makes an agent, alongside the model, the loop and the tools | research-brief-gemini, research-brief-openai, research-brief-claude | 3 | https://www.anthropic.com/engineering/building-effective-agents 2026-12-28 | research-brief-claude: "OpenAI's guide names three foundations, and memory is not one of them: model, tools, instructions" |  | |
| 5 | The model keeps nothing between calls; the history is sent back to it at each step | research-brief-claude, research-brief-gemini | 2 | https://platform.claude.com/docs/en/claude_api_primer 2026-12-28 |  |  | |
| 5 | Memory works within a run (the growing history) and across runs (saved files), and the second is optional | research-brief-claude, research-brief-gemini | 2 | https://platform.claude.com/docs/en/agents-and-tools/tool-use/memory-tool 2026-12-28 |  |  | |
| 5 | Near the context limit older history is summarized, and early instructions can be lost | research-brief-claude, research-brief-gemini | 2 | https://code.claude.com/docs/en/agent-sdk/agent-loop 2026-12-28 |  |  | |
| 6 | In a chat the person picks the next step; in a fixed workflow, code written in advance does | research-brief-claude, research-brief-gemini | 2 | https://www.anthropic.com/engineering/building-effective-agents 2026-12-28 |  |  | |
| 6 | A fixed workflow is consistent on well-defined tasks and brittle on cases outside its path | research-brief-claude, research-brief-gemini | 2 | https://openai.com/business/guides-and-resources/a-practical-guide-to-building-ai-agents/ 2026-12-28 |  |  | |
| 6 | Anthropic uses workflow as the alternative to an agent; OpenAI describes an agent as managing a workflow | research-brief-claude | 1 | https://openai.com/business/guides-and-resources/a-practical-guide-to-building-ai-agents/ 2026-12-28 | research-brief-claude: "for Anthropic it is the alternative to an agent, while OpenAI describes an agent as managing a workflow" |  | |
| 6 | A fixed workflow has bounded, predictable cost and is easier to audit than an agent | research-brief-gemini | 1 | https://www.anthropic.com/research/building-effective-agents 2026-12-28 |  |  | |
| 7 | In an agent the model decides the next step from what the last one returned, and the steps cannot be listed in advance | research-brief-claude, research-brief-gemini, research-brief-openai | 3 | https://www.anthropic.com/engineering/building-effective-agents 2026-12-28 |  |  | |
| 7 | Illustrative case from the segment plan, invented for the module and told as a case to picture: 900 system access requests a month; request 118 is a contractor asking for the customer database with no manager approval; the policy asks for manager approval for every contractor and sends any request for administrator rights to a person | segment2 | 1 | not cited in the document |  |  | |
| 7 | The same input can give different results, so an agent is tested over several trials and many cases | research-brief-claude, research-brief-gemini | 2 | https://anthropic.com/engineering/demystifying-evals-for-ai-agents 2026-12-28 |  |  | |
| 8 | Agents used about four times as many tokens as chats, in Anthropic's own data from June 2025 | research-brief-claude | 1 | https://www.anthropic.com/engineering/multi-agent-research-system 2025-06-13 |  | yes | |
| 8 | The history is sent back to the model at each step, so early tokens are billed again | research-brief-claude, research-brief-gemini | 2 | https://openai.com/index/unrolling-the-codex-agent-loop/ 2026-01-23 |  |  | |
| 8 | Errors can compound over an agent's steps | research-brief-claude, research-brief-gemini | 2 | https://www.anthropic.com/engineering/building-effective-agents 2026-12-28 |  |  | |
| 8 | Anthropic and OpenAI both advise starting with the simplest thing that works | research-brief-claude, research-brief-gemini | 2 | https://www.anthropic.com/engineering/building-effective-agents 2026-12-28 |  |  | |
| 8 | OpenAI's three signs that an agent is worth it: complex judgment, rules that are hard to maintain, heavy use of unstructured text | research-brief-claude, research-brief-gemini | 2 | https://openai.com/business/guides-and-resources/a-practical-guide-to-building-ai-agents/ 2026-12-28 |  |  | |

## Single-source claims

- Scene 6: Anthropic uses workflow as the alternative to an agent; OpenAI describes an agent as managing a workflow (research-brief-claude)
- Scene 6: A fixed workflow has bounded, predictable cost and is easier to audit than an agent (research-brief-gemini)
- Scene 7: Illustrative case from the segment plan, invented for the module and told as a case to picture: 900 system access requests a month; request 118 is a contractor asking for the customer database with no manager approval; the policy asks for manager approval for every contractor and sends any request for administrator rights to a person (segment2)
- Scene 8: Agents used about four times as many tokens as chats, in Anthropic's own data from June 2025 (research-brief-claude)

## Contradictions and the side taken

- Scene 5: Memory is part of what makes an agent, alongside the model, the loop and the tools. Contradiction: research-brief-claude: "OpenAI's guide names three foundations, and memory is not one of them: model, tools, instructions". Side taken: Memory is taught as part of the definition because the module inputs say so; the test that separates an agent from a workflow is who picks the next step.
- Scene 6: Anthropic uses workflow as the alternative to an agent; OpenAI describes an agent as managing a workflow. Contradiction: research-brief-claude: "for Anthropic it is the alternative to an agent, while OpenAI describes an agent as managing a workflow". Side taken: Workflow is defined once, in Anthropic's sense, as steps written in advance; both uses are named because both parties are public.

## MONITOR flags

- Scene 8: Agents used about four times as many tokens as chats, in Anthropic's own data from June 2025

## Topic and learning outcomes

- Topic: What an agent is: a model in a loop with tools and memory; chat against fixed workflow against agent
- Learning outcome: Understand how agents extend the core capabilities of LLMs, and what an agent really is: a model in a loop with tools and memory, as distinct from a chat or a fixed workflow (partly supported: memory is not part of every definition; the distinction from chat and workflow is supported)
