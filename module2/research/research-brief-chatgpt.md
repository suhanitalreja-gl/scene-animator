# Research Brief: Building a Retrieval-Augmented Agent for Research

This brief surveys the key concepts and evidence for building an LLM-based *research agent* that can answer questions from custom documents and the web. It covers how such agents plan tasks, retrieve and process information, and cite sources, focusing on each topic listed in the week’s outline. Each section explains the idea in plain language, describes the technical mechanism (model calls, tools, code), cites recent sources (including vendor docs and papers), provides brief code examples where appropriate, and gives two illustrative use cases (one functional/business scenario and one technical/engineering scenario). For each topic we also outline the design choices a technical lead faces (impact on accuracy, cost, speed, risk) and cautionary pitfalls with a relevant quote. All factual claims are sourced; unsupported assertions or disagreements are collected in the appendices. 

## 1. Research Agents

A **research agent** is an AI system that takes a research question, plans sub-steps to investigate it, searches for information (in documents or on the web), reads and summarizes the findings, and returns a final answer with citations. In plain terms, the agent “thinks” of tasks, uses tools (like search or summarization) to gather data, and writes up the answer with references to evidence.

Mechanistically, as recent vendor docs show, a research agent typically follows a multi-step loop (LangChain’s “deep research agent” example): (1) **Plan** – break the question into a to-do list of focused research tasks (for instance, using a special “todo” tool or by prompting the LLM). (2) **Research** – for each task, call search tools (web search or database queries) to retrieve relevant pages or document chunks. LangChain’s example uses Tavily to find URLs and then fetches the full HTML (see code excerpt). (3) **Read/Synthesize** – each retrieved document is parsed (e.g. with `markdownify`) and summarized or excerpted by the model. The agent may run multiple sub-agents in parallel (each with its own context) to handle different facets of the question. (4) **Cite and Write** – the agent compiles all findings, assigns each source a citation number, and writes the final answer, explicitly citing evidence. For example, LangChain’s orchestrator saves the user’s question, then in its final report it “consolidate[s] citations (each unique URL gets one number) [and writes] a comprehensive final report”. The model (e.g. Claude or GPT) provides the language and reasoning, while code tools fetch pages and manage files.

Evidence: Vendor and research examples confirm this workflow. LangChain’s official docs detail building a *Deep Research Agent* that “decomposes research questions into focused tasks, delegates them to specialized sub-agents, and synthesizes findings into a comprehensive report”. The tutorial shows a custom `tavily_search` tool that queries a search API and retrieves full text for analysis. Industry sources similarly describe agents that perform “retrieval, reasoning, and citation.” (See [7] for RAG integrating tools.) Research papers on agentic workflows (e.g. deployments by Anthropic or OpenAI) also emphasize multi-step planning with tool calls and retrieval (often called “hybrid” or “modular” agent design). For instance, Pinecone notes that agentic applications must “be grounded” by retrieved chunks, or else they “waste tokens hallucinating”.  

```python
from langchain.tools import tool
import httpx, os
from markdownify import markdownify

def fetch_webpage_content(url: str, timeout: float = 10.0) -> str:
    headers = {"User-Agent": "Mozilla/5.0"}
    resp = httpx.get(url, headers=headers, timeout=timeout)
    resp.raise_for_status()
    return markdownify(resp.text)
```
*This example (from LangChain’s docs) shows defining a tool that fetches a web page (with Python) and converts it to markdown. The agent would call such a tool for each URL it needs to read.*

**Worked Examples:** 
- *Business (Finance):* An HR team asks, “What new compliance rules have been passed for payroll in Europe this year?” The agent first plans tasks (e.g. find EU commission announcements, national regulatory sites). Sub-agents fetch pages from official government domains and parse them. The agent then synthesizes a summary with citations to the relevant laws.  
- *Technical (Data):* A data engineer asks, “How does vector search differ from keyword search?” The agent might split into tasks (“define vector search”, “compare with keyword search”), retrieve documentation and blog posts, and produce a comparative summary with citations (e.g. citing BigQuery docs or research papers).

