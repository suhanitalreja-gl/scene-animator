# Segment plan: Research and Reporting Agents

> Module-level plan. The segment blocks live in `segment_plans/segment{M}.md`; this file never holds them.

Profile: `maia`. Unit folder: `MAIA/module2`, Week 2. Inputs: `MAIA/module2/module-inputs.md`. Briefs read: `research-brief-claude.md`, `research-brief-chatgpt.md`, `research-brief-gemini.md`, plus the seed material `profiles/maia/prompt-template-seed.md`. Reconciliation: `MAIA/module2/animated-video/plan/reconciliation.md`.

Audience: technical professionals who judge AI through a business lens. A mixed cohort: functional professionals who do not write code day to day; developers, analysts and data scientists; technical leads and delivery managers. All have used chat models. Most have not built an agent loop, written a harness or run an eval.

The module is planned from the week's learning outcomes and conceptual topics, one segment per topic, in the inputs' order. Terms are defined before use, the concept is built before the example, and every subtopic has a scene. Every segment runs on the frame cover, agenda, content, summary. Length follows the content: agenda and summary scenes at most 60 seconds, content scenes up to about 190 words, at most 9 content scenes per segment, cover included. Each scene is one visual idea.

The narration never quotes a model price or tier, so it dates slowly. The one cost comparison is in segment 5 and is marked MONITOR.

Illustrative scenarios are introduced as cases to consider, never as reported events. Named studies and vendor figures are told as fact, with their owner.

Three rules for every transcript, from earlier feedback:

- Narration and on-screen text say "video", never "segment".
- Every sentence must be understood on one hearing. Spell out who does what and why.
- When the narration moves to a new example, the picture moves with it.

## Learning outcomes

| LO | After this module, a learner can | Taught in segments |
|---|---|---|
| 1 | Explain how a research agent works (plan the question, retrieve, read, cite), and how it extends the Week 1 agent loop | 1 |
| 2 | Understand why an agent needs your own documents to give a grounded answer, and build one that answers from them using retrieval-augmented generation (RAG) | 2 |
| 3 | Understand how chunking (chunk size, overlap, document structure) decides what the agent can find, and choose an approach for a document set by comparing what each one retrieves | 3 |
| 4 | Explain what embeddings and reranking each add (finding passages by meaning, then putting the most relevant first), and check whether retrieval returned the right passages before judging the answer | 4 |
| 5 | Identify examples of research questions where giving the documents directly to the model is enough, and where RAG or a web search is required | 5 |
| 6 | Understand how a research brief turns an open question into a scoped web search, and write one that sets the question, source authority, time window and exclusions | 6 |
| 7 | Write up findings for a named reader, with every claim cited, and understand why a citation is not proof until someone has opened the source and confirmed the claim | 7, 8 |
| 8 | Build a checker that opens each cited source and confirms the claim before the report goes out, and measure how many planted wrong citations it catches on saved runs, but also recognise that planted errors show only the failures you thought of, and so decide what happens to claims it cannot confirm | 8 |

The building in outcomes 2, 6, 7 and 8 happens in the hands-on work. The videos teach what it rests on: the path from question to answer, the four lines of a research brief, the decision-first report, and the checker's steps and score.

## Topic coverage

