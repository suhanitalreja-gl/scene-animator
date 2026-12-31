# Provenance: Segment 3, Choosing Your Chunks

Module: Research and Reporting Agents. Documents cited: research-brief-chatgpt, research-brief-claude, research-brief-gemini, segment-plan.
Scene numbers match the scenes in the video. Agreement counts how many documents carry the claim. Fill the last column during audit.

## Claims by scene

| Scene | Claim | Documents | Agreement | Source as cited | Contradiction | MONITOR | Human check |
|---|---|---|---|---|---|---|---|
| 1 | Fixed-length chunks can split a table from its heading, so the search returns numbers without the label they need | research-brief-claude, research-brief-gemini | 2 | not cited in the document |  |  | |
| 1 | Documents are split into smaller pieces before indexing, and the search returns those pieces | research-brief-claude, research-brief-chatgpt, research-brief-gemini | 3 | https://www.anthropic.com/research/contextual-retrieval 2026-12-31 |  |  | |
| 3 | Definitions of chunk, chunk size and overlap | research-brief-claude, research-brief-chatgpt, research-brief-gemini | 3 | https://www.trychroma.com/research/evaluating-chunking 2026-12-31 |  |  | |
| 3 | Illustrative case, an HR team indexes a 140-page benefits manual that covers twelve offices; the three dental paragraphs are also invented | segment-plan | 1 | not cited in the document |  |  | |
| 4 | Small chunks are precise and lose context; large chunks keep context, dilute the match and use more prompt tokens | research-brief-claude, research-brief-chatgpt, research-brief-gemini | 3 | https://www.trychroma.com/research/evaluating-chunking 2026-12-31 |  |  | |
| 4 | Illustrative case, parental leave is twenty weeks in Lisbon; the ten-page chunk is also invented | segment-plan | 1 | not cited in the document |  |  | |
| 5 | OpenAI's hosted vector stores default to 800-token chunks with 400 tokens of overlap | research-brief-claude, research-brief-chatgpt, research-brief-gemini | 3 | https://developers.openai.com/api/reference/resources/vector_stores/subresources/file_batches/methods/create 2026-12-31 |  | yes | |
| 5 | A fixed-size splitter cuts every set number of tokens and steps back by the overlap before starting the next chunk | research-brief-claude, research-brief-chatgpt, research-brief-gemini | 3 | https://www.trychroma.com/research/evaluating-chunking 2026-12-31 |  |  | |
| 5 | Illustrative case, the sentence asking for parental leave requests in writing at least eight weeks before the birth | segment-plan | 1 | not cited in the document |  |  | |
| 6 | On German statutes, subsection-level chunks (Recall@10 of 0.47) and section-level chunks (0.46) beat fixed-size chunks; a preprint covering one kind of document | research-brief-claude | 1 | https://arxiv.org/pdf/2605.19806 2026-12-31 |  |  | |
| 6 | Structure-based splitting keeps a table with its heading and fails on messy PDFs | research-brief-claude, research-brief-gemini | 2 | not cited in the document |  |  | |
| 6 | A model-written line of context can be added to each chunk before indexing | research-brief-claude, research-brief-gemini | 2 | https://www.anthropic.com/research/contextual-retrieval 2026-12-31 |  |  | |
| 6 | Illustrative case, parental leave is twenty weeks in Lisbon and twenty-six in Dublin, in a table headed Parental leave by office | segment-plan | 1 | not cited in the document |  |  | |
| 7 | Compare competing splitters on 20 to 50 real questions from your own documents | research-brief-gemini | 1 | https://arxiv.org/pdf/2410.13070 2026-12-31 |  |  | |
| 7 | Index the same documents both ways and compare what each one retrieves | research-brief-claude, research-brief-chatgpt, research-brief-gemini | 3 | not cited in the document |  |  | |
| 7 | Illustrative case, the HR team tests twenty staff questions, including the one about Lisbon | segment-plan | 1 | not cited in the document |  |  | |
| 8 | Illustrative case, fixed-size chunks find the right section for twelve of twenty questions and section-based chunks for seventeen; the three remaining misses sit in one long eligibility section | segment-plan | 1 | not cited in the document |  |  | |
| 8 | No chunk size is best in general; every published result covers particular documents and a particular measure | research-brief-claude, research-brief-chatgpt | 2 | not cited in the document |  |  | |
| 9 | Chroma's test: 200 tokens with no overlap gave 75.7% recall and 6.5% precision; 250 tokens with 125 of overlap gave 78.7% recall and 4.9% precision | research-brief-gemini | 1 | https://www.trychroma.com/research/evaluating-chunking 2026-12-31 |  | yes | |
| 9 | Heavy overlap fills the results with duplicate copies of one paragraph | research-brief-gemini | 1 | https://www.trychroma.com/research/evaluating-chunking 2026-12-31 | research-brief-chatgpt: "A common mistake is to ignore overlap" |  | |

## Single-source claims

- Scene 3: Illustrative case, an HR team indexes a 140-page benefits manual that covers twelve offices; the three dental paragraphs are also invented (segment-plan)
- Scene 4: Illustrative case, parental leave is twenty weeks in Lisbon; the ten-page chunk is also invented (segment-plan)
- Scene 5: Illustrative case, the sentence asking for parental leave requests in writing at least eight weeks before the birth (segment-plan)
- Scene 6: On German statutes, subsection-level chunks (Recall@10 of 0.47) and section-level chunks (0.46) beat fixed-size chunks; a preprint covering one kind of document (research-brief-claude)
- Scene 6: Illustrative case, parental leave is twenty weeks in Lisbon and twenty-six in Dublin, in a table headed Parental leave by office (segment-plan)
- Scene 7: Compare competing splitters on 20 to 50 real questions from your own documents (research-brief-gemini)
- Scene 7: Illustrative case, the HR team tests twenty staff questions, including the one about Lisbon (segment-plan)
- Scene 8: Illustrative case, fixed-size chunks find the right section for twelve of twenty questions and section-based chunks for seventeen; the three remaining misses sit in one long eligibility section (segment-plan)
- Scene 9: Chroma's test: 200 tokens with no overlap gave 75.7% recall and 6.5% precision; 250 tokens with 125 of overlap gave 78.7% recall and 4.9% precision (research-brief-gemini)
- Scene 9: Heavy overlap fills the results with duplicate copies of one paragraph (research-brief-gemini)

## Contradictions and the side taken

- Scene 9: Heavy overlap fills the results with duplicate copies of one paragraph. Contradiction: research-brief-chatgpt: "A common mistake is to ignore overlap". Side taken: Overlap protects sentences at a cut and has a cost, so the narration advises a small overlap and then a test.

## MONITOR flags

- Scene 5: OpenAI's hosted vector stores default to 800-token chunks with 400 tokens of overlap
- Scene 9: Chroma's test: 200 tokens with no overlap gave 75.7% recall and 6.5% precision; 250 tokens with 125 of overlap gave 78.7% recall and 4.9% precision

## Topic and learning outcomes

- Topic: Chunking: chunk size and overlap; splitting by document structure; comparing what each approach retrieves
- Learning outcome: 3: Understand how chunking (chunk size, overlap, document structure) decides what the agent can find, and choose an approach for a document set by comparing what each one retrieves (Supported by two briefs, Partly supported by one)
