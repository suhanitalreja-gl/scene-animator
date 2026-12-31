# Video script: Segment 7

When a prompt alone is enough, and the minimum set of controls an unattended agent needs.

Voice notes for TTS:
- Measured pace, a practitioner briefing peers. Direct and formal.
- "JSON" is said as the name Jason. "Schema" is SKEE-muh. "Python" and "Anthropic" are read as plain English words.
- Request numbers are read "three ten" and "three twenty-six". The tool names are spoken as words, "get request" and "check policy".
- Money, times and counts are in words, "fifty cents", "sixty seconds". The date is "March twenty twenty-six".

Pronunciation map (applied to the spoken text only):
- JSON -> Jason

---

## Segment 7: A Simple Harness
*Source: `Segment7_video.html`*

### Intro (the speaker, on camera)

Hi everyone. An agent goes live and processes sales discount requests unattended. One request sends it into a loop, it repeats the same tool call overnight, and by morning it has spent the month's inference budget. The prompt told it to stop, but nothing enforced the prompt. A harness provides that enforcement. It is a thin layer of code around the model that controls the tools, caps steps, time and cost, and validates inputs and outputs. We build one for that agent, and establish which work needs none.

### Scene 1: A Simple Harness

*A prompt gives instructions, and the harness enforces them*

An agent pilot reaches its production review with a clean demo and a well-written prompt, and someone asks what stops the agent when it goes wrong. If the only answer is the prompt, the pilot is not ready. A model weighs its instructions, and a prompt cannot enforce them. Enforcement belongs in the harness, the code around the model that controls its tools, its limits and its checks. That code is deterministic, so the same input gives the same result every time. A policy needs that guarantee, and a model cannot give it. A harness is also software that a team has to build, run and maintain, so it belongs only where the risk justifies the cost. When is a prompt enough on its own? When it is not, what is the minimum set of controls an agent needs before it runs unattended in production?

### Scene 2: What this video covers

*From no harness to a minimal control layer*

Both answers depend on what the harness is responsible for, so we define it first, one component at a time. We then decide where a prompt alone is enough, because a harness you never build has no maintenance burden. After that, we add the controls, starting with the one that contains the most risk. We choose the tools an agent may use. We set limits on steps, time and cost, so a failing run has a ceiling. We add validation on inputs and outputs, so a bad result stays out of downstream systems. Finally, we read the control layer as code, and examine what a larger one costs.

### Scene 3: The runtime around the model

*Orchestration, tool execution, limits and logging*

A harness is the runtime around the model, the code that turns generated text into controlled action. A model needs one because it only generates tokens: it keeps nothing between calls, and it cannot execute anything itself. The harness covers that gap with four responsibilities. The first is orchestration: it runs the loop, sending the model the current context and calling it again until the run ends. The second is tool execution. The model emits a tool call, a structured request, and the harness decides whether to run it. The third is limits, which cap what one run can consume. The fourth is logging every step, which gives us observability. In a regulated process, that log is also the audit trail. In short, an agent is a model plus a harness. Two products can therefore run the same frontier model and differ widely in reliability. When you assess an agent product, ask about the harness as closely as you ask about the model.

### Scene 4: A prompt alone, or a harness

*Who reviews the output, and who specifies the steps*

Building a harness costs engineering time, so we need to know which work justifies it. A prompt alone is enough when the input is complete, the model takes no actions, and a person reviews the output before anyone relies on it. The reviewer is the control, so a harness would add cost and remove very little risk. The work needs an agent in a harness when the model has to call tools, when nobody can specify the steps in advance, or when it runs unattended. If the work needs tools but you know the steps, there is an option in between: a fixed workflow, where code owns the order of the steps. It is cheaper to run than an agent, and easier to audit. Consider a sales operations team that handles discount requests from its account managers. A sales manager pastes in a table, asks for a five-line summary, and reviews it, so a prompt is enough. The team also decides three thousand requests a month, and each look-up depends on what the last one returned, so that work needs an agent in a harness. An agent proposal that meets none of those conditions is a prompt or a workflow with a higher inference cost.

### Scene 5: Tool permissions and least privilege

*An allowlist sets the blast radius*

The first control is the tool registry, the set of functions the harness will execute for this agent. Every tool in it is a permission, so the registry sets the blast radius, the most damage one bad decision can do. We therefore apply least privilege: grant only the access the job requires. We prefer read access to write access, because a failed read costs tokens and a wrong write can move money. The harness enforces the policy with an allowlist, a check in code that rejects any tool it does not name. When the model requests one anyway, the harness blocks the call and returns the reason as a tool result. The run continues, so the model can try another route or report the block. Test this behavior, because in some agent frameworks the allowed list only pre-approves tools, and others can still run. Our discount agent has two tools, both read-only. One retrieves a request, and one checks a discount against policy. It cannot change a price, so the worst it can do is make a wrong recommendation. For any agent product, ask which tools have write access, and who approved them.

