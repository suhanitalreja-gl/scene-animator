GOAL

Produce a research brief that gives a curriculum team the evidence to teach the week described below: every conceptual topic explained, evidenced and illustrated for three kinds of learner, every learning outcome supported, and every claim in the week's own wording checked against sources. Stop when each conceptual topic has at least three retrieved sources, one of them primary, or when you have read 60 sources, whichever comes first, and list what you left unread. When sources disagree, or the evidence contradicts how the week frames a topic, report what the evidence says and record the conflict in Appendix C.

CONTEXT

Week under research (the only block that changes per run):
- Learning outcomes: 1 - Build a research agent that answers questions from a set of their own documents using retrieval-augmented generation (RAG). 2 - Choose a chunking approach for a document set and show how it changes what the agent retrieves. 3 - Explain what embeddings and reranking add, and check whether retrieval returned the right passages. 4 - Write a research brief that scopes a web search by question, source authority, time window and exclusions. 5 - Add a checker that opens each cited source and confirms the claim before the report goes out. 6 - Write the findings up for a named reader, with every claim cited. 7 - Test the checker on saved runs with planted wrong citations and report how many it caught.
- Conceptual topics: 1 - Research agents: how an agent plans a question; retrieves; reads; cites 2 - Retrieval-augmented generation (RAG), explained simply: why an agent needs your own documents 3 - Chunking: chunk size and overlap; splitting by document structure 4 - Embeddings and vector search: finding passages by meaning, not keywords 5 - Reranking: putting the most relevant passages first 6 - Extending to the web: collecting and checking the right pages first; reusing the same steps; the research brief (question, source authority, time window, exclusions) 7 - Citations and claim checking: a checker that opens each source and confirms the claim; what to do with claims it cannot confirm 8 - Writing findings up for a named reader 9 - Evals and guardrails for this week: testing the checker on saved runs with planted wrong citations
- Tools used this week: VS Code, Claude Code, Codex, Python starter repository (RAG scripts), web search and page fetch tools
- Today: 2026-12-23
- Product window: 3 months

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
