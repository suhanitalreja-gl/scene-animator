# Segment 4: Finding the Right Passage

Module: Research and Reporting Agents. Written for the worker of this segment alone: everything the segment needs is in this file. The module-level plan is `../segment-plan.md`; do not read it for this segment.

Previous segment: Choosing Your Chunks. It closes on: Tip: read ten chunks from your own index before tuning anything. Hand-off: a good chunk still has to be found among thousands.
Next segment: Prompt, RAG or Web. It opens on: One team builds a search pipeline to question two contracts. Another pastes a thousand pages into a prompt and trusts the reply. Both chose before looking at the question.
Refer to other segments by content or title, never by number. In narration and on screen, say "video", never "segment".

## Learning outcomes this segment serves

| LO | After this module, a learner can |
|---|---|
| 4 | Explain what embeddings and reranking each add (finding passages by meaning, then putting the most relevant first), and check whether retrieval returned the right passages before judging the answer |

## Topic and coverage

Topic (inputs' wording): Embeddings, vector search and reranking: finding passages by meaning as well as keywords; putting the most relevant passages first; telling a retrieval failure from an answer failure

| Subtopic | Scenes |
|---|---|
| finding passages by meaning as well as keywords | 3, 4, 5, 6 |
| putting the most relevant passages first | 7, 8 |
| telling a retrieval failure from an answer failure | 9, 10 |

## Terms this segment defines

Embedding; vector search (reranking is defined in scene 7 and recall in scene 9, where each is first used).

## The experience it opens on

The right page is in the index, the agent answers fluently, and the answer is wrong. The team rewrites the prompt for a week, and the page never reached the model.

## The segment

- LOs: 4. Topic 4, all subtopics.
- Job: explain what each stage of search adds, and show how to tell whether the search or the answer is at fault.
- Closes on: Tip: when an answer is wrong, look at the passages first. Hand-off: some questions need no search at all.
- Folded in: cost and delay of the reranking call (one sentence in scene 7); limits of independent results on contextual embeddings (provenance only).
- Worked example (one per segment, `example` in the spec): A maintenance technician asks an agent why the press halts partway and shows fault F-217. The manuals call the behaviour an interrupted cycle. Search by meaning finds the pages on interrupted cycles, and keyword search finds the page that names F-217. On thirty test questions with the correct page marked, search by meaning alone puts the right page in the top five for nineteen; with keyword search and reranking added, twenty-six. That leaves four retrieval failures. Of the twenty-six, three answers are still wrong, and those are answer failures; twenty-three are right. Mirrors the retrieval and reranking step of the Policy Q&A Agent; the function, documents, questions and numbers all differ.
- The example is a case to consider, never a reported event. It appears only after the concept it illustrates, and never in the cover.
- Examples other segments use, not to be reused here: sales: forty target accounts and their finance chiefs; customer support: dishwasher warranty terms; HR: a benefits manual covering twelve offices; legal operations: 900 store leases; fleet operations: grants for van chargers; data platform: a warehouse upgrade decision; communications: an annual sustainability report.
- Reason for reusing one (`example_reuse`): none.
- Estimated length: 11 scenes, about 9.7 minutes.

Briefs: `research-brief-claude`, `research-brief-chatgpt`, `research-brief-gemini`, cited below by name and the first words of the passage.

| Scene | Beat | Content signal | Kind | The one visual idea: what moves, what the learner sees | Labels | Narration draws from | Provenance |
|---|---|---|---|---|---|---|---|
| 1 | problem | the page never arrived | `cover` | an answer card marked wrong; a person edits the prompt again and again while the right page sits unseen in the index | Wrong answer; Prompt; Right page; Never retrieved | claude "The main risk sits in retrieval misses"; gemini "showing engineers that rewriting the LLM" | all three |
| 2 | agenda | video agenda | `agenda` | numbered chips appear as each item is spoken; the definitions item shows its terms as pills | Define embedding and vector search; Pair meaning with exact words; Put the best passages first; Separate retrieval from answer failures | this plan | none |
| 3 | terms | embedding defined | `definition` | the term appears, then short phrases settle on a map, and the ones that mean the same thing land close together | Embedding; Similar meaning; Close together | claude "An embedding is a list of numbers"; gemini "Embeddings convert text into a fixed-length" | all three |
| 4 | mechanism | vector search | `process` | the question becomes a point on the map, a circle widens around it, and the nearest passages light up | Question; Nearest passages; Interrupted cycle | chatgpt "In practice, the question is embedded"; gemini "Vector search compares a query" | all three |
| 5 | click | exact words won | `comparison` | two bars on the same financial documents: exact-word search stands above search by meaning | Search by meaning; Exact words; Financial documents | gemini "In the April 2026 benchmark" | gemini only, MONITOR |
| 6 | mechanism | both searches together | `process` | the question goes down two paths, one by meaning and one by exact words; F-217 is caught on the second, and the two lists merge into one | By meaning; By exact words; Fault F-217; Merged list | claude "Its example of why keywords matter"; gemini "Because dense vectors often blur exact" | claude, gemini |
| 7 | mechanism | reranking | `process` | a merged stack passes a reader that holds the question beside each passage; the page that answers it climbs to the top and the rest fall away | Shortlist; Reranker; Best passage first | gemini "Reranking adds a sharper second pass"; claude "Reranking is a second pass" | all three |
| 8 | mechanism | what the stages add up to | `number` | one bar of missed passages shrinks as each stage is added, from 5.7 percent to 1.9 percent | Passages missed; Keywords added; Reranking added | claude "Measured as the share of relevant chunks"; gemini "Anthropic's Contextual Retrieval evaluations showed" | claude, gemini, MONITOR |
| 9 | mechanism | two kinds of failure | `process` | a wrong answer meets one question, whether the right page was retrieved; the path splits toward the search or toward the prompt | Wrong answer; Page retrieved?; Fix the search; Fix the answer | claude "The practical rule: label which passage"; gemini "Checking those returned passages before scoring" | all three |
| 10 | mechanism | the check, in code | `excerpt` | about seven lines that count how often the right page is in the top five; the score moves from nineteen to twenty-six of thirty, then the leftovers split into four and three | Marked questions; Top five; Count the hits | claude "recall_at_k() uses topic 2's retriever"; claude "a team builds 50 test questions" | code claude; numbers illustrative |
| 11 | summary | recap | `summary` | the points build one per line, then all stay lit | Meaning finds paraphrases; Exact words find codes; Rerank the shortlist; Check passages before answers | scenes 3 to 10 | none |

MONITOR flags: Recall of 0.644 against 0.587, a 2026 preprint on financial documents (scene 5); 5.7% to 1.9%, Anthropic's own test on 2024 models (scene 8). Scene 8's first step also includes contextual embeddings, so the narration says the starting point is embeddings alone.
Pronunciations: "F-217" is read "F two one seven". "Anthropic" is read "an THROP ik". Say "keyword search" and leave "BM25" out.

## Deferred: no scene, no narration

- Hands-on exercises: Policy Q&A Agent over Internal Documents; Market Signal Research Agent
- Take-home: Supplier Risk Research Agent
- Mentored Learning Session (MLS) Case Studies: Competitor Pricing Brief with a Claim Checker
