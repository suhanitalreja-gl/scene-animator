# Provenance: Segment 9, Catching Hallucinations

Module: Prompting, Discovery and Evaluations. Documents cited: research-brief-chatgpt, research-brief-claude, research-brief-gemini.
Scene numbers match the scenes in the video. Agreement counts how many documents carry the claim. Fill the last column during audit.

## Claims by scene

| Scene | Claim | Documents | Agreement | Source as cited | Contradiction | MONITOR | Human check |
|---|---|---|---|---|---|---|---|
| 3 | A hallucination is a generated statement presented as fact without adequate support or in conflict with the evidence | research-brief-chatgpt, research-brief-claude | 2 | https://arxiv.org/abs/2401.00396 2023-12-31 |  |  | |
| 3 | Grounded output can contain "unsupported or contradictory claims" (RAGTruth, Niu et al.) | research-brief-chatgpt | 1 | https://arxiv.org/abs/2401.00396 2023-12-31 |  |  | |
| 3 | The four types (fabricated fact, wrong attribution, unsupported inference, outdated information), each with its check; more than one label can apply to one sentence | research-brief-chatgpt, research-brief-claude, research-brief-gemini | 3 | https://arxiv.org/abs/2311.05232 2023-11-09 | research-brief-claude, mapping the unit's types to Huang et al.: wrong attribution is 'Partial: not a top-level category', and outdated knowledge is treated as a cause ('LLMs' parametric knowledge cannot be updated in real-time'). research-brief-gemini says the types 'map cleanly'. |  | |
| 3 | The HR policy assistant, its carry-over sentence, the circular, the travel policy and the late-approval inference are an illustrative case | research-brief-chatgpt | 1 | not cited in the document |  |  | |
| 4 | Request a locator, open it, and check support; a citation can point to a passage that does not support the statement | research-brief-chatgpt, research-brief-claude | 2 | https://platform.claude.com/docs/en/test-and-evaluate/strengthen-guardrails/reduce-hallucinations |  |  | |
| 4 | A matching passage agrees on entity, date, quantity, scope and speaker | research-brief-chatgpt | 1 | not cited in the document |  |  | |
| 4 | Grounded output can still contain unsupported or contradictory claims | research-brief-chatgpt | 1 | https://arxiv.org/abs/2401.00396 2023-12-31 |  |  | |
| 4 | The carry-over case; the leave policy, travel policy and HR circulars are illustrative documents | research-brief-chatgpt | 1 | not cited in the document |  |  | |
| 5 | Sampling several responses and flagging claims that differ between them (SelfCheckGPT); matching guesses are possible | research-brief-chatgpt, research-brief-claude, research-brief-gemini | 3 | https://arxiv.org/abs/2303.08896 2023-03-15 |  |  | |
| 5 | Consistency checks miss errors repeated every time ("does not help when LLM outputs are systematically bad", Farquhar et al.) | research-brief-claude, research-brief-gemini | 2 | https://pmc.ncbi.nlm.nih.gov/articles/PMC11186750 2024-06-19 |  |  | |
| 5 | Model judges show "position, verbosity, and self-enhancement biases" (Zheng et al.) | research-brief-chatgpt, research-brief-claude, research-brief-gemini | 3 | https://arxiv.org/abs/2306.05685 2023-06-09 |  |  | |
| 5 | Validate a judge against human or expert labels | research-brief-claude, research-brief-chatgpt | 2 | https://hamel.dev/blog/posts/evals-faq/ 2026-09-18 |  |  | |
| 5 | "Combine metrics with human judgment"; review high-impact statements in full and sample the rest; a sample cannot certify unchecked cases | research-brief-chatgpt | 1 | https://developers.openai.com/api/docs/guides/evaluation-best-practices |  |  | |
| 5 | Several runs agreeing on the carry-over date would not supply the missing policy passage | research-brief-chatgpt | 1 | not cited in the document |  |  | |
| 6 | Permit the model to admit uncertainty; extract quotes and cite them for each claim; use only the provided documents (Reduce hallucinations documentation) | research-brief-claude | 1 | https://platform.claude.com/docs/en/test-and-evaluate/strengthen-guardrails/reduce-hallucinations |  |  | |
| 6 | Ground strictly in provided sources and explicitly permit abstention ("state that the information is not available") | research-brief-gemini | 1 | https://ai.google.dev/gemini-api/docs/prompting-strategies 2026-10-13 |  |  | |
| 6 | Accuracy-only grading "reward[s] guessing over acknowledging uncertainty" | research-brief-claude, research-brief-chatgpt | 2 | https://openai.com/index/why-language-models-hallucinate/ 2025-09-05 |  |  | |
| 6 | The five checklist items (source, locator, speaker and date or unknown; extra claims checked beyond the gold set; unsupported causes as testable hypotheses; both scores recomputed on the edited version; an authorised reviewer resolves or accepts what remains) | research-brief-chatgpt | 1 | not cited in the document |  |  | |
| 6 | An asserted cause (a travel claim failing for a missing receipt) restated as a hypothesis that the rejection code could confirm | research-brief-chatgpt | 1 | not cited in the document |  |  | |
| 6 | Grounding reduces unsupported claims and does not remove them | research-brief-claude, research-brief-chatgpt | 2 | not cited in the document |  |  | |

