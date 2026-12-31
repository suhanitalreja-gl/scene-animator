# Provenance: Segment 1, How Models Behave

Module: Foundations and Prompting for Agents. Documents cited: prompt-template-seed, research-brief-claude, research-brief-gemini, research-brief-openai, segment1.
Scene numbers match the scenes in the video. Agreement counts how many documents carry the claim. Fill the last column during audit.

## Claims by scene

| Scene | Claim | Documents | Agreement | Source as cited | Contradiction | MONITOR | Human check |
|---|---|---|---|---|---|---|---|
| 1 | The same question can bring back different answers, and a model has a limited window, an effort setting and a charge per token | research-brief-claude, research-brief-gemini, research-brief-openai | 3 | https://platform.claude.com/docs/en/build-with-claude/context-windows 2026-12-28 |  |  | |
| 4 | A token is about four characters of English, or three quarters of a word | prompt-template-seed | 1 | https://help.openai.com/en/articles/4936856-what-are-tokens-and-how-to-count-them |  |  | |
| 4 | The context window holds the instructions, every message, documents and the reply being written | research-brief-claude, research-brief-gemini, research-brief-openai | 3 | https://platform.claude.com/docs/en/build-with-claude/context-windows 2026-12-28 |  |  | |
| 4 | Current Anthropic models list a window of 1M tokens and current OpenAI models 1.05M | research-brief-claude, research-brief-gemini | 2 | https://platform.claude.com/docs/en/about-claude/models/overview 2026-12-28 |  | yes | |
| 4 | Accuracy falls as tokens accumulate, and irrelevant content degrades model focus | research-brief-claude, research-brief-gemini, research-brief-openai, prompt-template-seed | 4 | https://platform.claude.com/docs/en/build-with-claude/context-windows 2026-12-28 |  |  | |
| 4 | Chroma tested 18 models in July 2025; focused inputs of about 300 tokens gave clearly better answers than full inputs of about 113,000 | research-brief-claude | 1 | https://www.trychroma.com/research/context-rot 2025-07-14 |  |  | |
| 5 | Effort is set per request and controls how much reasoning the model does, and hidden reasoning is billed as output | research-brief-claude, research-brief-gemini, prompt-template-seed | 3 | https://platform.claude.com/docs/en/build-with-claude/effort 2026-12-28 | The default effort level differs: claude lists medium for most current models and high for Claude Fable 5.2; the seed says high is the default on current Claude models. |  | |
| 5 | A 2025 study by Gema and colleagues built tasks on which longer reasoning lowered accuracy | research-brief-claude, prompt-template-seed | 2 | https://arxiv.org/pdf/2507.14417 2025 | research-brief-openai: "higher effort yields deeper reasoning" and "generally improves answer consistency". |  | |
| 5 | Longer reasoning on knowledge-intensive questions raised hallucination rates in a 2025 study of 14 reasoning models | prompt-template-seed | 1 | https://arxiv.org/abs/2509.06861 2025 |  |  | |
| 5 | A short visible answer can carry far more hidden reasoning tokens than visible ones (22,276 against 3,223 in one published example) | prompt-template-seed | 1 | https://simonwillison.net/2026/Aug/16/qwen-38-27b/ 2026-08-16 |  |  | |
| 5 | Raise effort for multi-step work and skipped steps; use low effort for sorting and extraction; missing knowledge is a context problem | prompt-template-seed | 1 | https://claude.com/blog/claude-model-and-effort-level-in-claude-code 2026-07-07 |  |  | |
| 6 | A model predicts the next token from probabilities, and temperature controls how far it favors the likeliest one | research-brief-gemini, research-brief-openai | 2 | not cited in the document |  |  | |
| 6 | Identical prompts do not guarantee identical answers | research-brief-claude, research-brief-gemini, research-brief-openai | 3 | https://thinkingmachines.ai/blog/defeating-nondeterminism-in-llm-inference/ 2025-09-10 |  |  | |
| 7 | 1,000 runs of one prompt at temperature 0 on an open Qwen3 model gave 80 different answers | research-brief-claude | 1 | https://thinkingmachines.ai/blog/defeating-nondeterminism-in-llm-inference/ 2025-09-10 | research-brief-openai: "A temperature of 0 forces the single most probable token each step (deterministic)." |  | |
| 7 | The cause is changing batch sizes and tiny numerical differences; a modified set-up gave 1,000 identical answers | research-brief-claude, research-brief-gemini | 2 | https://thinkingmachines.ai/blog/defeating-nondeterminism-in-llm-inference/ 2025-09-10 |  |  | |
| 8 | Output tokens cost five times as much as input tokens on the current Anthropic and OpenAI models | research-brief-claude, research-brief-gemini, prompt-template-seed | 3 | https://platform.claude.com/docs/en/about-claude/pricing 2026-12-28 |  | yes | |
| 8 | Every turn resends the whole conversation, so the tenth message also pays for the nine before it | research-brief-claude, research-brief-gemini, prompt-template-seed | 3 | https://openai.com/index/unrolling-the-codex-agent-loop/ 2026-12-28 |  |  | |
| 8 | Prompt caching cuts the price of repeated text, and cached text still takes up window space | research-brief-claude, research-brief-gemini, prompt-template-seed | 3 | https://platform.claude.com/docs/en/build-with-claude/context-windows 2026-12-28 |  |  | |
| 8 | An online marketplace screens 2,000 product listings a month (illustrative case from the segment plan, introduced as a case to picture) | segment1 | 1 | not cited in the document |  |  | |
| 9 | Small tier, $1.30 a month: 8M tokens in at $0.10 and 1M out at $0.50 per million (Claude Haiku 5.5, GPT-6 Luna). Calculated for 2,000 listings at an assumed 4,000 tokens in and 500 out, no caching | research-brief-claude, research-brief-gemini | 2 | https://platform.claude.com/docs/en/about-claude/pricing 2026-12-28 | research-brief-openai prices GPT-4.1 mini at "~$0.40 per million input tokens and $1.60 per million output tokens"; the seed lists Sonnet 5 at $2 and $10, Fable 5.1 at $10 and $50. | yes | |
| 9 | Top tier, $104 a month: 8M tokens in at $8 and 1M out at $40 per million (Claude Fable 5.2, GPT-6.3 Astra); 80 times the small tier. Calculated on the same assumed token counts | research-brief-claude, research-brief-gemini | 2 | https://developers.openai.com/api/docs/pricing 2026-12-28 |  | yes | |
| 9 | Small tiers are positioned for high volume and speed, top tiers for demanding reasoning and long work | research-brief-claude, research-brief-gemini, research-brief-openai | 3 | https://platform.claude.com/docs/en/about-claude/models/overview 2026-12-28 |  | yes | |
| 9 | Compare models on cost per completed task | research-brief-claude, prompt-template-seed | 2 | https://platform.claude.com/docs/en/about-claude/pricing 2026-12-28 |  |  | |
| 10 | Set the quality bar on a strong model, then step down while the check still passes | research-brief-claude, research-brief-gemini | 2 | https://openai.com/business/guides-and-resources/a-practical-guide-to-building-ai-agents/ 2026-12-28 | Starting points differ: Anthropic suggests its second tier, OpenAI its top tier, and the seed starts tasks in the middle tier. |  | |
| 10 | Small first, escalate on a failed check: 97.95% against 97.88% accuracy at 2.19 times lower cost on 1,319 school math questions (Elbakoury and colleagues, 2026) | research-brief-claude | 1 | https://arxiv.org/pdf/2611.15911 2026 |  | yes | |
| 10 | When outputs can be checked, run cheap first and re-run only the failures | research-brief-claude, prompt-template-seed | 2 | https://platform.claude.com/docs/en/about-claude/models/optimizing-for-cost-and-intelligence |  |  | |
| 10 | Listing 417, a phone charger with no safety certificate, against a policy that wants a certificate for any electrical product (illustrative case from the segment plan) | segment1 | 1 | not cited in the document |  |  | |

