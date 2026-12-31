# Provenance: Segment 4, Writing Down Know-How

Module: Context and Process Mapping. Documents cited: research-brief-chatgpt, research-brief-claude, research-brief-gemini.
Scene numbers match the scenes in the video. Agreement counts how many documents carry the claim. Fill the last column during audit.

## Claims by scene

| Scene | Claim | Documents | Agreement | Source as cited | Contradiction | MONITOR | Human check |
|---|---|---|---|---|---|---|---|
| 1 | Irrelevant, outdated or contradictory files copied into a Skill degrade the model’s reasoning ("not dumping every shared drive into") | research-brief-gemini | 1 | not cited in the document |  |  | |
| 1 | A Skill is a folder of know-how for one kind of task, loaded when the task needs it | research-brief-chatgpt, research-brief-claude, research-brief-gemini | 3 | https://agentskills.io/specification accessed 2026-12-29 |  |  | |
| 3 | Good context is small, relevant and consistent, and combines instructions, reference files and worked examples | research-brief-claude, research-brief-gemini | 2 | not cited in the document |  |  | |
| 3 | A small, varied set of worked examples is usually enough; gains come mostly from the first 1 to 8 examples and then level off or fluctuate | research-brief-gemini, research-brief-chatgpt | 2 | https://arxiv.org/html/2612.23213v1 2026-12 |  |  | |
| 3 | Too many examples can lower accuracy | research-brief-gemini, research-brief-chatgpt | 2 | https://arxiv.org/html/2509.13196v2 2026-07-26 |  |  | |
| 3 | The support desk at a software company and its three past tickets are invented for the running example, introduced with "consider"; the brief supplies only the escalation rule | research-brief-gemini | 1 | not cited in the document |  |  | |
| 4 | Chroma tested 18 models; reliability fell with input length and with distractors | research-brief-claude, research-brief-gemini | 2 | https://www.trychroma.com/research/context-rot 2025-07-14 |  |  | |
| 4 | A fact in the middle of a long input can be overlooked (lost in the middle) | research-brief-claude, research-brief-chatgpt, research-brief-gemini | 3 | https://arxiv.org/abs/2307.03172 2023-11-20 | ChatGPT: "the lost in the middle effect is well-documented". Claude: "Its status on current models is unresolved". |  | |
| 4 | Contradictory instructions lead a model to pick one arbitrarily | research-brief-gemini | 1 | https://code.claude.com/docs/en/memory accessed 2026-12-29 |  |  | |
| 4 | Similarity alone does not separate stale facts from current ones | research-brief-gemini | 1 | https://aerospike.com/blog/context-engineering-ai-agents/ 2026-11-03 |  |  | |
| 4 | Client data and keys stay out of shared Skill files | research-brief-claude, research-brief-gemini | 2 | https://arxiv.org/abs/2601.10338 2026-01-15 |  |  | |
| 5 | Experts leave out a large share of their decisions when they describe their work, because cue recognition is automated | research-brief-claude, research-brief-gemini | 2 | https://dl.icdst.org/pdfs/files/70f3d7400199fdf44c39ff1eebc262a2.pdf 2006-10-14 | Gemini: "experts omit roughly 70% of the important decisions". Claude: a practitioner "could not trace the 70% figure to one study". |  | |
| 5 | The critical decision method was published in 1989 and works through a real, difficult past case, probing cues, rejected options and exceptions | research-brief-gemini | 1 | https://www.theisrm.org/documents/Klein%20%281989%29%20Critical%20Decision%20Method%20for%20Eliciting%20Knowledge.pdf 1989-05 |  |  | |
| 5 | The three escalation conditions (lawyer or regulator; dispute over 500 dollars; third unresolved return) and the duplicate-invoice exception are illustrative, introduced with "suppose" | research-brief-gemini, research-brief-claude | 2 | not cited in the document |  |  | |
| 5 | One accountable person settles conflicting expert rules before they enter the Skill (practice; the brief names unresolved conflicts as the failure) | research-brief-claude | 1 | not cited in the document |  |  | |
| 6 | The three vague statements and their written forms, including two strong past proposals and the uncapped-liability rejection, are illustrative cases ("This clause feels risky"; "A good proposal sounds like us") | research-brief-claude, research-brief-gemini | 2 | not cited in the document |  |  | |
| 7 | GCS to Skill: Goal to description, Context to body and references, Success to final checks. A teaching framework, stated as practice | research-brief-claude | 1 | not cited in the document |  |  | |
| 7 | The description is what an agent reads to decide whether to load a Skill | research-brief-claude, research-brief-gemini | 2 | https://agentskills.io/skill-creation/optimizing-descriptions accessed 2026-12-29 |  |  | |
| 8 | Nine models, asked to audit prior reasoning with a wrong claim planted in it, explicitly flagged between 0% and 76.7% of the claims (Chen et al., The Self-Correction Illusion, preprint, 2026, Table 2; the Gemini brief says 0% to 23.3%, corrected here from the paper) | research-brief-gemini | 1 | https://arxiv.org/pdf/2606.05976 2026-07-31 |  | yes | |
| 8 | Presenting the same erroneous claim under an external role raised explicit correction by 23 to 93 percentage points | research-brief-gemini | 1 | https://arxiv.org/pdf/2606.05976 2026-07-31 |  | yes | |
| 8 | Self-checks by the same model are not dependable; use a script for deterministic checks and a person for judgment | research-brief-claude, research-brief-gemini | 2 | not cited in the document | The approved topic says "Success: checks the Skill runs before it finishes". Claude: "No source shows they are dependable". |  | |
| 9 | Packaging creates value when tasks repeat, know-how is concentrated and errors are costly | research-brief-gemini | 1 | not cited in the document | Claude lists "4.5 when packaging creates value" as "Not supported" by an outside source. |  | |
| 9 | Two specialists on the support desk is invented for the running example; the brief supplies only the escalation rule | research-brief-gemini | 1 | not cited in the document |  |  | |
| 10 | Match how tightly a step is specified to how fragile it is; leave freedom where several approaches are valid and use exact scripts where operations are fragile | research-brief-claude, research-brief-gemini | 2 | https://geminicli.com/docs/cli/skills-best-practices/ accessed 2026-12-29 |  |  | |
| 10 | The two fixed steps on the support desk are invented for the running example; the brief supplies only the escalation rule | research-brief-gemini | 1 | not cited in the document |  |  | |

