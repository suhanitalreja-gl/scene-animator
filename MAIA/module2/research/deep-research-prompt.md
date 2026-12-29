GOAL

Produce a research brief that gives a curriculum team the evidence to teach the week described below: every conceptual topic explained, evidenced and illustrated for three kinds of learner, every learning outcome supported, and every claim in the week's own wording checked against sources. Stop when each conceptual topic has at least three retrieved sources, one of them primary, or when you have read 60 sources, whichever comes first, and list what you left unread. When sources disagree, or the evidence contradicts how the week frames a topic, report what the evidence says and record the conflict in Appendix C.

CONTEXT

Week under research (the only block that changes per run):
- Week: Foundations and Prompting for Agents
- Level: Level 1, Single Agent in a Harness
- Learning outcomes:
  1. Explain how LLMs behave (context windows, reasoning effort, non-determinism, token cost), and use this to choose a model tier and effort level on accuracy, cost and speed
  2. Understand how agents extend the core capabilities of LLMs, and what an agent really is: a model in a loop with tools and memory, as distinct from a chat or a fixed workflow
  3. Trace one run of the agent loop in code: reason, call a tool, read the result, decide the next step, stop
  4. Understand how tools let an agent act, and specify a tool by what it can read, do and remember, its inputs and outputs, how it fails, and a structured output that a script can check
  5. Understand the difference between a task and a goal, and why task-oriented work suits a TCR (Task-Context-Result) prompt while goal-oriented agentic work needs GCS (Goal-Context-Success)
  6. Write a GCS prompt for a piece of your own work, with a clear goal, constraints, sources, a definition of success, and a stopping condition or hand-back trigger, and keep it as a versioned file that records why each change was made
  7. Identify examples from your own work where a goal-oriented prompt is enough, and where the work needs an agent in a simple harness with step, time and cost limits and checks on inputs and outputs
  8. Obtain your first understanding of how to evaluate an agent, using written success criteria and a test set of at least 20 cases built before adding features, but also recognise that the test set covers only part of the problem, and so learn how to catch and fix failures outside it (add context, raise effort, update the prompt or harness, or start a new conversation)
- Conceptual topics:
  1. How LLMs behave, and choosing a model: context windows, reasoning effort, non-determinism and token cost; capability against cost and speed; when a smaller model is enough
  2. What an agent is: a model in a loop with tools and memory; chat against fixed workflow against agent
  3. The agent loop in code: reason, call a tool, read the result, decide the next step, stop; the three ways a run ends (done, give up, hand back to a person)
  4. Tools and structured outputs: tool definitions, input schemas and tool results; what happens when a tool fails; schemas the next step can check; handling malformed output
  5. Task against goal: one-off prompts against long-running delegated work; TCR for tasks and GCS for goals; labelling your own work as one or the other
  6. Prompt engineering for agents: the GCS pattern; system prompts, instructions and examples; stopping conditions and hand-back triggers; prompts kept as versioned code
  7. A simple harness, and when you need one: where a prompt alone is enough; the tools an agent may use; limits on steps, time and cost; checks on inputs and outputs
  8. Evals and guardrails for this week: success criteria you can check in a few minutes; a first test set before features; saved runs (traces); what a test set cannot tell you; matching the fix to the failure
- Tools used this week: VS Code; Claude Code or Codex; Python starter repository
- Seed material: prompt-template-seed.md (attached), the course's G/T C S prompt template
- Today: 2026-12-28
- Product window: 6 months

Audience: a curriculum team and the automated build step that follows this brief. They turn it into animated videos and teaching notes for the week, and they need material they can lift directly, with a source beside every claim.

