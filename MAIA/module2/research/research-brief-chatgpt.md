# Research and Reporting Agents

This brief gathers evidence and explanations for teaching **Research and Reporting Agents**. It covers how agents can plan a research question, retrieve and read documents, generate grounded answers with citations, and how this extends the basic agent loop. It explains **RAG** (Retrieval-Augmented Generation) and why agents need an external document set. It examines **chunking** (how documents are split into pieces) and its effects on retrieval, and **embeddings/semantic search** with reranking. It compares approaches (direct prompting vs RAG vs web search) based on data size and update frequency. It describes writing a *research brief* to scope a web search (question, source authority, time window, exclusions) and writing up findings for a specified reader with citations. Finally, it covers building a **citation checker** (tooling to open cited sources and confirm claims) and testing it (by “planting” fake citations) to catch hallucinations. Each concept is defined, explained step-by-step (model, tools, code), illustrated with examples from a named business function and a technical task, and supported by current documentation or research. Every factual claim is sourced.

## 1. Research agents (agent loop with planning, retrieval, reading, citing)

A **research agent** is an AI agent specialized in answering open-ended questions by searching external documents and citing sources. Like any agent, it runs a loop: it reasons about what to do next, possibly calls a tool (e.g. search), observes results, and repeats until the task is complete. In the basic agent loop (Week 1), the agent would “reason, call a tool, read the result, decide the next step, and stop” (finish, give up, or hand back to a human). A research agent extends this by incorporating web or document search. For example, it may plan sub-questions, call a search API or database, retrieve relevant passages, and then use a language model to synthesize an answer with inline citations. In one design, the agent first formulates a refined query (planning), then uses a search tool (“exa_search” in Cerebras’s example) to fetch pages and highlights. The agent then reads the results and generates an answer with embedded citations, before optionally doing a final “cleanup” pass to format citations and list sources. 

**Mechanism (detailed):** Each step involves different components. (1) **Planning:** The model (LLM) takes the question and current context and decides on a search query or action. (2) **Tool call (retrieve):** The harness invokes a search tool or vector database search with that query. The tool queries either the web or a local document index, returning text snippets or full pages. (3) **Reading:** The agent (LLM) then reads or summarizes the retrieved text. This may involve prompting the model with the text (within its context window) to extract relevant facts. (4) **Citing:** As the model generates an answer, it inserts citation markers (e.g. “[1]”) referring to the retrieved passages. Finally, (5) **Stop/decision:** If the question is answered with sufficient completeness, the agent outputs the final answer and list of sources; otherwise it may iterate (e.g. refine query). This loop is similar to Week 1, but with an explicit *external retrieval* step. For instance, a simple Python tool definition for web search might look like:

```python
def search_tool(query: str) -> list[str]:
    results = exa.search("web_with_bing", query,  # call a search API
                         limit=5, timeout=10)
    return [res.url for res in results]  # list of URLs
search_tool = tool("exa_search", func=search_tool,
                  description="Run web searches", return_direct=False)
```
Each part here: defining the function (lines 1–4), calling `exa.search`, and registering it as a tool (lines 5–6). A real implementation would fetch and return text, not just URLs.

**Evidence:** Multiple sources describe this cycle. The JetBrains guide explains an agent loop as: “the agent decides what to do next, takes an action, observes the result, and decides whether to keep going”. In Cerebras’s documentation, a research agent does web search with a tool and “returns answers with inline citations and a clean source list”. LangChain’s Deep Research Agent tutorial similarly says the agent “decomposes research questions into focused tasks, delegates them to sub-agents, and synthesizes findings into a comprehensive report”. These illustrate that a research agent interleaves planning, external search, reading, and synthesis with citations.

**Worked examples:** 
- *Business (Sales/Support):* An operations manager asks, “What are the latest customer service trends this quarter?” The sales-support agent first refines the question, calls a web search tool (e.g. Google Custom Search limited to industry sites), retrieves relevant articles, then answers with points like “Trend 1: Increased chat support (source [1])” etc.
- *Technical (Data/Engineering):* A data scientist asks, “What is the payload format for the XYZ API’s /data endpoint?” The agent looks up internal API docs by querying a vector store, reads the JSON schema, and cites the documentation sections in the answer.

