# Video script: Segment 3

One run of the agent loop as a mechanism and in code, what each step costs, how a run terminates, and why a completed run may still be a silent failure.

Voice notes for TTS:
- Measured pace, a practitioner briefing peers. Direct and formal.
- "stop_reason" is read "stop reason" and "max_steps" is read "max steps". "get_claim" is read "get claim" and "check_policy" is read "check policy".
- "APEX-Agents" is read "apex agents". "Mercor" is read "MER-core".
- Claim numbers are said digit by digit, "two oh four", "nine nine nine", "two nineteen". Money, percentages and dates are in words, "February twenty twenty-six".

Pronunciation map (applied to the spoken text only):
- stop_reason -> stop reason
- max_steps -> max steps
- APEX-Agents -> apex agents

---

## Segment 3: The Agent Loop
*Source: `Segment3_video.html`*

### Intro (the speaker, on camera)

Hi everyone. An agent in production marks every expense claim as complete, and some of those decisions are wrong. Nothing raised an error, so finance finds the problem before engineering does. That is an expensive way to learn how an agent works. The mechanism behind those decisions is the agent loop, and it is about a dozen lines of code. We trace one hotel claim through it, call by call, and examine what each step costs and how a run terminates.

### Scene 1: The Agent Loop

*Reason, act, read the result, iterate*

An agent in production returned a wrong answer, nothing raised an error, and the incident review has to establish which decision caused it. That requires reading the agent loop, the cycle in which a model reasons, calls a tool, and uses the result to choose its next action. Every agent runs on some version of that cycle, whatever the product around it looks like. The loop also drives the economics, because each iteration adds latency and inference cost. The implementation is small: a working version fits in about a dozen lines of code, and you can follow its control flow without writing software. Termination, how a run comes to a stop, is the harder part. What happens in each iteration, and when the agent stops, how do we know the work is correct?

### Scene 2: What this video covers

*The mechanism, the code, and one traced run*

To answer that, we take the loop apart first and then follow it as it executes. We start by defining step and run, because every measure of cost, latency and success belongs to one or the other. Next, we follow the five moves of the loop, from reasoning through to termination. We then read the implementation in Python, where each move maps to a few lines. After that, we trace one expense claim, claim two oh four, through a complete run. Finally, we compare the ways a run ends, because each ending needs a different response from the team that owns the agent.

### Scene 3: A step and a run

*One iteration, and the complete execution*

We measure agent performance at two levels, and confusing them produces bad cost estimates. A step is one iteration of the loop. The application makes one API call to the model, the model replies, and the runtime, the code around the model, executes any tool the reply asks for. A run is the complete execution, from the incoming request to the point where the loop terminates. We keep them separate because they carry different metrics. Latency and token consumption accumulate per step, since every step is another inference call. Task success rate, the share of runs that reach a correct result, belongs to the whole run. The distinction matters commercially. Take two agents on the same model with the same success rate. If one needs twice as many steps, it will be slower and will usually cost more per task. When a vendor quotes a success rate, ask for the average steps per run as well. A run is a sequence of steps, and every step belongs to the same repeating pattern.

### Scene 4: Five moves of the loop

*The model decides, and the runtime executes*

That pattern gives us five moves, often shortened to reason and act, and it holds across vendors. The first move is to reason. The model reads the message history, the full log of requests, replies and tool results, and works out what information is missing. The model is stateless, so that history is the only state it has. The second move is a tool call, which is often misread. The model emits a structured request that names a tool and its arguments, and the runtime executes it. That separation gives your own code a control point, where it can check, log or refuse a request before anything happens. Third, the model reads the result, which the runtime has appended to the history. Fourth, it decides whether it has enough to finish. If information is still missing, the loop iterates. If nothing is missing, the model makes the fifth move and stops with a final answer. The model makes the decisions, and the runtime carries them out.

### Scene 5: The loop in code

*State, API call, termination, execution, cap*

In code, those five moves come to twelve lines of Python, and each group of lines has one responsibility. The first is state, a message history that starts with only the request. Next comes the API call, which sends the model that history and the definitions of the tools it may call. Reading, reasoning and deciding all happen in that one call. Then the code tests its termination condition. Every reply carries a stop reason, a field that says why the model stopped generating. If the stop reason is a tool call, the loop continues, and any other value ends it. Anthropic’s API signals it that way, while with OpenAI’s the code checks the reply for a function call, another name for a tool call. After that, the runtime executes the tool and appends the request and the result to the history. Without that step, the next call has no knowledge of the result. The last piece is a cap on iterations, set to ten, which contains a run that would otherwise continue. The loop itself is cheap to build, and most of the engineering effort tends to sit in the tools, limits and checks around it.

