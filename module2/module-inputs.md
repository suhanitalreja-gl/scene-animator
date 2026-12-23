# Module inputs: Week 2, Research and Reporting Agents

Profile: maia. Level 2: Grounded Research Agents. Written by hand from the Week 2 row of the programme sheet. Check with `python module-animator/scripts/intake.py check --profile maia module2/module-inputs.md`.

## Week

2

## Week name

Research and Reporting Agents

## Learning outcomes

After this week, a learner can:

1 - Build a research agent that answers questions from a set of their own documents using retrieval-augmented generation (RAG).
2 - Choose a chunking approach for a document set and show how it changes what the agent retrieves.
3 - Explain what embeddings and reranking add, and check whether retrieval returned the right passages.
4 - Write a research brief that scopes a web search by question, source authority, time window and exclusions.
5 - Add a checker that opens each cited source and confirms the claim before the report goes out.
6 - Write the findings up for a named reader, with every claim cited.
7 - Test the checker on saved runs with planted wrong citations and report how many it caught.

## Conceptual topics

1 - Research agents: how an agent plans a question; retrieves; reads; cites
2 - Retrieval-augmented generation (RAG), explained simply: why an agent needs your own documents
3 - Chunking: chunk size and overlap; splitting by document structure
4 - Embeddings and vector search: finding passages by meaning, not keywords
5 - Reranking: putting the most relevant passages first
6 - Extending to the web: collecting and checking the right pages first; reusing the same steps; the research brief (question, source authority, time window, exclusions)
7 - Citations and claim checking: a checker that opens each source and confirms the claim; what to do with claims it cannot confirm
8 - Writing findings up for a named reader
9 - Evals and guardrails for this week: testing the checker on saved runs with planted wrong citations

## Tools

VS Code, Claude Code, Codex, Python starter repository (RAG scripts), Web search and page fetch tools

## Hands-on exercises

1. Policy Q&A Agent over Internal Documents
Function: Finance Operations
P: Staff ask the finance team the same expense and travel policy questions every week, and answers given from memory are often out of date.
D: A folder of 12 internal policy documents (expenses, travel, procurement, corporate cards) and 25 staff questions with the correct answer and source section for each.
A: Direct the coding agent to build a RAG pipeline from the starter scripts: chunk the documents, embed the chunks, then retrieve and rerank passages for each question. Run the 25 questions with two chunk sizes and compare which retrieves the right section more often. Have the agent answer only from the retrieved passages, cite the document and section, and say it does not know when the passages do not cover the question.
O: A working policy Q&A agent, a retrieval comparison table for the two chunk sizes, and 25 cited answers checked against the expected sources.

2. Market Signal Research Agent
Function: Commercial Finance
P: An internal memo assumes Asia-to-Europe container rates will ease 8 to 10% from Q2 levels, and commercial finance needs to know whether current evidence supports it before the budget is locked.
D: The internal memo and two internal freight forwarder notes, plus public web sources found during the run.
A: Write a research brief naming the claim, source authority, time window and exclusions. Have the coding agent extend the Exercise 1 pipeline so the agent reads the internal documents first, then collects and checks web pages and runs them through the same retrieval steps. Add a checker that opens each cited source, confirms the claim it supports, and drops or flags any claim it cannot confirm.
O: A one-page report for the Head of Commercial Finance stating whether the memo's assumption holds, with every claim cited, plus the checker's log of confirmed, flagged and dropped claims.

## Take-home

1. Supplier Risk Research Agent
Function: Procurement
P: A procurement lead has to decide whether to renew a contract with a key packaging supplier and needs evidence on its financial health, delivery record and recent disruptions.
D: Two years of internal supplier scorecards and incident notes, plus public web sources found during the run.
A: Build a research agent that reads the internal documents with RAG first, then searches the web under a written brief. Add a checker that confirms each claim against its source. Test the checker on at least three saved runs with planted wrong citations and record its catch rate.
O: The repository with the agent and saved runs, and one PDF holding the research brief, a one-page renewal brief for the procurement lead with every claim cited, and the checker's catch rate. 5 marks: 3 for the agent and report, 2 for the checker test.

## Mentored Learning Session (MLS) Case Studies

1. Competitor Pricing Brief with a Claim Checker
Function: Product Marketing
P: A product marketing manager needs a brief on how three competitors changed their pricing in the last six months, ahead of Friday's pricing review.
D: No supplied dataset. The research runs on the live web from a research brief.
A: Write the research brief live, run the research agent and inspect what it retrieved. Plant three wrong citations in a saved run and test whether the checker catches them. Discuss where the checker failed and how to tighten it.
O: A cited one-page pricing brief, the research brief that produced it, and the checker's results on the planted wrong citations.
