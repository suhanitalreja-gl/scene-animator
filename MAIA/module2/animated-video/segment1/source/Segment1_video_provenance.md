# Provenance: Segment 1, How Research Agents Work

Module: Research and Reporting Agents. Documents cited: research-brief-chatgpt, research-brief-claude, research-brief-gemini, segment-plan.
Scene numbers match the scenes in the video. Agreement counts how many documents carry the claim. Fill the last column during audit.

## Claims by scene

| Scene | Claim | Documents | Agreement | Source as cited | Contradiction | MONITOR | Human check |
|---|---|---|---|---|---|---|---|
| 1 | A standard chat model answers in one pass from what it learned in training; a research agent looks for evidence and points to where each fact came from | research-brief-claude, research-brief-gemini | 2 | https://www.anthropic.com/engineering/multi-agent-research-system 2026-12-31 |  |  | |
| 1 | A model's training data stops at a fixed cutoff date | research-brief-claude, research-brief-chatgpt, research-brief-gemini | 3 | https://www.anthropic.com/research/contextual-retrieval 2026-12-31 |  |  | |
| 4 | A research agent finds documents, reads them and attaches each claim to where it came from | research-brief-claude, research-brief-chatgpt, research-brief-gemini | 3 | https://www.anthropic.com/engineering/multi-agent-research-system 2026-12-31 |  |  | |
| 4 | A citation is a pointer; someone has to open the source to confirm the claim | research-brief-claude, research-brief-chatgpt, research-brief-gemini | 3 | https://arxiv.org/abs/2304.09848 2026-12-31 |  |  | |
| 4 | Illustrative case: a sales team asks which of forty target accounts appointed a new chief financial officer this year | segment-plan | 1 | not cited in the document |  |  | |
| 5 | The agent loop is reason, call a tool, read the result, decide the next step, stop; a research agent keeps it, with tools that return documents and an answer that carries citations | research-brief-claude, research-brief-chatgpt, research-brief-gemini | 3 | https://www.anthropic.com/engineering/multi-agent-research-system 2026-12-31 |  |  | |
| 5 | A research agent adds an upfront planning step and a citation step to the loop | research-brief-claude, research-brief-chatgpt, research-brief-gemini | 3 | https://www.anthropic.com/research/building-effective-agents 2026-12-31 |  |  | |
| 5 | Illustrative case: the agent checks forty accounts | segment-plan | 1 | not cited in the document |  |  | |
| 6 | The agent breaks the question into smaller lookup steps and plans the search before it starts | research-brief-claude, research-brief-chatgpt, research-brief-gemini | 3 | https://www.anthropic.com/engineering/multi-agent-research-system 2026-12-31 |  |  | |
| 6 | Each lookup needs a clear objective, guidance on sources and a boundary; vague instructions led to duplicated or misread searches | research-brief-claude, research-brief-gemini | 2 | https://www.anthropic.com/engineering/multi-agent-research-system 2026-12-31 |  |  | |
| 6 | Illustrative case: the sales question splits into three sub-questions for each account | segment-plan | 1 | not cited in the document |  |  | |
| 7 | Search results are truncated previews, so the agent fetches the full text of the most promising pages before reading | research-brief-gemini | 1 | https://platform.claude.com/docs/en/agents-and-tools/tool-use/web-search-tool 2026-12-31 |  |  | |
| 7 | Agents search broadly first, then narrow | research-brief-claude, research-brief-gemini | 2 | https://www.anthropic.com/engineering/multi-agent-research-system 2026-12-31 |  |  | |
| 7 | The model plans, reads and judges, while the tools search and fetch | research-brief-claude, research-brief-gemini | 2 | https://www.anthropic.com/engineering/multi-agent-research-system 2026-12-31 |  |  | |
| 7 | Illustrative case: a preview names a finance chief who joined a subsidiary of the account | segment-plan | 1 | not cited in the document |  |  | |
| 8 | Citations tie each claim to the supporting passage; the address must survive from reading to report | research-brief-claude, research-brief-gemini | 2 | https://www.anthropic.com/engineering/multi-agent-research-system 2026-12-31 |  |  | |
| 8 | 84.7 percent of final-report errors in Nvidia AI-Q arose at the lead agent, largely from dropped or corrupted citations (Hirsch et al., EMNLP, October 2026); spoken as about eighty-five percent | research-brief-gemini | 1 | https://aclanthology.org/2026.emnlp-main.1681.pdf 2026-12-31 |  | yes | |
| 8 | Illustrative case: one note holds an account's new finance chief and the address of the announcement | segment-plan | 1 | not cited in the document |  |  | |
| 9 | The surrounding code runs the loop, enforces a maximum number of turns and other exits, and hands back to a person | research-brief-claude, research-brief-chatgpt, research-brief-gemini | 3 | https://cdn.openai.com/business-guides-and-resources/a-practical-guide-to-building-agents.pdf 2026-12-31 |  |  | |
| 9 | A run ends as done, give up or hand back (a convention stated as practice, with no outside source for the three as a set) | research-brief-chatgpt, research-brief-gemini | 2 | not cited in the document |  |  | |
| 9 | Illustrative case: of forty accounts, six appointments confirmed, thirty-one with no change, three handed back because the company's own pages contradict each other (6 + 31 + 3 = 40; 6 + 31 = 37) | segment-plan | 1 | not cited in the document |  |  | |
| 10 | BrowseComp, 1,266 web questions, OpenAI, April 2025; browsing added to GPT-4o moved accuracy from 0.6 percent to 1.9 percent, and the Deep Research agent reached 51.5 percent | research-brief-gemini | 1 | https://arxiv.org/pdf/2504.12516 2026-12-31 |  | yes | |
| 10 | Anthropic reported on 13 June 2025 that its agents typically used about 4 times the tokens of chat | research-brief-claude | 1 | https://www.anthropic.com/engineering/multi-agent-research-system 2026-12-31 |  | yes | |

