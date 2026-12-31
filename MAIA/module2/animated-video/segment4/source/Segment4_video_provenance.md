# Provenance: Segment 4, Finding the Right Passage

Module: Research and Reporting Agents. Documents cited: research-brief-chatgpt, research-brief-claude, research-brief-gemini, segment-plan.
Scene numbers match the scenes in the video. Agreement counts how many documents carry the claim. Fill the last column during audit.

## Claims by scene

| Scene | Claim | Documents | Agreement | Source as cited | Contradiction | MONITOR | Human check |
|---|---|---|---|---|---|---|---|
| 1 | A retrieval miss can produce a confident wrong answer, and rewriting the prompt does not repair it | research-brief-claude, research-brief-chatgpt, research-brief-gemini | 3 | https://arxiv.org/pdf/2604.01733 2026-12-31 |  |  | |
| 3 | An embedding is a list of numbers that places texts of similar meaning close together | research-brief-claude, research-brief-chatgpt, research-brief-gemini | 3 | https://docs.voyageai.com/docs/quickstart-tutorial 2026-12-31 |  |  | |
| 3 | Illustrative case; the three maintenance phrases and their positions are invented for teaching | segment-plan | 1 | not cited in the document |  |  | |
| 4 | Vector search embeds the question the same way as the stored passages and returns the closest ones | research-brief-claude, research-brief-chatgpt, research-brief-gemini | 3 | https://www.anthropic.com/research/contextual-retrieval 2026-12-31 |  |  | |
| 4 | Illustrative case; a technician asks about a press that halts partway and shows fault F-217, and the manuals call it an interrupted cycle | segment-plan | 1 | not cited in the document |  |  | |
| 5 | Keyword search beat a commercial embedding model on financial documents, Recall@5 of 0.644 against 0.587 (spoken as about 64 and 59 percent; preprint, April 2026) | research-brief-gemini | 1 | https://arxiv.org/pdf/2604.01733 2026-12-31 |  | yes | |
| 5 | Running both searches and merging the lists raised Recall@5 to 0.695 in the same preprint | research-brief-gemini | 1 | https://arxiv.org/pdf/2604.01733 2026-12-31 |  | yes | |
| 5 | The probable reason is our inference from the finding that embeddings blur exact strings; the study is not cited as testing it | research-brief-claude, research-brief-gemini | 2 | https://www.anthropic.com/research/contextual-retrieval 2026-12-31 |  |  | |
| 5 | Search finds passages by meaning as well as by keywords | research-brief-claude, research-brief-gemini | 2 | not cited in the document | chatgpt says embeddings find passages by meaning, "not just keyword matches", and reports no conflict. |  | |
| 6 | Embeddings blur identifiers and codes, keyword search finds the exact string, and the two lists are merged and deduplicated | research-brief-claude, research-brief-gemini | 2 | https://www.anthropic.com/research/contextual-retrieval 2026-12-31 |  |  | |
| 6 | Running both searches needs one extra index | research-brief-claude | 1 | https://www.anthropic.com/research/contextual-retrieval 2026-12-31 |  |  | |
| 6 | Illustrative case; search by meaning misses the page that names F-217 and keyword search finds it | segment-plan | 1 | not cited in the document |  |  | |
| 7 | A reranker reads the question and each shortlisted passage together, scores the pair and puts the most relevant first | research-brief-claude, research-brief-chatgpt, research-brief-gemini | 3 | https://docs.cohere.com/reference/rerank 2026-12-31 |  |  | |
| 7 | Each query adds a reranker call and latency | research-brief-claude | 1 | https://www.anthropic.com/research/contextual-retrieval 2026-12-31 |  |  | |
| 7 | A reranker cannot recover a passage that the first search missed | research-brief-gemini | 1 | https://arxiv.org/pdf/2604.01733 2026-12-31 |  |  | |
| 7 | Illustrative case; the page that names F-217 moves to first place after reranking | segment-plan | 1 | not cited in the document |  |  | |
| 8 | Share of relevant chunks missing from the top 20 fell from 5.7% (embeddings alone) to 2.9% (contextual embeddings and keyword search) to 1.9% (reranking), a 67% reduction, in Anthropic's own test on 2024 models | research-brief-claude, research-brief-gemini | 2 | https://www.anthropic.com/research/contextual-retrieval 2026-12-31 |  | yes | |
| 8 | Contextual embeddings alone gave 3.7%; the narration combines that step with keyword search and names the note attached to each passage | research-brief-claude, research-brief-gemini | 2 | https://www.anthropic.com/research/contextual-retrieval 2026-12-31 |  | yes | |
| 8 | Independent work found smaller gains from notes of this kind (behind "our documents may show a smaller gain") | research-brief-claude | 1 | https://arxiv.org/pdf/2610.10170 2026-12-31 |  |  | |
| 9 | A retrieval failure and an answer failure are different faults with different fixes, and retrieval is checked first | research-brief-claude, research-brief-chatgpt, research-brief-gemini | 3 | https://arxiv.org/pdf/2307.03172 2026-12-31 |  |  | |
| 9 | Recall at k is the fraction of relevant passages that appear in the first k results | research-brief-claude, research-brief-gemini | 2 | https://arxiv.org/pdf/2604.01733 2026-12-31 |  |  | |
| 9 | Illustrative case; the agent gives the wrong cause for the fault because the page on F-217 was not retrieved | segment-plan | 1 | not cited in the document |  |  | |
| 10 | The code counts how often the labelled passage appears in the top k results, before any answer is judged | research-brief-claude | 1 | not cited in the document |  |  | |
| 10 | Illustrative case; 30 marked questions, 19 found by meaning alone, 26 with keyword search and reranking, 4 retrieval failures, 3 answer failures, 23 right | segment-plan | 1 | not cited in the document |  |  | |
| 11 | Recap of scenes 3 to 10; the fault F-217 page is the illustrative case's anchor | segment-plan | 1 | not cited in the document |  |  | |

