# Segment 5: Prompt, RAG or Web

Module: Research and Reporting Agents. Written for the worker of this segment alone: everything the segment needs is in this file. The module-level plan is `../segment-plan.md`; do not read it for this segment.

Previous segment: Finding the Right Passage. It closes on: Tip: when an answer is wrong, look at the passages first. Hand-off: some questions need no search at all.
Next segment: The Research Brief. It opens on: An open question goes to a web agent. The reply is confident, well written and built on a marketing page, a forum and a scheme that closed last year.
Refer to other segments by content or title, never by number. In narration and on screen, say "video", never "segment".

## Learning outcomes this segment serves

| LO | After this module, a learner can |
|---|---|
| 5 | Identify examples of research questions where giving the documents directly to the model is enough, and where RAG or a web search is required |

## Topic and coverage

Topic (inputs' wording): Choosing the approach: documents in the prompt, RAG or web search; what the size of the document set and how often it changes tell you

| Subtopic | Scenes |
|---|---|
| documents in the prompt, RAG or web search | 3, 4, 9 |
| what the size of the document set tells you | 5, 6, 8 |
| what the rate of change tells you | 7 |

## Terms this segment defines

Documents in the prompt; web search as an approach (RAG is already known and is restated in a clause); context window (one clause, for the functional professionals).

## The experience it opens on

One team builds a search pipeline to question two contracts. Another pastes a thousand pages into a prompt and trusts the reply. Both chose before looking at the question.

## The segment

- LOs: 5. Topic 5, all subtopics.
- Job: give the tests that match a question to one of three approaches.
- Closes on: Tip: write down where the answer lives before choosing the tool. Hand-off: when the answer lives on the public web, the search needs limits.
- Folded in: combining approaches, internal documents first and then the web (one sentence in scene 9); conflicting studies on long input against RAG (scene 5: results vary by model, so test).
- Worked example (one per segment, `example` in the spec): A retailer's legal operations team has three questions about its stores. Comparing the break clauses in two fifteen-page leases needs both leases read whole: about 18,000 tokens, so they go in the prompt. Finding the notice period for one store among 900 leases (about 13,500 pages, about 8 million tokens, amended every month) goes to RAG. Checking whether a city changed its shop-front rules this month goes to web search. Mirrors no single deferred item; the internal-then-web choice sits behind the Market Signal and Supplier Risk agents, with a different function, documents and questions.
- The example is a case to consider, never a reported event. It appears only after the concept it illustrates, and never in the cover.
- Examples other segments use, not to be reused here: sales: forty target accounts and their finance chiefs; customer support: dishwasher warranty terms; HR: a benefits manual covering twelve offices; factory maintenance: press manuals and fault F-217; fleet operations: grants for van chargers; data platform: a warehouse upgrade decision; communications: an annual sustainability report.
- Reason for reusing one (`example_reuse`): none.
- Estimated length: 10 scenes, about 8.8 minutes.

Briefs: `research-brief-claude`, `research-brief-chatgpt`, `research-brief-gemini`, cited below by name and the first words of the passage.

| Scene | Beat | Content signal | Kind | The one visual idea: what moves, what the learner sees | Labels | Narration draws from | Provenance |
|---|---|---|---|---|---|---|---|
| 1 | problem | choosing before looking | `cover` | two teams face each other: one builds a machine around two thin documents, the other pushes a tower of paper into a prompt | Two contracts; Full pipeline; Thousand pages; One prompt | gemini "Conversely, teams misapply RAG to short"; claude "'It fits in the context window'" | claude, gemini |
| 2 | agenda | video agenda | `agenda` | numbered chips appear as each item is spoken; the definitions item shows its terms as pills | Define the three approaches; Test whether the documents fit; Ask how often they change; Compare the cost at volume | this plan | none |
| 3 | terms | three approaches | `definition` | the model sits in a ring and three routes to it light up in turn: whole documents, selected passages, live web pages | Documents in prompt; RAG; Web search | claude "There are three ways to give"; chatgpt "Not all questions need the same method" | all three |
| 4 | mechanism | when the prompt is enough | `process` | two leases slide whole into the prompt, and a line joins a clause in one to a clause in the other | Two leases; Whole text; Clauses compared | gemini "should pass both contracts directly"; claude "Wang et al.'s survey summarises" | all three |
| 5 | click | fitting is only a ceiling | `comparison` | a document slides easily inside the window; then a reading gauge drops while the window is still mostly empty | Fits the window; Read reliably; 32,000 tokens | gemini "Reinforcing that caution, NoLiMa"; claude "Lost in the Middle found accuracy highest" | claude, gemini; NoLiMa gemini only, MONITOR |
| 6 | mechanism | size | `comparison` | a stack for 900 leases outgrows the window frame eight times over; beside it, a few passages pass through RAG | 900 leases; One window; A few passages | gemini "In RAG, the retriever narrows thousands"; claude "Current Claude models accept 1M" | claude, gemini, MONITOR |
| 7 | mechanism | rate of change | `process` | three kinds of source sit on a line from rarely to constantly changing; each one settles onto the approach that keeps up with it | Rarely changes; Changes monthly; Changes in public; Update the index | chatgpt "If your document set is larger"; claude "RAG: low per-call cost, engineering" | all three |
| 8 | mechanism | cost at volume | `number` | three bars for a thousand questions a month over the same set: whole documents, stored documents, retrieved passages | Whole set each time; Set kept in cache; RAG | gemini "A technical lead modeling December 2026" | gemini only, recomputed, MONITOR |
| 9 | mechanism | the choice | `process` | three questions pass the same three tests and leave by three different doors | Public or private?; Does it fit?; Does it change?; Approach | claude "choose_approach() turns size, change rate"; gemini "Choosing correctly depends on five factors" | all three |
| 10 | summary | recap | `summary` | the points build one per line, then all stay lit | Start from the question; Fitting is a ceiling; Large or changing needs RAG; Public and current needs web | scenes 3 to 9 | none |

MONITOR flags: 1-million-token windows (scene 6); NoLiMa, 2025 models (scene 5); $1,008, $155.50 and $20.03 a month, December 2026 list prices (scene 8). Token counts for the leases follow gemini's figure of about 18,000 tokens for thirty contract pages.
Pronunciations: "NoLiMa" is read "no LEE mah". "RAG" is read as the word "rag".

## Deferred: no scene, no narration

- Hands-on exercises: Policy Q&A Agent over Internal Documents; Market Signal Research Agent
- Take-home: Supplier Risk Research Agent
- Mentored Learning Session (MLS) Case Studies: Competitor Pricing Brief with a Claim Checker