### Scene 6: One claim, three steps

*A trace shows each decision and its cost*

The code shows us the design of the loop, and a trace shows us its behavior. A trace is the saved log of a run, with every model decision, tool call and result in order. Each decision depends on the state at that step, so the trace shows where an error entered. Consider a finance team whose agent checks expense claims against a policy. It has two read-only tools, and the request is to assess claim two oh four. In step one, the history holds only a claim number, so the model calls get claim. The result is a hotel, two nights, three hundred and eighty dollars, receipt attached. In step two, it still lacks the limit, so it calls check policy. Hotels are allowed up to two hundred dollars a night, and this claim works out at a hundred and ninety. In step three, nothing is missing, so the model requests no tool and returns its decision: approve. One claim took three inference calls, each reading a longer history than the last, and claims volume multiplies that cost. The trace therefore explains the decision and also what it cost to reach.

### Scene 7: Three endings the agent chooses

*Done, give up, or hand back to a person*

A decision is one of three endings an agent can choose for itself, and claim two oh four reached it. The first ending is done. The agent has met the request, so further calls would only add cost. A refusal counts as done too, because the claim has its decision. The second is give up. The agent cannot complete the task with the tools and data available, so it stops and says what is missing. Claim nine nine nine is not in the file, so the correct output is that no such claim exists. The third is hand back, an escalation to a person who owns the decision. The policy escalates any claim above five hundred dollars, so claim two nineteen, a conference fee of six hundred and forty, goes to the finance team. The business sets that threshold, and it trades review cost against risk. To the loop, all three endings look identical, because each is a reply with no tool call. The agent therefore has to state which one it reached, or we count an escalation as a success.

### Scene 8: The stop from outside

*The runtime terminates what the model won’t*

All of those endings depend on the model choosing to stop, and sometimes it keeps iterating. A step limit is the maximum number of iterations the runtime allows before it terminates the run, and it is the cap of ten in the code. A time limit and a token budget work the same way. We impose them because context grows with every step. The runtime resends the full history on each call, so a runaway run, one that never terminates by itself, keeps adding cost. Anthropic saw an early version of its research agent search endlessly for sources that did not exist. A run that hits the limit returns incomplete work, so the runtime has to flag it. When we set the number, the final answer counts as a step too. Claim two oh four took three steps, so a limit of two would have ended it just before the decision. Defaults differ: Anthropic’s agent toolkit sets no step limit unless you ask for one, while OpenAI’s stops at ten. Ask what limit an agent runs under, and what happens when it gets there.

### Scene 9: Completion and success differ

*Most failed runs terminated normally*

So far, the step limit has stood for failure and done has stood for success, and measured results complicate that reading. APEX-Agents is a benchmark from February twenty twenty-six. Mercor, the company behind it, gave agents professional tasks in banking, consulting and law, with up to two hundred and fifty steps each. Across the models tested, at most about thirty percent of runs hit the limit, but between forty and sixty-two percent of runs scored zero. For most of those models, the usual failure was a run that terminated normally, with a wrong answer. That is a silent failure, one that raises no error and returns something that looks complete. Newer models have since replaced the ones tested, so expect the figures to change. The mechanism remains, because done records only the model’s own judgment that it has finished. A completion rate tells you how often runs end, and a task success rate tells you how often they are right. When someone quotes the first, ask for the second.

### Scene 10: What we established

*Five points, in the order we met them*

A complete run is short enough to state in full. A step is one iteration, a run is the complete execution, and latency and cost accumulate with every step. The model decides, the runtime executes, and each result joins the message history. The agent can end a run in three ways: done, give up, or hand back to a person. Limits on steps, time and tokens contain the runs that would not terminate by themselves. Termination is a separate fact from task success. Before you rely on an agent’s output, open the trace, read the last step, and check what evidence the answer rests on. Often that evidence came back from a tool, and a run is only as good as what its tools send back.

### Outro: Key principles

- Every step has a cost: Each iteration is another inference call on a longer history.
- The runtime executes: The model requests a tool call, and the runtime carries it out.
- Cap every run: A step limit and a token budget contain a runaway run.
- Check task success: A run can terminate normally and still return a wrong answer.

Known: One hotel claim. Unknown: Any agent's trace.

An agent iterates, and every step is another inference call on a longer message history. The model requests a tool call, and the runtime executes it. A step limit and a token budget contain a runaway run. And because a run can terminate normally with a wrong answer, we measure task success separately. We traced one hotel claim from request to decision, and any agent's trace reads the same way. We can now say why a run stopped, and what it cost.

---
