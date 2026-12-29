# Provenance: Segment 5, Goal, Context, Success

Module: Prompting, Discovery and Evaluations. Documents cited: research-brief-chatgpt, research-brief-claude, research-brief-gemini.
Scene numbers match the scenes in the video. Agreement counts how many documents carry the claim. Fill the last column during audit.

## Claims by scene

| Scene | Claim | Documents | Agreement | Source as cited | Contradiction | MONITOR | Human check |
|---|---|---|---|---|---|---|---|
| 3 | Illustrative case, invented for teaching: a bank’s periodic KYC review of a business customer that declared 200,000 dollars expected monthly turnover and has averaged about 500,000 over the last six months | research-brief-chatgpt | 1 | not cited in the document |  |  | |
| 3 | A Goal is one outcome and the decision it serves; two aims in one request may be traded off by the agent without telling us (stated as practice; providers support an explicit goal, never exactly one) | research-brief-chatgpt, research-brief-claude, research-brief-gemini | 3 | https://ai.google.dev/gemini-api/docs/prompting-strategies 2026-12-24 |  |  | |
| 3 | Illustrative rewrite: “review this customer and fix our onboarding checks” becomes a one-page review memo so the compliance officer can decide whether to escalate | research-brief-chatgpt | 1 | not cited in the document |  |  | |
| 3 | Separate objectives that need unrelated evidence or different decision owners | research-brief-chatgpt | 1 | https://www.gov.uk/service-manual/agile-delivery/how-the-discovery-phase-works 2016-08-04 |  |  | |
| 4 | Context supplies background, reader, scope, format, tone, what to avoid, and the sources with their roles | research-brief-chatgpt, research-brief-claude, research-brief-gemini | 3 | https://learn.microsoft.com/en-us/copilot/security/prompting-tips 2026-06-02 |  |  | |
| 4 | Anthropic’s guidance says giving the reason behind a rule lets the model generalise beyond the bare rule | research-brief-gemini, research-brief-claude | 2 | https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/claude-prompting-best-practices 2026-12-24 |  |  | |
| 4 | Google’s guidance advises putting long documents at the top of the prompt and the instruction at the end | research-brief-gemini | 1 | https://aistudio.google.com/docs/prompting-strategies 2026-12-24 |  |  | |
| 4 | A source’s role limits what it can establish; an intended process is no evidence that a given case followed it | research-brief-chatgpt | 1 | https://www.gov.uk/service-manual/user-research/user-research-in-discovery 2016-11-18 |  |  | |
| 4 | Illustrative documents and roles: onboarding file for what the customer declared, transaction export for recorded activity, bank KYC policy for required checks (adapted from the ChatGPT brief’s source-role example, per OD-21) | research-brief-chatgpt | 1 | not cited in the document |  |  | |
| 5 | A success criterion is a condition a reviewer can inspect, covering required content, evidence, uncertainty handling and an exit rule | research-brief-chatgpt, research-brief-claude, research-brief-gemini | 3 | not cited in the document |  |  | |
| 5 | Anthropic advises defining measurable success criteria before testing and refining a prompt | research-brief-claude, research-brief-gemini | 2 | https://platform.claude.com/docs/en/test-and-evaluate/define-success 2026-12-24 |  | yes | |
| 5 | OpenAI advises combining metrics with human judgement | research-brief-chatgpt | 1 | https://developers.openai.com/api/docs/guides/evaluation-best-practices 2026-12-24 |  |  | |
| 5 | Formatting checks cannot establish that a cited passage supports a claim | research-brief-chatgpt | 1 | https://arxiv.org/abs/2305.14627 2023-05-24 |  |  | |
| 5 | Illustrative rewrite: “make it accurate” becomes a document and locator for each client fact, a label for each hypothesis, listed disconfirming evidence, unresolved figures left unknown, and a stop after the supplied documents | research-brief-chatgpt | 1 | not cited in the document |  |  | |
| 6 | Illustrative template: Goal, prepare a deliverable so a decision maker can decide a question; Context, for an audience use named sources and their roles within limits; Success, include required elements, verify locators, mark unknowns, stop at a condition (stated as practice) | research-brief-chatgpt | 1 | not cited in the document |  |  | |
| 6 | Illustrative worked rewrite of “Analyse these documents and tell me what’s wrong” into Goal, Context and Success for the KYC review (documents illustrative, per OD-21) | research-brief-chatgpt, research-brief-gemini | 2 | not cited in the document |  |  | |
| 6 | Documents placed first, then the goal, context and pass conditions | research-brief-gemini | 1 | not cited in the document |  |  | |
| 6 | A better-specified request can still fail; compare both versions on the same evidence and grading rules before inferring improvement | research-brief-chatgpt | 1 | https://developers.openai.com/api/docs/guides/evaluation-best-practices 2026-12-24 |  |  | |
| 7 | Diagnostic mapping (a heuristic, stated as one): wrong decision target suggests a Goal edit; unapproved source or wrong audience suggests a Context edit; untestable ending suggests a Success edit; try one change and rerun comparable cases | research-brief-chatgpt, research-brief-claude | 2 | not cited in the document |  |  | |
| 7 | Illustrative: a draft memo proposing new onboarding controls misses the requested decision, so the Goal is restored | research-brief-chatgpt | 1 | not cited in the document |  |  | |
| 7 | Anthropic memory simulation, 6 November 2026: the initial version captured 41 of 57 graded facts; revised instructions, separate pages per contract and verbatim term capture yielded 57 of 57; storage design and instructions changed together, so the gain cannot be attributed to a single change | research-brief-chatgpt | 1 | https://www.anthropic.com/research/components-of-agent-memory 2026-11-06 |  | yes | |
| 7 | If the right passage was absent, truncated or overlooked, rewriting the goal alone may achieve little; check inputs | research-brief-chatgpt | 1 | https://arxiv.org/abs/2307.03172 2023-07-06 |  |  | |

