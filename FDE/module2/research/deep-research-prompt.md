GOAL

Produce a research brief that gives a curriculum team the evidence to teach one unit of the AI Forward Deployed Engineer Program: every conceptual topic explained, evidenced and illustrated, every learning outcome supported, and every claim in the unit's own wording checked against sources. Stop when each conceptual topic has at least three retrieved sources, one of them primary, or when you have read 60 sources, whichever comes first, and list what you left unread. When sources disagree, or the evidence contradicts how the unit frames a topic, report what the evidence says and record the conflict in section 9. State only facts you retrieved. A claim you cannot source belongs in section 9, not in the body.

CONTEXT

Research date: 2026-12-29
Every recency rule below counts back from this date. Use it, not your own sense of today.

Unit under research:
- Course and stage: AI Forward Deployed Engineer (FDE) Program. This unit is Stage 1 work: packaging know-how for an LLM and measuring a process before anything is built. It comes before deterministic workflows (Week 3) and before observability is taught.
- Unit: Week 2, Context and Process Mapping
- Learning outcomes:
  1. Understand the limitations of one-off GCS prompting: real client work needs an agent to execute a series of goals and tasks rather than just a few, and ad-hoc prompting does not scale across runs, people and cases
  2. Understand how a reusable prompt file turns a good GCS prompt into a repeatable process, and why the Markdown (.md) file format matters: it is readable by both people and LLMs, and easy to version and share
  3. Understand what a Skill really is - a folder with a SKILL.md file, plus optional reference files, examples and scripts, that an agent loads when the task calls for it - and how it extends a reusable prompt file
  4. Understand how to curate the context an agent needs (instructions, files, examples, and what to exclude), and package expert know-how into a reusable Skill
  5. Understand how to version and publish a Skill in Git, with instructions clear enough for a teammate to use it without your help, and with limits on what it can read and send
  6. Understand how evaluating a Skill differs from evaluating a single prompt (does it load when it should, does it follow the required steps, does it hold up across different cases and users), using a 10-case rubric test set, but also recognize that you cannot yet see how others use a shared Skill, and so the rubric is only an indicator of how it performs in real use
  7. Identify business processes that an LLM can execute one-shot (in a single run, from input to finished output) and understand why these map well to Skills, weighing build vs buy and the cost per task against doing the work by hand
  8. Understand how to map a business process as it runs today (steps, hand-offs, waiting time, manual checks, data sources), and how a baseline and target KPI turn a vague problem into a measurable one