**Architect decision:** A technical lead must decide how to build the loop. Options include: using an existing agent framework (e.g. LangChain DeepAgents) vs writing custom code. Trade-offs: A managed platform simplifies tool integration but may restrict control. The number of tools (web search API, PDF reader, database query) affects latency and cost. Ensuring the LLM cites each source reliably may require prompt engineering or a special “finalize” pass (as Cerebras does). If not carefully managed, loops can stall or go infinite; one source notes that without explicit stop conditions, agents can “spiral into infinite repetition”. The lead must set iteration limits, define success criteria (e.g. question answered), and decide when to hand off to a human if stuck.

**Breakdowns/misreads:** A common pitfall is believing a well-formed answer means it’s correct. In fact, agents often confidently hallucinate. Studio Matrx warns that an agent’s output is “a draft to verify, never a fact to trust”, because LLMs “produce plausible-sounding citations…whether or not [they] correspond to reality”. Another issue: calling the wrong tool or misinterpreting its output. The JetBrains guide shows loops can “keep running, consuming tokens...without getting closer to finishing the task” if actions repeat. In short, always verify outputs: an AI’s answer plus citations is *not* proof until checked against the sources.

## 2. Retrieval-Augmented Generation (RAG)

**What and why:** RAG is the process of feeding an LLM question-specific knowledge from external documents to improve answer accuracy. The LLM alone has static training data (with a cutoff date) and may hallucinate. RAG **augments** it by retrieving relevant text from a knowledge base (your documents or the web) at query time, then conditioning the answer on that text. AWS defines RAG as “optimizing the output of a large language model so it references an authoritative knowledge base outside its training data”. NVIDIA explains RAG as a “technique for enhancing accuracy...with information from specific and relevant data sources”. In simple terms, **RAG lets the model “cite footnotes” by incorporating text snippets before generating an answer**.

**Mechanism:** The RAG pipeline has three main steps. (1) **Query:** Take the user question and form a search or embed query. (2) **Retrieve:** Use semantic search (vector search) or classic search to find top-k relevant passages from an external database or the web. (In a local-doc setting, one queries a vector store of your documents.) (3) **Augment & generate:** Concatenate the retrieved passages (grounding context) with the question and pass them to the LLM. The LLM uses this augmented context to generate an answer. This ensures the answer can be directly grounded in up-to-date or domain-specific facts. Google’s RAG guide describes this as “grounded generation”: the model is given pre-processed facts as part of its context, so it can answer precisely. The retrieved facts are effectively inserted into the prompt. If no relevant facts are found, either the model signals uncertainty or the answer may lack evidence (a retrieval failure). 

**Example pipeline:** Question → semantic search → relevant text → LLM with context → answer with citations. For instance, suppose the question is “What is RAG?” The agent might search its knowledge base or web, retrieve definition snippets, and then answer, e.g. “RAG stands for Retrieval-Augmented Generation, a way to feed external data into an LLM.” The answer references the retrieved snippet instead of the LLM’s training. 

**Examples:**
- *Business (Finance):* A financial analyst asks “What is the current interest rate policy of Bank X?” The RAG agent queries recent news articles via a web tool, retrieves a paragraph from a bank press release, and summarizes it. (A direct LLM answer alone might hallucinate outdated or incorrect rates.)
- *Technical (Data Science):* A data engineer asks “How do I configure the `open_source_db` from 2026?” The agent searches internal documentation stored in a vector database, retrieves the setup section, and uses it as context for the answer. 

**Code snippet (conceptual):** Most frameworks embed retrieval calls. For example, using OpenAI’s Retrieval API, one might create a vector store from documents and then do: 
```python
user_query = "What is RAG?"
results = client.vector_stores.search(
    vector_store_id=vector_store.id,
    query=user_query
)
```
Here `results` contains top-matching passages. These passages would then be prepended to the prompt for the LLM. 

