# Reconciliation: Week 2, Research and Reporting Agents

Profile: `maia`. Inputs: `module2/module-inputs.md`. Briefs read in full: `research-brief-claude`, `research-brief-gemini`, `research-brief-chatgpt` (in `module2/research/`), plus the seed `prompt-template-seed` (`module-animator/profiles/maia/`). `deep-research-prompt.md` is the prompt that produced the briefs, so it was not treated as a brief.

Every worker reads this file and the raw briefs. Passages are cited by their first words.

**How the three briefs compare.**

- `research-brief-claude` cites a URL for every claim and checks the week's own claims in its Appendix B. It also lists its disagreements and unread sources in Appendix C.
- `research-brief-gemini` is the most detailed, with 60 sources and dated vendor pages. The file stops partway through topic 9, just after the eval code excerpt. Its promised Appendices A to C are missing, so it has no claim audit.
- `research-brief-chatgpt` cites no URLs. Its model names are out of date ("gpt-6.1", "Claude 4"), and it says itself that it found little published evidence on claim checking. It loses every conflict over a dated product fact, and the plan uses it only where it agrees with another brief or gives an exact vendor quotation.

## 1. Claims in every brief

| Claim | Passages |
|---|---|
| A research agent works in a loop: plans the question, retrieves, reads, cites. | claude "A research agent is a language model that uses tools"; gemini "Mechanically, a research agent runs a bounded feedback loop"; chatgpt "Mechanistically, as recent vendor docs show" |
| RAG looks up passages from our own documents first, then asks the model to answer from them; the model was never trained on our private documents. | claude "RAG means the system first looks up"; gemini "Retrieval-augmented generation (RAG) is the practice of searching"; chatgpt "What it is: Retrieval-Augmented Generation" |
| Chunking cuts documents into passages; size and overlap trade context against precision; structure-based splitting cuts at headings and paragraphs. | claude "Chunking cuts long documents into smaller passages"; gemini "Mechanically, chunking runs entirely in offline ingestion code"; chatgpt "A chunking strategy considers both chunk size" |
| An embedding is a list of numbers for a text's meaning; vector search returns the nearest chunks, usually by cosine similarity; the same embedding model must encode documents and questions. | claude "An embedding is a list of numbers"; gemini "Mechanically, vector search relies on a bi-encoder"; chatgpt "To use embeddings, each document chunk is passed" |
| A reranker is a slower second-stage model (a cross-encoder) that reads the question and each candidate together and re-scores a short list. | claude "First-stage search is fast but rough"; gemini "Mechanically, most production rerankers are cross-encoders"; chatgpt "In a two-stage retrieval system" |
| A reranker cannot recover a passage the first stage never retrieved. | claude "A reranker cannot recover a passage"; gemini "Reranking fails whenever stage-1 retrieval misses"; chatgpt "rerankers can still make mistakes if the candidates lack the answer" |
| Web research reuses the same retrieve, read, cite steps; the scope names the question, source authority, time window and exclusions. | claude "The same retrieve, read and cite steps work on the open web"; gemini "Extending a research agent from your private documents"; chatgpt "The process is analogous to the document RAG pipeline" |
| A checker opens each cited source and decides whether it supports the claim; unconfirmed claims are removed, rewritten or flagged. | claude "A citation says 'this sentence comes from there'"; gemini "A citation and claim checker is an independent post-draft verification stage"; chatgpt "A simple checker fetches the cited page" |
| Findings are written for one named reader, their role and their decision, with every claim cited. | claude "A finding is useful only if a specific person can act on it"; gemini "Writing research findings up for a named reader means"; chatgpt "Writing for a named reader means tailoring" |
| The checker is tested on saved runs with planted errors, counting what it catches and what it wrongly flags. | claude "Take saved agent runs and deliberately swap"; gemini "testing a citation checker on saved agent runs with planted wrong citations works like a fire drill"; chatgpt "Create 10 saved answers with correct claims and 10 with slight falsifications" |

## 2. Claims in two briefs

These claims are likely sound. The brief that lacks each one is in the last column.

