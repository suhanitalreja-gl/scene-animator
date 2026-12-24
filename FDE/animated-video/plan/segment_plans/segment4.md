# Segment 4 plan: Goals Before Steps

Profile: `fde`. Unit: `FDE`. Segment 4 of 9. Topic 4 of the unit's inputs (`FDE/module-inputs.md`). The module-level plan is `../segment-plan.md`; this file is the only plan the segment's worker receives.

## 1. Learner-facing title

Goals Before Steps

## 2. Learning objectives

After this video a learner can:

- Explain why a useful first answer from an agentic assistant is a milestone and a baseline, and say what that answer leaves unproven (outcome 4, first half: prompting or interacting with an agentic LLM as the first accomplishment).
- Compare an instruction-style prompt with a goal-style prompt, and say when explicit steps remain the right choice (outcome 4, second half: why goal-oriented prompting is the preferred mode to prompt agents).
- Describe delegation with explicit limits: what a capable colleague needs to hear, and what stays with the application and the client (outcome 4).
- Name what a vague request leaves undecided and how an agent fills the gap (outcome 4).

This video carries outcome 4 whole. The three parts of a goal-style prompt, and the work of writing one, belong to the neighbouring content on the pattern itself.

## 3. Conceptual scope

- Topic and subtopics taught (the inputs' wording): Topic 4, Why Goal-Oriented Prompting Is the Preferred Mode for Agents. 4.1 Prompting as the first milestone: getting useful output just by interacting with an agentic LLM. 4.2 Instruction-style vs. goal-style prompting: why scripting each step underuses an agent and makes it brittle. 4.3 Delegation instead of dictation: treating the agent like a capable colleague who needs the outcome, not the keystrokes. 4.4 What goes wrong with vague prompts: under-specified goals, invented assumptions, and the agent stopping too early or too late.
- Out of scope for this video: the three named parts of a goal-style prompt and how to write each; how to choose between a prompt, a fixed workflow and an agent; the discovery interview that finds out what the client means; scoring answers against a gold set.
- Deferred work this video must not touch: the hands-on exercise on sending prompts to deployed models and comparing a plain prompt with a structured one; the hands-on exercise on scoring outputs; the Mentored Learning Session business case work and its deliverable. Nothing in this video describes the learner doing any of these.
- Platform content: none: provider-neutral.
- Assumed from earlier: an agent is a system that plans and acts through tools across several steps; the agent loop and its stopping conditions; a model call is a single request and answer; the context window is finite and the agent works only from what it is given.

## 4. Opening business scenario

Healthcare, illustrative: request summarisation for prior authorisation (the approval a health insurer requires before paying for certain treatments). The client is a health insurer; a clinical reviewer judges a forty-page request (illustrative) against five coverage criteria, and an agent is asked to summarise it. The case has no real client and no other figures. It is introduced as a case to consider in scene 3 and returns in scenes 4, 5 and 6. It replaces the insurer claims case so that each video has its own example.

The cover carries no example: an underspecified request to an agent with tool access returns a fluent result for a task nobody intended.

## 5. Storyline

An underspecified request returns a fluent result for an unintended task, because one ambiguous term had two readings. The handle is steps against goals, and the question is how to specify a task for an agent that plans its own actions. A first useful result is the milestone and the baseline, shown on the one-page prior-authorisation summary; it establishes neither accuracy on other requests nor production readiness. Improving on it means choosing between an instruction-style and a goal-style prompt. Goal-style is the default for open-ended work, explicit steps stay where order or policy is mandatory, and no controlled study ranks the two. Delegation fixes outcome and limits and leaves the execution path; the application enforces permissions and the client keeps the decision. A vague request leaves target, measure and stopping rule to the model. The summary hands off to the three parts of a well-formed goal-style prompt.

## 6. Scene-by-scene plan

| Scene | Beat | Content signal | Layout | On screen, phase by phase | Narration draws from (source id, first words of passage) | Provenance |
|---|---|---|---|---|---|---|
| 1 | experience | an underspecified request returns a fluent result for an unintended task | `cover` | Phase 1: the title "Goals Before Steps"; a person labelled "Us" beside a card of three short lines, labelled "Quick request". Phase 2: a bot reads and a document labelled "Confident answer" comes back; one word on the request card is circled, labelled "Its own meaning". Phase 3: the handle "Steps against goals" appears, then the question "How should we ask?" holds. | this plan | none |
| 2 | agenda | segment agenda | `agenda` | "In this video we will:" five numbered chips, one per spoken item. (1) "Define the terms for asking an assistant that can act." (2) "Explain what a first useful answer proves and leaves open." (3) "Compare when each prompt style fits the work." (4) "Describe delegation with explicit limits." (5) "Name what a vague request leaves undecided." Item 1 shows five small pills in the order scenes 3, 4 and 5 define them: "Milestone", "Baseline", "Instruction-style prompt", "Goal-style prompt", "Delegation". | this plan | none |
| 3 | teaching | the first milestone and what it proves (4.1) | `process` | Phase 1: a person labelled "Us" hands a short request to a bot; dotted path to a one-page summary. Phase 2: the summary opens into two columns, "What the file states" and "Still open". Phase 3: a flag labelled "Baseline" lands; two small yellow badges, "Accuracy unproven" and "Production unproven". | S20, simplest approach first; ChatGPT brief, one-page draft and what a useful draft does not prove | all three briefs (simple baseline); program practice (OD-4); illustrative (the case and summary) |
| 4 | teaching | goal-style and instruction-style prompts defined and compared (4.2) | `comparison` | Phase 1: left card "Instruction-style prompt" with "Steps and their order", "Fits fixed procedures", "Breaks when inputs change". Phase 2: right card "Goal-style prompt" with "Outcome and limits", "Fits open work", "Route left open". Phase 3: on the comparing line both cards light and a thin line joins them. | S44, match specificity to fragility and variability; S40, over-specific guidance can hinder; S43, performance fell as requirements accumulated | all three briefs (the tension, no controlled study); one brief for S40; two for S43; one for S44; MONITOR for S40 |
| 5 | teaching | delegation with explicit limits (4.3) | `definition` | Phase 1: large label "Delegation"; definition label "Outcome and limits, not keystrokes". Phase 2: a person hands a document to a bot; five rows: "Decision to inform", "Reader", "Sources", "Forbidden actions", "When to come back". Phase 3: the rows dim; badges "Application enforces permissions" and "Client keeps the decision". | S38, colleague test (not attributed in speech); ChatGPT brief, the five items, permissions and the client's decision | all three briefs (colleague framing); one brief (ChatGPT) for the five items; illustrative (the delegation) |
| 6 | teaching | what a vague request leaves undecided (4.4) | `process` | Phase 1: a request card "Summarise this request" forks along three dotted paths to "Clinical history", "Criteria evidence", "Missing documents"; a bot marker takes one path. Phase 2: the readings fade; three dashed slots "Target", "Measure", "Stopping rule" appear and the bot fills each with a default. | S41, S42, S43; ChatGPT brief on mistimed questions and other causes of early or late stopping | S41 one brief (ChatGPT); S42 one brief (Claude); illustrative (the readings) |
| 7 | summary | recap and hand-off | `summary` | Four short tiles build one per spoken point, with the one-page summary from scene 3 as a small anchor beside them: "Milestone and baseline", "Steps against goals", "Precision on outcome and limits", "Target, measure, stopping rule". All four stay lit for the tip and the hand-off. | this plan | none |

Folded in: mistimed questions and stopping too early or too late (subtopic 4.4) are carried by scene 6's narration only, over the held slots. No company is named in speech; sources stay in the spec and provenance.

## 7. Narration progression

Scene 1 states the problem: an underspecified request, a fluent result for an unintended task, a fault in specification. It names steps against goals and asks how to specify a task for an agent that plans its own actions.

Scene 2 lists five parts in the order they arise in delivery work.

Scene 3 defines milestone and baseline and gives the reason to start simple, then introduces the prior-authorisation case: forty-page request, five criteria, one-page summary separating what the file states from what remains open. It establishes neither accuracy on other requests nor production readiness. It asks how to specify the task so the next result improves.

Scene 4 defines both prompt styles, gives the reason goal-style is the default and where steps stay, contrasts the two on the summary (extract, list, fill a template; against evidence for and against each criterion, cited by page, citations verified), states that no controlled study ranks them, and that over-specific guidance can degrade results. It asks what the prompt must still fix.

Scene 5 defines delegation, gives the colleague test and five items, then applies them to the reviewer's authorisation decision. Permissions are enforced by the application and the client keeps the decision.

Scene 6 shows target, measure and stopping rule left open in a request to summarise the file, with the two benchmarks and their limits.

Scene 7 restates the four points, gives one practical tip and hands off to the three parts of a goal-style prompt.

## 8. Proposed visuals

Scene 1: title, person, three-line request card, bot and answer document, one word circled.

Scene 2: five numbered chips, the five terms as pills under the first.

Scene 3: a process path: ask, summarise, read, baseline, with two yellow badges for what stays unproven.

Scene 4: two facing cards, three rows each.

Scene 5: the term, then a person, a five-row document and a bot, then two badges.

Scene 6: a request card forking into three readings, then three empty slots.

Scene 7: four tiles in the order taught, with the one-page summary as anchor.

## 9. Animation reveal sequence

Scene 1. Phase 1: the title, then the person and the request card, on the opening line about typing a quick request. Phase 2: the bot and the answer document on the line about the confident answer; the word is circled on the line that says the assistant chose its own meaning. Phase 3: the handle on the line that names steps against goals; the question label on the last line, and it holds.

Scene 2. Five chips appear one per spoken item. The five term pills appear under the first chip, one per term, on the line that names the definitions.

Scene 3. Phase 1 on the line that hands the request to the assistant (person, bot, dotted path, summary). Phase 2 on the line that names what the file states (the summary opens, left column first, right column on the line about what stays open). Phase 3 on the line that names the baseline (flag lands), then the two yellow badges on the line that says what the milestone proves nothing about.

Scene 4. Phase 1: the left card builds one row per line, ending on the line about steps staying right where order is mandatory (caption fades in). Phase 2: the left card dims slightly and the right card builds one row per line. Phase 3: on the line that says no study ranks the two, both cards light and the thin line joins them.

Scene 5. Phase 1: the term on the line that names delegation, the definition label on the next line. Phase 2: the document and the five rows, one per line, in the order the narration lists them (decision, reader, sources, forbidden actions, return trigger). Phase 3: the rows dim on the line that says precision sits on the outcome and the limits; the two badges appear on the lines about permissions and about the client's decision.

Scene 6. Phase 1: the request card on the line that names the request; the three readings, one per line, as the narration names clinical history, criteria evidence and missing documents; the marker takes one path on the line about an unflagged choice. Phase 2: the readings fade; the three slots appear one per line as target, measure and stopping rule are named; the bot fills each on the line about plausible readings. The slots then hold, with nothing new on screen, through the lines about mistimed questions and stopping too early or too late.

Scene 7. Four tiles, one per spoken point, in the order taught. All four stay lit on the tip and the hand-off line.

## 10. Worked examples

One example, prior-authorisation request summaries, all illustrative.

Scene 3: a clinical reviewer judges a forty-page request against five coverage criteria; the agent returns a one-page summary separating stated facts from open items (criteria without evidence, missing records). It is a checkable baseline and proves neither accuracy on other requests nor production readiness.

Scene 4: instruction-style: extract the diagnosis, list prior treatments, fill a template. Goal-style: evidence for and against each of the five criteria, cited by page. Mandatory step kept: verify every citation before release.

Scene 5: the work informs the reviewer's authorisation decision; the reviewer is the reader; sources are the request, clinical notes and coverage policy; missing evidence is marked; patient records are queried only after asking; output is a draft.

Scene 6: "summarise this file" could target clinical history, criteria evidence or missing documents; the measure could be brevity, completeness or traceability; the run could stop at the attachments or continue into the patient record system.

## 11. Source references

| Id | Source (title, publisher) | URL | Published | Last updated | Used for (scene) | Documented, illustrative or lesson |
|---|---|---|---|---|---|---|
| S20 | Building effective agents (E. Schluntz and B. Zhang), Anthropic | https://www.anthropic.com/research/building-effective-agents | 2024-12-19 | modification noted, date not captured | start with simple prompts, simplest solution first (scene 3) | lesson |
| S38 | Prompting best practices, Anthropic Claude Platform Docs | https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/claude-prompting-best-practices | undated | undated | brief a capable new colleague; give the reason for a rule (scenes 4, 5) | lesson |
| S39 | Reasoning best practices, OpenAI Developers | https://developers.openai.com/api/docs/guides/reasoning-best-practices | undated | undated | keep prompts clear and direct; state the end goal (scene 4) | lesson |
| S40 | Rethinking skills and prompts for GPT-6 Astra (E. Provencher), OpenAI Developers blog | https://developers.openai.com/blog/rethinking-skills-and-prompts-for-gpt-6-astra | 2026-09-11 | undated | over-specific guidance can hinder results with one model (scene 4) | documented |
| S41 | Ambig-DS: benchmark for task-framing ambiguity in data-science agents (Stoisser et al.), arXiv | https://arxiv.org/abs/2605.09698 | 2026-05-10 | undated | ambiguity lowered performance across 51 target tasks and 61 objective tasks and five agents (scene 6) | documented |
| S42 | Ambig-SWE (Vijayvargiya et al.), arXiv | https://arxiv.org/abs/2502.13069 | 2025-02 (v3 2026-02-21) | 2026-02-21 | agents rarely ask questions unprompted on underspecified input (scene 6) | documented |
| S43 | What Prompts Don't Say (Yang et al.), arXiv, ACL Findings 2026 | https://arxiv.org/abs/2505.13360 | 2025-05 (v2 2025-10-07) | 2025-10-07 | unspecified requirements are dropped; over-specifying can also lower performance (scenes 4, 6) | documented |
| S44 | Skill authoring best practices, Anthropic Claude Platform Docs | https://platform.claude.com/docs/en/agents-and-tools/agent-skills/best-practices | undated | undated | degrees of freedom: match specificity to fragility (scene 4) | lesson |

MONITOR flags: S40 is a single dated blog post about one model (scene 4): the claim is scoped to "some models" in narration, with no company named, and re-read on the recording date. S42 and S43 rest on single or two-brief readings and are scoped to software tasks. No other MONITOR claim.
Pronunciations: Ambig-DS and Ambig-SWE are never spoken; the narration says "a benchmark of data-science agents" and "a benchmark of software tasks".

## 12. Estimated duration

About 7.1 minutes at 150 words per minute (about 1,070 words over 7 scenes). Scene budgets: scene 1, 100; scene 2, 75; scene 3, 180; scene 4, 205; scene 5, 185; scene 6, 200; scene 7, 125.

## 13. Key principles

- A useful first answer is a milestone and a baseline, and it proves neither a root cause nor a working production workflow.
- A goal-style prompt states the outcome and the limits and leaves the route to the agent.
- Explicit steps stay right where order or policy is mandatory.
- Delegating to an agent asks for more precision on the outcome and the limits, and leaves the path open.
- A vague request leaves the target, the measure and the stopping rule undecided, and the agent commits to a plausible reading without flagging it.

## 14. Connection to subsequent learning

The three parts of a good goal-style prompt come next: the outcome and the decision it serves, the background and sources the agent should use and trust, and a condition a reviewer can inspect. Later content decides when a prompt of this kind is all a problem needs, and how a discovery conversation with the client finds out which target, which measure and which stopping rule the client means.
