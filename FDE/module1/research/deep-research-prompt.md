GOAL

Produce a research brief that gives a curriculum team the evidence to teach one unit of the AI Forward Deployed Engineer Program: every conceptual topic explained, evidenced and illustrated, every learning outcome supported, and every claim in the unit's own wording checked against sources. Stop when each conceptual topic has at least three retrieved sources, one of them primary, or when you have read 60 sources, whichever comes first, and list what you left unread. When sources disagree, or the evidence contradicts how the unit frames a topic, report what the evidence says and record the conflict in section 9. State only facts you retrieved. A claim you cannot source belongs in section 9, not in the body.

CONTEXT

Research date: 24 December 2026
Every recency rule below counts back from this date. Use it, not your own sense of today.

Unit under research:
- Course and stage: Course 1, Goal-oriented Prompting for Agents; Stage 1: goal-oriented prompting
- Unit: Week 1, Prompting, Discovery and Evaluations
- Learning outcomes:
    1. Explain how LLMs behave (context windows, reasoning vs non-reasoning vs hybrid models, non-determinism, token cost)
    2. Understand how Agentic LLMs (or Agents) extend the core capabilities of LLMs, and what agents really are - a model in a loop with tools and memory
    3. Get a first glimpse of the agent loop: reason, call a tool, read the result, decide the next step, stop
    4. Understand why merely prompting or interacting with such an Agentic LLM represents the first accomplishment, and understand then why Goal-oriented Prompting (GCS) is the preferred mode to prompt Agents
    5. Understand Goal-oriented prompts with the GCS (Goal-Context-Success) pattern, with clear goals, constraints, sources and a definition of success
    6. Identify examples of business problems where Goal-oriented prompting is enough and additional GenAI workflow building or Agentic workflow building is not required
    7. Understand the FDE process of running a discovery interview with a client to separate symptoms from root causes, and turn the answers from that interview into a GCS prompt (using Discovery as a Meta-prompting approach to hone your GCS prompt)
    8. Obtain your first understanding of how to evaluate LLM outputs, using a gold test-set and using fact-level precision and recall, but also recognize that the gold test-set is only an indicator of the full scope of the problem, and so for the LLM outputs that fall outside the scope of the gold test-set, how to attempt to identify and remediate hallucinations before outputs are shared
