# Segment 2: Answers From Your Documents

Module: Research and Reporting Agents. Written for the worker of this segment alone: everything the segment needs is in this file. The module-level plan is `../segment-plan.md`; do not read it for this segment.

Previous segment: How Research Agents Work. It closes on: Tip: read the agent's plan before reading its answer. Hand-off: the first place to look for evidence is the organisation's own documents.
Next segment: Choosing Your Chunks. It opens on: An agent returns the correct number from the correct document and it is useless, because the heading that said what the number applies to was cut away.
Refer to other segments by content or title, never by number. In narration and on screen, say "video", never "segment".

## Learning outcomes this segment serves

| LO | After this module, a learner can |
|---|---|
| 2 | Understand why an agent needs your own documents to give a grounded answer, and build one that answers from them using retrieval-augmented generation (RAG) |

## Topic and coverage

Topic (inputs' wording): Retrieval-augmented generation (RAG), explained simply: why an agent needs your own documents; the path from question to retrieved passage to grounded answer

| Subtopic | Scenes |
|---|---|
| why an agent needs your own documents | 1, 4 |
| the path from question to retrieved passage to grounded answer | 5, 6, 7, 8 |

## Terms this segment defines

Grounded answer; retrieval-augmented generation, or RAG; passage.

## The experience it opens on

An agent is asked about a company's own terms and replies with terms that are typical for the industry. It has never seen the company's documents, and nothing in the reply says so.

## The segment

- LOs: 2. Topic 2, all subtopics.
- Job: explain why private documents must reach the model at question time, and follow one question along the path that gets them there.
- Closes on: Tip: ask the agent one question your documents cannot answer, and see whether it says so. Hand-off: the passages it can return depend on how the documents were cut up.
- Folded in: hosted or self-built retrieval (one sentence in scene 6: a hosted service is quicker, a self-built one lets the team inspect each step); access permissions (one sentence in scene 5).
- Worked example (one per segment, `example` in the spec): A support team at an appliance maker asks whether the K4 dishwasher warranty covers a failed door seal after eighteen months. The model alone answers that warranties usually last twelve months. The company's warranty terms, section 4.2, cover K4 door seals for twenty-four months. A second question, on damage during a house move, is covered by no document. Mirrors the Policy Q&A Agent (rules, a lookup, a cited section, saying it does not know); the function, organisation, documents and names all differ.
- The example is a case to consider, never a reported event. It appears only after the concept it illustrates, and never in the cover.
- Examples other segments use, not to be reused here: sales: forty target accounts and their finance chiefs; HR: a benefits manual covering twelve offices; factory maintenance: press manuals and fault F-217; legal operations: 900 store leases; fleet operations: grants for van chargers; data platform: a warehouse upgrade decision; communications: an annual sustainability report.
- Reason for reusing one (`example_reuse`): none.
- Estimated length: 10 scenes, about 8.8 minutes.

Briefs: `research-brief-claude`, `research-brief-chatgpt`, `research-brief-gemini`, cited below by name and the first words of the passage.

| Scene | Beat | Content signal | Kind | The one visual idea: what moves, what the learner sees | Labels | Narration draws from | Provenance |
|---|---|---|---|---|---|---|---|
| 1 | problem | a typical answer to a specific question | `cover` | a question about one company's terms meets a model; a generic answer card comes back while the company's folder sits closed behind it | Your question; Model; Typical answer; Your documents | claude "A model has never seen your policies"; gemini "Without your own documents, an agent" | all three |
| 2 | agenda | video agenda | `agenda` | numbered chips appear as each item is spoken; the definitions item shows its terms as pills | Define grounded answer, RAG and passage; Explain what the model never saw; Follow a question to its passage; Handle questions the documents miss | this plan | none |
| 3 | terms | terms defined | `definition` | the term RAG sits in a ring; its three small terms light up in turn as a passage moves from a document into an answer | RAG; Passage; Grounded answer | claude "RAG means looking up relevant passages"; gemini "Grounding means anchoring every factual claim" | all three |
| 4 | mechanism | why your own documents | `comparison` | two stores face each other: what the model learned in training is sealed with a date, and your document store is open, with one page swapped for a newer one | Learned in training; Your documents; Fixed date; Updated any day | claude "Parametric memory is what the model learned"; gemini "Lewis et al. also demonstrated knowledge hot-swapping" | all three; the index swap gemini only |
| 5 | mechanism | before the question | `process` | a document is cut into passages, each passage gets a source tag, and all of them drop into a searchable index | Document; Passages; Source tag; Index | claude "Before any question arrives, code splits"; gemini "Offline, surrounding Python scripts extract" | all three |
| 6 | mechanism | at question time | `process` | the question travels to the index, two passages come back with it, and all three enter the model together | Question; Index; Passages found; Model; Answer | claude "at question time the question is embedded"; gemini "At query time, when a user asks" | all three |
| 7 | mechanism | what the model receives | `excerpt` | about nine lines of a prompt: the rule, the passage with its section number, the question, then the cited answer; one callout per group | The rule; Passage and section; The question; Cited answer | gemini "The model's role in the final turn"; chatgpt "(3) **Augment & generate:**" | all three |
| 8 | mechanism | nothing relevant found | `comparison` | the same weak passages reach two agents: one stretches them into an answer, the other says the documents do not cover it | Closest match; Guess; Not covered | gemini "standard retrievers still return their closest"; claude "It narrows what the model reads" | all three |
| 9 | click | grounded can still be wrong | `number` | 17 percent counts up beside a legal reference book marked as a source | Still invented; Legal research tools | gemini "However, subsequent independent audits demonstrate" | gemini only, MONITOR |
| 10 | summary | recap | `summary` | the points build one per line, then all stay lit | Private facts must be supplied; Index first, then ask; Passages enter the prompt; Allow "not covered" | scenes 3 to 9 | none |

MONITOR flags: More than 17%, 2024 versions of commercial legal tools (scene 9).
Pronunciations: "RAG" is read as the word "rag". "K4" is read "K four".

## Deferred: no scene, no narration

- Hands-on exercises: Policy Q&A Agent over Internal Documents; Market Signal Research Agent
- Take-home: Supplier Risk Research Agent
- Mentored Learning Session (MLS) Case Studies: Competitor Pricing Brief with a Claim Checker