## Single-source claims

- Scene 3: Grounded output can contain "unsupported or contradictory claims" (RAGTruth, Niu et al.) (research-brief-chatgpt)
- Scene 3: The HR policy assistant, its carry-over sentence, the circular, the travel policy and the late-approval inference are an illustrative case (research-brief-chatgpt)
- Scene 4: A matching passage agrees on entity, date, quantity, scope and speaker (research-brief-chatgpt)
- Scene 4: Grounded output can still contain unsupported or contradictory claims (research-brief-chatgpt)
- Scene 4: The carry-over case; the leave policy, travel policy and HR circulars are illustrative documents (research-brief-chatgpt)
- Scene 5: "Combine metrics with human judgment"; review high-impact statements in full and sample the rest; a sample cannot certify unchecked cases (research-brief-chatgpt)
- Scene 5: Several runs agreeing on the carry-over date would not supply the missing policy passage (research-brief-chatgpt)
- Scene 6: Permit the model to admit uncertainty; extract quotes and cite them for each claim; use only the provided documents (Reduce hallucinations documentation) (research-brief-claude)
- Scene 6: Ground strictly in provided sources and explicitly permit abstention ("state that the information is not available") (research-brief-gemini)
- Scene 6: The five checklist items (source, locator, speaker and date or unknown; extra claims checked beyond the gold set; unsupported causes as testable hypotheses; both scores recomputed on the edited version; an authorised reviewer resolves or accepts what remains) (research-brief-chatgpt)
- Scene 6: An asserted cause (a travel claim failing for a missing receipt) restated as a hypothesis that the rejection code could confirm (research-brief-chatgpt)

## Contradictions and the side taken

- Scene 3: The four types (fabricated fact, wrong attribution, unsupported inference, outdated information), each with its check; more than one label can apply to one sentence. Contradiction: research-brief-claude, mapping the unit's types to Huang et al.: wrong attribution is 'Partial: not a top-level category', and outdated knowledge is treated as a cause ('LLMs' parametric knowledge cannot be updated in real-time'). research-brief-gemini says the types 'map cleanly'.. Side taken: Taught as the unit's working categories, each tied to a check, with no claim about frequency (OD-7, reconciliation contradiction 8)..

## MONITOR flags

None.

## Topic and learning outcomes

- Topic: 8. Evaluating LLM Outputs and Managing Hallucinations, second half: 8.5 Hallucination types; 8.6 Detecting hallucinations outside the gold set; 8.7 Remediation before sharing
- Learning outcome: 8. Evaluate LLM outputs and manage hallucinations: identify and remediate hallucinations before outputs are shared, for outputs outside the gold test-set (Supported in the ChatGPT and Claude briefs; partly supported in the Gemini brief, rolled up at 8.5). The four types are working categories with no frequency claim (OD-7).