## Single-source claims

- Scene 3: Illustrative case; the three maintenance phrases and their positions are invented for teaching (segment-plan)
- Scene 4: Illustrative case; a technician asks about a press that halts partway and shows fault F-217, and the manuals call it an interrupted cycle (segment-plan)
- Scene 5: Keyword search beat a commercial embedding model on financial documents, Recall@5 of 0.644 against 0.587 (spoken as about 64 and 59 percent; preprint, April 2026) (research-brief-gemini)
- Scene 5: Running both searches and merging the lists raised Recall@5 to 0.695 in the same preprint (research-brief-gemini)
- Scene 6: Running both searches needs one extra index (research-brief-claude)
- Scene 6: Illustrative case; search by meaning misses the page that names F-217 and keyword search finds it (segment-plan)
- Scene 7: Each query adds a reranker call and latency (research-brief-claude)
- Scene 7: A reranker cannot recover a passage that the first search missed (research-brief-gemini)
- Scene 7: Illustrative case; the page that names F-217 moves to first place after reranking (segment-plan)
- Scene 8: Independent work found smaller gains from notes of this kind (behind "our documents may show a smaller gain") (research-brief-claude)
- Scene 9: Illustrative case; the agent gives the wrong cause for the fault because the page on F-217 was not retrieved (segment-plan)
- Scene 10: The code counts how often the labelled passage appears in the top k results, before any answer is judged (research-brief-claude)
- Scene 10: Illustrative case; 30 marked questions, 19 found by meaning alone, 26 with keyword search and reranking, 4 retrieval failures, 3 answer failures, 23 right (segment-plan)
- Scene 11: Recap of scenes 3 to 10; the fault F-217 page is the illustrative case's anchor (segment-plan)

## Contradictions and the side taken

- Scene 5: Search finds passages by meaning as well as by keywords. Contradiction: chatgpt says embeddings find passages by meaning, "not just keyword matches", and reports no conflict.. Side taken: meaning plus keywords, as reconciliation section 4 records; the topic line was reworded to match.

## MONITOR flags

- Scene 5: Keyword search beat a commercial embedding model on financial documents, Recall@5 of 0.644 against 0.587 (spoken as about 64 and 59 percent; preprint, April 2026)
- Scene 5: Running both searches and merging the lists raised Recall@5 to 0.695 in the same preprint
- Scene 8: Share of relevant chunks missing from the top 20 fell from 5.7% (embeddings alone) to 2.9% (contextual embeddings and keyword search) to 1.9% (reranking), a 67% reduction, in Anthropic's own test on 2024 models
- Scene 8: Contextual embeddings alone gave 3.7%; the narration combines that step with keyword search and names the note attached to each passage

## Topic and learning outcomes

- Topic: Embeddings, vector search and reranking: finding passages by meaning as well as keywords; putting the most relevant passages first; telling a retrieval failure from an answer failure
- Learning outcome: Explain what embeddings and reranking each add (finding passages by meaning, then putting the most relevant first), and check whether retrieval returned the right passages before judging the answer (supported by all three briefs)
