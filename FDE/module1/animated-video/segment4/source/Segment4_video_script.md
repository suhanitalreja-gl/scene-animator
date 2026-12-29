# Video script: Segment 4

Why a first useful answer is a milestone and a baseline, how goal-style and instruction-style prompts differ, delegation with explicit limits, and what a vague request leaves undecided.

Voice notes for TTS:
- Measured pace, a practitioner briefing peers. Direct and formal.
- "What Prompts Don’t Say" is a paper title, read as plain English words.
- Dates in spoken form, "February twenty twenty-six". Counts in words, "fifty-one target tasks", "forty-page", "five coverage criteria".

Pronunciation map (applied to the spoken text only):
- would read them -> would reed them

---

## Segment 4: Goals Before Steps
*Source: `Segment4_video.html`*

### Intro (the built-in voice)

Hi everyone. A short request to an agent can trigger a long chain of tool calls built on a reading of the task nobody intended. The cost surfaces late, as rework or as a decision resting on the wrong evidence. Goal-style prompting addresses this by specifying the end state and the constraints, and leaving the route to the agent. We apply it to an illustrative healthcare case, summarising prior authorisation requests for a clinical reviewer.

### Scene 1: Goals Before Steps

*A short request comes back answering a different question*

An underspecified request to an agent rarely announces itself. The agent plans, calls its tools and returns a fluent, well-structured result for a task we did not intend. One ambiguous term admitted two readings, and the model resolved it without asking. The fault lies upstream of execution, in how we specified the task. A prompt can give instructions, the steps to execute, or it can give a goal, the end state to reach. That choice, steps against goals, determines how much of the route the model decides. So how should we specify a task for an agent that plans its own actions?

### Scene 2: What this video covers

*Five parts, in the order the work raises them*

We answer that in five parts, ordered as they arise in delivery work. First, we define the terms: milestone, baseline, instruction-style and goal-style prompts, and delegation. Second, we establish what a first useful answer proves and what it leaves open. Third, we compare the two prompt styles and decide where each fits. Fourth, we specify delegation with explicit limits. Finally, we identify what a vague request leaves undecided and how an agent resolves the gap.

### Scene 3: The first useful answer

*A milestone and a baseline, with two questions still open*

Before improving any prompt, we need one useful result and a precise view of what it establishes. The first milestone is a useful, checkable output obtained by prompting the agent directly, before we build any custom tooling or orchestration. That output becomes the baseline: the reference against which we measure every later change. We start simple so that any added complexity has a measured gain to show. Consider a client, a health insurer, that handles prior authorisation, the approval it requires before paying for certain treatments. A clinical reviewer receives an illustrative forty-page request and judges it against five coverage criteria. We ask the agent to summarise it. The resulting one-page summary separates what the file states from what remains open, such as criteria without evidence and records that are missing. The reviewer can verify it against the source pages. It establishes neither accuracy on other requests nor readiness for production, meaning reliable use in the client’s daily work. With a baseline recorded, how do we specify the task so the next result improves on it?

### Scene 4: Two ways to ask

*Steps for fixed procedures, goals for open work*

Improving on the baseline starts with a choice between two prompt styles. An instruction-style prompt specifies the procedure: the steps and their order. A goal-style prompt specifies the end state and its constraints, and leaves the route to the agent. An agent’s advantage is choosing its next action from what each tool call returns. A fixed script discards that advantage where many routes are valid, and it breaks when an input arrives in an unexpected format. Goal-style is therefore the default for open-ended work. Explicit steps remain correct where order or policy is mandatory, so specificity should track how fragile and variable the task is. For the prior authorisation summary, an instruction-style prompt says extract the diagnosis, list prior treatments, then fill a template. A goal-style prompt asks for the evidence for and against each of the five criteria, cited by page. It still keeps one mandatory step, verifying every citation before release. No controlled study has ranked the two styles, and more detail is no safer by default. Over-specific guidance can degrade results on some models. The twenty twenty-five paper What Prompts Don’t Say also found performance falling on some software tasks as requirements accumulated. If the route stays open, what must the prompt still fix?

### Scene 5: Delegation with limits

*Precision on the outcome and the limits, the path left open*

Fixing the outcome and the limits, while leaving the execution path to the agent, is what we call delegation. A practical test applies: if a competent colleague without our context could not act on the request, the model is unlikely to. A complete delegation settles five things. First, the decision the work will inform, which determines what counts as relevant. Second, the reader, who sets the terminology and depth. Third, the permitted sources, so that every claim stays traceable. Fourth, the forbidden actions. Fifth, the return condition, which says when to stop and come back to us. Search order stays open. Delegation therefore demands more precision on outcome and constraints than a script does, and less on the path. For the insurer, the work informs the reviewer’s authorisation decision, and that reviewer is the reader. The agent uses only the request, clinical notes and coverage policy, marks missing evidence, asks before querying patient records, and drafts only. A written limit enforces nothing by itself. The application enforces permissions, and the client keeps the decision. What does an agent do when the prompt omits these?

### Scene 6: What a vague request leaves open

*Target, measure and stopping rule, chosen by the agent*

The model resolves every requirement we leave unstated, and the output rarely shows where. A vague request leaves three things undecided: the target, the measure and the stopping rule. Take the request to summarise a prior authorisation file. The target could be the clinical history, the evidence against coverage criteria, or the list of missing documents. Each reading produces a different, plausible page. The measure could be brevity, completeness or traceability to source pages. The stopping rule could end at the attached documents or continue into the patient record system. An agent often selects one reading and proceeds without flagging the choice. A May twenty twenty-six benchmark of data-science agents found that obscuring the prediction target or the evaluation objective lowered performance, across fifty-one target tasks, sixty-one objective tasks and five agents. A benchmark of underspecified software tasks, revised in February twenty twenty-six, found that models almost never ask clarifying questions unless prompted. Prompting for questions is no complete remedy, since the data-science agents also mistimed theirs. A missing stopping rule can end a run early or let it overrun, although both have other causes too. The prompt has to settle all three before the agent does.

### Scene 7: What we established

*Four points, in the order we met them*

A first useful answer is both a milestone and a baseline, something to verify and measure against, with reliability and production readiness still unproven. Beyond that baseline, a goal-style prompt states the end state and constraints, while mandatory order or policy stays written as explicit steps. Delegation puts the precision on the outcome and the limits, with permissions enforced by the application and the decision held by the client. A vague request hands the target, the measure and the stopping rule to the agent. Before sending a request, write one line for each of those three, and check that a colleague would read them the same way. Those lines feed the three parts of a well-formed goal-style prompt, which is where we go next.

### Outro: Key principles

- First answer is a baseline: A useful first answer sets a baseline and leaves reliability unproven.
- Goals for open work: A goal-style prompt fixes end state and constraints, leaving the route.
- Steps where order is mandatory: Explicit steps stay wherever order or a policy is mandatory.
- Settle what vague leaves open: Name the target, the measure and the stopping rule before sending.

Known: Prior-auth summaries. Unknown: Any agent task.

A first useful answer from an agent gives us a baseline, with reliability on other inputs still to be shown. A goal-style prompt fixes the end state and the constraints, and leaves the route to the agent. Explicit steps stay where order or policy is mandatory. We state the target, the measure and the stopping rule ourselves. These rules came from summarising prior authorisation requests, and they apply to any task we delegate to an agent. The agent then works against a definition of done we can test.

---
