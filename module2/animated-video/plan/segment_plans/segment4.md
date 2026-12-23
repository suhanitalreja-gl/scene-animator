# Segment 4: Search by Meaning

Module: Research and Reporting Agents (Week 2). This file is for this segment's worker alone, and everything the segment needs is in it. The module-level plan is `../segment-plan.md`; do not read it for this segment.

Previous segment: Where to Cut. It closes on a tip (read ten retrieved chunks yourself before tuning any number) and hands off: once the pieces exist, the agent still has to find the right one when the question uses different words.
Next segment: Best Passages First. It opens on a sales rep's question whose answer sits twenty-third in a list of forty returned notes.
Refer to other segments by content or title, never by number.

Audience: functional professionals, developers and analysts, technical leads (see the profile). Plain idea first, then mechanism, then cost and who decides.

Running example kept across the module: the HR team's handbook agent. In this segment a staff member asks "When do I get paid for unused leave when I leave?", and the right clause is titled "Final settlement". That pairing is the worker's to adapt, in the spirit of claude's "When do I get my money back?" and "Refund timelines". Introduce it as a case to picture.

## Learning outcomes this segment serves

| LO | After this module, a learner can |
|---|---|
| 3 | Explain what embeddings and reranking add, and check whether retrieval returned the right passages. |

Status: Supported (claude audit); supported in the text of gemini and chatgpt. This segment covers the embeddings half; Best Passages First covers reranking and the check.

## Topic and coverage

