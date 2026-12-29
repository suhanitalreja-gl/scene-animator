# Provenance: Segment 4, Goals Before Steps

Module: Prompting, Discovery and Evaluations. Documents cited: research-brief-chatgpt, research-brief-claude, research-brief-gemini.
Scene numbers match the scenes in the video. Agreement counts how many documents carry the claim. Fill the last column during audit.

## Claims by scene

| Scene | Claim | Documents | Agreement | Source as cited | Contradiction | MONITOR | Human check |
|---|---|---|---|---|---|---|---|
| 3 | Illustrative case: a health insurer's clinical reviewer receives a forty-page prior-authorisation request judged against five coverage criteria; all details and figures invented | research-brief-chatgpt | 1 | not cited in the document |  |  | |
| 3 | A useful, checkable first result is a first milestone and a baseline for later attempts (stated as practice) | research-brief-chatgpt, research-brief-claude, research-brief-gemini | 3 | not cited in the document | Claude brief: “First milestone” is the unit's framing. The sources support it only in the sense that output quality depends on the brief before tools are added. |  | |
| 3 | Start with the simplest approach and add complexity only when needed | research-brief-chatgpt, research-brief-claude, research-brief-gemini | 3 | https://www.anthropic.com/research/building-effective-agents 2024-12-19 |  |  | |
| 3 | Illustrative: a one-page summary separating what the file states from open items | research-brief-chatgpt | 1 | not cited in the document |  |  | |
| 3 | A useful draft proves neither a root cause nor that a production workflow will work | research-brief-chatgpt | 1 | https://www.gov.uk/service-manual/agile-delivery/how-the-discovery-phase-works |  |  | |
| 4 | Scripting each step underuses an agent and breaks when inputs differ from the scripted sequence | research-brief-gemini, research-brief-chatgpt | 2 | https://platform.claude.com/docs/en/agents-and-tools/agent-skills/best-practices |  |  | |
| 4 | Goal-style is the default for open work; explicit steps where order or policy is mandatory | research-brief-chatgpt, research-brief-claude, research-brief-gemini | 3 | not cited in the document | Claude brief: Anthropic says “Claude responds well to clear, explicit instructions” and recommends sequential numbered steps “when the order or completeness of steps matters”; Microsoft says “Leave as little to interpretation as possible.” |  | |
| 4 | Match the level of specificity to the task's fragility and variability | research-brief-gemini | 1 | https://platform.claude.com/docs/en/agents-and-tools/agent-skills/best-practices |  |  | |
| 4 | Illustrative: steps version (extract diagnosis, list treatments, fill template) against goal version (evidence for and against five criteria, cited by page, citations verified) | research-brief-claude, research-brief-chatgpt | 2 | not cited in the document |  |  | |
| 4 | No controlled study ranks goal-style against instruction-style prompting | research-brief-chatgpt, research-brief-claude, research-brief-gemini | 3 | not cited in the document |  |  | |
| 4 | Over-specific guidance can hinder results on some models (one OpenAI developer post, September 2026, about one model) | research-brief-chatgpt | 1 | https://developers.openai.com/blog/rethinking-skills-and-prompts-for-gpt-6-astra 2026-09-11 |  | yes | |
| 4 | What Prompts Don't Say (2025) found performance fell in some software tasks as more requirements were specified | research-brief-claude, research-brief-gemini | 2 | https://arxiv.org/abs/2505.13360 2025-10-07 | Claude brief quotes performance “can drop by 19% as we specify more requirements”; Gemini brief cites the same paper for unspecified requirements being 22.6 percent less likely to be implemented. |  | |
| 5 | A request a colleague with minimal context could not act on is likely to confuse the model too | research-brief-claude, research-brief-gemini, research-brief-chatgpt | 3 | https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/claude-prompting-best-practices |  |  | |
| 5 | A good delegation gives the decision to inform, the audience, the sources, forbidden actions and the condition for returning, and leaves search order open | research-brief-chatgpt | 1 | not cited in the document |  |  | |
| 5 | Delegation asks for more precision on the outcome and the limits | research-brief-claude, research-brief-chatgpt | 2 | not cited in the document |  |  | |
| 5 | Illustrative: support the reviewer's authorisation decision using only the request, clinical notes and coverage policy, mark missing evidence, ask before querying patient records, draft only | research-brief-chatgpt | 1 | not cited in the document |  |  | |
| 5 | A written limit grants no authority; the application enforces permissions and the client keeps the decision | research-brief-chatgpt | 1 | https://learn.microsoft.com/en-us/azure/cloud-adoption-framework/ai-agents/business-strategy-plan |  |  | |
| 6 | Illustrative: a request to summarise a prior-authorisation file leaves target, measure and stopping rule open | research-brief-chatgpt | 1 | not cited in the document |  |  | |
| 6 | Agents quietly commit to plausible but unintended task framings (paraphrased) | research-brief-chatgpt | 1 | https://arxiv.org/abs/2605.09698 2026-05-10 |  |  | |
| 6 | A May 2026 benchmark of data-science agents found obscuring a prediction target or evaluation objective lowered performance across 51 target tasks, 61 objective tasks and five agents | research-brief-chatgpt | 1 | https://arxiv.org/abs/2605.09698 2026-05-10 |  |  | |
| 6 | A benchmark of underspecified software tasks (v3 February 2026) found models almost never ask unless prompted to | research-brief-claude | 1 | https://arxiv.org/abs/2502.13069 2026-02-21 |  |  | |
| 6 | In the data-science benchmark agents also mistimed their questions | research-brief-chatgpt | 1 | https://arxiv.org/abs/2605.09698 2026-05-10 |  |  | |
| 6 | Stopping too early and running too long have other causes as well | research-brief-chatgpt, research-brief-gemini | 2 | not cited in the document |  |  | |