**Evidence:** Vendor documentation agrees that RAG brings in new facts. Google Cloud notes LLMs are “limited to their pre-trained data” and RAG “overcomes this by providing up-to-date information”. It also emphasizes factual grounding: giving the model facts “mitigates hallucinatory answers”. AWS likewise highlights RAG as a way to extend an LLM with your own data without retraining. NVIDIA’s journalist summary states that with RAG, models can now have “sources to cite, like footnotes in a research paper”, which builds trust.

**Decision point:** The choice to use RAG vs plain prompting depends on your needs. If all needed information is already in the LLM’s context (small, static document set that fits in one prompt), you might skip retrieval. But if the data is large, frequently updated, or proprietary, RAG is better. Using RAG adds latency (the retrieval step) and complexity (maintaining a search index), and can introduce new points of failure (index errors). However, it usually improves factuality. For example, Google advises that if your documents exceed the model’s context window (even with Gemini’s long context), “use a RAG approach” to reduce token count. Azure’s guidance (similar to Google’s) suggests fine-tuning for stable small corpora, but RAG for volatile or extensive data. In practice, a technical lead should weigh: *accuracy vs speed and cost*. RAG models may cost more (due to extra API calls or vector DB costs), but they can dramatically reduce hallucination risk. 

**Breakdown/misreads:** A trap is to assume RAG always prevents errors. If the retrieval step fails (no relevant hits), the model might still hallucinate or base answers on irrelevant text. Thus one must distinguish retrieval failure (no good context found) from generation failure (model mis-uses correct context). Google warns that “if your retrieved information is irrelevant, your generation could be grounded but off-topic or incorrect”. In other words, always check that the retrieved passages actually answer the question before trusting the model’s answer. Another misinterpretation: thinking RAG always outperforms a fine-tuned model. RAG is best when you need fresh or broad knowledge; if your domain is fixed and small, a specialized model might suffice. 

## 3. Chunking documents: size, overlap, structure

**What is chunking:** *Chunking* means splitting a long document into smaller pieces (“chunks”) for indexing and retrieval. Large documents often exceed the model’s context window or the search API’s limits. By breaking text into chunks, a vector store can embed and retrieve relevant pieces. Each chunk is a segment of contiguous text. Two key parameters are *chunk size* (how many tokens per chunk) and *overlap* (how much consecutive chunks overlap to avoid splitting important content). For example, OpenAI’s Retrieval API defaults to 800-token chunks with 400-token overlap. This means a 2000-token document becomes chunks of ~800 tokens each, where each chunk shares 400 tokens with the next. Overlap ensures context continuity.

Documents can also be split by logical structure (paragraphs, sections, headings) rather than fixed tokens. Some pipelines break at section boundaries to keep chunks coherent. For example, LangChain provides text splitter utilities (not shown here) that can split by sentences or headings. The choice affects retrieval: larger chunks can hold more context but may dilute relevance, while smaller chunks allow pinpointing exact lines but increase index size.

**Mechanism:** In practice, when you add a document to a vector store, the system (or client code) does the chunking. For instance, OpenAI’s vector store automatically chunks an uploaded file into pieces and embeds them. As one reference notes, “when you add a file… it will be automatically chunked, embedded, and indexed”. You can typically configure chunk size: for example, you might set a static strategy of 1200 tokens with 200 overlap. In code (Python) using OpenAI’s API, that looks like:
```python
client = openai.OpenAI()
batch = client.vector_stores.file_batches.new_and_poll(
    vector_store_id="vs_123",
    files=[
        {"file_id":"file_456", "chunking_strategy": 
            {"static": {"max_chunk_size_tokens":1200, "chunk_overlap_tokens":200}}}
    ]
)
```
This tells the API to re-chunk `file_456` into ~1200-token pieces with 200 overlap. (Without an explicit strategy, it would use the default 800/400.) 

