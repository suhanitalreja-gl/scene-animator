# Segment 3: Where to Cut

Module: Research and Reporting Agents (Week 2). This file is for this segment's worker alone, and everything the segment needs is in it. The module-level plan is `../segment-plan.md`; do not read it for this segment.

Previous segment: Your Own Documents. It closes on an observation (when the agent cannot say which passage it used, retrieval missed) and hands off: the first decision in the pipeline is where to cut the documents.
Next segment: Search by Meaning. It opens on a support ticket, "app won't let me in", which finds nothing because the right article is titled "Authentication failures".
Refer to other segments by content or title, never by number.

Audience: functional professionals, developers and analysts, technical leads (see the profile). Plain idea first, then mechanism, then cost and who decides.

Running example kept across the module: the HR team's handbook agent. Introduce it as a case to picture.

## Learning outcomes this segment serves

| LO | After this module, a learner can |
|---|---|
| 2 | Choose a chunking approach for a document set and show how it changes what the agent retrieves. |

Status: Supported (claude audit); supported in the text of gemini and chatgpt.

## Topic and coverage

| Topic (inputs' wording) | Subtopics | This segment's scenes |
|---|---|---|
| 3. Chunking: chunk size and overlap; splitting by document structure | chunk size and overlap; splitting by document structure | 3 (size and overlap), 4 and 5 (structure), 6 (measuring the choice), 7 (paid context against free headings) |

## Terms this segment defines

chunk, chunk size, overlap (scene 3, in that order). "Token" is glossed in passing as "a word-piece, roughly three quarters of a word".

## The experience it opens on

The handbook's leave-allowance table is cut every 200 tokens. One piece holds the heading "Part-time staff", and the next holds the numbers. Asked about part-timers, the agent retrieves the numbers and cannot tell whose they are. This adapts claude's "expense-policy PDFs split by numbered section" case to the running HR example; the expense domain is kept out because it belongs to the deferred work.

## The segment

- **LOs:** 2.
- **Topic:** 3, all subtopics.
- **Job:** define chunks, size and overlap; compare fixed, recursive and structure-based cuts; show heading-led chunking in code; show that the choice has to be measured; set the paid fix against the free one.
- **Opens on:** the table cut from its heading.
- **Closes on:** a small tip (read ten retrieved chunks with your own eyes before tuning any number), then the hand-off: once the pieces exist, the agent still has to find the right one when the question uses different words.
- **Folded in:** semantic and LLM-chosen chunk boundaries get one sentence in scene 4 (Chroma: they did not win on every metric). Excessive overlap crowding the top results gets one sentence in scene 3. The table-heavy financial filings case from gemini is not used.
- **Running example:** the HR handbook agent; scene 4 adds a support-articles case; scene 6 a data case.

| Scene | Beat | Content signal | Kind | The one visual idea: what moves, what the learner sees | Labels | Narration draws from (brief, first words of passage) | Provenance |
|---|---|---|---|---|---|---|---|
| 1 | experience | a table cut from its heading | `cover` | A handbook page with the heading "Part-time staff" above a small leave table. A dotted cut line slices between them at a fixed length. The agent's retrieval arrow picks up only the lower piece, numbers without a heading, and a question mark appears over it. | Leave table; Fixed cut; Whose numbers? | claude "Finance: expense-policy PDFs split by numbered section" (adapted); gemini "make each card too small and a number loses the heading" | two briefs |
| 2 | agenda | segment agenda | `agenda` (4) | Numbered chips appear as each item is spoken; the definitions item shows its terms as pills. | Define chunk, chunk size and overlap; Compare fixed, recursive and heading cuts; Measure how the cut changes retrieval; Weigh paid context against free headings | this plan | none |
| 3 | teaching | terms defined | `definition` (three small terms) | A long document becomes a stack of cards; that is a **chunk**. A ruler beside one card measures its length in tokens; that is **chunk size**. Two neighbouring cards slide together until one sentence sits on both; that is **overlap**. | Chunk; Chunk size; Overlap; Shared sentence | claude "Chunking cuts long documents into smaller passages"; gemini "chunking works like breaking a binder into index cards"; chatgpt "If chunks are too big, embeddings can truncate" | three briefs |
| 4 | mechanism | three ways to cut | `process` (3 steps) | One support article (Symptom, Cause, Fix) is cut three ways in turn. Fixed windows cut mid-way, separating the symptom from the fix. Recursive cuts fall at paragraph breaks. Heading cuts keep each heading with its text. A green tick appears when the fix stays with its symptom. | Fixed size; Recursive; By heading; Fix stays attached | claude "A fixed-size splitter counts tokens. A recursive splitter tries paragraph breaks"; gemini "In an illustrative support workflow, a software team indexes troubleshooting articles"; chatgpt "Structural splitting: Break at natural boundaries" | three briefs |
| 5 | mechanism | heading-led chunking in code | `excerpt` (11 lines) | A panel holds the heading chunker. Callouts fade in one group at a time: the split at `#` headings; the heading put in front of every piece; `step = max_words - overlap`, which makes neighbours share 40 words. The narration adds that one managed service defaults to 800-token chunks with 400 overlapping. | Split at headings; Heading on every piece; Overlap step | gemini "The minimal Python excerpt below implements heading-led Markdown chunking"; claude "In OpenAI vector stores, the default 'auto' strategy currently uses 800-token chunks" | gemini for the code; claude for the default. MONITOR (OpenAI default) |
| 6 | mechanism | the cut has to be measured | `number` | "Up to 9%" counts up, labelled "change in recall from the chunking choice alone". Beside it, a case to picture builds: an engineer indexes the same API docs twice, at fixed 400-token chunks and at headings, and runs the same thirty questions through both. Two short result bars show different passages returned. | Up to 9%; Same questions; Two indexes; No single best size | claude "Chroma's technical report (Smith and Troynikov, 3 July 2024)"; claude "an engineer indexes API docs twice"; gemini "A 2025 chemistry RAG study ran a 25-configuration grid search" | claude for 9%; two briefs that no universal size exists. MONITOR |
| 7 | click | paid context against free headings | `comparison` | The chunk "The company's revenue grew by 3%" appears with no company and no quarter. On one card, a model writes a sentence of context onto every chunk, and a coin counter ticks ("$1.02 per million tokens, 2024"). On the other, the section heading is copied on for free. Then a 2026 result lights both cards about equal once a good retriever and reranker are in place. | Model-written context; Heading copied on; About the same | claude "Anthropic's example chunk 'The company's revenue grew by 3%'"; gemini "Anthropic's Contextual Retrieval work (September 2024)"; gemini "A 2026 study comparing header-led chunking"; claude "Kuehlkamp, Moreira and Rund (University of Notre Dame)" | contradicted: Anthropic's own 35 to 49% fewer failures against independent "marginal gains" (side taken: name both parties; try the free heading first). MONITOR |
| 8 | summary, landing (beat) | recap | `summary` (4) | The points build one per line, then all stay lit. The small handbook page with its heading (the running anchor) sits beside the list. | A chunk must make sense alone; Overlap keeps split sentences whole; Cut at headings where they exist; Measure before you trust a size | scenes 3 to 7 | none |

MONITOR flags:

- Scene 5: OpenAI's default of 800 tokens with 400 overlap, and its static range of 100 to 4096.
- Scene 6: Chroma's "up to 9%" recall difference (July 2024).
- Scene 7: the $1.02 per million document tokens figure (2024 prices). Anthropic's 35 to 49% fewer failures come from its own internal benchmark, and the independent Notre Dame result is "marginal gains". The caption carries the dispute.

Pronunciations:

- Chroma (KROH mah).
- Kuehlkamp (KEEL kamp), if named; Notre Dame (NOH truh DAME).
- Markdown (an ordinary word); Anthropic (an THROP ik); OpenAI (open A I).
- Numbers: "eight hundred tokens", "one dollar and two cents per million tokens".

## Deferred: no scene, no narration

- Hands-on exercises: 1. Policy Q&A Agent over Internal Documents; 2. Market Signal Research Agent.
- Take-home: 1. Supplier Risk Research Agent.
- MLS Case Studies: 1. Competitor Pricing Brief with a Claim Checker.

Scene 6's engineer is a case to picture from a brief, and is never presented as the learner's exercise. No expense, travel or procurement policy example appears. The words "hands-on" never appear.
