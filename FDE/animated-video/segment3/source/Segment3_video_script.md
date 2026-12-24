# Video script: Segment 3

What decides each step of an agent run, how the result of one step shapes the next, the four ways a run ends and the four ways it goes wrong, and how to read a published trace.

Voice notes for TTS:
- Measured pace, a practitioner briefing peers. Direct and formal; slow slightly through the trace.
- "ReAct" is read "ree-act", one word with the stress on "act". "ALFWorld" is read "A L F world". "Forward Deployed Engineer" is said in full; "FDE" is not used.
- Dates in spoken form ("October twenty twenty-two", "March twenty twenty-six"). Numbers in words.

Pronunciation map (applied to the spoken text only):
- ReAct -> ree-act
- ALFWorld -> A L F world
- we read the trace -> we reed the trace

---

## Segment 3: The Agent Loop
*Source: `Segment3_video.html`*

### Intro (the built-in voice)

Hi everyone. An agent run can stop for several reasons, and the final answer rarely states which one applied. It may have met its goal, exhausted a step limit, hit an error or paused for a person. Ship that answer unchecked, and a partial result reaches the client as finished work. Reading the agent loop addresses this. We trace how each observation drives the next action and when a run terminates, using a published household-simulator run.

### Scene 1: The Agent Loop

*What drives each step, and what terminates the run*

An agent can issue a series of tool calls and then terminate, leaving no clear account of why. It reads a file, runs a search, reads another file, searches again and returns. The output alone does not show whether it met its goal, exhausted a limit or failed. The control structure behind this behaviour is the agent loop, in which model inference and tool execution alternate until a termination condition holds. Each pass determines the next action, and separate logic determines when the passes end. We can specify both and inspect both afterwards. So what drives each step, and what terminates the run?

### Scene 2: What this video covers

*Three terms, one run, then exits and failures*

Answering that requires a precise vocabulary for what happens inside a run, so we build it in the order the loop uses it. We define three terms, observation, stopping condition and trace, each at the point where the argument first needs it. We then follow a single run and examine how each result shapes the next action. Finally, we compare the four ways a run can terminate with the four ways it can fail, because their outputs can look alike.

### Scene 3: Four moves on every pass

*Reason, act, observe, decide, then repeat or stop*

Each pass through the loop performs four operations, and the fourth ends in a branch. The model first reasons about what it needs next. It then acts by emitting a tool call. Next, it receives an observation, the result that the action returns, such as file contents, search hits or an error. Finally, it decides whether to continue or stop. ReAct, a method published in October twenty twenty-two, interleaves reasoning and action in this pattern. The model only requests a call. A controller, the surrounding application code, executes it, returns the result and enforces the conditions that end the run. The four operations are an explanatory model, and some runs complete without any tool call. Consider one published ReAct run in the ALFWorld household simulator, where the task is to put a clean knife on a countertop. Partway through the search, the agent reasons that a knife may be on a countertop and moves to the first one. It observes no knife there, so it decides to try the second.

### Scene 4: What comes back steers the next step

*Each observation re-enters the context*

The decision to try another location illustrates the property that makes iteration useful. The controller appends each observation to the context, the input the model reads on its next pass. The next decision therefore rests on information that was unavailable when the run began. How much weight an observation can bear depends on what it establishes. A retrieval hit is a candidate, and the passage needs reading before anything rests on it. An empty result shows only that this particular query or location returned nothing. In the knife run, an early observation reports a closed cabinet. That leaves its contents unknown, because the agent never opens it. Later, the second countertop returns a knife. That observation enters the context, and the open question shifts from where a knife is to how to clean it. A reliable agent updates its plan on what the observation establishes, and no further.

### Scene 5: Four ways a run ends

*A limit says why a run stopped, and nothing more*

Explicit rules govern whether a run continues or ends. A stopping condition is a predicate that terminates the run. We distinguish four. The goal is met. The run exhausts a step limit or budget. An unrecoverable error occurs. Or a decision requires a person. Limits belong in the controller code, outside the model's judgement. A stuck model cannot be relied on to terminate itself. A budget checked only between steps can still be overshot within a step. In the knife run, placing the cleaned knife meets the goal. A simulator that stops responding is an error. A request with an ambiguous target would call for a person. Now suppose we cap the run at ten actions, an illustrative figure. Six cabinets, three drawers and one countertop consume all ten, and the run halts before it sees a knife. The exit reason records that the limit fired, and leaves task success undetermined. We therefore persist the exit reason with the result. For a Forward Deployed Engineer, that field keeps a partial result from reaching the client as a finished one.

### Scene 6: Failures that look like progress

*Four failure modes on one run toward its goal*

A run can also fail while every step appears productive, and four failure modes recur. The first is the repeated call: the agent reissues an action, gains no new information and makes no progress. Returning again and again to the same closed cabinet would be one. The second is goal drift, a gradual departure from the original objective, whose extent varies with model and prompt. Here, the agent might start rearranging the mug it found while searching. The third is an early wrong inference that propagates, so errors compound. Suppose the agent records a closed cabinet as empty. Later passes treat that as fact, exclude the location and may report that no knife exists. The remedy is to return to the original observation before acting on the summary. The fourth is context exhaustion from accumulated tool output. The context window is finite, so verbose results displace details the model still needs. An agent may also declare a task complete without verifying it end to end. Activity alone is therefore no evidence of progress.

### Scene 7: Reading a published trace

*One observation at a time, asking what would change*

We can diagnose any of these failures after the fact, provided the run leaves a trace. A trace is the ordered log of a run, recording each action and the observation it returned. Here is the whole knife run, replayed from the trace published with ReAct. Between actions, the agent writes short reasoning notes, which expose the reasoning step. It visits six cabinets and three drawers. One cabinet holds a bowl, another a glass bottle and another a mug. It finds the remaining three cabinets and all three drawers closed, and leaves them unopened. The first countertop has no knife. The second has one, so the agent takes it, and the simulator confirms the pickup. It cleans the knife at the sink, and the simulator confirms that too. Finally, it places the knife on the first countertop, which satisfies the task. At each observation, we ask which subsequent decision would change if the action had failed. The same question applies to every step of any agent run.

### Scene 8: What governs a run

*Every step is explainable, and the exit reason persists*

An agent run is a controlled iteration, and we can account for its behaviour step by step. Every pass reasons, acts, observes and decides, while the controller executes tools and enforces the exits. Each observation joins the context, which is how finding a knife redirected the search toward cleaning it. A run terminates for one of four reasons, and we persist that reason, since a limit leaves success undetermined. Failures can resemble progress, and a trace lets us isolate them one observation at a time. In practice, check the exit reason of a stopped run before reading its answer. Every pass also works from the instruction the loop receives, which is where writing that instruction well comes in.

### Outro: Key principles

- Four moves each pass: Each pass reasons, acts, observes and decides; the controller runs tools.
- Observations inform: Each result enters the context and informs the next decision.
- Persist the exit reason: A limit explains the stop and leaves task success undetermined.
- Read the trace: Ask which decision would change if an action had failed.

Known: The knife run. Unknown: Any agent run.

The agent loop performs four operations on every pass, reasoning, acting, observing and deciding. Each observation enters the context and informs the next decision. When a run terminates, we persist the exit reason with its result, because a limit leaves task success undetermined. And we read the trace one observation at a time. We developed these principles on a simulated knife task, and they apply to any agent run. For any stopped run, we can now establish why it ended.

---
