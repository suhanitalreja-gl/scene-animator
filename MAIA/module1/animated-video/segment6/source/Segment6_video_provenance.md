# Provenance: Segment 6, Prompts for Agents

Module: Foundations and Prompting for Agents. Documents cited: prompt-template-seed, research-brief-claude, research-brief-gemini, research-brief-openai, segment6.
Scene numbers match the scenes in the video. Agreement counts how many documents carry the claim. Fill the last column during audit.

## Claims by scene

| Scene | Claim | Documents | Agreement | Source as cited | Contradiction | MONITOR | Human check |
|---|---|---|---|---|---|---|---|
| 1 | An agent acts on its prompt many times without a person, so gaps and small wording changes have repeated effects | research-brief-claude, research-brief-gemini | 2 | https://www.anthropic.com/engineering/april-23-postmortem 2026-12-28 |  |  | |
| 3 | Standing instructions travel separately from the conversation, in a system parameter at Anthropic and an instructions parameter or developer message at OpenAI | research-brief-claude, research-brief-gemini, research-brief-openai | 3 | https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/claude-prompting-best-practices 2026-12-28 |  |  | |
| 3 | Standing instructions are meant to outrank the user's request | research-brief-claude, research-brief-gemini | 2 | https://developers.openai.com/api/docs/guides/prompt-engineering 2026-12-28 |  |  | |
| 3 | Prompt caching bills repeated, unchanged prompt text at a lower rate | research-brief-claude, research-brief-gemini | 2 | https://platform.claude.com/docs/en/about-claude/pricing 2026-12-28 |  |  | |
| 3 | The procurement team, the 300 applications a month, the insurance certificate rule and application 42 are an illustrative case written for this module | segment6 | 1 | not cited in the document |  |  | |
| 4 | The prompt has three blocks in a fixed order: goal, context, success criteria | prompt-template-seed, research-brief-claude, research-brief-gemini, research-brief-openai | 4 | not cited in the document | research-brief-claude: "put sources and constraints under Context, and stopping and hand-back rules under Success"; research-brief-gemini lays out "five explicit components" |  | |
| 4 | Audience sets tone and length, models generalise from the reason behind an instruction, and the named references are treated as complete | prompt-template-seed | 1 | not cited in the document |  |  | |
| 4 | Constraints work better phrased positively, because naming a banned item draws the model's attention to it | prompt-template-seed | 1 | not cited in the document |  |  | |
| 4 | The supplier review agent's goal, audience, sources and constraint are an illustrative case written for this module | segment6 | 1 | not cited in the document |  |  | |
| 5 | One requirement per criterion, answerable yes or no, describing the result and not the method, checkable in under a minute, five to seven lines with the most important first | prompt-template-seed | 1 | not cited in the document |  |  | |
| 5 | A good criterion is one on which two experts would independently reach the same verdict | research-brief-claude | 1 | https://anthropic.com/engineering/demystifying-evals-for-ai-agents 2026-12-28 |  |  | |
| 6 | Anthropic recommends three to five varied examples | research-brief-claude, research-brief-gemini | 2 | https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/claude-prompting-best-practices 2026-12-28 | research-brief-gemini: OpenAI's reasoning guide "advises trying reasoning models without few-shot examples first"; research-brief-claude: "OpenAI recommends a handful of diverse ones" |  | |
| 6 | OpenAI suggests trying its reasoning models without examples first | research-brief-gemini | 1 | https://www.honeyhive.ai/learn/prompt-engineering-techniques 2026-12-28 |  |  | |
| 6 | Model-written instruction files for coding agents made no significant difference to success and raised cost by roughly 20 percent (Gloaguen and colleagues, version 3, September 2026) | research-brief-claude | 1 | https://arxiv.org/html/2602.11988 2026-12-28 |  |  | |
| 6 | An agent sends its prompt and history back to the model at each step, so the same tokens are billed again | research-brief-claude, research-brief-gemini | 2 | https://openai.com/index/unrolling-the-codex-agent-loop/ 2026-12-28 |  |  | |
| 6 | Applications 42 (office supplier, valid certificate, $12,000 contract), 57 (cleaning company, no insurance certificate) and 63 (software supplier, $80,000 contract) are an illustrative case written for this module | segment6 | 1 | not cited in the document |  |  | |
| 7 | A goal needs a stopping condition and a hand-back trigger, and both return as checks under Success | prompt-template-seed, research-brief-claude, research-brief-gemini | 3 | not cited in the document | research-brief-claude: "put sources and constraints under Context, and stopping and hand-back rules under Success"; research-brief-gemini lists "explicit stopping conditions or hand-back triggers" as a component of its own |  | |
| 7 | Hand back what is hard to reverse, visible to others, or a decision that belongs to a person | prompt-template-seed, research-brief-claude | 2 | https://developers.openai.com/api/docs/guides/latest-model?model=gpt-6.2-astra 2026-12-28 |  |  | |
| 7 | Anthropic's guide to Claude Opus 5.6: "A prompt isn't a guarantee" | research-brief-claude, research-brief-gemini | 2 | https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/prompting-claude-opus-5-6 2026-12-28 |  |  | |
| 7 | Prompt wording steers the model probabilistically and enforces nothing | research-brief-gemini, research-brief-claude | 2 | https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/prompting-claude-opus-5-6 2026-12-28 |  |  | |
| 7 | The $50,000 limit and application 63 ($80,000) are an illustrative case written for this module | segment6 | 1 | not cited in the document |  |  | |
| 8 | Prompts belong in files under version control, with their history | research-brief-claude, research-brief-gemini | 2 | https://developers.openai.com/api/docs/guides/prompting/migrate-from-prompt-object 2026-12-28 |  |  | |
| 8 | Each change carries a written reason | research-brief-claude, research-brief-gemini | 2 | https://output.ai/blog/what-is-prompt-versioning 2026-12-28 | research-brief-claude: "No source opened states outright that the reason for each change should be recorded, so teach that as good practice that follows from the evidence"; research-brief-gemini supports "a commit note explaining why every edit was made" |  | |
| 8 | The three version notes, with the $50,000 and $80,000 amounts and the certificate rule, are an illustrative case written for this module | segment6 | 1 | not cited in the document |  |  | |
| 9 | In April 2026 one added instruction limiting reply length in Claude Code was followed by a 3 percent drop on Claude Opus 4.6 and Opus 4.7, and the line was removed four days after release | research-brief-claude, research-brief-gemini | 2 | https://www.anthropic.com/engineering/april-23-postmortem 2026-04-23 |  | yes | |
| 9 | Several weeks of internal tests had shown no harm before a broader test found the drop | research-brief-claude, research-brief-gemini | 2 | https://www.anthropic.com/engineering/april-23-postmortem 2026-04-23 |  | yes | |
| 9 | Claude Opus 4.6 and Opus 4.7 are both superseded | research-brief-claude, research-brief-gemini | 2 | https://www.anthropic.com/engineering/april-23-postmortem 2026-04-23 |  | yes | |

