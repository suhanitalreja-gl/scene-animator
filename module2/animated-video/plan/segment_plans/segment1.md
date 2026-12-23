# Segment 1: The Research Loop

Module: Research and Reporting Agents (Week 2). This file is for this segment's worker alone, and everything the segment needs is in it. The module-level plan is `../segment-plan.md`; do not read it for this segment.

Previous segment: none (the first segment).
Next segment: Your Own Documents. It opens on the HR agent answering "Can a part-timer carry over unused leave?" with a carry-over rule the company does not have, because the model has never seen the handbook.
Refer to other segments by content or title, never by number.

Audience: functional professionals in operations, finance, HR, sales and support; developers, analysts and data scientists; technical leads and delivery managers. All have used chat models; most have not built an agent loop. Every scene must work for all three: the idea in plain words first, then the mechanism, then what it costs and who decides.

Running example kept across the module: an HR team's agent that answers staff questions from the employee handbook. In this segment it answers "Can a part-timer carry over unused leave?". Introduce it as a case to picture.

## Learning outcomes this segment serves

| LO | After this module, a learner can |
|---|---|
| 1 | Build a research agent that answers questions from a set of their own documents using retrieval-augmented generation (RAG). |

Status (reconciliation section 7): Supported in claude's audit, supported in the text of gemini and chatgpt.

## Topic and coverage

