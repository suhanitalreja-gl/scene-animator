# Segment 2: Your Own Documents

Module: Research and Reporting Agents (Week 2). This file is for this segment's worker alone, and everything the segment needs is in it. The module-level plan is `../segment-plan.md`; do not read it for this segment.

Previous segment: The Research Loop. It closes on a tip (give the agent a tool budget before giving it a second agent) and hands off: the cheapest way to give the loop our own documents comes next.
Next segment: Where to Cut. It opens on the handbook's leave-allowance table cut away from its "Part-time staff" heading, so the agent retrieves numbers without knowing whose they are.
Refer to other segments by content or title, never by number.

Audience: functional professionals, developers and analysts, technical leads (see the profile). The idea comes in plain words first, then the mechanism, then what it costs and who decides.

Running example kept across the module: an HR team's agent that answers staff questions from the employee handbook ("Can a part-timer carry over unused leave?"). Introduce it as a case to picture.

## Learning outcomes this segment serves

| LO | After this module, a learner can |
|---|---|
| 1 | Build a research agent that answers questions from a set of their own documents using retrieval-augmented generation (RAG). |

Status: Supported (claude audit); supported in the text of gemini and chatgpt.

## Topic and coverage

| Topic (inputs' wording) | Subtopics | This segment's scenes |
|---|---|---|
| 2. Retrieval-augmented generation (RAG), explained simply: why an agent needs your own documents | why an agent needs your own documents; RAG explained simply | 1 and 3 (why), 4 and 5 (RAG simply), 6 and 7 (when to skip it; what it does not fix) |

## Terms this segment defines

retrieval-augmented generation (RAG), index (scene 3). Spell out "retrieval-augmented generation" on first use; after that, say "rag" as a word.

## The experience it opens on

The HR agent from the previous segment is asked "Can a part-timer carry over unused leave?". It answers with a carry-over rule that sounds standard and is wrong for this company, because the model was trained on the public web and has never seen this handbook. Gemini's parallel case can be used: a German bereavement-leave question answered with US defaults.

## The segment

- **LOs:** 1.
- **Topic:** 2, all subtopics.
- **Job:** define RAG, build it in three stages, show retrieved passages passed in as citable sources, decide when to skip retrieval, and show what retrieval does not fix.
- **Opens on:** the confident wrong leave answer.
- **Closes on:** a small observation (when the agent answers well, ask which passage it used; when it cannot say, retrieval missed), then the hand-off: the first decision in the pipeline is where to cut the documents.
- **Folded in:** OpenAI's managed file search ("automatically parses, chunks, embeds and stores") goes into scene 6's narration as the middle option. The 2024 long-context study by Li and colleagues and the 2025 clinical study are left out (one brief, not needed).
- **Running example:** the HR handbook agent.

| Scene | Beat | Content signal | Kind | The one visual idea: what moves, what the learner sees | Labels | Narration draws from (brief, first words of passage) | Provenance |
|---|---|---|---|---|---|---|---|
| 1 | experience | the model never saw our handbook | `cover` | The leave question goes to the bot, which draws on a large grey "public web" cloud and returns a fluent answer. A handbook document stands off to one side, closed, with a dotted line that never connects. | Leave question; Public web; Our handbook | claude "Your agent needs your documents because the model was never trained"; gemini "Without RAG, a model can draw only on its parametric memory"; gemini "In an illustrative HR workflow, a global people-ops assistant" | three briefs |
| 2 | agenda | segment agenda | `agenda` (5) | Numbered chips appear as each item is spoken; the definitions item shows its terms as pills. | Define retrieval-augmented generation and the index; Build it: index, retrieve, answer; Pass passages in as citable sources; Decide when to skip retrieval; Test whether retrieval stops invention | this plan | none |
| 3 | teaching | terms defined | `definition` | Two stores appear: a sealed box inside the bot labelled "model memory", frozen at its training date, and a shelf of the company's documents. The leave clause lifts off the shelf, travels into the question just before the bot answers, and the answer gains a source tag. The term **RAG** appears, then **index** under the shelf. | Model memory; Our documents; RAG; Index | claude "RAG means the system first looks up relevant passages"; claude "Lewis et al. (2020) coined the term"; chatgpt "What it is: Retrieval-Augmented Generation" | three briefs |
| 4 | mechanism | three stages | `process` (3 steps) | A dotted path runs through three stations. **Index**: handbook pages are cut, turned to small numbered tiles and stored, once, ahead of time. **Retrieve**: at question time, the five closest tiles light. **Answer**: those tiles join the question and the bot answers from them. A clock icon marks "ahead of time" against "at question time". | Index, once; Retrieve, per question; Answer from passages; Top five | gemini "Mechanically, a standard RAG pipeline divides work into three distinct stages"; claude "In today's practice the code splits documents into chunks"; chatgpt "The RAG pipeline typically works as follows" | three briefs |
| 5 | mechanism | passages as citable sources, in code | `excerpt` (12 lines) | A panel holds the search_result call. Callouts fade in one group at a time: `source` and `title` (where the passage came from); `"citations": {"enabled": True}` (off unless asked for); the question; the printed answer with its citation pointing back. | Where it came from; Citations on; The question; Answer and pointer | claude "Code excerpt (pass your retrieved chunks as citable search results"; gemini "The minimal Python excerpt below follows Anthropic's Search Results documentation" | two briefs. MONITOR (API shape) |
| 6 | decision | when to skip retrieval | `comparison` | Two cards face each other. "Whole handbook in the prompt" fills a long bar, and a cache marker cuts its price. "Retrieve passages" sends five tiles. Rows appear one per line: size limit, cost per question, keeping it current, what goes wrong. Data case: a data scientist's 300 experiment write-ups are too many for the prompt, so they get an index. | Whole set in prompt; Retrieve passages; About 500 pages; Cached input | claude "RAG is not always needed. Anthropic advises that a knowledge base under 200,000 tokens"; gemini "For a small, static document set queried repeatedly, prompt caching"; gemini "Nelson Liu and colleagues (Lost in the Middle"; claude "a data scientist indexes 300 internal experiment write-ups"; claude "Option B is managed RAG" | two briefs; contradiction on the 200K rule (side taken: Anthropic's 2024 guidance, with a caption that windows are now larger). MONITOR |
| 7 | click | retrieval does not stop invention | `number` | "17 to 33%" counts up, labelled "hallucination rate, legal tools built on retrieval". Then a retrieval arrow misses the shelf, and the bot answers anyway from its sealed memory box, with no warning. | 17 to 33%; Legal research tools; Retrieval missed; Answered anyway | gemini "In a preregistered Stanford study of commercial legal research tools"; claude "RAG fails silently when retrieval misses, and the model then answers from memory"; claude "A common misreading is 'RAG stops hallucination'" | figure from gemini only; the misreading from claude; chatgpt contradicts ("dramatically reduces") without a source. MONITOR |
| 8 | summary, landing (beat) | recap | `summary` (4) | The points build one per line, then all stay lit. The small handbook icon (the running anchor) sits beside the list. | The model never saw our documents; Index, retrieve, then answer; Small sets can skip retrieval; Retrieval can miss in silence | scenes 3 to 7 | none |

MONITOR flags:

- Scene 5: the `search_result` block format and `citations` default.
- Scene 6: Anthropic's "under 200,000 tokens, about 500 pages" guidance, from 2024 and predating 1M-token windows. Also the Sonnet 5.6 cache read at $0.10 against $2.00 uncached per million tokens, if spoken.
- Scene 7: Magesh et al. (Stanford, 2024), 17 to 33%.

Pronunciations:

- RAG: say "retrieval-augmented generation" on first use, then "rag" as a word (pronounce map: `RAG: rag`).
- Lewis (an ordinary name); Anthropic (an THROP ik); Claude Sonnet (klawd, "sonnet" as the ordinary word).
- Magesh (MAH gesh); NeurIPS (NUR ips), if used.
- JSON (JAY son).

## Deferred: no scene, no narration

- Hands-on exercises: 1. Policy Q&A Agent over Internal Documents; 2. Market Signal Research Agent.
- Take-home: 1. Supplier Risk Research Agent.
- MLS Case Studies: 1. Competitor Pricing Brief with a Claim Checker.

No finance expense or travel-policy example appears in this segment, because that is the first exercise's domain. The words "hands-on" never appear.
