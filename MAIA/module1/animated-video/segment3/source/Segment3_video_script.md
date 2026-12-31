# Video script: Segment 3

One run of the agent loop as a mechanism and in code, what each step costs, how a run terminates, and why a completed run may still be a silent failure.

Voice notes for TTS:
- Conversational pace, an expert teaching working professionals. Short sentences, no rush.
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

Hi everyone. Say an agent in production marks every expense claim as complete, and some of those decisions are wrong. Nothing raised an error, so finance finds the problem before engineering does. That's an expensive way to learn how an agent works. The mechanism behind those decisions is the agent loop, and it's about a dozen lines of code. We'll trace one hotel claim through it, call by call, and look at what each step costs and how a run terminates.

### Scene 1: The Agent Loop

*Reason, act, read the result, iterate*

Let’s start with an incident review for an agent in production. The agent returned a wrong answer, nothing raised an error, and the team has to work out which decision caused it. To do that, they have to read the agent loop, the cycle in which a model reasons, calls a tool, and uses the result to choose its next action. Every agent runs on some version of that cycle, whatever the product around it looks like. It also drives the economics, because each iteration adds latency and inference cost. The implementation is small. A working version fits in about a dozen lines of code, and you can follow the control flow without writing software yourself. The harder part is termination, which is how a run comes to a stop. So what happens in each iteration, and when the agent stops, how do we know the work is correct?

### Scene 2: What this video covers

*The mechanism, the code, and one traced run*

To answer that, we’ll take the loop apart first and then watch it execute. We’ll start by defining step and run, because every measure of cost, latency and success belongs to one or the other. Next we’ll follow the five moves of the loop, from reasoning through to termination. Then we’ll read the implementation in Python, where each move maps to a few lines. After that, we’ll trace one expense claim, claim two oh four, through a complete run. And finally we’ll compare the ways a run ends, because each ending needs a different response from the team that owns the agent.

### Scene 3: A step and a run

*One iteration, and the complete execution*

Agent performance is measured at two levels, and mixing them up produces bad cost estimates. A step is one iteration of the loop. The application makes one API call to the model, the model replies, and the runtime, the code around the model, executes any tool the reply asks for. A run is the complete execution, from the incoming request to the point where the loop terminates. Why keep them separate? Because they carry different metrics. Latency and token consumption build up per step, since every step is another inference call. Task success rate, the share of runs that reach a correct result, belongs to the whole run. That matters commercially. Take two agents on the same model with the same success rate. If one needs twice as many steps, it will be slower and will usually cost more per task. So when a vendor quotes a success rate, ask for the average steps per run as well. A run is a sequence of steps, and every step belongs to the same repeating pattern.

### Scene 4: Five moves of the loop

*The model decides, and the runtime executes*

That pattern has five moves, often shortened to reason and act, and it holds across vendors. The first move is to reason. The model reads the message history, the full log of requests, replies and tool results, and works out what information is missing. The model is stateless, meaning it keeps nothing between calls, so that history is the only state it has. The second move is a tool call, and people often misread it. The model emits a structured request that names a tool and its arguments, and the runtime executes it. Why does that separation matter? Because it gives your own code a control point, where it can check, log or refuse a request before anything happens. Third, the model reads the result, which the runtime has appended to the history. Fourth, it decides whether it has enough to finish. If information is still missing, the loop iterates. If nothing is missing, the model makes the fifth move and stops with a final answer. So the model makes the decisions and the runtime carries them out.

### Scene 5: The loop in code

*State, API call, termination, execution, cap*

In code, those five moves come to twelve lines of Python, and each group of lines has one responsibility. The first is state, a message history that starts with only the request. Next comes the API call, which sends the model that history and the definitions of the tools it may call. Reading, reasoning and deciding all happen in that one call. Then the code tests its termination condition. Every reply carries a stop reason, a field that says why the model stopped generating. If the stop reason is a tool call, the loop continues, and any other value ends it. That’s how Anthropic’s API signals it, while with OpenAI’s the code checks the reply for a function call, another name for a tool call. After that, the runtime executes the tool and appends the request and the result to the history. Skip that, and the next call has no knowledge of the result. The last piece is a cap on iterations, set to ten, and we’ll come back to it. So what does that mean commercially? The loop itself is cheap to build, and most of the engineering effort tends to sit in the tools, limits and checks around it.

### Scene 6: One claim, three steps

*A trace shows each decision and its cost*