| Topic (inputs' wording) | Subtopics | This segment's scenes |
|---|---|---|
| 1. Research agents: how an agent plans a question; retrieves; reads; cites | plans a question; retrieves; reads; cites | 5 (all four as one loop), 6 (who does each step), 7 and 8 (one agent or many) |

## Terms this segment defines

research agent, tool, harness (scene 4, in that order).

## The experience it opens on

A staff member asks a chat assistant a policy question ("Can a part-timer carry over unused leave?"). It answers at once, fluently and with confidence, from general knowledge. Someone asks "where does it say that?", and nobody can say, because it never looked.

## The segment

- **LOs:** 1.
- **Topic:** 1, all subtopics.
- **Job:** introduce the research agent as a loop that plans, retrieves, reads and cites, then show who does each step and what more agents cost.
- **Opens on:** the chat assistant that answered without looking.
- **Closes on:** a small tip (give the agent a tool budget before giving it a second agent), then the hand-off: the cheapest way to give the loop our own documents is where Your Own Documents starts.
- **Folded in:** Anthropic's CitationAgent goes into scene 5's narration as one sentence on the cite step. The "content farms" finding is held for Scoping the Web.
- **Running example:** the HR handbook agent.

| Scene | Beat | Content signal | Kind | The one visual idea: what moves, what the learner sees | Labels | Narration draws from (brief, first words of passage) | Provenance |
|---|---|---|---|---|---|---|---|
| 1 | experience | the chat assistant that never looked | `cover` | A person card sends a question bubble to a chat-assistant card, and a confident answer bubble comes straight back. A second bubble asks "Where does it say that?" and the answer bubble's empty source slot blinks grey. | Staff question; Chat assistant; No source | claude "For a functional professional, it is a junior analyst"; gemini "the shift from a chat assistant to a research agent mirrors" | three briefs |
| 2 | agenda | segment agenda | `agenda` (4) | Numbered chips appear as each item is spoken; the definitions item shows its terms as pills. | Define research agent, tool and harness; Follow one question through the loop; Split the work: model, tools, code; Decide one agent or many | this plan | none |
| 3 | module objectives | the week's outcomes | `list` (6) | "By the end of this module we will be able to:" heads the list, and six short lines appear one per voice line. | Answer questions from our own documents; Choose and test a chunking approach; Check retrieval with embeddings and reranking; Scope a web search before it runs; Check every citation against its source; Write cited findings, then test the checker | module-inputs.md, learning outcomes | none |
| 4 | teaching | terms defined | `definition` (framing ring, three terms) | A bot sits inside a ring. A search tool and a fetch tool appear beside it, each labelled, and the bot reaches for one; that is the term **tool**. A dotted loop then draws around the whole, with a small step counter on it; that is the **harness**. Last, the ring itself is labelled **research agent**. | Research agent; Tool; Harness; Model in a loop | claude "A research agent is a language model that uses tools" (Anthropic: "autonomously using tools in a loop"); claude "The division of labour"; gemini "Second, the surrounding orchestration code (harness)" | three briefs |
| 5 | mechanism | the loop on one question | `process` (loop of four) | The question "Can a part-timer carry over leave?" travels a closed dotted loop through four stations, one per line: Plan (it splits into two sub-questions), Retrieve (two handbook documents slide in), Read (one clause highlights), Cite (a section tag attaches to the answer). The marker circles once. | Plan; Retrieve; Read; Cite | chatgpt "Mechanistically, as recent vendor docs show" (plan, research, read, cite); claude "In Anthropic's Research system, a lead agent thinks through the approach" (plan saved to memory; CitationAgent places citations) | three briefs |
| 6 | mechanism | who does each step, in code | `excerpt` (11 lines) | A panel holds the bounded tool-use loop. Callouts fade in one group at a time: the tool's definition; `for _ in range(5)`, the step budget; "no tool call means final answer", the stop; the tool result appended to the conversation. | Tool definition; Step budget; Stop condition; Result fed back | gemini "The minimal Python excerpt below adapts Anthropic's documented Messages API tool-use loop"; claude "The division of labour: the model decides what to search and when to stop" | two briefs (claude, gemini) |
| 7 | mechanism, decision | one agent or many, and the bill | `comparison` | Two cards face each other. One agent with a small tool budget is labelled "simple fact-finding". A lead agent with three subagents fanning out is labelled "broad research". A token bar under each grows: chat at 1, one agent at about 4, many agents at about 15. Data case: an analyst asking why last night's row counts dropped gets one agent. | One agent; Lead and subagents; About 4x tokens; About 15x tokens | claude "A multi-agent setup (Claude Opus 4 as lead" (90.2% on Anthropic's internal research eval; 4x and 15x tokens); claude "Anthropic's rule of thumb is 1 agent with 3–10 tool calls"; claude "an analyst asks why a nightly job's row counts dropped" | one brief for the figures (claude); gemini carries the effort rule. MONITOR |
| 8 | click | more agents is not where the gain comes from | `number` | "80%" counts up, with the label "of the difference explained by tokens spent". Beside it a small swarm of subagent dots appears around a one-line question, then collapses to one bot. | 80%; Tokens spent; Fifty subagents; One question | claude "Token usage alone explained 80% of performance variance on BrowseComp"; claude "early versions spawned 50 subagents for simple queries"; gemini "As Anthropic's engineering team advises: 'Start with simple prompts'" | claude for the figures; gemini for the quote. MONITOR |
| 9 | summary, landing (beat) | recap | `summary` (4) | The points build one per line, then all stay lit. A small loop of four dots (the running anchor) sits beside the list. | Agent: a model with tools in a loop; Plan, retrieve, read, cite; Code holds the budget and the stop; Spend tokens well before adding agents | scenes 4 to 8 | none |

MONITOR flags:

- Scene 7: the 90.2% result, which comes from Anthropic's internal eval and older models (Opus 4, Sonnet 4); the token multiples of about 4x and 15x. Caption, for example: "MONITOR: Anthropic internal eval, Claude Opus 4 and Sonnet 4."
- Scene 8: the 80% of performance variance on BrowseComp.

Pronunciations: Anthropic (an THROP ik); Claude (klawd); Opus (an ordinary word, OH pus); Sonnet (an ordinary word); BrowseComp (BROWZ comp); Python; the code's `range` (an ordinary word).

## Deferred: no scene, no narration

- Hands-on exercises: 1. Policy Q&A Agent over Internal Documents; 2. Market Signal Research Agent.
- Take-home: 1. Supplier Risk Research Agent.
- MLS Case Studies: 1. Competitor Pricing Brief with a Claim Checker.

None of their domains (finance expense policy, freight rates, supplier renewal, competitor pricing) appears in this segment. The words "hands-on" never appear.
