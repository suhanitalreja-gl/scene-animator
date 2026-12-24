# Provenance: Segment 6, When a Prompt Suffices

Module: Prompting, Discovery and Evaluations. Documents cited: research-brief-chatgpt, research-brief-claude, research-brief-gemini.
Scene numbers match the scenes in the video. Agreement counts how many documents carry the claim. Fill the last column during audit.

## Claims by scene

| Scene | Claim | Documents | Agreement | Source as cited | Contradiction | MONITOR | Human check |
|---|---|---|---|---|---|---|---|
| 3 | Microsoft's architecture guidance: use the lowest level of complexity that reliably meets your requirements | research-brief-chatgpt, research-brief-claude, research-brief-gemini | 3 | https://learn.microsoft.com/en-us/azure/architecture/ai-ml/guide/ai-agent-design-patterns 2026-02-12 |  | yes | |
| 3 | The five criteria (frequency, volume, integrations, need for determinism, risk) are stated as practice with no threshold; no outside source names this list (OD-6). Closest support: CAF structured predictable tasks to code, many tools or systems, security and compliance boundaries; Power Platform guidance on frequency and volume | research-brief-claude, research-brief-chatgpt | 2 | https://learn.microsoft.com/en-us/azure/cloud-adoption-framework/ai-agents/business-strategy-plan | Last-updated date of the CAF page conflicts between briefs: 2026-06-02 and 2026-04-10. | yes | |
| 3 | GenAI workflow and agentic workflow recalled in one line each, as defined earlier in the module | research-brief-chatgpt | 1 | not cited in the document |  |  | |
| 3 | Energy utility case: help wanted with outage reports and maintenance logs (illustrative case, not a real client) | research-brief-chatgpt | 1 | not cited in the document |  |  | |
| 3 | Computing an outage duration from two validated timestamps under an agreed rule is a job for ordinary code (illustrative; ChatGPT brief, 'If the task is simply to subtract two validated timestamps') | research-brief-chatgpt | 1 | not cited in the document |  |  | |
| 4 | OpenAI's January 2026 analysis of workplace use: writing, research, programming and analysis among the common uses (a usage pattern, no sufficiency claim) | research-brief-chatgpt | 1 | https://openai.com/business/guides-and-resources/chatgpt-usage-and-adoption-patterns-at-work/ 2026-01-22 |  | yes | |
| 4 | Bounded work on supplied material is a prompt candidate: one-pass summarization (Microsoft), single optimised calls usually enough (Anthropic), document search with summaries needs no agent (Microsoft CAF); no external side effects and human review (Gemini) | research-brief-chatgpt, research-brief-claude, research-brief-gemini | 3 | https://www.anthropic.com/research/building-effective-agents 2024-12-19 |  |  | |
| 4 | The five kinds of work are the unit's topic list (6.2); mapping them to a no-agent tier is an inference no source makes | research-brief-claude, research-brief-gemini | 2 | not cited in the document |  |  | |
| 4 | Utility fault note from outage report, maintenance log and inspection standard, checked by an engineer (illustrative stand-ins, OD-21; adapted from ChatGPT brief, 'Try a research brief') | research-brief-chatgpt | 1 | not cited in the document |  |  | |
| 4 | Boundary: fresh computation or a message to send means reconsider (ChatGPT brief, 'If the table needs fresh computation') | research-brief-chatgpt | 1 | not cited in the document |  |  | |
| 5 | The four signals (repeated runs, many systems, auditability, strict service levels) are stated as practice (OD-6); no source names auditability or SLAs as triggers. Support: CAF 'clear, repeatable, and follow strict rules', 'uses many tools or systems', 'crosses security and compliance boundaries' | research-brief-claude, research-brief-chatgpt, research-brief-gemini | 3 | https://learn.microsoft.com/en-us/azure/cloud-adoption-framework/ai-agents/business-strategy-plan |  | yes | |
| 5 | OpenAI: agents add value in three cases; 'Otherwise, a deterministic solution may suffice.' | research-brief-claude | 1 | https://openai.com/business/guides-and-resources/a-practical-guide-to-building-ai-agents/ | Publication date unresolved: undated in one brief, 2026-01-15 in another. | yes | |
| 5 | Defect-log acknowledgement within two working days, about forty logs a week; a weekly prompt cannot show per-log completion (illustrative numbers; ChatGPT brief, 'Suppose every incoming complaint must be acknowledged') | research-brief-chatgpt | 1 | not cited in the document |  |  | |
| 5 | Outgrowing a prompt points to a fixed workflow or code for determinism and audit, and to an agent only for open-ended work (Claude brief, 'The two exits from prompt alone lead in opposite directions'; reconciliation reversal 6) | research-brief-claude, research-brief-chatgpt | 2 | not cited in the document |  |  | |
| 5 | Validate assumptions against actual workflows (Power Platform integration requirements, last updated 2025-12-12) | research-brief-chatgpt | 1 | https://learn.microsoft.com/en-us/power-platform/architecture/key-concepts/integration-patterns/requirements 2025-12-12 |  | yes | |
| 6 | Anthropic, April 2026: context resets added for a model that ended tasks early; with a different model the behaviour disappeared; 'The resets had become dead weight.' (paraphrased in narration) | research-brief-chatgpt | 1 | https://www.anthropic.com/research/managed-agents 2026-04-08 |  |  | |
| 6 | Spoken without attribution: Anthropic names 'higher costs, and the potential for compounding errors' as the price of autonomy | research-brief-claude, research-brief-gemini | 2 | https://www.anthropic.com/research/building-effective-agents 2024-12-19 |  |  | |
| 6 | No source quantifies over-engineering losses in general; the documented case is one system and supports no waste figure | research-brief-chatgpt, research-brief-claude | 2 | not cited in the document | Claude brief cites a Gartner prediction (over 40 percent of agentic AI projects canceled by end of 2027) and Gemini cites a LENS study (about 7 percent of proposed automations unnecessary). |  | |
| 6 | Compare one reviewed summary with separate agents on fact coverage, unsupported statements, time and cost; keep an extra stage only for a measured gain or required control; mandatory review can stay when slower (illustrative stand-ins, OD-21; ChatGPT brief, 'Before adding separate agents') | research-brief-chatgpt | 1 | not cited in the document |  |  | |
| 6 | Executive urgency (here, delivery pressure before storm season, illustrative) pushes teams to over-build (Gemini brief, 'Executive urgency'); urgency as a reason to run the check is stated as practice | research-brief-gemini | 1 | not cited in the document |  |  | |