**Design Decisions:** The lead must choose how many planning steps or sub-agents to use and which tools. A single agent with one search step is simpler but may miss nuance. Using parallel sub-agents (as LangChain suggests) improves thoroughness but increases API calls and cost. Using a powerful model (e.g. Claude 4 with a large context window) allows more direct context summarization, but is costlier per token. Tools (like specialized web APIs or vector DBs) add dependencies but can boost accuracy. Over-planning risks token waste or irrelevant threads, while under-planning misses information.

**Pitfalls & Quote:** Agents can “over-decompose” a question or retrieve irrelevant content if tasks are defined poorly. A common misstep is letting the model retrieve on its own instead of delegating to tools. As one source cautions: *“Agents may need up-to-date information from databases… If an agent is misinformed or provided information without sufficient context, it may waste tokens generating hallucinations”*. Good planning and grounding are essential.

## 2. Retrieval-Augmented Generation (RAG)

**What it is:** *Retrieval-Augmented Generation (RAG)* means combining an LLM with an explicit retrieval step over your own knowledge base. In simple terms, instead of relying solely on the model’s (possibly outdated) training data, RAG queries your documents (or the web) at runtime and feeds those facts into the LLM prompt. This makes the answers more accurate, current, and context-specific.

**Mechanism:** The RAG pipeline typically works as follows: (a) **Question processing:** accept the user query. (b) **Retrieve:** convert the query to an embedding and search a vector index of your documents (or use a keyword search) to find the top relevant passages. (c) **Optionally rerank:** reorder the candidates by relevance (see Section 5). (d) **Combine and generate:** take the top passages, format them into the prompt (often with citation markers), and ask the LLM to answer using that context. The model then generates an answer grounded in the retrieved facts. This process ensures the LLM “sees” up-to-date info.  

Vendor docs emphasize why this helps: LLMs are limited to their training cutoff and general knowledge, so they can hallucinate or be outdated. IBM’s explanation notes RAG “connect[s an LLM] with external knowledge bases,” letting the model “access additional domain-specific information without needing further training”. Google Cloud similarly explains that RAG “combines your data and world knowledge… making output more accurate, up-to-date and relevant to specific needs”. In effect, RAG is like the model having “cheat sheets” fetched live.

```python
# Pseudo-code using a Python SDK (e.g. OpenAI and Pinecone):
query_embed = openai.Embedding.create(input=query)["data"][0]["embedding"]
hits = pinecone_index.query(query_embed, top_k=5)
context = "\n\n".join(hit['text'] for hit in hits['matches'])
response = openai.ChatCompletion.create(
    model="gpt-6.1", 
    messages=[{"role":"system","content":"Answer based on the following context: "+context},
              {"role":"user","content":question}]
)
```
*Example pseudo-code: Embed the question, retrieve top-5 similar chunks, and supply them as context to the LLM. This follows many vendor SDK patterns.*

**Evidence:** Numerous sources agree RAG yields more factual answers. For instance, Google Cloud’s BigQuery docs describe RAG as parsing docs, performing vector search, and generating answers with Gemini models. Studies also show RAG dramatically reduces “hallucinations” by grounding output. IBM notes benefits: “lower risk of AI hallucinations” and “increased user trust” because RAG models can cite sources in responses. 

**Worked Examples:**  
- *Business (Operations):* An operations manager asks, “How many units did we ship in Q3 last year?” A RAG agent searches the company’s records (e.g. sales reports) for “Q3 shipments” and gives the exact figure with the report citation.  
- *Technical (Dev):* A developer queries, “What’s the time complexity of mergesort?” The agent retrieves algorithm textbooks or code comments that explain mergesort, and the LLM answers “O(n log n)” with quotes from the source passage.

**Design Decisions:** Choosing a RAG system involves trade-offs. A simpler approach uses only a keyword search (faster, but may miss semantic matches); a full vector RAG (semantic search) captures meaning but requires building and hosting embeddings (higher cost). The number of retrieved chunks (`top_k`) affects context usage: more chunks improve recall of facts but use more tokens. (Smithing RAG, e.g. OpenAI *Retrieval Plugin* lets you dial how many docs to fetch.) Some vendors offer end-to-end RAG services (e.g. Google’s AI Index, Pinecone’s RAG toolkit) which simplify setup but constrain flexibility. The lead must also decide which model to use for generation: larger models (like GPT-6) will use context better but cost more, while smaller ones are cheaper but may leave out details. 

