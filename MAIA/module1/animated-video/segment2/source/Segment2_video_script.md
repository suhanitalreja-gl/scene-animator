# Video script: Segment 2

Defines an agent by its components, then separates it from a chat and a fixed workflow by asking who picks the next step.

Voice notes for TTS:
- Measured pace, a practitioner briefing peers. Direct and formal.
- "Anthropic" is read "an THROP ik". "OpenAI" is read "open A I".
- Request numbers are read as spoken, "request one eighteen". Dates in spoken form, "June twenty twenty-five".

Pronunciation map (applied to the spoken text only):
- Anthropic -> Anthropic
- OpenAI -> open A I

---

## Segment 2: What an Agent Is
*Source: `Segment2_video.html`*

### Intro (the speaker, on camera)

Hi everyone. A developer presents a new product to the wider team and calls it an agent, and nobody in the room can define the term with certainty. That matters, because an agent usually costs more to run than a chat product and needs tighter controls, and the label alone does not tell us which one we have. We cover the components of an agent, then follow one system access request with no approval to see what decides each step.

### Scene 1: What an Agent Is

*Two products carry the label, and one is agentic*

A product shortlist comes down to two systems, and both vendors call theirs an agent. The first product takes a prompt, generates a response, and waits for the next prompt. The second product takes a goal, calls other systems, checks what came back, and returns with the work complete. Only the second one is “agentic”, which means the model itself directs the work toward the goal. How far such a system can go without a person steering each step is its “autonomy”. Autonomy is what an agent adds, and it is also the source of the extra cost and the extra risk. A product without autonomy may still be the right purchase, but it has a different cost profile, different failure modes and different controls. The label therefore affects what we budget for and what we test. How do we tell, from the architecture, whether a product is an agent?

### Scene 2: What this video covers

*Components first, then control flow and cost*

To answer that question, we need the components of an agent before we compare it with anything else. First, we define four terms: agent, loop, tool and memory. We then follow a tool call, to establish which component executes it and where the permissions sit. Next, we compare a chat, a fixed workflow and an agent on control flow, meaning what decides the order of the steps. Finally, we decide when an agent justifies its token consumption and its operational risk.

### Scene 3: A model, a loop and tools

*The architecture that turns a model into an agent*

A chat assistant and an agent can run on the same large language model, so the difference sits in the architecture built around it. An “agent” is a model running in a loop, with access to tools, that chooses its own next step toward a goal. On its own, a model only performs inference: text goes in, generated text comes out, and the call ends. The architecture adds two components. The first is the “agentic loop”, code that calls the model repeatedly until it meets a stopping condition. On each iteration the model reads the current state, meaning everything gathered so far, and picks an action. Iteration is necessary because, in multi-step work, the correct fourth action depends on the result of the third. The second component is the tool, a function the model can request, such as a database query or a draft email. Tools connect the model to live systems, so it can work with current data and take action. That raises the product’s value and its risk together, so ask any vendor which tools the model can call, and on which systems. Memory completes the set, and it depends on how tool calls work.

### Scene 4: The model requests, the runtime executes

*Every tool call passes through code you control*

Giving a model tools sounds like giving it direct access to your systems, but the model never executes anything. It emits a tool call, also known as a function call: a structured request that names the function and supplies its arguments, such as an employee number. The runtime, the application code around the model, receives that request. It executes the call against the system of record, the database the business treats as authoritative. Then it appends the result to the model’s context, and the model chooses its next action. Every step therefore divides three ways: the model requests, the runtime executes, and the result returns. That separation puts a control point between the decision and the change in a live system. The runtime can enforce permissions, reject a call, or hold it at an approval gate until a person signs off. Those controls are deterministic, which means the same rule applies every time, whatever the model generates. When a product claims to be safe, ask which controls the runtime enforces. A rule that exists only in the prompt is a request, and the model can miss it.

### Scene 5: Stateless model, managed memory

*Short-term state for one run, long-term storage across runs*

