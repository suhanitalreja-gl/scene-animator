# Module inputs: Week 2, Research and Reporting Agents

Profile: maia. Written by hand from the MAIA Week 2 outline. Check with `python .claude/skills/module-animator/scripts/intake.py check --profile maia MAIA/module2/module-inputs.md`.

This file is the source of truth for the run. The plan follows it, never the briefs. When a gate decision changes an outcome or a topic, the skill proposes the edit to this file and makes it once approved.

## Week

2

## Week name

Research and Reporting Agents

## Level

Level 2: Grounded Research Agents

## Learning outcomes

After this week, a learner can:

1 - Explain how a research agent works (plan the question, retrieve, read, cite), and how it extends the Week 1 agent loop
2 - Understand why an agent needs your own documents to give a grounded answer, and build one that answers from them using retrieval-augmented generation (RAG)
3 - Understand how chunking (chunk size, overlap, document structure) decides what the agent can find, and choose an approach for a document set by comparing what each one retrieves
4 - Explain what embeddings and reranking each add (finding passages by meaning, then putting the most relevant first), and check whether retrieval returned the right passages before judging the answer
5 - Identify examples of research questions where giving the documents directly to the model is enough, and where RAG or a web search is required
6 - Understand how a research brief turns an open question into a scoped web search, and write one that sets the question, source authority, time window and exclusions
7 - Write up findings for a named reader, with every claim cited, and understand why a citation is not proof until someone has opened the source and confirmed the claim
8 - Build a checker that opens each cited source and confirms the claim before the report goes out, and measure how many planted wrong citations it catches on saved runs, but also recognise that planted errors show only the failures you thought of, and so decide what happens to claims it cannot confirm

## Conceptual topics

1 - Research agents: how an agent plans a question, retrieves, reads and cites; what changes from the Week 1 loop
2 - Retrieval-augmented generation (RAG), explained simply: why an agent needs your own documents; the path from question to retrieved passage to grounded answer
3 - Chunking: chunk size and overlap; splitting by document structure; comparing what each approach retrieves
4 - Embeddings, vector search and reranking: finding passages by meaning as well as keywords; putting the most relevant passages first; telling a retrieval failure from an answer failure
5 - Choosing the approach: documents in the prompt, RAG or web search; what the size of the document set and how often it changes tell you
6 - Extending to the web: the research brief (question, source authority, time window, exclusions); collecting and checking the right pages first, then reusing the same steps
7 - Writing for a named reader: what the reader needs to decide; a citation for every claim; what a citation does and does not prove
8 - Evals and guardrails for this week: a checker that opens each source and confirms the claim; testing it on saved runs with planted wrong citations; removing, flagging or handing back claims it cannot confirm

## Tools

VS Code, Claude Code or Codex, Python starter repository (RAG scripts), Web search and page fetch tools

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

## Mentored Learning Session (MLS) Case Studies

1. Competitor Pricing Brief with a Claim Checker
Function: Product Marketing
P: A product marketing manager needs a brief on how three competitors changed their pricing in the last six months, ahead of Friday's pricing review.
D: No supplied dataset. The research runs on the live web from a research brief.
A: Write the research brief live, run the research agent and inspect what it retrieved. Plant three wrong citations in a saved run and test whether the checker catches them. Discuss where the checker failed and how to tighten it.
O: A cited one-page pricing brief, the research brief that produced it, and the checker's results on the planted wrong citations.

## Take-home

1. Supplier Risk Research Agent
Function: Procurement
P: A procurement lead has to decide whether to renew a contract with a key packaging supplier and needs evidence on its financial health, delivery record and recent disruptions.
D: Two years of internal supplier scorecards and incident notes, plus public web sources found during the run.
A: Build a research agent that reads the internal documents with RAG first, then searches the web under a written brief. Add a checker that confirms each claim against its source. Test the checker on at least three saved runs with planted wrong citations and record its catch rate.
O: The repository with the agent and saved runs, and one PDF holding the research brief, a one-page renewal brief for the procurement lead with every claim cited, and the checker's catch rate. 5 marks: 3 for the agent and report, 2 for the checker test.
