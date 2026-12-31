# Segment 6 plan: When a Prompt Suffices

Profile: `fde`. Unit: `FDE`. Segment 6 of 9. Topic 6 of the unit's inputs (`FDE/module-inputs.md`). The module-level plan is ../segment-plan.md; this file is the only plan the segment's worker receives.

## 1. Learner-facing title

When a Prompt Suffices

## 2. Learning objectives

After this video a learner can:

- Define a prompt alone, and say what separates it from a GenAI workflow and an agentic workflow (outcome 6, subtopic 6.1).
- Judge a business problem on five criteria: frequency, volume, integrations, need for determinism and risk (outcome 6, 6.1).
- Identify business problems where a goal-oriented prompt is enough and no workflow or agent build is required (outcome 6, 6.2).
- Recognise the signals that a prompt has been outgrown, and name what each signal points to (outcome 6, 6.3).
- Explain why extra build layers carry a cost, and say when an extra stage earns its place (outcome 6, 6.4).

This video carries the whole of outcome 6. The hands-on work that follows the module uses the same judgment on the learner's own material; this video never describes it.

## 3. Conceptual scope

- Topic and subtopics taught (the inputs' wording):
  - 6.1 Decision framework: prompt alone vs. GenAI workflow vs. agentic workflow (judged on frequency, volume, integrations, need for determinism, and risk)
  - 6.2 Business problems where a prompt is enough: for example research briefs, document summaries and comparisons, drafting communications, one-off data analysis, policy Q&A, meeting synthesis
  - 6.3 Signals that you've outgrown a prompt: repeated runs, many systems involved, auditability needs, strict SLAs
  - 6.4 Over-engineering as an anti-pattern: the cost of building workflows nobody needed
- Out of scope for this video: how to build a workflow or an agent; the structure of a goal, context and success prompt (taught earlier); how to find out what the client's problem is (taught next, by content); scoring answers against a reference set; vendor model comparisons, prices and platform features.
- Deferred work this video must not touch: the two hands-on exercises and the mentored case-study session listed under "Deferred" in ../segment-plan.md. No scene describes a learner exercise, a mentor, a supplied document set or a deliverable.
- Platform content: none: provider-neutral.
- Assumed from earlier: a model call is one request and one answer; an agent is a system that plans and acts through tools across several steps; the program's four stages (agentic chat assistant, GenAI workflow, agentic workflow, autonomous agent), defined in the earlier video "From Model to Agent" and recalled here, never redefined; a goal, context and success prompt states what done looks like; the insurer case from earlier videos, which this video does not use: its example is an energy utility's outage and maintenance-log summaries.

## 4. Opening business scenario

An engineering situation with no characters, names or figures. A request for "an AI solution" arrives as one sentence, attached to a problem nobody has measured: cycle time, queueing points and ownership are unknown. The cover names the three levels of build and asks how much must be built before anything is useful. The video's example, an energy utility that wants help with its outage reports and maintenance logs (illustrative, not a real client), arrives in scene 3.

## 5. Storyline

A request for an AI solution arrives for a problem nobody has measured, so the first design decision is the level of build. We state the two workflow stages in a line each, define the third option, a prompt alone, and give five criteria as practice. The energy utility then enters with a task for ordinary code: computing an outage's duration from two validated timestamps. Next, a prompt is enough for bounded work on supplied material with a reviewer: a note on one feeder fault. Then four signals of outgrowing a prompt: every maintenance log recording a defect needs a timely engineer's acknowledgement, which a weekly prompt cannot show log by log. The signals point to a fixed workflow or code for predictability and audit, and to an agentic branch only where the path is open-ended. The last teaching scene counts the cost of extra layers, reports one documented case, and keeps a stage only for a measured gain or required control. The summary hands off to finding the client's real problem.

## 6. Scene-by-scene plan

| Scene | Beat | Content signal | Layout | On screen, phase by phase | Narration draws from (source id, first words of passage) | Provenance |
|---|---|---|---|---|---|---|
| 1 | experience | a request for "an AI solution" arrives in one sentence, for a problem nobody has measured yet: how slow, where the work waits, who owns it; the handle is how much to build | `cover` | Title: When a Prompt Suffices. Tagline: How much we build before anything is useful. Phase 1: a doc labelled One-line request with a speech card "An AI solution". Phase 2: beside it a doc labelled Unmeasured problem, with three small question tags built one per line: How slow, Where it waits, Who owns it. Phase 3: a dotted path from the request to the problem, with a small question "How much to build?" | this plan; the experience is an ordinary moment | none |
| 2 | agenda | five things this segment does | `agenda` (5) | "In this video we will:" 1 Define prompt alone beside both workflows. 2 Judge a problem on five criteria. 3 Name the work a prompt handles alone. 4 Recognise the signals that a prompt is outgrown. 5 Count the cost of building what nobody needed. The first item shows its one term as a pill: Prompt alone. | this plan | none |
| 3 | teaching | prompt alone defined beside the two workflow stages recalled from "From Model to Agent"; the five criteria; the utility case introduced; ordinary code first where the task is exact | `process` | Title: Three ways to build. Tagline: Choose the lowest level that works. Phase 1: three stops along a dotted path, left to right, built one per line: Prompt alone (label "Person prompts, reviews"), GenAI workflow ("Code fixes the order"), Agentic workflow ("Model chooses some steps"); a marker rests on Prompt alone. Phase 2: five small criterion gates appear on the path, one per line: Frequency, Volume, Integrations, Need for determinism, Risk; the marker moves right only past a gate the work fails. Phase 3: on the line about the lowest level, the marker settles back on Prompt alone and that stop lights. What each criterion looks like at each level is spoken, not drawn. | the two stages recalled by title from the earlier video "From Model to Agent" (no new source); S31, "Use the lowest level of complexity"; S20, "finding the simplest solution possible"; S21, "Otherwise, a deterministic solution may suffice"; S36, "structured predictable tasks" (regular code or non-generative models); S36, "uses many tools or systems"; S81, "Validate assumptions against actual workflows"; the cells adapted from ChatGPT brief, its frequency and volume row ("manageable human review"); the utility case (this plan, illustrative); the timestamp case from ChatGPT brief, "If the task is simply to subtract two validated timestamps" | all three briefs (principle); program practice (the five criteria, OD-6); illustrative (utility case and timestamp example) |
| 4 | teaching | where a prompt is enough: the problem types, the usage evidence and its limit, a utility case, the boundary | `definition` | Title: Prompt-sized problems. Tagline: Bounded work on supplied material. Phase 1: a large label Enough for a prompt with the definition label "Bounded work, supplied material, a reviewer". Phase 2: five pills built one per line: Research memos, Summaries and comparisons, Drafted communications, One-off data analysis, Policy answers and meeting synthesis. Phase 3: pills fade out; the utility case draws as doc (Supplied documents) to bot to doc (Fault note) to person (Reviewer); on the boundary line two yellow warning tags attach to the path: Fresh computation, Message to send. | S37, "writing, research, programming, and analysis" (common workplace uses; no sufficiency claim); S31, one-pass summarization as a task suited to a single call; S20, "optimizing single LLM calls"; S36, "FAQ bots, document search with summaries"; the six problem types from the unit's topic; the utility fault note, patterned on ChatGPT brief, "Try a research brief" (adapted: the plan's own illustrative documents); the boundary from ChatGPT brief, "If the table needs fresh computation" | all three briefs (problem types); one brief (ChatGPT) for S37; illustrative (utility case) |
| 5 | teaching | signals of outgrowing a prompt, a utility case, and where each signal points | `process` | Title: Outgrowing a prompt. Tagline: Each signal points somewhere different. Phase 1: a circle labelled Weekly prompt; four signal badges appear along a dotted path, one per line: Repeated runs, Many systems, Audit trail, Service levels. Phase 2: on the service-levels line a caption sentence appears: "Every logged defect needs a timely engineer's acknowledgement." The badges stay dimmed. Phase 3: badges and caption fade out; a fork leaves the circle: Predictability and audit lead to a card Fixed workflow or code; open-ended work across systems leads to a card Agentic branch. | S36, "clear, repeatable, and follow strict rules"; S36, "uses many tools or systems"; S36, "crosses security and compliance boundaries"; S21, "Otherwise, a deterministic solution may suffice"; S31, "lowest level of complexity"; S81, "Validate assumptions against actual workflows"; the defect-log acknowledgement case, patterned on ChatGPT brief, "Suppose every incoming complaint must be acknowledged"; the fork from Claude brief, "The two exits from \"prompt alone\" lead in" | two briefs (Claude, ChatGPT) for the fork; all three briefs for the four signals; program practice (the signals, OD-6); illustrative (case) |
| 6 | teaching | over-engineering costs; one documented workaround that became dead weight; delivery pressure is no reason to skip the check; keep a stage only for a measured gain or a required control | `comparison` | Title: The cost of extra layers. Tagline: Keep a stage only if it earns it. Phase 1: left card Extra layers with three lines built one per line: Cost, Delay, Failure modes. Phase 2: a small caption on the left card: "One documented account, one system." Phase 3: right card Measured check with two lines: Compare on facts, time and cost; Keep for gain or control. On the last line both cards light. | S30, "The resets had become dead weight" (context resets built for a model that ended tasks early; the behaviour disappeared with a different model); S20, "finding the simplest solution possible"; S20, "higher costs, and the potential for compounding errors"; S31, "lowest level of complexity"; the single reviewed memo against separate agents from ChatGPT brief, "Before adding separate agents" (adapted: the plan's own illustrative documents); executive urgency as a misreading from Gemini brief, "Executive urgency" (continues "frequently pushes engineers to build multi-agent orchestration") | one brief (ChatGPT) for S30; all three briefs for S20 and S31; illustrative (the comparison); program practice (the urgency point) |
| 7 | summary | recap | `summary` (4) | Four one-sentence points built one per line, in the order taught, then all lit for the hand-off. A small anchor: the One-line request doc from the cover. | this plan | none |

Folded in: scene 3's "Deciding test" row is dropped (it is not one of the inputs' five criteria); its idea, that a reviewer must be able to check the answer in the time available, survives in scene 4's definition label and narration. Scene 3's merged "Frequency and volume" row is split into two rows, and "Predictability" and "Risk and review" are renamed to the inputs' "Need for determinism" and "Risk". Scene 3 is a `process`, not a three-column grid (a comparison has two sides and a table is not a teaching kind): the fifteen per-level cells (for example, frequency: occasional, scheduled or queued, recurring with each case different) move into scene 3's narration, and the "Ordinary code" badge for the timestamp case is spoken only. Scene 4's former phase 4 (the two yellow boundary tags) is merged into phase 3 as the flow's last step. The utility case is introduced in scene 3's narration; the cover has no example.