## Single-source claims

- Scene 3: GenAI workflow and agentic workflow recalled in one line each, as defined earlier in the module (research-brief-chatgpt)
- Scene 3: Energy utility case: help wanted with outage reports and maintenance logs (illustrative case, not a real client) (research-brief-chatgpt)
- Scene 3: Computing an outage duration from two validated timestamps under an agreed rule is a job for ordinary code (illustrative; ChatGPT brief, 'If the task is simply to subtract two validated timestamps') (research-brief-chatgpt)
- Scene 4: OpenAI's January 2026 analysis of workplace use: writing, research, programming and analysis among the common uses (a usage pattern, no sufficiency claim) (research-brief-chatgpt)
- Scene 4: Utility fault note from outage report, maintenance log and inspection standard, checked by an engineer (illustrative stand-ins, OD-21; adapted from ChatGPT brief, 'Try a research brief') (research-brief-chatgpt)
- Scene 4: Boundary: fresh computation or a message to send means reconsider (ChatGPT brief, 'If the table needs fresh computation') (research-brief-chatgpt)
- Scene 5: OpenAI: agents add value in three cases; 'Otherwise, a deterministic solution may suffice.' (research-brief-claude)
- Scene 5: Defect-log acknowledgement within two working days, about forty logs a week; a weekly prompt cannot show per-log completion (illustrative numbers; ChatGPT brief, 'Suppose every incoming complaint must be acknowledged') (research-brief-chatgpt)
- Scene 5: Validate assumptions against actual workflows (Power Platform integration requirements, last updated 2025-12-12) (research-brief-chatgpt)
- Scene 6: Anthropic, April 2026: context resets added for a model that ended tasks early; with a different model the behaviour disappeared; 'The resets had become dead weight.' (paraphrased in narration) (research-brief-chatgpt)
- Scene 6: Compare one reviewed summary with separate agents on fact coverage, unsupported statements, time and cost; keep an extra stage only for a measured gain or required control; mandatory review can stay when slower (illustrative stand-ins, OD-21; ChatGPT brief, 'Before adding separate agents') (research-brief-chatgpt)
- Scene 6: Executive urgency (here, delivery pressure before storm season, illustrative) pushes teams to over-build (Gemini brief, 'Executive urgency'); urgency as a reason to run the check is stated as practice (research-brief-gemini)

