# Provenance: Segment 8, Building a Gold Set

Module: Prompting, Discovery and Evaluations. Documents cited: research-brief-chatgpt, research-brief-claude, research-brief-gemini.
Scene numbers match the scenes in the video. Agreement counts how many documents carry the claim. Fill the last column during audit.

## Claims by scene

| Scene | Claim | Documents | Agreement | Source as cited | Contradiction | MONITOR | Human check |
|---|---|---|---|---|---|---|---|
| 3 | A paragraph can mix true and unsupported statements; fluency, correctness and citation quality are scored separately (ALCE, 2023) | research-brief-chatgpt | 1 | https://arxiv.org/abs/2305.14627 2023-05-24 |  |  | |
| 3 | Agent evaluation also checks what happened outside the text; a model may describe an action without performing it | research-brief-chatgpt | 1 | https://www.anthropic.com/research/demystifying-evals-for-ai-agents 2026-01-09 |  |  | |
| 3 | Combine metrics with human judgment | research-brief-chatgpt | 1 | https://developers.openai.com/api/docs/guides/evaluation-best-practices |  |  | |
| 3 | Fluent output comes from next-token prediction, which does not verify facts | research-brief-chatgpt, research-brief-claude, research-brief-gemini | 3 | not cited in the document |  |  | |
| 4 | A gold set is a versioned sample of inputs with vetted references and scoring instructions, holding ordinary, difficult and answer-unknown cases, with reviewers agreeing the expected answer and evidence | research-brief-chatgpt, research-brief-claude, research-brief-gemini | 3 | https://developers.openai.com/api/docs/guides/evaluation-best-practices |  |  | |
| 4 | Keep the answer key outside the model input | research-brief-chatgpt | 1 | https://www.anthropic.com/research/demystifying-evals-for-ai-agents 2026-01-09 |  |  | |
| 4 | An atomic fact is a claim small enough to verify independently (FActScore) | research-brief-chatgpt, research-brief-claude, research-brief-gemini | 3 | https://arxiv.org/abs/2305.14251 2023-05-23 |  |  | |
| 4 | The support ticket, its four gold facts (late delivery, damaged item, duplicate charge, return request) and the checked observation (no order number) held outside the key are illustrative | research-brief-chatgpt | 1 | not cited in the document |  |  | |
| 5 | The five-statement triage output is illustrative: late delivery, a failed payment, a return request, no order number, a refund issued | research-brief-chatgpt | 1 | not cited in the document |  |  | |
| 5 | A contradicting statement does not capture a gold fact (duplicate charge missing); the damaged item is an omission | research-brief-chatgpt | 1 | not cited in the document |  |  | |
| 5 | Precision = correct facts stated / all facts stated; recall = gold facts captured / all gold facts | research-brief-chatgpt, research-brief-claude, research-brief-gemini | 3 | https://developers.google.com/machine-learning/crash-course/classification/accuracy-precision-recall |  |  | |
| 5 | Precision 3 of 5 (60 percent), recall 2 of 4 (50 percent) on the illustrative ticket ledger | research-brief-chatgpt | 1 | not cited in the document |  |  | |
| 5 | Precision penalises false or fabricated statements; recall penalises missed facts | research-brief-gemini, research-brief-claude | 2 | https://arxiv.org/abs/2604.03141 2026-04-03 |  |  | |
| 6 | Keeping only the two statements that capture gold facts gives precision 2 of 2 (100 percent) and recall 2 of 4 (50 percent); a shorter response can hide omissions | research-brief-chatgpt, research-brief-gemini | 2 | not cited in the document |  |  | |
| 6 | Recall of required facts is a measure separate from precision ("whether the generated response covers the relevant facts that should be included") | research-brief-chatgpt, research-brief-gemini | 2 | https://arxiv.org/abs/2604.03141 2026-04-03 |  |  | |
| 6 | Jafari and Allan (UMass Amherst) and Iyyer (University of Maryland), April 2026, across six models, substantially better precision than recall overall (abstract); on the LongFact benchmark most models scored higher recall than precision | research-brief-gemini | 1 | https://arxiv.org/abs/2604.03141 2026-04-03 |  |  | |
| 6 | The repaired output scores 5 of 5 precision and 4 of 4 recall on this one ticket; the reason for the double charge stays unknown (illustrative) | research-brief-chatgpt | 1 | not cited in the document |  |  | |
| 7 | Seegmiller (Dartmouth College) and Preum evaluated 192 prompt-shift settings along time, user-group and geographic dimensions; even moderate shifts came with large performance drops (April 2026) | research-brief-chatgpt | 1 | https://arxiv.org/abs/2604.17650 2026-04-19 |  |  | |
| 7 | A coverage gap is a relevant case missing from the sample; distribution shift is a change in the mix of inputs relative to the sample; a high score does not show safety on all inputs | research-brief-chatgpt, research-brief-claude, research-brief-gemini | 3 | not cited in the document |  |  | |
| 7 | Sample by category, report misses by category and state what remains untested; late delivery tickets against disputed charges, a sale period and a new returns policy (illustrative) | research-brief-chatgpt, research-brief-claude | 2 | https://hamel.dev/blog/posts/evals-faq/ |  |  | |