## Single-source claims

- Scene 4: A token is about four characters of English, or three quarters of a word (prompt-template-seed)
- Scene 4: Chroma tested 18 models in July 2025; focused inputs of about 300 tokens gave clearly better answers than full inputs of about 113,000 (research-brief-claude)
- Scene 5: Longer reasoning on knowledge-intensive questions raised hallucination rates in a 2025 study of 14 reasoning models (prompt-template-seed)
- Scene 5: A short visible answer can carry far more hidden reasoning tokens than visible ones (22,276 against 3,223 in one published example) (prompt-template-seed)
- Scene 5: Raise effort for multi-step work and skipped steps; use low effort for sorting and extraction; missing knowledge is a context problem (prompt-template-seed)
- Scene 7: 1,000 runs of one prompt at temperature 0 on an open Qwen3 model gave 80 different answers (research-brief-claude)
- Scene 8: An online marketplace screens 2,000 product listings a month (illustrative case from the segment plan, introduced as a case to picture) (segment1)
- Scene 10: Small first, escalate on a failed check: 97.95% against 97.88% accuracy at 2.19 times lower cost on 1,319 school math questions (Elbakoury and colleagues, 2026) (research-brief-claude)
- Scene 10: Listing 417, a phone charger with no safety certificate, against a policy that wants a certificate for any electrical product (illustrative case from the segment plan) (segment1)

