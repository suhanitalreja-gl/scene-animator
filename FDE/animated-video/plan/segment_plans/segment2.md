# Segment 2 plan: From Model to Agent

Profile: `fde`. Unit: `FDE`. Segment 2 of 9. Topic 2 of the unit's inputs. The module-level plan is `../segment-plan.md`; this file is the only plan the segment's worker receives.

## 1. Learner-facing title

From Model to Agent

## 2. Learning objectives

After this video a learner can:

- Explain four things a plain model cannot do: reach live data, take actions, keep anything between requests, and know events after its training cutoff (outcome 2, subtopic 2.1).
- Define an agent as a model in a loop with tools and memory that chooses its next step from what it observes, and tell it apart from a single model call (outcome 2, subtopic 2.2).
- Say what a tool call is, how the model picks one, and who runs it (outcome 2, subtopic 2.3).
- Separate working state from stored memory and say what each is good for (outcome 2, subtopic 2.4).
- Sort the program's four stages, from agentic chat assistant to autonomous agent, by who chooses the next action (outcome 2, subtopic 2.5).

This video carries outcome 2 in full. The inputs' wording is "Understand how Agentic LLMs (or Agents) extend the core capabilities of LLMs, and what agents really are, a model in a loop with tools and memory" (the spaced hyphen of the inputs is written as a comma).

## 3. Conceptual scope