## Single-source claims

- Scene 3: Illustrative case, invented for teaching: a bank’s periodic KYC review of a business customer that declared 200,000 dollars expected monthly turnover and has averaged about 500,000 over the last six months (research-brief-chatgpt)
- Scene 3: Illustrative rewrite: “review this customer and fix our onboarding checks” becomes a one-page review memo so the compliance officer can decide whether to escalate (research-brief-chatgpt)
- Scene 3: Separate objectives that need unrelated evidence or different decision owners (research-brief-chatgpt)
- Scene 4: Google’s guidance advises putting long documents at the top of the prompt and the instruction at the end (research-brief-gemini)
- Scene 4: A source’s role limits what it can establish; an intended process is no evidence that a given case followed it (research-brief-chatgpt)
- Scene 4: Illustrative documents and roles: onboarding file for what the customer declared, transaction export for recorded activity, bank KYC policy for required checks (adapted from the ChatGPT brief’s source-role example, per OD-21) (research-brief-chatgpt)
- Scene 5: OpenAI advises combining metrics with human judgement (research-brief-chatgpt)
- Scene 5: Formatting checks cannot establish that a cited passage supports a claim (research-brief-chatgpt)
- Scene 5: Illustrative rewrite: “make it accurate” becomes a document and locator for each client fact, a label for each hypothesis, listed disconfirming evidence, unresolved figures left unknown, and a stop after the supplied documents (research-brief-chatgpt)
- Scene 6: Illustrative template: Goal, prepare a deliverable so a decision maker can decide a question; Context, for an audience use named sources and their roles within limits; Success, include required elements, verify locators, mark unknowns, stop at a condition (stated as practice) (research-brief-chatgpt)
- Scene 6: Documents placed first, then the goal, context and pass conditions (research-brief-gemini)
- Scene 6: A better-specified request can still fail; compare both versions on the same evidence and grading rules before inferring improvement (research-brief-chatgpt)
- Scene 7: Illustrative: a draft memo proposing new onboarding controls misses the requested decision, so the Goal is restored (research-brief-chatgpt)
- Scene 7: Anthropic memory simulation, 6 November 2026: the initial version captured 41 of 57 graded facts; revised instructions, separate pages per contract and verbatim term capture yielded 57 of 57; storage design and instructions changed together, so the gain cannot be attributed to a single change (research-brief-chatgpt)
- Scene 7: If the right passage was absent, truncated or overlooked, rewriting the goal alone may achieve little; check inputs (research-brief-chatgpt)

## Contradictions and the side taken

None.

## MONITOR flags

- Scene 5: Anthropic advises defining measurable success criteria before testing and refining a prompt
- Scene 7: Anthropic memory simulation, 6 November 2026: the initial version captured 41 of 57 graded facts; revised instructions, separate pages per contract and verbatim term capture yielded 57 of 57; storage design and instructions changed together, so the gain cannot be attributed to a single change

## Topic and learning outcomes

- Topic: 5. The GCS Pattern (Goal-Context-Success): 5.1 Goal; 5.2 Context; 5.3 Success criteria; 5.4 Anatomy of a GCS prompt; 5.5 Iterating on GCS prompts
- Learning outcome: Understand Goal-oriented prompts with the GCS (Goal-Context-Success) pattern, with clear goals, constraints, sources and a definition of success (partly supported: ChatGPT, Gemini; Claude: supported per element, the name is the program's)
