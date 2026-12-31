# Provenance: Segment 2, Prompts as Files

Module: Context and Process Mapping. Documents cited: research-brief-chatgpt, research-brief-claude, research-brief-gemini.
Scene numbers match the scenes in the video. Agreement counts how many documents carry the claim. Fill the last column during audit.

## Claims by scene

| Scene | Claim | Documents | Agreement | Source as cited | Contradiction | MONITOR | Human check |
|---|---|---|---|---|---|---|---|
| 1 | Slightly different copies of a prompt circulate across chats and documents and produce inconsistent outputs (practitioner observation, not a controlled measurement) | research-brief-gemini | 1 | https://legalbriefs.deloitte.com/post/102mk05/agentic-skills-the-next-step-in-making-legal-ai-genuinely-operational undated, accessed 2026-12-29 |  |  | |
| 1 | Four near-copies is a typical situation drawn for the scene, not a measured count | research-brief-gemini | 1 | not cited in the document |  |  | |
| 3 | A prompt file is a standalone Markdown file holding a tested prompt, stored outside the chat, reviewable in Git and reusable with new inputs | research-brief-chatgpt, research-brief-claude, research-brief-gemini | 3 | https://code.visualstudio.com/blogs/2025/03/26/custom-instructions 2025-03-26 |  |  | |
| 3 | Always-loaded files such as AGENTS.md apply on every run, while prompt files are called on demand | research-brief-claude, research-brief-gemini | 2 | https://developers.openai.com/codex/skills undated, accessed 2026-12-29 |  |  | |
| 3 | Always-loaded files consume tokens on every request, so task-specific instructions belong elsewhere | research-brief-gemini | 1 | https://code.claude.com/docs/en/memory undated, accessed 2026-12-29 |  |  | |
| 4 | Standing instructions stay fixed in the file and only case inputs change at run time | research-brief-claude, research-brief-gemini | 2 | not cited in the document |  |  | |
| 4 | A file removes wording variance but not inference variance | research-brief-claude | 1 | https://arxiv.org/abs/2411.10541 2024-11-15 |  |  | |
| 4 | Tags separate instructions from untrusted run-time content | research-brief-gemini | 1 | https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/claude-prompting-best-practices undated, accessed 2026-12-29 |  |  | |
| 4 | The clothing retailer, normalize-sku.md and the supplier row that says to ignore the size rules are an illustrative case | research-brief-gemini | 1 | not cited in the document |  |  | |
| 5 | Markdown is legible to people, structured for models and comparable line by line in Git | research-brief-chatgpt, research-brief-claude, research-brief-gemini | 3 | https://arxiv.org/abs/2411.10541 2024-11-15 |  |  | |
| 5 | The changed size mapping is an illustrative case | research-brief-gemini | 1 | not cited in the document |  |  | |
| 6 | Headings, bulleted and numbered lists organize instructions better than dense paragraphs, and code blocks suit exact schemas or commands | research-brief-gemini | 1 | https://code.claude.com/docs/en/memory undated, accessed 2026-12-29 | 2.4 Markdown elements | Not supported | none |  | |
| 6 | Wide tables are easy to misalign, so tables stay small (practice; the effect on models is untested) | research-brief-claude, research-brief-gemini | 2 | not cited in the document |  |  | |
| 6 | The contents of normalize-sku.md are illustrative | research-brief-gemini | 1 | not cited in the document |  |  | |
| 7 | He et al. (2024) gave GPT-3.5 and GPT-4 models the same content in plain text, Markdown, JSON and YAML, and format alone changed accuracy | research-brief-claude, research-brief-gemini | 2 | https://arxiv.org/abs/2411.10541 2024-11-15 |  |  | |
| 7 | GPT-4 favoured Markdown and GPT-3.5 Turbo favoured JSON; the authors are from Microsoft and MIT | research-brief-gemini | 1 | https://arxiv.org/html/2411.10541v1 2024-11-15 |  |  | |
| 7 | No format is proven best for model accuracy | research-brief-claude, research-brief-gemini | 2 | https://arxiv.org/html/2411.10541v1 2024-11-15 | Popular prompt guides claim LLMs follow Markdown well |  | |
| 8 | Longer instruction files consume more context and reduce adherence | research-brief-claude, research-brief-gemini | 2 | https://code.claude.com/docs/en/memory undated, accessed 2026-12-29 |  |  | |
| 8 | A single prompt file has no bundled reference files and must be invoked manually | research-brief-claude, research-brief-gemini | 2 | https://code.visualstudio.com/blogs/2025/03/26/custom-instructions 2025-03-26 |  |  | |
| 8 | The retailer’s size charts, fabric guide and new team member are illustrative | research-brief-gemini | 1 | not cited in the document |  |  | |

## Single-source claims

- Scene 1: Slightly different copies of a prompt circulate across chats and documents and produce inconsistent outputs (practitioner observation, not a controlled measurement) (research-brief-gemini)
- Scene 1: Four near-copies is a typical situation drawn for the scene, not a measured count (research-brief-gemini)
- Scene 3: Always-loaded files consume tokens on every request, so task-specific instructions belong elsewhere (research-brief-gemini)
- Scene 4: A file removes wording variance but not inference variance (research-brief-claude)
- Scene 4: Tags separate instructions from untrusted run-time content (research-brief-gemini)
- Scene 4: The clothing retailer, normalize-sku.md and the supplier row that says to ignore the size rules are an illustrative case (research-brief-gemini)
- Scene 5: The changed size mapping is an illustrative case (research-brief-gemini)
- Scene 6: Headings, bulleted and numbered lists organize instructions better than dense paragraphs, and code blocks suit exact schemas or commands (research-brief-gemini)
- Scene 6: The contents of normalize-sku.md are illustrative (research-brief-gemini)
- Scene 7: GPT-4 favoured Markdown and GPT-3.5 Turbo favoured JSON; the authors are from Microsoft and MIT (research-brief-gemini)
- Scene 8: The retailer’s size charts, fabric guide and new team member are illustrative (research-brief-gemini)

## Contradictions and the side taken

- Scene 6: Headings, bulleted and numbered lists organize instructions better than dense paragraphs, and code blocks suit exact schemas or commands. Contradiction: 2.4 Markdown elements | Not supported | none. Side taken: the narration teaches the elements as working practice, with a reason for each, and claims no measured effect.
- Scene 7: No format is proven best for model accuracy. Contradiction: Popular prompt guides claim LLMs follow Markdown well. Side taken: the controlled study; Markdown is taught as the right format for people and Git, with accuracy left to a test on the model in use.

## MONITOR flags

None.

## Topic and learning outcomes

- Topic: Reusable Prompt Files and Markdown
- Learning outcome: Understand how a reusable prompt file turns a good GCS prompt into a repeatable process, and why the Markdown (.md) file format matters: it is readable by both people and LLMs, and easy to version and share (ChatGPT brief: High, reuse; Claude brief: Partly supported, run variance remains; Gemini brief: Partly supported, Markdown accuracy)
