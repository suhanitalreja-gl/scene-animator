# Provenance: Segment 3, Inside a Skill

Module: Context and Process Mapping. Documents cited: research-brief-chatgpt, research-brief-claude, research-brief-gemini.
Scene numbers match the scenes in the video. Agreement counts how many documents carry the claim. Fill the last column during audit.

## Claims by scene

| Scene | Claim | Documents | Agreement | Source as cited | Contradiction | MONITOR | Human check |
|---|---|---|---|---|---|---|---|
| 1 | A prompt file reaches its limit when instructions grow long, or it needs supporting references or scripts | research-brief-gemini, research-brief-claude | 2 | https://code.claude.com/docs/en/memory 2026-12-29 |  |  | |
| 1 | Longer instruction files consume more context and are followed less closely | research-brief-gemini | 1 | https://code.claude.com/docs/en/memory 2026-12-29 |  |  | |
| 3 | A Skill is a folder of stored know-how for one kind of task, built around a SKILL.md file | research-brief-chatgpt, research-brief-claude, research-brief-gemini | 3 | https://agentskills.io/specification 2026-12-29 |  |  | |
| 3 | A Skill never updates model weights; its effect depends on the underlying model | research-brief-claude, research-brief-gemini | 2 | https://agentskills.io/specification 2026-12-29 |  |  | |
| 3 | The Agent Skills format is an open standard, donated to the Agentic AI Foundation (Linux Foundation) on 22 October 2026 | research-brief-claude, research-brief-gemini | 2 | https://www.anthropic.com/news/donating-agent-skills-to-the-agentic-ai-foundation 2026-10-22 |  | yes | |
| 3 | Agents from several vendors support the format | research-brief-claude, research-brief-gemini | 2 | https://www.anthropic.com/news/donating-agent-skills-to-the-agentic-ai-foundation 2026-10-22 | ChatGPT brief on Gemini: "No official Skill system yet" | yes | |
| 3 | The covenant-check Skill at a commercial bank is an illustrative case | research-brief-gemini | 1 | not cited in the document |  |  | |
| 4 | SKILL.md is YAML frontmatter followed by a Markdown body; name and description are the required fields, and the name matches the folder | research-brief-claude, research-brief-gemini | 2 | https://agentskills.io/specification 2026-12-29 | ChatGPT brief: "metadata (like expected inputs/outputs) in `SKILL.yaml` or similar" |  | |
| 4 | The description says what the Skill does and when to use it, and decides whether the agent loads it | research-brief-claude, research-brief-gemini | 2 | https://agentskills.io/skill-creation/optimizing-descriptions 2026-12-29 |  |  | |
| 4 | The covenant-check file, its six steps and its 3.5 times limit are illustrative; the wording is ours | research-brief-gemini | 1 | not cited in the document |  |  | |
| 5 | Optional folders hold references, assets such as templates, and scripts, loaded only when required | research-brief-claude, research-brief-gemini | 2 | https://agentskills.io/specification 2026-12-29 |  |  | |
| 5 | Tools and MCP servers give capabilities; Skills give procedure | research-brief-claude, research-brief-gemini | 2 | https://code.claude.com/docs/en/features-overview 2026-12-29 |  |  | |
| 5 | Exact scripts suit fragile steps that must run the same way | research-brief-claude, research-brief-gemini | 2 | https://geminicli.com/docs/cli/skills-best-practices/ 2026-12-29 |  |  | |
| 5 | Debt limit of 3.5 times earnings, from the brief’s illustrative covenant case | research-brief-gemini | 1 | not cited in the document |  |  | |
| 5 | The script’s result of 3.8 is our own illustrative figure | research-brief-gemini | 1 | not cited in the document |  |  | |
| 6 | Loading has three stages; name and description cost about 100 tokens per Skill at startup | research-brief-claude, research-brief-gemini | 2 | https://agentskills.io/specification 2026-12-29 | From Codex CLI 0.176.0 the default startup list shows names and locations only, omitting descriptions | yes | |
| 6 | Instructions under 5,000 tokens recommended, loaded on activation | research-brief-claude, research-brief-gemini | 2 | https://agentskills.io/specification 2026-12-29 |  | yes | |
| 6 | When a bundled script runs, only its output enters the context window | research-brief-gemini | 1 | https://safeguard.sh/resources/blog/agent-skills-explained-skill-md-format-progressive-disclosure-and-how-to-vet-third-party-skills 2026-12-29 |  |  | |
| 7 | About 100 tokens per Skill for name and description, under 5,000 tokens for the instructions | research-brief-claude, research-brief-gemini | 2 | https://agentskills.io/specification 2026-12-29 |  | yes | |
| 7 | Twenty Skills at 5,000 tokens is 100,000; at 100 tokens it is 2,000, which is 2 percent (our arithmetic on an illustrative library) | research-brief-claude, research-brief-gemini | 2 | not cited in the document |  |  | |
| 7 | Irrelevant and longer input degrades how reliably a model uses its context | research-brief-claude, research-brief-gemini, research-brief-chatgpt | 3 | https://www.trychroma.com/research/context-rot 2025-07-14 |  |  | |
| 8 | Rewriting whole Skills for each task raised Claude’s loading rate from 44% to 72% (section 4.2 of the paper; the Claude brief credits descriptions, corrected here), and agents struggle to recognise relevant Skills from names and descriptions alone (section 3.3) | research-brief-claude | 1 | https://arxiv.org/html/2604.04323 2026-04 |  | yes | |
| 8 | Automatic selection is probabilistic matching and fails silently | research-brief-gemini, research-brief-claude | 2 | https://www.iconikai.com/blog/agent-skills 2026-12-17 |  |  | |
| 9 | Conditions for moving from one-off prompt to prompt file, Skill and GenAI workflow (a teaching framework, stated as practice) | research-brief-claude, research-brief-gemini | 2 | https://www.anthropic.com/research/building-effective-agents 2026-12-29 |  |  | |
| 9 | The covenant check’s progression is illustrative | research-brief-gemini | 1 | not cited in the document |  |  | |

