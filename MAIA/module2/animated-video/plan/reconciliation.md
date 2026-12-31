# Reconciliation: Research and Reporting Agents (MAIA, Week 2)

Briefs read in full: `research-brief-claude.md`, `research-brief-chatgpt.md`, `research-brief-gemini.md`, plus the seed material `profiles/maia/prompt-template-seed.md`. Passages are cited by brief and first words. The workers read the raw briefs plus this file.

How far each brief can be trusted, from reading them:

- **claude**: every claim carries a URL, it states its own limits, and it flags what it did not read. First choice when a figure appears only once.
- **gemini**: the widest evidence and the most figures, with a URL beside each. Most of its 2025 and 2026 studies appear in no other brief, so they are single-brief claims.
- **chatgpt**: no inline URLs, only a source list at the end. Its figures and quotations cannot be traced from the text. Use it for agreement, never as the only source of a figure or a quotation.

## 1. Claims in every brief

- A research agent runs the agent loop (reason, call a tool, read the result, decide the next step, stop) with tools that return documents, and its answer carries citations.
- RAG retrieves relevant passages and places them in the prompt before the model answers.
- A model has a training cutoff and has never seen an organisation's private documents.
- RAG lowers the risk of invented answers and does not remove it. When retrieval misses, the model can still answer confidently.
- Chunk size and overlap are settings the builder chooses; documents can also be split on headings and sections. No size is best for every document set.
- OpenAI's hosted vector stores default to 800-token chunks with 400 tokens of overlap.
- Small chunks are precise and lose context. Large chunks keep context and dilute the match.
- An embedding is a list of numbers that places texts of similar meaning close together. A reranker rescores a shortlist and puts the most relevant passages first.
- A retrieval failure and an answer failure are different faults, and retrieval is checked first.
- Three approaches exist: documents in the prompt, RAG, web search. Size, rate of change and whether the facts are public all bear on the choice.
- A research brief sets the question, source authority, time window and exclusions.
- A citation is a pointer. Someone has to open the source and confirm the claim.
- Planted errors measure only the failures the tester thought of.
- Unconfirmed claims are removed, flagged or handed to a person.

## 2. Claims in two briefs

| Claim | In | Missing from |
|---|---|---|
| Anthropic's tests: top-20 retrieval failures fell from 5.7% to 3.7% (contextual embeddings), 2.9% (keyword search added), 1.9% (reranking added), a 67% reduction | claude, gemini | chatgpt |
| Keyword search (BM25) catches identifiers and codes that embeddings blur; run both and merge | claude, gemini | chatgpt mentions hybrid search without the reason |
| Several-agent research systems split a question across parallel subagents and use far more tokens | claude, gemini | chatgpt names the pattern only |
| Current leading models accept about 1 million tokens | claude, gemini | chatgpt |
| Lost in the Middle (Liu et al.): accuracy is lowest when the needed passage sits in the middle of a long input | claude, gemini | chatgpt |
| Domain allow-lists are tool parameters; Anthropic's and OpenAI's web search tools offer no publication-date filter | claude, gemini | chatgpt |
| Web pages can carry hidden instructions, so fetched text is treated as untrusted | claude (exfiltration warning), gemini (Greshake et al.) | chatgpt |
| Search broad first, then narrow | claude, gemini | chatgpt |
| Planted errors are a form of mutation testing | claude (Just et al. 2014), gemini (Jia and Harman 2011) | chatgpt calls it an analogy |
| Saved runs are needed because agents vary between runs | claude, gemini | chatgpt mentions saved runs without the reason |

## 3. Claims in one brief

Kept, with the brief marked. Each is a single-brief row for the auditor.

