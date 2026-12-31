# Module inputs: Week 1, Prompting, Discovery and Evaluations

Profile: fde. Written by hand on 24 December 2026, on the user's instruction, from the unit block of `research/deep-research-prompt.md` (the prompt all three research briefs were run on), because the current master sheet is not in the repository. Text is copied verbatim from that block. The academic owner confirms this file at gate 1. The plan follows this file, never the sheet or the briefs.

## Course

1

## Course name

Goal-oriented Prompting for Agents

## Week

1

## Week name

Prompting, Discovery and Evaluations

## Learning outcomes

1 - Explain how LLMs behave (context windows, reasoning vs non-reasoning vs hybrid models, non-determinism, token cost)
2 - Understand how Agentic LLMs (or Agents) extend the core capabilities of LLMs, and what agents really are - a model in a loop with tools and memory
3 - Get a first glimpse of the agent loop: reason, call a tool, read the result, decide the next step, stop
4 - Understand why merely prompting or interacting with such an Agentic LLM represents the first accomplishment, and understand then why Goal-oriented Prompting (GCS) is the preferred mode to prompt Agents
5 - Understand Goal-oriented prompts with the GCS (Goal-Context-Success) pattern, with clear goals, constraints, sources and a definition of success
6 - Identify examples of business problems where Goal-oriented prompting is enough and additional GenAI workflow building or Agentic workflow building is not required
7 - Understand the FDE process of running a discovery interview with a client to separate symptoms from root causes, and turn the answers from that interview into a GCS prompt (using Discovery as a Meta-prompting approach to hone your GCS prompt)
8 - Obtain your first understanding of how to evaluate LLM outputs, using a gold test-set and using fact-level precision and recall, but also recognize that the gold test-set is only an indicator of the full scope of the problem, and so for the LLM outputs that fall outside the scope of the gold test-set, how to attempt to identify and remediate hallucinations before outputs are shared

## Conceptual topics

1. How LLMs Behave
- 1.1 What an LLM actually does: next-token prediction, and why that explains both how fluent it is and how it fails
- 1.2 Tokens and tokenization: what a token is and how text, code and numbers get split into tokens
- 1.3 The context window: what fits in it, how the model forgets what falls out, "lost in the middle" effects, and why the model has no memory between calls
- 1.4 Reasoning vs. non-reasoning vs. hybrid models: "thinking" before answering, when extended reasoning helps and when it only adds cost, and how hybrid models switch between modes
- 1.5 Non-determinism: temperature and sampling, why the same prompt gives different outputs, and what that means for reliability and testing
- 1.6 Token cost and latency: input vs. output tokens, how reasoning tokens and long contexts drive cost, and the tradeoffs between cost, speed and quality

2. From LLM to Agent
- 2.1 What a plain LLM can't do: no live data, no actions, no persistence, a fixed knowledge cutoff
- 2.2 The agent definition: a model in a loop, with tools and memory
- 2.3 Tools: what a tool call is (search, code execution, APIs, file access) and how the model chooses one
- 2.4 Memory: short-term memory (the context or scratchpad) vs. long-term memory (files, stores, retrieval)
- 2.5 The autonomy spectrum: agentic chat assistant → GenAI workflow → agentic workflow → autonomous agent

3. The Agent Loop
- 3.1 The loop's anatomy: reason → act (call a tool) → observe (read the result) → decide → repeat or stop
- 3.2 Reading tool results: how observations feed back into the context and steer the next step
- 3.3 Stopping conditions: goal met, budget or step limit reached, error, or a need for human input
- 3.4 How loops fail: infinite loops, drifting off the goal, errors compounding, context bloat
- 3.5 Walking through a live trace: reading a real agent transcript step by step

4. Why Goal-Oriented Prompting Is the Preferred Mode for Agents
- 4.1 Prompting as the first milestone: getting useful output just by interacting with an agentic LLM
- 4.2 Instruction-style vs. goal-style prompting: why scripting each step underuses an agent and makes it brittle
- 4.3 Delegation instead of dictation: treating the agent like a capable colleague who needs the outcome, not the keystrokes
- 4.4 What goes wrong with vague prompts: under-specified goals, invented assumptions, and the agent stopping too early or too late

