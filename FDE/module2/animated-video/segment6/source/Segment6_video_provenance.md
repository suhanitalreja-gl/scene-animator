# Provenance: Segment 6, Ten Cases, One Skill

Module: Context and Process Mapping. Documents cited: research-brief-chatgpt, research-brief-claude, research-brief-gemini.
Scene numbers match the scenes in the video. Agreement counts how many documents carry the claim. Fill the last column during audit.

## Claims by scene

| Scene | Claim | Documents | Agreement | Source as cited | Contradiction | MONITOR | Human check |
|---|---|---|---|---|---|---|---|
| 1 | A Skill can fail before it answers, because loading is a model decision based on the description | research-brief-claude, research-brief-gemini | 2 | https://arxiv.org/html/2604.04323 2026-04 |  |  | |
| 3 | Gold sets, precision and recall and hallucination checks carry over; evaluating a Skill requires testing more than whether one reply is accurate | research-brief-claude, research-brief-gemini | 2 | not cited in the document |  |  | |
| 3 | Worked example, a freight broker’s Skill proposing six-digit Harmonized System (HS) codes for a licensed broker to review (illustrative) | research-brief-gemini | 1 | not cited in the document |  |  | |
| 4 | Test triggering, step adherence and outcomes, and consistency across repeated trials | research-brief-claude, research-brief-gemini, research-brief-chatgpt | 3 | https://www.lyzr.ai/blog/evaluating-ai-agents-in-production/ 2026-12-17 |  |  | |
| 4 | The description is the main thing an agent uses to decide whether to load a Skill | research-brief-claude, research-brief-gemini | 2 | https://agentskills.io/skill-creation/optimizing-descriptions accessed 2026-12-29 | Codex CLI from 0.176.0 lists names and locations by default, without descriptions. |  | |
| 4 | One invoice, a lithium battery flag and a second clerk (illustrative) | research-brief-gemini | 1 | not cited in the document |  |  | |
| 5 | An illustrative mix of 5 typical, 3 edge and 2 should-not-load cases, each run 3 times | research-brief-claude, research-brief-gemini | 2 | not cited in the document |  |  | |
| 5 | Ten cases is a starting size that finds obvious failures; no source endorses 10 as a sample size | research-brief-claude, research-brief-gemini | 2 | not cited in the document |  |  | |
| 5 | The freight broker’s ten cases (illustrative) | research-brief-gemini | 1 | not cited in the document |  |  | |
| 5 | A case passes only when all three runs pass (this example’s own scoring rule) | research-brief-gemini | 1 | not cited in the document |  |  | |
| 6 | Curated Skills raised the mean pass rate from 33.9% to 50.5% (SkillsBench v4, 87 tasks, 18 configurations, February 2026) | research-brief-claude, research-brief-gemini | 2 | https://arxiv.org/abs/2602.12670 2026-02 | Version 1 of the same study: Claude brief, 16 of 84 tasks got worse; Gemini brief, 18 of 84. | yes | |
| 6 | Rubric criteria as observable pass or fail; code first, then a model grader, with expert review to calibrate it | research-brief-gemini | 1 | https://www.lyzr.ai/blog/evaluating-ai-agents-in-production/ 2026-12-17 |  |  | |
| 6 | A model grader from the same family can share blind spots | research-brief-claude, research-brief-gemini | 2 | not cited in the document |  |  | |
| 6 | Evaluate a Skill by running the same tasks with it and without it | research-brief-chatgpt, research-brief-claude, research-brief-gemini | 3 | not cited in the document |  |  | |
| 6 | Without the Skill 5 of 10 pass (three typical, two should-not-load); with it 8 of 10 (five typical, two edge, one should-not-load). Illustrative | research-brief-claude | 1 | not cited in the document |  |  | |
| 7 | 8 of 10 gives an exact 95% interval of about 44% to 97%; 10 of 10 has a lower bound of about 69% | research-brief-claude, research-brief-gemini | 2 | not cited in the document | The Gemini brief rounds the upper bound to 97.5%; both briefs also give a second method with a slightly narrower range. |  | |
| 7 | The interval assumes cases drawn at random from real work (standard statistics, the writer’s own caveat) | research-brief-gemini | 1 | not cited in the document |  |  | |
| 8 | Symptom to file, covering description, instructions, reference files and examples; rerun all ten after a fix | research-brief-gemini, research-brief-claude | 2 | not cited in the document | The Claude brief rates tracing failures to files as partly supported. |  | |
| 8 | The kit failure, its missing rule and the over-broad description (illustrative) | research-brief-gemini | 1 | not cited in the document |  |  | |
| 9 | Without observability an author cannot see how often teammates invoke a Skill, which prompts missed it, how heavily users edit outputs, or regressions after model updates; feedback and spot checks compensate | research-brief-gemini | 1 | https://www.lyzr.ai/blog/evaluating-ai-agents-in-production/ 2026-12-17 |  |  | |
| 9 | The clerk who asks for a tariff line (illustrative) | research-brief-gemini | 1 | not cited in the document |  |  | |
| 10 | Recap of the points above; ten cases, eight that should work and two that should stay silent | research-brief-claude, research-brief-gemini | 2 | not cited in the document |  |  | |

