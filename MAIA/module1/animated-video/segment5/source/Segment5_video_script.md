# Video script: Segment 5

How to classify work as a task or a goal, which prompt pattern specifies each, and what a wrong classification costs.

Voice notes for TTS:
- Measured pace, a practitioner briefing peers. Direct and formal.
- "TCR" is read as letters, "T C R". "GCS" is read as letters, "G C S".
- Numbers, percentages, amounts and years are written in words and read as written.

Pronunciation map (applied to the spoken text only):
- TCR -> T C R
- GCS -> G C S

---

## Segment 5: Task or Goal
*Source: `Segment5_video.html`*

### Intro (the speaker, on camera)

Hi everyone. An agent pilot on property repair requests reports that the month is complete, and nobody can confirm it, because the prompt never defined complete. It had no acceptance criteria, no stopping condition and no escalation rule. That is a specification problem, and it comes before any choice of model. Some work is a task, some is a goal, and each needs its own prompt. One question tells you which you have. We then write both prompts for that same property team.

### Scene 1: Task or Goal

*Two requests to one AI system, two kinds of delegation*

Two requests reach the same AI system on one working day. The first asks for a one-page summary of a contract, and the second asks the system to clear a backlog of supplier disputes. The first is a task: one deliverable, and one person who reviews it. The second is a goal: an outcome, with the method delegated to the system. Both can arrive as a single sentence, and that similarity carries a risk. For the contract, a one-shot prompt is usually enough, meaning one request and one response. For the disputes, that same sentence is underspecified: it does not say what counts as resolved, which decisions need a person, or when the run should end. The output may still read well, so the gap can stay hidden until someone audits the work. How do we tell a task from a goal, and what specification does each one need?

### Scene 2: What this video covers

*Classify the work, then specify it*

Classification comes first, because the type of work sets how much specification the prompt has to carry. We start by defining a task and a goal. We then compare supervised work with delegated work, and establish who checks the output in each. Next, we build a prompt for both. TCR stands for task, context, result, and GCS stands for goal, context, success. Finally, we classify a few workloads with one question, and see what a wrong classification costs in tokens and reliability.

### Scene 3: Task and goal, defined

*Known steps to a deliverable, or an open route to an outcome*

The dividing line between a task and a goal is how much of the work you can specify before it starts. A task has a defined deliverable and known steps, so its scope is fixed in advance. A goal is an outcome with an open route: you can state the end condition, but the steps depend on what the work turns up. For a goal, an agent plans those steps. An agent is a model in a loop, with tools and memory, that chooses its own next step. You are granting it autonomy, the authority to make decisions during the run. The distinction reaches the budget as well. A task has a predictable cost per run, while a goal’s token consumption varies with the number of steps the agent decides to take. Consider a property management team that handles twelve hundred repair requests a month. Converting an export of those requests into a table is a task, because every row gets the same treatment. Bringing every repair request that month to a decision is a goal, because the exceptions set the path. One request has no unit number, another exceeds a cost limit, and the agent learns that only by looking each one up.

### Scene 4: Who checks the work

*Supervised tasks get human review, and agents need a check*

Autonomy also moves the quality check, because a long-running agent keeps working after its user has stopped watching. A task runs as a one-shot prompt. The model responds in a single pass, a person reviews the output, and a weak prompt costs one more attempt. A goal is delegated work, in which the agent calls tools and reads results over many steps, often unattended. The agent therefore has to check the output along the way, through self-verification: it tests its own work against criteria you supplied. Without those criteria, its only signal is its own impression that the work is complete, so it stops when the work looks done, whether or not the output is correct. For our property team, human review covers one table easily. Reviewing twelve hundred decisions line by line does not scale, so each one needs a check the agent can run. That puts reliability in the hands of whoever writes the criteria. When you assess an agent product, ask what the agent checks itself against, and who signs off the result.

### Scene 5: TCR, a prompt for a task

*Specify the deliverable so a reviewer can accept or reject it*