- Topics and subtopics:
  Topic 1 (outcome 1). The Limits of One-Off GCS Prompting
  - 1.1 Where Week 1 left off: you can now write a GCS prompt and test its output, but that proves one prompt on one problem, and repeated runs are the first signal that you've outgrown it
  - 1.2 From a few goals to a series: why client work is a chain of goals and tasks, each depending on the one before
  - 1.3 Why ad-hoc prompting doesn't scale: rewriting the prompt each time, different people getting different results, and know-how lost in chat histories
  - 1.4 What a reusable process needs: the same instructions, the same context and the same definition of success on every run

  Topic 2 (outcome 2). Reusable Prompt Files and Markdown
  - 2.1 The reusable prompt file: saving a GCS prompt outside the chat, so it can be run, reviewed and improved
  - 2.2 What stays fixed and what changes: standing instructions in the file, this case's inputs at run time
  - 2.3 Why Markdown (.md): plain text that people can read, LLMs can follow and Git can compare line by line
  - 2.4 Markdown basics for prompt files: headings, numbered steps, lists, tables and code blocks
  - 2.5 Where a single prompt file falls short: it grows too long, has no place for reference files, and someone must remember to use it

  Topic 3 (outcome 3). What a Skill Really Is
  - 3.1 The definition: a folder of stored know-how for doing one kind of task, built around a SKILL.md file
  - 3.2 Anatomy of a SKILL.md: the name, the description (what it does and when to use it) and the instructions
  - 3.3 Supporting files: references, examples and templates, and scripts
  - 3.4 How a Skill loads: the agent sees only the name and description first, then the full instructions, then supporting files as needed, and why this saves context and tokens
  - 3.5 Extending the Week 1 decision framework: one-off prompt vs. prompt file vs. Skill vs. GenAI workflow, and when to use which

  Topic 4 (outcome 4). Curating Context and Packaging Expert Know-How
  - 4.1 The parts of good context: instructions, reference files and worked examples
  - 4.2 What to exclude: outdated, duplicate, conflicting or sensitive material, and how context bloat and "lost in the middle" effects from Week 1 make answers worse
  - 4.3 Making tacit knowledge explicit: experts work from experience they rarely write down, so packaging know-how means stating the steps, rules and judgment calls behind their decisions. For example:
    - Contract review: "this clause feels risky" → a list of clauses to accept, negotiate or reject, with the reason for each
    - Customer support: "I know when to escalate" → the conditions that send a case to a manager
    - Sales proposals: "a good proposal sounds like us" → a standard structure, tone rules and two strong past proposals
  - 4.4 From GCS to Skill: Goal → description and purpose, Context → instructions and reference files, Success → checks the Skill runs before it finishes
  - 4.5 When packaging creates value: the task repeats, the know-how sits with a few people, and mistakes are costly
  - 4.6 Know-how, not a script: a Skill still gives the agent a goal and room to decide, and fixes only the steps the expert would never skip

  Topic 5 (outcome 5). Versioning, Publishing and Sharing Skills
  - 5.1 Versioning a Skill in Git: what changed, why, and how to go back to a version that worked
  - 5.2 Writing for a teammate: when to use the Skill, what inputs it needs, what output to expect and what it does not do
  - 5.3 Ownership: who approves changes, and how users get the latest version
  - 5.4 Sharing safely: limits on what a Skill can read and send, approved tools only, and no client data or keys in shared files

  Topic 6 (outcome 6). Evaluating Skills
  - 6.1 What carries over from Week 1: gold test sets, fact-level precision and recall, and hallucination checks
  - 6.2 What is different: a Skill is tested on whether it loads for the right tasks, follows the required steps and holds up across cases and users, not only on whether one answer is correct
  - 6.3 The 10-case rubric test set: typical cases, edge cases, and cases where the Skill should not be used
  - 6.4 Scoring with a rubric: what a good answer must contain, pass or fail per criterion, and comparing results with and without the Skill
  - 6.5 Tracing a failure to its fix: in Week 1 you looked for a missing G, C or S; now you also check the description, the instructions, the reference files and the examples, then rerun all 10 cases
  - 6.6 The limits of Stage 1: no observability yet, so teammate feedback and spot checks fill the gap

  Topic 7 (outcome 7). Business Processes That Map Well to Skills
  - 7.1 What one-shot execution means: one run takes the input to a finished output, with no mid-way approvals or waiting on other systems (not the same as one-shot prompting, which means giving one example)
  - 7.2 Signs of a good fit: clear inputs and outputs, known steps, expert judgment that can be written down, and a person who reviews the result
  - 7.3 Examples: summarizing a claim against a checklist, reviewing a contract against a standard, preparing a first-draft proposal
  - 7.4 Signs of a poor fit: high volume with no one reviewing, fixed steps that must run the same way every time, or many systems involved, which is where Week 3's deterministic workflows begin
  - 7.5 Build vs. buy, and cost per task: when an off-the-shelf product is enough, and what a Skill run costs compared with doing the task by hand

  Topic 8 (outcome 8). Process Mapping, Baselines and Target KPIs
  - 8.1 The process redesign lens: most FDE work improves processes designed before LLMs, rather than building new products
  - 8.2 The current-state process map: steps, hand-offs, waiting time, manual checks and the data source behind each step
  - 8.3 Finding where a Skill fits: marking the steps on the map that can be executed one-shot
  - 8.4 Baselines: measuring time, cost and errors today, and separating working time from waiting time
  - 8.5 From vague to measurable: a problem becomes measurable once you name what to measure, where it stands today (the baseline) and where it needs to be by when (the target KPI). For example, with illustrative numbers:
    - Time: "expense approvals take forever" → 5 days on average today, 2 days by the end of the quarter
    - Quality: "our invoices are full of mistakes" → 8 in 100 need correcting today, 2 in 100 within six months
    - Cost: "onboarding a supplier is too expensive" → 6 staff hours each today, 3 hours by year end
  - 8.6 The problem statement: what is wrong, how big it is, what the target is, and client sign-off before anything is built
