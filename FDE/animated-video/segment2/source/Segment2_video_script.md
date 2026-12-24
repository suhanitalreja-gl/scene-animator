# Video script: Segment 2

What a plain model cannot do, what an agent adds (a loop, tool calls and two layers of memory), and how four stages of design differ by who chooses the next action.

Voice notes for TTS:
- Measured pace, a practitioner briefing peers. Direct and formal.
- "GenAI" is read "gen A I". "API" is read as the letters "A P I". "IT" is read as the letters. "agentic" is read "ay-JEN-tik". "scratchpad" is an ordinary word.
- No dates, percentages or figures are spoken.

Pronunciation map (applied to the spoken text only):
- GenAI -> gen A I
- API -> A P I
- agentic -> ay-jentic

---

## Segment 2: From Model to Agent
*Source: `Segment2_video.html`*

### Intro (the built-in voice)

Hi everyone. An assistant with no tools can report that it will check a ticket while no query ever runs. In production that gap is a real risk, because a team may believe a record was read or changed when nothing happened. Agents address it by placing a model in a loop, with tools that execute actions and memory that carries results forward. We build that design one component at a time and apply it to ticket triage on an IT service desk.

### Scene 1: From Model to Agent

*Describing an action is not taking it*

A chat assistant with no tools can agree to check a record and then check nothing. It issues no query, opens no file and returns no result. The response is only text that describes an action, and the action never executes. Describing an action is not taking it. We call the design that closes this gap an agent: it surrounds a model with a loop, tools and memory. What must we add before a model can act, and how much control should it then receive?

### Scene 2: What this video covers

*From what a model lacks to how much choice it gets*

Closing that gap starts with its cause, since each component we add should answer a specific limitation. First, we examine what a plain model cannot do on its own, and why each limit exists. Next, we define the terms the design depends on: plain model, agent, tool call, working state and stored memory. Finally, we compare four stages of design, from an agentic chat assistant to an autonomous agent, by how much control each gives the model.

### Scene 3: What a plain model cannot do

*Text in, text out, and nothing else happens*

Every limitation of a plain model follows from how an application invokes it. By a plain model we mean one that receives a request with no tools and no memory attached: a context goes in, and inference returns tokens. Four limits follow. First, it has no access to live data, because it sees only its context and what training encoded in its weights. Consider an IT service desk that wants to automate ticket triage. A technician asks a plain model how many tickets are open against the payroll application, and supplies no ticket data. The model cannot query the ticketing system, so the only sound answer is that it has no data. Second, it takes no actions, since generating text is its only operation. Third, inference is stateless: each request stands alone, and the application must resend any history the model needs. Fourth, its parameters reflect data up to a training cutoff. The effective cutoff can differ by topic from the published date, so coverage of recent events is uneven. A plain model can therefore describe an action, and only a tool performs it.

### Scene 4: What makes an agent

*A model in a loop that chooses its next step*

Overcoming those limits requires code around the model, and the standard arrangement is a loop with tools and memory. An agent is a model in a loop with tools and memory that chooses its next step from what it observes. The loop is essential, because each result enters the context and can change the next decision. Tools give the agent a way to read and change external systems. Memory carries what one iteration learned into the next. Designs differ on whether an agent requires a persistent store. The minimum is the state held across iterations, and saving anything between sessions is a further design choice. At the service desk, a triage agent reads a ticket reporting payroll timeouts and queries the configuration database for the affected service. It then inspects what came back and decides whether it also needs the recent change records. A single request and response, with no loop, is a model call.

### Scene 5: How a tool call works

*The model proposes, a controller runs it*

Of those additions, tools are what let the agent act, so the contract between model and tool matters. A tool call is a structured request that names one operation and supplies its arguments. Common categories are search, code execution, API calls and file access. How does the model choose? The application supplies each tool’s name, description and parameter schema, and the model selects the tool that fits the task. The model emits the request and executes nothing. A controller, the application code that runs the loop, validates the arguments, checks authorisation, executes the call and returns the result. This separation matters because code enforces permissions, outside the model’s discretion. For the payroll ticket, the model calls the configuration database lookup, a read-only API, and receives the service record with its owning team. It may then propose reassigning the ticket to that team through the ticketing API. A proposed call and a confirmed change are different facts, so the controller reads the ticket back before the run reports success.

### Scene 6: Two layers of memory

*One ends with the run, the other outlasts it*

The second addition is memory, which an agent holds in two layers with different lifetimes. Working state is everything held within the current run: the messages, the tool results and a scratchpad of intermediate notes. The model reads it through the context window, so its size has a limit, and it ends with the run. Stored memory persists outside the run, in files, databases or other stores. Retrieval selects the relevant records and places them in a later context. Does every agent need both? A task that finishes within one run needs only working state. Stored memory earns its cost when a later run must resume from an earlier one. During triage, a run may find that the configuration database lists no confirmed owner for the payroll service. It writes the note owning team unconfirmed, and a file keeps it. A later run retrieves the note, checks the current service record, and keeps the question open if no owner appears. A stored note can go stale or omit a condition, so we record its source and date.

### Scene 7: Who chooses the next action

*Four designs, sorted by one question*

Tools and memory extend what a system can do, and the designer still decides how much control the model receives. We compare four stages on ticket triage. An agentic chat assistant works turn by turn and may call a tool when asked, so a technician asks it for similar past tickets. A GenAI workflow runs a fixed sequence written in code, with a model performing some steps, so every new ticket passes through the same classification step. An agentic workflow keeps the control flow in code and lets the model decide within bounded steps, such as which source to query. An autonomous agent chooses its own sequence until it meets a goal or a review condition, so it gathers evidence until triage is complete. What separates them? The deciding question is who chooses the next action. The person drives the assistant, code drives the GenAI workflow, code and model share the agentic workflow, and the model drives the autonomous agent. Other classifications sort by different properties, such as how much oversight the person retains. These stages do not form a maturity ladder. A fixed workflow can give the model less latitude than a chat assistant, so we match the design to the task.

### Scene 8: What we established

*Five points, in the order we built them*

The whole design follows from the gap between describing an action and executing it. A model on its own generates text, and any effect on an external system passes through a tool. A loop with tools and memory lets each step depend on observed results, which turns the model into an agent. The model proposes each call and the controller executes it, so we judge success on the returned evidence. Working state ends with the run, while stored memory persists, with a source and date on every note. Asking who chooses the next action places all four stages. Before relying on an assistant that promises a check, confirm which tool it holds and what that tool returned. Each iteration of the loop has its own structure, which is where the next video starts.

### Outro: Key principles

- Only a tool acts: A model can describe an action, and only a tool performs it.
- A model in a loop: An agent chooses each next step from what its tools return.
- Proposed is not confirmed: A controller runs every tool call, and we check the evidence it returns.
- Two layers of memory: Working state ends with the run; stored notes keep their source and date.

Known: Ticket triage. Unknown: Any tool-using system.

An agent is a model in a loop with tools and memory, and a model on its own can only describe an action. Inside the loop, it chooses each step from what tools return. A controller executes every call, and we verify the result. Working state ends with the run, and stored notes keep their source and date. We applied this to service desk ticket triage, and it holds for any system that acts through tools. When an assistant promises a check, we ask which tool performs it.

---