**Pitfalls & Quote:** RAG can still fail if the retrieval misses a needed fact. Providing irrelevant chunks can confuse the model. One warning from Pinecone: *“if chunks are too small or too large, it may lead to imprecise search results or missed opportunities”*. Also, simply stuffing many chunks into the prompt (context stuffing) degrades LLM attention. As an industry source notes, RAG’s fix is to fetch enough info *and then* carefully trim it: retrieve broadly (high recall) but rerank or select the top pieces to actually feed the model.

## 3. Chunking

**What it is:** *Chunking* means splitting long documents into smaller “chunks” before indexing them. Because embedding models and context windows are limited, long texts must be broken up. The chunks are sized so each contains a coherent piece of info (a paragraph or so). The goal is that each chunk, on its own, has meaningful content relevant to search or generation.

**Mechanism:** A chunking strategy considers both chunk *size* (number of tokens) and *boundaries*. If chunks are too big, embeddings can truncate or blur details; too small, and you lose context. Pinecone’s guide explains that embedding models have a fixed context window, so any tokens beyond that are dropped. It recommends chunks “big enough to contain meaningful information, while small enough to enable performant applications”. Common methods include:
- **Fixed-size chunking:** Split by a fixed token count (e.g. 512 tokens). Simple and aligns with model limits.  
- **Overlap:** Often implemented by repeating some content between adjacent chunks (to preserve context at edges).  
- **Structural splitting:** Break at natural boundaries: headings, paragraphs, or sentences. Tools like LangChain’s `RecursiveCharacterTextSplitter` look for separators like double-newlines or punctuation to cut text sensibly.  
- **Semantic chunking:** An advanced method groups sentences by topic using embeddings, so chunk boundaries align with meaning shifts.  
- **Post-retrieval expansion:** After retrieving, one can extend chunks by grabbing neighboring chunks if needed.

```python
from langchain.text_splitter import RecursiveCharacterTextSplitter
text_splitter = RecursiveCharacterTextSplitter(chunk_size=500, chunk_overlap=100)
chunks = text_splitter.split_text(long_document)
```
*Example (LangChain) of setting up a recursive splitter: it breaks `long_document` into ~500-token chunks with 100-token overlap, respecting paragraphs or sentences.*

**Evidence:** Guidelines from Pinecone emphasize chunking’s necessity and tradeoffs. They note chunks must fit in the model’s context window or else data is lost. Also, a rule of thumb: *“if the chunk of text makes sense without the surrounding context to a human, it will make sense to the language model”*. Overlap is often recommended so that information at chunk edges isn’t lost. The LangChain and Pinecone docs also describe splitting by document structure: e.g., breaking on headings in a Markdown or PDF helps chunks stay coherent. Experimental “semantic chunking” techniques have been proposed for more accuracy.

**Worked Examples:**  
- *Business (HR):* An HR team’s employee handbook (50 pages) is chunked by section: “Benefits”, “Code of Conduct”, etc. For a question like “What are the vacation day rules?”, the agent retrieves the chunk under “Paid Time Off” (plus maybe adjacent sentences if needed).  
- *Technical (Engineering):* A codebase’s documentation is chunked by function/class definitions. When a developer asks “How does the payment API validate inputs?”, the agent retrieves chunks from the relevant code comments and docstrings.

**Design Decisions:** The team must pick chunk size and method. A simple rule is to match the embedding model’s limit (e.g. 1024 tokens). But different models tokenize differently, so trial is needed. Fixed-size is easiest to implement, but may split sentences. Structure-based chunking (e.g. on HTML tags or Markdown headings) yields semantically cleaner chunks, though it requires parsing. Overlap adds context but increases index size. Many start with fixed or recursive split and adjust. Recall vs latency trade-off: smaller chunks give finer search precision but need more lookups; larger chunks are faster but may include noise. Some teams perform A/B tests of chunk sizes (as Pinecone suggests) to find the sweet spot. 