- Technical ecosystem:
  The unit names no vendor product. It names the Skill format (a folder with a SKILL.md file), Markdown, Git, and Python for the log analysis. Teach the Skill as a format that holds across agents, and use section 4 to record which agents support it.
- Hands-on context (taught elsewhere in the unit; research only what the concepts need from it):
  Claims Intake Process Mapping for XYZ Insurer. Learners:
  - turn each open question in the Week 1 Discovery Brief into a plan: which answer comes from handler interviews, sample claims or the claim logs
  - package the know-how in a system prompt in code: the Discovery Brief as background, plus the handlers' checklist and a few annotated example claims
  - test the packaged prompt on sample claims with known answers before relying on it
  - use the model to pull out the steps, hand-offs and manual checks from the interviews and sample claims, check them against the notes, and draw the current process map
  - calculate time per step, end-to-end time and waiting time from the claim log export in Python, and check whether the Week 1 hypothesis holds
  - write a problem statement with a target KPI and agree it with the COO

  Deliverable: a Problem Statement for the COO, with a current map of the claims intake process, baseline numbers (time per step and end to end), whether the Week 1 hypothesis was confirmed, and the agreed target KPI. It gives the go-ahead for building in Week 3.
- Mentored learning session context:
  No separate mentored-session case was supplied. Treat the claims intake case above as the unit's only case, and write "none supplied" where a section asks for mentored-session notes.
- Enterprise use case that anchors examples: Claims intake at XYZ Insurer, a fictional client. The Week 1 Discovery Brief suggested that claims are slow because handlers read and check every claim form by hand, but this has not been measured. Before anything is built, the COO wants proof of where the time goes and a clear target for improvement. The available material is notes from interviews with 3 claims handlers, 20 sample claims, the senior handlers' 30-point checklist, and an export of claim event logs with timestamps. No results are given: do not supply any as facts about this client, and do not assume the hypothesis is true.
- Already covered earlier in the program (do not re-teach; build on it and say where you assume it):
  From Week 1, as this unit's own topics refer to it:
  - GCS prompting: Goal, Context, Success. It is the program's own prompt structure, so treat it as a teaching framework.
  - testing a prompt's output: gold test sets, fact-level precision and recall, hallucination checks, and repeated runs
  - tracing a bad output to a missing G, C or S
  - context bloat and "lost in the middle" effects
  - a decision framework for choosing an approach, which topic 3.5 extends
  - discovery, ending in a Discovery Brief with a hypothesis and open questions
