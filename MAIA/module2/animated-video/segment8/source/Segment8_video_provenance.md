# Provenance: Segment 8, Testing the Citation Checker

Module: Research and Reporting Agents. Documents cited: research-brief-chatgpt, research-brief-claude, research-brief-gemini, segment-plan.
Scene numbers match the scenes in the video. Agreement counts how many documents carry the claim. Fill the last column during audit.

## Claims by scene

| Scene | Claim | Documents | Agreement | Source as cited | Contradiction | MONITOR | Human check |
|---|---|---|---|---|---|---|---|
| 1 | Research agents frequently attach working links to sentences the source does not support | research-brief-gemini, research-brief-claude, research-brief-chatgpt | 3 | https://www.anthropic.com/research/demystifying-evals-for-ai-agents 2026-12-31 |  |  | |
| 1 | A citation checker is code that opens every cited source before a report goes out and decides whether it supports the claim | research-brief-claude, research-brief-gemini, research-brief-chatgpt | 3 | not cited in the document |  |  | |
| 3 | An eval measures the checker; the guardrail decides what happens to claims before the report goes out | research-brief-claude, research-brief-gemini, research-brief-chatgpt | 3 | not cited in the document |  |  | |
| 3 | A verification guardrail sits between draft generation and delivery | research-brief-gemini | 1 | https://cdn.openai.com/business-guides-and-resources/a-practical-guide-to-building-agents.pdf 2026-12-31 |  |  | |
| 3 | Illustrative case, a communications team checks an annual sustainability report and keeps ten earlier reports for testing | segment-plan | 1 | not cited in the document |  |  | |
| 4 | Code fetches the page, a string check tests for the quoted text, and a model judges whether it supports the claim | research-brief-claude, research-brief-gemini, research-brief-chatgpt | 3 | not cited in the document |  |  | |
| 4 | The code checks catch dead links and invented references at zero token cost, before the model reads anything | research-brief-gemini | 1 | https://cdn.openai.com/business-guides-and-resources/a-practical-guide-to-building-agents.pdf 2026-12-31 |  |  | |
| 4 | Illustrative case, sixty percent of packaging in the claim against sixty percent of cardboard in the source; written for this scene, not in the plan | segment-plan | 1 | not cited in the document |  |  | |
| 5 | The function tests that the page opens, that the quotation is present and that a model judges it as support, and returns one of four labels | research-brief-claude, research-brief-gemini | 2 | not cited in the document |  |  | |
| 5 | The code shown is a shortened version of the check() excerpt, with placeholder names open_page, find_passage and judge | research-brief-claude | 1 | not cited in the document |  |  | |
| 5 | A small, low-cost model can judge most claims, and a larger one is used where misses are costly | research-brief-claude, research-brief-gemini | 2 | not cited in the document |  |  | |
| 6 | Saved runs are needed because agents vary between runs, even with identical prompts | research-brief-claude, research-brief-gemini | 2 | https://www.anthropic.com/engineering/multi-agent-research-system 2026-12-31 |  |  | |
| 6 | A saved run stores the earlier draft plus the source texts the agent fetched | research-brief-gemini | 1 | not cited in the document |  |  | |
| 6 | Testing a checker by planting wrong citations in saved runs and counting how many it catches | research-brief-claude, research-brief-chatgpt, research-brief-gemini | 3 | not cited in the document |  |  | |
| 6 | The test set keeps correct cases beside the wrong ones, so the checker neither over-flags nor under-flags | research-brief-gemini | 1 | https://www.anthropic.com/research/demystifying-evals-for-ai-agents 2026-12-31 |  |  | |
| 6 | Illustrative case, ten saved reports with seven citations each, three planted and four correct in each, thirty planted and forty correct, in three kinds of ten | segment-plan | 1 | not cited in the document |  |  | |
| 7 | Illustrative case, the checker catches ten, nine and five of ten (twenty-four of thirty) with three false alarms in forty, then ten, ten and eight (twenty-eight of thirty) | segment-plan | 1 | not cited in the document |  |  | |
| 7 | A checker catches wrong pages and misses reversed paraphrases, so the judging prompt is revised (a worked example in the brief) | research-brief-claude | 1 | not cited in the document |  |  | |
| 7 | Fact-checking models pass a claim because its words repeat from the source, and struggle with negation (Rao, Han and Callison-Burch, University of Pennsylvania, 2025) | research-brief-gemini | 1 | https://www.cis.upenn.edu/~ccb/publications/thinkncheck-grounded-claim-verification.pdf 2026-12-31 |  |  | |
| 7 | Having the judge write a short rationale before its verdict improves its accuracy | research-brief-gemini | 1 | https://www.cis.upenn.edu/~ccb/publications/thinkncheck-grounded-claim-verification.pdf 2026-12-31 |  |  | |
| 7 | The evaluation tracks both the catch rate and the rate of valid claims wrongly flagged | research-brief-gemini | 1 | not cited in the document |  |  | |
| 8 | 27% of 357 real software faults were not coupled to common planted faults (mutants), while detecting planted faults did correlate with detecting real ones (Just et al., FSE 2014); a study of software faults, used here as a comparison | research-brief-claude | 1 | https://homes.cs.washington.edu/~rjust/publ/mutants_real_faults_fse_2014.pdf 2026-12-31 |  | yes | |
| 8 | Planting wrong citations applies mutation testing from software engineering, and planted errors cover only the failures the builder anticipated | research-brief-claude, research-brief-gemini, research-brief-chatgpt | 3 | not cited in the document |  |  | |
| 8 | Planted-error scores are paired with regular human checks of live reports | research-brief-gemini | 1 | https://www.anthropic.com/research/demystifying-evals-for-ai-agents 2026-12-31 |  |  | |
| 8 | Illustrative case, a live report cites a page that was edited after the agent read it, a failure nobody had planted; the correction further down the page was written for this scene | segment-plan | 1 | not cited in the document |  |  | |
| 9 | Unconfirmed claims are removed, flagged or handed back to a person | research-brief-claude, research-brief-chatgpt, research-brief-gemini | 3 | not cited in the document |  |  | |
| 9 | An unconfirmed claim can be true, for example when the page is paywalled, behind a login or does not load | research-brief-claude, research-brief-chatgpt, research-brief-gemini | 3 | not cited in the document |  |  | |
| 9 | The stakes decide which of the three outcomes applies | research-brief-gemini, research-brief-claude | 2 | not cited in the document | One brief's code removes a claim whose quotation is missing ("QUOTE_NOT_FOUND": "remove"); another hands high-risk gaps to a person, because removal "could drop a legal requirement unnoticed". |  | |
| 9 | Illustrative case, one unconfirmed figure in the sustainability report under three levels of reliance | segment-plan | 1 | not cited in the document |  |  | |

