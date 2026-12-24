# Segment 9 plan: Catching Hallucinations

Profile: `fde`. Unit: `FDE`. Segment 9 of 9. Topic 8 of the unit's inputs, second half (subtopics 8.5 to 8.7; the split is open decision OD-1). This is the last segment of the module, so it carries the module close and the one landing scene. The module-level plan is ../segment-plan.md; this file is the only plan the segment's worker receives.

## 1. Learner-facing title

Catching Hallucinations

## 2. Learning objectives

This video carries the second part of learning outcome 8: how to attempt to identify and remediate hallucinations before outputs are shared, for the outputs that fall outside the scope of the gold test-set.

- Outcome 8, second part: after this video a learner can define a hallucination, name its four working types and say which check catches each (8.5).
- Outcome 8, second part: after this video a learner can check a claim against its source, and say what repeated sampling, a model judge and a human spot check each catch and miss (8.6).
- Outcome 8, second part: after this video a learner can repair an answer before it reaches the client by grounding it, tightening Goal, Context, Success, permitting "I do not know" and running a review checklist (8.7).
- Module close: after this module, a learner can say what an agent's value depends on, and name the reader-specific skill the module built.

## 3. Conceptual scope

- Topic and subtopics taught (the inputs' wording):
  - 8.5 Hallucination types: fabricated facts, wrong attribution, unsupported inference, outdated information
  - 8.6 Detecting hallucinations outside the gold set: checking claims against sources, demanding citations, self-consistency (running it several times), LLM-as-judge, and spot checks by a human
  - 8.7 Remediation before sharing: grounding in sources, tightening the GCS constraints, "say I don't know" instructions, and a review checklist before outputs reach the client
- Out of scope for this video: building a gold set and the precision and recall arithmetic, which the previous topic teaches. This video uses the ledger and the two scores only as the thing the repaired answer is scored on again.
- Deferred work this video must not touch: Evaluating LLM outputs (gold sets, scoring outputs, precision and recall, pass marks, hallucination checks, token tracking per run); the Mentored Learning Session case studies (Business Case Overview and the learner's session work, with the Discovery Brief deliverable). The exercise labels used in the deferred work are not used as score labels. No scene describes what the learner will do with documents, a mentor or a deliverable.
- Platform content: none: provider-neutral. No product, model, price, limit or company is named in narration; publishers appear only in sources.
- Assumed from earlier: the gold set, the atomic fact, fact-level precision and recall, and the ledger for a candidate answer; the Goal, Context, Success pattern; a model writes the likeliest next words, so fluent errors occur.

## 4. Opening business scenario

The cover states an engineering failure with no invented names or figures: a generated answer passes every case in the gold set and still states, in production, something that no source supports. It names hallucination and asks how we detect and remediate unsupported claims that the evaluation never covered, before anyone relies on the answer.

The segment's worked example is an HR leave-and-travel policy assistant that answers from a company's HR policy documents. It is illustrative, introduced as a case to consider, and first arrives in scene 3 after the four types are defined. Its carried sentence is "Unused leave carries over until the end of March." The documents are illustrative: Leave policy, Travel policy, HR circulars. The unit's insurer case is not used as this video's example.

## 5. Storyline

We open on the gap between a passing evaluation and an unsupported claim in production. We define hallucination and four working types, each with its check, then apply them to the policy assistant's draft. Verification against the source comes first: five attributes and a resolvable locator, which the carry-over claim fails. Self-consistency, an LLM judge and a human spot check extend coverage, each with a named blind spot. We remediate in four steps (grounding, a tighter Goal, Context, Success, permitted abstention because accuracy-only scoring favours guessing, and a five-item checklist) and score the edited answer again. The module closes on one idea: the value of an agent's work depends on what we write, what we find out and what we check.

## 6. Scene-by-scene plan

| Scene | Beat | Content signal | Layout | On screen, phase by phase | Narration draws from (source id, first words of passage) | Provenance |
|---|---|---|---|---|---|---|
| 1 | experience | A generated answer passes the gold set and still states something no source supports; names hallucination; asks how to detect and remediate claims the evaluation never covered. | `cover` | Phase 1: a draft answer of short lines builds beside a stack labelled "Source documents"; a dotted tie runs from each line to the stack. Phase 2: one line lights and has no tie; label "No support". Phase 3: label "Outside the gold set" lands under the lit line. | this plan; the experience is an ordinary moment | none |
| 2 | agenda | Four things the video does | `agenda` (4) | `agenda` (4). 1 "Define hallucination and its four types." (five term pills) 2 "Check a claim against its source passage." 3 "Compare repeated runs, model judges, human spot checks." 4 "Repair the answer before it is released." | this plan | none |
| 3 | teaching | 8.5: hallucination and four working types, each with its check, then applied to the HR policy assistant | `definition` | Phase 1: "Hallucination" with its definition. Phase 2: cards "Fabricated fact" ("Find the event") and "Wrong attribution" ("Open the named source"). Phase 3: cards "Unsupported inference" ("Find the premise") and "Outdated information" ("Compare the dates"). Phase 4: a small "Draft answer" with one lit line. | S62, "unsupported or contradictory claims"; S64, taxonomy of hallucination and outdated knowledge as a cause; the HR policy sentences and their checks are illustrative | S62 one brief (ChatGPT); S64 one brief (Claude); the four types as working categories with no frequency claim (OD-7); illustrative |
| 4 | teaching | 8.6, first part: verify a claim against its source; demand a locator | `process` | Phase 1: five unticked boxes "Entity", "Date", "Quantity", "Scope", "Speaker" beside an empty passage slot. Phase 2: the carry-over claim travels to "Leave policy", "Travel policy", "HR circulars"; "No passage". Phase 3: stop mark with "Remove, ask HR". | S59, citation quality scored separately from correctness; S61, permission to admit uncertainty, supporting quotes, retract a claim with none; S62, "unsupported or contradictory claims" in grounded output | S59 one brief (ChatGPT); S61 two briefs (Gemini, Claude); S62 one brief (ChatGPT); illustrative for the carry-over case and its documents |
| 5 | teaching | 8.6, second part: checks that sample and judge | `comparison` | Phase 1: the sides "Catches" and "Misses" appear with row "Repeated runs", both cells built. Phase 2: row "Model judge" builds both cells. Phase 3: row "Human spot check" builds both cells. | S53, sampling several responses to flag inconsistent claims; S65, grouping sampled answers by meaning and its limit; S54, "position, verbosity, and self-enhancement biases"; S48, "Combine metrics with human judgment"; S57, validate a judge against human labels | S53 two briefs (ChatGPT, Claude); S65 optional, one brief (Claude); S54 all three briefs; S48 one brief (ChatGPT); S57 one brief (Claude) |
| 6 | teaching | 8.7: remediate before release | `process` | Phase 1: the answer card moves through "Ground", "Tighten", "Allow unknown", "Review checklist". Phase 2: it returns with the unsupported cause labelled "Hypothesis to test". Phase 3: loop arrow to "Recompute both scores". | S61, permission to admit uncertainty and grounding in quotes; S46, state the goal and permit abstention; S3, "reward guessing over acknowledging uncertainty", and its September 2025 example; the five checklist items are illustrative teaching choices; that grounding reduces unsupported claims and does not remove them is stated as practice | S61 two briefs (Gemini, Claude); S46 one brief (Gemini, per the register); S3 all three briefs; checklist one brief (ChatGPT), illustrative |
| 7 | summary | recap | `summary` (5) | The points build one per line in the order taught, then all light together for the hand-off. The small draft answer with its lit line, the running object from scene 3, anchors the corner. | this plan | none |
| 8 | module close | the module's idea, one takeaway per reader | `close` | Tagline carries the big idea. Three columns build left to right: "Developers and software engineers", "Data, ML and cloud engineers", "Architects and consultants who code". Each column carries one line of up to eight words. | ../segment-plan.md module close (big idea and the three reader lines), trimmed to fit 150 words | program practice |
| 9 | landing | one small habit, held | `landing` | One observation builds clause by clause: "Write the success line first." then "One thing a reviewer could check." The final picture holds. | ../segment-plan.md landing line | program practice |

Folded in: the reason models guess (accuracy-only scoring gives abstention no credit) is scene 6's narration, where it justifies permitting "I do not know"; no publisher's example is spoken. Demanding citations (8.6) is spoken in scene 4. The five checklist items are spoken in scene 6 and appear as one station on the path. S60 is not used: a 2024 evaluation cannot describe current conditions.

Close on-screen text (trimmed from the module close in ../segment-plan.md): tagline "Value follows the goal we write and the evidence we check." Column lines: "Ask questions that separate symptom from cause." (developers and software engineers); "Explain model behaviour; choose prompt, workflow or agent." (data, ML and cloud engineers); "Score answers by fact; name what is unchecked." (architects and consultants who code).

## 7. Narration progression

Scene 1 states the failure, names hallucination and ends on the question. Scene 2 gives the order: taxonomy, verification against the source, the three sampling and judging checks, remediation.

Scene 3 defines hallucination and the four types first (fabricated fact, wrong attribution, unsupported inference, outdated information), each with its check. Only then does the policy assistant arrive, with the carry-over sentence and a variant of each type: a circular HR never issued, a date credited to the travel policy, late approvals treated as a rule, a superseded leave policy quoted.

Scene 4 defines the five attributes of a matching passage and the locator rule, then shows the carry-over claim failing against the leave policy, travel policy and HR circulars: the date comes out and the policy owner is asked.

Scene 5 covers self-consistency (misses systematic errors), LLM as judge (position, verbosity and self-enhancement bias; calibrate against expert labels) and human spot checks (nothing about unsampled claims). In the assistant, repeated runs could agree on an unsupported date.

Scene 6 gives grounding, a tighter Goal, Context, Success, permitted abstention and the five-item checklist, then restates a claimed rejection cause (missing receipt) as a hypothesis for the rejection code to confirm.

Scene 7 restates the points in new words and hands off to the principle behind the module. Scene 8 speaks the big idea and three reader lines. Scene 9 speaks the landing and nothing after it.

First definitions: hallucination and its four types in scene 3; locator and five source checks in scene 4; the three checks in scene 5; the checklist in scene 6.

## 8. Proposed visuals

Palette from the template only. Stop, success and warning colours appear only for the stop mark in scene 4.

1. Cover: draft answer lines, a stack of source documents, ties from every line but one.
2. Agenda: four numbered chips; the first carries five pills.
3. Definition: "Hallucination" with its definition, four cards in two pairs, then a small draft answer as the example object.
4. Process: five boxes for a matching passage, the claim travelling to three documents, none lighting, a stop mark.
5. Comparison: "Catches" and "Misses" by three rows.
6. Process: an answer card passes four stations, returns with a hypothesis, loops back to rescoring.
7. Summary: five lines, one per point.
8. Close: three columns, one per reader.
9. Landing: one observation built clause by clause.

## 9. Animation reveal sequence

1. Cover: lines and documents on the gold-set sentence; the lit line on the unsupported claim; "Outside the gold set" on the closing question.
2. Agenda: each chip on the line that speaks its action; pills on the lines naming each term.
3. Definition: term and definition first; each card on the line that defines its type; the draft answer on the line that introduces the assistant.
4. Process: boxes as entity, date, quantity, scope and speaker are named; claim and documents on the search line; stop mark on the removal line.
5. Comparison: one row per check, the Misses cell on the line that gives the blind spot.
6. Process: stations on the four step lines; the hypothesis on the receipt line; loop arrow on the recompute line.
7. Summary: one point per line; all light on the hand-off.
8. Close: tagline with the first line; each column on its reader's line.
9. Landing: clause by clause, then hold.

## 10. Worked examples

Every sentence is illustrative.

1. The four types (scene 3). The policy assistant drafts "Unused leave carries over until the end of March." Variants: a circular HR never issued (fabricated; search for the original), the date credited to a travel policy that never mentions leave (wrong attribution; open it), frequent late approvals treated as a rule (unsupported inference; ask for the premise), a superseded leave policy quoted (outdated; compare effective dates). No frequency claim.
2. The carry-over claim (scene 4). Search the leave policy, travel policy and HR circulars for a passage agreeing on entity, date, quantity, scope and speaker. None states a carry-over deadline, so the date is removed and the policy owner asked.
3. The three checks (scene 5). Repeated runs could all repeat the date; agreement supplies no evidence.
4. Remediation (scene 6). "A travel claim failed for a missing receipt" is an asserted cause, held as a hypothesis until the rejection code confirms it. Then the five checks: source, locator, speaker and date or unknown; claims outside the gold set checked; unsupported causes as hypotheses; precision and recall recomputed; an authorised reviewer resolves or accepts the rest.

## 11. Source references

| Id | Source (title, publisher) | URL | Published | Last updated | Used for (scene) | Documented, illustrative or lesson |
|---|---|---|---|---|---|---|
| S3 | Why language models hallucinate, OpenAI | https://openai.com/index/why-language-models-hallucinate/ | 2025-09-05 | undated | guessing rewarded by accuracy-only scoring; abstention (6) | documented |
| S46 | Prompt design strategies, Google (Gemini API) | https://ai.google.dev/gemini-api/docs/prompting-strategies | undated | 2026-10-13 | state the goal; documents before instructions; permit abstention (6) | lesson |
| S48 | Evaluation best practices, OpenAI Developers | https://developers.openai.com/api/docs/guides/evaluation-best-practices | undated | undated | combine metrics with human judgement (5) | lesson |
| S53 | SelfCheckGPT (Manakul, Liusie, Gales), arXiv, EMNLP 2023 | https://arxiv.org/abs/2303.08896 | 2023-03-15 | 2023-10-11 | sampling several answers to flag inconsistent claims (5) | lesson |
| S54 | Judging LLM-as-a-Judge with MT-Bench and Chatbot Arena (Zheng et al.), arXiv, NeurIPS 2023 | https://arxiv.org/abs/2306.05685 | 2023-06-09 | 2023-12-24 | judge biases for position, verbosity and self-enhancement (5) | documented |
| S57 | AI Evals: everything you need to know (Husain and Shankar), hamel.dev | https://hamel.dev/blog/posts/evals-faq/ | 2026-09-18 | 2026-11-28 | validate a judge against human labels; build from real failures (5) | lesson |
| S59 | Enabling LLMs to Generate Text with Citations (ALCE, Gao et al.), arXiv, EMNLP 2023 | https://arxiv.org/abs/2305.14627 | 2023-05-24 | 2023-10-31 | fluency, correctness and citation quality scored separately (4) | documented |
| S60 | Hallucination-Free? Assessing the reliability of leading AI legal research tools (Magesh et al.), arXiv | https://arxiv.org/abs/2405.20362 | 2024-05-30 | v1 | not used: a 2024 evaluation cannot describe current conditions, and the evidence window is 12 months | documented |
| S61 | Reduce hallucinations, Anthropic Claude Platform Docs | https://platform.claude.com/docs/en/test-and-evaluate/strengthen-guardrails/reduce-hallucinations | undated | undated | allow "I don't know"; ground in quotes; verify (4, 6) | lesson |
| S62 | RAGTruth (Niu et al.), arXiv | https://arxiv.org/abs/2401.00396 | 2023-12-31 | 2024-05-17 | unsupported and contradictory claims in grounded output (3, 4) | documented |
| S64 | A Survey on Hallucination in Large Language Models (Huang et al.), arXiv, ACM TOIS | https://arxiv.org/abs/2311.05232 | 2023-11-09 | 2024-11-19 | taxonomy of hallucination; outdated knowledge as a cause (3) | lesson |
| S65 | Detecting hallucinations in large language models using semantic entropy (Farquhar et al.), Nature | https://pmc.ncbi.nlm.nih.gov/articles/PMC11186750 | 2024-06-19 | undated | optional: consistency-based detection and its limit (5) | documented |
| S84 | Unit inputs: Week 1 case overview (COO, claims "too slow", rising complaints, regulator, board, no numbers, process detail or named owner), the program | `FDE/module-inputs.md` | 2026-12-24 | n/a | not spoken in this video; the module close idea only | program text |

MONITOR flags: none placed on a scene. The optional system-card figure on per-claim against per-response error is omitted: it is a product fact older than six months, names a model, and rests on one brief. S60 is not used: its 2024 figures fall outside the 12-month evidence window, and the reason the repaired answer still gets a reviewer is stated as practice. S61 and S48 are undated pages used for concepts only. S3 and S65 are foundational and are told as what the original work measured, with their scope.
Pronunciations: HR is read H R. LLM is read L L M. ML is read M L. AI is read as letters.

## 12. Estimated duration

Estimated runtime: about 7.9 minutes of segment narration at 150 words per minute (1,186 words over 9 scenes), before the intro and outro. Scene words: cover 97, agenda 78, hallucination and its types 196, verification 178, sampling and judging 173, remediation 188, summary 111, module close 133, landing 32.

## 13. Key principles

- A hallucination is a statement presented as fact without adequate support or in conflict with the evidence, and we work with four kinds, each tied to a check.
- We check a claim by opening the exact passage in a permitted source and reading entity, date, quantity, scope and speaker.
- Repeated runs, a model judge and a human spot check each catch something and each leave something unchecked.
- We repair an answer before it is shared by grounding it, permitting "I do not know" and turning unsupported causes into hypotheses we can test.
- The value of an agent's work depends on the goal we write, what we find out and what we check.

## 14. Connection to subsequent learning

The module's concepts are the material the practice and mentored work that follows draws on, in content terms only: the Goal, Context, Success pattern, the discovery questions, the scoring arithmetic, the source checks and the repair habit. The close names what each kind of reader can now do with them. Narration says none of this about later work; the summary hands off to the close by content, and the landing line carries no forward pointer.