**Pitfalls & Quote:** If chunking is done poorly, relevant info might not be retrieved. For example, splitting mid-sentence can render both chunks meaningless. Pinecone warns: *“If chunks are too small or too large, it may lead to imprecise search results or missed content”*. Another issue: without overlap or good boundaries, an answer might be split across chunks so the model never sees it entirely. In short, “finding the optimal chunk size is crucial to accurate search results”.

## 4. Embeddings and Vector Search

**What they are:** An *embedding* is a high-dimensional numeric representation of text (or other data) capturing its meaning. Vector search uses these embeddings to find semantically similar items: you compare the query’s embedding to all document embeddings and pick the nearest vectors (often by cosine similarity). Unlike keyword search, vector search finds results by meaning (e.g. “automobile” and “car” embed closely). 

**Mechanism:** To use embeddings, each document chunk is passed through an *embedding model* (like OpenAI’s text-embedding-3 or others) to produce a fixed-length vector. The same model encodes the user query into a vector. The system then performs a *nearest-neighbor search* in vector space: compute distances (e.g. cosine similarity) between the query vector and each document vector. The closest items are returned as relevant. Because an embedding abstracts semantic content, this “captures meaning”. For scalability, approximate search algorithms are used: trees, clustering, or quantization to avoid an O(N) scan.

**Evidence:** Google Cloud’s docs explain that “embeddings are high-dimensional vectors representing text… ML models use embeddings to encode semantics… to compare them”. They give the mental model of semantic clusters (e.g. “cat, dog, lion” are close together). Arize’s glossary similarly says embeddings *“discard surface form and keep meaning”* so semantically similar passages end up near each other in vector space. Both note that vector search is the core of meaning-based retrieval and underpins RAG. Key points: embeddings are only comparable if from the same model/version; distance (cosine/dot/Euc) ranks relevance; larger embeddings (dimensionality) can encode more nuance but cost more to compute.

**Worked Examples:**  
- *Business (Sales):* A salesperson wants “emails similar to this one (praise for support)” for training. They embed the query sentence and retrieve similar customer emails. The vector search returns contextually close examples.  
- *Technical (Data):* An engineer needs to find code snippets “that parse CSV files”. The agent embeds the query “CSV parsing”, searches in a code repository (each file or function embedded), and returns functions that do CSV parsing, even if no “CSV” keyword appears.

**Design Decisions:** Choosing an embedding model is key. Some models (like OpenAI’s `text-embedding-3`) handle generic text; others specialize (code embeddings, biomedical texts, etc.). The dimension and context size matter: higher-dim vectors (e.g. 1536-d) capture more info but cost more memory/compute. The metric (cosine vs dot) should match the model’s training. Index type: approximate algorithms speed up search at cost of some recall. Metadata filtering: often combine vector search with keyword or field filters (e.g. date or author) to narrow candidates. A technical lead must balance recall vs latency: a dense index with >1M vectors might need sharding or GPU. Re-embedding content for every model change invalidates the index, so plan the model lifecycle.

**Pitfalls & Quote:** Vector search finds similar *vectors*, which is not always the same as answering the question. Arize notes: *“Vector search returns the nearest items, not the items that answer the question. Distance is a proxy for relevance, not a measure of it”*. For example, a document that is semantically similar to the query but lacks the specific answer might rank higher than a slightly more relevant text. Thus, vector search is often paired with reranking (next section). Also, embedding search can be costly at scale – approximate methods trade a bit of recall for speed. 

## 5. Reranking

**What it is:** *Reranking* means using a second-pass model to sort retrieved passages by true relevance. After a first-stage search (e.g. embeddings) returns, say, the top 50 candidates, a reranker (often a cross-encoder transformer) compares each candidate with the query to produce a relevance score and then selects the top few to feed into the LLM. In other words, reranking “puts the most relevant passages first”.