Human review works when we specify the deliverable precisely, and a task prompt exists to do that. TCR has three blocks. The task block states the instruction, and the wording counts, because current models follow instructions literally. Ask whether the model can suggest changes, and it returns suggestions. The context block supplies what the model cannot infer: the input file, the constraints, and who uses the output. The result block defines the deliverable and its acceptance criteria, the conditions it has to meet before sign-off. A task prompt rarely needs a stopping rule, because the run ends when the model returns the deliverable. For the property team, the task is to list every repair estimated above eight hundred dollars in this month’s file. The context is that file alone, and the manager who decides those repairs. The result is one row per repair, with request number, unit and estimate, and every estimate matching the file. TCR keeps the scope tight: one model call does the work, one person reviews it, and there is no agent to build or maintain.

### Scene 6: GCS, a prompt for a goal

*Specify the outcome, the stop and the escalation*

An unattended agent needs limits on its autonomy, and a goal prompt has to state them. GCS has three blocks. The goal block states the end condition, then adds two controls. The stopping condition is the rule that ends the run, because without one an agent may quit early or keep consuming tokens. The hand-back trigger is the escalation rule: it names the cases the agent passes to a person. The context block sets the constraints: the policy, the files and the tools the agent may call. The success block lists acceptance criteria as yes or no checks, and it restates both controls, so the agent tests them too. For the property team, the goal is a decision on every repair request: approve, decline or hand back. The run stops when every request has one, and any repair above eight hundred dollars goes to a person, such as a water heater replacement at fourteen hundred. The context is the repair policy, the requests file and two read-only tools. Success is one decision per request, with the policy rule behind it. You design the exception handling before the run, and human review goes where the financial risk is.

### Scene 7: One question classifies the work

*Could you write the steps, and would you want them followed?*

Most workloads arrive unclassified, so we need one question that applies to all of them. Could you write the steps yourself, and would you want the model to follow them? If you could, it is a task, and TCR fits. If the steps depend on intermediate findings, it is a goal, and GCS fits. Extracting the commitments from one sales call transcript is a task. Finding out why operating costs came in above plan is a goal, since each finding decides the next query. A wrong classification is costly in both directions. Running a task through an agent is over-engineering: it adds tokens, latency and variance where a single call would do. Forcing a goal into a fixed script makes it brittle, and it fails when live data departs from the expected path. The boundary is a spectrum. Scale that one transcript to forty, and the output outgrows human review, so the task starts to behave like a goal. The less of the output you can review yourself, the more the prompt needs a stopping condition and a hand-back trigger.

### Scene 8: A goal needs a fuller specification

*Models met about 41% of the requirements nobody stated*

A goal delegates the steps to the agent, which can sound like permission for a shorter prompt, and in practice the specification gets longer. You leave out the procedure, and you state every requirement the agent cannot infer. Models infer unstated requirements poorly. In a study from twenty twenty-five, they met only about forty-one percent of them. Those were older models answering single prompts, so for agents, treat the figure as a strong indication. Unstated conditional rules, of the form if this, then that, did even worse, and a hand-back trigger is a conditional rule. An instruction such as improve repair handling is therefore underspecified. It has no end condition, no constraints and no acceptance criteria, so the agent may declare success early, or drift through steps you pay for. When an agent pilot gives unreliable results, check the specification before you pay for a larger model. Delegate the route, and state the outcome, the constraints and the escalation rules.

### Scene 9: Two kinds of work, two prompts

*Classify the work first, and the specification follows*

There are two kinds of work to delegate, and each one calls for its own specification. A task has known steps and a deliverable that a person can review. A goal has an open route, and the agent often runs unattended, so it has to check its own work. TCR specifies a task through the task, the context and the result. GCS specifies a goal through the goal, the context and success, with a stopping condition and a hand-back trigger. In both, we state the requirements the model cannot infer. Before you write another prompt, take three items from this week’s workload and classify each one, task or goal. You will very probably find a goal that you were about to request in a single line. That one needs a full agent prompt, and writing it comes next.

### Outro: Key principles

- Classify the work first: A task has known steps, and a goal has an open route.
- TCR for a task: Specify the task, the context and the result.
- GCS for a goal: Specify the goal, context and success, with a stop and a hand-back.
- State the requirements: Write down every requirement the model cannot infer.

Known: Repair requests. Unknown: Any delegated workflow.

Work we give an AI system is either a task with known steps or a goal with an open route. TCR specifies a task, its context and its result. GCS specifies a goal, its context and its success criteria, with a stopping condition and a hand-back trigger. Both state the requirements a model cannot infer. We specified both for a property team's repair requests, and the method carries over to any workflow you delegate. So we can settle scope, review and escalation before a run starts.

---