| Claim | Brief |
|---|---|
| BrowseComp (OpenAI, April 2025, 1,266 questions): browsing attached to GPT-4o moved accuracy from 0.6% to 1.9%; the Deep Research agent reached 51.5% | gemini |
| 84.7% of final-report errors in one multi-agent system (Nvidia AI-Q) arose at the lead agent, largely dropped or corrupted citations (Hirsch et al., EMNLP, October 2026) | gemini |
| Anthropic: agents use about 4 times the tokens of chat, multi-agent systems about 15 times | claude |
| Lewis et al. 2020: swapping a 2016 index for a 2018 index updated answers with no retraining (70% and 68% accuracy with matching indexes, 12% and 4% mismatched) | gemini |
| Stanford RegLab (Magesh et al., May 2024): commercial legal RAG tools hallucinated more than 17% of the time | gemini |
| Structure-based chunks beat fixed-size chunks on German statutes: Recall@10 of 0.47 (subsection) and 0.46 (section), fixed 256/64 worst (arXiv 2605.19806) | claude |
| Fixed-size chunking beat semantic chunkers on all four real document sets tested (Qu, Tu and Bao, October 2024) | gemini |
| Chroma: 200 tokens with no overlap gave 6.5% precision and 75.7% recall; 250 tokens with 125 overlap gave 4.9% precision and 78.7% recall | gemini |
| Keyword search beat a commercial embedding model on financial documents: Recall@5 of 0.644 against 0.587; both together 0.695; with a reranker 0.816 (arXiv 2604.01733, April 2026) | gemini |
| NoLiMa (Modarressi et al., ICML 2025): 11 of 13 models fell below half of their short-input score at 32,000 tokens once wording clues were removed | gemini |
| Monthly cost model, 500,000-token set, 1,000 questions: $1,008 uncached, $155.50 cached, $20.03 with RAG and reranking | gemini |
| Liu, Zhang and Liang 2023: 51.5% of generated sentences fully supported by their citations, 74.5% of citations supporting their sentence, fluency inversely correlated with citation quality | claude |
| Just et al. 2014: 27% of 357 real software faults were not coupled to common planted faults | claude |
| Fact-checking models pass a claim because its words repeat from the source, and struggle with negation (Rao, Han and Callison-Burch, 2025) | gemini |
| Never rely on blocked domains for security, because copies reach the model through caches and mirrors; use an allow-list | gemini |

The cost model was recomputed from the prices the brief gives. $1,008 and $155.50 come out exactly. $20.03 leaves out the question text the reranker also bills, a difference of about eight cents.

## 4. Contradictions