- Topic and subtopics taught (the inputs' wording):
  - 2. From LLM to Agent
  - 2.1 What a plain LLM can't do: no live data, no actions, no persistence, a fixed knowledge cutoff
  - 2.2 The agent definition: a model in a loop, with tools and memory
  - 2.3 Tools: what a tool call is (search, code execution, APIs, file access) and how the model chooses one
  - 2.4 Memory: short-term memory (the context or scratchpad) vs. long-term memory (files, stores, retrieval)
  - 2.5 The autonomy spectrum: agentic chat assistant, GenAI workflow, agentic workflow, autonomous agent
- Out of scope for this video: what happens on each pass of the loop (reasoning, reading a result, stopping, failing); how to write the instruction an agent receives; when a prompt is enough and when a workflow or agent earns its cost; how outputs are scored. Each belongs to a neighbouring video by content.
- Deferred work this video must not touch: the hands-on exercises "Foundry models" and "Evaluating LLM outputs", and the Mentored Learning Session case studies (the Business Case Overview and the learner's session work). The insurer case is not used in this video.
- Platform content: none: provider-neutral. Tools, memory and the stages are taught as concepts that hold on any provider. No product, model or platform is named.
- Assumed from earlier: a model predicts the next token, each request stands alone unless the application sends earlier text again, the context window is finite, and a model can give a fluent wrong answer.

## 4. Opening business scenario

The cover opens on the engineering problem with no characters, names or figures: a chat assistant with no tools agrees to check a record and checks nothing. It issues no query, opens no file and returns no result. The handle is "describing an action is not taking it", the concept (agent) is named, and the question is: what must we add before a model can act, and how much control should it then receive?

The example (`example: IT service desk ticket triage`) first arrives in scene 3, as a case to consider: an IT service desk that wants to automate ticket triage, with a ticketing API and configuration-database lookups. It is illustrative, attributed to no client, and states no figures. A ticket reports payroll timeouts.

## 5. Storyline

A model with no tools describes actions and takes none. We start with what a plain model cannot do: it has no live data, takes no actions, is stateless between requests and has a training cutoff. The service desk enters here, as a technician who asks a plain model about open payroll tickets and supplies no data. The answer to the gap is an agent, a model in a loop with tools and memory that chooses its next step from what it observes. We take the two additions in turn: a tool call, a structured request that a controller validates, authorises and runs, and memory, with working state inside the run and stored memory outside it. The triage example continues through each step: a configuration-database lookup, a proposed reassignment confirmed by reading the ticket back, and a stored note that the owning team is unconfirmed. Last, we place four stages by one question, who chooses the next action. The close hands over to what happens inside the loop on each pass.

## 6. Scene-by-scene plan

| Scene | Beat | Content signal | Layout | On screen, phase by phase | Narration draws from (source id, first words of passage) | Provenance |
|---|---|---|---|---|---|---|
| 1 | experience | gap: describing an action against taking it | `cover` | Phase 1: a message card labelled "You" goes to an assistant; the assistant answers with a speech label "I'll check that". Phase 2: a dotted path runs from the assistant toward a closed document labelled "File" and stops short; no result returns. Phase 3: the question label "What lets it act?" appears under the gap. Title: From Model to Agent. Tagline: Describing an action is not taking it. | this plan; the experience is an ordinary moment | none |
| 2 | agenda | what the video does | `agenda` (3 items) | "In this video we will:" chip one "Explain what a plain model cannot do"; chip two "Define a plain model, an agent and its parts" shown with five small pills in this order: "Plain model", "Agent", "Tool call", "Working state", "Stored memory"; chip three "Compare four stages, assistant to autonomous agent". One chip appears as each is spoken. | this plan | none |
| 3 | teaching | terms defined: plain model; four limits | `definition` | Phase 1: large label "Plain model", definition label "Text in, text out", a bot object. Phase 2: a person card "Open payroll tickets?" goes to the bot; the bot replies "No data attached"; a server labelled "Live data" and a document labelled "Ticketing system" each sit behind a broken dotted path. Phase 3: two request cards "Request one" and "Request two", the second starts empty; a vertical line "Training cutoff" with a document "Newer events" beyond it; a badge "Describes, cannot do" closes the scene. | S10, "each text generation request is independent and stateless"; S28, effective knowledge dates differ by topic from the reported cutoff (one brief, ChatGPT); S24, only a tool performs an action; the service desk question is illustrative | all three briefs (the cutoff finding: one brief, ChatGPT; the service desk question: illustrative) |
| 4 | teaching | term defined: agent | `definition` | Phase 1: large label "Agent", definition label "Chooses its next step", a ring labelled "Loop" holding a bot labelled "Model"; a marker circles the ring once. Phase 2: two objects attach to the ring, a server labelled "Tools" and a document labelled "Memory". Phase 3: the ring shrinks to a corner; a straight arrow person, bot, reply with the label "Model call", set beside the ring labelled "Agent". | S20, S26, S21 for the definition (not attributed in speech); S23 and S29 for the point that designs differ on a persistent store (not attributed in speech); the triage read and lookup are illustrative | all three briefs (S26, S29: one brief, Claude; S23: one brief, ChatGPT) |
| 5 | teaching | term defined: tool call | `process` | Phase 1: four small description cards "Search", "Run code", "Call an API", "Read a file" face a bot labelled "Model"; the card "Call an API" is picked and lights. Phase 2: a card "Operation and arguments" leaves the model for a server labelled "Controller", passes to a document labelled "Configuration database", and a result card returns along the same dotted path to the model. Phase 3: two small badges on the path, "Proposed" at the call and "Confirmed" at the result; a badge "Read only" sits on the document. | S24, the model selects from tool descriptions and the application runs the tool; S21, APIs as actions; the lookup and reassignment are illustrative | all three briefs (the service desk lookup: illustrative) |
| 6 | teaching | terms defined: working state; stored memory | `comparison` | Phase 1: a left card "Working state" built through three lines "Messages", "Tool results", "Scratchpad", with a small tag "Ends with the run". Phase 2: a right card "Stored memory" built through three lines "Files", "Stores", "Retrieval", with a tag "Outlasts the run". Phase 3: a note card "Owning team unconfirmed" moves from the left card into a file on the right; a second, empty run reads it back along an arrow; a yellow badge "Can go stale" appears with a small label "Keep source and date". | S23, "saved as context it can read later"; S23, "Terminology varies by author"; S23, the split between short-lived context and what is retained between sessions; the note is illustrative | all three briefs (S23: one brief, ChatGPT; the note: illustrative) |
| 7 | teaching | the four stages; one sorting question; one reversal | `process` | Phase 1: four labelled stages on a flat line (no slope), "Agentic chat assistant", "GenAI workflow", "Agentic workflow", "Autonomous agent", each with a one-line ticket triage task under it: "Technician asks for similar", "Fixed steps per ticket", "Model picks the source", "Agent gathers until done". Phase 2: the question card "Who chooses the next action?" in the centre; under each stage a chooser badge "Person leads", "Code leads", "Code and model", "Model leads". Phase 3: two small bars labelled "Choices allowed" show the chat assistant longer than the GenAI workflow (illustrative, no numbers). | S20, "systems where LLMs and tools are orchestrated through predefined code paths"; S27, five levels by the human's oversight role (operator, collaborator, consultant, approver, observer); the program's stages in the sheet's wording; ticket triage versions are illustrative | all three briefs (S27: two briefs, Gemini and Claude; the reversal: two briefs, ChatGPT and Gemini; ticket triage versions: illustrative) |
| 8 | summary | recap and hand-off | `summary` (5) | Five lines, one per voice line, built in the order taught: "A model describes, a tool acts", "An agent loops with tools and memory", "A controller runs each tool call", "Working state ends, stored memory stays", "Who chooses the next action sorts the stages". The small assistant and file from the cover appear once, with a path that now reaches the file. All five light for the tip and hand-off. | this plan | none |

Folded in: Scene 4: the two memory layers are drawn once, in scene 6. No published definition or scheme is attributed to its author in speech; the sources stay in the spec. The point that designs differ on a persistent store is two sentences of scene 4, with no picture. Scene 7: the other autonomy classifications are one sentence with no picture, and the reversal bars sit in phase 3.

Reversal for this video, stated in narration as changed meaning: the four stages are sorted by who chooses the next action, and a fixed workflow can allow less discretion than a chat assistant, so the stages are a list of designs and form no maturity ladder.

## 7. Narration progression

The spoken argument runs from a gap to a definition to two additions and a sorting question, in a formal practitioner register with standard engineering terms and no attributed company statements.

- Scene 1: a chat assistant with no tools agrees to check a record and checks nothing; the handle; the agent is named; the two questions. No example. About 90 words.
- Scene 2: why the order follows from the limits; the three things the video does, with the five terms named. About 80 words.
- Scene 3: defines a plain model (a request with no tools and no memory). Four limits, each with its reason: no live data, no actions, stateless inference, training cutoff (the effective cutoff can differ by topic). The service desk question about open payroll tickets shows the first. Ends: a plain model can describe an action, and only a tool performs it. About 180 words.
- Scene 4: defines an agent; why the loop matters; what tools and memory add; designs differ on whether a persistent store is required. The triage agent reads the timeout ticket, queries the configuration database and decides whether it needs change records. Ends on the model call contrast. About 155 words.
- Scene 5: defines a tool call; four categories; selection from name, description and parameter schema; the controller validates, authorises, executes and returns. The read-only configuration-database lookup, then a proposed reassignment confirmed by reading the ticket back. About 170 words.
- Scene 6: working state against stored memory, retrieval, when the store earns its cost; the note "owning team unconfirmed"; record source and date. About 175 words.
- Scene 7: the four stages on ticket triage; who chooses the next action; other classifications sort by other properties; no maturity ladder. About 200 words.
- Scene 8: restates in new words, gives the tip (confirm which tool an assistant holds and what it returned) and hands off. About 135 words.

Terms first defined: plain model (scene 3), agent (scene 4), tool call and controller (scene 5), working state and stored memory (scene 6), and a one-line meaning for each stage name (scene 7). "Agent" is never used for a chat assistant.

## 8. Proposed visuals

- Scene 1: three objects (you, assistant, file) and one dotted path that stops short. Reading order: message, reply, the gap. The picture shows the gap itself, which a list of sentences cannot.
- Scene 2: three numbered chips; the second chip carries five small pills in the order the terms are defined.
- Scene 3: one bot at the centre of four broken paths. It shows what the model reaches and what it cannot, so the four limits read as four missing connections instead of four bullets. The open payroll tickets question sits on the live data path.
- Scene 4: a loop ring holding the model, with tools and memory attached, then a straight arrow for the model call. Reading order: the ring, what attaches to it, the contrast. The ring is a loop because the idea is iterative. Memory is one plain document here; its two layers are drawn only in scene 6.
- Scene 5: a call path from model to controller to tool and back. It shows who runs the call, which words alone cannot do. Four description cards before the path show the choice the model makes, and the two badges mark the difference between a proposed call and a confirmed change.
- Scene 6: two cards facing each other with labelled sides: working state and stored memory, three lines each. The note card travels between them, so the comparison shows how the layers work together. The yellow badge is a warning, which is an allowed use of yellow.
- Scene 7: four peer stages on a flat line (flat on purpose, so the picture carries no ladder), then one question and four chooser badges, then two bars. The bars show the changed meaning: the chat assistant allows more choices than a fixed workflow. The bars are labelled illustrative and carry no numbers.
- Scene 8: five built lines and the small assistant and file from the cover, the path reaching the file this time.

## 9. Animation reveal sequence

- Scene 1. Phase 1 (setup): the message card appears on the line that invites us to ask an assistant to look something up; the assistant and its reply on the line that quotes "I'll check that for you". Phase 2: the dotted path grows toward the file on the line that says nothing gets checked, then stops; the tagline appears on the line that names the handle. Phase 3: the question label appears on the final line, the one that asks what we add to a model so it can act.
- Scene 2. One chip per voice line, on the line that names each point. The five term pills appear one by one on the line that lists the definitions, in the order spoken.
- Scene 3. Phase 1: the term and definition labels on the line that names a plain model. Phase 2: the request card on the line where the technician asks about open payroll tickets; the reply on the line that says no data is attached; the broken paths on the lines that name live data and actions, one each. Phase 3 (previous phase fades fully first): the second request card appears empty on the line about persistence; the cutoff line and "Newer events" on the line about the cutoff; the closing badge on the line that says only a tool performs an action.
- Scene 4. Phase 1: term label on the line that says agent; the ring and model on the line that says a loop; the marker circles once on the line that says it chooses from what it observes. Phase 2: the tools object on the line that names tools; the memory document on the line that names memory. Phase 3: ring shrinks, the straight arrow draws on the line that names a model call.
- Scene 5. Phase 1: the four description cards on the line that names the four kinds; one lights on the line that says the model selects from the descriptions. Phase 2: the call card leaves on the line that defines a tool call; the controller on the line that says a controller runs it; the result returns on the line about the result. Phase 3: the two badges on the line about a proposed call against a confirmed change; "Read only" on the line about the configuration database lookup.
- Scene 6. Phase 1: left card lines one per line on the line that names each item. Phase 2: right card the same way. Phase 3: the note moves on the line that names it; the second run reads it back on the line about a fresh run; the yellow badge on the line about going stale; the source and date label on the final line.
- Scene 7. Phase 1: the four stages appear one per line, each with its ticket triage line, on the line that gives its plain meaning. Phase 2: the question card on the line that asks who chooses; the chooser badges one per line. The sentence on published schemes has no picture; phase 2 holds. Phase 3: the two bars on the line about less discretion.
- Scene 8. One summary line per voice line; all five light on the tip line; the anchor path completes on the hand-off clause. The final picture holds for 1.5 seconds after the last line.

## 10. Worked examples

One example, IT service desk ticket triage (illustrative, no client, no figures).

1. Open payroll tickets (scene 3): a technician asks a plain model how many tickets are open against the payroll application and supplies no data. The model cannot query the ticketing system, so it can only say it has no data.
2. The triage agent (scene 4): it reads a ticket reporting payroll timeouts, queries the configuration database for the affected service, and decides whether it also needs recent change records.
3. Lookup and reassignment (scene 5): a read-only configuration-database lookup returns the service record and owning team; a proposed reassignment through the ticketing API counts only after the ticket is read back.
4. The note "owning team unconfirmed" (scene 6): no confirmed owner is listed; the note is stored with source and date; a later run checks the current record and keeps the question open if no owner appears.
5. Four stages of triage (scene 7): a technician asks an assistant for similar past tickets; a fixed workflow classifies every new ticket; an agentic workflow picks the source within bounded steps; an autonomous agent gathers evidence until triage is complete.

## 11. Source references

| Id | Source (title, publisher) | URL | Published | Last updated | Used for (scene) | Documented, illustrative or lesson |
|---|---|---|---|---|---|---|
| S10 | Conversation state, OpenAI Developers | https://developers.openai.com/api/docs/guides/conversation-state | undated | undated | each request is independent and stateless (3) | lesson |
| S20 | Building effective agents (E. Schluntz and B. Zhang), Anthropic | https://www.anthropic.com/research/building-effective-agents | 2024-12-19 | modification noted, date not captured | agents against workflows (4, 7) | lesson |
| S21 | A practical guide to building agents, OpenAI | https://openai.com/business/guides-and-resources/a-practical-guide-to-building-ai-agents/ | undated (one brief says 2026-01-15) | undated | agent components; tools (4, 5) | lesson |
| S23 | The components of agent memory (L. Martin), Anthropic | https://www.anthropic.com/research/components-of-agent-memory | 2026-11-06 | undated | working state against stored memory (4, 6) | documented |
| S24 | How tool use works / Tool use overview, Anthropic Claude Platform Docs | https://platform.claude.com/docs/en/agents-and-tools/tool-use/overview | undated | undated | a model describes, a tool performs; the tool contract (3, 5) | lesson |
| S26 | "agent" may finally have a widely agreed definition (S. Willison), simonwillison.net | https://simonwillison.net/2025/Sep/18/agents/ | 2025-09-18 | undated | one practitioner's definition: tools in a loop to achieve a goal (4) | lesson |
| S27 | Levels of Autonomy for AI Agents (Feng, McDonald, Zhang), arXiv, Knight First Amendment Institute | https://arxiv.org/abs/2506.12469 | 2025-06-14 | 2025-07-28 | published scheme divides by the human's oversight role (7) | lesson |
| S28 | Dated Data: tracing knowledge cutoffs in LLMs (Cheng et al.), arXiv | https://arxiv.org/abs/2403.12958 | 2024-03-19 | 2024-09-17 | effective cutoff differs from the reported one (3) | documented |
| S29 | What is Microsoft Foundry Agent Service?, Microsoft Learn | https://learn.microsoft.com/en-us/azure/foundry/agents/overview | 2026-12-11 | 2026-12-18 | memory treated as an optional built-in tool (4) | lesson |

MONITOR flags: S28 cutoff finding (scene 3) and S23 memory article (scene 6) each rest on one brief; recheck before release (open decision OD-16). S23 and S29 support scene 4 and are not spoken.
Pronunciations: GenAI is read "gen A I"; API is read "A P I"; IT is read as letters; "agentic" is read "ay-JEN-tik"; "scratchpad" is an ordinary word.

## 12. Estimated duration

Estimated runtime: 7.9 minutes at 150 words per minute (1,182 words over 8 scenes), plus intro and outro. Under the advised ten minutes; no subtopic is folded or dropped.

## 13. Key principles

- A model can describe an action, and only a tool performs it.
- An agent is a model in a loop with tools and memory that chooses its next step from what it observes.
- A tool call is a request that a controller runs, and a proposed call is a different fact from a confirmed change.
- Working state ends with the run, stored memory outlasts it, and a stored note keeps its source and date.
- One question sorts the four stages: who chooses the next action.

## 14. Connection to subsequent learning

What follows opens the loop: what happens on each pass (reasoning, calling a tool, reading the result, deciding), how a run ends, how it fails, and how to read the record of a run. Later videos use the agent definition, the tool call and the two layers of memory when they teach how to write the goal an agent receives and how to judge whether a problem needs a prompt, a fixed workflow or an agent. The four stages return as the vocabulary for that choice.