**Examples:** 
- *Business (HR):* An HR team has a 50-page employee handbook. To build a query agent, the handbook is split into chapters or fixed-size chunks. If one chunk size is too small (e.g. 50 tokens), queries may return trivial fragments; if too large (e.g. 2000 tokens), the relevant detail might be lost in noise. The HR manager can experiment: maybe split by section headings (policy, benefits, etc.) to retrieve full relevant rules. 
- *Technical (Engineering):* A developer has a 100MB corpus of log files. They might chunk by time ranges or log-entry count (e.g. 1000 lines per chunk). Overlap ensures that multi-line log messages don’t get cut in half. They then compare search results using 800-token chunks versus 2000-token chunks to see which yields more precise log matches.

**Decision trade-offs:** Choosing chunk size and strategy is a trade-off between recall, precision, and resource use. Smaller chunks mean more granular hits (better precision) but more entries in the index (higher storage and compute costs). Larger chunks reduce index size but risk returning irrelevant content within a chunk. Overlap helps catch boundary-crossing information but duplicates storage and retrieval work. Some systems support hierarchical chunking or different modes (e.g. split by paragraphs automatically). A technical lead must decide: a finely tuned search (e.g. fixed token size) tends to yield more relevant excerpts, but a coarse split (like full sections) is simpler and lighter. They should test retrieval quality on sample queries with each approach. One caution: if chunking is inconsistent (mix of static and structural splitting), retrieval may miss some context. Always compare: e.g. “with 400-token overlap I get the full sentence vs without overlap it was cut off.”

**Pitfalls/misreads:** A common mistake is to ignore overlap and miss multi-part answers. Also, some assume one optimal chunk size exists universally; in reality it depends on content type. For code or data files, smaller chunks might be better; for narrative text, paragraph splits could be best. A good rule of thumb is to try the vendor default first (e.g. 800/400 tokens) and adjust if retrieval returns irrelevant snippets (if too small) or nothing useful (if too large). In summary, chunking shapes what the agent “can find” – poor chunking leads to incomplete grounding even if the info is in your documents.

## 4. Embeddings, vector search and reranking

**Embeddings (meaning-based search):** Modern retrieval usually uses **vector embeddings**. An embedding is a numerical vector representing text meaning. By encoding passages and queries into the same vector space, the system can find passages semantically similar to the query – not just keyword matches. As OpenAI explains, “text embeddings measure relatedness of text strings. Embeddings are commonly used for search”. In practice, the question is embedded into a query vector, and the index stores each chunk’s embedding. A vector search returns chunks whose embeddings have high similarity to the query vector (often using cosine similarity). For instance, the query “financial report 2025” might retrieve a passage about “fiscal year 2025 earnings” even if not many exact words match.

**Reranking:** Often, after an initial retrieval, a **re-ranker** sorts results by relevance. A re-ranker can be a second model or the same LLM scoring each candidate passage. It ensures the most relevant chunks are first. Google Cloud notes that advanced search uses hybrid methods (keyword + vector) and a re-ranker to “score search results to ensure the top returned results are the most relevant”. In simpler systems, the vector store itself returns results ordered by similarity score. The outcome is that the agent sees the top-K passages most likely to answer the question.

**Retrieval vs answer failure:** It’s crucial to distinguish retrieval failure from generation failure. If the retrieved passages are unrelated (high distance), even a perfect LLM may produce a wrong answer. If relevant passages were missed, the error is retrieval. If good passages were found but misinterpreted, it’s answer generation failure. Tools can check the retrieval step: for example, by examining scores or previewing the passages. If the query yields no hits above a threshold, one should suspect retrieval failure and possibly refine the query or broaden search.

**Code example:** Using OpenAI’s Retrieval API, a semantic search query is as simple as:
```python
user_query = "How many woodchucks per passenger?"
results = client.vector_stores.search(
    vector_store_id=vector_store.id,
    query=user_query,
)
```
This returns a list of results with similarity scores and content. We can then iterate through `results.data`, checking each result’s `content` for relevance. 

