# Video script: Segment 7

When a prompt alone is enough, and the minimum set of controls an unattended agent needs.

Voice notes for TTS:
- Conversational pace, an expert teaching working professionals. Short sentences, no rush.
- "JSON" is said as the name Jason. "Schema" is SKEE-muh. "Python" and "Anthropic" are read as plain English words.
- Claim numbers are said digit by digit in pairs: "two oh four", "two nineteen". The tool names are spoken as words, "get claim" and "check policy".
- Money, times and counts are in words, "fifty cents", "sixty seconds". The date is "March twenty twenty-six".

Pronunciation map (applied to the spoken text only):
- JSON -> Jason

---

## Segment 7: A Simple Harness
*Source: `Segment7_video.html`*

### Intro (the speaker, on camera)

Hi everyone. Picture an agent we've just put live, processing expense claims unattended. One claim sends it into a loop, it repeats the same tool call overnight, and by morning it has spent the month's inference budget. The prompt told it to stop, but nothing enforced the prompt. A harness does that. It's a thin layer of code around the model that controls the tools, caps steps, time and cost, and validates inputs and outputs. It's a small build, and some work doesn't need one at all.

### Scene 1: A Simple Harness

*A prompt gives instructions, and the harness enforces them*

Every agent pilot reaches a production review sooner or later. The demo worked and the prompt is well written, and then someone asks what stops the agent when it goes wrong. If the only answer is that the prompt tells it to stop, the pilot isn’t ready, because a model weighs its instructions and a prompt can’t enforce them. Enforcement belongs in the harness, the code around the model that controls its tools, its limits and its checks. That code is deterministic: the same input gives the same result every time, which is what a policy needs and what a model can’t promise. But a harness is also software that a team has to build, run and maintain, so it should go only where the risk justifies the cost. So when is a prompt enough on its own? And when it isn’t, what’s the minimum set of controls an agent needs before it runs unattended in production?

### Scene 2: What this video covers

*From no harness to a minimal control layer*

Both answers depend on what the harness is responsible for, so we’ll define it first, one component at a time. Then we’ll decide where a prompt alone is enough, because a harness you never build has no maintenance burden. After that we add the controls, starting with the one that contains the most risk. We choose the tools an agent may use. We set limits on steps, time and cost, so a failing run has a ceiling. And we add validation on inputs and outputs, so a bad result stays out of downstream systems. Then we’ll read the control layer as code, and look at what a larger one costs.

### Scene 3: The runtime around the model

*Orchestration, tool execution, limits and logging*

A harness is the runtime around the model, the code that turns generated text into controlled action. Why does a model need one? Because a model only generates tokens. It’s stateless, so it keeps nothing between calls, and it can’t execute anything itself. The harness covers that gap with four responsibilities. The first is orchestration: it runs the loop, sending the model the current context and calling it again until the run ends. The second is tool execution. The model emits a tool call, a structured request, and the harness decides whether to run it. The third is limits, which cap what one run can consume. And the fourth is logging every step, which gives us observability, the ability to see what the agent did after the fact. In a finance process, that log is also the audit trail. Engineering teams shorten all this to one line: an agent is a model plus a harness. So two products can run the same frontier model and differ widely in reliability. When you assess an agent product, ask about the harness as closely as you ask about the model.

### Scene 4: A prompt alone, or a harness

*Who reviews the output, and who specifies the steps*

Building a harness costs engineering time, so which work justifies it? A prompt alone is enough when the input is complete, the model takes no actions, and a person reviews the output before anyone relies on it. The reviewer is the control, so a harness would add cost and remove very little risk. The work needs an agent in a harness when the model has to call tools, when nobody can specify the steps in advance, or when it runs unattended. If the work needs tools but you know the steps, there’s an option in between. Build a fixed workflow, where code owns the control flow, the order of the steps. It’s cheaper to run than an agent, and easier to audit. Picture a finance team that handles expense claims. A manager pastes in a table, asks for a five-line summary, and reviews it. That’s a prompt. But the team processes two thousand claims a month, and each look-up depends on what the last one returned. That’s an agent in a harness. An agent proposal that meets none of those conditions is a prompt or a workflow with a higher inference cost, the price of its model calls.

### Scene 5: Tool permissions and least privilege

*An allowlist sets the blast radius*

The first control is the tool registry, the set of functions the harness will execute for this agent. Every tool in it is a permission, so the registry sets the blast radius, the most damage one bad decision can do. That’s why we apply least privilege: grant only the access the job requires, and prefer read access to write access, because a failed read costs tokens and a wrong write can move money. The harness enforces the policy with an allowlist, a check in code that rejects any tool it doesn’t name. What happens when the model requests one anyway? The harness blocks the call and returns the reason as a tool result. The run continues, so the model can try another route or report the block. Do test this, because in some agent frameworks the allowed list only pre-approves tools, and others can still run. Our expense agent has two tools, both read-only. One retrieves a claim, and one checks an amount against policy. It can’t pay a claim, so the worst it can do is make a wrong recommendation. For any agent product, ask which tools have write access, and who approved them.