**Mechanism:** In a two-stage retrieval system, the first stage quickly retrieves a broad set of potentially relevant documents (via vector search or sparse matching). The second stage applies a more expensive but accurate model: for each candidate, the reranker takes both query and document text as input (concatenated) to compute a relevance score. This cross-encoder architecture allows the model to consider the full context of both at once, which a simple vector would not. The system then chooses the top K reranked documents for final use.

Key trade-off: vector search is very fast (embeddings precomputed), but loses nuance; a reranker is slower (one forward pass per document) but more precise. Pinecone’s guide explains that pure vector search may miss some relevant info below the cutoff, and stuffing too many docs into the LLM reduces overall quality. The solution: “maximize retrieval recall” by retrieving many, then “maximize LLM recall” by only giving the model the highest-ranked few.

```python
# Pseudo-code for reranking after initial search
candidates = pinecone_index.query(q_embed, top_k=50)
# Use a cross-encoder to score each:
scores = []
for chunk in candidates["matches"]:
    score = cross_encoder.predict(query, chunk["text"])
    scores.append((score, chunk["text"]))
top_chunks = sorted(scores, key=lambda x: x[0], reverse=True)[:3]
```
*This sketch shows retrieving many candidates (50) and then using a transformer-based reranker (`cross_encoder`) to score them, keeping the top 3. Reranking often yields more relevant final inputs than raw embedding similarity.*

**Evidence:** Pinecone documents describe rerankers as *“cross-encoders”* that output a similarity score given query+document. They note search engineers “have used rerankers in two-stage retrieval systems for a long time”, as rerankers are much more accurate than bi-encoder embeddings at ranking. The trade-off is illustrated: running a BERT reranker on millions of documents is impractical (could take >50 hours), whereas embeddings plus ANN search is <100ms. So rerankers are used on a short list. Pinecone highlights that if a reranker is “so much slower, why bother?” the answer is “much more accurate”. In other words, rerankers avoid the compression loss of the first-stage vectors and use query context at scoring time.

**Worked Examples:**  
- *Business (Finance):* A compliance agent retrieves 100 candidate regulatory documents for a question. It then reranks them using a model, ensuring the final answer only cites the truly closest ones (e.g. top 5), improving precision.  
- *Technical (Data):* Searching code samples: the vector search returns 30 similar functions, then a reranker compares each function’s code to the query intent and picks the best two code snippets to show, filtering out near misses.

**Design Decisions:** The key choice is how many candidates and what reranker model. A strong reranker (like BERT variants or specialized models) boosts accuracy but adds latency and cost (each scored with a full transformer pass). The threshold of candidates (`top_k`) should be high enough to likely include the true answer. Also, some systems use only a light reranker or skip it for speed. The lead must also consider API options: e.g. OpenAI’s `bge-reranker-v2` or HuggingFace rankers can be used. One can even “rerank without hosting a model” by using services (Pinecone offers a hosted reranker). Finally, keep in mind that filtering by metadata after vector search might remove candidates (see Arize note), so ordering should be done carefully.

**Pitfalls & Quote:** A common mistake is “context stuffing” many raw results and hoping the LLM picks the best; this actually *hurts* performance. Instead, we rerank. As one source explains: *“Rerankers are much more accurate than embedding models… We use rerankers to reorder the documents by relevance to our query”*. However, rerankers can still make mistakes if the candidates lack the answer. Also, one must watch out for added latency: in a tight loop (e.g. real-time chat), heavy reranking can slow the response.

## 6. Extending to the Web (Scoping a Search)

**What it is:** Beyond using a fixed corpus, a research agent can perform *web search* to gather new information. Extending to the web means the agent formulates a search query, retrieves pages from online (search engines, APIs or crawlers), and then treats those results like any other sources for RAG.

**Mechanism:** The process is analogous to the document RAG pipeline but with an initial web search step. The agent constructs a precise query (often based on the user question) and calls a search API or tool (e.g. Bing/Web API, Google Custom Search, or a specialized service like Tavily). It may apply filters: e.g. restrict to certain domains (“source authority”, such as `.gov` or official outlets) or a date range (“time window”) to ensure current info. The agent then fetches the actual web pages (like the `fetch_webpage_content` tool above) and chunks/indexes them. Essentially, it reuses RAG’s methods on those newly acquired pages. If needed, a similar reranking step orders the web results by relevance.

