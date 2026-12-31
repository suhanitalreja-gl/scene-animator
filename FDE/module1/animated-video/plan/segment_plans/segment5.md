# Segment 5 plan: Goal, Context, Success

Profile: `fde`. Unit: `FDE`. Segment 5 of 9. Topic 5 of the unit's inputs. The module-level plan is `../segment-plan.md`; this file is the only plan the segment's worker receives.

## 1. Learner-facing title

Goal, Context, Success

## 2. Learning objectives

After this video a learner can:

- Define Goal, Context and Success as the three parts of a goal-oriented prompt, with clear goals, constraints, sources and a definition of success (outcome 5).
- Rewrite a weak request for a KYC review memo into a request with a Goal, a Context and a Success condition (outcome 5).
- Diagnose a weak result and trace it to the missing part, and say what the tracing cannot establish (outcome 5).

This video carries the concept side of outcome 5. Writing and sending a prompt of the learner's own belongs to the deferred hands-on work; this video never describes it.

## 3. Conceptual scope

- Topic and subtopics taught (the inputs' wording): Topic 5, The GCS Pattern (Goal-Context-Success). 5.1 Goal: a clear, single, outcome-focused objective. 5.2 Context: background, audience, constraints (scope, format, tone, what to avoid) and sources (what the agent should use and trust). 5.3 Success criteria: a concrete, checkable definition of "done". 5.4 Anatomy of a GCS prompt: templates, plus worked examples before and after rewriting. 5.5 Iterating on GCS prompts: diagnosing a weak output and tracing it back to a missing G, C or S.
- Out of scope for this video: why goal-style requests suit agents (taught before this content); choosing between a prompt, a fixed workflow and an agent; the discovery interview and how its answers feed the three parts; scoring answers with precision and recall; checking claims for hallucination.
- Deferred work this video must not touch: the hands-on exercise on sending prompts to deployed models and comparing a plain prompt with a structured one; the hands-on exercise on scoring outputs; the Mentored Learning Session business case work and its deliverable. The KYC memo rewrites here are the narrator's own demonstration of the concept.
- Platform content: none: provider-neutral.
- Assumed from earlier: an agent plans and acts through tools across several steps; a goal-style prompt states the outcome and the limits and leaves the route to the agent; delegation puts precision on the outcome and the limits; a vague request leaves the target, the measure and the stopping rule open; the context window is finite, and the order of material inside it matters.

## 4. Opening business scenario

Example: finance KYC review memo (yaml key `example`). Illustrative throughout and attributed to no client.

The cover states the engineering failure only: a delegated task comes back fluent and well structured, the person who asked rejects it, and the request never stated its acceptance criteria. No characters, product or figures. The handle is "what a request has to hold".

The case arrives in scene 3: the periodic review a bank runs under its Know Your Customer (KYC) obligations. A business customer declared an expected monthly turnover of 200,000 dollars at onboarding and has averaged about 500,000 a month over the last six months (both figures illustrative). An analyst sends an agent one line: "review this customer and fix our onboarding checks".

## 5. Storyline

The cover names the failure (unstated acceptance criteria, so the agent fills the gaps with assumptions) and asks what a request must hold so a reviewer can check the result. A request has three parts. The Goal is one outcome and the decision it serves. The Context holds the background, the reader, the scope, the format, the tone, the exclusions and the sources, each with the role it can play. The Success condition is a set of criteria a reviewer can verify: required content, evidence, handling of unknowns and the stopping point. From scene 3 on, the KYC review memo is the one example. We build the three parts on it, combine them into a template and a rewrite of a weak request, and compare the two versions on the same evidence before claiming an improvement. When a result is weak, we trace the failed check to a part, change one thing and rerun comparable cases. The tracing is a heuristic. The summary hands off to when a prompt like this is all a problem needs.

## 6. Scene-by-scene plan

| Scene | Beat | Content signal | Layout | On screen, phase by phase | Narration draws from | Provenance |
|---|---|---|---|---|---|---|
| 1 | experience | a fluent result is rejected because the request never stated acceptance criteria | `cover` | Title; "Request" card out, "Result" document back; label "Result rejected" on the Result, "Which part was missing?" on the Request; the handle, then the question. | this plan | none |
| 2 | agenda | segment agenda | `agenda` | Three numbered chips: "Define Goal, Context and Success." with three term pills; "Rewrite a weak KYC memo request."; "Trace a weak result to its missing part." | this plan | none |
| 3 | teaching | Goal defined (5.1) | `definition` | "Goal" and "One outcome, one decision"; a "Before" card splits to "Review this customer" and "Fix onboarding checks"; an "After" card "Escalate or not" with one arrow to "Compliance officer". | S39, S45, S46, S38; ChatGPT brief (separate goals that need unrelated evidence or owners) | illustrative (the case and rewrite); program practice (single focus) |
| 4 | teaching | Context defined (5.2) | `definition` | "Context"; six pills "Background", "Reader", "Scope", "Format", "Tone", "Avoid"; then "Onboarding file" (Declared profile), "Transaction export" (Recorded activity), "KYC policy" (Required checks). | S38 (give the reason for a rule), S45, S46 (long documents first); ChatGPT brief (a source's role limits what it can establish) | illustrative (documents and roles) |
| 5 | teaching | Success defined (5.3) | `definition` | "Success"; grey card "Make it accurate"; Reviewer and Draft; checks "Document and locator", "Hypotheses labelled", "Evidence against", "Unknowns left unknown", then "Stop after supplied documents". | S39, S47, S48; ChatGPT brief (the four checks) | illustrative; S47 MONITOR |
| 6 | teaching | template and worked rewrite (5.4) | `comparison` | "Before" card with "Analyse these documents."; "After" card with Goal, Context, Success rows and three document shapes; both lit, joined by "Same evidence". | ChatGPT brief (template and rewrite); Gemini brief (sources first) | illustrative; program practice (template) |
| 7 | teaching | diagnose before editing, one change at a time (5.5) | `process` | Weak draft sends three tags to "Goal", "Context", "Success"; loop "Change one thing", "Rerun same cases", "Inspect new failures"; two yellow cards "Passage absent", "Many changes at once". | ChatGPT brief (mapping, caution); S49, S47, S23 | heuristic stated as one; S23 documented simulation, MONITOR |
| 8 | summary | recap and hand-off | `summary` | Four tiles beside a small "Request" card. | this plan | none |

## 7. Narration progression

Scene 1 names the failure in two or three sentences, names the concept (a goal-oriented prompt that makes acceptance criteria explicit) and asks what a request must hold so a reviewer can check the result against it.

Scene 2 lists the three steps in order: define the three parts, rewrite a weak request for a compliance review memo, trace a weak result to its cause.

Scene 3 defines Goal and gives the reason for one outcome and for naming the decision. It then introduces the KYC case with its two illustrative turnover figures, splits "review this customer and fix our onboarding checks" into two outcomes, and restates the first as a one-page review memo so the compliance officer can decide whether to escalate.

Scene 4 defines Context, the six facets, the reason behind a constraint and source roles. The onboarding file records what the customer declared, the transaction export what moved through the account, and the bank's policy the required checks, which is no evidence that anyone performed them. Long documents go above the instruction. No company is named.

Scene 5 defines Success, says why criteria are written before testing and why automated checks need human judgement, then replaces "make the memo accurate" with four checks and a stop rule. No company is named.

Scene 6 states the template, introduces "GCS", and rewrites "Analyse these documents and tell me what's wrong" for the KYC review: documents first, the decision, the reader, three roles, no inferred intent, a likely explanation and a credible alternative with what could disprove each, a locator for every fact. Both versions run on the same evidence and checks before any claim of improvement.

Scene 7 traces a failed check to a part, states the mapping as a heuristic, restores the Goal on a draft memo that proposes onboarding controls, and changes one thing at a time. The November 2026 Anthropic simulation of agent memory (41 of 57 graded facts to 57 of 57, two things changed together) is named because the figures need their owner. Inputs are checked too.

Scene 8 restates the three parts and the diagnosis, gives the tip (rerun the same cases before crediting a change) and hands off to when a problem needs more than a prompt.

Terms first defined: Goal in scene 3, Context in scene 4, Success in scene 5, "GCS" in scene 6. KYC is expanded in scene 3.

## 8. Proposed visuals

Scene 1: a request card goes out and a result document comes back, with the rejection on the result and the question on the request. Scene 2: three numbered chips with the three term pills under the first. Scene 3: a Before card splitting into two arrows, then an After card with one arrow to the compliance officer. Scene 4: six facet pills, then three source documents with role tags. Scene 5: a vague card fades; a reviewer inspects a draft against four checks and a stop rule. Scene 6: one line against three rows, joined by "Same evidence". Scene 7: a fork from a weak draft to the three parts, a loop, then two yellow caution cards. Scene 8: four tiles and a small request card.

## 9. Animation reveal sequence

Each scene reveals its objects in the order of the table in section 6, one per spoken line. Lines with no new object (reasons, the limits of policy as evidence, document order) hold the current picture.

## 10. Worked examples

All illustrative, on one case: the bank's KYC review of a business customer (declared 200,000 dollars a month, recorded about 500,000 over six months).

- Scene 3: two outcomes in one line become one, "prepare a one-page review memo so the compliance officer can decide whether to escalate the customer".
- Scene 4: onboarding file (declared), transaction export (recorded), bank policy (required checks).
- Scene 5: "make the memo accurate" becomes a document and locator for each customer fact, a hypothesis label on each explanation of the gap, evidence against listed, unknowns marked, and a stop after the supplied documents.
- Scene 6: "Analyse these documents and tell me what's wrong" rewritten as Goal, Context and Success.
- Scene 7: a draft memo proposes new onboarding controls and never addresses escalation, so the Goal is restored. Documented caution: the S23 simulation.

## 11. Source references

| Id | Source (title, publisher) | URL | Published | Last updated | Used for (scene) | Documented, illustrative or lesson |
|---|---|---|---|---|---|---|
| S23 | The components of agent memory (L. Martin), Anthropic | https://www.anthropic.com/research/components-of-agent-memory | 2026-11-06 | undated | caution on credit for a gain when several things change (scene 7) | documented |
| S38 | Prompting best practices, Anthropic Claude Platform Docs | https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/claude-prompting-best-practices | undated | undated | be clear and direct; give the reason for a rule (scenes 3, 4) | lesson |
| S39 | Reasoning best practices, OpenAI Developers | https://developers.openai.com/api/docs/guides/reasoning-best-practices | undated | undated | state the end goal (scenes 3, 5) | lesson |
| S45 | Create effective prompts, Microsoft Learn (Copilot for Security) | https://learn.microsoft.com/en-us/copilot/security/prompting-tips | undated | 2026-06-02 | goal, context, expectations, source (scenes 3, 4) | lesson |
| S46 | Prompt design strategies, Google (Gemini API) | https://ai.google.dev/gemini-api/docs/prompting-strategies | undated | 2026-10-13 | state the goal; documents before instructions (scenes 3, 4) | lesson |
| S47 | Define your success criteria, Anthropic Claude Platform Docs | https://platform.claude.com/docs/en/test-and-evaluate/define-success | undated | undated | measurable success criteria before testing a prompt; the test and refine cycle (scenes 5, 7) | lesson |
| S48 | Evaluation best practices, OpenAI Developers | https://developers.openai.com/api/docs/guides/evaluation-best-practices | undated | undated | combine metrics with human judgement (scene 5) | lesson |
| S49 | Conversational Prompt Engineering (Ein-Dor et al.), arXiv | https://arxiv.org/abs/2408.04560 | 2024-08-08 | undated | a model asks questions to shape a prompt; iteration guided by feedback (scene 7) | lesson |

MONITOR flags: S23 is a single-brief simulation (scene 7), so the figures forty-one of fifty-seven and fifty-seven of fifty-seven are re-checked against the brief before narration is written, and what the graded facts measure is stated exactly as the source states it. S47 is undated and one brief did not confirm its currency; it is re-read on the recording date. No other MONITOR claim.
Pronunciations: KYC is read "K Y C". GCS is read "G C S".

## 12. Estimated duration

About 1,250 words over 8 scenes, roughly 8.3 minutes at 150 words per minute. Scenes: 129, 77, 201, 167, 190, 193, 187, 108 words (approximate after final edits). Scene 3 is longest because it defines Goal and introduces the case.

## 13. Key principles

- A request holds three parts: a Goal, a Context and a Success condition.
- A Goal names one outcome and the decision it serves.
- A Context gives the reader and the sources, each with the role it can play, and an intended process is no evidence that cases followed it.
- A Success condition is something a reviewer can inspect, including how unknowns are marked and when to stop.
- We diagnose before editing, change one thing at a time and rerun comparable cases, because a gain after several changes cannot be credited to one.

## 14. Connection to subsequent learning

Next comes the choice of when a request like this is all a problem needs, and when repeated runs, many systems or auditing needs call for a fixed workflow or an agent. After that, the discovery conversation with the client supplies the Goal, the Context and the Success condition in the client's own terms. Later content scores the answers a request like this produces and checks them for claims no source supports.