## 7. Narration progression

The narration explains each concept in our own voice, in the industry's terms, and cites no company for guidance; the one company named is Anthropic, for its own documented April 2026 account of context resets.

The cover states the engineering problem, names the three levels of build and asks how much must be built. The agenda continues from that question: options, criteria, prompt-sized work, outgrowing signals, cost of extra layers.

Scene 3 states the GenAI workflow and the agentic workflow in a line each, defines a prompt alone, builds the five criteria with a reason for each, then introduces the energy utility and the timestamp case. Scene 4 gives the conditions for sufficiency and a reason for each, the five kinds of work, says that widespread use is weak evidence of fit, and applies the conditions to a feeder-fault note with its boundary. Scene 5 walks the four signals, applies them to defect-log acknowledgements, and separates the fixed-workflow exit from the agentic one. Scene 6 names the three costs, reports the context-reset case and its limit, compares separate agents with one reviewed summary under delivery pressure before storm season, and states the rule. The summary restates the ideas, gives one practical action and hands off to finding the real problem.

Terms first defined: prompt alone, in scene 3.

## 8. Proposed visuals

- Scene 1 (cover): a short sequence of objects: a one-line request, an unmeasured problem with three open questions, and a dotted path with a question. It shows the gap, and a title alone would not show that nothing has been measured.
- Scene 2 (agenda): five chips, each appearing as spoken; the first carries one pill, Prompt alone.
- Scene 3: three stops on one dotted path, Prompt alone, GenAI workflow and Agentic workflow, with five criterion gates between them and a marker that moves right only when the work fails a gate, then settles on the lowest level that works. A path is used because the decision is to start low and climb only when a criterion forces it; the per-level readings of each criterion are spoken, not drawn. The utility case and the exact-calculation example are spoken while the picture holds.
- Scene 4: a label with a definition, five pills, then one small flow of objects (documents, model, note, reviewer) with two yellow tags marking its boundary. The flow shows who does what, and the pills alone would not show the reviewer.
- Scene 5: a path of four signal badges leading to a fork with two exits. The fork shows the decision the signals feed, with the criteria on each exit, so the picture decides something.
- Scene 6: two cards facing each other, left the cost of layers, right the measured check. The left builds first, then the right, and both light on the rule.
- Scene 7 (summary): four lines built in order, with the one-line request doc as a small anchor.