### Scene 6: Limits on steps, time and cost

*The first limit reached terminates the run*

Least privilege bounds what an agent can do, but it doesn’t bound how long the agent keeps going. A runaway run keeps iterating without reaching an answer, and we pay for every model call. So the harness sets three hard limits, and the first one the run reaches terminates it. Why three? Because each one catches a different failure mode. A step limit caps iterations, so it catches an agent that repeats itself. A timeout caps elapsed time, so it catches latency that builds up across slow tools. And a cost budget caps token spend, so it catches a context that grows until every call is expensive. Early versions of Anthropic’s own research agent kept searching after they had enough, and looked for sources that didn’t exist. For one expense claim, we might start with eight steps, sixty seconds and fifty cents. That’s only a starting point. Tune the values on observed runs and leave headroom, because a tight limit terminates good runs too. And check the budget before each model call, because afterwards the money is spent. At one run a claim, that holds two thousand claims to about a thousand dollars a month.

### Scene 7: Input and output validation

*Code checks the request, then the result*

Limits guarantee that a run ends, but they guarantee nothing about the quality of the result. For that we need validation at both ends of the run. Input validation checks the request before the first model call and rejects anything the agent can’t process, so we don’t pay for inference on a request that was bound to fail. Output validation checks the result before a downstream system uses it. How does code check a model’s answer? It needs a structured output, usually JSON, a standard format of named fields. A JSON Schema then defines the required fields, their data types and the allowed values. The schema check covers structure, and a second check compares the values with the original claim. In our example, a claim arrives with no claim number, and input validation rejects it. Then the agent approves claim two oh four with an empty policy rule. Output validation blocks that one, because an approval with no policy behind it won’t survive an audit. So malformed output never reaches the finance system. A valid answer can still be a wrong one, though, and that’s why high-value decisions need human approval.

### Scene 8: The gate in code

*A single enforcement point before every step*

In code, the allowlist, the limits and the approval rule become one gate, a function the harness calls before every step. Why centralise them? Because a single enforcement point is hard to bypass, and a policy change is one edit in one place. The gate runs four checks in order, and the first failure decides the result. First, it checks for eight steps or sixty seconds, and stops the run at either. Next, it projects the spend, adding the estimated cost of the next call to the total so far, and stops the run if that passes fifty cents. Then it checks the requested tool against the allowlist, and blocks anything else. And finally, it applies the approval threshold. Policy sends any claim above five hundred dollars to a person, so the gate hands back claim two nineteen, a conference fee of six hundred and forty dollars. That’s human in the loop, a person deciding at a set point, and it’s a correct outcome. Checks like these run in microseconds, and no prompt can talk them round. The thresholds set how much risk the business accepts, so a business owner should approve them.

### Scene 9: The cost of a larger harness

*Better output, at a higher total cost of ownership*

That gate is close to a minimal harness, and it’s tempting to keep extending it. A larger harness can raise output quality, but every component adds inference cost, latency and a maintenance burden. That’s the total cost of ownership, what a system costs to run and maintain over its life. So when does a component earn its place? When an observed failure shows that we need it. Each one encodes an assumption about what the model can’t do alone, and a newer model can make that assumption obsolete. In March twenty twenty-six, Anthropic published a comparison on one request, an app for making small games. A single agent took twenty minutes and nine dollars, and the game didn’t respond to the player. A full harness took six hours and two hundred dollars, and the game was playable. That’s one run of each on a superseded model, so treat it as an illustration. Still, the cheaper run delivered nothing usable, which is why cost per completed task is a better metric than cost per run. And review the harness at every model upgrade, because a component the model no longer needs is overhead.

### Scene 10: The minimal control layer

*What an unattended agent needs before production*

That’s the whole control layer around the model, and it’s small on purpose. When the input is complete and a person reviews the output, a prompt is enough. When an agent runs unattended, apply least privilege through an allowlist, cap its steps, its time and its cost, and validate what goes in and what comes out. Add components only when an observed failure justifies the cost of ownership. If you do one thing before the first unattended run, set the budget limit. It takes a few lines of code, and it fixes the most that a run can spend. A harness contains the impact of a failed run, but it can’t tell us the failure rate, and a production decision needs that number. To get it, we have to test the agent.

### Outro: Key principles

- Start with a prompt: A prompt is enough when a person reviews every output.
- Least privilege: An allowlist grants only the tools the job requires.
- Hard limits: Caps on steps, time and cost stop a runaway run.
- Validate both ends: Schema checks keep malformed output out of downstream systems.

Known: Expense claims. Unknown: Any unattended agent.

A harness is the control layer between a model and your systems, and a prompt can do without one when a person reviews every output. For an unattended agent, an allowlist enforces least privilege, hard limits cap its steps, its time and its cost, and validation protects the downstream systems. We built this for a finance team's expense claims, and the same design fits any agent that runs unattended. When a run fails, it fails within budget, and the log shows why.

---