- Topics and subtopics:
    LO1 — How LLMs Behave

    1.1 What an LLM actually does: next-token prediction, and why that explains both how fluent it is and how it fails
    1.2 Tokens and tokenization: what a token is and how text, code and numbers get split into tokens
    1.3 The context window: what fits in it, how the model forgets what falls out, "lost in the middle" effects, and why the model has no memory between calls
    1.4 Reasoning vs. non-reasoning vs. hybrid models: "thinking" before answering, when extended reasoning helps and when it only adds cost, and how hybrid models switch between modes
    1.5 Non-determinism: temperature and sampling, why the same prompt gives different outputs, and what that means for reliability and testing
    1.6 Token cost and latency: input vs. output tokens, how reasoning tokens and long contexts drive cost, and the tradeoffs between cost, speed and quality

    LO2 — From LLM to Agent

    2.1 What a plain LLM can't do: no live data, no actions, no persistence, a fixed knowledge cutoff
    2.2 The agent definition: a model in a loop, with tools and memory
    2.3 Tools: what a tool call is (search, code execution, APIs, file access) and how the model chooses one
    2.4 Memory: short-term memory (the context or scratchpad) vs. long-term memory (files, stores, retrieval)
    2.5 The autonomy spectrum: agentic chat assistant → GenAI workflow → agentic workflow → autonomous agent

    LO3 — The Agent Loop

    3.1 The loop's anatomy: reason → act (call a tool) → observe (read the result) → decide → repeat or stop
    3.2 Reading tool results: how observations feed back into the context and steer the next step
    3.3 Stopping conditions: goal met, budget or step limit reached, error, or a need for human input
    3.4 How loops fail: infinite loops, drifting off the goal, errors compounding, context bloat
    3.5 Walking through a live trace: reading a real agent transcript step by step

    LO4 — Why Goal-Oriented Prompting Is the Preferred Mode for Agents

    4.1 Prompting as the first milestone: getting useful output just by interacting with an agentic LLM
    4.2 Instruction-style vs. goal-style prompting: why scripting each step underuses an agent and makes it brittle
    4.3 Delegation instead of dictation: treating the agent like a capable colleague who needs the outcome, not the keystrokes
    4.4 What goes wrong with vague prompts: under-specified goals, invented assumptions, and the agent stopping too early or too late

    LO5 — The GCS Pattern (Goal–Context–Success)

    5.1 Goal: a clear, single, outcome-focused objective
    5.2 Context: background, audience, constraints (scope, format, tone, what to avoid) and sources (what the agent should use and trust)
    5.3 Success criteria: a concrete, checkable definition of "done"
    5.4 Anatomy of a GCS prompt: templates, plus worked examples before and after rewriting
    5.5 Iterating on GCS prompts: diagnosing a weak output and tracing it back to a missing G, C or S

    LO6 — When Goal-Oriented Prompting Is Enough

    6.1 Decision framework: prompt alone vs. GenAI workflow vs. agentic workflow (judged on frequency, volume, integrations, need for determinism, and risk)
    6.2 Business problems where a prompt is enough: for example research briefs, document summaries and comparisons, drafting communications, one-off data analysis, policy Q&A, meeting synthesis
    6.3 Signals that you've outgrown a prompt: repeated runs, many systems involved, auditability needs, strict SLAs
    6.4 Over-engineering as an anti-pattern: the cost of building workflows nobody needed

    LO7 — FDE Discovery as Meta-Prompting

    7.1 The Forward Deployed Engineer (FDE) mindset: embedding with the client and solving the real problem, not the stated one
    7.2 Symptoms vs. root causes: techniques such as the 5 Whys, current-state walkthroughs and pain-point mapping
    7.3 Structuring the discovery interview: question bank, stakeholders, data and sources, constraints, what success looks like
    7.4 Mapping interview answers to GCS: root cause → Goal, environment and constraints → Context, client KPIs → Success
    7.5 Discovery as meta-prompting: using the LLM itself to draft interview questions, find gaps, and refine the GCS prompt

    LO8 — Evaluating LLM Outputs and Managing Hallucinations

    8.1 Why evaluation matters: "looks right" is not the same as "is right"
    8.2 Building a gold test set: representative inputs, expert reference answers, and breaking answers down into atomic facts
    8.3 Fact-level precision and recall: precision = correct facts stated ÷ all facts stated; recall = gold facts captured ÷ all gold facts; plus scoring and interpreting the tradeoffs
    8.4 The limits of a gold set: it is a sample, not the whole problem space, so watch coverage gaps and distribution shift
    8.5 Hallucination types: fabricated facts, wrong attribution, unsupported inference, outdated information
    8.6 Detecting hallucinations outside the gold set: checking claims against sources, demanding citations, self-consistency (running it several times), LLM-as-judge, and spot checks by a human
    8.7 Remediation before sharing: grounding in sources, tightening the GCS constraints, "say I don't know" instructions, and a review checklist before outputs reach the client
- Technical ecosystem:
    Microsoft Azure: Microsoft Foundry (model deployments), Azure ML Studio
    Development: Python, VS Code, Claude Code, Git / GitHub
- Hands-on context (taught elsewhere in the unit; research only what the concepts need from it):
    1. Foundry models
    - Foundry SDK: projects, model deployments, model calls
    - client documents in the prompt
    - plain vs GCS prompt on the same model

    2. Evaluating LLM outputs
    - gold sets: purpose and design
    - scoring outputs: correct, wrong, made up, not found
    - precision and recall
    - pass marks: acceptable vs unacceptable
    - hallucination checks
    - token tracking per run