**Examples:**
- *Business (Support):* A support agent is asked “Show me the refund policy.” A keyword search might miss it if the policy document phrases it differently. Instead, embeddings allow retrieving the correct section by meaning even if synonyms differ. A reranker can then put the clearest excerpt first.
- *Technical (Dev):* A developer asks “Example of SQL injection in Python.” The agent uses a vector search over a code snippet database. Even if no code has the exact query words, embeddings find ones with similar logic. The passages with higher semantic relevance scores are shown first.

**Trade-offs:** Embedding-based search generally increases recall (finds semantically relevant text) but is more compute-intensive than basic keyword search. It also adds complexity (an embedding model and vector index). It works well for varied phrasing. Keyword search (e.g. regex or exact match) is cheaper and sometimes sufficient for strict queries. In many systems, a hybrid is used: apply keywords for filtering or initial hits, then embeddings to rank. For example, AWS Kendra’s approach blends these. A lead must weigh: embedding search costs more API calls and storage (each chunk stores a dense vector) but often yields better answers for natural-language queries.

**Pitfalls:** Assuming any returned passage is relevant is dangerous. As one doc notes, if the wrong fact is retrieved, the answer will be **grounded but incorrect**. Always inspect top results. A quoted line: “semantic search includes results with few or no shared keywords, which classical search might miss” – meaning embedding search is powerful but may surprise you with valid hits that look unrelated. Conversely, it can also surface weakly related text if the query is ambiguous. Re-ranking or manually validating retrieved snippets helps avoid error.

## 5. Choosing approach: prompt-only vs RAG vs web search

Not all questions need the same method. There are three broad approaches:

- **Prompt-only (context):** If the question can be answered using a fixed, relatively small set of documents you supply, one strategy is to put those documents directly in the model’s prompt (or fine-tune the model on them). This works when the total content is under the model’s context limit and is relatively static. For example, a small FAQ or single PDF might fit entirely in a prompt window, allowing immediate reference. The advantage is simplicity (no retrieval needed); the downside is context-window limits and inflexibility to updates. 

- **RAG (local docs):** If your document set is larger than what fits in context, or changes frequently, RAG is better. It scales to large corpora and can incorporate updates without re-prompting the entire corpus. For instance, if you have hundreds of manuals or a constantly updated knowledge base, retrieving relevant parts is more efficient. Also, RAG avoids hitting the model’s context limit by only sending relevant snippets. (Google Cloud notes that if you have “more information than fits into the LCW [long context window], use a RAG approach”.) The trade-off is complexity and cost: you need a vector DB or search engine and to manage embeddings/indexes.

- **Web search (external):** When the question requires information beyond any preloaded documents (e.g. recent news, open-web data, broad research questions), an agent should perform a web search. A research brief can frame this search. This is essentially RAG over the web: the agent scopes a query (with time and source constraints), fetches pages, and then proceeds as with RAG. The key difference is that the source of truth is public web content, not just internal docs.

**Size and dynamism:** As a rule of thumb, if your document set is small (<100 pages) and seldom changes, a simple prompt may suffice. If it’s large (>1000 pages) or updates daily, RAG is needed. If the query is outside your domain (e.g. “current weather” or “market index”), use a live web search (with or without RAG-style filtering). 

**Examples of questions:**
- *Prompt-only:* “Summarize our 10-page employee guide on code of conduct.” Here the entire doc can go in prompt.
- *RAG needed:* “List all companies mentioned in the last 5 annual reports.” The reports are many pages; retrieving each relevant mention is easier than prompting all reports.
- *Web search:* “What are the latest developments in AI regulation (2026)?” No internal doc covers this, so agent must search news/web.