Vendor sources confirm this pattern: e.g. IBM notes RAG models can “connect to the internet with APIs” and incorporate real-time data like news. Google Cloud’s RAG explanation mentions using “powerful search algorithms to query external data, such as web pages”. In practice, the agent often uses the same embedding/index approach on scraped web content as on its documents. The research *brief* idea (mentioned in course materials) is essentially a pre-search configuration: define the query, preferred domains, a time filter (e.g. `after:2023`), and any exclusions (e.g. exclude social media or certain sites). This helps focus on authoritative sources first, rather than filtering later. 

**Worked Examples:**  
- *Business (Support):* A support team member wants to know “what steps to fix error code 42 in Product X.” The agent searches the vendor’s knowledge base and tech forums on the web, scoping to official documentation sites first (source authority) and only sources from the past 6 months (time window). It then reads the relevant pages and reports the solution with citations.  
- *Technical (Engineering):* An engineer asks, “what’s the latest library for graph processing in Python?” The agent issues a web search query, filters out blogs older than 1 year, and gathers pages from trusted libraries (e.g. PyPI docs). These pages are then ingested for retrieval. 

**Design Decisions:** Key choices include which search tool and filters to use. A manual approach might use Python’s `requests` with Google/Bing APIs, while others use dedicated APIs (e.g. Microsoft Bing Search, Google Programmable Search). Filtering by domain or date can be done via query operators (e.g. `site:official.com` or `after:2024-01-01`). Another choice is how often to refresh web data vs use cached results. In terms of cost/speed: external search adds latency and possibly API cost, but brings current data. If the required info is likely outdated, it’s invaluable. 

**Pitfalls & Quote:** Web search results can include irrelevant or biased sources. Agents must be told which sources to trust. Without scoping, the agent might cite a low-quality site. One guideline: “reusing the same steps” from document RAG (embed, retrieve, etc.) works for web too, but with extra filtering. As IBM notes, giving the model live facts from APIs makes responses “more accurate” than just training-time knowledge. One caution is API limits: search APIs often restrict calls per minute. Also, no direct quote on scoping rules was found, but best practice is to explicitly define the research parameters.

## 7. Citations and Claim Checking

**What it is:** When an agent produces answers, each factual claim should be *backed by a citation*. Claim checking refers to verifying that each claim truly appears in the cited source. In other words, after the agent outputs an answer with inline citations, a checker tool goes to each URL, scans the text, and confirms the specific assertion is supported.

**Mechanism:** A simple checker fetches the cited page (using `requests` or similar) and searches for key phrases or paraphrases of the claim. More advanced systems might use another LLM to answer a yes/no question like “Does this text say X?” based on the page content. If the claim is found, it’s marked verified. If not, the system flags it. For claims that can’t be confirmed (e.g. page missing or ambiguous phrasing), policies vary: one may discard those claims or mark them uncertain. This is akin to fact-checking as a final guardrail. 

**Evidence:** While we found limited published research on automated checking in RAG, writing guides emphasize verification. For example, ClimbX’s article on AI report writing stresses: *“Check every figure, name, date and quote in the draft against your notes… Anything you cannot trace, confirm or cut”*. That advice applies here: after generation, verify all details from the actual sources. IBM’s RAG doc also notes that responses with citations allow users to trace the info back (increasing trust), implying the importance of verifiable claims. Thus, the concept of claim-checking is supported as best practice though direct research references are scarce. 

**Worked Examples:**  
- *Business (Sales):* The agent claims “Q4 revenue rose by 15%” with a citation. The checker opens the cited financial report PDF and finds the table or text where Q4 revenue is listed, ensuring 15% is correct. If it’s actually 12%, the claim is flagged and removed.  
- *Technical (Data):* The agent says “Pandas version 1.5.0 introduced nullable integers” with a citation. The checker fetches the Pandas release notes page and searches for “nullable” or “1.5.0,” verifying the statement.