Reading order is left to right and top to bottom. Arrows point the way work or information moves. Red, green and yellow appear only as yellow warning tags in scene 4.

## 9. Animation reveal sequence

- Scene 1: phase 1, the request doc and its speech card on the line about the one-sentence request; phase 2, the unmeasured problem on the line that says nobody has measured it, then one question tag per line (how slow, where it waits, who owns it); phase 3, the dotted path and question on the closing question line.
- Scene 2: one chip per agenda line; the Prompt alone pill on the line that names it.
- Scene 3: phase 1, the two workflow stops on the lines that state them, the Prompt alone stop on the line that defines it; phase 2, each criterion gate on the line that names it, one gate per line, frequency and volume separately; phase 3, the marker settles on Prompt alone and it lights on the line about the lowest level, then the picture holds, with no new object, through the utility sentence and the timestamp example.
- Scene 4: phase 1, the label on the line that names work a prompt handles; phase 2, one pill per line as the types are named; phase 3, pills fade out before the utility flow draws, object by object, on the lines that describe the fault note, and the two yellow tags attach on the line about fresh computation and sending a message.
- Scene 5: phase 1, the circle and one badge per line as each signal is named; phase 2, the caption on the line about acknowledging each defect log; phase 3, badges and caption fade out, then the fork and its two exits on the lines that name them.
- Scene 6: phase 1, one line of the left card per cost named; phase 2, the caption on the line about the single documented account; phase 3, the right card on the line about measuring, with both cards lighting on the final rule.
- Scene 7: one line per point as spoken; all lit on the hand-off clause.