## Single-source claims

- Scene 3: Worked example, a freight broker’s Skill proposing six-digit Harmonized System (HS) codes for a licensed broker to review (illustrative) (research-brief-gemini)
- Scene 4: One invoice, a lithium battery flag and a second clerk (illustrative) (research-brief-gemini)
- Scene 5: The freight broker’s ten cases (illustrative) (research-brief-gemini)
- Scene 5: A case passes only when all three runs pass (this example’s own scoring rule) (research-brief-gemini)
- Scene 6: Rubric criteria as observable pass or fail; code first, then a model grader, with expert review to calibrate it (research-brief-gemini)
- Scene 6: Without the Skill 5 of 10 pass (three typical, two should-not-load); with it 8 of 10 (five typical, two edge, one should-not-load). Illustrative (research-brief-claude)
- Scene 7: The interval assumes cases drawn at random from real work (standard statistics, the writer’s own caveat) (research-brief-gemini)
- Scene 8: The kit failure, its missing rule and the over-broad description (illustrative) (research-brief-gemini)
- Scene 9: Without observability an author cannot see how often teammates invoke a Skill, which prompts missed it, how heavily users edit outputs, or regressions after model updates; feedback and spot checks compensate (research-brief-gemini)
- Scene 9: The clerk who asks for a tariff line (illustrative) (research-brief-gemini)

## Contradictions and the side taken

- Scene 4: The description is the main thing an agent uses to decide whether to load a Skill. Contradiction: Codex CLI from 0.176.0 lists names and locations by default, without descriptions.. Side taken: the specification’s behaviour, name and description; the exception stays in provenance (reconciliation, section 4).
- Scene 6: Curated Skills raised the mean pass rate from 33.9% to 50.5% (SkillsBench v4, 87 tasks, 18 configurations, February 2026). Contradiction: Version 1 of the same study: Claude brief, 16 of 84 tasks got worse; Gemini brief, 18 of 84.. Side taken: version 4 pass rates only; neither count of worsened tasks is spoken (reconciliation, section 4).
- Scene 7: 8 of 10 gives an exact 95% interval of about 44% to 97%; 10 of 10 has a lower bound of about 69%. Contradiction: The Gemini brief rounds the upper bound to 97.5%; both briefs also give a second method with a slightly narrower range.. Side taken: the exact method, 44% to 97% and from 69%, as in reconciliation, section 2.
- Scene 8: Symptom to file, covering description, instructions, reference files and examples; rerun all ten after a fix. Contradiction: The Claude brief rates tracing failures to files as partly supported.. Side taken: spoken as first places to look, with a second cause possible.

## MONITOR flags

- Scene 6: Curated Skills raised the mean pass rate from 33.9% to 50.5% (SkillsBench v4, 87 tasks, 18 configurations, February 2026)

## Topic and learning outcomes

- Topic: Evaluating Skills
- Learning outcome: LO 6: Understand how evaluating a Skill differs from evaluating a single prompt (does it load when it should, does it follow the required steps, does it hold up across different cases and users), using a 10-case rubric test set, but also recognize that you cannot yet see how others use a shared Skill, and so the rubric is only an indicator of how it performs in real use (ChatGPT brief: High for metrics; Claude brief: Supported, 10 not supported as a size; Gemini brief: Supported)