## Single-source claims

- Scene 3: A verification guardrail sits between draft generation and delivery (research-brief-gemini)
- Scene 3: Illustrative case, a communications team checks an annual sustainability report and keeps ten earlier reports for testing (segment-plan)
- Scene 4: The code checks catch dead links and invented references at zero token cost, before the model reads anything (research-brief-gemini)
- Scene 4: Illustrative case, sixty percent of packaging in the claim against sixty percent of cardboard in the source; written for this scene, not in the plan (segment-plan)
- Scene 5: The code shown is a shortened version of the check() excerpt, with placeholder names open_page, find_passage and judge (research-brief-claude)
- Scene 6: A saved run stores the earlier draft plus the source texts the agent fetched (research-brief-gemini)
- Scene 6: The test set keeps correct cases beside the wrong ones, so the checker neither over-flags nor under-flags (research-brief-gemini)
- Scene 6: Illustrative case, ten saved reports with seven citations each, three planted and four correct in each, thirty planted and forty correct, in three kinds of ten (segment-plan)
- Scene 7: Illustrative case, the checker catches ten, nine and five of ten (twenty-four of thirty) with three false alarms in forty, then ten, ten and eight (twenty-eight of thirty) (segment-plan)
- Scene 7: A checker catches wrong pages and misses reversed paraphrases, so the judging prompt is revised (a worked example in the brief) (research-brief-claude)
- Scene 7: Fact-checking models pass a claim because its words repeat from the source, and struggle with negation (Rao, Han and Callison-Burch, University of Pennsylvania, 2025) (research-brief-gemini)
- Scene 7: Having the judge write a short rationale before its verdict improves its accuracy (research-brief-gemini)
- Scene 7: The evaluation tracks both the catch rate and the rate of valid claims wrongly flagged (research-brief-gemini)
- Scene 8: 27% of 357 real software faults were not coupled to common planted faults (mutants), while detecting planted faults did correlate with detecting real ones (Just et al., FSE 2014); a study of software faults, used here as a comparison (research-brief-claude)
- Scene 8: Planted-error scores are paired with regular human checks of live reports (research-brief-gemini)
- Scene 8: Illustrative case, a live report cites a page that was edited after the agent read it, a failure nobody had planted; the correction further down the page was written for this scene (segment-plan)
- Scene 9: Illustrative case, one unconfirmed figure in the sustainability report under three levels of reliance (segment-plan)

## Contradictions and the side taken

- Scene 9: The stakes decide which of the three outcomes applies. Contradiction: One brief's code removes a claim whose quotation is missing ("QUOTE_NOT_FOUND": "remove"); another hands high-risk gaps to a person, because removal "could drop a legal requirement unnoticed".. Side taken: The stakes decide. Remove, flag and hand back each get the condition that calls for them..

## MONITOR flags

- Scene 8: 27% of 357 real software faults were not coupled to common planted faults (mutants), while detecting planted faults did correlate with detecting real ones (Just et al., FSE 2014); a study of software faults, used here as a comparison

## Topic and learning outcomes

- Topic: Evals and guardrails for this week: a checker that opens each source and confirms the claim; testing it on saved runs with planted wrong citations; removing, flagging or handing back claims it cannot confirm
- Learning outcome: Write up findings for a named reader, with every claim cited, and understand why a citation is not proof until someone has opened the source and confirmed the claim (Supported by two briefs; one rates reader-first structure Not supported, the rest Supported)
- Learning outcome: Build a checker that opens each cited source and confirms the claim before the report goes out, and measure how many planted wrong citations it catches on saved runs, but also recognise that planted errors show only the failures you thought of, and so decide what happens to claims it cannot confirm (Supported by one brief, Partly supported by two)