### Scene 6: Limits on steps, time and cost

*The first limit reached terminates the run*

Least privilege bounds what an agent can do, but it does not bound how long the agent keeps going. A runaway run keeps iterating without reaching an answer, and we pay for every model call. The harness sets three hard limits, and the first one the run reaches terminates it. We need three because each one catches a different failure mode. A step limit caps iterations, so it catches an agent that repeats itself. A timeout caps elapsed time, so it catches latency that builds up across slow tools. A cost budget caps token spend, so it catches a context that grows until every call is expensive. Early versions of Anthropic’s own research agent kept searching after they had enough, and looked for sources that did not exist. For one discount request, we might start with eight steps, sixty seconds and fifty cents. We then tune the values on observed runs and leave headroom, because a tight limit terminates good runs too. We check the budget before each model call, because afterward the money is spent. At one run a request, that holds three thousand requests to about fifteen hundred dollars a month.

### Scene 7: Input and output validation

*Code checks the request, then the result*

Limits guarantee that a run ends, but they guarantee nothing about the quality of the result. For that we need validation at both ends of the run. Input validation checks the request before the first model call and rejects anything the agent cannot process, so we do not pay for inference on a request that was bound to fail. Output validation checks the result before a downstream system uses it. Code can check a model’s answer only when the output is structured, usually as JSON, a standard format of named fields. A JSON Schema then defines the required fields, their data types and the allowed values. The schema check covers structure, and a second check compares the values with the original record. In our example, a discount request arrives with no account number, and input validation rejects it. Then the agent approves request three ten with an empty policy rule. Output validation blocks that one, because an approval with no policy behind it will not survive an audit. Malformed output therefore never reaches the pricing system. A valid answer can still be a wrong one, so high-value decisions also need human approval.

### Scene 8: The gate in code

*A single enforcement point before every step*

In code, the allowlist, the limits and the approval rule become one gate, a function the harness calls before every step. We centralize them because a single enforcement point is hard to bypass, and a policy change is one edit in one place. The gate runs four checks in order, and the first failure decides the result. First, it checks for eight steps or sixty seconds, and stops the run at either. Next, it projects the spend, adding the estimated cost of the next call to the total so far, and stops the run if that passes fifty cents. Then it checks the requested tool against the allowlist, and blocks anything else. Finally, it applies the approval threshold. Policy sends any discount above thirty percent to a person, so the gate hands back request three twenty-six, which asks for forty percent. That is human in the loop, a person deciding at a set point, and it is a correct outcome. Checks like these run in microseconds, and no prompt can override them. The thresholds set how much risk the business accepts, so a business owner should approve them.

### Scene 9: The cost of a larger harness

*Better output, at a higher total cost of ownership*

That gate is close to a minimal harness, and there is a constant temptation to extend it. A larger harness can raise output quality, but every component adds inference cost, latency and a maintenance burden. Together these make up the total cost of ownership, what a system costs to run and maintain over its life. A component earns its place when an observed failure shows that we need it. Each one encodes an assumption about what the model cannot do alone, and a newer model can make that assumption obsolete. In March twenty twenty-six, Anthropic published a comparison on one request, an app for making small games. A single agent took twenty minutes and nine dollars, and the game did not respond to the player. A full harness took six hours and two hundred dollars, and the game was playable. That is one run of each on a superseded model, so treat it as an illustration. The cheaper run still delivered nothing usable, which is why cost per completed task is a better metric than cost per run. Review the harness at every model upgrade, because a component the model no longer needs is overhead.

### Scene 10: The minimal control layer

*What an unattended agent needs before production*

The control layer around the model is small, and each part of it answers a specific risk. When the input is complete and a person reviews the output, a prompt is enough. When an agent runs unattended, apply least privilege through an allowlist, cap its steps, its time and its cost, and validate what goes in and what comes out. Add components only when an observed failure justifies the cost of ownership. If you do one thing before the first unattended run, set the budget limit. It takes a few lines of code, and it fixes the most that a run can spend. A harness contains the impact of a failed run, but it cannot tell us the failure rate, and a production decision needs that number. To get it, we have to test the agent.

### Outro: Key principles

- Start with a prompt: A prompt is enough when a person reviews every output.
- Least privilege: An allowlist grants only the tools the job requires.
- Hard limits: Caps on steps, time and cost stop a runaway run.
- Validate both ends: Schema checks keep malformed output out of downstream systems.

Known: Discount requests. Unknown: Any unattended agent.

A harness is the control layer between a model and your systems, and a prompt can do without one when a person reviews every output. For an unattended agent, an allowlist enforces least privilege, hard limits cap its steps, its time and its cost, and validation protects the downstream systems. We built this for a sales team's discount requests, and the same design fits any agent that runs unattended. When a run fails, it fails within budget, and the log shows why.

---
