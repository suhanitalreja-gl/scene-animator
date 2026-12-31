# Video script: Segment 5

How to classify work as a task or a goal, which prompt pattern specifies each, and what a wrong classification costs.

Voice notes for TTS:
- Conversational pace, an expert teaching working professionals. Short, direct sentences, no rush.
- "TCR" is read as letters, "T C R". "GCS" is read as letters, "G C S".
- "Claude" is read as the ordinary name. "Anthropic" is read "an THROP ic".
- Numbers, percentages, amounts and years are written in words and read as written.

Pronunciation map (applied to the spoken text only):
- TCR -> T C R
- GCS -> G C S

---

## Segment 5: Task or Goal
*Source: `Segment5_video.html`*

### Intro (the speaker, on camera)

Hi everyone. Picture an agent pilot on expense claims. The agent says the month is complete, and nobody can confirm it, because the prompt never defined complete. It had no acceptance criteria, no stopping condition and no escalation rule. That's a specification problem, and it comes before any choice of model. Some work is a task, some is a goal, and each needs its own prompt. One question tells you which you have. Then we'll write both prompts for that same finance team.

### Scene 1: Task or Goal

*Two requests to one AI system, two kinds of delegation*

Suppose two requests reach the same AI system on one working day. The first asks for a one-page summary of a contract. The second asks the system to clear a backlog of supplier disputes. The first is a task: one deliverable, and one person who reviews it. The second is a goal: an outcome, with the method delegated to the system. Both can arrive as a single sentence, and that similarity carries a risk. For the contract, a one-shot prompt is usually enough, meaning one request and one response. For the disputes, that same sentence is underspecified: it doesn’t say what counts as resolved, which decisions need a person, or when the run should end. The output may still read well, so the gap can stay hidden until someone audits the work. So how do we tell a task from a goal, and what specification does each one need?

### Scene 2: What this video covers

*Classify the work, then specify it*

Classification comes first, because the type of work sets how much specification the prompt has to carry. We’ll start by defining a task and a goal. Then we’ll compare supervised work with delegated work, and look at who checks the output in each. Next, we’ll build a prompt for both. TCR stands for task, context, result, and GCS stands for goal, context, success. And finally, we’ll classify a few workloads with one question, and see what a wrong classification costs in tokens and reliability.

### Scene 3: Task and goal, defined

*Known steps to a deliverable, or an open route to an outcome*

The dividing line is how much of the work you can specify before it starts. A task has a defined deliverable and known steps, so its scope is fixed in advance. A goal is an outcome with an open route. You can state the end condition, but the steps depend on what the work turns up. So who plans those steps? For a goal, an agent does: a model in a loop, with tools and memory, that chooses its own next step. You’re granting it autonomy, the authority to make decisions during the run. Now picture a finance team that handles two thousand expense claims a month. Converting a claims export into a table is a task, because every row gets the same treatment. Bringing every claim that month to a decision is a goal, because the exceptions set the path. One claim has no receipt, another exceeds a policy limit, and the agent learns that only by looking each one up. The distinction reaches the budget too. A task has a predictable cost per run. A goal’s token consumption varies with the number of steps the agent decides to take.

### Scene 4: Who checks the work

*Supervised tasks get human review, and agents need a check*

Autonomy also moves the quality check, because a long-running agent keeps working after its user has stopped watching. A task runs as a one-shot prompt. The model responds in a single pass, a person reviews the output, and a weak prompt costs one more attempt. A goal is delegated work. The agent calls tools and reads results over many steps, often unattended. So who checks the output along the way? The agent does, through self-verification: it tests its own work against criteria you supplied. Without those criteria, its only signal is its own impression that the work is complete. Anthropic says so in one line about its own coding agent: Claude stops when the work looks done. For our finance team, human review covers one table easily. Reviewing two thousand decisions line by line doesn’t scale, so each one needs a check the agent can run. That puts reliability in the hands of whoever writes the criteria. When you assess an agent product, ask what the agent checks itself against, and who signs off the result.

### Scene 5: TCR, a prompt for a task

*Specify the deliverable so a reviewer can accept or reject it*

