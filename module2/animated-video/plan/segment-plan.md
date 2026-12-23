# Segment plan: Research and Reporting Agents

> Module-level plan. The segment blocks live in `segment_plans/segment{M}.md`; this file never holds them.

Profile: `maia`. Unit folder: `module2`, Week 2. Inputs: `module2/module-inputs.md` (written by hand; the profile has no master sheet). Briefs read: `research-brief-claude`, `research-brief-gemini` (ends partway through topic 9, with no appendices), `research-brief-chatgpt` (no URLs), plus the seed `module-animator/profiles/maia/prompt-template-seed.md`. Reconciliation: `module2/animated-video/plan/reconciliation.md`.

Audience: a mixed cohort that builds agents for real work. It includes functional professionals in operations, finance, HR, sales and support who automate team workflows; developers, data analysts and data scientists; and technical leads, architects, technical PMs and delivery managers. All have used chat models. Most have not built an agent loop, written a harness or run an eval, and the functional professionals do not write code day to day.

The module is planned from the week's learning outcomes and conceptual topics, one segment per topic, and teaches each topic formally:

- Terms are defined on screen before use.
- The concept is built before the example.
- Every subtopic has a scene.

Every segment runs on the frame cover, agenda, content, summary. Length follows the content, with no minimum and no padding. Agenda and summary scenes run 60 seconds at most, and content scenes up to about 190 words. A segment has at most 9 content scenes, cover included, and at most 12 minutes of speech. Each scene is one visual idea, built in one to three phases. The profile sets `intro_outro: true`, so each video also carries a silent 30-second intro slot and a voiced "Key principles" outro. Those are outside the timings below.

Illustrative scenarios: narration introduces a brief's illustrative example as a case to picture, never as a reported event. Named studies and vendor figures are told as fact, with their date.

**Running example across the module.** Picture an HR team's agent:

- **Segments 1 to 5:** it answers staff questions from the employee handbook ("Can a part-timer carry over unused leave?").
- **Segments 6 to 9:** it goes to the web to find out whether a new statutory parental-leave minimum changes that policy, and writes up for the Head of People.

The example is drawn from claude's "an HR partner's agent answers" and "For Priya Shah, Head of People" (the pseudonym is never spoken). It was chosen because it shares no domain with the deferred work: finance policy Q&A, freight rates, supplier risk and competitor pricing. Each segment also rotates in a data or engineering example and a delivery decision, as the profile's writing additions require.

**Vocabulary decision.** The checker bans the word "brief" in narration. The four-field scope document of topic 6 and LO4 is called the **research scope** in narration and on screen.

## Learning outcomes

| LO | After this module, a learner can | Taught in segments |
|---|---|---|
| 1 | Build a research agent that answers questions from a set of their own documents using retrieval-augmented generation (RAG). | 1 The Research Loop, 2 Your Own Documents (with 3 to 5 as its parts) |
| 2 | Choose a chunking approach for a document set and show how it changes what the agent retrieves. | 3 Where to Cut |
| 3 | Explain what embeddings and reranking add, and check whether retrieval returned the right passages. | 4 Search by Meaning, 5 Best Passages First |
| 4 | Write a research brief that scopes a web search by question, source authority, time window and exclusions. | 6 Scoping the Web |
| 5 | Add a checker that opens each cited source and confirms the claim before the report goes out. | 7 Checking Every Citation |
| 6 | Write the findings up for a named reader, with every claim cited. | 8 Writing for One Reader |
| 7 | Test the checker on saved runs with planted wrong citations and report how many it caught. | 9 Testing the Checker |

The learner does the building verbs (build, add, write, test) in the deferred work. For those outcomes the videos teach the concepts the work rests on:

- **LO1:** the loop and the RAG pipeline, with code.
- **LO4:** the four fields of the research scope, and which ones a tool can enforce.
- **LO5:** the checker's four steps, with code.
- **LO6:** the reader card and the order of the write-up.
- **LO7:** the eval harness, with code, and the two rates.

## Topic coverage