5. The GCS Pattern (Goal–Context–Success)
- 5.1 Goal: a clear, single, outcome-focused objective
- 5.2 Context: background, audience, constraints (scope, format, tone, what to avoid) and sources (what the agent should use and trust)
- 5.3 Success criteria: a concrete, checkable definition of "done"
- 5.4 Anatomy of a GCS prompt: templates, plus worked examples before and after rewriting
- 5.5 Iterating on GCS prompts: diagnosing a weak output and tracing it back to a missing G, C or S

6. When Goal-Oriented Prompting Is Enough
- 6.1 Decision framework: prompt alone vs. GenAI workflow vs. agentic workflow (judged on frequency, volume, integrations, need for determinism, and risk)
- 6.2 Business problems where a prompt is enough: for example research briefs, document summaries and comparisons, drafting communications, one-off data analysis, policy Q&A, meeting synthesis
- 6.3 Signals that you've outgrown a prompt: repeated runs, many systems involved, auditability needs, strict SLAs
- 6.4 Over-engineering as an anti-pattern: the cost of building workflows nobody needed

7. FDE Discovery as Meta-Prompting
- 7.1 The Forward Deployed Engineer (FDE) mindset: embedding with the client and solving the real problem, not the stated one
- 7.2 Symptoms vs. root causes: techniques such as the 5 Whys, current-state walkthroughs and pain-point mapping
- 7.3 Structuring the discovery interview: question bank, stakeholders, data and sources, constraints, what success looks like
- 7.4 Mapping interview answers to GCS: root cause → Goal, environment and constraints → Context, client KPIs → Success
- 7.5 Discovery as meta-prompting: using the LLM itself to draft interview questions, find gaps, and refine the GCS prompt

8. Evaluating LLM Outputs and Managing Hallucinations
- 8.1 Why evaluation matters: "looks right" is not the same as "is right"
- 8.2 Building a gold test set: representative inputs, expert reference answers, and breaking answers down into atomic facts
- 8.3 Fact-level precision and recall: precision = correct facts stated ÷ all facts stated; recall = gold facts captured ÷ all gold facts; plus scoring and interpreting the tradeoffs
- 8.4 The limits of a gold set: it is a sample, not the whole problem space, so watch coverage gaps and distribution shift
- 8.5 Hallucination types: fabricated facts, wrong attribution, unsupported inference, outdated information
- 8.6 Detecting hallucinations outside the gold set: checking claims against sources, demanding citations, self-consistency (running it several times), LLM-as-judge, and spot checks by a human
- 8.7 Remediation before sharing: grounding in sources, tightening the GCS constraints, "say I don't know" instructions, and a review checklist before outputs reach the client

## Tools

Microsoft Azure: Microsoft Foundry (model deployments), Azure ML Studio
Development: Python, VS Code, Claude Code, Git / GitHub

## Hands-on exercises

1. Foundry models
- Foundry SDK: projects, model deployments, model calls
- client documents in the prompt
- plain vs GCS prompt on the same model

2. Evaluating LLM outputs
- gold sets: purpose and design
- scoring outputs: correct, wrong, made up, not found
- precision and recall
- pass marks: acceptable vs unacceptable
- hallucination checks
- token tracking per run

## Mentored Learning Session (MLS) Case Studies

Business Case Overview:
A mid-size general insurer's COO says claims are "too slow". Customer complaints are rising, the regulator has started asking questions, and the board wants an AI solution within the quarter. The brief has no numbers, no process detail and no named owner. On their first day, the FDE has to find out what's really causing the delay before anything is built.

What exact hands-on we will do:

Run a discovery interview with the COO (played by the mentor) on the current claims process and the reasons for delay, to separate symptoms from the likely root cause.
Turn the findings into a GCS (Goal-Context-Success) prompt, and send it to a Foundry model with the insurer's annual report, claims process notes and complaint summaries included in the prompt.
Measure the model's answers against a gold set of verified facts, covering a sample of the documents, using precision and recall.

Deliverable: A Discovery Brief: an evidence-backed problem hypothesis, a verified client research doc (key facts about the client that the FDE needs for the engagement), and a list of open questions for the next phase of discovery, all of which the FDE can take into the next client meeting.