## Single-source claims

- Scene 1: Irrelevant, outdated or contradictory files copied into a Skill degrade the model’s reasoning ("not dumping every shared drive into") (research-brief-gemini)
- Scene 3: The support desk at a software company and its three past tickets are invented for the running example, introduced with "consider"; the brief supplies only the escalation rule (research-brief-gemini)
- Scene 4: Contradictory instructions lead a model to pick one arbitrarily (research-brief-gemini)
- Scene 4: Similarity alone does not separate stale facts from current ones (research-brief-gemini)
- Scene 5: The critical decision method was published in 1989 and works through a real, difficult past case, probing cues, rejected options and exceptions (research-brief-gemini)
- Scene 5: One accountable person settles conflicting expert rules before they enter the Skill (practice; the brief names unresolved conflicts as the failure) (research-brief-claude)
- Scene 7: GCS to Skill: Goal to description, Context to body and references, Success to final checks. A teaching framework, stated as practice (research-brief-claude)
- Scene 8: Nine models, asked to audit prior reasoning with a wrong claim planted in it, explicitly flagged between 0% and 76.7% of the claims (Chen et al., The Self-Correction Illusion, preprint, 2026, Table 2; the Gemini brief says 0% to 23.3%, corrected here from the paper) (research-brief-gemini)
- Scene 8: Presenting the same erroneous claim under an external role raised explicit correction by 23 to 93 percentage points (research-brief-gemini)
- Scene 9: Packaging creates value when tasks repeat, know-how is concentrated and errors are costly (research-brief-gemini)
- Scene 9: Two specialists on the support desk is invented for the running example; the brief supplies only the escalation rule (research-brief-gemini)
- Scene 10: The two fixed steps on the support desk are invented for the running example; the brief supplies only the escalation rule (research-brief-gemini)

## Contradictions and the side taken

- Scene 4: A fact in the middle of a long input can be overlooked (lost in the middle). Contradiction: ChatGPT: "the lost in the middle effect is well-documented". Claude: "Its status on current models is unresolved".. Side taken: Length and distractors are stated as degrading results; position is described only as a risk ("can be overlooked").
- Scene 5: Experts leave out a large share of their decisions when they describe their work, because cue recognition is automated. Contradiction: Gemini: "experts omit roughly 70% of the important decisions". Claude: a practitioner "could not trace the 70% figure to one study".. Side taken: "A large share", with no figure.
- Scene 8: Self-checks by the same model are not dependable; use a script for deterministic checks and a person for judgment. Contradiction: The approved topic says "Success: checks the Skill runs before it finishes". Claude: "No source shows they are dependable".. Side taken: Program owner decision; the final check is a script or a person, outside the model.
- Scene 9: Packaging creates value when tasks repeat, know-how is concentrated and errors are costly. Contradiction: Claude lists "4.5 when packaging creates value" as "Not supported" by an outside source.. Side taken: Stated as practice, with the reason for each signal and no figure.

## MONITOR flags

- Scene 8: Nine models, asked to audit prior reasoning with a wrong claim planted in it, explicitly flagged between 0% and 76.7% of the claims (Chen et al., The Self-Correction Illusion, preprint, 2026, Table 2; the Gemini brief says 0% to 23.3%, corrected here from the paper)
- Scene 8: Presenting the same erroneous claim under an external role raised explicit correction by 23 to 93 percentage points

## Topic and learning outcomes

- Topic: Curating Context and Packaging Expert Know-How
- Learning outcome: 4. Understand how to curate the context an agent needs (instructions, files, examples, and what to exclude), and package expert know-how into a reusable Skill (ChatGPT brief High; Claude brief Supported; Gemini brief Supported)