| Topic (inputs' wording) | Subtopics | Segment, scenes |
|---|---|---|
| 1. Research agents: how an agent plans a question; retrieves; reads; cites | plans a question; retrieves; reads; cites | 1: scene 5 (all four steps as one loop), scene 6 (who does each step), scenes 7 to 8 (how many agents) |
| 2. Retrieval-augmented generation (RAG), explained simply: why an agent needs your own documents | RAG explained simply; why an agent needs your own documents | 2: scenes 1 and 3 (why: the model never saw our documents), scenes 4 to 5 (RAG simply), scenes 6 to 7 (when to skip it; what it does not fix) |
| 3. Chunking: chunk size and overlap; splitting by document structure | chunk size and overlap; splitting by document structure | 3: scene 3 (size, overlap), scenes 4 to 5 (structure), scenes 6 to 7 (measuring and the paid alternative) |
| 4. Embeddings and vector search: finding passages by meaning, not keywords | embeddings; vector search; finding passages by meaning, not keywords | 4: scene 3 (embedding, vector search), scenes 4 to 5 (by meaning), scenes 6 to 7 (keywords still matter; hybrid) |
| 5. Reranking: putting the most relevant passages first | putting the most relevant passages first (with checking retrieval, from LO3) | 5: scenes 3 to 5 (reranking), scene 6 (checking retrieval), scenes 7 to 8 (cost, limits) |
| 6. Extending to the web: collecting and checking the right pages first; reusing the same steps; the research brief (question, source authority, time window, exclusions) | collecting and checking the right pages first; reusing the same steps; the research brief and its four fields | 6: scene 3 (research scope, four fields), scene 4 (same steps), scene 5 (collect and check pages first), scenes 6 to 7 (enforcing the four fields) |
| 7. Citations and claim checking: a checker that opens each source and confirms the claim; what to do with claims it cannot confirm | a checker that opens each source and confirms the claim; what to do with unconfirmed claims | 7: scenes 3 to 4 (citations), scenes 5 to 6 (the checker), scene 7 (unconfirmed claims), scene 8 (why it matters most on fluent answers) |
| 8. Writing findings up for a named reader | (no colon; from the briefs) who the reader is; leading with the answer; keeping every citation; checking after the rewrite | 8: scene 3 (named reader), scene 4 (same findings, two readers), scene 5 (structure), scene 6 (pipeline), scene 7 (checker runs last) |
| 9. Evals and guardrails for this week: testing the checker on saved runs with planted wrong citations | evals and guardrails; saved runs; planted wrong citations; reporting what it caught | 9: scene 3 (eval, saved run, planted citation), scenes 4 to 5 (harness), scene 6 (two rates), scenes 7 to 8 (realistic plants; how many cases, which judge) |

## Shape sheet

| Signal | Reading from the briefs |
|---|---|
| Framework cardinality | T1: four steps (plan, retrieve, read, cite) and three parts (model, tools, harness). T2: three stages (index, retrieve, generate). T3: three levers (size, overlap, method) and three methods (fixed, recursive, structure). T4: two retrievers (meaning, keywords) and one fusion. T5: two stages (wide search, rerank). T6: four fields (question, authority, window, exclusions). T7: two levels (pointer, support), four checker steps, three dispositions. T8: four reader facts (role, knows, decides, deadline). T9: four harness steps (freeze, plant, run, count) and two rates. |
| Terms to define | T1: research agent, tool, harness. T2: retrieval-augmented generation (RAG), index. T3: chunk, chunk size, overlap. T4: embedding, vector search (BM25 and hybrid search later, after the example). T5: reranker, cross-encoder (recall at five later). T6: research scope, source authority, time window. T7: pointer, support, claim checker. T8: named reader. T9: eval, saved run, planted citation. |
| Chronology | Little, and no timeline is earned. Lewis et al. 2020 (RAG coined), Liu et al. 2023 (citation audit), Anthropic contextual retrieval September 2024, Tow Center March 2025, the 2026 independent chunking and retrieval studies. These are spoken as dates beside their findings. |
| Binaries | One agent or many (T1). Whole corpus in the prompt or retrieval (T2). Fixed or structure-based cuts; paid context or free headings (T3). Meaning or keywords (T4). 100 or 50 candidates (T5). Enforced by the tool or by our code (T6). Reads well or holds up (T7). Checked then polished, or polished then checked (T8). Catch rate alone or with the false-alarm rate; easy or realistic plants (T9). |
| Worked example | The HR handbook agent runs through the module. Per segment, a data or engineering case: nightly row counts (T1), 300 experiment write-ups (T2), API docs indexed twice (T3), "error TS-999" (T4), recall at five on a labelled set (T5), library breaking changes from official changelogs (T6), SOC 2 page that will not open (T7), reranker evaluation for a technical PM (T8), CI job that reruns the checker test (T9). |
| Tensions and costs | Costs are a scene of their own in T1 (4x and 15x tokens), T2 (caching vs retrieval), T5 (candidate depth is 99% of the retrieval bill) and T7 (judge tier per claim); a sentence elsewhere. |
| Reversal (click candidate) | One per topic; see reconciliation section 6. All nine are used. |
| Experience (opening) | T1: a chat assistant answers a policy question with no source. T2: the agent answers a leave question with a default the company does not use. T3: a rate table cut away from its heading. T4: "app won't let me in" finds nothing. T5: the right note sits twenty-third of forty. T6: a web search returns an old blog and a law-firm summary. T7: a footnoted answer whose third footnote says something else. T8: six pages of notes for a reader with a Friday deadline. T9: a checker that has flagged nothing for a month. |
| Audience vocabulary ceiling | Taught then used: research agent, tool, harness, RAG, index, chunk, overlap, token (as "a word-piece"), embedding, vector search, BM25 (as keyword ranking), hybrid search, reranker, cross-encoder, recall at five, research scope, source authority, time window, pointer, support, claim checker, named reader, eval, saved run, planted citation, catch rate, false-alarm rate. Kept out: bi-encoder (said as "the embedding model"), nDCG and MRR (said as "ranking quality"), RRF (said as "merging the two lists"), entailment, NLI, ANN, Matryoshka, quantisation, AIS. JSON, Python and code blocks are allowed on screen. |

## Spine

Nine segments, one per conceptual topic, in the inputs' order. Each line: job <- the topic and the brief content it carries. Every segment: cover, agenda, content, summary.

| # | Title | Job | LOs | Scenes | Est. minutes |
|---|---|---|---|---|---|
| 1 | The Research Loop | introduction, definition and mechanism <- topic 1: the plan, retrieve, read, cite loop (claude, gemini, chatgpt); who does what; one agent or many and what each costs | 1 | 9 | 7.5 |
| 2 | Your Own Documents | definition and mechanism, decision <- topic 2: RAG in three stages (Lewis et al.; Anthropic); citable passages in code; when to skip retrieval; what it does not fix (Magesh et al.) | 1 | 8 | 7.0 |
| 3 | Where to Cut | process walkthrough, worked example <- topic 3: size, overlap, structure (claude, gemini); heading-led chunking in code; measuring (Chroma); paid context against free headings | 2 | 8 | 7.0 |
| 4 | Search by Meaning | definition and mechanism, click <- topic 4: embeddings and vector search in code; the exact-code failure; keywords and hybrid search beat meaning alone on a measured benchmark | 3 | 8 | 7.0 |
| 5 | Best Passages First | mechanism, costs, decision <- topic 5: two-stage retrieval with a cross-encoder; checking retrieval at five; candidate depth as cost; when a reranker hurts | 3 | 9 | 8.0 |
| 6 | Scoping the Web | framework, process walkthrough <- topic 6: research scope with four fields; same loop on the web; collect and check pages first (lateral reading, content farms); enforcing each field; the date gap | 4 | 8 | 7.2 |
| 7 | Checking Every Citation | mechanism, worked example, decision <- topic 7: pointer against support; the 51.5% audit; the four-step checker in code; three dispositions and their cost; fluency against support | 5 | 9 | 8.1 |
| 8 | Writing for One Reader | worked example, process walkthrough <- topic 8: the reader card (Google Technical Writing One; ClimbX); same findings for two readers; answer-first structure; the checker runs after the last rewrite | 6 | 8 | 7.2 |
| 9 | Testing the Checker | process walkthrough, synthesis <- topic 9: eval harness on saved runs with planted citations, in code; catch rate with false-alarm rate; realistic plants; how many cases and which judge; module close | 7 | 11 | 9.2 |

Total: 78 scenes, about 68 minutes of narration. Every segment is under the 12-minute cap.

## Segment plans

One file per segment in `segment_plans/`, each complete for its own segment. A segment's worker reads its file and nothing else from this plan.

| # | Segment plan | Scenes, estimated length |
|---|---|---|
| 1 | [The Research Loop](segment_plans/segment1.md) | 9 scenes, 7.5 min |
| 2 | [Your Own Documents](segment_plans/segment2.md) | 8 scenes, 7.0 min |
| 3 | [Where to Cut](segment_plans/segment3.md) | 8 scenes, 7.0 min |
| 4 | [Search by Meaning](segment_plans/segment4.md) | 8 scenes, 7.0 min |
| 5 | [Best Passages First](segment_plans/segment5.md) | 9 scenes, 8.0 min |
| 6 | [Scoping the Web](segment_plans/segment6.md) | 8 scenes, 7.2 min |
| 7 | [Checking Every Citation](segment_plans/segment7.md) | 9 scenes, 8.1 min |
| 8 | [Writing for One Reader](segment_plans/segment8.md) | 8 scenes, 7.2 min |
| 9 | [Testing the Checker](segment_plans/segment9.md) | 11 scenes, 9.2 min |

## Deferred

Another process plans and builds these. None gets a scene or narration.

- **Hands-on exercises:**
  1. Policy Q&A Agent over Internal Documents (Finance Operations).
  2. Market Signal Research Agent (Commercial Finance).
- **Take-home:** 1. Supplier Risk Research Agent (Procurement).
- **Mentored Learning Session (MLS) Case Studies:** 1. Competitor Pricing Brief with a Claim Checker (Product Marketing).
- **Brief passages that describe a learner exercise:**
  - claude "an engineer indexes API docs twice ... This is learning outcome 2 in practice". Used in Where to Cut as a case to picture, never as an exercise.
  - claude "That is learning outcome 3's 'check whether retrieval returned the right passages'". Same treatment.
  - claude "a team runs 20 saved supplier-research runs". Used without the supplier domain.
  - chatgpt "Create 10 saved answers with correct claims and 10 with slight falsifications". Not used.

The deferred work's own domains (finance expense policy, container freight rates, packaging supplier renewal, competitor pricing) appear in no scene.

## Module close (final segment only)

- **Big idea, stated once:** a research agent is worth trusting when it finds the right passage, cites it, and survives a checker that we have tested ourselves.
- **After this module, a functional professional can, in their team's workflow:** write a research scope before the agent searches, and ask for the checker's log before acting on a cited report.
- **After this module, a developer, analyst or data scientist can, in code:** build retrieval from chunks, embeddings and a reranker, add a checker that opens every source, and measure both on saved runs.
- **After this module, a technical lead or delivery manager can decide:** how many candidates to rerank, which unconfirmed claims go to a person, and what catch rate and false-alarm rate a checker needs before its reports go out.
- **Landing line:** the next time a report arrives with footnotes, open the third one. That single habit is the whole checker, done by hand, and now we know how to build the version that never gets tired.

The three takeaways describe what the learner can now do. They never describe or refer to the deferred work.

## MONITOR claims placed on scenes

See reconciliation section 5. Each is marked MONITOR in its segment plan:

- The Research Loop: scenes 7 and 8.
- Your Own Documents: scenes 5, 6 and 7.
- Where to Cut: scenes 5, 6 and 7.
- Search by Meaning: scenes 5 and 7.
- Best Passages First: scenes 4 to 8.
- Scoping the Web: scenes 6 and 7.
- Checking Every Citation: scenes 4, 6, 7 and 8.
- Testing the Checker: scene 8.

## Checks run before presenting this plan

- [x] every conceptual topic has a segment, in the inputs' order, and no segment carries two topics
- [x] every subtopic has a scene (topic coverage table); every learning outcome has a segment
- [x] every segment has a cover, an agenda as scene 2, at most 9 content scenes including the cover, and a summary
- [x] every agenda's definitions item names its terms
- [x] every content scene names one visual idea (what moves, what the learner sees) and its labels, each one to four words
- [x] no scene breaks a rule in the profile's `writing.md`: no course convention is labelled, "agent" is used only for looping, tool-using work, and code excerpts stay at 15 lines or fewer
- [x] segment 1 scene 1 names an experience, not a product; segment 1 carries the module objectives scene
- [x] every segment has its own file in `segment_plans/`, complete for that segment alone
- [x] every scene names a brief passage by its first words, not a heading (agenda and summary excepted)
- [x] one `landing` layout, on the module's last scene
- [x] every MONITOR claim on a scene is marked here
- [x] each segment within the profile's runtime limits by the runtime arithmetic (largest: 9.2 minutes against a 12-minute cap)
- [x] every deferred item is listed under "Deferred"; no scene and no narration carries one
- [ ] not run: `python module-animator/scripts/intake.py check`, because Python is not installed on this machine. The inputs file was checked by hand against `intake.py`'s rules: all four required sections are present and filled, there are 7 numbered outcomes and 9 numbered topics, and the deferred sections use "1." numbering.