| Claim | Passages | Missing from |
|---|---|---|
| Anthropic's effort rule: 1 agent with 3 to 10 tool calls for simple fact-finding; more than 10 subagents only for complex research. Early agents over-searched simple queries. | claude "Anthropic's rule of thumb is 1 agent with 3–10 tool calls"; gemini "embedding explicit effort-scaling heuristics" | chatgpt |
| Start with short, broad queries, then narrow. | claude "Anthropic advises starting with short, broad queries"; gemini "prompting agents to start with short, broad queries" | chatgpt |
| Lewis et al. (NeurIPS 2020) coined RAG: parametric memory (weights) plus non-parametric memory (an index). | claude "Lewis et al. (2020) coined the term"; gemini "Patrick Lewis and colleagues (NeurIPS 2020)" | chatgpt |
| Anthropic's chunk "The company's revenue grew by 3%" names neither the company nor the period; contextual retrieval prepends model-written context to each chunk, costed at $1.02 per million document tokens (2024). | claude "Anthropic's example chunk"; gemini "Anthropic's Contextual Retrieval work (September 2024)" | chatgpt |
| There is no single best chunk size; it depends on the corpus and has to be measured. | claude "A common misreading is that one 'best' chunk size exists"; gemini "confirming that size, overlap, and segmentation interact" | chatgpt (gives a "sweet spot" A/B test, consistent) |
| Embeddings miss exact identifiers (codes, SKUs, error numbers); hybrid search adds BM25 keyword ranking. | claude "The week's phrase 'by meaning, not keywords' overstates the case"; gemini "Because vector embeddings can blur exact identifiers" | chatgpt (says the opposite in passing: "even if no 'CSV' keyword appears") |
| Anthropic's measured cut in top-20 retrieval failures: 35% with contextual embeddings, 49% adding contextual BM25, 67% adding a reranker (5.7% to 1.9%). | claude "Adding a Cohere reranker to contextual embeddings"; gemini cites the same work for its $1.02 figure only; the 67% is in claude's TL;DR and topic 5 | gemini (partial), chatgpt |
| Cohere's current rerankers are rerank-v5.0-pro and rerank-v5.0-fast, 32k context. | claude "Cohere's catalogue lists rerank-v5.0-pro"; gemini "Cohere Rerank 5 (rerank-v5.0-pro" | chatgpt |
| Liu et al., "Lost in the Middle": models do best when relevant text is at the start or end of the context. | claude "Liu et al. found performance"; gemini "Nelson Liu and colleagues (Lost in the Middle" | chatgpt |
| Anthropic's web tools take `max_uses` and `allowed_domains` or `blocked_domains`; fetch citations are opt-in. | claude "Anthropic's web fetch tool takes `max_uses`"; gemini "Anthropic offers server-executed web_search_20260318" | chatgpt |
| No vendor web search tool has a native date-range filter; the time window has to be enforced by wording and by checking page dates. | claude "None of the vendor tool pages retrieved offers a native publication-date filter"; gemini "has no structured date-range parameter" | chatgpt (contradicts; section 4) |
| Liu, Zhang and Liang's audit of generative search engines: only 51.5% of sentences fully supported by their citations. | claude "Liu, Zhang and Liang audited Bing Chat"; gemini "In an audit of four generative search engines by Nelson Liu" | chatgpt |
| ALCE (Gao et al., EMNLP 2023) benchmarks citation quality and finds large room for improvement. | claude "ALCE (Gao et al., EMNLP 2023)"; gemini "On the ALCE benchmark (Gao et al., 2023)" | chatgpt |
| Anthropic's Citations API returns valid pointers and cited text; whether the passage supports the claim needs a second judgement. | claude "There are two levels. Pointer validity"; gemini "Anthropic's Citations API attaches exact char_location" | chatgpt |
| Rewriting a checked draft for readability can detach claims from sources and drop hedges, so the checker runs again after the final rewrite. | claude "The model drafts, and the checker (Topic 7) runs again on the draft"; gemini "always run the citation checker (Topic 7) after the final audience-rewriting pass" | chatgpt |
| Report two numbers: catch rate on planted errors and false-alarm rate on good citations. | claude "reports two rates: catch rate"; gemini "Fourth, reporting code computes both the catch rate" | chatgpt (says "sensitivity" and "specificity", consistent) |
| Anthropic advises starting evals early with small samples (about 20 cases). | claude "Anthropic advises starting evals immediately"; gemini "Anthropic's eval engineering guide recommends starting early with 20–50 tasks" | chatgpt |
| Current Anthropic tiers and prices: Claude Fable 5.2 $8/$40, Opus 5.6 $4/$20, Sonnet 5.6 $2/$10, Haiku 5.5 from $0.10/$0.50 per million tokens; OpenAI GPT-6.3 Astra $8/$40, GPT-6.2 Sol $2/$10, GPT-6.1 Terra $1/$5, GPT-6 Luna $0.10/$0.50. | claude "Current model tiers"; gemini "Anthropic's Messages API pairs always-on adaptive thinking" | chatgpt (outdated names) |

## 3. Claims in one brief

Each of these is kept because it has substance and a cited source.

| Claim | Brief, passage |
|---|---|
| Anthropic defines an agent as an LLM "autonomously using tools in a loop". Its Research system has a lead agent save its plan to memory, subagents search in parallel, and a separate CitationAgent place citations. | claude "In Anthropic's Research system, a lead agent" |
| Multi-agent (Opus 4 lead, Sonnet 4 subagents) beat single-agent Opus 4 by 90.2% on Anthropic's internal research eval; agents use about 4x the tokens of chat, multi-agent about 15x; token usage alone explained 80% of performance variance on BrowseComp; early versions spawned 50 subagents for simple queries. | claude "A multi-agent setup (Claude Opus 4 as lead" and "Option B is an orchestrator" |
| A five-step loop budget in code stops runaway searches (code excerpt). | gemini "The minimal Python excerpt below adapts Anthropic's documented Messages API tool-use loop" |
| Anthropic: "Start with simple prompts, optimize them with comprehensive evaluation, and add multi-step agentic systems only when simpler solutions fall short." | gemini "As Anthropic's engineering team advises" |
| Anthropic: a knowledge base under 200,000 tokens (about 500 pages) can go straight into the prompt; prompt caching cuts latency more than 2x and cost up to 90%. | claude "RAG is not always needed" |
| Magesh et al. (Stanford, 2024): legal research tools built on retrieval hallucinated 17% to 33% of the time. | gemini "In a preregistered Stanford study of commercial legal research tools" |
| Anthropic's Agent SDK article: "Semantic search is usually faster than agentic search, but less accurate, more difficult to maintain, and less transparent." | gemini "As Anthropic's Claude Agent SDK engineering article notes" |
| Chroma (Smith and Troynikov, 3 July 2024): chunking choice changed recall by up to 9%; "default settings for certain popular chunking strategies can lead to relatively poor performance". | claude "Chroma's technical report (Smith and Troynikov" |
| OpenAI vector stores default to 800-token chunks with 400 tokens of overlap; the static strategy takes 100 to 4096. | claude "In OpenAI vector stores, the default 'auto' strategy" |
| A 2026 study: with a strong retriever and reranker, free structural heading prefixes performed comparably to paid LLM enrichment. | gemini "A 2026 study comparing header-led chunking" |
| Kuehlkamp, Moreira and Rund (Notre Dame, 2026): Anthropic-style contexts give "only marginal gains in independent evaluation"; the 35 to 49% figures come from "an internal, non-peer-reviewed benchmark". | claude "Kuehlkamp, Moreira and Rund (University of Notre Dame)" |
| Heading-led chunker with overlap (code excerpt). | gemini "The minimal Python excerpt below implements heading-led Markdown chunking" |
| Support articles under Symptom, Cause and Fix: fixed 200-token windows split symptoms from fixes; heading-led chunks keep them together. | gemini "In an illustrative support workflow, a software team indexes troubleshooting articles" |
| A 2026 financial text-and-table benchmark: BM25 beat OpenAI's text-embedding-3-large on every metric except Recall@20; hybrid fusion (RRF, k = 60) beat both, +8.1 points Recall@5 over BM25 on TAT-DQA; adding Cohere Rerank v4.0 Pro gave the biggest jump, +17.2 points MRR@3 and +12.1 points Recall@5. | gemini "Even with modern commercial models, a 2026 benchmark" and "In the 2026 financial text-and-table benchmark" |
| Equal-weight RRF lost about 25% of dense nDCG@10 on Russian QA when BM25 was weak. | gemini "Vector search and hybrid fusion break down in two subtle ways" |
| Embedding code with Gemini task types and cosine ranking (code excerpt). | claude "Code excerpt (Gemini embeddings with task types)" |
| The "error TS-999" query: embeddings alone return generic error pages; adding BM25 finds the exact code page. | claude "an analyst finds that the query 'error TS-999'" |
| A tiny 33M-parameter MiniLM reranker on a strong 7B embedder dropped average NDCG@10 from 0.7173 to 0.6355; deberta-v3-large lifted a weaker embedder from 0.6100 to 0.7277. | gemini "Conversely, a 2024 multi-stage study proved that reranker size must match" |
| Third-party December 2026 cost model (500,000 queries a month): reranking 100 candidates cost $1,075.00 of a $1,085.28 monthly retrieval bill, $537.50 at 50 candidates. | gemini "A technical lead must treat candidate depth N" |
| Said Bouig, search practitioner: "If they aren't there, reranking will only make a wrong answer arrive slower." | gemini "As search practitioner Said Bouig summarizes" |
| Rerank code with a yearly-plan cancellation question (code excerpt). | gemini "The minimal Python excerpt below follows Cohere's Rerank API v2" |
| Measure first-stage Recall@N at N = 10, 20, 50, 100, 200 and cut where the curve flattens. | gemini "Leads should therefore measure first-stage Recall@N" |
| Anthropic's testers found early agents "consistently chose SEO-optimized content farms over authoritative but less highly-ranked sources"; source-quality heuristics fixed it. | claude "Anthropic's human testers found early agents" |
| Anthropic: "an agent searching the web for context that only exists in Slack is doomed from the start". | claude "Quotable line: 'an agent searching the web" |
| Wineburg and McGrew (Stanford): professional fact-checkers read laterally and scored 2.0 of 2.0 on an authority task; historians 1.2; students 0.4. | gemini "In Sam Wineburg and Sarah McGrew's Stanford study" |
| OWASP ranks prompt injection LLM01; hidden instructions in web pages can steer agents. Anthropic warns web fetch alongside sensitive data poses exfiltration risk. | gemini "On the security front, OWASP ranks Prompt Injection"; claude "Anthropic's web fetch docs warn" |
| Scoped web search code with Anthropic web_search and web_fetch, allowed_domains, max_uses, max_content_tokens (code excerpt). | gemini "The minimal Python excerpt below encodes a four-part research brief" |
| Anthropic web search costs $10 per 1,000 searches; a fetched page can consume 25,000+ input tokens unless bounded. | gemini "On Anthropic's API, search costs $0.01 per query" |
| Gemini grounding: first 5,000 search requests a month free, then $14 per 1,000. | claude "On Gemini 3 and newer models, Google bills grounding" |
| Liu et al.: 74.5% of citations supported their sentence; citation quality was inversely correlated with fluency and perceived usefulness. | claude "Liu, Zhang and Liang audited Bing Chat" and topic 8 "Quotable line: Liu et al. found citation recall" |
| FActScore (Min et al., EMNLP 2023): 40% of single ChatGPT sentences blended supported and unsupported facts. | gemini "Sewon Min and colleagues (FActScore" |
| Tow Center audit (6 March 2025) of eight AI search engines, 1,600 queries: fabricated URLs; secondary reporting puts the incorrect rate above 60%; quote: "This unearned confidence presents users with a potentially dangerous illusion of reliability and accuracy." | gemini "Most strikingly, the March 6, 2025 Tow Center" |
| Checker in four steps: split into atomic claims, open the source (fetch errors count as unverified), judge with an isolated verifier, apply a disposition rule. | gemini "Mechanically, rigorous verification follows a four-step pipeline" |
| Checker code: open the page, ask for SUPPORTED, PARTLY or NOT FOUND with a quote, reject any verdict whose quote is not verbatim in the page (code excerpt). | claude "Code excerpt (open the source, ask for a cited verdict" |
| Claude cannot combine citations with structured outputs (400 error). | claude "Claude cannot combine citations with structured outputs" |
| Disposition policy: auto-pass SUPPORTED with a verbatim quote, send PARTLY to a human, drop or rewrite NOT FOUND. Claude's brief marks this as its own recommendation. | claude "A sensible policy: auto-pass SUPPORTED" |
| Disposition by deliverable: auto-remove for automated feeds, visible [Unverified] tags for drafts, hard publish-block for customer or regulatory work. Route routine claims to a $0.10/$0.50 tier and escalate ambiguous ones to $2/$10. | gemini "A technical lead must choose among three verification tiers" |
| Earnings memo: 64.2% gross margin cited, source says 62.4%. | gemini "In an illustrative finance workflow, an earnings-memo agent" |
| Compliance agent: one SOC 2 page returns url_not_accessible; the checker strips the row and routes the URL to manual review. | gemini "In an illustrative data and engineering task, a compliance-review agent" |
| Google Technical Writing One: "good documentation = knowledge and skills your audience needs to do a task − your audience's current knowledge and skills"; strong documents open with scope, non-scope, audience and key points. | gemini "Established technical-writing standards reinforce this structure" |
| Plain-writing targets (DoDI 5025.13 style manual): active voice, sentences of 20 words or fewer, acronyms defined. | gemini "In public-sector and institutional writing" |
| Same verified findings as two memos: VP of People (cost exposure, deadlines, options) and regional HR partners (timesheet steps). | gemini "In an illustrative HR workflow, the same verified findings" |
| Staff engineer writing a reranker evaluation for a technical PM leads with the trade-off and cost. | gemini "In an illustrative data and engineering task, a staff engineer" |
| Head of People deciding whether to adopt a new parental-leave minimum before 1 March; the write-up leads with the recommendation and three cited findings. | claude "For Priya Shah, Head of People" (illustrative; the name is a pseudonym and is never spoken) |
| A fixed template (decision, cited findings, caveats) is easier to check than free prose; enforce it through the prompt because Claude cannot mix citations with strict structured outputs. | claude "Free-form prose reads well but is harder to check" |
| ClimbX: "with a named reader and a purpose, the draft leads with what that person needs and leaves out what they do not". | chatgpt "Similarly, ClimbX Academy advises" |
| Eval harness code that plants one wrong URL per run and reports caught and false alarms. | claude "Code excerpt (plain Python harness" |
| Balanced eval harness code returning catch rate and false-alarm rate. | gemini "The minimal Python excerpt below implements a balanced eval harness" |
| Illustrative team: 20 saved runs, 20 planted errors; the checker catches 17 and falsely flags 3 of 140 good citations. | claude "a team runs 20 saved supplier-research runs" (the plan drops "supplier", which is the take-home's domain) |
| Random URL swaps are easy to catch; realistic plants (right source, wrong number; right page, outdated version) take human effort. A CI job reruns the harness when the checker prompt or model changes. | claude "Random URL swaps are easy to catch" and "a CI job reruns the harness" |
| A trivial "reject everything" checker would score 100% catch rate, which is why the false-alarm rate is reported too. | gemini "preventing a trivial 'reject everything' checker" |
| LLM judges: 13.6% mean flip rate at one trial, about 5% over 11 trials; judges reversed 49% of decisions under conversational challenge. A prompt tweak moved success from 30% to 80% (Anthropic). | gemini "three 2026 studies quantified sharp limits"; claude "a prompt tweak can move success" |

## 4. Contradictions

| Point | Side A (verbatim) | Side B (verbatim) | Side the plan takes, and why |
|---|---|---|---|
| Date filters on web search | claude: "None of the vendor tool pages retrieved offers a native publication-date filter"; gemini: "has no structured date-range parameter" | chatgpt: "It may apply filters: e.g. restrict to certain domains ... or a date range ('time window')"; "Filtering by domain or date can be done via query operators (e.g. ... `after:2024-01-01`)" | A, from two briefs citing dated vendor pages. A query operator is wording that the search engine may honour; the tool does not enforce it. The time window is checked by our code (segment "Scoping the Web", click). |
| Anthropic web tool versions | claude: `web_search_20250305`, `web_fetch_20250910`, "Earlier versions of this page required the beta header" | gemini: "web_search_20260318 ... earlier versions 20250305 and 20260209", "web_fetch_20260318" | B, the later dated vendor page. MONITOR on the code excerpt. |
| Gains from contextual retrieval | claude, Anthropic: failures cut "by 35% (5.7% → 3.7%)", "49% (to 2.9%)", "67% (5.7% → 1.9%)" | claude, Notre Dame: "Anthropic-style contexts produce only marginal gains in independent evaluation"; gemini: "free structural header prefixes performed comparably to paid LLM enrichment" | Both are spoken, because the parties are named: Anthropic's own figures are given as Anthropic's internal test, and the independent result follows with its authors. The advice taken: try free heading prefixes first. MONITOR. |
| Does passage order matter? | claude, Liu et al.: performance "is often highest when relevant information occurs at the beginning or end" | claude, Chroma: LLMs are "relatively insensitive to the position" | Order passages best-first as cheap insurance (claude's own resolution). The narration names Liu et al.'s finding only. |
| Liu et al. citation precision | claude: 74.5% (paper) | claude: 74% (Semantic Scholar abstract) | 74.5%, from the paper. |
| Skip RAG for a small corpus | claude: Anthropic's "under 200,000 tokens (about 500 pages)" rule | claude: "Current Claude models list 1M-token context windows, which moves that threshold upward, but the 200K guidance has not been re-published"; gemini: Lost in the Middle degradation in long contexts | Teach the rule as Anthropic's 2024 guidance with a MONITOR caption; narration adds that long contexts lose facts in the middle. |
| What RAG fixes | chatgpt: "Studies also show RAG dramatically reduces 'hallucinations'" (no study cited) | gemini: Magesh et al. 17 to 33% hallucination in retrieval-backed legal tools; claude: "A common misreading is 'RAG stops hallucination'" | B, sourced. This is the click of "Your Own Documents". |
| Embeddings and keywords | chatgpt: "returns functions that do CSV parsing, even if no 'CSV' keyword appears"; the topic's own wording "by meaning, not keywords" | claude: "Teach 'by meaning, plus keywords'"; gemini: BM25 beat text-embedding-3-large on financial QA, hybrid beat both | B. Embeddings find meaning; keywords find identifiers; hybrid wins on the measured benchmark. This is the click of "Search by Meaning". |
| Reranker model names | chatgpt: "OpenAI's `bge-reranker-v2`" | claude, gemini: Cohere rerank-v5.0-pro and -fast; open cross-encoders | Claude and Gemini. bge-reranker is not an OpenAI model; chatgpt's line is not used. |
| Model names and prices | chatgpt: "gpt-6.1", "Claude 4 with a large context window" | claude, gemini: Claude Fable 5.2, Opus 5.6, Sonnet 5.6, Haiku 5.5; GPT-6.3 Astra, GPT-6.2 Sol, GPT-6.1 Terra, GPT-6 Luna | claude and gemini, dated vendor pages. |
| Gemini 3.8 Flash price | claude: "$0.75 input / $3.75 output ... through 31 December 2026, then $1.50/$7.50 from 1 January 2027" | none | Not used on screen; if a worker needs it, the 2027 figure, with MONITOR. |
| Contextual retrieval URL | claude: anthropic.com/engineering/contextual-retrieval | gemini: anthropic.com/research/contextual-retrieval | Same work. Provenance uses claude's URL. |

A quotation whose attribution and citation disagree is not used: chatgpt's Pinecone quotations ("if chunks are too small or too large...") appear in two different wordings in the same brief and carry no URL, so they are not quoted on screen.

## 5. MONITOR flags

Time-sensitive claims. Every one placed on a scene carries a MONITOR caption.

| Claim | Brief | Scene |
|---|---|---|
| Agents use about 4x chat tokens, multi-agent about 15x; multi-agent beat single-agent by 90.2% (internal eval) | claude | The Research Loop, scene 7 |
| Token usage explained 80% of performance variance on BrowseComp | claude | The Research Loop, scene 8 |
| Anthropic's 200,000-token "skip RAG" threshold, which predates current 1M-token windows | claude | Your Own Documents, scene 6 |
| Sonnet 5.6 cache read $0.10 vs $2.00 uncached input per million tokens | gemini | Your Own Documents, scene 6 |
| Magesh et al. legal RAG hallucination 17 to 33% | gemini | Your Own Documents, scene 7 |
| `search_result` block with `citations` enabled (API shape) | claude, gemini | Your Own Documents, scene 5 |
| OpenAI default chunking 800 tokens with 400 overlap | claude | Where to Cut, scene 5 |
| Chroma: chunking changed recall by up to 9% | claude | Where to Cut, scene 6 |
| Contextual retrieval $1.02 per million document tokens (2024 prices); independent tests found marginal gains | claude, gemini | Where to Cut, scene 7 |
| Gemini embedding model names and `task_type` behaviour | claude | Search by Meaning, scene 5 |
| Financial benchmark: BM25 vs text-embedding-3-large; hybrid +8.1 points Recall@5 | gemini | Search by Meaning, scene 7 |
| Anthropic 67% fewer retrieval failures with reranking (5.7% to 1.9%) | claude | Best Passages First, scene 4 |
| Cohere rerank-v5.0-pro model name and parameters | claude, gemini | Best Passages First, scene 5 |
| Rerank v4.0 Pro +12.1 points Recall@5 | gemini | Best Passages First, scene 6 |
| Third-party reranking cost model: $1,075 of $1,085.28 a month at 100 candidates, $537.50 at 50 | gemini | Best Passages First, scene 7 |
| MiniLM reranker dropped NDCG@10 from 0.7173 to 0.6355 | gemini | Best Passages First, scene 8 |
| Anthropic web_search / web_fetch tool versions; $10 per 1,000 searches | gemini, claude | Scoping the Web, scene 6 |
| No vendor tool has a date-range filter (a product limit that may change) | claude, gemini | Scoping the Web, scene 7 |
| Liu et al. 51.5% and 74.5% (2023 audit of named products) | claude, gemini | Checking Every Citation, scenes 4 and 8 |
| Claude cannot combine citations with structured outputs | claude | Checking Every Citation, scene 6 |
| Judge tier prices $0.10/$0.50 and $2/$10 per million tokens | gemini, claude | Checking Every Citation, scene 7 |
| Tow Center: incorrect rate above 60%, from secondary reporting (gigazine) | gemini | Checking Every Citation, scene 8 (if used) |
| LLM judge flip rate 13.6% (one trial) to about 5% (11 trials) | gemini | Testing the Checker, scene 8 |

Not flagged by any brief and added here: every model price, every benchmark figure above, and the third-party pricing audit (intuitionlabs), which gemini says it used because the "direct pricing page" was "unread".

## 6. Genuine reversals

Candidates for a click, one per topic. Each overturns what a learner would expect.

| Topic | Expectation | What the evidence shows | Passage |
|---|---|---|---|
| 1. Research agents | More agents means better research. | Token usage alone explained 80% of the performance variance; early versions spawned 50 subagents for simple queries. Tokens spent well explain the gain, and a simple question needs one agent. | claude "Token usage alone explained 80%"; claude "early versions spawned 50 subagents" |
| 2. RAG | Retrieval stops the model inventing things. | Legal research tools built on retrieval still hallucinated 17 to 33% of the time; when retrieval misses, the model answers from memory and nobody notices. | gemini "In a preregistered Stanford study"; claude "RAG fails silently when retrieval misses" |
| 3. Chunking | Paying a model to add context to every chunk beats a cheap fix. | Independent tests found the gains marginal, and free heading prefixes did about as well once a good retriever and reranker were in place. | claude "Kuehlkamp, Moreira and Rund"; gemini "A 2026 study comparing header-led chunking" |
| 4. Embeddings | Meaning-based search replaces keyword search (the topic's own phrase). | On financial documents BM25 beat a leading embedding model on most metrics; hybrid beat both. Search finds passages by meaning plus keywords. | gemini "Even with modern commercial models, a 2026 benchmark"; claude "The week's phrase" |
| 5. Reranking | Adding a reranker always helps. | A small reranker on a strong embedder made results worse, and no reranker can lift a passage the first stage missed. | gemini "Conversely, a 2024 multi-stage study"; gemini "If they aren't there" |
| 6. Web | The time window is the easy field to set. | Domain authority and exclusions have tool settings; no vendor search tool has a date filter, so our own code has to check dates. | claude "None of the vendor tool pages"; gemini "has no structured date-range parameter" |
| 7. Citations | A cited, fluent answer is a trustworthy one. | Only about half of cited sentences were fully supported, and the answers that read best had the worst citations. | claude "citation quality was inversely correlated" |
| 8. Named reader | Polishing the write-up for the reader is the safe last step. | The rewrite is where qualifiers and citations fall off, so the checker has to run after the final rewrite. | gemini "always run the citation checker (Topic 7) after the final audience-rewriting pass"; claude "Summaries merge two sources" |
| 9. Evals | A high catch rate means a good checker. | A checker that rejects everything catches every planted error; the false-alarm rate is what exposes it. Easy plants also overstate the score. | gemini "preventing a trivial 'reject everything' checker"; claude "Catching easy plants overstates" |

## 7. Learning outcomes and topics

Status per brief. Only `research-brief-claude` has a claim audit table (Appendix B). `research-brief-gemini` promises one but the file ends before it. `research-brief-chatgpt` has only an Appendix C list. Where a brief has no audit, the column records what its text supports.

| LO | Outcome | claude (Appendix B) | gemini (no audit; text) | chatgpt (Appendix C; text) |
|---|---|---|---|---|
| 1 | Build a research agent that answers questions from their own documents using RAG | Supported | Supported in text (Lewis et al.; search_result blocks) | Supported in text, no URLs |
| 2 | Choose a chunking approach and show how it changes what is retrieved | Supported | Supported in text (chemistry grid search; 2026 header study) | Supported in text, no URLs |
| 3 | Explain what embeddings and reranking add, and check retrieval | Supported | Supported in text (financial benchmark; Recall@k) | Supported in text, no URLs |
| 4 | Write a research brief scoping a web search by question, authority, time window, exclusions | Partly: no time-window filter | Partly in text: "no structured date-range parameter" | Treated as best practice; says date filters exist (contradicted) |
| 5 | Add a checker that opens each cited source and confirms the claim | Partly: need sourced, no measured checker | Supported in text (ALCE, FActScore, four-step pipeline) | Not supported: "our design requirement" |
| 6 | Write findings for a named reader, every claim cited | Partly: citation need sourced, named reader not | Supported in text (Google Technical Writing One) | Supported in text (ClimbX, DataTalks Club), no URLs |
| 7 | Test the checker on saved runs with planted wrong citations and report the catch rate | Partly: small evals sourced, planting not | Supported in text (Anthropic eval guide on balanced sets; no source names planting specifically) | Treated as general eval practice |

**Topic claims rated partly supported, or that are course conventions.** These are for the auditor and the provenance files. Scenes and narration state them as practice and never label them as the course's, a framework's or a rule of thumb.

- The four-field research brief (question, source authority, time window, exclusions). Domain filters are sourced; no tool enforces the time window (claude T6 "Partly").
- "Reusing the same steps" on the web. The pipeline is the same, but Anthropic contrasts one-shot RAG with multi-step web search (claude "Reusing the same steps' is only partly true").
- "By meaning, not keywords" (topic 4 wording). Partly: embeddings miss exact matches. The video teaches "meaning plus keywords".
- The disposition policy (pass SUPPORTED, human for PARTLY, drop NOT FOUND). claude calls it "this brief's recommendation, not a sourced standard"; gemini's three dispositions cite a practitioner blog (kabas-ai).
- Writing for a named reader. claude finds no direct research (Not supported); gemini and chatgpt cite technical-writing guides. Stated as practice.
- Planted wrong citations as a test method. No retrieved source documents the protocol (claude Appendix C); balanced test sets are sourced (gemini, Anthropic eval guide).
- The seed material's own conventions used in this module: the G/T C S prompt template's Audience and References lines, "Open two or three cited sources", "Never let the session that produced the work grade it". Stated as practice.

**Vocabulary decision for the auditor.** The checker bans the word "brief" in narration (production vocabulary). The video calls the four-field scope document the **research scope**, in narration and on screen, so the voice and the labels match. The deferred exercises keep their own wording.

**Tools.** The inputs list VS Code, Claude Code, Codex, a Python starter repository, and web search and fetch tools. No topic covers them, so no scene teaches them. Code excerpts name the vendor API they use. claude notes "No public source exists for the course's starter repository".