| Topic (inputs' wording) | Subtopics | This segment's scenes |
|---|---|---|
| 4. Embeddings and vector search: finding passages by meaning, not keywords | embeddings; vector search; finding passages by meaning, not keywords | 3 (embedding, vector search), 4 and 5 (by meaning), 6 and 7 (keywords still matter; hybrid search) |

The topic's own phrase "by meaning, not keywords" is partly supported. The segment teaches it and then qualifies it, as "by meaning, plus keywords" (reconciliation sections 4 and 6). Narration states the finding plainly and never says the topic's wording was wrong.

## Terms this segment defines

embedding, vector search (scene 3). Then, after their examples: BM25, said as "a keyword ranking called B M twenty-five" (scene 6), and hybrid search (scene 7).

## The experience it opens on

A support ticket says "app won't let me in". A keyword search through the help articles, like Ctrl+F, finds nothing, because the right article is titled "Authentication failures" and shares no word with the ticket.

## The segment

- **LOs:** 3.
- **Topic:** 4, all subtopics.
- **Job:** define embeddings and vector search, follow a question from text to nearest passages, show the code, then show where meaning fails and why keywords come back.
- **Opens on:** the ticket that keyword search cannot match.
- **Closes on:** a small tip (keep one exact-code question in every test set; it is the one that embeddings miss), then the hand-off: the right passage is now somewhere in the top fifty, and putting it first is the next job.
- **Folded in:** embedding-model choice (Gemini and Voyage were most effective in Anthropic's tests; mixing models breaks search) goes into scene 4's narration. Embedding cost (under 1% of variable retrieval spend, per a third-party model) gets one sentence in scene 7. The equal-weight fusion failure on Russian QA gets one sentence in scene 7 ("measure on our own questions").
- **Running example:** the HR handbook agent; scene 1 uses a support case, scene 6 a data case.

| Scene | Beat | Content signal | Kind | The one visual idea: what moves, what the learner sees | Labels | Narration draws from (brief, first words of passage) | Provenance |
|---|---|---|---|---|---|---|---|
| 1 | experience | no shared words, no match | `cover` | The ticket "app won't let me in" goes into a search box. A highlighter sweeps a shelf of help articles and finds nothing. The right article, "Authentication failures", sits untouched. | Support ticket; Keyword search; No match | claude "Support: a ticket saying 'app won't let me in'"; gemini "keyword search behaves like Ctrl+F" | two briefs |
| 2 | agenda | segment agenda | `agenda` (4) | Numbered chips appear as each item is spoken; the definitions item shows its terms as pills. | Define embedding and vector search; Follow a question to its nearest passages; Test meaning search on an exact code; Combine meaning and keywords | this plan | none |
| 3 | teaching | terms defined | `definition` (two terms) | A small 2D map appears. "Refund timelines" and "Final settlement" land near each other, and "Parking passes" lands far away. Each text drops a short row of numbers as it lands; that row is an **embedding**. Then the question lands, and a circle widens around it to catch its nearest neighbours; that is **vector search**. | Embedding; Vector search; Close means similar | claude "An embedding is a list of numbers that represents a text's meaning"; chatgpt "An embedding is a high-dimensional numeric representation"; gemini "An embedding is a numeric vector" | three briefs |
| 4 | mechanism | question to nearest passages | `process` (4 steps) | A dotted path: the chunks pass through an embedding model once, ahead of time, and settle on the map. At question time the question passes through the same model and lands. A similarity score is drawn as a line to each neighbour. The top five lines glow and those chunks go to the bot. A red cross shows a second, different model breaking the map. | Embed chunks once; Embed the question; Closest five; Same model both times | claude "An embedding model, separate from the chat model"; gemini "Mechanically, vector search relies on a bi-encoder architecture"; claude "Using different models for ingestion and query breaks search entirely" | three briefs |
| 5 | mechanism | the same thing in code | `excerpt` (12 lines) | A panel holds the Gemini embeddings example. Callouts fade in one group at a time: documents embedded as RETRIEVAL_DOCUMENT; the question as RETRIEVAL_QUERY; the cosine line; the sorted result with the refund passage first. | Documents as documents; Question as query; Similarity; Ranked passages | claude "Code excerpt (Gemini embeddings with task types)" | claude. MONITOR (model names and task_type) |
| 6 | mechanism | where meaning fails | `comparison` | A case to picture: an analyst searches "error TS-999". The meaning card returns three generic error pages, each loosely close. The keyword card returns the exact TS-999 page, because the rare code matches word for word. The term BM25 appears on the keyword card once the example is visible. | Meaning search; Keyword search; Exact code; BM25 | claude "Data/engineering: an analyst finds that the query 'error TS-999'"; claude "'While embedding models excel at capturing semantic relationships, they can miss crucial exact matches'"; gemini "Because vector embeddings can blur exact identifiers" | two briefs |
| 7 | click | keywords win more often than expected; hybrid wins most | `number` | On a 2026 benchmark of financial documents, a bar for BM25 rises above the bar for a leading embedding model. Then a third bar, both merged, rises above both, labelled "+8.1 points, right passage in top five". The term **hybrid search** appears on the third bar. | Keywords; Meaning; Hybrid search; +8.1 points | gemini "Even with modern commercial models, a 2026 benchmark of ten retrieval methods"; claude "Anthropic found embeddings plus BM25 (a keyword ranking function) better"; gemini "Teams must therefore benchmark BM25, dense, and hybrid on their own labeled queries" | gemini for the benchmark; claude for Anthropic's finding (two briefs on hybrid). MONITOR |
| 8 | summary, landing (beat) | recap | `summary` (4) | The points build one per line, then all stay lit. The small 2D map with one glowing point (the running anchor) sits beside the list. | Embeddings place similar text close; One model for chunks and questions; Exact codes need keyword search; Hybrid search beat both alone | scenes 3 to 7 | none |

MONITOR flags:

- Scene 5: `gemini-embedding-001` and its task types; `gemini-embedding-2` rejects `task_type`.
- Scene 7: the 2026 financial benchmark figures (BM25 against text-embedding-3-large; hybrid +8.1 points Recall@5 on TAT-DQA). Also Anthropic's 2024 contextual-retrieval benchmark, if a figure is spoken.

Pronunciations:

- BM25: B M twenty-five (pronounce map: `BM25: B M twenty-five`).
- Gemini (JEM in eye); cosine (KOH sine); Voyage (an ordinary word).
- TS-999: T S nine nine nine.
- OpenAI (open A I).

## Deferred: no scene, no narration

- Hands-on exercises: 1. Policy Q&A Agent over Internal Documents; 2. Market Signal Research Agent.
- Take-home: 1. Supplier Risk Research Agent.
- MLS Case Studies: 1. Competitor Pricing Brief with a Claim Checker.

The words "hands-on" never appear.
