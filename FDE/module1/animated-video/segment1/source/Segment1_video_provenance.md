# Provenance: Segment 1, How Models Behave

Module: Prompting, Discovery and Evaluations. Documents cited: module-inputs, research-brief-chatgpt, research-brief-claude, research-brief-gemini.
Scene numbers match the scenes in the video. Agreement counts how many documents carry the claim. Fill the last column during audit.

## Claims by scene

| Scene | Claim | Documents | Agreement | Source as cited | Contradiction | MONITOR | Human check |
|---|---|---|---|---|---|---|---|
| 4 | A large language model predicts the text that should come next | research-brief-chatgpt, research-brief-claude, research-brief-gemini | 3 | https://developers.openai.com/cookbook/articles/how_to_work_with_large_language_models 2023-01-20 |  |  | |
| 4 | The model chooses a token from a distribution, appends it and predicts again; training provides no truth label | research-brief-chatgpt, research-brief-claude | 2 | https://arxiv.org/pdf/1904.09751 2019-04-22 |  |  | |
| 4 | The insurer case (COO says claims are too slow, rising complaints, regulator asking questions, board wants an AI solution within the quarter) | module-inputs | 1 | 2026-12-24 |  |  | |
| 4 | The completion that blames staffing is illustrative; nothing in the case connects staffing to delay | research-brief-chatgpt | 1 | not cited in the document |  |  | |
| 5 | "2 + 2 = 4" takes five tokens under one encoding and seven under another, because spaces group differently (published example, 2022) | research-brief-chatgpt | 1 | https://developers.openai.com/cookbook/examples/how_to_count_tokens_with_tiktoken 2022-12-16 |  |  | |
| 5 | Never budget by word count alone | research-brief-chatgpt, research-brief-claude | 2 | https://developers.openai.com/cookbook/examples/how_to_count_tokens_with_tiktoken 2022-12-16 |  |  | |
| 5 | Singh and Strouse (2024) found digit grouping changed addition accuracy in the models they tested | research-brief-chatgpt, research-brief-gemini | 2 | https://arxiv.org/abs/2402.14903 2024-02-22 | The Claude brief says no source it read shows examples of code or number splitting. |  | |
| 5 | The claim number one two three four five split into 123 and 45 is an illustrative sketch, not a measured count | research-brief-chatgpt | 1 | not cited in the document |  |  | |
| 6 | Each text generation request is independent and stateless; a conversation is built by resending earlier messages | research-brief-chatgpt, research-brief-claude, research-brief-gemini | 3 | https://developers.openai.com/api/docs/guides/conversation-state |  |  | |
| 6 | Liu and colleagues (2023) found evidence near the start or end of a long input often worked better than evidence in the middle, in the models they tested | research-brief-chatgpt, research-brief-claude, research-brief-gemini | 3 | https://arxiv.org/abs/2307.03172 2023-07-06 | The Gemini brief reports a later study where raw length mattered less than rival similar passages (small open models). |  | |
| 6 | Context is a finite resource with diminishing marginal returns | research-brief-gemini | 1 | https://www.anthropic.com/research/effective-context-engineering-for-ai-agents |  |  | |
| 6 | The buried sentence about triage ownership, and an absent sentence as a separate failure, are illustrative | research-brief-chatgpt | 1 | not cited in the document |  |  | |
| 7 | Reasoning tokens never appear in the message content, occupy the context window and are billed as output tokens | research-brief-claude, research-brief-chatgpt | 2 | https://developers.openai.com/api/docs/guides/reasoning |  |  | |
| 7 | One hybrid design (2025) combines thinking and non-thinking modes in one model with a thinking budget | research-brief-chatgpt, research-brief-claude | 2 | https://arxiv.org/abs/2505.09388 2025-05-14 |  |  | |
| 7 | Gema and colleagues (2025) showed longer reasoning can lower accuracy on some task families, including counting with distractors | research-brief-claude | 1 | https://arxiv.org/abs/2507.14417 2025-07-19 |  |  | |
| 7 | Zhou and colleagues (2026) found diminishing returns at higher budgets and cases of abandoning correct answers | research-brief-chatgpt | 1 | https://arxiv.org/abs/2604.10739 2026-04-12 |  |  | |
| 7 | The direct extraction and the clock reconciliation tasks are illustrative (documents are the stand-ins Meeting notes, Service standard, Claims export) | research-brief-chatgpt | 1 | not cited in the document |  |  | |
| 8 | Sampling draws a continuation from a probability distribution and temperature reshapes it; a different token changes later predictions | research-brief-chatgpt, research-brief-claude, research-brief-gemini | 3 | https://arxiv.org/pdf/1904.09751 2019-04-22 |  |  | |
| 8 | Thinking Machines Lab (September 2025) ran one large open model 1,000 times at temperature zero and got 80 unique completions; all matched for the first 102 tokens and split at token 103 | research-brief-claude | 1 | https://thinkingmachines.ai/blog/defeating-nondeterminism-in-llm-inference/ 2025-09-10 |  |  | |
| 8 | The cause is a lack of batch invariance; batch size depends on server load | research-brief-claude, research-brief-gemini | 2 | https://thinkingmachines.ai/blog/defeating-nondeterminism-in-llm-inference/ 2025-09-10 |  |  | |
| 8 | Messina and Scotta (2026) discuss batch composition and floating-point arithmetic as causes of divergent outputs for identical inputs | research-brief-chatgpt | 1 | https://arxiv.org/abs/2604.22411 2026-04-24 |  |  | |
| 8 | The three answers about slow claims are illustrative | research-brief-chatgpt | 1 | not cited in the document |  |  | |
| 9 | Prefill processes the entire input prompt; decoding then emits output tokens one at a time | research-brief-chatgpt | 1 | https://arxiv.org/abs/2403.02310 2024-03-04 |  |  | |
| 9 | A cloud provider's usage example shows 75 input tokens and 1,186 output tokens, of which 1,024 were reasoning tokens (page dated 15 December 2026) | research-brief-claude, research-brief-gemini | 2 | https://learn.microsoft.com/en-us/azure/foundry/openai/how-to/reasoning 2026-12-15 | The ChatGPT brief uses a different usage example: 81 input and 1,035 output tokens, including 832 reasoning tokens, 1,116 total. | yes | |
| 9 | Illustrative rates of 2 dollars per million input and 10 dollars per million output tokens (invented, never a price list); 75 x 2/1M = 0.00015, 1,186 x 10/1M = 0.01186, total 0.01201 dollars, about 1.2 cents; input about 1 percent; reasoning 0.01024, about 85 percent; counting reasoning twice gives 0.02225, nearly double | research-brief-chatgpt | 1 | not cited in the document |  |  | |
| 9 | Reasoning tokens already sit inside output, so adding them again overstates cost | research-brief-chatgpt, research-brief-claude | 2 | not cited in the document |  |  | |

