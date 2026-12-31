# Segment 1: How Research Agents Work

Module: Research and Reporting Agents. Written for the worker of this segment alone: everything the segment needs is in this file. The module-level plan is `../segment-plan.md`; do not read it for this segment.

Previous segment: none (the first segment).
Next segment: Answers From Your Documents. It opens on: An agent is asked about a company's own terms and replies with terms that are typical for the industry. It has never seen the company's documents, and nothing in the reply says so.
Refer to other segments by content or title, never by number. In narration and on screen, say "video", never "segment".

## Learning outcomes this segment serves

| LO | After this module, a learner can |
|---|---|
| 1 | Explain how a research agent works (plan the question, retrieve, read, cite), and how it extends the Week 1 agent loop |

## Topic and coverage

Topic (inputs' wording): Research agents: how an agent plans a question, retrieves, reads and cites; what changes from the Week 1 loop

| Subtopic | Scenes |
|---|---|
| how an agent plans a question | 6 |
| retrieves and reads | 7 |
| cites | 8 |
| what changes from the Week 1 loop | 5, 9, 10 |

## Terms this segment defines

Research agent; citation (an address for the exact passage behind a claim).

## The experience it opens on

A chat model answers a question about recent events fluently, and nobody can say where any sentence came from. This is the module's shared problem: an answer that cannot be traced cannot be used for a decision.

## The segment

- LOs: 1. Topic 1, all subtopics.
- Job: introduce the research agent as the agent loop with a plan at the start, documents in the middle and a citation on every claim.
- Closes on: Tip: read the agent's plan before reading its answer. Hand-off: the first place to look for evidence is the organisation's own documents.
- Folded in: one agent or several (a clause in scene 8: each hand-over between agents is a chance to lose a citation); token cost of longer runs (scene 10).
- Worked example (one per segment, `example` in the spec): A sales team asks which of its forty target accounts appointed a new finance chief this year. The agent confirms six appointments from company announcements, finds thirty-one accounts where the company's own leadership page shows no change, and hands three back because no company page settles it (6 + 31 + 3 = 40). Mirrors the Market Signal Research Agent (a business question answered from web sources, with a hand-back); the function, question, data and names all differ.
- The example is a case to consider, never a reported event. It appears only after the concept it illustrates, and never in the cover.
- Examples other segments use, not to be reused here: customer support: dishwasher warranty terms; HR: a benefits manual covering twelve offices; factory maintenance: press manuals and fault F-217; legal operations: 900 store leases; fleet operations: grants for van chargers; data platform: a warehouse upgrade decision; communications: an annual sustainability report.
- Reason for reusing one (`example_reuse`): none.
- Estimated length: 11 scenes, about 9.3 minutes.

Briefs: `research-brief-claude`, `research-brief-chatgpt`, `research-brief-gemini`, cited below by name and the first words of the passage.

| Scene | Beat | Content signal | Kind | The one visual idea: what moves, what the learner sees | Labels | Narration draws from | Provenance |
|---|---|---|---|---|---|---|---|
| 1 | problem | an untraceable answer | `cover` | a question goes into a chat assistant and a polished answer comes out; threads reach back from its sentences and end in empty space | Question; Chat assistant; Answer; No source | claude "A research agent answers an open question"; gemini "Whereas a standard chat model answers" | claude, gemini |
| 2 | agenda | video agenda | `agenda` | numbered chips appear as each item is spoken; the definitions item shows its terms as pills | Define research agent and citation; Compare the agent loop with research; Follow one question from plan to citation; Decide when the run should stop | this plan | none |
| 3 | objectives | learning outcomes | `list` | six short lines appear, one per voice line | Explain how a research agent works; Ground answers in your own documents; Choose chunks and check retrieval; Pick prompt, RAG or web search; Write a research brief and cited report; Test a checker and handle doubtful claims | learning outcomes | none |
| 4 | terms | terms defined | `definition` | the term appears, then a bot pulls a document toward it and pins a small tag linking one sentence of its answer to one line of the document | Research agent; Document; Claim; Citation | claude "Anthropic defines agents as"; chatgpt "A **research agent** is an AI agent" | all three |
| 5 | mechanism | what changes | `comparison` | two loops face each other; the left one circles through its steps, then the right one runs the same circle with three additions lighting up in turn | Agent loop; Research loop; Plan first; Documents come back; Every claim cited | claude "That is the Week 1 loop"; gemini "It extends the Week 1 agent loop" | all three |
| 6 | mechanism | planning | `process` | one large question splits into three smaller ones, and each gets a place to look and a test for done | Open question; Sub-questions; Where to look; Done when | gemini "First, the model interprets the question"; claude "In Anthropic's Research feature" | claude, gemini |
| 7 | mechanism | retrieve and read | `process` | a marker goes from the bot to a search tool, brings back short previews, opens one full page, and returns to the bot, which chooses the next search | Search; Previews; Full page; Next search | gemini "Because search snippets are truncated previews"; claude "The model plans, reads and judges" | claude, gemini |
| 8 | mechanism | cite while reading | `process` | a claim and its page address are clipped together as the page is read, and travel as one card into the report; a second card that lost its address is stopped | Page; Claim with address; Report; Address lost | claude "once enough is gathered, a separate CitationAgent"; gemini "found in Nvidia AI-Q that 84.7%" | claude, gemini; 84.7% gemini only |
| 9 | mechanism | three endings | `excerpt` | about ten lines of a loop with a step limit; three exits light up in turn as done, give up and hand back | Step limit; Done; Give up; Hand back | gemini "Third, the surrounding harness runs"; claude "the prompt asks for a plan first" | claude, gemini; the three endings are a convention |
| 10 | click | tool access is a small part | `comparison` | two bars for the same test: a model given a browser barely rises, and a research agent reaches about half | Browser added; Research agent; Under two percent; About half | gemini "On OpenAI's BrowseComp benchmark" | gemini only, MONITOR |
| 11 | summary | recap | `summary` | the points build one per line, then all stay lit | Same loop, new evidence; Plan before searching; Cite while reading; Stop in three ways | scenes 4 to 10 | none |

MONITOR flags: BrowseComp figures, April 2025, older models (scene 10); 84.7% from one system (scene 8).
Pronunciations: "BrowseComp" is read "browse comp". "Nvidia" is read "en VID ee ah". Say "chief financial officer" once, then "finance chief".

## Deferred: no scene, no narration

- Hands-on exercises: Policy Q&A Agent over Internal Documents; Market Signal Research Agent
- Take-home: Supplier Risk Research Agent
- Mentored Learning Session (MLS) Case Studies: Competitor Pricing Brief with a Claim Checker