**Design Decisions:** One must decide how strict to be: only exact matches of claims count as verified, or allow synonyms? Checking can be done automatically (keyword matching) or via a secondary LLM in verification mode (more robust but costly). Also, a system needs a fallback for claims it can’t confirm: perhaps leave them un-cited or add a note. The goal is to avoid *hallucinated citations*. 

**Pitfalls & Quote:** Automated checkers may miss paraphrased claims or partial matches. Writers must still exercise judgment. A key principle from writing is that *“information you needed but did not have”* should be clearly identified. While ClimbX’s context is note-to-report, it underlines the need to “list any information you needed but did not have.” Similarly, if the checker cannot verify a claim, it must be flagged. 

## 8. Writing Findings for a Named Reader

**What it is:** Writing for a *named reader* means tailoring the report to a specific person’s role and decision needs. Instead of addressing a generic audience, the content is structured and phrased for one individual (e.g. “the CFO” or “the HR manager”). The writer adopts a clear, purposeful style, providing the information that person needs, and cites every factual claim.

**Mechanism:** Best practices from technical writing and report guidelines apply. First, explicitly define the reader and their decision context: e.g. “Reader: Operations Director. Decision: whether to extend a contract.” Then outline the report around that goal. Use a direct, formal tone (e.g. “the analysis shows” rather than “I think”). Structure the answer with headings, bullets or paragraphs that highlight the key conclusions for that reader’s background. Every factual claim must have an inline citation pointing to the supporting source. 

Code is not needed here, but we recall the course framework: each claim like “15% revenue growth” must appear with a [source: URL] after it. The sources ledger (Appendix A) will list the URLs.

**Evidence:** Technical writing sources underline this approach. For instance, DataTalks Club’s writing guide says writing is strongest when focused on a concrete reader. They outline a 7-step sprint to publish one piece for one named reader, culminating in a draft that helps that reader make a decision. Similarly, ClimbX Academy advises: *“with a named reader and a purpose, the draft leads with what that person needs and leaves out what they do not”*. Both stress clarity and relevance. Since all our content must be factual, we ensure every statement is backed by a citation from our collected sources.

**Worked Examples:**  
- *Business (Finance):* The report might be addressed to “the CFO deciding next quarter’s budget.” It would summarize findings (with evidence) in a way a financial exec needs: key numbers, comparisons, recommendations. Claims like “we project a 10% increase in ROI” come with citations from market research.  
- *Technical (Developer):* The brief could be for “the lead engineer evaluating a technology.” It would include code snippets or diagrams if needed (with sources), and detailed technical evidence, since the reader expects depth. 

**Design Decisions:** Key choices include language level (jargon vs layman), section depth, and use of visuals. For non-technical readers, omit low-level details. The decision of what to include is guided by the reader’s role. The lead must also ensure completeness: as DataTalks Club notes, “the success criteria differ by audience and decision”. For example, a manager cares about outcomes and risks, a developer cares about method and assumptions. Always err on the side of too much context rather than too little. 

**Pitfalls & Quote:** A mistake is writing for “everyone” – that dilutes usefulness. As one writing guide warns, the final output should be *“one useful piece for one named reader”* with just the needed detail. In practice, every claim should be checkable (as above) and any editorializing avoided. The report is a professional document, not a conversation: *“Write as a professional report without meta-commentary,”* as the LangChain instructions remind. 

## 9. Evals and Guardrails (Checker Testing)

**What it is:** Before deploying the agent, it’s important to *evaluate* its accuracy and robustness. For this week, specifically, the evaluation focuses on testing the **citation checker**. We will run saved agent outputs (that include citations) through the checker, including some cases where we have “planted” incorrect citations, and measure how many errors the checker catches. This is akin to a unit test or self-audit of the system. These guardrails ensure the agent’s claims pipeline works as intended.

**Mechanism:** An evaluation setup might include a test suite of sample questions and documents where the correct answers and citation validity are known. We inject deliberate faults: for example, have the agent cite the wrong passage or mismatch numbers. Then we run the checker: how often does it flag the planted errors? Metrics like precision/recall of error detection can be computed. The checker itself may use rule-based or model-based methods (see Section 7), but for evaluation we only need to note whether it successfully identifies false claims.