## Contradictions and the side taken

- Scene 3: The five criteria (frequency, volume, integrations, need for determinism, risk) are stated as practice with no threshold; no outside source names this list (OD-6). Closest support: CAF structured predictable tasks to code, many tools or systems, security and compliance boundaries; Power Platform guidance on frequency and volume. Contradiction: Last-updated date of the CAF page conflicts between briefs: 2026-06-02 and 2026-04-10.. Side taken: concept only, no date spoken.
- Scene 5: OpenAI: agents add value in three cases; 'Otherwise, a deterministic solution may suffice.'. Contradiction: Publication date unresolved: undated in one brief, 2026-01-15 in another.. Side taken: concept only, no date spoken.
- Scene 6: No source quantifies over-engineering losses in general; the documented case is one system and supports no waste figure. Contradiction: Claude brief cites a Gartner prediction (over 40 percent of agentic AI projects canceled by end of 2027) and Gemini cites a LENS study (about 7 percent of proposed automations unnecessary).. Side taken: Neither used: Gartner is a webinar-poll prediction outside the evidence window; LENS measures proposed automations, not losses. Narration says no general figure exists..

## MONITOR flags

- Scene 3: Microsoft's architecture guidance: use the lowest level of complexity that reliably meets your requirements
- Scene 3: The five criteria (frequency, volume, integrations, need for determinism, risk) are stated as practice with no threshold; no outside source names this list (OD-6). Closest support: CAF structured predictable tasks to code, many tools or systems, security and compliance boundaries; Power Platform guidance on frequency and volume
- Scene 4: OpenAI's January 2026 analysis of workplace use: writing, research, programming and analysis among the common uses (a usage pattern, no sufficiency claim)
- Scene 5: The four signals (repeated runs, many systems, auditability, strict service levels) are stated as practice (OD-6); no source names auditability or SLAs as triggers. Support: CAF 'clear, repeatable, and follow strict rules', 'uses many tools or systems', 'crosses security and compliance boundaries'
- Scene 5: OpenAI: agents add value in three cases; 'Otherwise, a deterministic solution may suffice.'
- Scene 5: Validate assumptions against actual workflows (Power Platform integration requirements, last updated 2025-12-12)

## Topic and learning outcomes

- Topic: 6. When Goal-Oriented Prompting Is Enough: 6.1 Decision framework: prompt alone vs. GenAI workflow vs. agentic workflow (judged on frequency, volume, integrations, need for determinism, and risk); 6.2 Business problems where a prompt is enough; 6.3 Signals that you've outgrown a prompt; 6.4 Over-engineering as an anti-pattern
- Learning outcome: 6. Identify examples of business problems where Goal-oriented prompting is enough and additional GenAI workflow building or Agentic workflow building is not required (partly supported in the ChatGPT and Claude briefs; supported in the Gemini brief, rolled up)