## Single-source claims

- Scene 4: Illustrative case: a sales team asks which of forty target accounts appointed a new chief financial officer this year (segment-plan)
- Scene 5: Illustrative case: the agent checks forty accounts (segment-plan)
- Scene 6: Illustrative case: the sales question splits into three sub-questions for each account (segment-plan)
- Scene 7: Search results are truncated previews, so the agent fetches the full text of the most promising pages before reading (research-brief-gemini)
- Scene 7: Illustrative case: a preview names a finance chief who joined a subsidiary of the account (segment-plan)
- Scene 8: 84.7 percent of final-report errors in Nvidia AI-Q arose at the lead agent, largely from dropped or corrupted citations (Hirsch et al., EMNLP, October 2026); spoken as about eighty-five percent (research-brief-gemini)
- Scene 8: Illustrative case: one note holds an account's new finance chief and the address of the announcement (segment-plan)
- Scene 9: Illustrative case: of forty accounts, six appointments confirmed, thirty-one with no change, three handed back because the company's own pages contradict each other (6 + 31 + 3 = 40; 6 + 31 = 37) (segment-plan)
- Scene 10: BrowseComp, 1,266 web questions, OpenAI, April 2025; browsing added to GPT-4o moved accuracy from 0.6 percent to 1.9 percent, and the Deep Research agent reached 51.5 percent (research-brief-gemini)
- Scene 10: Anthropic reported on 13 June 2025 that its agents typically used about 4 times the tokens of chat (research-brief-claude)

## Contradictions and the side taken

None.

## MONITOR flags

- Scene 8: 84.7 percent of final-report errors in Nvidia AI-Q arose at the lead agent, largely from dropped or corrupted citations (Hirsch et al., EMNLP, October 2026); spoken as about eighty-five percent
- Scene 10: BrowseComp, 1,266 web questions, OpenAI, April 2025; browsing added to GPT-4o moved accuracy from 0.6 percent to 1.9 percent, and the Deep Research agent reached 51.5 percent
- Scene 10: Anthropic reported on 13 June 2025 that its agents typically used about 4 times the tokens of chat

## Topic and learning outcomes

- Topic: Research agents: how an agent plans a question, retrieves, reads and cites; what changes from the Week 1 loop
- Learning outcome: 1: Explain how a research agent works (plan the question, retrieve, read, cite), and how it extends the Week 1 agent loop (Supported by all three briefs)