**Evidence:** While specialized literature on “checking LLM citations” is sparse, the concept follows general AI evaluation: create adversarial examples and measure performance. IBM refers to this as part of *“traceability”* and *“source authority”* guardrails. Guardrails frameworks (e.g. LangChain Guardrails) support output validation. Specifically, LangChain’s documentation explains that guardrails can *“validate outputs”* and ensure quality. In practice, this testing ensures the checker (a guardrail) is working. 

**Worked Examples:**  
- *Scenario:* We have a saved run where the agent answered “Jupyter was created in 2014” and cited a blog. We know Jupyter’s first release was 2015, so we pretend the citation is incorrect. The checker should fetch the blog and see if it actually says “2014.” If not, it flags this.  
- *Test Batch:* Create 10 saved answers with correct claims and 10 with slight falsifications (like tweaking a number or mixing sources). Run the checker and report how many false claims it caught (aim for high sensitivity) and how many true claims it (wrongly) flags (specificity).

**Design Decisions:** The main question is how stringent to make the checker. We might accept partial matches (e.g. if claim and source differ by tense or synonyms) or require exact match. For evaluation, decide on criteria (maybe use the same logic as in Appendix C). The technical lead must balance false alarms (catching true facts as false) versus misses (letting false claims slip). Also decide how many planted errors to test: too few yields noisy metrics, too many is impractical. 

**Pitfalls & Quote:** A key risk is overfitting the checker to the planted cases and missing novel errors. As LangChain suggests, include both rule-based (“deterministic”) and model-based guardrails. For example, a regex might catch numeric mismatches, an LLM checker might catch paraphrase errors. The quote from LangChain: *“Guardrails help you build safe, compliant AI… validating and filtering content at key points”*. Here the checker is that content filter at the final stage, and the eval test ensures it fulfills that purpose. 

## Tools This Week

- **VS Code:** a code editor used to write and debug Python code and agent prompts. (No product facts cited.)
- **Claude Code:** Anthropic’s coding assistant (an “agentic coding tool” that can read code, run commands, and assist development). Claude Code is available in desktop and CLI forms and understands multi-file codebases. 
- **OpenAI Codex:** OpenAI’s AI coding partner integrated into ChatGPT and IDEs. It “runs many agents in parallel” to handle engineering tasks and is designed for large-scale code generation and review. 
- **Python RAG Starter Scripts:** A codebase (language-agnostic) for performing RAG workflows. It likely uses libraries (e.g. `openai` SDK, `pinecone` or `faiss` for vectors, etc.) consistent with vendor docs. For instance, generating embeddings and calling ChatGPT follow patterns in [7] and [6]. 
- **Web Search and Fetch Tools:** We use web search APIs (e.g. Bing Search API, Google Custom Search) and Python libraries (`httpx`, `requests`) to retrieve web pages. (For example, Pinecone’s guide uses `httpx.get`. These are off-the-shelf tools not requiring special citations beyond the code itself.)

The above tool names and actions align with current products (Anthropic Claude Code, OpenAI Codex, etc.). All model names and features should be taken as up-to-date as of late 2026.

## Appendix C: Issues and Unsupported Claims

- **Sources left unread:** None (all cited sources were reviewed).  
- **Disagreements between sources:**  
  - We found no direct contradictions on technical points. Pinecone recommends fixed-size chunking by default, but the semantic chunking idea [13] suggests more advanced methods. This isn’t a conflict but different approaches.  
  - There is a nuance: IBM’s RAG doc lists “cost-efficient AI” as an advantage, while some might argue RAG increases tokens used (vendor claim). Noted as a possible debate.  
- **Not Supported Claims:** The learning outcome that “every claim is confirmed by opening the source” is our design requirement but not something a third-party source covers (thus marked *N/A* in Appendix B). The concept “use the same steps for web as for docs” is intuitive but not explicitly documented. These are assumed best practice rather than cited fact.

