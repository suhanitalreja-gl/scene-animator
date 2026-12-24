# Video script: Segment 6

Choosing how much to build, from a prompt alone to a GenAI or agentic workflow, judged on five criteria, with the signals that a prompt is outgrown and the cost of building what nobody needed.

Voice notes for TTS:
- Measured pace, a practitioner briefing peers. Direct and formal.
- "GenAI" is read "Gen A I". "Anthropic" as usual. "Agentic" is read as an ordinary English word.
- Dates in spoken form, "April twenty twenty-six". Numbers in words.

Pronunciation map (applied to the spoken text only):
- GenAI -> Gen A I

---

## Segment 6: When a Prompt Suffices
*Source: `Segment6_video.html`*

### Intro (the speaker, on camera)

Hi everyone. A request for an AI solution often arrives as one sentence, and the first proposal on the table is a multi-agent system. Unneeded layers add cost, latency and failure modes that the client then has to operate. An under-built solution never becomes dependable. Five criteria settle the level of build: frequency, volume, integrations, need for determinism and risk. We apply them to outage and maintenance-log summaries at an energy utility and establish when a single prompt is enough.

### Scene 1: When a Prompt Suffices

*How much we build before anything is useful*

A request for an AI solution often arrives as one sentence, attached to a problem nobody has measured. Cycle time, queueing points and ownership are all still unknown. For a Forward Deployed Engineer, the first design decision is how much to build: a single prompt, a GenAI workflow or an agentic workflow. An under-built solution fails to deliver. An over-built one adds cost, latency and failure modes that the client has to operate. So how much must we build before anything is useful?

### Scene 2: What this video covers

*The options first, then how to judge them*

Answering that question starts with the options, since we cannot assess a problem against undefined choices. First, we define a prompt alone and set it against the two kinds of workflow. Second, we assess a problem on five criteria. Third, we identify the work a prompt handles with nothing built around it. Then we examine the signals that a prompt has been outgrown. Finally, we weigh the cost of building what nobody needed.

### Scene 3: Three ways to build

*Choose the lowest level that works*

Three levels of build are available to us, and two of them are workflows. In a GenAI workflow, our code fixes the order of the model calls. In an agentic workflow, the model selects some of the steps itself and executes them through tool calls. The third option is a prompt alone: a person writes one prompt containing the material, reviews the output, and builds nothing around it. We default to the prompt and move up a level only when one of five criteria demands it. Frequency comes first, since an occasional task rarely repays the cost of automation. Volume follows, because one reviewer can check a handful of outputs, while thousands exceed any review capacity. Integrations matter because a prompt sees only the context we supply. The need for determinism counts, since generated output varies between runs, and exact repeatability requires code. Finally, risk sets how much control each action requires. None of the five carries a fixed threshold, and the aim throughout is the lowest level of complexity that reliably meets the requirements. Consider an energy utility that wants help with its outage reports and maintenance logs. Computing an outage’s duration from two validated timestamps under an agreed rule belongs in ordinary code, where a model adds nothing.

### Scene 4: Prompt-sized problems

*Bounded work on supplied material*

Where a task does call for a model, we test a single prompt first, so we need to know which work it can complete. A prompt is sufficient for a bounded task that arrives with its material and has a human reviewer. Bounded means that a single pass completes the task. Supplied material means that the task needs no retrieval or integration. Review catches errors before they carry a cost, provided the reviewer can verify the output in the time available. Five kinds of work usually qualify: research memos, summaries and comparisons, drafted communications, one-off data analysis, and policy answers or meeting notes. The task category alone does not establish fit; these three properties do. At the utility, an operations manager wants a short note on one feeder fault. It compares the outage report, the crew’s maintenance log and the inspection standard. All three go into one goal, context and success prompt, the model drafts, and an engineer checks each statement against its source passage. If the note needs a freshly computed reliability table, or another system must receive it, we reassess.

### Scene 5: Outgrowing a prompt

*Each signal points somewhere different*

A prompt that fits the work today can stop fitting as usage grows, and four signals indicate when. The first signal, repeated runs, appears when the same task recurs every week and manual pasting becomes the bottleneck. The second is multiple systems, since reading and writing live state requires integration. The third is an audit requirement for a durable record of who decided what and why, which a chat history provides poorly. The fourth is a service level, a response time the client commits to and measures, which ad hoc prompting cannot guarantee. Suppose every maintenance log that records a defect needs an engineer’s acknowledgement within two working days. As an illustration, about forty such logs arrive each week. A weekly prompt can summarise them, yet it cannot show that each received its acknowledgement on time. What should replace it? The utility needs a record of receipt, acknowledgement and exceptions, and we know the steps, so a fixed workflow or plain code fits. The same holds wherever predictability and auditability are the requirement. An agentic branch earns its place only where the path is open-ended across systems, such as a repeat fault where each lookup determines the next.

### Scene 6: The cost of extra layers

*Keep a stage only if it earns it*

Building beyond what the work requires carries three costs. Each additional layer raises inference cost, since we pay for every model call. It raises latency, as stages wait on one another. It also introduces failure modes, and an error in one stage can compound in the next. A layer can also outlive its purpose. In April twenty twenty-six, Anthropic’s engineering team reported building context resets, which restart a model with a fresh context window. They addressed a model that tended to end tasks early. A later model no longer did so, which left the resets as overhead with no function. This is one system, and it yields no general figure for the cost of over-engineering. We therefore ask each stage to prove its value by measurement. Suppose a design for the utility adds separate agents for outage reports, maintenance logs and inspection records. Before building them, we compare that design with one reviewed summary on fact coverage, unsupported statements, time and cost. Pressure to deliver before storm season is a reason to run this comparison, because weeks spent on unneeded layers are lost. A stage stays only for a measured gain or a required control, so a mandatory review remains even when it slows the process.

### Scene 7: What we established

*Build the least that reliably does the job*

The right starting point is the lowest level of build that reliably meets the requirements. We move up only when frequency, volume, integrations, determinism or risk demand it. A prompt alone suffices for a bounded task on supplied material with human review. Repeated runs, multiple systems, audit requirements and service levels indicate that it has been outgrown. The usual replacement is a fixed workflow or plain code, ahead of any agent. Each additional stage must justify itself with a measured gain or a required control. Before proposing a build, record which of the five criteria the work demands more than a prompt; if none does, ship the prompt. Applying those criteria takes facts about the client’s work, which is where finding the real problem begins.

### Outro: Key principles

- Lowest level first: We start at the lowest level of build that reliably meets the need.
- When a prompt is enough: Supplied material, a bounded task and a reviewer make a prompt enough.
- Signals point to workflows: An outgrown prompt points to a fixed workflow or code before an agent.
- Stages earn their place: An extra stage stays only for a measured gain or a required control.

Known: Utility outage logs. Unknown: Any one-line request.

Build at the lowest level that reliably meets the requirements. A prompt is enough when the task is bounded, the material is supplied and a person reviews the result. Repeated runs, multiple systems, audits and service levels outgrow it, and point first to a fixed workflow or code. An extra stage stays only for a measured gain or a required control. We applied these to a utility's outage logs, and they transfer to any one-line request. We can now justify a level of build.

---
