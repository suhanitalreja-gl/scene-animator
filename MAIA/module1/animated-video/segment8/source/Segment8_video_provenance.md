# Provenance: Segment 8, Testing an Agent

Module: Foundations and Prompting for Agents. Documents cited: prompt-template-seed, research-brief-claude, research-brief-gemini, research-brief-openai, segment8-plan.
Scene numbers match the scenes in the video. Agreement counts how many documents carry the claim. Fill the last column during audit.

## Claims by scene

| Scene | Claim | Documents | Agreement | Source as cited | Contradiction | MONITOR | Human check |
|---|---|---|---|---|---|---|---|
| 1 | A test covers the cases somebody chose, and says little about inputs nobody collected (the product review is a professional frame, never told as a reported event) | research-brief-claude, research-brief-gemini, research-brief-openai | 3 | https://anthropic.com/engineering/demystifying-evals-for-ai-agents 2026-12-28 |  |  | |
| 1 | The model is non-deterministic, so the same input can give a different result | research-brief-claude, research-brief-gemini | 2 | https://anthropic.com/engineering/demystifying-evals-for-ai-agents 2026-12-28 |  |  | |
| 2 | Twenty cases, written before the first feature, is stated as practice | research-brief-claude, research-brief-gemini, research-brief-openai | 3 | not cited in the document |  |  | |
| 3 | An eval is a repeatable test of how well an agent does its job | research-brief-claude, research-brief-gemini, research-brief-openai | 3 | https://anthropic.com/engineering/demystifying-evals-for-ai-agents 2026-12-28 |  |  | |
| 3 | A trace is the full saved run, tool calls and results included | research-brief-claude, research-brief-gemini, research-brief-openai | 3 | https://anthropic.com/engineering/demystifying-evals-for-ai-agents 2026-12-28 |  |  | |
| 3 | The city permits office and its event permit agent are an illustrative case from the segment plan, introduced as a case to picture | segment8-plan | 1 | not cited in the document |  |  | |
| 4 | A good criterion is one on which two experts would reach the same verdict independently | research-brief-claude | 1 | https://anthropic.com/engineering/demystifying-evals-for-ai-agents 2026-12-28 |  |  | |
| 4 | Each criterion is answerable yes or no in under a minute, and a slow check does not get done | prompt-template-seed | 1 | not cited in the document |  |  | |
| 4 | Success criteria for the set can be checked in a few minutes | research-brief-gemini, prompt-template-seed | 2 | not cited in the document | research-brief-claude: "success criteria you can check in a few minutes" is a reasonable course rule for which no source was found |  | |
| 4 | Grade the outcome, never the agent's claim that it is done | research-brief-claude, research-brief-gemini | 2 | https://anthropic.com/engineering/demystifying-evals-for-ai-agents 2026-12-28 |  |  | |
| 4 | Application 41: park concert, 80 guests, four hours; policy allows up to six hours; approve (illustrative case) | segment8-plan | 1 | not cited in the document |  |  | |
| 5 | Anthropic recommends 20 to 50 simple tasks to start, because early changes have large effects | research-brief-claude, research-brief-gemini | 2 | https://anthropic.com/engineering/demystifying-evals-for-ai-agents 2026-12-28 | research-brief-claude: No source opened makes 20 a minimum. research-brief-openai: The specific "20 cases" number is not from a source |  | |
| 5 | Write a small set before adding features, run the agent, read the failures, then add cases | research-brief-claude, research-brief-gemini, research-brief-openai | 3 | https://hamel.dev/blog/posts/evals-faq/ 2026-12-28 | research-brief-claude: Shankar and Husain answer "Generally no" to writing evals first, because a language model can fail in more ways than anyone can list in advance; they put reading real failures first |  | |
| 5 | Run each case several times, because the same input can give different results | research-brief-claude, research-brief-gemini | 2 | https://anthropic.com/engineering/demystifying-evals-for-ai-agents 2026-12-28 |  |  | |
| 5 | Three runs a case, and a case passes only when all three are right (three trials as in both briefs' code; the strict all-pass count follows the consistency measure) | research-brief-claude, research-brief-gemini | 2 | not cited in the document |  |  | |
| 5 | The mix of twenty: 8 routine, 5 outside policy, 3 missing data, 2 above the 500-guest limit, 2 that argue back (illustrative, adapted from the constructed refund mix in research-brief-claude) | research-brief-claude | 1 | not cited in the document |  |  | |
| 6 | After a run, read the failures and trace them to a cause | research-brief-claude, research-brief-gemini, research-brief-openai | 3 | https://code.claude.com/docs/en/best-practices 2026-12-28 |  |  | |
| 6 | Saved runs can hold full inputs and outputs, which is a privacy decision | research-brief-claude | 1 | https://pypi.org/project/openai-agents/0.30.0/ 2026-12-28 |  |  | |
| 6 | Application 53: street market, road closure, no traffic plan; a traffic plan is needed for any road closure; refuse (illustrative case; the failed run is constructed for this video) | segment8-plan | 1 | not cited in the document |  |  | |
| 7 | The 95 percent confidence interval for 18 of 20 runs from about 70 to 97 percent (Wilson: 69.9% to 97.2%) | research-brief-claude | 1 | not cited in the document |  |  | |
| 7 | About 30 to 300 wrong decisions a month (calculated: 3 percent and 30 percent of 1,000 applications) | research-brief-claude | 1 | not cited in the document |  |  | |
| 7 | A fault in 1 application in 100 has an 18 percent chance of appearing in 20 random cases (calculated: 1 minus 0.99 to the power 20) | research-brief-claude | 1 | not cited in the document |  |  | |
| 7 | Small sets show large breaks and miss small changes | research-brief-claude, research-brief-gemini | 2 | not cited in the document |  |  | |
| 8 | A guardrail runs during live work and can stop an action; an eval usually runs before release or afterwards | research-brief-claude | 1 | https://hamel.dev/blog/posts/evals-faq/ 2026-12-28 |  |  | |
| 8 | A test set covers what somebody thought of, so it is combined with checks on live work | research-brief-claude, research-brief-gemini, research-brief-openai | 3 | https://anthropic.com/engineering/demystifying-evals-for-ai-agents 2026-12-28 |  |  | |
| 8 | A guardrail can add latency and block legitimate work, a false positive (marked as inference in research-brief-claude) | research-brief-claude, research-brief-gemini | 2 | not cited in the document |  |  | |
| 8 | Any event above 500 guests goes to a person; the application with no attendance figure is illustrative and constructed for this video | segment8-plan | 1 | not cited in the document |  |  | |
| 9 | Missing facts call for context; overlooked details call for more effort; a rule that must always hold belongs in the harness | research-brief-claude, research-brief-gemini, prompt-template-seed | 3 | https://code.claude.com/docs/en/best-practices 2026-12-28 |  |  | |
| 9 | Unclear or contradictory instructions call for a prompt update, with the test run again afterwards | research-brief-gemini, research-brief-claude | 2 | https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/prompting-claude-opus-5-6 2026-12-28 |  |  | |
| 9 | Higher effort uses more tokens and adds latency | research-brief-claude, research-brief-gemini | 2 | https://platform.claude.com/docs/en/build-with-claude/effort 2026-12-28 |  |  | |
| 9 | After two failed corrections, start a new conversation | research-brief-claude, prompt-template-seed | 2 | https://code.claude.com/docs/en/best-practices 2026-12-28 |  |  | |
| 9 | Application 62: music festival, 800 guests, above the 500-guest limit, so hand back to a person (illustrative case; the wrong approval is constructed for this video) | segment8-plan | 1 | not cited in the document |  |  | |
| 10 | A failure found outside the set becomes a new case, case 21 | research-brief-claude, research-brief-gemini, research-brief-openai | 3 | not cited in the document |  |  | |
| 10 | Twenty cases before features, stated as practice | research-brief-claude, research-brief-gemini | 2 | not cited in the document |  |  | |
| 11 | The first twenty cases, as practice | research-brief-claude, research-brief-gemini | 2 | not cited in the document |  |  | |

## Single-source claims

- Scene 3: The city permits office and its event permit agent are an illustrative case from the segment plan, introduced as a case to picture (segment8-plan)
- Scene 4: A good criterion is one on which two experts would reach the same verdict independently (research-brief-claude)
- Scene 4: Each criterion is answerable yes or no in under a minute, and a slow check does not get done (prompt-template-seed)
- Scene 4: Application 41: park concert, 80 guests, four hours; policy allows up to six hours; approve (illustrative case) (segment8-plan)
- Scene 5: The mix of twenty: 8 routine, 5 outside policy, 3 missing data, 2 above the 500-guest limit, 2 that argue back (illustrative, adapted from the constructed refund mix in research-brief-claude) (research-brief-claude)
- Scene 6: Saved runs can hold full inputs and outputs, which is a privacy decision (research-brief-claude)
- Scene 6: Application 53: street market, road closure, no traffic plan; a traffic plan is needed for any road closure; refuse (illustrative case; the failed run is constructed for this video) (segment8-plan)
- Scene 7: The 95 percent confidence interval for 18 of 20 runs from about 70 to 97 percent (Wilson: 69.9% to 97.2%) (research-brief-claude)
- Scene 7: About 30 to 300 wrong decisions a month (calculated: 3 percent and 30 percent of 1,000 applications) (research-brief-claude)
- Scene 7: A fault in 1 application in 100 has an 18 percent chance of appearing in 20 random cases (calculated: 1 minus 0.99 to the power 20) (research-brief-claude)
- Scene 8: A guardrail runs during live work and can stop an action; an eval usually runs before release or afterwards (research-brief-claude)
- Scene 8: Any event above 500 guests goes to a person; the application with no attendance figure is illustrative and constructed for this video (segment8-plan)
- Scene 9: Application 62: music festival, 800 guests, above the 500-guest limit, so hand back to a person (illustrative case; the wrong approval is constructed for this video) (segment8-plan)

## Contradictions and the side taken

- Scene 4: Success criteria for the set can be checked in a few minutes. Contradiction: research-brief-claude: "success criteria you can check in a few minutes" is a reasonable course rule for which no source was found. Side taken: stated as practice, with the reason (slow checks stop being done); no outside source is claimed.
- Scene 5: Anthropic recommends 20 to 50 simple tasks to start, because early changes have large effects. Contradiction: research-brief-claude: No source opened makes 20 a minimum. research-brief-openai: The specific "20 cases" number is not from a source. Side taken: twenty cases stated as practice and as a place to begin; Anthropic's twenty to fifty supports it and is not named in the narration.
- Scene 5: Write a small set before adding features, run the agent, read the failures, then add cases. Contradiction: research-brief-claude: Shankar and Husain answer "Generally no" to writing evals first, because a language model can fail in more ways than anyone can list in advance; they put reading real failures first. Side taken: a small set first, then learn from the failures; this fits both positions, and the dispute is not voiced.

## MONITOR flags

None.

## Topic and learning outcomes

- Topic: Evals and guardrails for this week: success criteria you can check in a few minutes; a first test set before features; saved runs (traces); what a test set cannot tell you; matching the fix to the failure
- Learning outcome: LO8: Obtain your first understanding of how to evaluate an agent, using written success criteria and a test set of at least 20 cases built before adding features, but also recognise that the test set covers only part of the problem, and so learn how to catch and fix failures outside it (add context, raise effort, update the prompt or harness, or start a new conversation) (criteria and coverage limits supported; twenty cases and tests before features partly supported)