## Single-source claims

- Scene 3: The procurement team, the 300 applications a month, the insurance certificate rule and application 42 are an illustrative case written for this module (segment6)
- Scene 4: Audience sets tone and length, models generalise from the reason behind an instruction, and the named references are treated as complete (prompt-template-seed)
- Scene 4: Constraints work better phrased positively, because naming a banned item draws the model's attention to it (prompt-template-seed)
- Scene 4: The supplier review agent's goal, audience, sources and constraint are an illustrative case written for this module (segment6)
- Scene 5: One requirement per criterion, answerable yes or no, describing the result and not the method, checkable in under a minute, five to seven lines with the most important first (prompt-template-seed)
- Scene 5: A good criterion is one on which two experts would independently reach the same verdict (research-brief-claude)
- Scene 6: OpenAI suggests trying its reasoning models without examples first (research-brief-gemini)
- Scene 6: Model-written instruction files for coding agents made no significant difference to success and raised cost by roughly 20 percent (Gloaguen and colleagues, version 3, September 2026) (research-brief-claude)
- Scene 6: Applications 42 (office supplier, valid certificate, $12,000 contract), 57 (cleaning company, no insurance certificate) and 63 (software supplier, $80,000 contract) are an illustrative case written for this module (segment6)
- Scene 7: The $50,000 limit and application 63 ($80,000) are an illustrative case written for this module (segment6)
- Scene 8: The three version notes, with the $50,000 and $80,000 amounts and the certificate rule, are an illustrative case written for this module (segment6)

## Contradictions and the side taken

- Scene 4: The prompt has three blocks in a fixed order: goal, context, success criteria. Contradiction: research-brief-claude: "put sources and constraints under Context, and stopping and hand-back rules under Success"; research-brief-gemini lays out "five explicit components". Side taken: the seed's order and contents; sources and limits sit in Context, and the stop and the hand-back sit in the Goal block.
- Scene 6: Anthropic recommends three to five varied examples. Contradiction: research-brief-gemini: OpenAI's reasoning guide "advises trying reasoning models without few-shot examples first"; research-brief-claude: "OpenAI recommends a handful of diverse ones". Side taken: both vendors are named, and the learner is told to keep the examples when a test improves.
- Scene 7: A goal needs a stopping condition and a hand-back trigger, and both return as checks under Success. Contradiction: research-brief-claude: "put sources and constraints under Context, and stopping and hand-back rules under Success"; research-brief-gemini lists "explicit stopping conditions or hand-back triggers" as a component of its own. Side taken: the seed; the stop and the hand-back sit in the Goal block and return as a check under Success (the other two did not have the seed).
- Scene 8: Each change carries a written reason. Contradiction: research-brief-claude: "No source opened states outright that the reason for each change should be recorded, so teach that as good practice that follows from the evidence"; research-brief-gemini supports "a commit note explaining why every edit was made". Side taken: taught plainly as practice, with its reason, and attributed to nobody.

## MONITOR flags

- Scene 9: In April 2026 one added instruction limiting reply length in Claude Code was followed by a 3 percent drop on Claude Opus 4.6 and Opus 4.7, and the line was removed four days after release
- Scene 9: Several weeks of internal tests had shown no harm before a broader test found the drop
- Scene 9: Claude Opus 4.6 and Opus 4.7 are both superseded

## Topic and learning outcomes

- Topic: Prompt engineering for agents: the GCS pattern; system prompts, instructions and examples; stopping conditions and hand-back triggers; prompts kept as versioned code
- Learning outcome: LO6: Write a GCS prompt for a piece of your own work, with a clear goal, constraints, sources, a definition of success, and a stopping condition or hand-back trigger, and keep it as a versioned file that records why each change was made (supported on goal, constraints, success, stops and versioning; partly supported on recording the reason)