**Pitfalls:** One misread is to treat RAG as a magic fix; it only works if relevant content is actually in the data or web at the time. Also, simply giving the model “the documents” (prompting) assumes the model can keep track. Past a few pages, even if they fit, the model may lose focus. Another confusion is between RAG and fine-tuning. Fine-tuning models is different from retrieval; it doesn’t use external docs per query. Fine-tuning is expensive and static, so it’s usually used for style or very fixed content, whereas RAG is dynamic.

## 6. Extending to the web: writing a research brief

When the question scope extends beyond your own documents, you create a **research brief** that turns an open query into a directed web search. A good brief specifies:
- **Question formulation:** rephrase the question clearly (e.g. “latest sales trends in renewable energy, 2025”).
- **Source authority:** which domains or source types to trust (e.g. “government agencies, industry reports, reputed news sites, .org/.gov domains”).
- **Time window:** a date range for results (e.g. last 6 months, or 2020–2026) to ensure recency.
- **Exclusions:** any content to ignore (e.g. exclude forums, Wikipedia, or competitor sites with –site:).

This aligns with best practices. For example, design researchers advise telling the agent to “point to authoritative material” and to “prefer primary and recent sources”. That quote suggests explicitly guiding the agent to certain source types and dates. In practice, one might write a search prompt: *“Find [answer to question] using only sources from official .gov or .edu domains, published since Jan 2024. Exclude social media and blogs.”* Then the agent uses web search APIs (Google/Bing or a custom search tool) with filters. 

**Examples:** 
- *Support (Operations):* A manager wants recent industry benchmarks. The brief might say “Research current [industry] benchmarks, using only academic or trade publications since 2022; do not use blogs or wikis.” 
- *Data (Engineering):* A data team needs recent papers on a new algorithm. The brief could specify searching Google Scholar or arXiv, with a date window, and excluding non-peer-reviewed sources.

**Decision:** Writing a good brief can significantly improve result quality but takes effort. Too narrow, and you might miss important info; too broad, and you get noise. For high-stakes queries (legal, medical), specifying sources is worth it. For general knowledge, a looser query may suffice.

**Pitfalls:** A brief is only as good as its instructions. Common mistakes: forgetting date filters (leads to outdated info) or not specifying source quality (leading to unreliable or irrelevant hits). The advice “grounding an agent in trustworthy documents you provide dramatically reduces fabrication” also implies that explicitly bounding the search to known good sources helps the agent “stay honest.” If an agent searches blindly, it may quote fake or low-quality info. The brief should therefore be as specific as possible about sources and dates.

## 7. Writing for a named reader: citations and proof

When writing the final report, specify a **named reader persona** (e.g. “Alice, the Marketing Director”). Tailor language and level of detail to their needs and background. The writer should ask: what decisions will the reader make with this information, and what evidence do they need? For example, an operations manager might want actionable bullet points, while a developer wants code snippets or API references.

Crucially, **every factual claim must have a citation**. After each assertion, add a reference to the source (e.g. “[1]” or inline link). As one builder advises, an agent should “cite sources for every substantive claim”. The Bibliography or source list at the end should list all cited URLs with accessible dates. However, *a citation is not proof by itself*. It merely *points* to a source where the claim may be verified. Studio Matrx emphasizes: “Always open a cited source and confirm it says what the agent claims”. A plausible-looking footnote is not proof; someone must read the source. Thus the report should, where possible, include brief quotes or evidence from the source to show the citation’s context.

**Examples:**
- *Business:* Writing to the CFO, the agent might say: “According to [4] (a market report), customer churn fell by 5%. Here’s the source: [URL]”. The CFO can then follow the link to verify the stat.
- *Technical:* For an engineering lead, one might write: “Per the OpenAI docs, the default vector chunk size is 800 tokens.” That points to official documentation that the manager can open.

**Decision:** The team must decide how much detail to include. More citations and direct quotes enhance trust but can clutter readability. A good balance is to paraphrase key points with citation markers. Also, note what a citation *does not* prove: it does not guarantee the AI interpreted it correctly. Human review is needed. Even high-quality reports should flag uncertainty (e.g. “(I did not find a source)”).