Human review works when the deliverable is specified precisely, and a task prompt exists to do that. TCR has three blocks. The task block states the instruction, and the wording counts, because current models follow instructions literally. Ask whether the model can suggest changes, and it returns suggestions. The context block supplies what the model can’t infer: the input file, the constraints, and who uses the output. The result block defines the deliverable and its acceptance criteria, the conditions it has to meet before sign-off. A task prompt rarely needs a stopping rule, because the run ends when the model returns the deliverable. What does that look like for the finance team? The task is to list every claim above five hundred dollars in this month’s file. The context is that file alone, and the manager who decides those claims. The result is one row per claim, with claim number, category and amount, and every amount matching the file. So TCR keeps the scope tight. One model call does the work, one person reviews it, and there’s no agent to build or maintain.

### Scene 6: GCS, a prompt for a goal

*Specify the outcome, the stop and the escalation*

An unattended agent needs limits on its autonomy, and a goal prompt has to state them. GCS has three blocks. The goal block states the end condition, then adds two controls. The stopping condition is the rule that ends the run, because without one an agent may quit early or keep consuming tokens. The hand-back trigger is the escalation rule: it names the cases the agent passes to a person. The context block sets the constraints: the policy, the files and the tools the agent may call. The success block lists acceptance criteria as yes or no checks. It restates both controls, so the agent tests them too. For the finance team, the goal is a decision on every claim: approve, refuse or hand back. The run stops when every claim has one, and anything above five hundred dollars goes to a person, such as a conference fee of six hundred and forty. The context is the expense policy, the claims file and two read-only tools. Success is one decision per claim, with the policy rule behind it. So you design the exception handling before the run, and human review goes where the financial risk is.

### Scene 7: One question classifies the work

*Could you write the steps, and would you want them followed?*

Most workloads arrive unclassified, so it helps to have one question that applies to all of them. Could you write the steps yourself, and would you want the model to follow them? If yes, it’s a task, and TCR fits. If no, because the steps depend on intermediate findings, it’s a goal, and GCS fits. Extracting the commitments from one sales call transcript is a task. Finding out why operating costs came in above plan is a goal, since each finding decides the next query. A wrong classification costs you in both directions. Running a task through an agent is over-engineering: it adds tokens, latency and variance where a single call would do. Forcing a goal into a fixed script makes it brittle, and it fails when live data departs from the expected path. How sharp is the boundary? It’s a spectrum. Scale that one transcript to forty, and the output outgrows human review, so the task starts to behave like a goal. The less of the output you can review yourself, the more the prompt needs a stopping condition and a hand-back trigger.

### Scene 8: A goal needs a fuller specification

*Models met about 41% of the requirements nobody stated*

We said that a goal delegates the steps to the agent, and that can sound like permission for a shorter prompt. The specification gets longer. You leave out the procedure, and you state every requirement the agent can’t infer. How well do models infer what nobody stated? In a study from twenty twenty-five, models met only about forty-one percent of unstated requirements. Those were older models answering single prompts, so for agents, treat it as a strong hint. Unstated conditional rules, of the form if this, then that, did even worse. And a hand-back trigger is a conditional rule. So an instruction such as improve expense processing is underspecified. It has no end condition, no constraints and no acceptance criteria, so the agent may declare success early, or drift through steps you pay for. When an agent pilot gives unreliable results, check the specification before you pay for a larger model. Delegate the route, and state the outcome, the constraints and the escalation rules.

### Scene 9: Two kinds of work, two prompts

*Classify the work first, and the specification follows*

That gives us two kinds of work, and each one calls for its own specification. A task has known steps and a deliverable that a person can review. A goal has an open route, and the agent often runs unattended, so it has to check its own work. TCR specifies a task through the task, the context and the result. GCS specifies a goal through the goal, the context and success, with a stopping condition and a hand-back trigger. In both, you state the requirements the model can’t infer. Before you write another prompt, take three items from this week’s workload and classify each one, task or goal. You’ll very probably find a goal that you were about to request in a single line. That one needs a full agent prompt, and writing it comes next.

### Outro: Key principles

- Classify the work first: A task has known steps, and a goal has an open route.
- TCR for a task: Specify the task, the context and the result.
- GCS for a goal: Specify the goal, context and success, with a stop and a hand-back.
- State the requirements: Write down every requirement the model can’t infer.

Known: Expense claims. Unknown: Any delegated workflow.

Work we give an AI system is either a task with known steps or a goal with an open route. TCR specifies a task, its context and its result. GCS specifies a goal, its context and its success criteria, with a stopping condition and a hand-back trigger. Both state the requirements a model can't infer. We specified both for a finance team's expense claims, and the method carries over to any workflow you delegate. So we can settle scope, review and escalation before a run starts.

---