## Single-source claims

- Scene 4: The insurer case (COO says claims are too slow, rising complaints, regulator asking questions, board wants an AI solution within the quarter) (module-inputs)
- Scene 4: The completion that blames staffing is illustrative; nothing in the case connects staffing to delay (research-brief-chatgpt)
- Scene 5: "2 + 2 = 4" takes five tokens under one encoding and seven under another, because spaces group differently (published example, 2022) (research-brief-chatgpt)
- Scene 5: The claim number one two three four five split into 123 and 45 is an illustrative sketch, not a measured count (research-brief-chatgpt)
- Scene 6: Context is a finite resource with diminishing marginal returns (research-brief-gemini)
- Scene 6: The buried sentence about triage ownership, and an absent sentence as a separate failure, are illustrative (research-brief-chatgpt)
- Scene 7: Gema and colleagues (2025) showed longer reasoning can lower accuracy on some task families, including counting with distractors (research-brief-claude)
- Scene 7: Zhou and colleagues (2026) found diminishing returns at higher budgets and cases of abandoning correct answers (research-brief-chatgpt)
- Scene 7: The direct extraction and the clock reconciliation tasks are illustrative (documents are the stand-ins Meeting notes, Service standard, Claims export) (research-brief-chatgpt)
- Scene 8: Thinking Machines Lab (September 2025) ran one large open model 1,000 times at temperature zero and got 80 unique completions; all matched for the first 102 tokens and split at token 103 (research-brief-claude)
- Scene 8: Messina and Scotta (2026) discuss batch composition and floating-point arithmetic as causes of divergent outputs for identical inputs (research-brief-chatgpt)
- Scene 8: The three answers about slow claims are illustrative (research-brief-chatgpt)
- Scene 9: Prefill processes the entire input prompt; decoding then emits output tokens one at a time (research-brief-chatgpt)
- Scene 9: Illustrative rates of 2 dollars per million input and 10 dollars per million output tokens (invented, never a price list); 75 x 2/1M = 0.00015, 1,186 x 10/1M = 0.01186, total 0.01201 dollars, about 1.2 cents; input about 1 percent; reasoning 0.01024, about 85 percent; counting reasoning twice gives 0.02225, nearly double (research-brief-chatgpt)

## Contradictions and the side taken

- Scene 5: Singh and Strouse (2024) found digit grouping changed addition accuracy in the models they tested. Contradiction: The Claude brief says no source it read shows examples of code or number splitting.. Side taken: Two briefs source the numbers claim, so the narration states it scoped to tested models and makes no claim about code..
- Scene 6: Liu and colleagues (2023) found evidence near the start or end of a long input often worked better than evidence in the middle, in the models they tested. Contradiction: The Gemini brief reports a later study where raw length mattered less than rival similar passages (small open models).. Side taken: The narration states what Liu and colleagues measured, scoped to the models they tested, and claims no universal rule..
- Scene 9: A cloud provider's usage example shows 75 input tokens and 1,186 output tokens, of which 1,024 were reasoning tokens (page dated 15 December 2026). Contradiction: The ChatGPT brief uses a different usage example: 81 input and 1,035 output tokens, including 832 reasoning tokens, 1,116 total.. Side taken: The narration uses the 75 and 1,186 example from the page dated 15 December 2026; both show reasoning tokens counted inside output..

## MONITOR flags

- Scene 9: A cloud provider's usage example shows 75 input tokens and 1,186 output tokens, of which 1,024 were reasoning tokens (page dated 15 December 2026)

## Topic and learning outcomes

- Topic: 1. How LLMs Behave. 1.1 What an LLM actually does: next-token prediction, and why that explains both how fluent it is and how it fails. 1.2 Tokens and tokenization: what a token is and how text, code and numbers get split into tokens. 1.3 The context window: what fits in it, how the model forgets what falls out, "lost in the middle" effects, and why the model has no memory between calls. 1.4 Reasoning vs. non-reasoning vs. hybrid models: "thinking" before answering, when extended reasoning helps and when it only adds cost, and how hybrid models switch between modes. 1.5 Non-determinism: temperature and sampling, why the same prompt gives different outputs, and what that means for reliability and testing. 1.6 Token cost and latency: input vs. output tokens, how reasoning tokens and long contexts drive cost, and the tradeoffs between cost, speed and quality.
- Learning outcome: Explain how LLMs behave (context windows, reasoning vs non-reasoning vs hybrid models, non-determinism, token cost) (supported in all three briefs; 1.3 forgetting and the middle effect stated as what the studies measured; direct, reasoning and hybrid stated as teaching shorthand)
