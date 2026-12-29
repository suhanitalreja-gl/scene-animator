# Segment 3 plan: The Agent Loop

Profile: `fde`. Unit: `FDE`. Segment 3 of 9. Topic 3 of the unit's inputs. The module-level plan is ../segment-plan.md; this file is the only plan the segment's worker receives.

## 1. Learner-facing title

The Agent Loop

## 2. Learning objectives

After this video a learner can:

- Name the five moves of the agent loop (reason, act, observe, decide, repeat or stop) and say what the controller around the model supplies (outcome 3, subtopic 3.1).
- Explain how an observation re-enters the context and changes the next step, and why a search hit is a lead and an empty result is not proof of absence (outcome 3, subtopic 3.2).
- List four ways a run ends (goal met, step or budget limit, error, a need for a person) and say why the exit reason is stored with the result (outcome 3, subtopic 3.3).
- Recognise four ways a run goes wrong: repeated calls with no new observation, goal drift, an early wrong conclusion carried forward, and context filling with tool output (outcome 3, subtopic 3.4).
- Read a published trace step by step and ask which decision would change if an action had failed (outcome 3, subtopic 3.5).

This video carries outcome 3 in full. The inputs' wording is "Get a first glimpse of the agent loop: reason, call a tool, read the result, decide the next step, stop".

## 3. Conceptual scope

