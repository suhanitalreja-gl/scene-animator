# Week Brief: Research and Reporting Agents (Level 2, Grounded Research Agents)

The evidence supports teaching this week as one idea: a research agent is the Week 1 tool loop pointed at sources, and its answer can be no better than what retrieval puts in front of the model, and no more trustworthy than the check someone (or a checker) makes on each citation. Three of the week's framings need adjusting: embeddings should not be taught as "meaning, not keywords", because the strongest published pipeline combines meaning-based and keyword search; the "documents in the prompt" threshold has moved now that current models accept 1M tokens; and "write for a named reader" is sound practice that no retrieved source tests. This brief covers the eight topics in order, a Tools this week section, and Appendices A (source ledger), B (claim check) and C (unread sources, conflicts, unsupported claims). All sources were accessed on 2026-12-31; most vendor pages show no visible date (Appendix C).

**TL;DR**
- Teach the research agent as the Week 1 loop plus three new jobs (plan the question, retrieve and read sources, cite), using Anthropic's published orchestrator-worker design as the worked case, and teach RAG as the "retrieve" step for your own documents.
- Retrieval quality is decided before the model writes a word: chunking choices moved recall by up to 9% in Chroma's study, and Anthropic cut top-20 retrieval failures from 5.7% to 1.9% with contextual chunks, keyword search and reranking, so learners must check retrieval before judging answers.
- A citation is a pointer, not proof: commercial generative search engines fully supported only 51.5% of their sentences with citations, so the week's checker should open every source, and its catch rate on planted errors should be read as an optimistic figure, since Just et al. (FSE 2014) found 27% of 357 real software faults were not coupled to commonly used planted faults (mutants).

## 1. Research agents: plan, retrieve, read, cite

*Learning outcomes served: LO1.*