Every tool result has to stay available for later steps, and the model cannot hold it, because a model is stateless and retains nothing between calls. Memory is the state that the runtime stores and puts back into the context window. There are two types. Short-term memory is the state of a single run, one execution from goal to finish. The runtime logs each tool call and result, resends that history on every call, and discards it when the run ends. Long runs strain it: near the context limit, the runtime typically summarizes older history, and early instructions can drop out. Long-term memory persists across runs, usually in files or a database that the agent reaches through a tool. It is worth building only when one run should inform another, because stored data needs upkeep, access rules and a retention policy. A product that claims to remember should be able to say what it stores, where, and for how long. That completes the definition of an agent: a model in a loop, with tools and memory, choosing its own next step toward a goal.

### Scene 6: Control flow in a chat and a workflow

*Who picks the next step, the user or the code*

A system can have every one of those components and still not be an agent, because control flow is what classifies it. The test is one question: who picks the next step? In a chat, the user does. The model generates one response, and execution stops until the next prompt. A person reviews every turn, so the risk is low, but throughput is limited to that person’s time. In a fixed workflow, a developer has already picked, and wrote the sequence into code. This is deterministic orchestration, the approach behind traditional workflow automation. A model may run inside a step, classifying a message for example, but it cannot add, skip or reorder steps. Cost is therefore predictable, and the system is easy to audit. A fixed workflow fails on edge cases, the inputs that fall outside the planned paths. Each one needs another rule, and the maintenance burden grows. A chat leaves control with the user, a fixed workflow puts it in code, and one option remains.

### Scene 7: An agent selects its own next step

*The model controls the flow while the run is live*

The third option gives control flow to the model, and that is the defining property of an agent. We supply a goal, a set of tools and some limits, and the model selects each step from the result of the last one. We accept less predictability because some processes branch on what they find, and nobody can list every path at design time. Consider an IT team with nine hundred system access requests a month, and an agent with two read-only tools: one retrieves a request, and the other checks the access policy. On request one eighteen, the first call returns a contractor who wants the customer database, with no manager approval on file. The missing approval makes the policy the next thing to check, so the agent calls the second tool. The policy requires manager approval for every contractor, so the agent stops and returns a refusal that cites the rule. A request for administrator rights would end in escalation to a person. The tradeoff is testing. The same input can produce different runs, so a single demo says little about reliability, and we need pass rates across many cases.

### Scene 8: The cost of autonomy

*About four times the token consumption of a chat*

Autonomy has a running cost, and the first part of it is token consumption. The runtime resends the history on every iteration, so input tokens compound as a run gets longer. In Anthropic’s own data from June twenty twenty-five, agents used about four times as many tokens as chats. That is one vendor’s internal data, so measure your own workload before you set a price or a margin. Reliability is the second cost, because errors compound: an early wrong result feeds every later step. We therefore start with the simplest design that works, and move to an agent when one of three signs appears. The first is complex judgment. The second is a rule set that has become too hard to maintain. The third is heavy reliance on unstructured data, such as emails and documents. If every access request needed the same two checks in the same order, a fixed workflow would cost less. Choose an agent when the path varies by case, and that flexibility is worth the inference cost.

### Scene 9: What makes it an agent

*Four components, and one question about control flow*

We can now classify any product sold as an agent, and one question is enough once we know the components. An agent is a model in a loop, iterating until it meets a stopping condition. Tools connect it to live systems, while the runtime executes each call and enforces permissions. Memory lives outside the model, because the model is stateless and the runtime manages the state. A fixed workflow can include all of that, so control flow decides the classification. The user directs a chat, code directs a workflow, and the model directs an agent. At your next product review, ask who picks the next step. If the answer is code, expect lower inference cost and an easier audit. If the answer is the model, that choice happens inside the loop, and the loop is short enough to read.

### Outro: Key principles

- A model in a loop: An agent iterates toward a goal until it meets a stopping condition.
- The runtime executes: The model requests a tool call, and the runtime enforces permissions.
- Memory outside the model: The model is stateless, so the runtime manages the state.
- Model-led control flow: The model picks each step, where a workflow follows fixed code.

Known: One access request. Unknown: Any agentic product.

An agent is a model in a loop, iterating toward a goal. The model requests each tool call, and the runtime executes it, so permissions and approvals sit in code. The model is stateless, so the runtime manages the memory. And in an agent, the model controls the flow. We saw that on one access request with no approval, and it applies to any product sold as agentic. Once we know what picks the next step, we can estimate the cost and decide which controls the system needs.

---