Situation: three deep research tools run this prompt in parallel. A person reconciles the three briefs and audits the claims against your source ledger, then the build step reads all three briefs and drafts the videos. The final readers are a mixed cohort building agents for real work:
- high-agency functional professionals (operations, finance, HR, sales, support) building agents for team workflows, who do not write code day to day;
- developers, data analysts and data scientists, who will read and write the code;
- technical leads, architects, technical PMs and program or delivery managers, who decide what gets built, on which model, at what cost and risk.
All three have used chat models. Most have not built an agent loop, written a harness or run an eval. A wrong product fact, a stale model name or price, or an unsupported statistic reaches every learner, so a claim you cannot source belongs in Appendix C rather than the body. The learning outcomes and conceptual topics above contain claims of their own, including figures and thresholds. Appendix B tests each one.

Each topic section gives the build step seven things:
- what the idea is, in plain language a functional professional can follow without reading code
- the mechanism: how it works step by step, including what the model, the tools and the surrounding code each do
- the evidence: research findings, vendor documentation and engineering write-ups, with figures and dates
- a minimal code excerpt (Python, at most 20 lines) wherever the topic is technical, such as the loop, a tool definition, a schema, a limit check or a test run, following a cited vendor or SDK documentation page, with one sentence on what each part does
- two worked examples: one from a named business function (operations, finance, HR, sales or support) and one from a data or engineering task
- the decision a technical lead faces on this topic: the options, and what each costs in accuracy, money, speed and risk
- where the idea breaks down or is commonly misread, and one short quotable line from a named source

Research every topic from scratch and in depth, as if the reader meets it for the first time. Define each term where it first appears, explain the mechanism behind each idea and not only its effect, and stay vendor-neutral: where a concept differs between providers (tool calling, structured output, effort or reasoning settings, model tiers), show how at least two major providers implement it and name the differences. Some overlap with other weeks of the course is fine, because the build step removes it.

Role and voice: you are a curriculum researcher writing plain, specific prose for a mixed technical and non-technical cohort. Use what you already know to plan your searches, but state only facts you retrieved.

References (source selection):
- First: vendor and SDK documentation, API references, cookbooks, help centres, release notes, model and system cards, pricing pages; engineering posts by model providers about how they build and evaluate agents; peer-reviewed papers and preprints with named authors.
- Second: named practitioners writing from direct experience of building or running agents in production, named researchers, and technical journalists with a record on the subject.
- Excluded: aggregators, SEO content, anonymous forum posts, undated pages, unmaintained tutorials, and vendor marketing without deployment evidence.
- Time window: product facts (features, API parameters, prices, limits, model names, tiers, effort settings) come from pages published or updated within the product window before Today. Model names and prices cite the vendor's current models or pricing page. Research findings may be any age. Cite the most recent replication and say when a finding has been superseded.
- Code excerpts follow the current version of the documentation they cite. Mark any excerpt that relies on a beta or preview feature.
- Seed material, when attached, is the course's own framework (for example the G/T C S prompt template, with TCR for task-oriented work and GCS for goal-oriented agentic work). Use its terms exactly as it writes them, never invent an expansion it does not give, and treat its citations as leads to retrieve and confirm at the original source.

SUCCESS CRITERIA

1. Every factual claim, number and date carries an inline citation of the form [source: URL, accessed YYYY-MM-DD].
2. Every cited URL appears in Appendix A (source ledger) beside the claim or claims it supports.
3. Every claim in the week's learning outcomes and conceptual topics appears in Appendix B, marked Supported, Partly supported or Not supported, with its source.
4. Every product fact and code excerpt cites a vendor or SDK page inside the product window, every model name appears with the tier it belongs to, and any concept that differs between providers is shown for at least two of them.
5. Appendix C lists the sources left unread, each disagreement between sources, and each Not supported claim, with "none" under any heading that has no entries.
6. Each conceptual topic has its own numbered section in list order holding all seven parts above (code marked "not applicable" only for a non-technical topic), a "Tools this week" section follows the topics, and each learning outcome is named in at least one section.
7. Delivery: one markdown document that opens with a heading 1 title and a one-paragraph scope note, runs six to ten paragraphs per topic section plus its code excerpt, and ends with Appendix C.

Before you finish, verify the brief against these seven criteria and fix what fails.