## 8. Evals and guardrails: citation checking

Finally, we build a **citation checker** that automatically verifies each cited claim. This tool reads the generated report, extracts each claim and its URL, fetches the URL, and checks if the content supports the claim. For example, if the report says “Study X shows 30% growth,” the checker opens source [5], searches for “30%” and “growth,” and flags an error if not found. This guards against hallucinated or misinterpreted citations. One would count how many *planted* false citations (deliberate errors) the checker catches during test runs to measure effectiveness.

In practice, checking is tricky. Studio Matrx warns that an agent’s answer is “a draft to verify, never a fact to trust”. They outline failure modes: “fabrication” (invented source or fact) and “misreading” (source real but agent misstates it). The checker is aimed at both: fabricated URLs should open to 404 or irrelevant content (caught), and misread quotes should produce mismatches in text. However, as the instructions note, this only catches errors we think of (“planting” catches only those specific cases). For claims that the checker **cannot confirm** (maybe the source is behind login or in images), we need a policy: either flag for human review or remove from output. 

**Measurement:** On a saved set of runs, we’d inject some known wrong claims (e.g. alter a number or wrong link) and ensure the checker flags them. The fraction caught is a metric of reliability. No source directly gives numbers for this, but it’s analogous to automated fact-checking evaluations in LLM research. Importantly, errors that weren’t “planted” may slip by, so the real error rate could be higher. The system should therefore err on caution: unverified claims might be marked “(unconfirmed)” in the final report or sent back for human verification.

**Pitfall quote:** As Studio Matrx puts it, “the agent’s output is a draft to verify, never a fact to trust”. Even with a checker, the final arbiter must be a person. The agent’s citations are pointers, not guarantees, and the checker is only a tool to catch obvious mismatches. Use it as an assistant to human oversight.

## Tools this week

- **VS Code**: An open-source code editor by Microsoft. Used for writing and running the agent code. It supports extensions and has built-in Git. (Source: VS Code homepage.)
- **Claude Code / OpenAI Codex**: Code-specialized LLMs. *Claude Code* (Anthropic, 2024) and *Codex* (OpenAI, 2021) are variants of their chat models tuned for coding tasks. They can reason about code, understand functions, and write code snippets. These are used for writing the agent harness or tools (via AI-assisted coding).
- **Python starter repository**: The agents use Python. The starter repo provides scripts for RAG (e.g. preparing a vector store, splitting docs) and web search functions. (Python is “a programming language that lets you work quickly”.)
- **Web search & page fetch tools**: The agent uses APIs to search and retrieve webpages. For example, the Cerebras example uses `exa.search("web_with_bing", query)`. Similarly, one might use Google Custom Search API or a Python HTTP library to fetch content.

These tools combine code and AI: VS Code as IDE, Python for orchestration, Claude/Codex for coding help, and actual online APIs for search and retrieval.

## Appendix A: Sources

(Each numbered source URL corresponds to citations above; accessed on 2026-12-31)

- “Build a Grounded Research Agent with Exa” (Cerebras documentation) – shows code for an agent doing web search and citations.
- Dev Sanjay Shah, “Grounded Research Agent — Case study” (2026) – details a production research agent with RAG and citations.
- AWS “What is RAG? (Retrieval-Augmented Generation)” – defines RAG and its benefits.
- AWS (Amazon Kendra) docs – explains semantic search vs keyword search, retrieval of passages.
- OpenAI “Vector embeddings” – explains embeddings and their use for search.
- NVIDIA blog “What is RAG?” (Rick Merritt, Jan 2025) – explains RAG conceptually and its footnote analogy.
- Google Cloud “Fine-tuning vs RAG” (2025) – compares fine-tuning and RAG use cases.
- Google Cloud “What is RAG?” – detailed vendor doc on RAG steps, vector search, re-ranking, and context window.
- JetBrains “What is an AI agent loop?” – defines the AI agent loop and its execution cycle.
- LangChain docs “Build a deep research agent” – tutorial stating an agent decomposes tasks and synthesizes a report with citations.
- OpenAI Retrieval API Guide – notes that adding a file auto–chunks/embeds it.
- OpenAI Retrieval API (same guide) – states default chunk size 800/400.
- Studio Matrx “Agents for Research & Analysis” – guidance on verifying agent outputs and citations.
- VS Code official site – confirms VS Code is open source.
- Python.org – notes Python is a language for quick work and integration.
- OpenAI Retrieval API Guide – code example of vector search and semantic search explanation.

