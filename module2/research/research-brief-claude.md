# Week brief: research agents with RAG, web research and a citation checker

**Scope note.** The evidence supports teaching this week as one pipeline: plan, retrieve, read, cite, check. Retrieval quality depends on measurable choices (chunking, hybrid keyword-plus-embedding search, reranking), and citation checking is necessary because published audits find many cited statements unsupported. This brief covers the nine conceptual topics in order, the week's tools, a source ledger (Appendix A), a check of the week's own claims (Appendix B), and conflicts, unread sources and unsupported claims (Appendix C). Product facts come from vendor pages retrieved on 2026-12-23. None of those pages showed a "last updated" date, so being inside the product window rests on retrieval date alone.

**TL;DR**
- Teach RAG as "find the right passages, then answer only from them". The largest measured gains come from hybrid search plus reranking: Anthropic reports a 67% cut in top-20 retrieval failures (5.7% → 1.9%) [source: https://www.anthropic.com/engineering/contextual-retrieval, accessed 2026-12-23].
- A checker is not optional. In a human audit of generative search engines, only 51.5% of generated sentences were fully supported by their citations, and 74.5% of citations supported their sentence [source: https://openreview.net/pdf?id=ZQV5iRPAua, accessed 2026-12-23].
- The week's framing is mostly supported. Three parts lack a retrieved source: "by meaning, not keywords" needs qualifying (embeddings miss exact identifiers); no retrieved vendor web tool has a native time-window filter; and the "planted wrong citations" test method is good practice but has no published source.

## 1. Research agents: how an agent plans a question; retrieves; reads; cites

**The idea.** A research agent is a language model that uses tools (search, fetch, file lookup) in a loop until it can answer a question with sources. Anthropic defines an agent as an LLM "autonomously using tools in a loop" [source: https://www.anthropic.com/research/multi-agent-research-system, accessed 2026-12-23]. For a functional professional, it is a junior analyst who writes a plan, looks things up, reads what it finds, and footnotes the answer.

**The mechanism.** In Anthropic's Research system, a lead agent thinks through the approach and saves its plan to memory, because context beyond 200,000 tokens is truncated. It then creates subagents that each run searches and judge the results, synthesises their findings, and decides whether more research is needed. A separate CitationAgent then works out where in the documents each claim should be cited [source: https://www.anthropic.com/research/multi-agent-research-system, accessed 2026-12-23]. The division of labour: the model decides what to search and when to stop; the tools run searches and return pages; the surrounding code (the harness) runs the loop, stores memory, enforces budgets and assembles citations.

**The evidence.** A multi-agent setup (Claude Opus 4 as lead, Claude Sonnet 4 as subagents) beat single-agent Claude Opus 4 by 90.2% on Anthropic's internal research eval. Token usage alone explained 80% of performance variance on BrowseComp. The cost is real: agents used about 4× the tokens of chat, and multi-agent systems about 15×. Parallel subagents (3–5) and parallel tool calls (3+) cut research time by up to 90% on complex queries [source: https://www.anthropic.com/research/multi-agent-research-system, accessed 2026-12-23].

**Code excerpt (Anthropic web search and web fetch server tools).**
```python
import anthropic
client = anthropic.Anthropic()
response = client.messages.create(
    model="claude-opus-5-6",
    max_tokens=2048,
    messages=[{"role": "user", "content": "Find and read our supplier's current returns policy."}],
    tools=[
        {"type": "web_search_20250305", "name": "web_search", "max_uses": 3},
        {"type": "web_fetch_20250910", "name": "web_fetch", "max_uses": 5,
         "citations": {"enabled": True}},
    ],
)
for block in response.content:
    print(block.type)
```
`tools` gives the model a search tool and a fetch tool. `max_uses` caps each tool's calls per request, and `citations` makes fetched passages citable. The loop prints each returned block type (search calls, results, cited text), so learners can watch plan, retrieve, read and cite happen [source: https://platform.claude.com/docs/en/agents-and-tools/tool-use/web-fetch-tool, accessed 2026-12-23]. Earlier versions of this page required the beta header `web-fetch-2025-09-10` [source: https://docs.claude.com/en/docs/agents-and-tools/tool-use/web-fetch-tool, accessed 2026-12-23], so mark the excerpt as possibly beta.

**Worked examples.** *Operations:* a procurement lead asks, "Which of our five logistics suppliers changed their liability terms this year?" The agent plans one sub-question per supplier, fetches each terms page and cites the clause. *Data/engineering:* an analyst asks why a nightly job's row counts dropped; the agent searches the runbook and incident log and answers with a cited cause.

**The decision for a technical lead.** Option A is a single agent with a small tool budget: cheapest and easiest to debug, but weaker on broad questions. Option B is an orchestrator with subagents: faster and broader on breadth-first questions, at roughly 15× chat token cost. The risk is coordination failure; early versions spawned 50 subagents for simple queries. Anthropic's rule of thumb is 1 agent with 3–10 tool calls for simple fact-finding, and more than 10 subagents only for complex research [source: https://www.anthropic.com/research/multi-agent-research-system, accessed 2026-12-23].

**Where it breaks down.** Agents misjudge effort, run overly long specific queries, and duplicate each other's work when delegation is vague. Errors compound across long runs, so production systems need checkpoints and resumable execution [source: https://www.anthropic.com/research/multi-agent-research-system, accessed 2026-12-23]. A common misreading is "more agents = better"; the evidence says tokens spent well explain most of the gain. Quotable line: "The essence of search is compression: distilling insights from a vast corpus." (Anthropic, Hadfield et al.)

## 2. Retrieval-augmented generation (RAG), explained simply: why an agent needs your own documents

**The idea.** RAG means the system first looks up relevant passages from a document collection, then asks the model to answer using them. Anthropic describes it as retrieving "relevant information from a knowledge base" and appending "it to the user's prompt" [source: https://www.anthropic.com/engineering/contextual-retrieval, accessed 2026-12-23]. Your agent needs your documents because the model was never trained on your policies, contracts or tickets.

**The mechanism.** Lewis et al. (2020) coined the term for models that combine "parametric" memory (knowledge stored in the model's weights) with "non-parametric" memory (a searchable index of passages) [source: https://www.semanticscholar.org/paper/Retrieval-Augmented-Generation-for-NLP-Tasks-Lewis-Perez/659bf9ce7175e1ec266ff54359e2bd76e0b7ff31, accessed 2026-12-23]. In today's practice the code splits documents into chunks, embeds them, and stores them in a vector database. At question time it finds the most similar chunks and puts them in the prompt, and the model writes the answer [source: https://www.anthropic.com/engineering/contextual-retrieval, accessed 2026-12-23].

**The evidence.** Lewis et al. reported that models' "ability to access and precisely manipulate knowledge is still limited", and their RAG models set the state of the art on three open-domain QA tasks; the paper was accepted at NeurIPS 2020 [source: https://arxiv.org/abs/2005.11401, accessed 2026-12-23]. RAG is not always needed. Anthropic advises that a knowledge base under 200,000 tokens (about 500 pages) can go straight into the prompt, and says prompt caching cuts latency by more than 2x and costs by up to 90% [source: https://www.anthropic.com/engineering/contextual-retrieval, accessed 2026-12-23]. Current Claude models list 1M-token context windows [source: https://platform.claude.com/docs/en/models/overview, accessed 2026-12-23], which moves that threshold upward, but the 200K guidance has not been re-published (Appendix C).

**Code excerpt (pass your retrieved chunks as citable search results, Anthropic).**
```python
import anthropic
client = anthropic.Anthropic()
chunk = {"type": "search_result", "source": "hr/leave-policy.pdf#p3",
         "title": "Leave policy 2026",
         "content": [{"type": "text", "text": "Employees accrue 2 days of leave per month."}],
         "citations": {"enabled": True}}
resp = client.messages.create(
    model="claude-opus-5-6", max_tokens=1024,
    messages=[{"role": "user", "content": [chunk,
        {"type": "text", "text": "How much leave do employees accrue?"}]}])
for block in resp.content:
    if block.type == "text":
        print(block.text, getattr(block, "citations", None))
```
`chunk` wraps one retrieved passage with a source and title. `citations.enabled` turns citing on, because it is off by default. The loop prints each answer segment with the citation that points back to your source [source: https://platform.claude.com/docs/en/build-with-claude/search-results, accessed 2026-12-23].

**Worked examples.** *HR:* an HR partner's agent answers "Can a part-timer carry over leave?" from the handbook and cites the exact clause. *Data/engineering:* a data scientist indexes 300 internal experiment write-ups so the agent can answer "Have we tested price anchoring before?" with links.

**The decision for a technical lead.** Option A is to put everything in the prompt (with caching) when the corpus is small: simplest and no retrieval errors, but token cost grows with the corpus. Option B is managed RAG, for example OpenAI file search, where adding a file to a vector store "automatically parses, chunks, embeds and stores" it [source: https://platform.openai.com/docs/guides/retrieval, accessed 2026-12-23]. It is fast to ship but gives less control. Option C is self-built RAG with your own embeddings and reranker: the most control and the most engineering.

**Where it breaks down.** RAG fails silently when retrieval misses, and the model then answers from memory. Anthropic notes that traditional RAG "often destroy[s] context" when chunks are cut from their documents [source: https://www.anthropic.com/engineering/contextual-retrieval, accessed 2026-12-23]. A common misreading is "RAG stops hallucination". It only supplies evidence; checking that the answer uses it is Topic 7. Quotable line: "their ability to access and precisely manipulate knowledge is still limited" (Lewis et al., 2020).

## 3. Chunking: chunk size and overlap; splitting by document structure

**The idea.** Chunking cuts long documents into smaller passages so the system can find and quote the right piece. Chunk size is the length of each piece, usually counted in tokens (roughly word-pieces). Overlap is the text that consecutive chunks share, so a sentence cut at a boundary still appears whole in one of them. Structure-based splitting cuts at headings, sections or paragraphs instead of fixed lengths.

**The mechanism.** The code, not the model, splits documents at ingestion. A fixed-size splitter counts tokens. A recursive splitter tries paragraph breaks first, then sentences, then words. Semantic or LLM chunkers use embeddings or a model to choose boundaries [source: https://www.trychroma.com/research/evaluating-chunking, accessed 2026-12-23]. In OpenAI vector stores, the default "auto" strategy currently uses 800-token chunks with 400-token overlap, and a "static" strategy lets you set `max_chunk_size_tokens` between 100 and 4096 [source: https://developers.openai.com/api/reference/resources/vector_stores/subresources/file_batches/methods/create, accessed 2026-12-23]. Anthropic's Citations API splits plain text and PDFs into sentences itself, but uses custom content blocks "as they are" [source: https://platform.claude.com/docs/en/build-with-claude/citations, accessed 2026-12-23].

**The evidence.** Chroma's technical report (Smith and Troynikov, 3 July 2024) measured retrieval at the token level. It found chunking choice changed recall by up to 9%, that "default settings for certain popular chunking strategies can lead to relatively poor performance", and that the RecursiveCharacterTextSplitter "often perform[s] well in practice when parametrized appropriately" [source: https://www.trychroma.com/research/evaluating-chunking, accessed 2026-12-23]. Evidence on structure-aware splitting is mixed. A 2026 preprint by Kuehlkamp, Moreira and Rund (University of Notre Dame) says "Anthropic-style contexts produce only marginal gains in independent evaluation". It also reports that contextualisation helps in-corpus retrieval but hurts in-document retrieval, and that "Under realistic token budgets... the prepended contexts are strictly harmful" [source: https://arxiv.org/pdf/2610.10170, accessed 2026-12-23].

**Code excerpt (set chunk size and overlap on an OpenAI vector store).**
```python
from openai import OpenAI
client = OpenAI()
vs = client.vector_stores.create(name="policies")
batch = client.vector_stores.file_batches.create(
    vector_store_id=vs.id,
    file_ids=["file-abc123", "file-abc456"],
    chunking_strategy={"type": "static",
        "static": {"max_chunk_size_tokens": 1200, "chunk_overlap_tokens": 200}},
)
print(batch.status)
```
`vector_stores.create` makes the index, and `file_batches.create` adds uploaded files. `chunking_strategy` replaces the 800/400 default with 1,200-token chunks and 200 tokens of overlap. `status` shows whether ingestion finished [source: https://developers.openai.com/api/reference/resources/vector_stores/subresources/file_batches/methods/create, accessed 2026-12-23].

**Worked examples.** *Finance:* expense-policy PDFs split by numbered section return "per diem, international travel" as one intact rule. A 200-token fixed split separates the rate table from its heading. *Data/engineering:* an engineer indexes API docs twice (fixed 400-token chunks vs splits at Markdown headings), runs the same 30 questions on both, and compares the passages returned. This is learning outcome 2 in practice.

**The decision for a technical lead.** Managed defaults (800/400) cost nothing to configure but may not suit your documents. Tuned recursive splitting costs a small eval set and an afternoon. LLM-based chunking adds one model call per document and, in Chroma's tests, did not win on every metric [source: https://www.trychroma.com/research/evaluating-chunking, accessed 2026-12-23]. Larger chunks raise recall but add irrelevant tokens, which cost money and distract the model. Smaller chunks sharpen citations but lose context.

**Where it breaks down.** Chunks lose their referents ("the company", "this setting"). Anthropic's example chunk "The company's revenue grew by 3%" names neither the company nor the period [source: https://www.anthropic.com/engineering/contextual-retrieval, accessed 2026-12-23]. A common misreading is that one "best" chunk size exists; it depends on the corpus and has to be measured. Quotable line: "default settings for certain popular chunking strategies can lead to relatively poor performance" (Smith and Troynikov, Chroma).

## 4. Embeddings and vector search: finding passages by meaning, not keywords

**The idea.** An embedding is a list of numbers that represents a text's meaning, so texts about similar things get similar numbers. Vector search finds the chunks whose numbers are closest to the question's. That is how "When do I get my money back?" can find a passage titled "Refund timelines".

**The mechanism.** An embedding model, separate from the chat model, turns each chunk into a vector at ingestion and the question into a vector at query time. The vector database ranks chunks by similarity, usually cosine similarity, and the code passes the top-K to the prompt [source: https://www.anthropic.com/engineering/contextual-retrieval, accessed 2026-12-23]. Providers differ. Google's `gemini-embedding-001` takes a `task_type` such as RETRIEVAL_DOCUMENT, RETRIEVAL_QUERY, QUESTION_ANSWERING or FACT_VERIFICATION; `gemini-embedding-2` rejects `task_type` and expects the task written into the input [source: https://ai.google.dev/gemini-api/docs/embeddings?amp=, accessed 2026-12-23]. OpenAI file search hides the embedding step and runs "both vector and keyword search" [source: https://platform.openai.com/docs/guides/retrieval, accessed 2026-12-23].

**The evidence.** Anthropic found embeddings plus BM25 (a keyword ranking function) better than embeddings alone. Prepending a 50–100-token, model-written context to each chunk ("Contextual Embeddings") cut top-20 retrieval failures by 35% (5.7% → 3.7%), and adding Contextual BM25 cut them by 49% (to 2.9%) [source: https://www.anthropic.com/engineering/contextual-retrieval, accessed 2026-12-23]. Kuehlkamp, Moreira and Rund (University of Notre Dame) note that these 35–49% figures "come from an internal, non-peer-reviewed benchmark", and they report only marginal gains in independent evaluation [source: https://arxiv.org/pdf/2610.10170, accessed 2026-12-23].

**Code excerpt (Gemini embeddings with task types).**
```python
import numpy as np
from google import genai
from google.genai import types
client = genai.Client()
docs = ["Refunds post within five days.", "Invoices are due in 30 days."]
d = client.models.embed_content(model="gemini-embedding-001", contents=docs,
    config=types.EmbedContentConfig(task_type="RETRIEVAL_DOCUMENT"))
q = client.models.embed_content(model="gemini-embedding-001",
    contents=["When will I get my money back?"],
    config=types.EmbedContentConfig(task_type="RETRIEVAL_QUERY"))
D = np.array([e.values for e in d.embeddings]); qv = np.array(q.embeddings[0].values)
scores = D @ qv / (np.linalg.norm(D, axis=1) * np.linalg.norm(qv))
print(sorted(zip(scores, docs), reverse=True))
```
The first call embeds the documents as documents; the second embeds the question as a query. The last two lines compute cosine similarity and rank passages from closest to farthest [source: https://ai.google.dev/gemini-api/docs/embeddings?amp=, accessed 2026-12-23].

**Worked examples.** *Support:* a ticket saying "app won't let me in" retrieves the "authentication failures" article though no words overlap. *Data/engineering:* an analyst finds that the query "error TS-999" returns generic error pages from embeddings alone. Adding BM25 retrieves the exact code page, as Anthropic's example predicts.

**The decision for a technical lead.** Embeddings-only is simple but misses IDs, SKUs and error codes. Hybrid search (embeddings plus BM25, merged by rank fusion) adds an index and some code; Anthropic measured it as better. Contextual embeddings add a one-time model call per chunk, which Anthropic costed at $1.02 per million document tokens with prompt caching in 2024 [source: https://www.anthropic.com/engineering/contextual-retrieval, accessed 2026-12-23]. Re-cost that at current prices before quoting it.

**Where it breaks down.** The week's phrase "by meaning, not keywords" overstates the case. Anthropic: "While embedding models excel at capturing semantic relationships, they can miss crucial exact matches". Teach "by meaning, plus keywords". A second misreading is that embedding models are interchangeable: Anthropic found Gemini and Voyage embeddings most effective of those it tested [source: https://www.anthropic.com/engineering/contextual-retrieval, accessed 2026-12-23]. Using different models for ingestion and query breaks search entirely.

## 5. Reranking: putting the most relevant passages first

**The idea.** First-stage search is fast but rough. A reranker is a second, slower model that reads the question and each candidate passage together and re-scores them. The best passages go to the top and the rest can be dropped.

**The mechanism.** The code retrieves a wide candidate set (Anthropic used the top 150), sends query and candidates to a reranker that scores each pair, and keeps the top-K (Anthropic used 20) for the prompt [source: https://www.anthropic.com/engineering/contextual-retrieval, accessed 2026-12-23]. Sentence Transformers explains why this works. A cross-encoder scores "pairs of inputs" together and "generally provides superior performance" compared with a bi-encoder (the embedding model). Because it is "often slower", it is used to "re-rank the top-k results" [source: https://sbert.net/docs/cross_encoder/usage/usage.html, accessed 2026-12-23].

**The evidence.** Adding a Cohere reranker to contextual embeddings and contextual BM25 cut top-20 retrieval failures by 67% (5.7% → 1.9%) in Anthropic's tests [source: https://www.anthropic.com/engineering/contextual-retrieval, accessed 2026-12-23]. Cohere's catalogue lists rerank-v5.0-pro as its "highest-quality reranker" and rerank-v5.0-fast as a lighter variant, alongside rerank-v4.0-pro/fast, all with 32k context; rerank-v3.5 has 4k [source: https://docs.cohere.com/docs/rerank, accessed 2026-12-23]. The Rerank 4.0 release notes describe pro as tuned for quality and fast for "low latency and high throughput" [source: https://docs.cohere.com/changelog/rerank-v4.0, accessed 2026-12-23].

**Code excerpt (hosted and open-source rerankers).**
```python
import cohere
from sentence_transformers import CrossEncoder
query = "Are there fitness-related perks?"
candidates = ["Gym membership is reimbursed up to $50/month.",
              "Parking passes are issued by facilities.",
              "Wellness days: two per year."]
co = cohere.ClientV2()
res = co.rerank(model="rerank-v4.0-pro", query=query, documents=candidates, top_n=2)
for r in res.results:
    print(r.index, r.relevance_score)
ce = CrossEncoder("cross-encoder/ms-marco-MiniLM-L6-v2")
print(ce.rank(query, candidates))
```
`co.rerank` sends the query and candidates to Cohere and returns the top two with scores [source: https://docs.cohere.com/v2/docs/reranking-quickstart, accessed 2026-12-23]. `CrossEncoder.rank` does the same locally with an open model.

**Worked examples.** *Sales:* a rep asks "What discount did we give Acme last renewal?" Search returns 40 CRM notes, and the reranker lifts the renewal note above earlier prospecting notes. *Data/engineering:* an engineer logs recall@5 before and after reranking on a labelled set. That is learning outcome 3's "check whether retrieval returned the right passages".

**The decision for a technical lead.** Hosted rerankers (Cohere pro vs fast) trade quality against latency and per-call cost. Open-source cross-encoders cost compute and operations time but keep data in-house. Anthropic notes reranking "inevitably adds a small amount of latency", and that reranking more chunks buys performance at the cost of latency and spend [source: https://www.anthropic.com/engineering/contextual-retrieval, accessed 2026-12-23].

**Where it breaks down.** A reranker cannot recover a passage the first stage never retrieved, so widen the candidate set first. Sources also disagree on whether order matters once passages reach the model. Liu et al. found performance "is often highest when relevant information occurs at the beginning or end of the input context" [source: https://arxiv.org/abs/2307.03172, accessed 2026-12-23]. Chroma argues LLMs are "relatively insensitive to the position" of relevant information [source: https://www.trychroma.com/research/evaluating-chunking, accessed 2026-12-23] (Appendix C). Teach ordering as cheap insurance. Quotable line: "Reranking is better than no reranking" (Anthropic, Contextual Retrieval).

## 6. Extending to the web: collecting and checking the right pages first; reusing the same steps; the research brief

**The idea.** The same retrieve, read and cite steps work on the open web. The difference is that web pages are unvetted, so the agent should collect candidate pages and check they are the right kind of source before reading deeply. A research brief scopes the work: the question, which sources count as authoritative, the time window, and what to exclude.

**The mechanism.** The model writes search queries, hosted search tools run them, and a fetch tool reads full pages. The harness enforces scope through tool parameters and checks. OpenAI's Responses API web search tool takes `filters.allowed_domains`, and `include=["web_search_call.action.sources"]` returns the sources consulted [source: https://developers.openai.com/api/docs/guides/tools-web-search, accessed 2026-12-23]. Anthropic's web fetch tool takes `max_uses`, either `allowed_domains` or `blocked_domains`, and optional citations [source: https://platform.claude.com/docs/en/agents-and-tools/tool-use/web-fetch-tool, accessed 2026-12-23]. Gemini grounding works differently. The model "automatically generates one or multiple search queries and executes them". The legacy response returns `groundingMetadata` with `webSearchQueries`, `groundingChunks` (uri and title) and `groundingSupports`, which link text segments to sources [source: https://ai.google.dev/gemini-api/docs/generate-content/google-search, accessed 2026-12-23]. The current Interactions API returns inline `url_citation` annotations instead [source: https://ai.google.dev/gemini-api/docs/google-search, accessed 2026-12-23].

**The evidence.** Anthropic's human testers found early agents "consistently chose SEO-optimized content farms over authoritative but less highly-ranked sources". Adding source-quality heuristics to prompts fixed it, and Anthropic advises starting with short, broad queries and then narrowing [source: https://www.anthropic.com/research/multi-agent-research-system, accessed 2026-12-23]. None of the vendor tool pages retrieved offers a native publication-date filter, so the brief and the checker have to enforce the time window. On Gemini 3 and newer models, Google bills grounding "for each search query that the model decides to execute". The first "5,000 free search requests per month" are free, then it costs "$14 per 1,000 search requests", with a default cap of 1,500 requests per day [source: https://ai.google.dev/gemini-api/docs/generate-content/google-search, accessed 2026-12-23].

**Code excerpt (a scoped web search, OpenAI Responses API).**
```python
from openai import OpenAI
client = OpenAI()
brief = ("Question: What changed in EU AI Act obligations for providers? "
         "Authority: regulators and official journals only. "
         "Window: 2026-09-23 to 2026-12-23. Exclude: blogs, vendor marketing.")
resp = client.responses.create(
    model="gpt-6.2-sol",
    tools=[{"type": "web_search",
            "filters": {"allowed_domains": ["europa.eu"]}}],
    include=["web_search_call.action.sources"],
    input=brief,
)
print(resp.output_text)
```
The brief sets all four scope fields in plain text. `allowed_domains` enforces authority in the tool itself, and `include` returns every source consulted so the checker can audit it. The time window is stated but not enforced, so the checker must test dates [source: https://developers.openai.com/api/docs/guides/tools-web-search, accessed 2026-12-23].

**Worked examples.** *Finance:* a controller's brief asks which lease-accounting rules changed this quarter, limits authority to the standard-setter's site, sets a 90-day window and excludes consultancy summaries. *Data/engineering:* an engineer briefs the agent to find breaking changes in a library's last three releases, allowing only the project's docs and changelog.

**The decision for a technical lead.** Hosted search (OpenAI, Anthropic, Gemini) is quick to adopt, but ranking is opaque and pricing is per call or per query. A custom search API with your own fetcher gives control over freshness and sources, but you have to build it. Tight allow-lists raise authority but can miss primary sources hosted elsewhere. Anthropic's web fetch docs warn that "Enabling the web fetch tool in environments where Claude processes untrusted input alongside sensitive data poses data exfiltration risks", and suggest `max_uses`, `allowed_domains`, `url_sources` or disabling the tool [source: https://platform.claude.com/docs/en/agents-and-tools/tool-use/web-fetch-tool, accessed 2026-12-23].

**Where it breaks down.** Anthropic's web fetch "does not support websites dynamically rendered with JavaScript" [source: https://platform.claude.com/docs/en/agents-and-tools/tool-use/web-fetch-tool, accessed 2026-12-23]. Gemini's legacy grounding docs show `groundingChunks` entries such as {"uri": "https://vertexaisearch.cloud.google.com.....", "title": "aljazeera.com"}: redirect links, not final URLs. That page's footer reads "Last updated 2026-10-28 UTC" [source: https://ai.google.dev/gemini-api/docs/generate-content/google-search, accessed 2026-12-23]. "Reusing the same steps" is only partly true: the pipeline is the same, but Anthropic contrasts static one-shot RAG retrieval with the multi-step search the web needs [source: https://www.anthropic.com/research/multi-agent-research-system, accessed 2026-12-23]. Quotable line: "an agent searching the web for context that only exists in Slack is doomed from the start" (Anthropic).

## 7. Citations and claim checking: a checker that opens each source and confirms the claim; what to do with claims it cannot confirm

**The idea.** A citation says "this sentence comes from there". A checker is a separate step that opens each cited source, finds the passage, and decides whether it actually supports the sentence. Claims it cannot confirm are removed, rewritten or flagged for a human, never shipped silently.

**The mechanism.** There are two levels. Pointer validity means the citation points at real text. Anthropic's Citations API guarantees "valid pointers to the provided documents" and returns `cited_text` with character, page or block locations [source: https://platform.claude.com/docs/en/build-with-claude/citations, accessed 2026-12-23]. Support (entailment) means the passage actually backs the claim, which needs a second judgement by a model or a person. Anthropic's Research system gives citation placement to a dedicated CitationAgent after drafting [source: https://www.anthropic.com/research/multi-agent-research-system, accessed 2026-12-23]. Gemini's `groundingSupports` map text spans to source chunks [source: https://ai.google.dev/gemini-api/docs/generate-content/google-search, accessed 2026-12-23]. Both are attribution metadata, not proof of support.

**The evidence.** Liu, Zhang and Liang audited Bing Chat, NeevaAI, perplexity.ai and YouChat. Only 51.5% of generated sentences were fully supported by citations, only 74.5% of citations supported their sentence, and citation quality was inversely correlated with how fluent and useful answers seemed [source: https://openreview.net/pdf?id=ZQV5iRPAua, accessed 2026-12-23]. ALCE (Gao et al., EMNLP 2023), "the first benchmark for Automatic LLMs' Citation Evaluation", scores fluency, correctness and citation quality, and found "considerable room for improvement" [source: https://aclanthology.org/2023.emnlp-main.398/, accessed 2026-12-23]. The Claude Citations docs say: "In Anthropic's evaluations, the citations feature is significantly more likely to cite the most relevant quotes from documents than purely prompt-based approaches". No figures are published for that claim [source: https://platform.claude.com/docs/en/build-with-claude/citations, accessed 2026-12-23].

**Code excerpt (open the source, ask for a cited verdict, verify the quote locally).**
```python
import anthropic, requests
client = anthropic.Anthropic()
def check(claim: str, url: str) -> str:
    page = requests.get(url, timeout=20).text
    r = client.messages.create(model="claude-opus-5-6", max_tokens=512,
        messages=[{"role": "user", "content": [
            {"type": "document", "title": url, "citations": {"enabled": True},
             "source": {"type": "text", "media_type": "text/plain", "data": page[:200000]}},
            {"type": "text", "text": f"Does the document support: '{claim}'? "
             "Start with SUPPORTED, PARTLY or NOT FOUND, then quote the passage."}]}])
    quotes = [c.cited_text for b in r.content if b.type == "text"
              for c in (getattr(b, "citations", None) or [])]
    verdict = "".join(b.text for b in r.content if b.type == "text").strip()
    if not quotes or not all(q.strip() in page for q in quotes):
        return "UNCONFIRMED"
    return verdict
```
`requests.get` opens the cited page. Enabling citations on the document block makes the model quote the source, and the prompt forces a three-way verdict. The final check rejects any verdict without a quote that appears verbatim in the page [source: https://platform.claude.com/docs/en/build-with-claude/citations, accessed 2026-12-23]. Convert raw HTML to text before production use.

**Worked examples.** *Support:* before a policy-change email goes out, the checker confirms each "you are now eligible for…" sentence against the policy page. *Data/engineering:* a weekly market-data summary cites ten vendor pages, and the checker flags one claim whose page has since changed.

**The decision for a technical lead.** String-match checks are cheap and deterministic but miss paraphrase. An LLM judge per claim catches paraphrase at one model call per claim (see the price tables under "Tools this week"), but it can be wrong too. Human review of PARTLY and UNCONFIRMED items costs time and is the backstop. A sensible policy: auto-pass SUPPORTED with a verbatim quote, send PARTLY to a human, and drop or rewrite NOT FOUND. This policy is this brief's recommendation, not a sourced standard.

**Where it breaks down.** Claude cannot combine citations with structured outputs; the API returns a 400 error [source: https://platform.claude.com/docs/en/build-with-claude/citations, accessed 2026-12-23]. Fetches fail on JavaScript-rendered pages. The common misreading is "it has citations, so it's grounded". Quotable line: "a mere 51.5% of generated sentences are fully supported by citations" (Liu, Zhang and Liang, 2023).

## 8. Writing findings up for a named reader

**The idea.** A finding is useful only if a specific person can act on it. Writing for a named reader (for example "the CFO, deciding by Friday whether to renew") decides what goes first, which details stay, and which caveats matter. Every claim keeps its citation so that reader can check it.

**The mechanism.** The harness passes the reader's name, role, decision and deadline into the writing prompt, with only checker-confirmed claims. The model drafts, and the checker (Topic 7) runs again on the draft, because rewriting can detach claims from their sources. Anthropic's Research system works in the same order: synthesise first, then a citation pass that ensures "all claims are properly attributed to their sources" [source: https://www.anthropic.com/research/multi-agent-research-system, accessed 2026-12-23].

**The evidence.** This run found no direct research on writing for a named reader (Appendix C). The closest evidence is that fluent, useful-seeming answers had worse citation recall and precision [source: https://openreview.net/pdf?id=ZQV5iRPAua, accessed 2026-12-23], so polishing for a reader can hide unsupported claims. Anthropic's rubric judged research outputs on factual accuracy, citation accuracy, completeness, source quality and tool efficiency [source: https://www.anthropic.com/research/multi-agent-research-system, accessed 2026-12-23]. It can serve as the write-up's acceptance test.

**Code excerpt.** Not applicable: this topic is non-technical. Re-run the Topic 7 checker on the final draft.

**Worked examples.** *HR:* "For Priya Shah, Head of People: should we adopt the new parental-leave minimum before 1 March?" leads with the recommendation and three cited findings. *Data/engineering:* "For the platform lead choosing a vector database" opens with a cited benchmark table and a cost line, and leaves out background the lead already knows.

**The decision for a technical lead.** Free-form prose reads well but is harder to check. A fixed template (decision, cited findings, caveats) is easier to verify and evaluate. Because Claude cannot mix citations with strict structured outputs (Topic 7), enforce the template through the prompt rather than a schema.

**Where it breaks down.** Summaries merge two sources into one sentence and cite only one. Hedges get dropped for readability. Quotable line: Liu et al. found citation recall and precision "inversely correlated with fluency and perceived utility" [source: https://cs.stanford.edu/~nfliu/papers/liu+zhang+liang.arxiv2023.pdf, accessed 2026-12-23].

## 9. Evals and guardrails for this week: testing the checker on saved runs with planted wrong citations

**The idea.** An eval is a repeatable test with a known right answer. The test question here is whether the checker catches bad citations. Take saved agent runs and deliberately swap some citations to wrong sources ("planted" errors). Then run the checker and count how many errors it catches and how many good citations it wrongly flags.

**The mechanism.** The code saves each run's claims and URLs. A script plants errors, for example by pairing a claim with another claim's URL, and records which ones it planted. It runs the checker and reports two rates: catch rate (planted errors flagged ÷ planted errors) and false-alarm rate (good citations flagged ÷ good citations). The model is only the judge inside `check()`. Everything else is deterministic code, so results are repeatable.

**The evidence.** Anthropic advises starting evals immediately with small samples. It used "about 20 queries", noting that a prompt tweak can move success "from 30% to 80%". Its LLM judge scored citation accuracy from 0.0 to 1.0 with a pass/fail grade, and human testers caught what automation missed [source: https://www.anthropic.com/research/multi-agent-research-system, accessed 2026-12-23]. RAGAS-style metrics, as implemented in "ragR" by Rehman, Lu, Kim and Yeh, use an LLM judge to score "context precision, context recall, faithfulness, and answer relevance". These metrics separate retrieval faults from generation faults. The judge agreed less with human annotators "for context precision and the identification of unsupported statements" [source: https://arxiv.org/pdf/2604.23515, accessed 2026-12-23]. No retrieved source documents the planted-wrong-citation protocol itself (Appendix C).

**Code excerpt (plain Python harness; calls `check()` from Topic 7).**
```python
import json, random
runs = [json.loads(line) for line in open("saved_runs.jsonl")]  # {"claims":[{"claim","url"}]}
random.seed(7)
cases = []
for run in runs:
    cases += [dict(c, planted=False) for c in run["claims"]]
    c = random.choice(run["claims"])
    pool = [x["url"] for r in runs for x in r["claims"] if x["url"] != c["url"]]
    cases.append({"claim": c["claim"], "url": random.choice(pool), "planted": True})
flagged = [not check(x["claim"], x["url"]).startswith("SUPPORTED") for x in cases]
planted = [f for f, x in zip(flagged, cases) if x["planted"]]
clean = [f for f, x in zip(flagged, cases) if not x["planted"]]
print(f"caught {sum(planted)}/{len(planted)}; false alarms {sum(clean)}/{len(clean)}")
```
The loader reads the saved runs. The loop keeps every real citation and plants one wrong URL per run. `flagged` runs the checker on every case, and the last lines report the two numbers learning outcome 7 asks for. The harness calls no vendor API directly; it follows Anthropic's small-sample guidance.

**Worked examples.** *Operations:* a team runs 20 saved supplier-research runs with 20 planted errors. The checker catches 17 and falsely flags 3 of 140 good citations, so the team tightens the PARTLY rule. *Data/engineering:* a CI job reruns the harness whenever the checker prompt or model changes, and fails the build if the catch rate drops.

**The decision for a technical lead.** Random URL swaps are easy to catch. Subtler plants (right source but wrong number; right page but outdated version) are more realistic but take human effort to write. Choose the judge's model tier on price, then test it: Claude Haiku 5.5 starts at $0.10/$0.50 and Claude Opus 5.6 costs $4/$20 per million input/output tokens [source: https://platform.claude.com/docs/en/models/opus-5-6/overview, accessed 2026-12-23].

**Where it breaks down.** Catching easy plants overstates real-world performance. A model judging its own output can share its blind spots. A high catch rate with many false alarms just moves the work to reviewers. Quotable line: "it's best to start with small-scale testing right away with a few examples" (Anthropic) [source: https://www.anthropic.com/research/multi-agent-research-system, accessed 2026-12-23].

## Tools this week

**Claude Code** is "an agentic coding tool that reads your codebase, edits files, runs commands, and integrates with your development tools". It runs in the terminal, IDE, desktop app and browser. Install it with `curl -fsSL https://claude.ai/install.sh | bash`, then run `claude` in a project. The VS Code extension provides "inline diffs, @-mentions, plan review, and conversation history" [source: https://code.claude.com/docs/en/overview, accessed 2026-12-23]. It can "search the web, fetch documentation" and spawn subagents that "work in their own context window". It runs in Auto, Manual, Accept edits or Plan permission modes [source: https://code.claude.com/docs/en/how-claude-code-works, accessed 2026-12-23].

**OpenAI Codex** is "OpenAI's coding agent for software development tasks", available as a desktop app, CLI, IDE extension, web app, cloud service and SDK [source: https://developers.openai.com/codex/glossary, accessed 2026-12-23]. Install it with `npm install -g @openai/codex` or the standalone installer, then run `codex` [source: https://developers.openai.com/codex/cli, accessed 2026-12-23]. In VS Code, open it with "Codex: Open Codex Sidebar" [source: https://developers.openai.com/codex/ide, accessed 2026-12-23]. "The sandbox limits what Codex can do on its own. The approval policy determines when Codex needs permission"; `workspace-write` is the default sandbox [source: https://developers.openai.com/codex/concepts/sandboxing, accessed 2026-12-23]. The Auto preset requires approval "to edit outside the workspace or to access network" [source: https://developers.openai.com/codex/agent-approvals-security, accessed 2026-12-23].

**Current model tiers (for cost decisions; recheck on teaching day).**
- Anthropic, highest tier first: Claude Fable 5.2 ($8/$40 per MTok, "demanding reasoning and long-horizon agentic work"), Claude Opus 5.6 ($4/$20), Claude Sonnet 5.6 ($2/$10), Claude Haiku 5.5 (from $0.10/$0.50) [source: https://platform.claude.com/docs/en/models/overview, accessed 2026-12-23].
- OpenAI flagship list (short-context standard prices): gpt-6.3-astra $8/$40, gpt-6.2-sol $2/$10, gpt-6.1-terra $1/$5, gpt-6-luna $0.10/$0.50 [source: https://developers.openai.com/api/docs/pricing, accessed 2026-12-23].
- Google: Gemini 3.8 Flash costs $0.75 input / $3.75 output per 1M tokens through 31 December 2026, then $1.50/$7.50 from 1 January 2027 [source: https://ai.google.dev/gemini-api/docs/pricing?authuser=1, accessed 2026-12-23]. Gemini 3.1 Pro Preview costs $2.00/$12.00 for prompts up to 200k tokens [source: https://ai.google.dev/gemini-api/docs/pricing, accessed 2026-12-23]. The Flash price doubles eight days after this brief's date, so teach the 2027 figure.

**Python starter repository (RAG scripts), VS Code, web search and page fetch tools.** No public source exists for the course's starter repository. Topics 1, 6 and 7 cover the search and fetch tools.

## Appendix A — Source ledger

| URL | Claims supported |
|---|---|
| https://www.anthropic.com/research/multi-agent-research-system | Agent loop; CitationAgent; 90.2%; 80%; 4×/15×; 90% faster; effort rules; content farms; small evals; judge rubric |
| https://www.anthropic.com/engineering/contextual-retrieval | RAG steps; 200K rule; caching; BM25; 35/49/67%; top-150→20; $1.02/M; latency |
| https://platform.claude.com/docs/en/build-with-claude/citations | Pointers; cited_text; chunking; no structured outputs |
| https://platform.claude.com/docs/en/build-with-claude/search-results | search_result blocks |
| https://platform.claude.com/docs/en/agents-and-tools/tool-use/web-fetch-tool | Fetch params; no JS |
| https://docs.claude.com/en/docs/agents-and-tools/tool-use/web-fetch-tool | Beta header |
| https://platform.claude.com/docs/en/models/overview | Anthropic tiers, prices |
| https://platform.claude.com/docs/en/models/opus-5-6/overview | Opus 5.6 |
| https://arxiv.org/abs/2005.11401 | Lewis et al. |
| https://www.semanticscholar.org/paper/Retrieval-Augmented-Generation-for-NLP-Tasks-Lewis-Perez/659bf9ce7175e1ec266ff54359e2bd76e0b7ff31 | Parametric memory |
| https://arxiv.org/abs/2307.03172 | Position effect |
| https://www.trychroma.com/research/evaluating-chunking | 9% recall; defaults |
| https://arxiv.org/pdf/2610.10170 | Mixed results |
| https://developers.openai.com/api/reference/resources/vector_stores/subresources/file_batches/methods/create | 800/400; 100–4096 |
| https://platform.openai.com/docs/guides/retrieval | Managed RAG |
| https://developers.openai.com/api/docs/guides/tools-web-search | Web search filters |
| https://developers.openai.com/api/docs/pricing | OpenAI prices |
| https://ai.google.dev/gemini-api/docs/embeddings?amp= | task_type |
| https://ai.google.dev/gemini-api/docs/google-search | Grounding; billing |
| https://ai.google.dev/gemini-api/docs/generate-content/google-search | groundingMetadata |
| https://ai.google.dev/gemini-api/docs/pricing?authuser=1 | Gemini 3.8 Flash |
| https://ai.google.dev/gemini-api/docs/pricing | Gemini 3.1 Pro |
| https://docs.cohere.com/docs/rerank | Rerank models |
| https://docs.cohere.com/changelog/rerank-v4.0 | Pro vs fast |
| https://docs.cohere.com/v2/docs/reranking-quickstart | Rerank code |
| https://sbert.net/docs/cross_encoder/usage/usage.html | Cross-encoders |
| https://openreview.net/pdf?id=ZQV5iRPAua | 51.5%; 74.5% |
| https://cs.stanford.edu/~nfliu/papers/liu+zhang+liang.arxiv2023.pdf | Inverse correlation |
| https://aclanthology.org/2023.emnlp-main.398/ | ALCE |
| https://arxiv.org/pdf/2604.23515 | RAGAS metrics |
| https://code.claude.com/docs/en/overview | Claude Code |
| https://code.claude.com/docs/en/how-claude-code-works | Tools; modes |
| https://developers.openai.com/codex/glossary | Codex |
| https://developers.openai.com/codex/cli | Install |
| https://developers.openai.com/codex/ide | VS Code |
| https://developers.openai.com/codex/concepts/sandboxing | Sandbox |
| https://developers.openai.com/codex/agent-approvals-security | Auto preset |

## Appendix B — The week's own claims checked

| Claim (week wording) | Verdict | Source |
|---|---|---|
| LO1 Research agent answering from own documents using RAG | Supported | Lewis et al.; Anthropic; Claude search results |
| LO2 Chunking approach changes what is retrieved | Supported | Chroma |
| LO3 Embeddings and reranking add value; retrieval can be checked | Supported | Anthropic; sbert; RAGAS paper |
| LO4 Brief scopes search by question, authority, time window, exclusions | Partly: domain filters exist; no time-window filter found | OpenAI web search; Anthropic web fetch |
| LO5 Checker opens each cited source and confirms the claim | Partly: need and pointer tools sourced; no measured checker | Liu et al.; Claude Citations |
| LO6 Named reader, every claim cited | Partly: citation need sourced; named reader not | Liu et al.; ALCE |
| LO7 Test checker with planted wrong citations | Partly: small evals sourced; planting not | Anthropic |
| T1 Plans, retrieves, reads, cites | Supported | Anthropic |
| T2 RAG; needs your own documents | Supported, with qualification (small corpora can skip RAG) | Lewis et al.; Anthropic |
| T3 Size, overlap; structure splitting | Size/overlap supported; structure partly | OpenAI; Chroma; arXiv 2610.10170 |
| T4 By meaning, not keywords | Partly: embeddings miss exact matches | Anthropic |
| T5 Reranking puts most relevant first | Supported | Cohere; sbert; Anthropic |
| T6 Check pages first; reuse steps; four-field brief | Partly | Anthropic; vendor docs |
| T7 Checker; handle unconfirmed claims | Partly: handling policy is this brief's | Liu et al.; Claude Citations |
| T8 Writing for a named reader | Not supported | none |
| T9 Planted wrong citations | Partly | Anthropic; RAGAS paper |
| Product window: 3 months | Not verifiable: no update dates | Appendix C |

## Appendix C — Unread sources, disagreements, Not supported claims

**Sources left unread.** Anthropic "Building effective agents" (search budget ran out before retrieval). OpenAI file search guide and deep research docs. MTEB (arXiv 2210.07316). ColBERT. LangChain and LlamaIndex text-splitter docs. Vectara chunking study (arXiv 2410.13070). Merola and Singh (2026) and Zhou et al. (2026), known only through citations in arXiv 2610.10170. Anthropic contextual-embeddings cookbook. Claude Embeddings docs. Claude Code tools reference (search snippet only).

**Disagreements between sources.**
1. Position sensitivity: Liu et al. find a U-shaped position effect, while Chroma says LLMs are "relatively insensitive to the position" of relevant information. The brief reports both and teaches ordering as insurance.
2. Contextual retrieval gains: Anthropic reports 35–67% fewer retrieval failures; arXiv 2610.10170 summarises independent work finding marginal gains, and harms for in-document retrieval.
3. Liu et al. citation precision: the paper reports 74.5%, the Semantic Scholar abstract 74%. The brief uses 74.5%.
4. OpenAI pricing snapshots differ: one view lists gpt-6.2-astra ($8/$40) and gpt-6-astra ($10/$50) as flagships, while the main page lists gpt-6.3-astra. The brief uses the main page.
5. Gemini grounding: the current page returns inline annotations, the legacy page groundingMetadata. Both are shown.
6. Anthropic's 2024 "skip RAG under 200K tokens" threshold predates current 1M-token Claude context windows; no updated guidance was found.
7. Product window: no vendor page showed an update date.

**Not supported claims.** T8 "writing findings up for a named reader" has no retrieved source; it is a teaching choice. No retrieved source documents the specific "planted wrong citations" eval protocol (LO7, T9). Vendor web tools have no native time-window filter, so tools do not enforce the brief's "time window" field (LO4, T6).