Old text fades fully out before new text fades in. The final picture holds 1.5 seconds after the last line.

## 10. Worked examples

All figures are illustrative.

1. Exact calculation (scene 3, where the utility is introduced). An outage's duration is computed from two validated timestamps under an agreed rule; ordinary code does it. No numbers spoken or drawn.
2. A feeder-fault note (scene 4). An operations manager wants a short note comparing the outage report, the crew's maintenance log and the inspection standard. One goal, context and success prompt; the model drafts; an engineer checks each statement against its passage. Boundary: a freshly computed reliability table, or another system receiving the note, means reassess.
3. Defect-log acknowledgements (scene 5). Every log recording a defect needs an engineer's acknowledgement within two working days; about forty such logs a week. A weekly prompt summarises them and cannot show timely acknowledgement per log, so a record of receipt, acknowledgement and exceptions calls for a fixed workflow or code. A repeat fault, where each lookup determines the next, is the open-ended case.
4. Separate agents against one reviewed summary (scene 6). Agents for outage reports, maintenance logs and inspection records are compared on fact coverage, unsupported statements, time and cost, under pressure to deliver before storm season. No values are invented.

## 11. Source references

| Id | Source (title, publisher) | URL | Published | Last updated | Used for (scene) | Documented, illustrative or lesson |
|---|---|---|---|---|---|---|
| S20 | Building effective agents (E. Schluntz and B. Zhang), Anthropic | https://www.anthropic.com/research/building-effective-agents | 2024-12-19 | modification noted, date not captured | simplest solution first; single calls usually enough; added complexity brings cost (3, 4, 6) | lesson |
| S21 | A practical guide to building agents, OpenAI | https://openai.com/business/guides-and-resources/a-practical-guide-to-building-ai-agents/ | undated (one brief says 2026-01-15) | undated | a deterministic solution may suffice (3, 5) | lesson |
| S30 | Scaling Managed Agents: decoupling the brain from the hands, Anthropic Engineering | https://www.anthropic.com/research/managed-agents | 2026-04-08 | undated | context resets that became dead weight after a model change (6) | documented |
| S31 | AI agent orchestration patterns, Microsoft Azure Architecture Center | https://learn.microsoft.com/en-us/azure/architecture/ai-ml/guide/ai-agent-design-patterns | undated | 2026-02-12 | lowest level of complexity that reliably meets requirements (3, 4, 5, 6) | lesson |
| S36 | Business plan for AI agents (Cloud Adoption Framework), Microsoft Learn | https://learn.microsoft.com/en-us/azure/cloud-adoption-framework/ai-agents/business-strategy-plan | 2026-02-13 | conflicting: 2026-06-02 and 2026-04-10 | decision guidance for choosing a build (3, 4, 5) | lesson |
| S37 | ChatGPT usage and adoption patterns at work, OpenAI | https://openai.com/business/guides-and-resources/chatgpt-usage-and-adoption-patterns-at-work/ | 2026-01-22 | undated | writing, research, programming and analysis as common uses (4) | documented |
| S81 | Determine integration requirements, Microsoft Learn (Power Platform) | https://learn.microsoft.com/en-us/power-platform/architecture/key-concepts/integration-patterns/requirements | undated | 2025-12-12 | validate assumptions against actual workflows (3, 5) | lesson |