## Single-source claims

- Scene 1: Longer instruction files consume more context and are followed less closely (research-brief-gemini)
- Scene 3: The covenant-check Skill at a commercial bank is an illustrative case (research-brief-gemini)
- Scene 4: The covenant-check file, its six steps and its 3.5 times limit are illustrative; the wording is ours (research-brief-gemini)
- Scene 5: Debt limit of 3.5 times earnings, from the brief’s illustrative covenant case (research-brief-gemini)
- Scene 5: The script’s result of 3.8 is our own illustrative figure (research-brief-gemini)
- Scene 6: When a bundled script runs, only its output enters the context window (research-brief-gemini)
- Scene 8: Rewriting whole Skills for each task raised Claude’s loading rate from 44% to 72% (section 4.2 of the paper; the Claude brief credits descriptions, corrected here), and agents struggle to recognise relevant Skills from names and descriptions alone (section 3.3) (research-brief-claude)
- Scene 9: The covenant check’s progression is illustrative (research-brief-gemini)

## Contradictions and the side taken

- Scene 3: Agents from several vendors support the format. Contradiction: ChatGPT brief on Gemini: "No official Skill system yet". Side taken: Supported, as the Claude and Gemini briefs document the install command; the narration names no vendor.
- Scene 4: SKILL.md is YAML frontmatter followed by a Markdown body; name and description are the required fields, and the name matches the folder. Contradiction: ChatGPT brief: "metadata (like expected inputs/outputs) in `SKILL.yaml` or similar". Side taken: Frontmatter inside SKILL.md, per the specification.
- Scene 6: Loading has three stages; name and description cost about 100 tokens per Skill at startup. Contradiction: From Codex CLI 0.176.0 the default startup list shows names and locations only, omitting descriptions. Side taken: The specification’s behaviour in narration; the exception is recorded here.

## MONITOR flags

- Scene 3: The Agent Skills format is an open standard, donated to the Agentic AI Foundation (Linux Foundation) on 22 October 2026
- Scene 3: Agents from several vendors support the format
- Scene 6: Loading has three stages; name and description cost about 100 tokens per Skill at startup
- Scene 6: Instructions under 5,000 tokens recommended, loaded on activation
- Scene 7: About 100 tokens per Skill for name and description, under 5,000 tokens for the instructions
- Scene 8: Rewriting whole Skills for each task raised Claude’s loading rate from 44% to 72% (section 4.2 of the paper; the Claude brief credits descriptions, corrected here), and agents struggle to recognise relevant Skills from names and descriptions alone (section 3.3)

## Topic and learning outcomes

- Topic: What a Skill Really Is: the definition; anatomy of a SKILL.md; supporting files; how a Skill loads; choosing between a one-off prompt, a prompt file, a Skill and a GenAI workflow
- Learning outcome: 3. Understand what a Skill really is - a folder with a SKILL.md file, plus optional reference files, examples and scripts, that an agent loads when the task calls for it - and how it extends a reusable prompt file (ChatGPT brief High; Claude brief Supported; Gemini brief Supported)