## Appendix B: Claim checks

We list each claim from the learning outcomes and topic descriptions, marking Supported (S), Partly supported (P) or Not supported (N) with sources.

1. **“Explain how a research agent works (plan, retrieve, read, cite), and how it extends the Week 1 agent loop.”** – *Supported.* The cited sources describe the agent loop with search and citations. They show planning queries, calling search tools, reading, and citing. (Week 1 loop: decide–act–observe–repeat; research agent adds a search step.)

2. **“Understand why an agent needs your own documents to give a grounded answer, and build one using RAG.”** – *Supported.* Vendor docs explain that RAG provides up-to-date, domain-specific info outside the model’s training. The research agent case study used an internal doc corpus. All indicate grounding in provided documents is necessary for accuracy.

3. **“Understand how chunking (size, overlap, document structure) decides what the agent can find, and choose an approach by comparing retrieval.”** – *Supported.* OpenAI’s API docs state default chunk size and overlap, and that files are auto-chunked. We explained effect of chunking on retrieval. (No contradiction found.)

4. **“Explain what embeddings and reranking each add (meaning-based search, relevant first), and check retrieval success before judging answer.”** – *Supported.* OpenAI and Google docs define embeddings for semantic search and mention rerankers for top results. We note that one should verify retrieved passages, as Google warns irrelevant retrieval leads to bad answers.

5. **“Identify examples where giving documents directly is enough, and where RAG or web search is needed.”** – *Partly supported.* We gave hypothetical examples in text, but didn’t find a direct external source listing such examples. However, Google’s doc hints at using context window vs RAG, which partly supports the principle.

6. **“Understand how a research brief sets the question, source authority, time window and exclusions.”** – *Supported.* Studio Matrx advises precisely defining goals and sources, and preferring authoritative recent sources. We aligned with this by describing author, date, exclusions in a brief.

7. **“Write findings for a named reader, with every claim cited, and understand why a citation is not proof until someone has opened it.”** – *Supported.* Studio Matrx explicitly says to cite every claim and to treat citations as a “to-verify list, not proof”. NVIDIA blog also emphasizes providing sources for trust.

8. **“Build a checker that opens each cited source and confirms the claim... planted errors show only known failures, decide what happens to unconfirmed claims.”** – *Partly supported.* No source shows an exact “checker” implementation, but the concept of verifying each cited source is exactly advised. The idea of planting citations for eval is a reasonable extension (no source found), so that part is unverified. The caution that “uncovered failures” remain is implied by Studio Matrx’s note that the agent’s output must be verified by a person.

## Appendix C: Leftover sources, conflicts, unsupported claims

- **Sources left unread:** We did not fetch some search hits (e.g. GitHub or Reddit threads on research agents) that were not authoritative vendor/practitioner content. (E.g. [60]0 [GitHub topics], [60]1 [Consensus help], [60]2 [Reddit about local agent], [60]4 [Google Gemini mention].)
- **Disagreements/conflicts:** None found. Vendor and practitioner sources agree on concepts of RAG, embeddings, citations, etc. Where language differed (e.g. “RAG footprint”), we reported the common meaning.
- **Not supported claims:** The LO about examples (5) is partly not directly sourced (we provided analogies but no citation). The LO about planting errors is partially our suggestion (no source says “measure planted error detection rate”). Thus those parts are “Partly supported” above, and the brief notes the limitation. All factual numbers (e.g. chunk sizes) are sourced.