- Mentored learning session context:
    Business Case Overview:
    A mid-size general insurer's COO says claims are "too slow". Customer complaints are rising, the regulator has started asking questions, and the board wants an AI solution within the quarter. The brief has no numbers, no process detail and no named owner. On their first day, the FDE has to find out what's really causing the delay before anything is built.

    What exact hands-on we will do:

    Run a discovery interview with the COO (played by the mentor) on the current claims process and the reasons for delay, to separate symptoms from the likely root cause.
    Turn the findings into a GCS (Goal-Context-Success) prompt, and send it to a Foundry model with the insurer's annual report, claims process notes and complaint summaries included in the prompt.
    Measure the model's answers against a gold set of verified facts, covering a sample of the documents, using precision and recall.

    Deliverable: A Discovery Brief: an evidence-backed problem hypothesis, a verified client research doc (key facts about the client that the FDE needs for the engagement), and a list of open questions for the next phase of discovery, all of which the FDE can take into the next client meeting.
- Enterprise use case that anchors examples: A mid-size general insurer's COO says claims are "too slow". Customer complaints are rising, the regulator has started asking questions, and the board wants an AI solution within the quarter. The brief has no numbers, no process detail and no named owner. On their first day, the FDE has to find out what's really causing the delay before anything is built.
- Already covered earlier in the program (do not re-teach; build on it and say where you assume it):
    Confirmed by the eight delivered pre-work lessons (slide text and speaker notes available):
    - The role and engagement lifecycle only: a working definition of the Forward Deployed Engineer; client-facing and engineering work; four neighbouring roles; five shifts in what AI can do; three connected spaces (problem, solution, implementation) with loops between them.
    - Problem framing: request versus problem, symptoms versus root causes, the Five Whys as one technique, interviews, process investigation, baselines and success criteria, with one worked example about reducing a processing delay.
    - Solution design at awareness level: wish to requirement, five illustrative design considerations, five options (rule or lookup, classic model, one model call, fixed workflow, agent) with no universal ranking, an independence continuum.
    - Production basics at awareness level: prototype versus production, an illustrative five-layer architecture, continuous integration and delivery, software testing versus AI evaluation as complementary questions, monitoring, human review, graceful degradation, recovery targets, handover.
    - Claims handling was the running example; other scenarios were labelled illustrative.

    Listed in the master sheet's pre-work row but with no delivered material available, so not assumed:
    - Generative AI and agents foundations, Python, Claude Code, and the guided Azure lab setup. Define every term in one sentence when first used in Week 1.

    Not taught in pre-work at all: prompting, the GCS pattern, context windows, tokens and token cost, reasoning models, non-determinism, gold sets, precision and recall, hallucination checking, any Microsoft Foundry feature.

    Do not re-teach the Five Whys, the three spaces, the request-versus-problem distinction or the testing-versus-evaluation distinction. Refer to each in a sentence and extend it.
