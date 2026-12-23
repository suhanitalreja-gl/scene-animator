# Segment 5: Best Passages First

Module: Research and Reporting Agents (Week 2). This file is for this segment's worker alone, and everything the segment needs is in it. The module-level plan is `../segment-plan.md`; do not read it for this segment.

Previous segment: Search by Meaning. It closes on a tip (keep one exact-code question in every test set) and hands off: the right passage is now somewhere in the top fifty, and putting it first is the next job.
Next segment: Scoping the Web. It opens on the Head of People's question, whether a new parental-leave minimum announced last month changes the handbook, which no internal document can answer. An unscoped web search returns an old blog, a law-firm summary and a forum post.
Refer to other segments by content or title, never by number.

Audience: functional professionals, developers and analysts, technical leads (see the profile). Plain idea first, then mechanism, then cost and who decides.

Running example kept across the module: the HR team's handbook agent. It appears in scene 4 as the anchor; this segment's opening case is a sales one. Introduce cases to picture as such.

## Learning outcomes this segment serves

| LO | After this module, a learner can |
|---|---|
| 3 | Explain what embeddings and reranking add, and check whether retrieval returned the right passages. |

Status: Supported (claude audit); supported in the text of gemini and chatgpt. This segment carries reranking and the check ("whether retrieval returned the right passages").

## Topic and coverage