## Single-source claims

- Scene 3: Illustrative case: a health insurer's clinical reviewer receives a forty-page prior-authorisation request judged against five coverage criteria; all details and figures invented (research-brief-chatgpt)
- Scene 3: Illustrative: a one-page summary separating what the file states from open items (research-brief-chatgpt)
- Scene 3: A useful draft proves neither a root cause nor that a production workflow will work (research-brief-chatgpt)
- Scene 4: Match the level of specificity to the task's fragility and variability (research-brief-gemini)
- Scene 4: Over-specific guidance can hinder results on some models (one OpenAI developer post, September 2026, about one model) (research-brief-chatgpt)
- Scene 5: A good delegation gives the decision to inform, the audience, the sources, forbidden actions and the condition for returning, and leaves search order open (research-brief-chatgpt)
- Scene 5: Illustrative: support the reviewer's authorisation decision using only the request, clinical notes and coverage policy, mark missing evidence, ask before querying patient records, draft only (research-brief-chatgpt)
- Scene 5: A written limit grants no authority; the application enforces permissions and the client keeps the decision (research-brief-chatgpt)
- Scene 6: Illustrative: a request to summarise a prior-authorisation file leaves target, measure and stopping rule open (research-brief-chatgpt)
- Scene 6: Agents quietly commit to plausible but unintended task framings (paraphrased) (research-brief-chatgpt)
- Scene 6: A May 2026 benchmark of data-science agents found obscuring a prediction target or evaluation objective lowered performance across 51 target tasks, 61 objective tasks and five agents (research-brief-chatgpt)
- Scene 6: A benchmark of underspecified software tasks (v3 February 2026) found models almost never ask unless prompted to (research-brief-claude)
- Scene 6: In the data-science benchmark agents also mistimed their questions (research-brief-chatgpt)

## Contradictions and the side taken

- Scene 3: A useful, checkable first result is a first milestone and a baseline for later attempts (stated as practice). Contradiction: Claude brief: “First milestone” is the unit's framing. The sources support it only in the sense that output quality depends on the brief before tools are added.. Side taken: Stated as practice without labelling it a course convention (OD-4)..
- Scene 4: Goal-style is the default for open work; explicit steps where order or policy is mandatory. Contradiction: Claude brief: Anthropic says “Claude responds well to clear, explicit instructions” and recommends sequential numbered steps “when the order or completeness of steps matters”; Microsoft says “Leave as little to interpretation as possible.”. Side taken: Goal-style as the default for open work, explicit steps where order or policy is mandatory, no ranking claimed (OD-4, reconciliation contradiction 6)..
- Scene 4: What Prompts Don't Say (2025) found performance fell in some software tasks as more requirements were specified. Contradiction: Claude brief quotes performance “can drop by 19% as we specify more requirements”; Gemini brief cites the same paper for unspecified requirements being 22.6 percent less likely to be implemented.. Side taken: No figure narrated; the narration says performance fell in some software tasks..

## MONITOR flags

- Scene 4: Over-specific guidance can hinder results on some models (one OpenAI developer post, September 2026, about one model)

## Topic and learning outcomes

- Topic: 4. Why Goal-Oriented Prompting Is the Preferred Mode for Agents (4.1 Prompting as the first milestone; 4.2 Instruction-style vs. goal-style prompting; 4.3 Delegation instead of dictation; 4.4 What goes wrong with vague prompts)
- Learning outcome: Understand why merely prompting or interacting with such an Agentic LLM represents the first accomplishment, and understand then why Goal-oriented Prompting (GCS) is the preferred mode to prompt Agents (partly supported in all three briefs: the first accomplishment is a program decision, and the preference for goals is contested, OD-4; stated as practice)
