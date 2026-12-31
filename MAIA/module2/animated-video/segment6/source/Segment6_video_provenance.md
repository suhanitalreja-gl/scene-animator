# Provenance: Segment 6, The Research Brief

Module: Research and Reporting Agents. Documents cited: research-brief-chatgpt, research-brief-claude, research-brief-gemini, segment-plan.
Scene numbers match the scenes in the video. Agreement counts how many documents carry the claim. Fill the last column during audit.

## Claims by scene

| Scene | Claim | Documents | Agreement | Source as cited | Contradiction | MONITOR | Human check |
|---|---|---|---|---|---|---|---|
| 1 | An unscoped question to a web agent returns outdated or low-authority pages | research-brief-gemini, research-brief-chatgpt, research-brief-claude | 3 | https://www.anthropic.com/engineering/multi-agent-research-system 2026-12-31 |  |  | |
| 1 | Illustrative case: the funding question and the marketing page, forum and closed scheme behind the answer | segment-plan | 1 | not cited in the document |  |  | |
| 3 | A research brief is a short instruction that turns an open question into a bounded search with four fields | research-brief-claude, research-brief-gemini, research-brief-chatgpt | 3 | https://www.anthropic.com/engineering/multi-agent-research-system 2026-12-31 |  |  | |
| 3 | Source authority is which domains or publishers count as evidence | research-brief-gemini, research-brief-claude, research-brief-chatgpt | 3 | https://www.anthropic.com/engineering/multi-agent-research-system 2026-12-31 |  |  | |
| 3 | Illustrative case: a fleet manager, chargers for electric vans, three depots | segment-plan | 1 | not cited in the document |  |  | |
| 4 | The four fields are the decision question, source authority, time window and exclusions; the set is a convention stated as practice | research-brief-gemini, research-brief-chatgpt, research-brief-claude | 3 | https://www.anthropic.com/engineering/multi-agent-research-system 2026-12-31 |  |  | |
| 4 | Leaving out the date or the source quality leads to outdated or unreliable results | research-brief-chatgpt, research-brief-gemini | 2 | not cited in the document |  |  | |
| 4 | Illustrative case: the wording of the four lines, three depots and the ninety-day window | segment-plan | 1 | not cited in the document |  |  | |
| 5 | Anthropic's and OpenAI's web search tools accept a list of allowed domains as a parameter | research-brief-claude, research-brief-gemini | 2 | https://developers.openai.com/api/docs/guides/tools-web-search 2026-12-31 |  |  | |
| 5 | Neither Anthropic's nor OpenAI's web search tool offers a publication-date filter; some search services, such as Tavily, do | research-brief-claude, research-brief-gemini | 2 | https://platform.claude.com/docs/en/agents-and-tools/tool-use/web-search-tool 2026-12-31 | claude: "No retrieved tool documentation offers a publication-date filter". gemini: "standalone Tavily exposes start_date/end_date". | yes | |
| 5 | A date typed into the prompt is a request the tool does not enforce | research-brief-claude, research-brief-gemini | 2 | not cited in the document |  |  | |
| 5 | Tools can also block named domains | research-brief-claude, research-brief-gemini | 2 | https://platform.claude.com/docs/en/agents-and-tools/tool-use/web-fetch-tool 2026-12-31 |  |  | |
| 5 | A tight allowed list raises trust and lowers coverage; open search does the reverse | research-brief-claude, research-brief-chatgpt | 2 | not cited in the document |  |  | |
| 5 | Illustrative case: the ninety-day window | segment-plan | 1 | not cited in the document |  |  | |
| 6 | Start with short, broad queries, then narrow | research-brief-claude, research-brief-gemini | 2 | https://www.anthropic.com/engineering/multi-agent-research-system 2026-12-31 |  |  | |
| 6 | Searches and page fetches can be capped | research-brief-claude, research-brief-gemini | 2 | https://platform.claude.com/docs/en/agents-and-tools/tool-use/web-fetch-tool 2026-12-31 |  |  | |
| 6 | Search results are short previews, so the full page is fetched and its date checked before it is used | research-brief-gemini | 1 | https://platform.claude.com/docs/en/agents-and-tools/tool-use/web-search-tool 2026-12-31 |  |  | |
| 6 | Illustrative case: fourteen pages found, nine official, six recent enough, five still open | segment-plan | 1 | not cited in the document |  |  | |
| 7 | Greshake et al. (May 2023) demonstrated that instructions planted in retrieved web pages can override developer prompts and be used to steal credentials | research-brief-gemini | 1 | https://arxiv.org/pdf/2302.12173 2026-12-31 |  |  | |
| 7 | Fetched web text is treated as untrusted and kept away from tools that write and from credentials | research-brief-gemini, research-brief-claude | 2 | https://platform.claude.com/docs/en/managed-agents/secure-deployment 2026-12-31 |  |  | |
| 7 | Illustrative case: a grant page that tells the agent to email bank details | segment-plan | 1 | not cited in the document |  |  | |
| 8 | Once pages are collected and checked, the same chunking, retrieval and citing steps apply as for private documents | research-brief-claude, research-brief-gemini | 2 | https://www.anthropic.com/engineering/multi-agent-research-system 2026-12-31 |  |  | |
| 8 | Illustrative case: five checked pages indexed with notes on three depots | segment-plan | 1 | not cited in the document |  |  | |

## Single-source claims

- Scene 1: Illustrative case: the funding question and the marketing page, forum and closed scheme behind the answer (segment-plan)
- Scene 3: Illustrative case: a fleet manager, chargers for electric vans, three depots (segment-plan)
- Scene 4: Illustrative case: the wording of the four lines, three depots and the ninety-day window (segment-plan)
- Scene 5: Illustrative case: the ninety-day window (segment-plan)
- Scene 6: Search results are short previews, so the full page is fetched and its date checked before it is used (research-brief-gemini)
- Scene 6: Illustrative case: fourteen pages found, nine official, six recent enough, five still open (segment-plan)
- Scene 7: Greshake et al. (May 2023) demonstrated that instructions planted in retrieved web pages can override developer prompts and be used to steal credentials (research-brief-gemini)
- Scene 7: Illustrative case: a grant page that tells the agent to email bank details (segment-plan)
- Scene 8: Illustrative case: five checked pages indexed with notes on three depots (segment-plan)

## Contradictions and the side taken

- Scene 5: Neither Anthropic's nor OpenAI's web search tool offers a publication-date filter; some search services, such as Tavily, do. Contradiction: claude: "No retrieved tool documentation offers a publication-date filter". gemini: "standalone Tavily exposes start_date/end_date".. Side taken: Both hold for different products; the narration limits the gap to Anthropic's and OpenAI's tools and says some search services do offer a date setting.

## MONITOR flags

- Scene 5: Neither Anthropic's nor OpenAI's web search tool offers a publication-date filter; some search services, such as Tavily, do

## Topic and learning outcomes

- Topic: Extending to the web: the research brief (question, source authority, time window, exclusions); collecting and checking the right pages first, then reusing the same steps
- Learning outcome: Understand how a research brief turns an open question into a scoped web search, and write one that sets the question, source authority, time window and exclusions (Supported by two briefs, Partly supported by one)