## Contradictions and the side taken

- Scene 5: Effort is set per request and controls how much reasoning the model does, and hidden reasoning is billed as output. Contradiction: The default effort level differs: claude lists medium for most current models and high for Claude Fable 5.2; the seed says high is the default on current Claude models.. Side taken: States no default effort level, in narration or on screen.
- Scene 5: A 2025 study by Gema and colleagues built tasks on which longer reasoning lowered accuracy. Contradiction: research-brief-openai: "higher effort yields deeper reasoning" and "generally improves answer consistency".. Side taken: More effort helps on multi-step work and is not always better, as claude and the seed show.
- Scene 7: 1,000 runs of one prompt at temperature 0 on an open Qwen3 model gave 80 different answers. Contradiction: research-brief-openai: "A temperature of 0 forces the single most probable token each step (deterministic).". Side taken: Answers vary even at temperature 0, because claude and gemini cite the experiment and openai cites nothing against it.
- Scene 9: Small tier, $1.30 a month: 8M tokens in at $0.10 and 1M out at $0.50 per million (Claude Haiku 5.5, GPT-6 Luna). Calculated for 2,000 listings at an assumed 4,000 tokens in and 500 out, no caching. Contradiction: research-brief-openai prices GPT-4.1 mini at "~$0.40 per million input tokens and $1.60 per million output tokens"; the seed lists Sonnet 5 at $2 and $10, Fable 5.1 at $10 and $50.. Side taken: The December 2026 lineup in claude and gemini; the older prices are left out.
- Scene 10: Set the quality bar on a strong model, then step down while the check still passes. Contradiction: Starting points differ: Anthropic suggests its second tier, OpenAI its top tier, and the seed starts tasks in the middle tier.. Side taken: Start on a strong model, naming no tier, then step down while the check still passes.

## MONITOR flags

- Scene 4: Current Anthropic models list a window of 1M tokens and current OpenAI models 1.05M
- Scene 8: Output tokens cost five times as much as input tokens on the current Anthropic and OpenAI models
- Scene 9: Small tier, $1.30 a month: 8M tokens in at $0.10 and 1M out at $0.50 per million (Claude Haiku 5.5, GPT-6 Luna). Calculated for 2,000 listings at an assumed 4,000 tokens in and 500 out, no caching
- Scene 9: Top tier, $104 a month: 8M tokens in at $8 and 1M out at $40 per million (Claude Fable 5.2, GPT-6.3 Astra); 80 times the small tier. Calculated on the same assumed token counts
- Scene 9: Small tiers are positioned for high volume and speed, top tiers for demanding reasoning and long work
- Scene 10: Small first, escalate on a failed check: 97.95% against 97.88% accuracy at 2.19 times lower cost on 1,319 school math questions (Elbakoury and colleagues, 2026)

## Topic and learning outcomes

- Topic: How LLMs behave, and choosing a model: context windows, reasoning effort, non-determinism and token cost; capability against cost and speed; when a smaller model is enough
- Learning outcome: LO1: Explain how LLMs behave (context windows, reasoning effort, non-determinism, token cost), and use this to choose a model tier and effort level on accuracy, cost and speed (supported in all briefs; choosing on accuracy, cost and speed alone is partly supported)