Reading the code shows us the design, and a trace shows us the behaviour. A trace is the saved log of a run, with every model decision, tool call and result in order. Each decision depends on the state at that step, so the trace shows where an error entered. Picture a finance team whose agent checks expense claims against a policy. It has two read-only tools, and the request is to assess claim two oh four. In step one, the history holds only a claim number, so the model calls get claim. The result is a hotel, two nights, three hundred and eighty dollars, receipt attached. In step two, it still lacks the limit, so it calls check policy. Hotels are allowed up to two hundred dollars a night, and this claim works out at a hundred and ninety. In step three, nothing is missing, so the model requests no tool and returns its decision: approve. That’s three inference calls for one claim, each reading a longer history than the last. Multiply that by claims volume, and we have a cost driver. So a trace explains the decision and also what it cost to reach.

### Scene 7: Three endings the agent chooses

*Done, give up, or hand back to a person*

Claim two oh four ended in a decision, and that’s one of three endings an agent can choose for itself. The first is done. The agent has met the request, so further calls would only add cost. Two oh four ended that way, and a refusal would count as done too, because the claim has its decision. The second is give up. The agent can’t complete the task with the tools and data available, so it stops and says what’s missing. Claim nine nine nine isn’t in the file, so the correct output is that no such claim exists. The third is hand back, an escalation to a human in the loop, a person who owns the decision. The policy escalates any claim above five hundred dollars, so claim two nineteen, a conference fee of six hundred and forty, goes to the finance team. Who sets that threshold? The business does, and it trades review cost against risk. To the loop, all three endings look identical, because each is a reply with no tool call. So the agent has to state which one it reached, or an escalation gets counted as a success.

### Scene 8: The stop from outside

*The runtime terminates what the model won’t*

All of those endings depend on the model choosing to stop, and sometimes it keeps iterating. A step limit is the maximum number of iterations the runtime allows before it terminates the run, and that’s the cap of ten in the code. A time limit and a token budget work the same way. Why impose them? Because context grows with every step. The runtime resends the full history on each call, so a runaway run, one that never terminates by itself, keeps adding cost. Anthropic saw an early version of its research agent search endlessly for sources that didn’t exist. A run that hits the limit returns incomplete work, so the runtime has to flag it. When we set the number, the final answer counts as a step too. Claim two oh four took three steps, so a limit of two would have ended it just before the decision. Anthropic’s agent toolkit sets no step limit unless you ask for one, while OpenAI’s stops at ten. So ask what limit an agent runs under, and what happens when it gets there.

### Scene 9: Completion and success differ

*Most failed runs terminated normally*

We’ve been treating the step limit as the failure and done as the success. APEX-Agents, a benchmark from February twenty twenty-six, complicates that. Mercor, the company behind it, gave agents professional tasks in banking, consulting and law, with up to two hundred and fifty steps each. Across the models tested, at most about thirty percent of runs hit the limit. But between forty and sixty-two percent of runs scored zero. So for most of those models, the usual failure was a run that terminated normally, with a wrong answer. That’s a silent failure, one that raises no error and returns something that looks complete. Those models have since been replaced, so expect the figures to change. The mechanism stays, because done records the model’s own judgement that it has finished. So a completion rate tells you how often runs end, and a task success rate tells you how often they’re right. When someone quotes the first, ask for the second.

### Scene 10: What we established

*Five points, in the order we met them*

Put the whole run back together and it’s short. A step is one iteration, a run is the complete execution, and latency and cost build up with every step. The model decides, the runtime executes, and each result joins the message history. The agent can end a run in three ways: done, give up, or hand back to a person. Limits on steps, time and tokens contain the runs that wouldn’t terminate by themselves. And termination is a separate fact from task success. So before you rely on an agent’s output, open the trace, read the last step, and check what evidence the answer rests on. Often that evidence came back from a tool, and a run is only as good as what its tools send back.

### Outro: Key principles

- Every step has a cost: Each iteration is another inference call on a longer history.
- The runtime executes: The model requests a tool call, and the runtime carries it out.
- Cap every run: A step limit and a token budget contain a runaway run.
- Check task success: A run can terminate normally and still return a wrong answer.

Known: One hotel claim. Unknown: Any agent's trace.

An agent iterates, and every step is another inference call on a longer message history. The model requests a tool call, and the runtime executes it. A step limit and a token budget contain a runaway run. And because a run can terminate normally with a wrong answer, we measure task success separately. We traced one hotel claim from request to decision, and any agent's trace reads the same way. We can now say why a run stopped, and what it cost.

---