- Seed documents (attached to this run; the program's own framework, so use its terms and treat its citations as leads to retrieve and confirm at the original source):
    none
- Academic constraints:
    - The program is the AI Forward Deployed Engineer Program on the Microsoft Azure ecosystem. Teach generic concepts independently of a provider where practical, and the Azure products the unit names by their current names.
    - The FDE is a client-facing, technically capable professional who works with specialists and does not replace them. Never define the role through one company's version of it.
    - The levels of solution complexity are the program's own stages. Do not describe them as an industry standard unless a named source does.
    - Do not introduce a framework, a numbered model or a count of practitioners as established unless a named, dated source establishes it; label anything else illustrative.
    - Illustrative scenarios are never described as documented client engagements.
    - Stay inside the unit's learning outcomes and topics. Report adjacent findings in the "evidence gaps" section; do not widen the scope.
    - No salary, job-posting, hiring-demand or market-size material.

Audience: a curriculum team and the automated build step that follows this brief. They turn it into animated lessons narrated by an instructor. The learners are technical, code-writing professionals moving into client-facing AI delivery. They are new to this unit's topics, not to engineering. A wrong product fact or an unsupported statistic reaches every learner. The build step needs material it can lift directly, with a source beside every claim.

Teach concepts so they hold across providers wherever the topic allows, and name the Azure or Microsoft product when the learning outcomes or topics above name it. Keep conceptual, platform-specific, hands-on, mentored-session and learner-build material apart in your sections. Do not recommend a different cloud to replace one the unit names, and do not drop a named product for the sake of neutrality.

References and recency:
- First choice: official documentation, release notes, product pages, pricing and quota pages, system and model cards, standards and regulator texts, peer-reviewed papers and preprints with named authors.
- Second choice: named practitioners writing from direct experience, named researchers, and technical journalists with a record on the subject.
- Excluded: aggregators, SEO content, anonymous forum posts, vendor marketing without deployment evidence, and any market, salary, hiring or job-posting material.
- Changing technical and product facts (features, model names and versions, prices, limits, quotas, regions, service names, deprecations, SDK and API behaviour): use pages published or last updated on or after 24 June 2026.
- Industry and adoption evidence (surveys, case studies, incident reports, benchmarks): use items published on or after 24 December 2025. Older items only for a foundational idea no newer source replaces, and then give one line of justification beside the citation.
- Record three dates for every source: published, last updated, accessed. If a page shows no date, search for a dated copy or a changelog. If you still cannot date it, mark it "undated" and use it only for a stable, canonical idea such as a long-standing definition, never for a statistic, and for a product fact only under the live-documentation rule below. Do not guess a date.
- When two sources disagree, prefer the primary and the more recent, say which you preferred and why, and record the disagreement in section 9.
- Official current documentation, such as live product documentation, may have no visible date. It can support a product fact only if you can confirm it is the current version (the live address, the version or SDK selector, a changelog or a "last updated" field elsewhere on the site). Record it as "undated, confirmed current on the access date" and say how you confirmed it. If you cannot confirm, treat the fact as unverified and list it in section 9.
- Older foundational sources (original papers, long-standing standards) are allowed when no newer source replaces them. Give one line of justification beside each.
- Every statistic, survey result or benchmark traces to its original source, not to an article that quotes it. If you cannot reach the original, do not use the number; list it in section 9.
- Separate established methodologies (documented in standards, textbooks or peer-reviewed work) from teaching frameworks (a course's or a vendor's own scheme). Never write that organizations "generally" or "universally" do something unless a named source measured it.
- Do not invent studies, practitioner interviews, benchmarks, quotes or numbers. When the evidence is thin, contradictory or absent, say so plainly.
- When a learning outcome or topic above states a figure, version, service name or claim, test it against sources and record the result in section 8.

UNIT RESEARCH BRIEF

(Drafted from the master sheet row for Week 1 only; the academic owners have not reviewed this block. Nothing here widens the unit's scope.)

Objectives: after this unit a learner can explain how an LLM behaves and what it costs, describe an agent as a model in a loop with tools and memory, write a Goal, Context, Success (GCS) prompt, decide when a prompt alone is enough, turn a client discovery interview into a GCS prompt, and judge an output with a gold test set, fact-level precision and recall, and hallucination checks.

Learner background: working engineers who code in Python and call APIs. They are new to client discovery, success criteria and evaluating generative output. They have not met prompting, the GCS pattern, context windows, tokens, reasoning models, non-determinism, gold sets, precision and recall, hallucination checking or any Microsoft Foundry feature. They know the FDE role, the three spaces, symptoms versus root causes, the Five Whys and testing versus evaluation from pre-work (see "Already covered").

Connecting case: the mid-size general insurer whose COO says claims are "too slow". Anchor every worked example in it, or label the example illustrative.

Research questions per area (answer each in the matching topic section):
- How LLMs behave (LO1, 1.1 to 1.6): what next-token prediction explains about fluency and failure; how tokenization splits text, code and numbers; what a context window holds and what happens to content that falls out or sits in the middle; when reasoning, non-reasoning and hybrid models differ and when extended reasoning adds only cost; why identical prompts give different outputs and what that means for testing; how input, output and reasoning tokens and long contexts drive cost and latency.
- From LLM to agent (LO2, 2.1 to 2.5): what a plain LLM cannot do; a defensible, sourced definition of an agent as a model in a loop with tools and memory; what a tool call is and how a model chooses a tool; short-term versus long-term memory; the autonomy spectrum from agentic chat assistant to autonomous agent, labelled as the program's own scheme unless a named source uses it.
- The agent loop (LO3, 3.1 to 3.5): the loop's stages; how observations feed back into context; stopping conditions; documented ways loops fail (infinite loops, goal drift, compounding errors, context bloat); at least one real, public agent trace that can be read step by step.
- Why goal-oriented prompting for agents (LO4, 4.1 to 4.4): the evidence for goal-style over instruction-style prompting, and where the evidence is thin; what goes wrong with vague prompts.
- The GCS pattern (LO5, 5.1 to 5.5): GCS is the program's own pattern, so say so; which established prompting guidance from model providers it matches or differs from; before and after rewrites; how to trace a weak output to a missing Goal, Context or Success criterion.
- When a prompt is enough (LO6, 6.1 to 6.4): documented criteria for choosing between a prompt, a GenAI workflow and an agentic workflow; business tasks where a prompt is enough; signals of outgrowing a prompt; over-engineering as a documented failure.
- FDE discovery as meta-prompting (LO7, 7.1 to 7.5): established methods for separating symptoms from root causes and for structuring a discovery interview; how interview answers map to Goal, Context and Success; documented practice of using an LLM to draft interview questions and refine a prompt.
- Evaluation and hallucinations (LO8, 8.1 to 8.7): how gold test sets are built and broken into atomic facts; fact-level precision and recall with a worked example that shows both; the limits of a gold set (coverage gaps, distribution shift); a sourced taxonomy of hallucination types; methods to detect hallucinations outside a gold set (source checks, citations, self-consistency, LLM-as-judge, human spot checks) with their documented limits; remediation steps before outputs reach a client.

Examples wanted: one running claims-handling example for the GCS rewrite, one for the discovery-to-GCS mapping, and one small worked precision and recall calculation on facts about an insurer. Label each documented or illustrative.

Platform requirements: name Microsoft Foundry and Azure ML Studio as the unit names them, with current product names. For Foundry research only what the concepts need: projects, model deployments and model calls in the SDK, and how token usage is reported. Everything else about Foundry belongs to the hands-on and is out of scope.

Common misreadings to test against sources: that a fluent answer is a correct one; that a model remembers earlier calls; that more reasoning always improves the answer; that setting temperature to zero makes output fully repeatable; that an agent is simply a smarter chatbot; that a high score on a gold set means the model is safe on all inputs.

Limits and exclusions: do not research or describe the hands-on exercises, the mentored session or the learner build beyond what the concepts need. No market, salary, hiring or job-posting material. Do not define the FDE through one company. Do not present the insurer case as a real client engagement.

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
3. Topic sections: one per conceptual topic or research area, in the order of the unit research brief where it gives one, else the sheet's. For each: the idea in plain language for a technical newcomer; the mechanism, not only the effect; the evidence with figures and dates; at least one worked example anchored in the enterprise use case above, labelled illustrative unless a named source documents it; where the idea breaks down or is commonly misread; and one short quotable line under fifteen words from a named source.
4. Platform and product facts: current names, versions, limits and behaviours of each product the unit names, each dated inside the product window, with deprecations and renamings called out.
5. Practitioner and industry evidence: dated adoption evidence, incidents and case material, each separated into what is documented and what is a lesson drawn from it.
6. Hands-on and mentored-session notes: only the facts the conceptual sections depend on, and the points where a concept connects to the unit's hands-on or mentored work.
7. Source ledger: one row per source with URL, title, publisher, source type, published date, last updated date, accessed date, and the claims it supports.
8. Claim verification matrix: every claim from the learning outcomes and topics, its status, and its source.
9. Contradictions, undated sources, unread sources and unsupported claims.
10. Evidence gaps and adjacent findings: what you could not establish, and what you found that falls outside the unit's scope.

Before you finish, verify the brief against these seven criteria and fix what fails.