| Topic (inputs' wording) | Subtopics | Segment, scenes |
|---|---|---|
| 1. Research agents | how an agent plans a question, retrieves, reads and cites; what changes from the Week 1 loop | 1: scenes 4 to 10 |
| 2. Retrieval-augmented generation (RAG), explained simply | why an agent needs your own documents; the path from question to retrieved passage to grounded answer | 2: scenes 4; 5 to 8 |
| 3. Chunking | chunk size and overlap; splitting by document structure; comparing what each approach retrieves | 3: scenes 4, 5, 9; 6; 7, 8 |
| 4. Embeddings, vector search and reranking | finding passages by meaning as well as keywords; putting the most relevant passages first; telling a retrieval failure from an answer failure | 4: scenes 3 to 6; 7, 8; 9, 10 |
| 5. Choosing the approach | documents in the prompt, RAG or web search; what the size of the document set and how often it changes tell you | 5: scenes 3, 4, 9; 5 to 8 |
| 6. Extending to the web | the research brief (question, source authority, time window, exclusions); collecting and checking the right pages first, then reusing the same steps | 6: scenes 3 to 5; 6 to 8 |
| 7. Writing for a named reader | what the reader needs to decide; a citation for every claim; what a citation does and does not prove | 7: scenes 3 to 5; 6; 7 to 9 |
| 8. Evals and guardrails for this week | a checker that opens each source and confirms the claim; testing it on saved runs with planted wrong citations; removing, flagging or handing back claims it cannot confirm | 8: scenes 3 to 5; 6 to 8; 9 |

Topic 4 was reworded at gate 1, from "by meaning, not keywords" to "by meaning as well as keywords", because two of the three briefs show that the best results use both. `module-inputs.md` carries the new wording.

## Shape sheet

| Signal | Reading from the briefs |
|---|---|
| Framework cardinality | 1: four steps, three endings. 2: two stages (before the question, at question time). 3: three settings. 4: three search stages, two failures. 5: three approaches. 6: four lines. 7: three checks on a citation. 8: three steps, three outcomes |
| Terms to define | 1: research agent, citation. 2: grounded answer, RAG, passage. 3: chunk, chunk size, overlap. 4: embedding, vector search, reranking, recall. 5: documents in the prompt, web search. 6: research brief, source authority. 7: named reader, claim. 8: citation checker, guardrail, eval, saved run, planted citation |
| Chronology | none that teaches anything; no timeline |
| Binaries | agent loop and research loop; trained knowledge and your documents; small and large chunks; retrieval and answer failure; enforced and requested limits; what a citation proves and does not |
| Worked example | one per segment, listed below |
| Tensions and costs | chunk size (focus against context); reranking (accuracy against delay); long prompts (simplicity against cost); tight source lists (trust against coverage); removing claims (safety against lost truths) |
| Reversal (click candidate) | one per topic, in reconciliation section 6 |
| Experience (opening) | in each segment plan |
| Audience vocabulary ceiling | taught then used: the terms above. Kept out: BM25, cosine similarity, cross-encoder, reciprocal rank fusion, nDCG, entailment, parametric memory |

| # | Worked example | Function | Deferred work it mirrors |
|---|---|---|---|
| 1 | Forty target accounts: which appointed a new finance chief | Sales | Market Signal Research Agent |
| 2 | Dishwasher warranty terms: is a door seal covered after eighteen months | Customer support | Policy Q&A Agent |
| 3 | A benefits manual for twelve offices, split two ways | HR | Policy Q&A Agent |
| 4 | Press manuals and fault F-217 | Factory maintenance | Policy Q&A Agent |
| 5 | Three questions about 900 store leases | Legal operations | none directly |
| 6 | Public grants for van chargers | Fleet operations | Market Signal, Competitor Pricing |
| 7 | Whether to upgrade a reporting warehouse this quarter | Data platform | the reports in all deferred items |
| 8 | Citations in an annual sustainability report | Communications | the checkers in all deferred items |

Every name, count and document in these cases is invented for teaching. None comes from a brief.

## Spine

Eight segments, one per conceptual topic, in the inputs' order.

| # | Title | Job | LOs | Scenes | Est. minutes |
|---|---|---|---|---|---|
| 1 | How Research Agents Work | introduction and mechanism <- the agent loop with a plan, documents and citations | 1 | 11 | 9.3 |
| 2 | Answers From Your Documents | definition and mechanism <- why private documents matter, and the path to a grounded answer | 2 | 10 | 8.8 |
| 3 | Choosing Your Chunks | framework and test <- size, overlap, structure, and comparing two ways of splitting | 3 | 10 | 8.8 |
| 4 | Finding the Right Passage | mechanism and diagnosis <- search by meaning, keywords, reranking, two kinds of failure | 4 | 11 | 9.7 |
| 5 | Prompt, RAG or Web | decision <- size, rate of change, cost, and where the answer lives | 5 | 10 | 8.8 |
| 6 | The Research Brief | process <- four lines that bound a search, then checking the pages | 6 | 9 | 7.9 |
| 7 | Written for One Reader | framework <- one decision, cited claims, and what a citation proves | 7 | 10 | 8.8 |
| 8 | Testing the Citation Checker | process and synthesis <- build the check, measure it, decide on doubtful claims | 7, 8 | 12 | 9.9 |

Total: 83 scenes, about 72 minutes of narration. The cap is 12 minutes per segment. The outro adds about 30 seconds to each video, and the blank slot for the speaker's intro another 30.

## Segment plans

| # | Segment plan | Scenes, estimated length |
|---|---|---|
| 1 | [How Research Agents Work](segment_plans/segment1.md) | 11 scenes, 9.3 min |
| 2 | [Answers From Your Documents](segment_plans/segment2.md) | 10 scenes, 8.8 min |
| 3 | [Choosing Your Chunks](segment_plans/segment3.md) | 10 scenes, 8.8 min |
| 4 | [Finding the Right Passage](segment_plans/segment4.md) | 11 scenes, 9.7 min |
| 5 | [Prompt, RAG or Web](segment_plans/segment5.md) | 10 scenes, 8.8 min |
| 6 | [The Research Brief](segment_plans/segment6.md) | 9 scenes, 7.9 min |
| 7 | [Written for One Reader](segment_plans/segment7.md) | 10 scenes, 8.8 min |
| 8 | [Testing the Citation Checker](segment_plans/segment8.md) | 12 scenes, 9.9 min |

## Deferred

- Hands-on exercises: Policy Q&A Agent over Internal Documents; Market Signal Research Agent
- Take-home: Supplier Risk Research Agent
- Mentored Learning Session (MLS) Case Studies: Competitor Pricing Brief with a Claim Checker

The briefs' tool set-up passages (claude "**VS Code with Claude Code.**", gemini "Learners build, test, and audit") support the hands-on work and get no scene.

## Module close (final segment only)

- Big idea, stated once: a research agent's answer is as good as the passages it was given, and as trustworthy as the check made on its citations.
- After this module, a functional professional can, in their team's workflow: write a research brief that bounds a question, and open the source behind any claim a decision rests on.
- After this module, a developer, analyst or data scientist can, in code: build an agent that answers from documents, measure whether it found the right passage, and test the checker that guards its citations.
- After this module, a technical lead or delivery manager can decide: which approach fits a question, what it costs at volume, and what happens to a claim nobody can confirm.
- Landing line (draft): the next time a report looks finished, pick the sentence that would change your decision, open its source, and read one paragraph further than the quotation.

## Checks run before presenting this plan

- [x] every conceptual topic has a segment, in the inputs' order, and no segment carries two topics
- [x] every subtopic has a scene; every learning outcome has a segment
- [x] every segment has a cover, an agenda as scene 2, at most 9 content scenes including the cover, and a summary
- [x] every agenda's definitions item names the terms its definition scenes define
- [x] every content scene names one visual idea and its labels, each one to four words (checked by script)
- [x] no scene breaks a rule in the profile's `writing.md`
- [x] segment 1 scene 1 names an experience; segment 1 carries the module objectives scene
- [x] every segment has its own file in `segment_plans/`
- [x] every scene names a brief passage by its first words, and every cited passage was found in its brief (checked by script)
- [x] one `landing` layout, on the module's last scene
- [x] every MONITOR claim on a scene is marked in its segment plan
- [x] each segment is within the 12-minute cap
- [x] every deferred item is listed under "Deferred", and no scene carries one
