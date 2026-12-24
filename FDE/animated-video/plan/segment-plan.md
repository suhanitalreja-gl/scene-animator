# Segment plan: Week 1, Prompting, Discovery and Evaluations

Profile: `fde`. Unit folder: `FDE`, Week 1 of Course 1, Goal-oriented Prompting for Agents. Inputs: `FDE/module-inputs.md`. Briefs read: `research-brief-chatgpt.md`, `research-brief-gemini.md`, `research-brief-claude.md`. All in this folder, `FDE/animated-video/plan/`: reconciliation `reconciliation.md`, source register `source-register.md`, open decisions `open-decisions.md` (the approver settles these at gate 1), coverage `coverage-matrix.md`, and one plan per segment in `segment_plans/`.

Audience: working engineers and technical professionals who already write code (software, data, ML, cloud and platform engineers, and technical consultants who still build) and are moving into client-facing AI delivery. They are comfortable with Python, APIs and the command line. They are new to discovering a client's real problem, agreeing how success is measured, and running an AI solution from that problem through to production and handover.

The module is planned from the unit's learning outcomes and conceptual topics, one video per topic, with one proposed split (topic 8, open decision OD-1). Each topic is taught formally: terms are defined on screen before use, the idea is built before the example, and every subtopic has a scene. Every video runs on the frame cover, agenda, content, summary (the first adds the module objectives scene; the last adds the module close and the landing). Length follows the content, with no minimum and no padding. Each scene is one visual idea built in one to three phases.

One worked example per video, each from a different industry, system and data set (review of 24 December 2026). Videos: 1, insurer claims delay (the Week 1 business case); 2, IT service desk ticket triage; 3, the published ReAct ALFWorld trace; 4, prior-authorisation request summaries (healthcare); 5, a KYC review memo (finance); 6, utility outage and maintenance-log summaries (energy); 7, the insurer case again, because discovery is work on that engagement; 8, e-commerce support ticket classification; 9, an HR leave-and-travel policy assistant. Covers carry no example. Every example other than the published trace is illustrative, and its invented figures are labelled so. The learner's own exercise is deferred and never described.

## Learning outcomes

| LO | After this module, a learner can | Taught in videos |
|---|---|---|
| 1 | Explain how LLMs behave (context windows, reasoning vs non-reasoning vs hybrid models, non-determinism, token cost) | 1 |
| 2 | Understand how Agentic LLMs (or Agents) extend the core capabilities of LLMs, and what agents really are, a model in a loop with tools and memory | 2 |
| 3 | Get a first glimpse of the agent loop: reason, call a tool, read the result, decide the next step, stop | 3 |
| 4 | Understand why merely prompting or interacting with such an Agentic LLM represents the first accomplishment, and then why Goal-oriented Prompting (GCS) is the preferred mode to prompt Agents | 4 |
| 5 | Understand Goal-oriented prompts with the GCS (Goal-Context-Success) pattern, with clear goals, constraints, sources and a definition of success | 5 |
| 6 | Identify examples of business problems where Goal-oriented prompting is enough and additional GenAI workflow building or Agentic workflow building is not required | 6 |
| 7 | Understand the FDE process of running a discovery interview with a client to separate symptoms from root causes, and turn the answers into a GCS prompt (using Discovery as a Meta-prompting approach to hone your GCS prompt) | 7 |
| 8 | Obtain a first understanding of how to evaluate LLM outputs with a gold test-set and fact-level precision and recall, recognise that the gold set only indicates the full scope of the problem, and know how to attempt to identify and remediate hallucinations before outputs are shared | 8, 9 |

Outcomes 4, 5, 7 and 8 contain verbs done in the deferred hands-on and mentored work (send a prompt, run an interview, score outputs). The videos teach the concepts those tasks rest on: the pattern, the question structure, the scoring arithmetic and the checks. They never run or describe the tasks.

## Topic coverage

Each subtopic and its scene appear in `coverage-matrix.md`. Summary:

| Topic (inputs' wording) | Video | Scenes |
|---|---|---|
| 1. How LLMs Behave | 1 | 4 to 9 |
| 2. From LLM to Agent | 2 | 3 to 7 |
| 3. The Agent Loop | 3 | 3 to 7 |
| 4. Why Goal-Oriented Prompting Is the Preferred Mode for Agents | 4 | 3 to 6 |
| 5. The GCS Pattern (Goal–Context–Success) | 5 | 3 to 7 |
| 6. When Goal-Oriented Prompting Is Enough | 6 | 3 to 6 |
| 7. FDE Discovery as Meta-Prompting | 7 | 3 to 7 |
| 8. Evaluating LLM Outputs and Managing Hallucinations | 8 (8.1 to 8.4) and 9 (8.5 to 8.7) | 3 to 7 in each |

## Shape sheet

| Signal | Reading from the briefs |
|---|---|
| Framework cardinality | Topic 1: six peer behaviours, no framework. Topic 2: five parts, one of them a four-stage spectrum (the program's own). Topic 3: five stages of a loop and four exits and four failures. Topic 4: two styles compared. Topic 5: exactly three parts (Goal, Context, Success). Topic 6: five judging criteria and three options. Topic 7: three interview stages and a three-way mapping. Topic 8: two scores, four hallucination types, five checks, four remediation steps. |
| Terms to define | 1: next-token prediction, token, context window, reasoning model, hybrid model, temperature, input and output tokens. 2: agent, tool call, working state, long-term memory. 3: observation, stopping condition, trace. 4: goal-style and instruction-style prompt. 5: Goal, Context, Success. 6: prompt alone, GenAI workflow, agentic workflow. 7: symptom, root cause, Five Whys, KPI, meta-prompting. 8: gold set, atomic fact, precision, recall, hallucination. |
| Chronology | None earned. No timeline scene anywhere. |
| Binaries | Plain model against agent (2). Instruction-style against goal-style (4). Symptom against root cause (7). Precision against recall (8). |
| Worked example | One per video, listed above. Documented evidence alongside: five-against-seven tokens (1), the 1,000-run temperature experiment (1), a documented context-reset account (6). |
| Tensions and costs | Reasoning and long context raise cost and delay (1). Every loop step adds cost and a chance to drift (3). Extra build layers cost more than they return unless measured (6). Every check leaves something unchecked (9). |
| Reversal (click candidates) | Temperature zero is not repeatable (1). Reaching a limit does not mean the task passed (3). Delegation keeps precision on the outcome (4). Outgrowing a prompt does not mean building an agent (6). A short answer scores perfect precision and still fails recall (8). Accuracy-only scoring rewards guessing (9). Full list in `reconciliation.md` section 6. |
| Experience (opening) | Each cover states an engineering problem, with no characters, names or figures, names the concept and asks the question the video answers. The segment plans hold each cover. |
| Audience vocabulary ceiling | Code vocabulary is used without translation. Taught then used: token, context window, tool call, observation, trace, gold set, atomic fact, precision, recall. Delivery vocabulary is explained on first use: discovery, stakeholder, sponsor, baseline, root cause, KPI, success criterion. Kept out: vendor model names, prices, product limits, platform names (OD-10), hiring and market material. Defined once and reused: "GenAI workflow" and "agentic workflow" are defined with the four stages in video 2 and recalled, not redefined, in video 6. |

## Spine

Nine videos, one per conceptual topic in the inputs' order, with topic 8 split by content. Each line: job <- the topic and the brief content it carries.

| # | Title | Job | LOs | Scenes | Est. minutes |
|---|---|---|---|---|---|
| 1 | How Models Behave | definition and mechanism <- topic 1; prediction, tokens, context, reasoning, sampling, cost (reconciliation section 1) | 1 | 10 | 10.1 |
| 2 | From Model to Agent | definition and framework <- topic 2; limits of a plain model, the agent definition, tools, memory, the four stages | 2 | 8 | 8.0 |
| 3 | The Agent Loop | process walkthrough <- topic 3; loop anatomy, observations, exits, failures, a published trace | 3 | 8 | 8.3 |
| 4 | Goals Before Steps | decision and contrast <- topic 4; first milestone, goal-style against instruction-style, delegation, vague requests | 4 | 7 | 7.0 |
| 5 | Goal, Context, Success | framework and worked example <- topic 5; the three parts, a rewrite, diagnosis | 5 | 8 | 8.3 |
| 6 | When a Prompt Suffices | decision <- topic 6; the criteria, the prompt-sized problems, the outgrowing signals, over-engineering | 6 | 7 | 7.0 |
| 7 | Discovery as Meta-Prompting | process walkthrough <- topic 7; the mindset, symptoms and causes, the interview, the mapping to GCS, meta-prompting | 7 | 8 | 8.5 |
| 8 | Building a Gold Set | definition and worked example <- topic 8, first half; why evaluate, the set, precision and recall, the limits | 8 | 8 | 8.9 |
| 9 | Catching Hallucinations | framework and process <- topic 8, second half; the four types, checks, remediation; module close | 8 | 9 | 8.8 |

Total: 73 scenes, about 75 minutes of narration (11,240 words at 150 words a minute). Estimated from the words each plan sets for its scenes; section 12 of each plan holds its arithmetic.

## Segment plans

| # | Segment plan | Scenes, estimated length |
|---|---|---|
| 1 | [How Models Behave](segment_plans/segment1.md) | 10 scenes, 10.1 min |
| 2 | [From Model to Agent](segment_plans/segment2.md) | 8 scenes, 8.0 min |
| 3 | [The Agent Loop](segment_plans/segment3.md) | 8 scenes, 8.3 min |
| 4 | [Goals Before Steps](segment_plans/segment4.md) | 7 scenes, 7.0 min |
| 5 | [Goal, Context, Success](segment_plans/segment5.md) | 8 scenes, 8.3 min |
| 6 | [When a Prompt Suffices](segment_plans/segment6.md) | 7 scenes, 7.0 min |
| 7 | [Discovery as Meta-Prompting](segment_plans/segment7.md) | 8 scenes, 8.5 min |
| 8 | [Building a Gold Set](segment_plans/segment8.md) | 8 scenes, 8.9 min |
| 9 | [Catching Hallucinations](segment_plans/segment9.md) | 9 scenes, 8.8 min |

## Deferred

None of these gets a scene or narration. Another process plans and builds them.

Hands-on exercises:
- Foundry models (Foundry SDK, projects, model deployments, model calls; client documents in the prompt; plain against GCS prompt on the same model)
- Evaluating LLM outputs (gold sets, scoring outputs, precision and recall, pass marks, hallucination checks, token tracking per run)

Mentored Learning Session (MLS) case studies: the Business Case Overview and the learner's session work, held whole as one free-text item (1,200 characters in the inputs file) with the deliverable (a Discovery Brief with a problem hypothesis, a verified client research document and open questions).

Brief passages that describe a learner exercise, kept out of the videos: the brief sections on hands-on bridges and the mentored session in all three briefs ("Comparable requests: keep deployment, documents, tools" in the ChatGPT brief; the discovery-brief deliverable boundary in the same brief; the mentored-session interview script in the Gemini brief; the mentor-plays-COO passage in the Claude brief). The case's own facts (the COO, the claims, the regulator, the board, the missing numbers) are used as the running example. The learner's tasks on it are not. Nor are the learner's documents for it: the insurer's annual report, claims process notes and complaint summaries appear in no video (OD-21). Where a scene needs source documents, it uses illustrative stand-ins, the same in every video: Meeting notes (what the COO said), Claims export (what the claims system recorded), Service standard (the intended route) and Complaints register (the complaints log, read-only).

## Module close (final video only)

- Big idea, stated once: An agent works toward whatever goal we hand it, so the value of its work depends on the goal, context and success test we write, on what we find out from the client before writing them, and on the evidence we check before anyone relies on the result.
- After this module, a developer or software engineer moving into client-facing work can ask the questions that separate a client's symptom from its cause, and turn the answers into a goal, context and success prompt a reviewer could test.
- After this module, a data, ML or cloud engineer adding agentic AI to their stack can explain how a model behaves and how an agent loop runs and stops, and can choose between a prompt, a fixed workflow and an agent for a given problem.
- After this module, a solution architect or technical consultant who still codes can score an answer with fact-level precision and recall against a gold set, and can say what that score leaves unchecked.
- Landing line: Before the next client meeting, we write the success line first: the one thing a reviewer could check to say the work is done.

The three takeaways describe what the learner can now do. They never describe or refer to the deferred work.

## Checks run before presenting this plan

Run on 24 December 2026, after the review fixes.

- [x] every conceptual topic has a video, in the inputs' order; one topic (8) is split by content and the split is open decision OD-1
- [x] every subtopic has a scene (`coverage-matrix.md`); every learning outcome has a video
- [x] every video has a cover, an agenda as scene 2, at most nine content scenes including the cover, and a summary
- [x] every agenda's header is "In this video we will:" and its definitions item names its terms as pills, in the order the scenes define them
- [x] every content scene names one visual idea, built in one to three phases; what was moved off screen is recorded under "Folded in" in each plan
- [ ] every label is one to four words (spot-checked, not counted label by label; the animation worker's checker enforces it)
- [x] no scene breaks a rule in the profile's `writing.md`; every cover states an engineering problem with no characters or figures, and each video has its own example
- [x] video 1 scene 1 names an experience, not a product; video 1 carries the module objectives scene
- [x] every video has its own file in `segment_plans/`, complete for that video alone
- [x] every content scene names a passage by its first words or a source id, never a heading (agenda and summary excepted)
- [x] one `landing` scene, on the module's last scene (video 9)
- [x] every MONITOR claim on a scene is marked in its plan
- [x] each video within the profile's limits by the runtime arithmetic (video 1 at 10.1 minutes, above the advised ten and under the twelve-minute stop, OD-2)
- [x] every deferred item is listed under "Deferred"; no scene and no narration carries one