**The idea.** A research agent answers an open question by deciding what to look for, fetching sources, reading them and attaching each claim to where it came from. Anthropic defines agents as "LLMs autonomously using tools in a loop" [source: https://www.anthropic.com/engineering/multi-agent-research-system, accessed 2026-12-31]. That is the Week 1 loop (reason, call a tool, read the result, decide the next step, stop); what changes is that the tools now return documents and the output must carry citations.

**The mechanism.** In Anthropic's Research feature, a lead agent analyses the query, saves its plan to memory, spawns subagents that search in parallel, then decides whether more research is needed; once enough is gathered, a separate CitationAgent locates the passage supporting each claim [source: https://www.anthropic.com/engineering/multi-agent-research-system, accessed 2026-12-31]. The model plans, reads and judges; the tools (web search, page fetch, document search) retrieve; the surrounding code enforces limits, stores state and resumes after errors. Providers now host the retrieval tools: Anthropic's web fetch is a server tool whose current version (web_fetch_20260318) can filter fetched content with code before it enters the context [source: https://platform.claude.com/docs/en/agents-and-tools/tool-use/web-fetch-tool, accessed 2026-12-31], while OpenAI's web_search returns url_citation annotations [source: https://developers.openai.com/api/docs/guides/tools-web-search, accessed 2026-12-31].

**The evidence.** A lead agent on Claude Opus 4 (then Anthropic's top tier) with Claude Sonnet 4 (mid tier) subagents beat a single Claude Opus 4 agent by 90.2% on Anthropic's internal research eval, and token usage alone explained 80% of performance variance on the BrowseComp browsing test [source: https://www.anthropic.com/engineering/multi-agent-research-system, accessed 2026-12-31]. Anthropic's 13 June 2025 post reports that agents typically used about 4 times the tokens of chat interactions, and multi-agent systems about 15 times; running 3 to 5 subagents in parallel cut research time by up to 90% on complex queries, and the prompt scaled effort explicitly, with 1 agent and 3 to 10 tool calls for simple fact-finding [source: https://www.anthropic.com/engineering/multi-agent-research-system, accessed 2026-12-31]. These are vendor-internal results on June 2025 models, not independent replications.

**Code excerpt (Anthropic Messages API, web fetch server tool).**

```python
import anthropic

client = anthropic.Anthropic()
question = "What did the 2026 EU AI Act guidance change for HR screening tools?"
tools = [{"type": "web_fetch_20260318", "name": "web_fetch",
          "max_uses": 5,                                   # tool-call budget per turn
          "allowed_domains": ["europa.eu"],                # source authority
          "citations": {"enabled": True}}]                 # off by default for fetch
resp = client.messages.create(
    model="claude-sonnet-5-6", max_tokens=4000, tools=tools,
    messages=[{"role": "user", "content":
               "First write a 3-step research plan, then answer with a citation "
               "for every claim. If sources are missing, say so and stop. " + question}])
print(resp.stop_reason)                                    # how the run ended
for block in resp.content:
    if block.type == "text":
        print(block.text)
```

The client line opens the API; the tools list declares one hosted fetch tool with a use cap, a domain allow-list and citations on; the prompt asks for a plan first and a stated way to give up; stop_reason tells the harness how the run ended; the loop prints the answer. Parameters follow the web fetch documentation, which states citations are off by default for fetch [source: https://platform.claude.com/docs/en/agents-and-tools/tool-use/web-fetch-tool, accessed 2026-12-31]. Claude Sonnet 5.6 is Anthropic's mid tier at $2 input and $10 output per million tokens [source: https://platform.claude.com/docs/en/models/overview, accessed 2026-12-31].

**Worked examples.** Sales: an account executive asks which of 40 target companies announced a new CFO this year; subagents split the list, fetch press pages, and the report lists each company with a link to the announcement. Data: an analyst asks which open benchmarks measure citation accuracy; subagents search arXiv in parallel and return titles with the sentence defining each metric.

**The decision for a technical lead.** Single agent or multi-agent: a single agent is cheaper (about 4 times chat tokens against about 15 times) and easier to debug; multi-agent wins on breadth-first questions that split into independent parts, and Anthropic reports it fits poorly where agents must share context, such as most coding [source: https://www.anthropic.com/engineering/multi-agent-research-system, accessed 2026-12-31]. Model tier is the second lever: Claude Opus 5.6 ($4/$20 per million tokens, Anthropic's long-running agentic tier) against Claude Sonnet 5.6 ($2/$10) [source: https://platform.claude.com/docs/en/models/opus-5-6/overview, accessed 2026-12-31], or OpenAI's gpt-6.3-astra (top tier, $8/$40 short-context) against gpt-6.2-sol (mid tier, $2/$10) [source: https://developers.openai.com/api/docs/pricing, accessed 2026-12-31].

**Where it breaks.** Early versions of Anthropic's system spawned 50 subagents for simple queries, searched endlessly for nonexistent sources, and preferred SEO content farms over authoritative PDFs until source-quality rules were added [source: https://www.anthropic.com/engineering/multi-agent-research-system, accessed 2026-12-31]. The common misreading is that more agents means more accuracy; the evidence says more tokens spent well means more accuracy, at matching cost. Quotable line: Anthropic, "LLMs autonomously using tools in a loop".

## 2. Retrieval-augmented generation (RAG), explained simply

*Learning outcomes served: LO2.*

**The idea.** RAG means looking up relevant passages from a document collection and adding them to the prompt before the model answers, so the answer rests on your text rather than on what the model memorised in training. Lewis and colleagues introduced the term in 2020 for "models which combine pre-trained parametric and non-parametric memory for language generation" [source: https://arxiv.org/abs/2005.11401, accessed 2026-12-31]. Parametric memory is what the model learned in training; non-parametric memory is the searchable document store.

**Why your own documents.** A model has never seen your policies, contracts or tickets, and its training data stops at a cutoff. Anthropic's example is a support chatbot that needs knowledge of the specific business it serves [source: https://www.anthropic.com/research/contextual-retrieval, accessed 2026-12-31]. Wang, Yu, Song, Lin and Shen (NTU Singapore and Alibaba Tongyi Lab) add in their survey that RAG reaches private information and real-time knowledge without retraining [source: https://arxiv.org/pdf/2510.09106, accessed 2026-12-31].

**The mechanism.** Before any question arrives, code splits documents into chunks of a few hundred tokens, an embedding model turns each chunk into a vector, and a vector database stores them; at question time the question is embedded the same way, the closest chunks are found, and they are added to the prompt [source: https://www.anthropic.com/research/contextual-retrieval, accessed 2026-12-31]. The model only writes the answer; the retriever, ordinary code plus an embedding model, decides what the model sees.

**The evidence.** The original RAG models set the state of the art on three open-domain question-answering tasks, beating models relying on parametric memory alone (NeurIPS 2020) [source: https://arxiv.org/abs/2005.11401, accessed 2026-12-31]. Hosted versions now exist: OpenAI's file search chunks, embeds and stores uploaded files in a vector store, with a 512 MB maximum file size [source: https://platform.openai.com/docs/guides/retrieval, accessed 2026-12-31]. Anthropic's published recipe instead uses third-party embeddings, and found Gemini and Voyage embeddings most effective of those tested [source: https://www.anthropic.com/research/contextual-retrieval, accessed 2026-12-31].

**Code excerpt (OpenAI embeddings, minimal retriever).**

```python
from openai import OpenAI
import numpy as np

client = OpenAI()

def embed(texts):
    r = client.embeddings.create(model="text-embedding-3-small", input=texts)
    return np.array([d.embedding for d in r.data])

chunks = load_chunks("docs/policies/")       # starter-repo helper: your own documents
index = embed(chunks)                         # built once, then stored

def retrieve(question, k=5):
    q = embed([question])[0]
    scores = index @ q                        # unit-length vectors: dot product = cosine
    top = np.argsort(-scores)[:k]
    return [(int(i), chunks[i], float(scores[i])) for i in top]
```

embed() sends text to the embeddings endpoint and returns one vector per text; load_chunks() stands in for the starter repository's chunker (hypothetical name); index holds every chunk's vector; retrieve() embeds the question, scores every chunk and returns the top k with ids and scores. OpenAI recommends cosine similarity and notes its embeddings have unit length, so a dot product gives the same result [source: https://developers.openai.com/api/docs/guides/embeddings, accessed 2026-12-31].

**Worked examples.** HR: an HR partner asks how many days of bereavement leave a contractor in Germany gets; the retriever returns the German contractor policy paragraph, and the answer quotes it. Engineering: a developer asks which service owns the refunds table; the retriever searches architecture decision records and returns the one naming the owning team.

**The decision for a technical lead.** Hosted retrieval (OpenAI file search) is fastest to build but fixes chunking, ranking and storage inside the vendor; a self-built pipeline costs engineering time but lets you choose embeddings, keyword search and rerankers and inspect every step. The main risk sits in retrieval misses that produce confident wrong answers.

**Where it breaks.** RAG is often misread as a cure for hallucination. It narrows what the model reads; it does not force correct use, and it cannot answer from a passage the retriever missed. Quotable line: Lewis et al., "models which combine pre-trained parametric and non-parametric memory for language generation".

## 3. Chunking: size, overlap and document structure

*Learning outcomes served: LO3.*

**The idea.** Chunking is cutting documents into the pieces the retriever can return. Chunk size is each piece's length; overlap is how much text neighbouring pieces share, so a sentence cut at a boundary still appears whole somewhere; structure-based chunking cuts at headings, sections or clauses instead of at a fixed length. The retriever can only return a chunk, so chunking decides what the agent can find.

**The mechanism.** A fixed-size chunker walks through text in steps of (size minus overlap); a structure-based chunker reads headings or numbered clauses and keeps each unit whole. Hosted tools expose the same choices: OpenAI's vector stores default to 800-token chunks with 400 tokens of overlap [source: https://developers.openai.com/api/reference/resources/vector_stores/subresources/file_batches/methods/create, accessed 2026-12-31], and chunk size can be set between 100 and 4,096 tokens [source: https://platform.openai.com/docs/guides/retrieval, accessed 2026-12-31].

**The evidence.** Chroma's technical report scored retrieval at the token level (how much of the relevant text the retrieved chunks contain) and found chunking strategy alone changed recall by up to 9%; its ClusterSemanticChunker at 400 tokens reached recall of 0.913 [source: https://www.trychroma.com/research/evaluating-chunking, accessed 2026-12-31]. On German statutes, retrieval at native subsection (Recall@10 of 0.47) and section level (0.46) beat fixed-size chunking, with fixed 256/64 worst [source: https://arxiv.org/pdf/2605.19806, accessed 2026-12-31]. Anthropic's contextual retrieval tackles lost context differently, prepending a 50 to 100 token model-written context to each chunk [source: https://www.anthropic.com/research/contextual-retrieval, accessed 2026-12-31].

**Code excerpt (two chunkers plus a hosted configuration).**

```python
def fixed_chunks(text, size=200, overlap=50):          # sizes in words, not tokens
    words = text.split()
    step = size - overlap
    return [" ".join(words[i:i + size]) for i in range(0, len(words), step)]

def heading_chunks(markdown):                          # one chunk per section
    parts, current = [], []
    for line in markdown.splitlines():
        if line.startswith("#") and current:
            parts.append("\n".join(current))
            current = []
        current.append(line)
    return parts + ["\n".join(current)]

# Hosted equivalent: OpenAI vector store static chunking (API reference)
strategy = {"type": "static",
            "static": {"max_chunk_size_tokens": 800, "chunk_overlap_tokens": 400}}
```

fixed_chunks() slides a fixed window with overlap; heading_chunks() starts a new chunk at every Markdown heading so sections stay whole; strategy is the chunking_strategy object OpenAI's vector store accepts, shown with its documented defaults [source: https://developers.openai.com/api/reference/resources/vector_stores/subresources/file_batches/methods/create, accessed 2026-12-31]. Index the same documents both ways and run topic 4's recall test to compare.

**Worked examples.** Finance: an expense policy has a table of limits per city; fixed 200-word chunks split the table from its heading, so "hotel limit in Paris" retrieves numbers without the city label, while heading chunks keep the table intact. Data: a team indexing API reference pages finds section-level chunks return the full parameter list, while small fixed chunks return half of it.

**The decision for a technical lead.** Small chunks are precise but lose context; large chunks keep context but dilute the embedding and spend more prompt tokens per passage. Structure-based chunking costs parsing work and fails on messy PDFs; contextual chunk summaries cost a one-time model call, which Anthropic estimated at $1.02 per million document tokens with prompt caching in 2024 [source: https://www.anthropic.com/research/contextual-retrieval, accessed 2026-12-31].

**Where it breaks.** No chunk size is "best" in general; every published result covers one corpus and one metric. Quotable line: Anthropic, "traditional RAG solutions remove context when encoding information" [source: https://www.anthropic.com/research/contextual-retrieval, accessed 2026-12-31].

## 4. Embeddings, vector search and reranking

*Learning outcomes served: LO4.*

**The idea.** An embedding is a list of numbers placing a piece of text in a space where texts of similar meaning sit close together. Vector search finds the chunks closest to the question. Reranking is a second pass in which a slower, more careful model rescores the shortlist and puts the most relevant passages first. Keyword search (BM25, a formula that scores exact word matches) catches identifiers and codes that embeddings blur.

**The mechanism.** Anthropic's published pipeline runs BM25 and embedding search side by side, merges and deduplicates results, takes the top 150 chunks, reranks them, and passes the top 20 to the model [source: https://www.anthropic.com/research/contextual-retrieval, accessed 2026-12-31]. Its example of why keywords matter is a query for "Error code TS-999": embeddings find error codes in general, BM25 finds the exact string [source: https://www.anthropic.com/research/contextual-retrieval, accessed 2026-12-31].

**The evidence.** Measured as the share of relevant chunks missing from the top 20, contextual embeddings cut failures from 5.7% to 3.7%, adding contextual BM25 brought it to 2.9%, and reranking to 1.9%, a 67% reduction, across codebases, fiction, arXiv and science papers [source: https://www.anthropic.com/research/contextual-retrieval, accessed 2026-12-31]. These are vendor tests on 2024 models; Kuehlkamp, Moreira and Rund (University of Notre Dame) cite independent work finding only marginal gains from Anthropic-style contexts, and in their own tests structure-aligned chunks with heading paths beat contextualized fixed windows by +0.022 and +0.012 covnDCG@10 (Appendix C) [source: https://arxiv.org/pdf/2610.10170, accessed 2026-12-31]. Rerankers are separate products: Cohere's current rerank-v5.0-pro (highest-quality tier) and rerank-v5.0-fast (low-latency tier) take 32k tokens of context [source: https://docs.cohere.com/docs/rerank, accessed 2026-12-31].

**Telling retrieval failure from answer failure.** In Lost in the Middle, reader accuracy stopped improving well before retriever recall did, so more passages did not keep helping [source: https://arxiv.org/abs/2307.03172, accessed 2026-12-31]. Muhammad et al. (UNSW and Baker Hughes), studying root-cause analysis on industrial sensor data rather than RAG, separated retrieval and reranking failures and found each needs its own fix, because closing one leaves the other as the limit [source: https://arxiv.org/pdf/2609.36686, accessed 2026-12-31]. The practical rule: label which passage holds each test answer, measure recall at k first, and only then grade answers.

**Code excerpt (Cohere rerank plus a recall check).**

```python
import cohere

co = cohere.ClientV2()

def rerank(question, candidates, top_n=5):
    r = co.rerank(model="rerank-v5.0-fast", query=question,
                  documents=candidates, top_n=top_n)
    return [candidates[x.index] for x in r.results]

def recall_at_k(tests, k=5):
    hits = 0
    for t in tests:                     # {"q": question, "gold_id": id of answer chunk}
        ids = [i for i, _, _ in retrieve(t["q"], k)]
        hits += t["gold_id"] in ids
    return hits / len(tests)            # run before judging any answer
```

ClientV2 opens Cohere's v2 API; rerank() sends the question and shortlist and returns them reordered; recall_at_k() uses topic 2's retriever and counts how often the labelled answer chunk appears in the top k. The rerank call follows Cohere's release-note example [source: https://docs.cohere.com/changelog/rerank-v4.0, accessed 2026-12-31], with the current model name from the models page [source: https://docs.cohere.com/docs/rerank, accessed 2026-12-31].

**Worked examples.** Support: an agent asks about "error E-4012 on the X200 printer"; pure embedding search returns generic paper-jam articles, hybrid search returns the E-4012 page, and reranking puts it first. Data science: a team builds 50 test questions with labelled answer chunks and finds recall@5 of 0.62; answers cannot beat what retrieval supplies, so they fix retrieval before prompts.

**The decision for a technical lead.** Embeddings only: cheapest, misses exact codes. Hybrid (embeddings plus BM25): one extra index, better coverage. Hybrid plus reranker: best accuracy in Anthropic's tests, but each query adds a reranker call and latency, a trade-off Anthropic says to tune per use case [source: https://www.anthropic.com/research/contextual-retrieval, accessed 2026-12-31].

**Where it breaks.** "Finding passages by meaning, not keywords" overstates embeddings: the evidence favours meaning plus keywords. Quotable line: Cohere says rerankers "reorder its results so the most relevant come first" [source: https://docs.cohere.com/docs/models, accessed 2026-12-31].

## 5. Choosing the approach: documents in the prompt, RAG or web search

*Learning outcomes served: LO5.*

**The idea.** There are three ways to give a model facts: paste the documents into the prompt, retrieve passages from your own store (RAG), or search the public web. The choice depends on how big the document set is, how often it changes, and whether the facts are private or public.

**The mechanism.** Documents in the prompt let the model read everything but cost tokens on every call; RAG pays once to index, then sends a few passages; web search reaches public, current pages but gives up control over sources. In 2024 Anthropic advised that a knowledge base under 200,000 tokens (about 500 pages) could simply go in the prompt, with prompt caching cutting cost by up to 90% [source: https://www.anthropic.com/research/contextual-retrieval, accessed 2026-12-31]. Current Claude models accept 1M tokens of context [source: https://platform.claude.com/docs/en/models/overview, accessed 2026-12-31], so the size ceiling has risen, though cost and accuracy limits remain.

**The evidence.** Lost in the Middle found accuracy highest when the relevant passage sits at the start or end of a long input [source: https://arxiv.org/abs/2307.03172, accessed 2026-12-31]. Long-context vs RAG results conflict: NVIDIA's ChatQA 2 found RAG with many chunks beat direct long context on open models at 32K and 128K (ICLR 2025) [source: https://arxiv.org/pdf/2407.14482, accessed 2026-12-31], while Shim, Kim, Cho and Lee (Korea University and LG CNS; ICLR 2026) report that the winner depends on the model, with strong closed models better on full context and full context amplifying distraction when model capacity is limited [source: https://arxiv.org/pdf/2509.21865, accessed 2026-12-31]. On one agricultural manual, hybrid RAG beat direct long-context prompting across nine models [source: https://arxiv.org/abs/2508.18093, accessed 2026-12-31]. Wang et al.'s survey summarises that long context suits evidence spread across documents and RAG suits sparse evidence [source: https://arxiv.org/pdf/2510.09106, accessed 2026-12-31].

**Code excerpt (a limit check that picks the approach).**

```python
CONTEXT_LIMIT = 1_000_000          # current Claude context window (models overview)
PROMPT_BUDGET = 200_000            # Anthropic's 2024 "just put it in the prompt" size

def choose_approach(doc_tokens, changes_per_week, facts_are_public):
    if facts_are_public and changes_per_week > 0:
        return "web search"                    # live, public facts
    if doc_tokens <= PROMPT_BUDGET:
        return "documents in prompt (cache them)"
    if doc_tokens <= CONTEXT_LIMIT and changes_per_week == 0:
        return "documents in prompt, test accuracy first"
    return "RAG over your own store"

print(choose_approach(doc_tokens=120_000, changes_per_week=0, facts_are_public=False))
```

The constants carry the vendor figures cited above; choose_approach() turns size, change rate and privacy into one of three answers; the last line runs one case. The token count should come from the provider's token-counting tool, not read for this brief (Appendix C). The thresholds are teaching defaults, not tested cut-offs.

**Worked examples.** Operations: a 60-page warehouse safety manual that changes yearly goes straight into the prompt with caching. Engineering: 20,000 support tickets growing daily need RAG with nightly re-indexing; a question about a competitor's price change last week needs web search.

**The decision for a technical lead.** Prompt stuffing: the model sees everything, highest per-call cost, accuracy risk on very long inputs. RAG: low per-call cost, engineering and retrieval-miss risk, re-indexing when documents change. Web search: current and broad, but source-quality and injection risk rise, and OpenAI charges per tool call [source: https://developers.openai.com/api/docs/pricing, accessed 2026-12-31].

**Where it breaks.** "It fits in the context window" is not "the model will use all of it". Quotable line: Liu et al. found "performance is often lowest when models must use information in the middle" [source: https://arxiv.org/abs/2307.03172, accessed 2026-12-31].

## 6. Extending to the web: the research brief

*Learning outcomes served: LO6.*

**The idea.** A research brief is a short instruction that turns an open question into a bounded search: the exact question, which sources count as authoritative, the time window, and what to exclude. It does for web search what a curated document store does for RAG: it fixes the pool the agent may draw from.

**The mechanism.** Anthropic found subagents needed an objective, an output format, guidance on tools and sources, and clear task boundaries; vague instructions led to duplicated or misread searches [source: https://www.anthropic.com/engineering/multi-agent-research-system, accessed 2026-12-31]. Some brief fields map to tool parameters, others only to the prompt. Source authority maps to domain filters: OpenAI's web_search accepts up to 100 allowed or blocked domains [source: https://developers.openai.com/api/docs/guides/tools-web-search, accessed 2026-12-31]; Anthropic's web fetch accepts allowed_domains or blocked_domains, not both, and does not render JavaScript pages [source: https://platform.claude.com/docs/en/agents-and-tools/tool-use/web-fetch-tool, accessed 2026-12-31]. No retrieved tool documentation offers a publication-date filter, so the time window lives in the prompt and the checker.

**Provider differences.** Gemini's Grounding with Google Search returns groundingMetadata holding the queries run, groundingChunks (sources) and groundingSupports linking answer text to sources, with a default limit of 1,500 requests per day per project on Gemini 3 and newer paid-tier models [source: https://ai.google.dev/gemini-api/docs/google-search, accessed 2026-12-31]. OpenAI returns url_citation annotations and can list every source consulted [source: https://developers.openai.com/api/docs/guides/tools-web-search, accessed 2026-12-31].

**Collect and check first.** Anthropic prompted agents to start with short, broad queries and then narrow, and added source-quality heuristics after testers saw agents favour content farms [source: https://www.anthropic.com/engineering/multi-agent-research-system, accessed 2026-12-31]. Collecting a checked set of pages, then chunking, retrieving and citing from it, reuses the RAG steps from topics 2 to 4.

**Code excerpt (OpenAI Responses API web search with a brief).**

```python
from openai import OpenAI

client = OpenAI()
brief = {"question": "Which EU member states published AI Act sandbox rules?",
         "authority": ["europa.eu", "eur-lex.europa.eu"],
         "since": "2026-06-30", "exclude": "vendor blogs, forums, aggregators"}
resp = client.responses.create(
    model="gpt-6.2-sol",
    tools=[{"type": "web_search",
            "filters": {"allowed_domains": brief["authority"]}}],
    include=["web_search_call.action.sources"],          # every source consulted
    input=f"{brief['question']} Use only pages dated after {brief['since']}. "
          f"Exclude {brief['exclude']}. Cite every claim.")
for item in resp.output:
    if item.type == "message":
        for a in item.content[0].annotations:
            print(a.type, a.url)
```

brief holds the four fields; filters enforces source authority inside the tool; include requests the full source list; the time window and exclusions travel only in the prompt; the loop prints each url_citation. Parameters follow OpenAI's web search guide [source: https://developers.openai.com/api/docs/guides/tools-web-search, accessed 2026-12-31]; gpt-6.2-sol is OpenAI's mid tier [source: https://developers.openai.com/api/docs/pricing, accessed 2026-12-31].

**Worked examples.** HR: "What are the 2026 pay-transparency reporting deadlines in Ireland?", authority limited to government domains, window from 1 January 2026, excluding law-firm marketing. Data: "Which open-weight embedding models published MTEB results since June 2026?", authority limited to arxiv.org and model-card pages, excluding leaderboards that copy results.

**The decision for a technical lead.** A tight allow-list raises trust and lowers coverage; open search raises coverage and the risk of weak or injected sources. Anthropic warns that web fetch alongside sensitive data carries data-exfiltration risk and recommends max_uses and domain limits [source: https://platform.claude.com/docs/en/agents-and-tools/tool-use/web-fetch-tool, accessed 2026-12-31].

**Where it breaks.** "Only after June 2026" in a prompt is a request, not a filter. Quotable line: Anthropic's docs state "Claude can only fetch URLs that have previously appeared in the conversation" [source: https://platform.claude.com/docs/en/agents-and-tools/tool-use/web-fetch-tool, accessed 2026-12-31].

## 7. Writing for a named reader, with a citation for every claim

*Learning outcomes served: LO7.*

**The idea.** A report is written for one person who must decide something, so it leads with what that person needs to decide and attaches a source to every factual claim. A citation tells the reader where to check; it does not show the source says what the report claims.

**The mechanism.** Liu, Zhang and Liang define citation recall (share of statements fully supported by their citations) and citation precision (share of citations that support their statement) [source: https://arxiv.org/abs/2304.09848, accessed 2026-12-31]. APIs now return structured citations: Anthropic's Citations feature returns char_location for plain text and page_location for PDFs, and cited_text does not count toward output tokens [source: https://platform.claude.com/docs/en/build-with-claude/citations, accessed 2026-12-31]; OpenAI returns url_citation annotations [source: https://developers.openai.com/api/docs/guides/tools-web-search, accessed 2026-12-31]; Gemini returns groundingSupports [source: https://ai.google.dev/gemini-api/docs/google-search, accessed 2026-12-31].

**The evidence.** Auditing Bing Chat, NeevaAI, perplexity.ai and YouChat in 2023, Liu et al. found only 51.5% of generated sentences fully supported and 74.5% of citations supporting their sentence, and that fluency and perceived usefulness were inversely correlated with citation quality [source: https://arxiv.org/abs/2304.09848, accessed 2026-12-31]. This audit predates current systems and no replication on them was found. Anthropic's research judge scored factual accuracy and citation accuracy as separate criteria [source: https://www.anthropic.com/engineering/multi-agent-research-system, accessed 2026-12-31]. Anthropic's docs say citations are "guaranteed to contain valid pointers to the provided documents" [source: https://platform.claude.com/docs/en/build-with-claude/citations, accessed 2026-12-31]; a valid pointer shows where the text is, not that the claim follows from it.

**Code excerpt (Anthropic Citations on your own document).**

```python
import anthropic

client = anthropic.Anthropic()
doc = {"type": "document",
       "source": {"type": "text", "media_type": "text/plain", "data": policy_text},
       "title": "Travel policy 2026", "citations": {"enabled": True}}
ask = {"type": "text", "text": "For the finance director, who must approve or "
       "reject this trip: can staff book business class on 7-hour flights? "
       "Lead with the decision, cite every claim."}
resp = client.messages.create(model="claude-sonnet-5-6", max_tokens=1500,
                              messages=[{"role": "user", "content": [doc, ask]}])
for block in resp.content:
    for c in (getattr(block, "citations", None) or []):
        print(block.text[:60], "->", c.type, c.cited_text[:80])
```

doc wraps your text as a document with citations on; ask names the reader and the decision; the response returns text blocks, each with a citations list; the loop prints each claim beside its location type and quoted text. The structure follows Anthropic's Citations page [source: https://platform.claude.com/docs/en/build-with-claude/citations, accessed 2026-12-31].

**Worked examples.** Finance: a one-page note for the CFO on renewing a vendor contract, opening with the recommendation, then three cited facts (price change, SLA breaches, termination clause). Engineering: a migration memo for the platform lead opening with "go / no-go", each claim linked to a benchmark run or changelog entry.

**The decision for a technical lead.** Native API citations are cheap and precise but tie you to one provider's format; asking the model to write URLs in plain text is portable but unverifiable. Either way the cost of a wrong citation lands on the reader, so the lead decides who checks citations before release: a human, topic 8's checker, or both.

**Where it breaks.** Readers treat a linked source as verified. Quotable line: Liu et al. report that "a mere 51.5% of generated sentences are fully supported by citations" [source: https://www.semanticscholar.org/paper/Evaluating-Verifiability-in-Generative-Search-Liu-Zhang/e03dc5bd72bea7d1db03de380d4c43b7e610fbee, accessed 2026-12-31].

## 8. Evals and guardrails: a citation checker tested with planted errors

*Learning outcomes served: LO7, LO8.*

**The idea.** A citation checker is code that, before a report goes out, opens every cited source, finds the passage and decides whether it supports the claim. An eval measures the checker: plant known wrong citations in saved runs (stored reports from earlier runs) and count how many it catches. Guardrails decide what happens to claims it cannot confirm: remove, flag, or hand back to a person, mirroring Week 1's three endings.

**The mechanism.** Code fetches the page; a string check tests whether the quoted text is present; a model judge decides whether the quote supports the claim; code applies the policy. Saved runs matter because agents are non-deterministic between runs, even with identical prompts [source: https://www.anthropic.com/engineering/multi-agent-research-system, accessed 2026-12-31]; a fixed set of saved reports lets you compare checker versions fairly.

**The evidence.** Anthropic found a single LLM judge call with a rubric (including citation accuracy) outputting a 0.0 to 1.0 score and pass/fail grade was most consistent with human judgement, that a starting set of about 20 queries drawn from real usage was enough to see a prompt change lift success rates from 30% to 80%, and that human testers still caught failures automation missed [source: https://www.anthropic.com/engineering/multi-agent-research-system, accessed 2026-12-31]. Planted errors are a form of mutation analysis: Just et al. studied 357 real faults and found mutant detection correlated with real-fault detection, but 27% of real faults were not coupled to common mutants (FSE 2014) [source: https://homes.cs.washington.edu/~rjust/publ/mutants_real_faults_fse_2014.pdf, accessed 2026-12-31]. By analogy, a checker's catch rate on planted citations likely overstates what it catches in practice.

**Code excerpt (checker and planted-error test).**

```python
import requests

def check(claim, url, quote):
    try:
        page = requests.get(url, timeout=20).text
    except requests.RequestException:
        return "UNREACHABLE"                   # cannot confirm: hand back
    if quote.lower() not in page.lower():
        return "QUOTE_NOT_FOUND"               # flag or remove
    verdict = judge(claim, quote)              # rubric-based LLM judge, returns label
    return "CONFIRMED" if verdict == "supports" else "UNSUPPORTED"

def catch_rate(planted):                       # list of (claim, url, quote) known wrong
    caught = sum(check(*c) != "CONFIRMED" for c in planted)
    return caught / len(planted)

POLICY = {"UNREACHABLE": "hand back", "QUOTE_NOT_FOUND": "remove",
          "UNSUPPORTED": "flag for reviewer"}
```

check() fetches the source, tests the quote exists, then asks the judge whether it supports the claim; catch_rate() runs the checker over deliberately wrong citations; POLICY maps each failure to remove, flag or hand back. judge() stands for one Messages API call following Anthropic's rubric approach [source: https://www.anthropic.com/engineering/multi-agent-research-system, accessed 2026-12-31]; where a report used Anthropic Citations, cited_text supplies the quote directly [source: https://platform.claude.com/docs/en/build-with-claude/citations, accessed 2026-12-31].

**Worked examples.** Support: a weekly product-issue digest goes out only after the checker confirms each ticket link; unreachable tickets go back to the support lead. Data: an analyst plants 30 wrong citations (wrong page, wrong number, reversed paraphrase) into 10 saved reports and finds the checker catches wrong pages but misses reversed paraphrases, so the judge prompt is revised.

**The decision for a technical lead.** Removing anything unconfirmed protects readers but loses true claims on paywalled or JavaScript-only pages; flagging keeps content but shifts work to reviewers; hand-back is safest and slowest. Judge model tier is a cost lever: Claude Haiku 5.5 (Anthropic's high-volume tier, from $0.10/$0.50 per million tokens) [source: https://platform.claude.com/docs/en/models/haiku-5-5/overview, accessed 2026-12-31] or gpt-6-luna (OpenAI's smallest tier, $0.10/$0.50) [source: https://developers.openai.com/api/docs/pricing, accessed 2026-12-31], against a larger tier when misses are costly.

**Where it breaks.** Planted errors test the failures you imagined; real failures include ones you did not. Quotable line: Just et al. found "27% of real faults are not coupled to the mutants" [source: https://homes.cs.washington.edu/~rjust/publ/mutants_real_faults_fse_2014.pdf, accessed 2026-12-31].

## Tools this week

*Learning outcomes served: LO2, LO3, LO6, LO8.*

**VS Code with Claude Code.** The Claude Code extension adds a chat panel to VS Code that can read, create and edit project files and run commands; it needs VS Code 1.94.0 or later and a paid Claude plan (Pro, Max, Ultra, Team or Enterprise) or a Console account billed for API use [source: https://code.claude.com/docs/en/vs-code, accessed 2026-12-31].

**VS Code with Codex.** OpenAI's Codex IDE extension installs from the VS Code Marketplace and opens from the Codex icon or Command Palette; OpenAI advises Git checkpoints before and after a task [source: https://developers.openai.com/codex/ide.md, accessed 2026-12-31]. OpenAI's pricing page says Codex is included in ChatGPT plans from Free to Enterprise, with Plus at $20 per month, and API-key use follows API pricing [source: https://learn.chatgpt.com/docs/pricing, accessed 2026-12-31]. Its models page recommends GPT-6.2 Sol (mid tier) for everyday coding and GPT-6.3 Astra (top tier) for demanding work [source: https://learn.chatgpt.com/docs/models, accessed 2026-12-31]; both pages were read only as search snippets (Appendix C).

**Python starter repository and web tools.** The excerpts in topics 2 to 4 and 8 map onto the scripts learners run: chunk, embed, retrieve, rerank, measure recall, check citations; load_chunks() and judge() are placeholders for the repository's own functions. Web search and fetch tools from three providers are compared in topic 6.

## Appendix A: Source ledger

| URL | Claims supported |
|---|---|
| https://www.anthropic.com/engineering/multi-agent-research-system | T1 definition, architecture, 90.2%, 80%, 4x/15x, 90% time, effort rules, failures; T6 brief elements; T7 judge criteria; T8 judge, 20 queries, non-determinism |
| https://www.anthropic.com/research/contextual-retrieval | T2 RAG steps; T3 contexts, $1.02, quote; T4 BM25, 150→20, 5.7→1.9%; T5 200,000 tokens, caching 90% |
| https://platform.claude.com/docs/en/agents-and-tools/tool-use/web-fetch-tool | T1 server tool, version, citations default; T6 domains, JavaScript, exfiltration, quote |
| https://platform.claude.com/docs/en/models/overview | Model tiers, Sonnet 5.6 price, 1M context |
| https://platform.claude.com/docs/en/models/opus-5-6/overview | Opus 5.6 price and tier |
| https://platform.claude.com/docs/en/models/haiku-5-5/overview | Haiku 5.5 price and tier |
| https://platform.claude.com/docs/en/build-with-claude/citations | T7 location types, cited_text, quote, code; T8 cited_text |
| https://code.claude.com/docs/en/vs-code | Claude Code requirements |
| https://developers.openai.com/api/docs/pricing | OpenAI prices and tiers; tool fees |
| https://platform.openai.com/docs/guides/retrieval | T2 file search, 512 MB; T3 100-4,096 |
| https://developers.openai.com/api/reference/resources/vector_stores/subresources/file_batches/methods/create | T3 800/400 defaults, strategy object |
| https://developers.openai.com/api/docs/guides/tools-web-search | T1, T6, T7 web_search, filters, url_citation |
| https://developers.openai.com/api/docs/guides/embeddings | T2 cosine, unit length |
| https://developers.openai.com/codex/ide.md | Codex extension |
| https://learn.chatgpt.com/docs/pricing | Codex plans |
| https://learn.chatgpt.com/docs/models | Codex model advice |
| https://ai.google.dev/gemini-api/docs/google-search | T6, T7 grounding fields, 1,500 RPD |
| https://docs.cohere.com/docs/rerank | T4 rerank-v5.0 models, 32k |
| https://docs.cohere.com/docs/models | T4 quote |
| https://docs.cohere.com/changelog/rerank-v4.0 | T4 code pattern |
| https://arxiv.org/abs/2005.11401 | T2 definition, results, quote |
| https://arxiv.org/abs/2307.03172 | T4 reader saturation; T5 position effect, quote |
| https://arxiv.org/abs/2304.09848 | T7 metrics, 51.5%, 74.5%, correlation |
| https://www.semanticscholar.org/paper/Evaluating-Verifiability-in-Generative-Search-Liu-Zhang/e03dc5bd72bea7d1db03de380d4c43b7e610fbee | T7 quote |
| https://www.trychroma.com/research/evaluating-chunking | T3 9%, 0.913, token-level metric |
| https://arxiv.org/pdf/2605.19806 | T3 structural chunking |
| https://arxiv.org/pdf/2610.10170 | T4 independent contextual-retrieval result |
| https://arxiv.org/pdf/2609.36686 | T4 separate fixes |
| https://arxiv.org/pdf/2407.14482 | T5 ChatQA 2 |
| https://arxiv.org/pdf/2509.21865 | T5 model-dependent winner |
| https://arxiv.org/abs/2508.18093 | T5 Agri-Query |
| https://arxiv.org/pdf/2510.09106 | T2 private/current data; T5 sparse vs spread |
| https://homes.cs.washington.edu/~rjust/publ/mutants_real_faults_fse_2014.pdf | T8 357 faults, 27%, quote |

## Appendix B: Claims in the week's wording, tested

| # | Claim | Verdict | Source |
|---|---|---|---|
| 1 | A research agent plans the question, retrieves, reads and cites | Supported | Anthropic multi-agent post |
| 2 | It extends the Week 1 agent loop | Supported | Anthropic multi-agent post |
| 3 | Week 1 runs end in done, give up or hand back | Partly supported | Loop: multi-agent post; three endings unsourced |
| 4 | An agent needs your own documents to give a grounded answer | Partly supported | Contextual-retrieval post; arXiv 2510.09106 (private or current facts only) |
| 5 | Question to retrieved passage to grounded answer | Supported | arXiv 2005.11401; contextual-retrieval post |
| 6 | Chunk size, overlap and structure decide what the agent can find | Supported | Chroma report; arXiv 2605.19806 |
| 7 | Choose an approach by comparing what each retrieves | Supported | Chroma report; contextual-retrieval post |
| 8 | Embeddings find passages by meaning, not keywords | Partly supported | Contextual-retrieval post (embeddings plus BM25 win) |
| 9 | Reranking puts the most relevant passages first | Supported | Cohere models page; contextual-retrieval post |
| 10 | Check retrieval before judging the answer | Supported | arXiv 2307.03172; arXiv 2609.36686 |
| 11 | Sometimes giving documents directly is enough | Supported | Contextual-retrieval post |
| 12 | Sometimes RAG or web search is required | Supported | Contextual-retrieval post; web fetch and web search docs |
| 13 | Set size and change rate tell you which approach | Partly supported | Size: contextual-retrieval post, models overview; change rate only indirect |
| 14 | A brief sets question, source authority, time window, exclusions | Partly supported | Multi-agent post; domain filters in docs; no time-window filter found |
| 15 | Collect and check the right pages first, then reuse the steps | Partly supported | Multi-agent post; reuse is course design |
| 16 | Write for a named reader: what the reader needs to decide | Not supported | No retrieved source |
| 17 | A citation for every claim | Supported | arXiv 2304.09848; multi-agent post |
| 18 | A citation is not proof until someone opens the source | Supported | arXiv 2304.09848; Claude Citations docs |
| 19 | A checker can open each source and confirm the claim | Supported | Multi-agent post; web fetch docs |
| 20 | Measure planted wrong citations caught on saved runs | Partly supported | Just et al. 2014 (by analogy); multi-agent post |
| 21 | Planted errors show only the failures you thought of | Supported (by analogy) | Just et al. 2014 |
| 22 | Remove, flag or hand back unconfirmed claims | Partly supported | Multi-agent post (human review); policy unsourced |

## Appendix C: Unread sources, disagreements and unsupported claims

**Sources left unread.** Anthropic token-counting and web search tool pages; Voyage reranker and embedding docs; Gemini embeddings docs; OpenAI file search guide; learn.chatgpt.com pricing and models pages (snippets only); Cohere rerank best-practices; arXiv 2608.16586; arXiv 2606.21676; Vectara's NAACL 2025 chunking study (arXiv 2410.13070), seen only via secondary blogs; ALCE citation benchmark (Gao et al. 2023); aggregator benchmark blogs (premai.io, firecrawl.dev), excluded. About 33 sources were read; the stopping rule was met by coverage (each topic has at least three sources, one primary), not by the 60-source cap.

**Disagreements between sources.**
- Contextual retrieval: Anthropic reports 35% to 67% fewer retrieval failures on its own data; Kuehlkamp, Moreira and Rund (University of Notre Dame, arXiv 2610.10170) cite independent work finding marginal gains, measure structure-aligned chunks beating contextualized windows by +0.022 and +0.012 covnDCG@10, and note the method rests on a vendor self-benchmark. Teach the figures as vendor results.
- Long context vs RAG: ChatQA 2 found RAG better on open models; Shim et al. (ICLR 2026) find strong closed models better with full context; Agri-Query found hybrid RAG better on one manual.
- Prompt-size threshold: Anthropic's 2024 200,000-token advice predates current 1M-token windows and is superseded as a size limit, while Lost in the Middle still argues for caution.
- OpenAI model list: cached variants of the pricing page show gpt-6.2-astra, gpt-6-astra and gpt-6.1-sol rows; the main page lists gpt-6.3-astra, gpt-6.2-sol, gpt-6.1-terra and gpt-6-luna. This brief uses the main page.
- Claude prices: several third-party pages list Opus 5.5 and Sonnet 5.5 as current; Anthropic's pages show both as legacy, replaced by Opus 5.6 and Sonnet 5.6 on 21 December 2026.
- Codex default model: a third-party tracker says GPT-6.3 Astra became the CLI default on 11 December 2026; OpenAI's page only recommends GPT-6.2 Sol for everyday coding.
- Week framing vs evidence: "finding passages by meaning, not keywords" conflicts with Anthropic's finding that embeddings plus BM25 beat embeddings alone.

**Not supported claims.**
- "Write for a named reader: what the reader needs to decide" (topic 7, LO7): no retrieved research or vendor source tests reader-first structure for agent reports. Keep it as course guidance, labelled as such.

**Other caveats.** Most vendor documentation pages show no visible date; currency was inferred from content (models released 21 December 2026, pricing promotions running to February 2027). Gemini model names and tiers were not retrieved, so no Gemini model is named. A course-drive setup guide, reported by the subagent but not verified here, has learners use Codex with a personal API key, which would bill at API rates rather than ChatGPT plan limits; confirm before filming.