- Seed documents (attached to this run; the program's own framework, so use its terms and treat its citations as leads to retrieve and confirm at the original source):
  none
- Academic constraints:
  - No salary, hiring, job-posting, demand-forecast or market-sizing material.
  - Observability and tracing tools, and the building of deterministic workflows, belong to later weeks. Name them only to mark where a Skill stops being enough.
  - The numbers in topic 8.5 are illustrative. Do not present them as benchmarks.

Audience: a curriculum team and the automated build step that follows this brief. They turn it into animated lessons narrated by an instructor. The learners are technical, code-writing professionals moving into client-facing AI delivery. They are new to this unit's topics, not to engineering. A wrong product fact or an unsupported statistic reaches every learner. The build step needs material it can lift directly, with a source beside every claim.

Teach concepts so they hold across providers wherever the topic allows, and name the Azure or Microsoft product when the learning outcomes or topics above name it. Keep conceptual, platform-specific, hands-on, mentored-session and learner-build material apart in your sections. Do not recommend a different cloud to replace one the unit names, and do not drop a named product for the sake of neutrality.

References and recency:
- First choice: official documentation, release notes, product pages, pricing and quota pages, system and model cards, standards and regulator texts, peer-reviewed papers and preprints with named authors.
- Second choice: named practitioners writing from direct experience, named researchers, and technical journalists with a record on the subject.
- Excluded: aggregators, SEO content, anonymous forum posts, vendor marketing without deployment evidence, and any market, salary, hiring or job-posting material.
- Changing technical and product facts (features, model names and versions, prices, limits, quotas, regions, service names, deprecations, SDK and API behaviour): use pages published or last updated on or after 2026-06-29.
- Industry and adoption evidence (surveys, case studies, incident reports, benchmarks): use items published on or after 2025-12-29. Older items only for a foundational idea no newer source replaces, and then give one line of justification beside the citation.
- Record three dates for every source: published, last updated, accessed. If a page shows no date, search for a dated copy or a changelog. If you still cannot date it, mark it "undated" and use it only for a stable, canonical idea such as a long-standing definition, never for a statistic, and for a product fact only under the live-documentation rule below. Do not guess a date.
- When two sources disagree, prefer the primary and the more recent, say which you preferred and why, and record the disagreement in section 9.
- Official current documentation, such as live product documentation, may have no visible date. It can support a product fact only if you can confirm it is the current version (the live address, the version or SDK selector, a changelog or a "last updated" field elsewhere on the site). Record it as "undated, confirmed current on the access date" and say how you confirmed it. If you cannot confirm, treat the fact as unverified and list it in section 9.
- Older foundational sources (original papers, long-standing standards) are allowed when no newer source replaces them. Give one line of justification beside each.
- Every statistic, survey result or benchmark traces to its original source, not to an article that quotes it. If you cannot reach the original, do not use the number; list it in section 9.
- Separate established methodologies (documented in standards, textbooks or peer-reviewed work) from teaching frameworks (a course's or a vendor's own scheme). Never write that organizations "generally" or "universally" do something unless a named source measured it.
- Do not invent studies, practitioner interviews, benchmarks, quotes or numbers. When the evidence is thin, contradictory or absent, say so plainly.
- When a learning outcome or topic above states a figure, version, service name or claim, test it against sources and record the result in section 8.

UNIT RESEARCH BRIEF

Objective: give the curriculum team what it needs to teach one connected argument. A tested prompt solves one case. Saving it as a file makes it repeatable. A Skill adds supporting files, automatic loading and a way to share it. Curated context and written-down expert judgment make it good. Version control and evaluation make it safe to hand over. Process mapping and a baseline show which work deserves a Skill at all.

Learner background: experienced software, data, ML and cloud engineers. Use code, Git, JSON and YAML without translation. Explain process and delivery vocabulary the first time it appears: current state, hand-off, cycle time, lead time, touch time, waiting time, baseline, target KPI, problem statement, sign-off.

Connecting case: claims intake at XYZ Insurer (above). Use it for the example each topic section requires. Also give each topic one further worked example from a different industry, system and data set, and do not repeat an industry between topics. For every example, state the starting situation, the input, what is done, the output and what could go wrong, so it can be taught from start to finish.

Research questions

Area 1. The limits of one-off prompting
1. What measured evidence shows that LLM output varies between identical runs, and between differently worded versions of the same request? Give model, task, date and size of the effect.
2. What evidence shows how errors build up when a task becomes a chain of dependent steps? Separate measured results from the arithmetic of multiplying step success rates, and state what that arithmetic assumes.
3. What documented evidence exists of teams losing or duplicating prompts, or getting inconsistent results from ad-hoc use? If only practitioner opinion exists, say so.
4. When is a one-off prompt still the right choice?

Area 2. Prompt files and Markdown
5. How do current tools store reusable prompts and standing instructions as files? Compare file names, locations, how each is triggered, and how inputs are passed at run time.
6. What do model providers' current guides say about structuring prompts with Markdown, XML tags or other delimiters? What does published testing show about format effects on accuracy? Test the claim that LLMs follow Markdown well, including evidence against it.
7. Which Markdown elements matter in a prompt file, and which cause trouble, such as wide tables or deep nesting? Which Markdown specification applies?
8. At what length do providers advise splitting an instruction file, and what reason do they give?

Area 3. What a Skill is
9. Who introduced the Skill format and when, who maintains the specification now, and what does the current version require? List required and optional fields, naming rules, length limits and the folder structure.
10. How does loading work at each stage: what enters the context, when, and at what approximate token cost? What makes an agent choose a Skill, and what makes it miss one or load the wrong one?
11. Which agents and platforms support the format today? Check at least Claude, OpenAI, Google, GitHub Copilot and VS Code, and Microsoft's agent products. For each, state whether support is generally available or in preview, and where its behaviour departs from the specification.
12. How does a Skill differ from a system prompt, a prompt file, an always-loaded instruction file, a tool or MCP server, a subagent and a workflow? Give a decision table for one-off prompt, prompt file, Skill and GenAI workflow, with the condition that moves you from each to the next.

Area 4. Curating context and packaging know-how
13. What do current sources say about choosing context for an agent? What do recent long-context studies show about position effects, irrelevant material and conflicting material, and does "lost in the middle" still hold on current models?
14. How many worked examples help, how should they be chosen, and when do examples mislead a model?
15. What established methods draw out tacit expert knowledge (cognitive task analysis, the critical decision method, think-aloud, others)? Give origin, steps, known limits, and evidence on how much experts leave out when they describe their own work.
16. Take the topic's three examples (contract review, customer support, sales proposals). For each, show a before and after: the vague statement, the questions that draw out the rule, and the written rule with its exception.
17. What guidance exists on how tightly to specify a Skill, when to use a script for a step, and how to write checks that run before it finishes?

Area 5. Versioning, publishing and sharing
18. What are the current ways to distribute Skills: repositories, plugins, marketplaces, organisation-level sharing? How does each user get an update, and how is a version pinned or rolled back?
19. What should a Skill's instructions tell a teammate? Use published authoring guidance and well-maintained public repositories.
20. What security risks are documented for Skills: malicious Skills, prompt injection through reference files, scripts that run with the user's permissions, data sent out, leaked keys? Separate confirmed incidents from researchers' demonstrations.
21. Which controls actually enforce a limit on what a Skill can read or send (tool permissions, sandboxing, network rules, review), and which are only instructions the model may ignore? Test the topic's phrase "limits on what a Skill can read and send" against this distinction.

Area 6. Evaluating Skills
22. What do providers and researchers recommend for evaluating Skills: triggering, step adherence, outcome quality, comparison with and without the Skill, and repeated runs? Name any published benchmark and what it found.
23. What can 10 cases show and not show? Give a worked calculation of the uncertainty around a score such as 8 out of 10, and say what a sensible mix of typical, edge and should-not-load cases looks like. Say whether any source supports 10 as a starting size.
24. How should a pass or fail rubric be written, and how reliable are human and LLM graders on it?
25. Give a table that traces symptoms to causes: does not load, loads when it should not, skips a step, uses a wrong fact, wrong format, works for one user only. For each, name the file or field to check first.
26. What can and cannot be known about a shared Skill's use without observability, and what do teams do in the meantime?

Area 7. Processes that fit
27. What criteria do named sources give for choosing tasks for LLMs or agents? Compare them with the topic's signs of good and poor fit.
28. How should "one-shot execution" be separated from one-shot prompting and from a single model call, given that one Skill run may contain many model calls? Is the term used this way outside this program?
29. What documented deployments resemble the topic's three examples (claim summary, contract review, first-draft proposal)? Give measured results, who measured them, and what people still review.
30. How is cost per task calculated? Give a formula covering input, output and cached tokens, number of model calls, retries, human review time, build and maintenance. Work it through with dated prices from at least two providers and clearly labelled illustrative labour figures. Show when human review cancels the saving.
31. What decides build versus buy for this kind of task, and what does recent evidence say about how each turns out?

Area 8. Process mapping, baselines and KPIs
32. What are the established methods for mapping a current process (SIPOC, swimlane, BPMN, value stream mapping)? Give origin, purpose and when each fits. Which suits a first client map?
33. Define cycle time, lead time, touch or processing time, waiting time and process efficiency from a standard or textbook, and note where sources define them differently.
34. What does evidence show about the share of elapsed time that is waiting, in insurance claims and other office processes? This bears directly on the claims hypothesis.
35. How is a baseline computed from an event log? Cover case ID, activity and timestamp, missing start times, rework loops, open cases, working hours against calendar hours, and mean against median and percentiles. Give a small illustrative log and the calculation in Python.
36. How do interviews, documents and logs disagree about how a process runs, and how is this resolved? Include what 3 interviews and 20 samples can and cannot support.
37. What makes a good target KPI and problem statement? Cover scope, guardrail measures that stop speed being gained at the cost of quality, and who signs. Give a complete illustrative problem statement in two versions: one where the hypothesis held, and one where most of the time was waiting.
38. Test the claim that most FDE work improves processes designed before LLMs. Is there evidence, or is it the program's own view? What do sources say about redesigning a process compared with adding AI to it unchanged?

Platform requirements: section 4 records, for each agent in question 11, the current product name, Skill support, folder location, limits, sharing method and release status, each with its date. Mark anything in preview. Check for renamings since the start of the product window.

Misconceptions to test, each with the correction and its source:
- a Skill is just a long prompt, or a Skill trains the model
- a Skill always loads when it is relevant
- more context gives better answers
- writing "do not send data" in a Skill prevents it
- passing 10 out of 10 cases means the Skill is reliable
- one-shot execution and one-shot prompting are the same thing
- reading claim forms faster will shorten the end-to-end time by the same amount
- an average is enough to describe a process

Points in the unit's own wording to check and report in section 9:
- The topics teach a Skill, while the hands-on packages the same know-how in a system prompt in code. Explain what carries over from one to the other and what does not, especially automatic loading and loading in stages.
- Topic 4.4 maps Success to checks the Skill runs before it finishes. Say whether self-checks by the same model are dependable, and where a script or a person is needed.
- Topic 7.4 treats high volume with no reviewer as a poor fit. Say whether volume, the missing review or both is the problem.

Limits and exclusions: do not teach GCS, precision and recall or hallucination checks again. Do not teach how to build deterministic workflows, multi-agent systems, observability or retrieval pipelines. Do not write lesson scripts or slides. Never present an illustrative number, or anything about XYZ Insurer, as a finding.

SUCCESS CRITERIA

1. Every factual claim, number and date carries an inline citation of the form [source: URL, published YYYY-MM-DD, accessed YYYY-MM-DD]; use "undated" where no date exists.
2. Every cited URL appears in the source ledger (section 7) with its published, updated and accessed dates and its source type: official, peer-reviewed, practitioner or other.
3. Every changing technical or product fact cites a source dated inside the product window, and every claim from industry or adoption evidence sits inside the evidence window or carries its justification.
4. Every claim in the unit's learning outcomes and topics appears in the claim verification matrix (section 8), marked Supported, Partly supported or Not supported, with its source.
5. Every conflict between sources, every undated source and how its currency was confirmed, every unread source and every Not supported claim is listed in section 9, with "none" under any heading that has no entries. Every teaching framework is labelled as one, and every worked example is labelled documented or illustrative.
6. Every research question in the unit research brief is answered in the brief or listed as unanswered in section 10. Each conceptual topic has its own numbered section in the order above, each learning outcome is named in at least one section, and nothing outside the unit's scope is taught; adjacent findings go to section 10.
7. Delivery: one markdown document with the ten sections below, in this order, under a heading 1 title and a one-paragraph scope note.

Output structure. Name the file research-brief-chatgpt.md, research-brief-claude.md or research-brief-gemini.md to match the tool you are. Use exactly these sections:

1. Scope and coverage: what the brief covers, the research date, the two windows, and how each learning outcome maps to the sections.
2. Concept map: the concepts of the unit in teaching order, each marked conceptual, platform-specific, hands-on or mentored-session.
3. Topic sections: one per conceptual topic or research area, in the order of the unit research brief where it gives one, else the order of the topics above. For each: the idea in plain language for a technical newcomer; the mechanism, not only the effect; the evidence with figures and dates; at least one worked example anchored in the enterprise use case above, labelled illustrative unless a named source documents it; where the idea breaks down or is commonly misread; and one short quotable line under fifteen words from a named source.
4. Platform and product facts: current names, versions, limits and behaviours of each product the unit names, each dated inside the product window, with deprecations and renamings called out.
5. Practitioner and industry evidence: dated adoption evidence, incidents and case material, each separated into what is documented and what is a lesson drawn from it.
6. Hands-on and mentored-session notes: only the facts the conceptual sections depend on, and the points where a concept connects to the unit's hands-on or mentored work.
7. Source ledger: one row per source with URL, title, publisher, source type, published date, last updated date, accessed date, and the claims it supports.
8. Claim verification matrix: every claim from the learning outcomes and topics, its status, and its source.
9. Contradictions, undated sources, unread sources and unsupported claims.
10. Evidence gaps and adjacent findings: what you could not establish, and what you found that falls outside the unit's scope.

Before you finish, verify the brief against these seven criteria and fix what fails.