- Topic and subtopics taught (the inputs' wording):
  - 3. The Agent Loop
  - 3.1 The loop's anatomy: reason, act (call a tool), observe (read the result), decide, repeat or stop
  - 3.2 Reading tool results: how observations feed back into the context and steer the next step
  - 3.3 Stopping conditions: goal met, budget or step limit reached, error, or a need for human input
  - 3.4 How loops fail: infinite loops, drifting off the goal, errors compounding, context bloat
  - 3.5 Walking through a live trace: reading a real agent transcript step by step
- Out of scope for this video: what an agent, a tool call and the two kinds of memory are (taught earlier); how to write the instruction the loop receives; how to choose between a prompt, a fixed workflow and an agent; how to score a run's outputs. Each belongs to a neighbouring video by content.
- Deferred work this video must not touch: the hands-on exercises "Foundry models" and "Evaluating LLM outputs", and the Mentored Learning Session case studies (the Business Case Overview and the learner's session work). The video does not use the insurer case.
- Platform content: none: provider-neutral. The loop, its exits and its failures are taught as concepts that hold on any provider. No product, model or platform is named.
- Assumed from earlier: an agent is a model in a loop with tools and memory; a tool call is a request that a controller runs; working state lives inside the run and stored memory outlasts it; the context window is finite.

## 4. Opening business scenario

The cover states the engineering failure: an agent issues a series of tool calls, terminates, and the output does not show whether it met its goal, exhausted a limit or failed. It names the agent loop and asks what drives each step and what terminates the run. No example on the cover. Tagline: What drives each step, and what terminates the run.

The one example is the published ReAct ALFWorld run (S22, Appendix D.2.1): the task is to put a clean knife on a countertop. It arrives in scene 3, is reused in scenes 4 to 6 (with clearly conditional variants for exits and failures) and is read in order in scene 7.

## 5. Storyline

An agent run terminates and the answer does not say why. The loop explains each step: reason, act by emitting a tool call, receive an observation, decide to continue or stop, with a controller executing calls and enforcing exits. Partway through the knife search, an empty countertop sends the agent to the next one. Observations enter the context and drive the next decision, within the limits of what each one establishes. A run terminates for four reasons, and the exit reason is persisted because a limit leaves task success undetermined. Four failure modes can resemble progress. Reading the whole published run, one observation at a time, shows how to diagnose them. The close hands to writing the instruction the loop receives.

## 6. Scene-by-scene plan

| Scene | Beat | Content signal | Layout | On screen, phase by phase | Narration draws from (source id, first words of passage) | Provenance |
|---|---|---|---|---|---|---|
| 1 | experience | gap: what decides each step and when it ends | `cover` | Phase 1: an agent object followed by a chain of four filled circles joined by a dotted path, labelled "Read", "Search", "Read", "Search". Phase 2: the path ends in a gap with three faint tags, "Goal met?", "Failed?", "Limit reached?". Phase 3: one question label "Why did it stop?" replaces the tags. Title: The Agent Loop. Tagline: What drives each step, and what terminates the run. | this plan; no example | none |
| 2 | agenda | what the video does | `agenda` (3 items) | "In this video we will:" chip one "Define observation, stopping condition, trace" with the three terms as small pills in this order; chip two "Follow one run step by step"; chip three "Compare four exits and four failures". One chip appears as each is spoken. | this plan | none |
| 3 | teaching | term defined: observation; the loop's five moves | `process` | Phase 1: a ring of four nodes, "Reason", "Act", "Observe", "Decide", with "Stop" and "Repeat" branches; "Observation" at the "Observe" node. Phase 2: a "Controller" frame with tags "Runs the tool" and "Sets the exits". Phase 3: node captions from the knife run, "Find a knife", "Check countertop 1", "No knife there", "Try countertop 2". | S22, "an agent receives an observation"; S21, exit conditions; S22 Appendix D.2.1 for the run | two briefs (ChatGPT, Gemini; the run: one brief, checked against S22) |
| 4 | teaching | observations change the next step | `process` | Phase 1: a bot sends a card "Go to countertop 2" to an object labelled "Simulator"; an "Observation" card returns onto a "Context" stack. Phase 2: the card "Where is a knife?" fades and "How to clean it?" fades in. Phase 3: two small cards "Hit is a lead" and "Empty proves nothing". | S25, tool results feed the next decision; S22, observation; the closed cabinet and the knife on counter two | all three briefs |
| 5 | teaching | term defined: stopping condition; four exits; one reversal | `process` | Phase 1: the ring shrinks to the left; four arrows leave it to four labelled outcomes, "Goal met" (green), "Error" (red), "Limit reached" (yellow), "Needs a person" (navy, neutral). Phase 2: the Controller frame returns with two counters "Step count" and "Budget". Phase 3: a result card is tagged "Exit reason"; beside it a separate badge "Task passed?" carries a question mark. | S21, exit conditions set outside the model; S25, turn limits; S32, "Always bound autonomous loops"; the exit examples are illustrative | all three briefs (the reversal: one brief, ChatGPT; S32: one brief; the exits applied to the knife run and the cap: illustrative) |
| 6 | teaching | four failures on one run | `process` | One row of step circles heading for a "Goal" flag. Phase 1: two circles repeat in place, "Repeated calls". Phase 2: the row veers, "Goal drift"; circles "Closed cabinet" then "Assumed empty", with a tint carried forward, "Early wrong conclusion". Phase 3: tool output cards fill the "Context" bar, "Context filling". | S33 and S34, goal drift; S8, finite context; S35, completion declared without end-to-end checks (narration only); ChatGPT brief, "A failed search repeats" | all three briefs (the knife-run variants: illustrative) |
| 7 | teaching | term defined: trace; the published trace read in order | `excerpt` | Phase 1: a panel of ten paraphrased lines, five action lines and five observation lines, built in pairs. Phase 2: one callout per pair as the voice reaches it: "Closed, no evidence", "A lead", "Pickup confirmed", "Cleaned", "Run ends". Phase 3: a caption "Replay of a published run in a simulator, no new execution"; the panel fades to leave one question label "If it had failed?". | S22, "The cabinet 2 is closed" (Appendix D.2.1, ALFWorld household simulator); ChatGPT brief, "Read Appendix D.2.1, printed pages"; the observations are paraphrased and condensed | one brief (ChatGPT); open decision OD-20 (../open-decisions.md): the one example of this video |
| 8 | summary | recap and hand-off | `summary` (5) | Five lines, built in the order taught: "Reason, act, observe, decide, repeat", "Each observation informs the next step", "Four exits, and the reason is stored", "Four failures can resemble progress", "Read a trace one observation at a time". The cover's step chain returns small with its last step labelled "Exit reason". | this plan | none |

The companies and studies behind the claims are cited in provenance and `sources`, not in narration. ReAct is named because it is the source of the method and of the run being read.

Reversal for this video, stated in narration as changed meaning: reaching a limit says why a run stopped and says nothing about whether the task passed, so the exit reason is stored with the result.

## 7. Narration progression

- Scene 1: the failure (termination with no stated reason), the term agent loop, the question. About 100 words.
- Scene 2: why the order follows the loop; define observation, stopping condition and trace; follow one run; compare four exits with four failures. About 80 words.
- Scene 3: the four operations and the branch; observation defined; ReAct, October 2022; the controller; the operations as an explanatory model. Then the knife run: countertop one has no knife, so the agent tries the second. About 165 words.
- Scene 4: observations are appended to the context; a retrieval hit is a candidate and an empty result covers only that query or location. A closed cabinet leaves its contents unknown; the knife on countertop two shifts the question to cleaning. About 150 words.
- Scene 5: stopping condition as a predicate; four exits; limits in controller code; budget overshoot; the knife run's exits, with an illustrative cap of ten actions that would halt it before it saw a knife; a limit leaves task success undetermined, so the exit reason is persisted. About 180 words.
- Scene 6: repeated calls, goal drift, a propagated wrong inference (closed cabinet recorded as empty), context exhaustion; completion declared without end-to-end verification. No study is spoken. About 175 words.
- Scene 7: trace defined; the published run condensed and read in order; which decision would change if the action had failed. About 170 words.
- Scene 8: the principles restated, the tip (check the exit reason before reading the answer), a one-clause hand-off. About 120 words.

Terms first defined: observation (scene 3), stopping condition (scene 5), trace (scene 7). "Trace" is used before scene 7 only in the agenda that announces its definition.

## 8. Proposed visuals

- Scene 1: an agent and a chain of four reading and searching steps that ends in a gap, with three possible reasons and then one question. The gap is the question the video answers.
- Scene 2: three numbered chips; the first carries three pills in the order the terms are defined.
- Scene 3: a loop of four nodes drawn as a ring, with arrows that point the way the run moves and a branch that leaves it. A ring is the right picture because the idea is iterative; a list of stages would hide the return. The controller frame shows who supplies the exits. Reading order: nodes clockwise, the exit, the frame, then the knife-run captions in node order.
- Scene 4: a short path from model to simulator and back, with the returned card sliding onto a context stack. The question card swapping shows the change in the next step. Two small cards state what a hit and an empty result mean.
- Scene 5: the ring shrinks to make room for four exits, coloured by meaning: green for goal met (success), red for an error (stop), yellow for a limit reached (a warning: it says why the run stopped, not whether it passed), navy for a person (neutral). A limit is never red. The controller frame with counters shows where limits live. The tagged result card and the separate question badge draw the changed meaning: the exit reason and the task outcome are two facts.
- Scene 6: one row of steps heading for a goal flag, and nothing else; each failure marks the same row differently (a loop in place, a veer, a tint that carries forward, a full context bar), so the four failures the inputs name read as four shapes on one picture, built in three phases.
- Scene 7: an excerpt panel of ten short lines in action and observation pairs, with one callout per pair. The excerpt shows the real order of a published run, which a diagram would only summarise.
- Scene 8: five built lines and the stalled-run chain from the cover, now with its exit reason shown.

## 9. Animation reveal sequence

- Scene 1. Phase 1: the agent on the line about the task; the four steps one by one on the line about reading and searching. Phase 2: the path stops on the line that says the run returns; the three tags on the line about goal, limit or failure. Phase 3: the question label on the line that asks what decides each step and when the run ends.
- Scene 2. One chip per voice line, on the line that names each point. The three term pills appear one by one on the line that lists the definitions.
- Scene 3. Phase 1: the nodes appear one per line, on the lines that name reason, act, observe and decide; the branch and "Repeat" on the line about repeating or stopping; the marker circles on the line that says the loop runs round; "Observation" on the line that defines it. Phase 2 (fully fades phase 1 labels only; the ring stays as the anchor): the controller frame on the line that names the controller; its two tags on the line about execution and exits. Phase 3: the four captions one per line, on the lines that tell the knife run, after the line that introduces it.
- Scene 4. Phase 1: the action card on the line about the second countertop; the observation card returns on the line about the result; it slides onto the context stack on the line that says it re-enters the context. Phase 2: the first question fades and the second fades in on the line about the next question changing. Phase 3: the two small cards on the lines about a hit and an empty result.
- Scene 5. Phase 1: the four exit arrows one per line, on the lines that name each exit. Phase 2: the controller frame and counters on the line about limits living in the code; the overshoot line adds no object. Phase 3: the exit reason tag on the line about storing the reason; the "Task passed?" badge on the line that says a limit does not tell us whether the task passed.
- Scene 6. Phase 1: the row and the flag on the line about a run heading for its goal; the loop arrow on the line that names repeated calls. Phase 2: the veer on the line that names goal drift; "Closed cabinet" and "Assumed empty" one per line, and the tint carrying forward on the line about the conclusion being copied into later steps. Phase 3: the context bar fills on the line about tool output; the S35 sentence adds no object.
- Scene 7. Phase 1: one pair of lines per voice line pair, built as the voice reaches each action and its observation. Phase 2: one callout per pair, on the line that asks what would change. Phase 3: the replay caption on the line that says nothing executes again; the question label on the line that asks what would change.
- Scene 8. One summary line per voice line; all five light on the tip line; the chain's exit reason appears on the hand-off clause. The final picture holds for 1.5 seconds after the last line.

## 10. Worked examples

One example: the published ReAct ALFWorld run (S22, Appendix D.2.1; checked against arXiv v3 on 24 December 2026).

- Task: put a clean knife on a countertop. Actions in order: cabinets one to six and drawers one to three (a bowl, a glass bottle and a mug in cabinets one, three and four; the rest closed), countertop one (no knife), countertop two (knife), take, clean at the sink, put on countertop one. The agent writes reasoning notes between actions.
- Scene 3: countertop one has no knife, so the agent tries countertop two.
- Scene 4: a closed cabinet leaves its contents unknown; the knife on countertop two changes the open question.
- Scene 5 (conditional variants, illustrative): goal met on placing the knife; error if the simulator stops responding; a person for an ambiguous target; a cap of ten actions (illustrative) consumed by six cabinets, three drawers and countertop one.
- Scene 6 (conditional variants, illustrative): revisiting a closed cabinet; rearranging the mug; recording a closed cabinet as empty.
- Scene 7: the whole run read in order, as a replay.

## 11. Source references

| Id | Source (title, publisher) | URL | Published | Last updated | Used for (scene) | Documented, illustrative or lesson |
|---|---|---|---|---|---|---|
| S8 | Effective context engineering for AI agents, Anthropic | https://www.anthropic.com/research/effective-context-engineering-for-ai-agents | 2025-09-29 | undated | context as a finite resource (6) | lesson |
| S21 | A practical guide to building agents, OpenAI | https://openai.com/business/guides-and-resources/a-practical-guide-to-building-ai-agents/ | undated (one brief says 2026-01-15) | undated | exit conditions; the controller (3, 5) | lesson |
| S22 | ReAct: synergizing reasoning and acting in language models (Yao et al.), arXiv, ICLR 2023 | https://arxiv.org/abs/2210.03629 | 2022-10-06 | 2023-03-10 | the published ALFWorld trajectory, Appendix D.2.1 (3, 4, 7) | documented |
| S25 | How the agent loop works (Claude Agent SDK), Anthropic | https://code.claude.com/docs/en/agent-sdk/agent-loop | undated | undated | tool results feed the next decision; turn limits (4, 5) | documented |
| S32 | Agent looping, Microsoft Learn (Agent Framework) | https://learn.microsoft.com/en-us/agent-framework/agents/looping | undated | 2026-12-18 | bound autonomous loops; a budget checked after a step can be exceeded in it (5) | lesson |
| S33 | Inherited Goal Drift (Menon et al.), arXiv, ICLR 2026 workshop | https://arxiv.org/abs/2603.03258 | 2026-03-03 | undated | goal drift in a simulation (6) | documented |
| S34 | Evaluating Goal Drift in Language Model Agents (Arike et al.), arXiv | https://arxiv.org/abs/2505.02709 | 2025-05-05 | v1 | goal drift, second study (6) | documented |
| S35 | Effective harnesses for long-running agents, Anthropic | https://www.anthropic.com/research/effective-harnesses-for-long-running-agents | undated | undated | agents declaring work done without checking (6) | lesson |

MONITOR flags: none. S32 (updated 18 December 2026) and S35 (undated) each rest on one brief; re-read before narration (open decision OD-16). The ReAct trace on screen (scene 7, open decision OD-20) is a condensed paraphrase of Appendix D.2.1. It was checked against the paper itself (arXiv v3, HTML, read 24 December 2026): the task line, the objects found, the closed cabinets and drawers, the knife on counter two, the cleaning at the sink and the put-down on counter one all match. Say the drawers were visited and found closed, never searched inside.
Pronunciations: ReAct is read "ree-act"; ALFWorld is read "A L F world"; ICLR is read "I C L R"; "arXiv" is not spoken.

## 12. Estimated duration

About 7.6 minutes at 150 words per minute (about 1,140 words over 8 scenes), plus intro and outro.

## 13. Key principles

- Every pass of the loop reasons, acts, observes and decides, and a controller around the model supplies the execution and the exits.
- An observation enters the context and informs the next step, and a retrieval hit is a candidate to check.
- A run ends four ways, and the exit reason is stored with the result, because a limit says why a run stopped and says nothing about whether the task passed.
- Failures can look like progress: repeated calls, goal drift, an early wrong conclusion and a full context.
- We read a trace one observation at a time and ask which decision would change if the action had failed.

## 14. Connection to subsequent learning

What follows turns from how a loop runs to what we hand it: the instruction that sets its goal, the context it may use and the test that says it is done. The exits, the failures and the habit of reading a trace give that instruction its purpose, because each part of it answers a question this video raised: what decides the next step, when the run ends, and how we would know. Later work on judging a problem's size and on scoring outputs reuses the stored exit reason and the trace.