| Topic (inputs' wording) | Subtopics | This segment's scenes |
|---|---|---|
| 5. Reranking: putting the most relevant passages first | putting the most relevant passages first; checking retrieval (from LO3) | 3 to 5 (reranking), 6 (checking retrieval at five), 7 (candidate depth and cost), 8 (when a reranker hurts or cannot help) |

## Terms this segment defines

reranker, cross-encoder (scene 3). Then recall at five (scene 6, after its example): "did the right passage appear in the top five?".

## The experience it opens on

Picture a sales rep who asks "What discount did we give Acme at the last renewal?". Search returns 40 CRM notes. The renewal note sits twenty-third, below early prospecting notes that mention Acme more often.

## The segment

- **LOs:** 3.
- **Topic:** 5, plus the "check" half of LO3.
- **Job:** define the reranker as a second reader, build the two-stage funnel, show the code, show how to check retrieval, set candidate depth against cost, and show when a reranker hurts.
- **Opens on:** the right note at number twenty-three.
- **Closes on:** a small tip (widen the first search before buying a bigger reranker), then the hand-off: our own documents only hold part of the answer, and the rest is on the web.
- **Folded in:** hosted against open-source cross-encoders (data stays in-house) gets one sentence in scene 7. Passage order: Liu et al. found models do best with relevant text at the start or end, so best-first ordering is cheap insurance; one sentence in scene 4. Chroma's opposite finding goes to the caption, not to speech. Upgrading a reranker needs no re-indexing: one sentence in scene 7.
- **Running example:** the HR handbook agent appears in scene 4 as the anchor; the sales case opens; scene 6 uses a data case.

| Scene | Beat | Content signal | Kind | The one visual idea: what moves, what the learner sees | Labels | Narration draws from (brief, first words of passage) | Provenance |
|---|---|---|---|---|---|---|---|
| 1 | experience | the right note at twenty-three | `cover` | A list of forty note cards scrolls up. The renewal note is highlighted far down at position 23, while prospecting notes crowd the top three. A small counter reads "23 of 40". | Renewal question; 40 notes; Number 23 | claude "Sales: a rep asks 'What discount did we give Acme last renewal?'" | one brief (illustrative) |
| 2 | agenda | segment agenda | `agenda` (5) | Numbered chips appear as each item is spoken; the definitions item shows its terms as pills. | Define reranker and cross-encoder; Follow candidates from wide search to top five; Check retrieval with recall at five; Set candidate depth against cost; Find where a reranker makes things worse | this plan | none |
| 3 | teaching | terms defined | `definition` (two terms) | The fast search grabs fifty folders off an archive shelf in one sweep. A reader figure then takes the question and one folder together, reads both, and writes a score on the folder, then the next. That reader is the **reranker**. A small inset shows why it is better: the question and passage enter one box together (a **cross-encoder**), where the embedding model had squeezed each into numbers separately. | Reranker; Cross-encoder; Read together; Score each | claude "First-stage search is fast but rough. A reranker is a second, slower model"; gemini "first-stage retrieval is like grabbing 50 potentially relevant folders"; gemini "Mechanically, most production rerankers are cross-encoders"; chatgpt "Reranking means using a second-pass model" | three briefs |
| 4 | mechanism | two-stage funnel | `process` (3 steps) | A funnel: 150 candidates pour in from hybrid search; the reranker scores each; 20 drop out the narrow end, best first, into the bot's prompt. The handbook anchor sits at the top of the 20. Then a counter: Anthropic's retrieval failures drop from 5.7% to 1.9% when the reranker is added. | Top 150; Rerank; Top 20; 5.7% to 1.9% | claude "The code retrieves a wide candidate set (Anthropic used the top 150)"; claude "Adding a Cohere reranker to contextual embeddings and contextual BM25 cut top-20 retrieval failures by 67%"; gemini "Placing the strongest passages first also directly mitigates the Lost in the Middle degradation" | claude for the figures (Anthropic's own test); two briefs for the funnel. MONITOR |
| 5 | mechanism | reranking in code | `excerpt` (13 lines) | A panel holds the Cohere rerank call with the yearly-plan question. Callouts fade in one group at a time: the three candidates from stage one; `model="rerank-v5.0-pro"`; `top_n=2`; the printed index and score, which point back to the original list. The yearly-plan clause rises to the top. | Candidates in; Reranker model; Keep two; Index maps back | gemini "The minimal Python excerpt below follows Cohere's Rerank API v2"; gemini "In an illustrative support workflow, a customer asks 'Do I lose access immediately'"; claude "`co.rerank` sends the query and candidates to Cohere" | two briefs. MONITOR (model name, `relevant_spans`) |
| 6 | mechanism | checking retrieval | `number` | A case to picture: an engineer keeps a labelled set of questions, each with its right passage marked. A ring fills to show recall at five before reranking, then fills further after. The term **recall at five** appears on the ring once the example is visible. A second line notes a 2026 financial benchmark: +12.1 points recall at five from adding a reranker. | Labelled questions; Recall at five; Before; After | claude "Data/engineering: an engineer logs recall@5 before and after reranking"; gemini "evaluates stage-1 retrieval directly with Recall@k"; gemini "adding Cohere Rerank v4.0 Pro atop hybrid retrieval produced the single biggest jump" | claude for the method; gemini for the figure. MONITOR |
| 7 | decision | candidate depth is the bill | `comparison` | Two cards face each other: "100 candidates" and "50 candidates". A cost bar under each shows a monthly reranking bill for half a million questions: $1,075 against $537.50. A small recall curve beside them flattens past fifty. The lead's rule appears: cut where the curve flattens. | 100 candidates; 50 candidates; Monthly cost; Where recall flattens | gemini "A technical lead must treat candidate depth N as the dominant variable cost knob"; gemini "Leads should therefore measure first-stage Recall@N"; claude "Anthropic notes reranking 'inevitably adds a small amount of latency'" | gemini (third-party cost model); claude for latency. MONITOR |
| 8 | click | when a reranker makes things worse | `comparison` | One card: a strong embedder scores 0.72; a tiny reranker added on top drops it to 0.64, with a red down-arrow. Other card: a passage the first search never returned is greyed out, and the reranker's arrow cannot reach it. The quote appears as a caption with its speaker: Said Bouig, a search practitioner: "If they aren't there, reranking will only make a wrong answer arrive slower." | Strong embedder; Small reranker; 0.72 to 0.64; Never retrieved | gemini "Conversely, a 2024 multi-stage study proved that reranker size must match"; gemini "As search practitioner Said Bouig summarizes"; claude "A reranker cannot recover a passage the first stage never retrieved" | gemini for the figure and quote; three briefs for "cannot recover". MONITOR |
| 9 | summary, landing (beat) | recap | `summary` (5) | The points build one per line, then all stay lit. A small funnel (the running anchor) sits beside the list. | A reranker reads question and passage together; Search wide, then keep the best few; Recall at five checks retrieval; Candidate depth sets the cost; A reranker cannot find what search missed | scenes 3 to 8 | none |

MONITOR flags:

- Scene 4: Anthropic's 67% fewer top-20 failures (5.7% to 1.9%), from an internal benchmark.
- Scene 5: `rerank-v5.0-pro`, `top_n` and `relevant_spans`.
- Scene 6: Rerank v4.0 Pro +12.1 points Recall@5 (2026 benchmark).
- Scene 7: the third-party cost model, December 2026: $1,075 of $1,085.28 a month at 100 candidates, $537.50 at 50, for 500,000 queries a month.
- Scene 8: NDCG@10 0.7173 to 0.6355 (2024 study). The caption can also carry the position dispute: Liu et al. against Chroma.

Pronunciations:

- Cohere (koh HEER); Acme (AK mee).
- Said Bouig (sah EED boo EEG).
- MiniLM (mini L M); NDCG: say "ranking quality" instead.
- Numbers: "one thousand and seventy-five dollars a month", "five hundred and thirty-seven dollars fifty".

## Deferred: no scene, no narration

- Hands-on exercises: 1. Policy Q&A Agent over Internal Documents; 2. Market Signal Research Agent.
- Take-home: 1. Supplier Risk Research Agent.
- MLS Case Studies: 1. Competitor Pricing Brief with a Claim Checker.

Scene 6's engineer is a case to picture, never the learner's exercise. The words "hands-on" never appear.
