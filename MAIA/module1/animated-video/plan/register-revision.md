# Register revision: all eight transcripts

The reviewer's note on the first draft: "Even though there are some technical terms, broadly it still has the problem of sounding like we're explaining to a five year old. Use more technical and professional terms common to the AI industry in each scene of each segment. They are quite technical folks, they have to be if they want to smartly invest in the right AI companies, but they see things from a business lens and not from a deep researcher lens."

This is a rewrite of every scene, including the intro and the outro. Swapping a few words will not meet the note.

## What to change

1. **Use the industry's terms in every scene.** The list for each segment is below. Use most of your list, where the scene calls for it, and add others the briefs support. Gloss a term once, in a clause, in the segment that owns it, then use it as normal vocabulary. Another segment may use the same term with a gloss of three to six words.
2. **Remove the childlike material.** No kitchens, notepads, drawers, keys, driving tests, desk notes, new colleagues or company cards. No "goes round again", "the story so far", "things stand", "habits", "a tiny amount tips one word", "the bill", "sorts it out". No mini-lessons on what a form, a file or a script is.
3. **Replace the cover's everyday scene** with a professional situation the audience recognises: a vendor demo, a pilot that stalls before production, an inference invoice, a product review, an incident review, a board question about reliability. One or two sentences, no invented names or figures. Then name the topic by its term and ask the question. Change the cover's `idea`, `labels` and `tagline` to match, and the summary's small anchor if it repeated the old picture.
4. **Land each content scene on a business consequence:** cost, margin, reliability, risk, scalability, time to production, or the question to ask of a product or vendor. One or two sentences that follow from the mechanism just explained. Never address the listener as an investor, and never give investment advice.
5. **Spend the saved words on substance.** Where a simple explanation took five sentences, use two, then add the mechanism, the trade-off or the failure mode. Stop before research depth.
6. **Update titles, taglines, labels and agenda items** that use the old childlike wording. Labels stay at one to four words.

## What stays

Scene count, order, kinds and the one idea of each scene. The worked example and all its numbers. Every sourced figure, date and quote, with its hedge. The segment's hand-off. The four moves, sentences averaging about fifteen words, "we" and "you", contractions, no dashes, no contrastive constructions, every banned-word list (leverage, robust and powerful still fail). Content scenes up to about 190 words, and the 12-minute cap. It must still be easy to follow by ear: at most two new terms in one sentence, and never a term nobody explains.

New factual claims need a `sources` entry from the briefs. A widely accepted definition does not. Never make a claim about what investors, buyers or the market do unless a brief supports it.

## Calibration

| First draft | Revised register |
|---|---|
| Every answer we ask for goes on a bill, and the bill has two parts. We pay for the tokens going in, which is everything the model reads, and for the tokens coming out. | Inference cost, the price of running the model, splits into input tokens and output tokens. Input covers everything in the context window. Output covers everything the model generates, reasoning tokens included, and on current Anthropic and OpenAI models it's priced at five times the input rate. |
| The model keeps nothing between messages, so each new message carries the whole conversation back with it. | The model is stateless, so the application resends the full conversation history on every call, and input cost compounds with each turn. |
| It opens the right drawer, pulls out the record, and passes back what's in it. | The runtime executes the call against the system of record and appends the result to the context. |
| Think of a notepad: the software writes down each request and each result, and clears the pad when the job ends. | Short-term memory is the state of one run: the runtime logs each tool call and result, and discards that state when the run ends. |

## Shared definitions, used the same way in all eight

- **Inference:** running a trained model to get an output.
- **Runtime** or **harness:** the code around the model. Before "A Simple Harness" owns the word harness, say runtime or application code.
- **Agent:** a model in a loop, with tools and memory, that chooses its own next step towards a goal.
- **Tool call:** a structured request the model emits; the runtime executes it. Also known as function calling.
- **Stateless:** the model keeps nothing between calls.
- **Context engineering:** deciding what goes into the context window.
- **Human in the loop:** a person approves or decides at a set point. The spoken ending is still "hand back".
- **Run, step, trace, eval, test set, guardrail:** as already defined in the segments that own them.
- Claims are spoken "two oh four", "two thirty-one", "two nineteen", "nine nine nine".

## Terms by segment

1. **How Models Behave:** inference, inference cost, input and output tokens, reasoning tokens, context window, context engineering, attention, sampling, probability distribution, temperature, non-determinism, stateless, prompt caching, latency, throughput, batching, frontier model, model tier, capability, cost per successful task, unit economics, model routing, cascade or escalation, benchmark, hallucination where it fits.
2. **What an Agent Is:** agentic, orchestration, tool calling, function calling, runtime, execution, system of record, permissions, approval gate, stateless, short-term and long-term memory, state, workflow automation, deterministic, control flow, autonomy, edge case, compounding errors, token consumption, unstructured data.
3. **The Agent Loop:** iteration, reason and act, tool call, stop reason, message history, state, context growth, API call, termination condition, step limit, token budget, runaway run, escalation, human in the loop, trace, benchmark, task success rate, silent failure, latency per step.
4. **Tools and Checkable Output:** function calling, tool definition, API, JSON Schema, required fields, data types, enum, read and write access, side effects, idempotent, least privilege, error handling, actionable error, structured output, downstream system, integration, validation, malformed output, retry policy, fallback, semantic check, ground truth, system of record.
5. **Task or Goal:** one-shot prompt, delegated work, long-running agent, autonomy, specification, underspecified, acceptance criteria, deliverable, constraints, stopping condition, hand-back trigger, escalation, exception handling, self-verification, human review, scope, over-engineering, reliability.
6. **Prompts for Agents:** system prompt, user message, instruction hierarchy, few-shot examples, in-context learning, edge case, grounding, sources of truth, acceptance criteria, stopping condition, escalation, version control, commit history, changelog, regression, rollback, regression test, prompt drift, token overhead, production.
7. **A Simple Harness:** harness, runtime, tool registry, allowlist, least privilege, blast radius, permissions, step limit, timeout, token and cost budget, runaway run, input validation, output validation, JSON Schema, policy enforcement, logging, observability, audit trail, human approval, deterministic code, total cost of ownership, maintenance burden.
8. **Testing an Agent:** eval, test set, test case, expected output, grader, pass rate, baseline, regression, trace, observability, root cause, failure mode, edge case, adversarial input, coverage, sample size, confidence interval, false positive, guardrail, production monitoring, pre-release and live, data retention, access control, remediation.