| Topic | The readings, verbatim | Side taken and why |
|---|---|---|
| **4. "By meaning, not keywords"** | claude: "'Finding passages by meaning, not keywords' overstates embeddings: the evidence favours meaning plus keywords." gemini marks the phrase "Not supported" as a design. chatgpt: "not just keyword matches", no conflict found. | Teach what an embedding does (match by meaning), then that keyword search runs beside it. The topic line was reworded to match at gate 1. |
| **5. How much fits in the prompt** | claude: "under 200,000 tokens (about 500 pages) could simply go in the prompt" (Anthropic, 2024). gemini: a 32,000-token guard, from NoLiMa. chatgpt: "small (<100 pages)" and "large (>1000 pages)", with no source. | No fixed cut-off is stated. The window is a ceiling; the usable size is found by testing. The 32,000-token result is told as one study on 2025 models. The page counts from chatgpt are not used. |
| **5. Long input or RAG** | claude: results conflict and "the winner depends on the model". gemini: Li et al. favour long input, OP-RAG favours retrieval. chatgpt: RAG for large or changing sets. | Match the approach to the question: whole-document reading goes in the prompt, one fact in a large set goes to RAG. No winner is declared. |
| **3. Does chunking decide what is found?** | claude: Supported. gemini: "implying chunking alone decides retrieval overstates its weight". chatgpt: Supported. | Chunking sets the limit on what can be returned, because the retriever returns only chunks. The narration never says it decides alone. |
| **3. Overlap** | gemini: heavy overlap lowers precision. chatgpt: "A common mistake is to ignore overlap". OpenAI's default is 50% overlap. | Overlap protects sentences at a boundary and has a cost. Modest overlap, then test. |
| **3. Structure or fixed size** | claude: structure beats fixed size on statutes. gemini: fixed size beats semantic chunkers. | No real conflict. Semantic chunking (a model guesses the topic breaks) and structure-based chunking (the document's own headings) are different methods. Narration keeps them apart. |
| **1. One agent or several** | claude and gemini: Anthropic's multi-agent system beat a single agent by 90.2% on its own test. gemini: OpenAI advises one agent first; Hirsch et al. trace most errors to the lead agent. | One agent is the starting point. The multi-agent choice is outside the topic line and stays a clause. |
| **7. Is "write for a named reader" supported?** | claude: "Not supported". gemini: Supported, from US Department of Labor plain-language guidance. chatgpt: Supported, with no traceable source. | Stated as practice. The federal guidance (identify the reader, lead with the main point) stands behind it in provenance. |
| **8. What to do when the quotation is missing** | claude's code removes it. gemini hands high-risk gaps to a person, because removal "could drop a legal requirement unnoticed". chatgpt: flag or remove. | The stakes decide. Remove, flag and hand back each get the condition that calls for them. |
| **8. How to find support in a page** | chatgpt: search the page for the claim's words ("30%" and "growth"). gemini: repeated words are a known way for a checker to be fooled. | Finding the words is the first check. Judging support is a separate one. |
| **Tools** | chatgpt describes Claude Code and Codex as "variants of their chat models tuned for coding" from 2024 and 2021. The other two cite current product pages: they are coding agents. | chatgpt loses, outside the product window. No scene depends on it. |

**A coincidence to watch.** 51.5% appears twice and means two things: Deep Research's accuracy on BrowseComp (video 1) and the share of supported sentences in Liu et al. (video 7). Both were checked in the briefs. Video 1 says "about half" so the same number is not heard twice.

**URL difference.** The multi-agent post is cited as `anthropic.com/engineering/multi-agent-research-system` (claude) and `anthropic.com/research/multi-agent-research-system` (gemini). Provenance uses the first; the auditor should open it once.

## 5. MONITOR flags

- Context windows of about 1 million tokens on current leading models.
- OpenAI's 800/400 chunking default.
- The monthly cost model ($1,008, $155.50, $20.03), which rests on December 2026 list prices.
- No publication-date filter in Anthropic's or OpenAI's web search tools.
- BrowseComp figures: April 2025, older models.
- NoLiMa and Lost in the Middle: older models than those on sale now.
- Liu et al. 2023 audited products that have since changed; claude notes that no repeat on current systems was found.
- Stanford RegLab: 2024 versions of the products.
- Anthropic's 5.7% to 1.9%: a vendor's own test on 2024 models; claude cites independent work that found smaller gains.
- arXiv 2604.01733, 2605.19806: preprints.
- Hirsch et al. 2026: one system.

No video states a model price or names a model tier. Prices appear only through the cost comparison in video 5.

## 6. Genuine reversals

| Topic | The reversal | Passage |
|---|---|---|
| 1 | Giving a model a browser barely improves its research. The loop around the browser does. | gemini, "On OpenAI's BrowseComp benchmark" |
| 2 | An answer can be tied to a retrieved source and still be wrong. | gemini, "However, subsequent independent audits demonstrate" |
| 3 | More overlap feels safer, and it returns more irrelevant text for a small gain in recall. | gemini, "In Chroma's chunking technical report" |
| 4 | Exact-word matching, the older method, beat search by meaning on financial documents. | gemini, "In the April 2026 benchmark" |
| 5 | A document that fits in the window can still be read badly. | gemini, "Reinforcing that caution, NoLiMa" |
| 6 | A date limit typed into the prompt is a request the tool never enforces. | claude, "\"Only after June 2026\" in a prompt" |
| 7 | The answers that read best were the ones with the weakest citations. | claude, "Auditing Bing Chat" |
| 8 | A perfect score on planted errors says nothing about the errors nobody planted. | claude, "Planted errors are a form of mutation analysis" |

## 7. Learning outcomes and topics

| LO | claude | chatgpt | gemini |
|---|---|---|---|
| 1. How a research agent works, and how it extends the agent loop | Supported | Supported | Supported |
| 2. Why an agent needs your own documents; RAG | Partly supported (private or recent facts only) | Supported | Partly supported (public questions can be grounded on the web) |
| 3. Chunking decides what the agent can find | Supported | Supported | Partly supported (the embedding model matters as well) |
| 4. What embeddings and reranking add; check retrieval first | Supported, except "not keywords" | Supported | Supported; the topic line's "not keywords" is Not supported |
| 5. When documents in the prompt are enough; when RAG or web search is needed | Supported; size and change rate Partly supported | Partly supported | Partly supported (accuracy on long input and question volume matter as well) |
| 6. The research brief | Partly supported (no date filter found) | Supported | Supported |
| 7. Named reader, cited claims, a citation is not proof | Reader-first Not supported; the rest Supported | Supported | Supported |
| 8. The checker, planted citations, unconfirmed claims | Partly supported (policy unsourced) | Partly supported | Supported |

Conventions stated as practice, with no outside source for the exact form: the three endings of a run (done, give up, hand back); the four fields of a research brief as a set; testing the checker by planting wrong citations; the three outcomes for an unconfirmed claim as a set. Narration states them directly and never labels them.
