# Provenance: Segment 5, Prompt, RAG or Web

Module: Research and Reporting Agents. Documents cited: research-brief-chatgpt, research-brief-claude, research-brief-gemini, segment-plan.
Scene numbers match the scenes in the video. Agreement counts how many documents carry the claim. Fill the last column during audit.

## Claims by scene

| Scene | Claim | Documents | Agreement | Source as cited | Contradiction | MONITOR | Human check |
|---|---|---|---|---|---|---|---|
| 1 | Teams build RAG for short documents that need whole-text reasoning, and cutting them into chunks breaks the cross-references | research-brief-gemini | 1 | not cited in the document |  |  | |
| 1 | Fitting in the context window does not mean the model will use all of the text | research-brief-claude, research-brief-gemini | 2 | https://arxiv.org/abs/2307.03172 accessed 2026-12-31 |  |  | |
| 1 | Illustrative case, the two contracts and the thousand pages describe two typical mistakes, and no real team is reported | segment-plan | 1 | not cited in the document |  |  | |
| 2 | The cost comparison uses one thousand questions a month | research-brief-gemini | 1 | not cited in the document |  | yes | |
| 3 | Three ways to give a model facts are documents in the prompt, retrieval from your own store (RAG) and public web search | research-brief-claude, research-brief-chatgpt, research-brief-gemini | 3 | not cited in the document |  |  | |
| 3 | Documents in the prompt cost tokens on every call; RAG sends a few passages; web search reaches public, current pages and gives up control over who wrote them | research-brief-claude, research-brief-gemini | 2 | https://www.anthropic.com/research/contextual-retrieval accessed 2026-12-31 |  |  | |
| 4 | Whole-document comparison of short contracts belongs in the prompt, because chunking severs cross-references | research-brief-gemini, research-brief-chatgpt | 2 | not cited in the document |  |  | |
| 4 | Long input suits evidence spread across documents, and RAG suits sparse evidence | research-brief-claude | 1 | https://arxiv.org/pdf/2510.09106 accessed 2026-12-31 |  |  | |
| 4 | Two fifteen-page contracts come to about 18,000 tokens | research-brief-gemini | 1 | not cited in the document |  |  | |
| 4 | Illustrative case, a retailer's legal operations team compares the break clauses in two fifteen-page store leases | segment-plan | 1 | not cited in the document |  |  | |
| 5 | NoLiMa (Modarressi et al., ICML 2025) tested 13 models claiming windows of at least 128,000 tokens; 11 of 13 fell below half of their short-input score at 32,000 tokens once wording clues were removed | research-brief-gemini | 1 | https://arxiv.org/pdf/2502.05167 accessed 2026-12-31 |  | yes | |
| 5 | Fitting in the context window does not mean the model uses all of the text; accuracy is lowest for passages in the middle of a long input | research-brief-claude, research-brief-gemini | 2 | https://arxiv.org/abs/2307.03172 accessed 2026-12-31 |  |  | |
| 5 | Studies that compare long prompts with RAG get different results for different models | research-brief-claude, research-brief-gemini | 2 | https://arxiv.org/pdf/2509.21865 accessed 2026-12-31 | claude: "the winner depends on the model"; gemini: Li et al. favour long input, OP-RAG favours retrieval; chatgpt: RAG for large or changing sets |  | |
| 5 | No fixed cut-off for how much text belongs in the prompt | research-brief-claude, research-brief-chatgpt, research-brief-gemini | 3 | not cited in the document | claude: "under 200,000 tokens (about 500 pages) could simply go in the prompt"; gemini: a 32,000-token guard; chatgpt: "small (<100 pages)" |  | |
| 6 | Leading models accept about 1 million tokens | research-brief-claude, research-brief-gemini | 2 | https://platform.claude.com/docs/en/models/overview accessed 2026-12-31 |  | yes | |
| 6 | The retriever narrows thousands of documents to a small set of passages per question, so the prompt stays about the same size as the collection grows | research-brief-gemini, research-brief-claude | 2 | https://arxiv.org/html/2409.01666v1 accessed 2026-12-31 |  |  | |
| 6 | Illustrative case, 900 leases of 15 pages are 13,500 pages, about 8 million tokens at the rate of 18,000 tokens for thirty contract pages | segment-plan | 1 | not cited in the document |  |  | |
| 7 | RAG suits large or frequently changing sets because updates are re-indexed; web search suits current public facts | research-brief-claude, research-brief-chatgpt, research-brief-gemini | 3 | not cited in the document |  |  | |
| 7 | Prompt caching lowers the cost of repeated reads of stable text, and frequent updates erase the discount | research-brief-gemini, research-brief-claude | 2 | https://platform.claude.com/docs/en/about-claude/pricing accessed 2026-12-31 |  |  | |
| 7 | Illustrative case, 900 leases amended every month and a question about whether a city changed its shop-front rules this month | segment-plan | 1 | not cited in the document |  |  | |
| 8 | Monthly cost for a 500,000-token set at 1,000 questions is $1,008 uncached, $155.50 with prompt caching and $20.03 with RAG and reranking, all for claude-sonnet-5-6; the cached figure assumes a 1-hour cache write every 20 queries, and the RAG figure also uses Voyage embedding and reranking prices (https://docs.voyageai.com/docs/pricing) | research-brief-gemini | 1 | https://platform.claude.com/docs/en/about-claude/pricing accessed 2026-12-31 |  | yes | |
| 8 | At ten questions a month the uncached cost is about 10 dollars, calculated as one hundredth of $1,008 | research-brief-gemini | 1 | not cited in the document |  | yes | |
| 9 | Size, rate of change, whether the facts are public, question volume and whole-document reading decide the approach | research-brief-claude, research-brief-chatgpt, research-brief-gemini | 3 | not cited in the document |  |  | |
| 9 | Web search cannot supply private internal facts that were never published online | research-brief-gemini | 1 | not cited in the document |  |  | |
| 9 | Illustrative case, the legal operations team's three questions about two leases, 900 leases and a city's shop-front rules | segment-plan | 1 | not cited in the document |  |  | |

## Single-source claims

- Scene 1: Teams build RAG for short documents that need whole-text reasoning, and cutting them into chunks breaks the cross-references (research-brief-gemini)
- Scene 1: Illustrative case, the two contracts and the thousand pages describe two typical mistakes, and no real team is reported (segment-plan)
- Scene 2: The cost comparison uses one thousand questions a month (research-brief-gemini)
- Scene 4: Long input suits evidence spread across documents, and RAG suits sparse evidence (research-brief-claude)
- Scene 4: Two fifteen-page contracts come to about 18,000 tokens (research-brief-gemini)
- Scene 4: Illustrative case, a retailer's legal operations team compares the break clauses in two fifteen-page store leases (segment-plan)
- Scene 5: NoLiMa (Modarressi et al., ICML 2025) tested 13 models claiming windows of at least 128,000 tokens; 11 of 13 fell below half of their short-input score at 32,000 tokens once wording clues were removed (research-brief-gemini)
- Scene 6: Illustrative case, 900 leases of 15 pages are 13,500 pages, about 8 million tokens at the rate of 18,000 tokens for thirty contract pages (segment-plan)
- Scene 7: Illustrative case, 900 leases amended every month and a question about whether a city changed its shop-front rules this month (segment-plan)
- Scene 8: Monthly cost for a 500,000-token set at 1,000 questions is $1,008 uncached, $155.50 with prompt caching and $20.03 with RAG and reranking, all for claude-sonnet-5-6; the cached figure assumes a 1-hour cache write every 20 queries, and the RAG figure also uses Voyage embedding and reranking prices (https://docs.voyageai.com/docs/pricing) (research-brief-gemini)
- Scene 8: At ten questions a month the uncached cost is about 10 dollars, calculated as one hundredth of $1,008 (research-brief-gemini)
- Scene 9: Web search cannot supply private internal facts that were never published online (research-brief-gemini)
- Scene 9: Illustrative case, the legal operations team's three questions about two leases, 900 leases and a city's shop-front rules (segment-plan)

## Contradictions and the side taken

- Scene 5: Studies that compare long prompts with RAG get different results for different models. Contradiction: claude: "the winner depends on the model"; gemini: Li et al. favour long input, OP-RAG favours retrieval; chatgpt: RAG for large or changing sets. Side taken: no winner is declared; the narration says results vary by model and tells the listener to test.
- Scene 5: No fixed cut-off for how much text belongs in the prompt. Contradiction: claude: "under 200,000 tokens (about 500 pages) could simply go in the prompt"; gemini: a 32,000-token guard; chatgpt: "small (<100 pages)". Side taken: the window is a ceiling and the usable length is found by testing; 32,000 is told as one study's result.

## MONITOR flags

- Scene 2: The cost comparison uses one thousand questions a month
- Scene 5: NoLiMa (Modarressi et al., ICML 2025) tested 13 models claiming windows of at least 128,000 tokens; 11 of 13 fell below half of their short-input score at 32,000 tokens once wording clues were removed
- Scene 6: Leading models accept about 1 million tokens
- Scene 8: Monthly cost for a 500,000-token set at 1,000 questions is $1,008 uncached, $155.50 with prompt caching and $20.03 with RAG and reranking, all for claude-sonnet-5-6; the cached figure assumes a 1-hour cache write every 20 queries, and the RAG figure also uses Voyage embedding and reranking prices (https://docs.voyageai.com/docs/pricing)
- Scene 8: At ten questions a month the uncached cost is about 10 dollars, calculated as one hundredth of $1,008

## Topic and learning outcomes

- Topic: Choosing the approach: documents in the prompt, RAG or web search; what the size of the document set and how often it changes tell you
- Learning outcome: Identify examples of research questions where giving the documents directly to the model is enough, and where RAG or a web search is required (Supported by one brief, Partly supported by two)
