# Coverage matrix: Week 1, Prompting, Discovery and Evaluations

Profile: `fde`. Unit folder: `FDE`. One row per subtopic of `FDE/module-inputs.md`, in its wording and order, with the segment and scene that teach it. Rebuilt on 24 December 2026 from the segment plans in `segment_plans/`. Every subtopic has a teaching scene; agenda, objectives and summary scenes are not listed.

| Subtopic (inputs' wording, shortened) | Segment | Scene | Kind |
|---|---|---|---|
| 1.1 Next-token prediction; why it explains both fluency and failure | 1 How Models Behave | 4 | `definition` |
| 1.2 Tokens and tokenization; how text, code and numbers are split | 1 | 5 | `definition` |
| 1.3 The context window; forgetting what falls out; lost in the middle; no memory between calls | 1 | 6 | `process` |
| 1.4 Reasoning vs non-reasoning vs hybrid models; when reasoning helps or only adds cost | 1 | 7 | `comparison` |
| 1.5 Non-determinism; temperature and sampling; reliability and testing | 1 | 8 | `number` |
| 1.6 Token cost and latency; input vs output tokens; reasoning tokens; cost, speed, quality | 1 | 9 | `process` |
| 2.1 What a plain LLM can't do: no live data, no actions, no persistence, a fixed cutoff | 2 From Model to Agent | 3 | `definition` |
| 2.2 The agent definition: a model in a loop, with tools and memory | 2 | 4 | `definition` |
| 2.3 Tools: what a tool call is and how the model chooses one | 2 | 5 | `process` |
| 2.4 Memory: short-term (context, scratchpad) vs long-term (files, stores, retrieval) | 2 | 6 | `comparison` |
| 2.5 The autonomy spectrum: agentic chat assistant, GenAI workflow, agentic workflow, autonomous agent | 2 | 7 | `process` |
| 3.1 The loop's anatomy: reason, act, observe, decide, repeat or stop | 3 The Agent Loop | 3 | `process` |
| 3.2 Reading tool results: observations feed back and steer the next step | 3 | 4 | `process` |
| 3.3 Stopping conditions: goal met, budget or step limit, error, need for human input | 3 | 5 | `process` |
| 3.4 How loops fail: infinite loops, drift, compounding errors, context bloat | 3 | 6 | `process` |
| 3.5 Walking through a live trace step by step | 3 | 7 | `excerpt` (OD-20) |
| 4.1 Prompting as the first milestone | 4 Goals Before Steps | 3 | `process` |
| 4.2 Instruction-style vs goal-style prompting | 4 | 4 | `comparison` |
| 4.3 Delegation instead of dictation | 4 | 5 | `definition` |
| 4.4 What goes wrong with vague prompts; stopping too early or too late | 4 | 6 | `process` |
| 5.1 Goal: a clear, single, outcome-focused objective | 5 Goal, Context, Success | 3 | `definition` |
| 5.2 Context: background, audience, constraints and sources | 5 | 4 | `definition` |
| 5.3 Success criteria: a concrete, checkable definition of done | 5 | 5 | `definition` |
| 5.4 Anatomy of a GCS prompt: templates, worked before and after | 5 | 6 | `comparison` |
| 5.5 Iterating: diagnosing a weak output and tracing it to a missing G, C or S | 5 | 7 | `process` |
| 6.1 Decision framework: prompt alone vs GenAI workflow vs agentic workflow, on frequency, volume, integrations, need for determinism and risk | 6 When a Prompt Suffices | 3 | `comparison` (OD-6) |
| 6.2 Business problems where a prompt is enough | 6 | 4 | `definition` |
| 6.3 Signals that you've outgrown a prompt | 6 | 5 | `process` (OD-6) |
| 6.4 Over-engineering as an anti-pattern | 6 | 6 | `comparison` |
| 7.1 The FDE mindset: embedding with the client, solving the real problem | 7 Discovery as Meta-Prompting | 3 | `definition` |
| 7.2 Symptoms vs root causes: Five Whys, current-state walkthroughs, pain-point mapping | 7 | 4 | `comparison` |
| 7.3 Structuring the discovery interview | 7 | 5 | `process` |
| 7.4 Mapping interview answers to GCS | 7 | 6 | `process` (OD-6, OD-9) |
| 7.5 Discovery as meta-prompting | 7 | 7 | `process` |
| 8.1 Why evaluation matters: looks right is not is right | 8 Building a Gold Set | 3 | `comparison` |
| 8.2 Building a gold test set; atomic facts | 8 | 4 | `definition` |
| 8.3 Fact-level precision and recall; scoring and the tradeoffs | 8 | 5 and 6 | `process`, `comparison` |
| 8.4 The limits of a gold set: coverage gaps, distribution shift | 8 | 7 | `process` |
| 8.5 Hallucination types | 9 Catching Hallucinations | 3 | `definition` (OD-7) |
| 8.6 Detecting hallucinations outside the gold set: sources, citations, self-consistency, LLM-as-judge, human spot checks | 9 | 4 and 5 | `process`, `comparison` |
| 8.7 Remediation before sharing: grounding, tighter GCS, "say I don't know", a review checklist | 9 | 6 | `process` |

Learning outcomes: 1 in segment 1; 2 in segment 2; 3 in segment 3; 4 in segment 4; 5 in segment 5; 6 in segment 6; 7 in segment 7; 8 in segments 8 and 9 (OD-1).