MONITOR flags: S21 publication date unresolved (scene 3 and 5; concept only, no date spoken). S36 last-updated date conflicts between briefs (scenes 3 to 5; guidance only, no date spoken). S31 and S81 are older than six months (stable concepts, no date spoken). S37 is a usage pattern with no sufficiency claim (scene 4; sourced only, not spoken).
Pronunciations: GenAI (G E N A I, "gen A I"); agentic ("ay-JEN-tik"); Anthropic.

## 12. Estimated duration

Estimated runtime: 7.2 minutes at 150 words per minute (1,082 words of narration over 7 scenes). Per scene: 83, 73, 208, 191, 194, 206, 126. It needs no split.

## 13. Key principles

- We start at the lowest level of build that reliably meets the need.
- A prompt is enough when the inputs are supplied, the work is a draft and a person reviews it.
- Repeated runs, many systems, audit needs and service levels signal that a prompt is outgrown.
- Outgrowing a prompt points to a fixed workflow or plain code before it points to an agent.
- An extra stage stays only for a measured gain or a required control.

## 14. Connection to subsequent learning

Next the learner finds out what the client's problem really is, because the choice among a prompt, a workflow and an agent depends on facts discovery collects: how often the work runs, how many systems it touches, what must be audited and what the delay costs. The hands-on and mentored work that follows applies this choice to the learner's own material, and the same lowest-level-first habit returns when the module closes on checking what a model produces.