## Single-source claims

- Scene 3: A paragraph can mix true and unsupported statements; fluency, correctness and citation quality are scored separately (ALCE, 2023) (research-brief-chatgpt)
- Scene 3: Agent evaluation also checks what happened outside the text; a model may describe an action without performing it (research-brief-chatgpt)
- Scene 3: Combine metrics with human judgment (research-brief-chatgpt)
- Scene 4: Keep the answer key outside the model input (research-brief-chatgpt)
- Scene 4: The support ticket, its four gold facts (late delivery, damaged item, duplicate charge, return request) and the checked observation (no order number) held outside the key are illustrative (research-brief-chatgpt)
- Scene 5: The five-statement triage output is illustrative: late delivery, a failed payment, a return request, no order number, a refund issued (research-brief-chatgpt)
- Scene 5: A contradicting statement does not capture a gold fact (duplicate charge missing); the damaged item is an omission (research-brief-chatgpt)
- Scene 5: Precision 3 of 5 (60 percent), recall 2 of 4 (50 percent) on the illustrative ticket ledger (research-brief-chatgpt)
- Scene 6: Jafari and Allan (UMass Amherst) and Iyyer (University of Maryland), April 2026, across six models, substantially better precision than recall overall (abstract); on the LongFact benchmark most models scored higher recall than precision (research-brief-gemini)
- Scene 6: The repaired output scores 5 of 5 precision and 4 of 4 recall on this one ticket; the reason for the double charge stays unknown (illustrative) (research-brief-chatgpt)
- Scene 7: Seegmiller (Dartmouth College) and Preum evaluated 192 prompt-shift settings along time, user-group and geographic dimensions; even moderate shifts came with large performance drops (April 2026) (research-brief-chatgpt)

## Contradictions and the side taken

None.

## MONITOR flags

None.

## Topic and learning outcomes

- Topic: 8. Evaluating LLM Outputs and Managing Hallucinations, first half: 8.1 Why evaluation matters, looks right is not the same as is right; 8.2 Building a gold test set, representative inputs, expert reference answers, and breaking answers down into atomic facts; 8.3 Fact-level precision and recall, precision = correct facts stated ÷ all facts stated, recall = gold facts captured ÷ all gold facts, plus scoring and interpreting the tradeoffs; 8.4 The limits of a gold set, a sample and not the whole problem space, so watch coverage gaps and distribution shift
- Learning outcome: 8. Obtain your first understanding of how to evaluate LLM outputs, using a gold test-set and using fact-level precision and recall, but also recognize that the gold test-set is only an indicator of the full scope of the problem, and so for the LLM outputs that fall outside the scope of the gold test-set, how to attempt to identify and remediate hallucinations before outputs are shared (Supported by the ChatGPT and Claude briefs, partly by the Gemini brief; this segment serves the gold set, precision, recall and the set's limits)
