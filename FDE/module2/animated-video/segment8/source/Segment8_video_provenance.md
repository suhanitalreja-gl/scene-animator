# Provenance: Segment 8, Measure Before You Build

Module: Context and Process Mapping. Documents cited: research-brief-chatgpt, research-brief-claude, research-brief-gemini.
Scene numbers match the scenes in the video. Agreement counts how many documents carry the claim. Fill the last column during audit.

## Claims by scene

| Scene | Claim | Documents | Agreement | Source as cited | Contradiction | MONITOR | Human check |
|---|---|---|---|---|---|---|---|
| 1 | A process is mapped as it runs, measured and given an agreed target before automation is built | research-brief-gemini | 1 | https://resources.rework.com/libraries/ai-future-of-work/workflow-redesign-for-ai 2026-09-22 |  |  | |
| 3 | An FDE is usually asked to improve a process that already exists | research-brief-gemini, research-brief-claude | 2 | https://getboldr.ai/insights/forward-deployed-ai-engineers-operations 2026-12-08 | The inputs say "most FDE work improves processes designed before LLMs"; the Gemini brief says "No primary empirical census quantifies the exact share", and the Claude brief lists 8.1 as "Not supported (the program's own view)". |  | |
| 3 | Adding a model to one step of an unchanged process leaves the waiting in place | research-brief-gemini | 1 | https://resources.rework.com/libraries/ai-future-of-work/workflow-redesign-for-ai 2026-09-22 |  |  | |
| 3 | Current state is how the process actually runs, as opposed to how a manual says it should | research-brief-gemini, research-brief-claude | 2 | not cited in the document |  |  | |
| 4 | Hand-offs are where waiting and information loss concentrate | research-brief-gemini, research-brief-claude | 2 | not cited in the document |  |  | |
| 4 | Documents show the prescribed process, interviews omit the waiting, logs miss off-system emails and calls | research-brief-gemini, research-brief-claude | 2 | https://whichframework.org/frameworks/process-mining.html accessed 2026-12-29 |  |  | |
| 4 | Reconcile interviews and logs by walking logged cases with the handlers | research-brief-claude | 1 | not cited in the document |  |  | |
| 4 | Electricity network company with five steps and four hand-offs, a case to consider | research-brief-claude | 1 | not cited in the document |  |  | |
| 5 | One-shot execution is one run from input to finished output with no mid-run approvals or waits | research-brief-claude, research-brief-gemini | 2 | not cited in the document |  |  | |
| 5 | Steps that must run identically belong in deterministic code | research-brief-gemini, research-brief-claude | 2 | https://www.anthropic.com/research/building-effective-agents accessed 2026-12-29 |  |  | |
| 6 | Lead time equals touch time plus waiting time, with start and end events stated | research-brief-gemini, research-brief-claude, research-brief-chatgpt | 3 | https://tkmg.com/value-stream-mapping-lead-time/ accessed 2026-12-29 | On cycle time, ChatGPT: "Cycle Time (active processing duration)"; Claude: "Kanban tools define cycle time as elapsed time including waits"; Gemini: "Sources disagree on this definition". |  | |
| 6 | Illustrative request: 10, 30, 60, 40 and 10 minutes of work (150 minutes); waits of 1, 3, 4 and 2 working days of 8 hours (80 hours); 82.5 hours in total, about 3 percent of it work | research-brief-gemini, research-brief-claude | 2 | not cited in the document |  |  | |
| 6 | Report the median and the 90th percentile, and report open cases separately | research-brief-claude, research-brief-gemini | 2 | not cited in the document |  |  | |
| 7 | Halving a short working step barely moves a lead time made mostly of waiting | research-brief-gemini, research-brief-claude | 2 | https://resources.rework.com/libraries/ai-future-of-work/workflow-redesign-for-ai 2026-09-22 |  |  | |
| 7 | Illustrative arithmetic: 30 minutes to 15 saves 0.25 of 82.5 hours, leaving 82.25; a wait cut from 4 days to 1 saves 24 of 82.5 hours, 29 percent | research-brief-gemini, research-brief-claude | 2 | not cited in the document |  |  | |
| 8 | A target KPI links a verified baseline to a value and a deadline | research-brief-gemini, research-brief-claude | 2 | not cited in the document |  |  | |
| 8 | Approvals 5 days to 2 by the end of the quarter; invoices 8 in 100 to 2 in 100 within six months; suppliers 6 staff hours to 3 by year end | research-brief-gemini, research-brief-claude | 2 | not cited in the document |  |  | |
| 9 | A problem statement says what is wrong, how big it is and the target; sign-off is the client’s written agreement | research-brief-claude, research-brief-gemini | 2 | not cited in the document |  |  | |
| 9 | A target is paired with a guardrail measure so that speed is not gained at the expense of quality | research-brief-gemini, research-brief-claude | 2 | https://resources.rework.com/libraries/ai-future-of-work/workflow-redesign-for-ai 2026-09-22 |  |  | |
| 9 | Illustrative statement: 82.5 hours is 10.3 working days of 8 hours; cutting one wait by three days gives 58.5 hours, 7.3 days, so the target is under eight working days | research-brief-claude, research-brief-gemini | 2 | not cited in the document |  |  | |
| 12 | Three days is the wait before the capacity assessment in the illustrative request | research-brief-gemini, research-brief-claude | 2 | not cited in the document |  |  | |

## Single-source claims

- Scene 1: A process is mapped as it runs, measured and given an agreed target before automation is built (research-brief-gemini)
- Scene 3: Adding a model to one step of an unchanged process leaves the waiting in place (research-brief-gemini)
- Scene 4: Reconcile interviews and logs by walking logged cases with the handlers (research-brief-claude)
- Scene 4: Electricity network company with five steps and four hand-offs, a case to consider (research-brief-claude)

## Contradictions and the side taken

- Scene 3: An FDE is usually asked to improve a process that already exists. Contradiction: The inputs say "most FDE work improves processes designed before LLMs"; the Gemini brief says "No primary empirical census quantifies the exact share", and the Claude brief lists 8.1 as "Not supported (the program's own view)".. Side taken: Program owner decision; narration says "usually", with no share and no "most".
- Scene 6: Lead time equals touch time plus waiting time, with start and end events stated. Contradiction: On cycle time, ChatGPT: "Cycle Time (active processing duration)"; Claude: "Kanban tools define cycle time as elapsed time including waits"; Gemini: "Sources disagree on this definition".. Side taken: Cycle time is not taught; lead time is touch time plus waiting time.

## MONITOR flags

None.

## Topic and learning outcomes

- Topic: Process Mapping, Baselines and Target KPIs
- Learning outcome: Understand how to map a business process as it runs today (steps, hand-offs, waiting time, manual checks, data sources), and how a baseline and target KPI turn a vague problem into a measurable one (ChatGPT brief High (definitions); Claude brief Partly supported; Gemini brief Supported)
