# Video script: Segment 8

Build a first eval of an agent, read what its pass rate can and cannot show, and match the fix to the failure mode; then the module close and the landing.

Voice notes for TTS:
- Conversational pace, an expert teaching working professionals. Short sentences, no rush.
- "Eval" is read "ee-val" and "evals" is read "ee-vals". "Trace" and "harness" are plain English words.
- Numbers, amounts and percentages are read in words, "eighteen out of twenty", "five hundred dollars". Claim numbers are read as two parts, "claim two thirty-one".

Pronunciation map (applied to the spoken text only):
- Eval -> ee-val
- eval -> ee-val
- Evals -> ee-vals
- evals -> ee-vals

---

## Segment 8: Testing an Agent
*Source: `Segment8_video.html`*

### Intro (the speaker, on camera)

Hi everyone. Picture a team with an agent that approves expense claims, about to go live. Finance asks for its error rate, and all the team has is a good demo. That gap gets expensive in production. Closing it takes a small eval: twenty test claims, each with an expected output, and a pass rate we can compare after every change. When a case fails, the trace shows the root cause, so we fix the right thing. The first version fits in a spreadsheet.

### Scene 1: Testing an Agent

*From one clean demo to a measured pass rate*

Let’s start with a product review for an agent that’s close to release. The demo ran cleanly, and then someone asks for the failure rate. Nobody in the room has one. That number comes from evaluation, which means testing the agent systematically against defined success criteria. A demo shows that the agent can succeed once, on an input somebody chose. The model is non-deterministic, so the same input can produce a different run tomorrow. Evaluation gives us a pass rate, the share of test cases the agent gets right. Its limit is coverage, the share of real inputs the test represents, because production will send inputs that nobody tested. So a release decision rests on a two-part question. How do we build a first evaluation for an agent, and how far can we trust the pass rate it gives us?

### Scene 2: What this video covers

*Build the eval, question the score, fix the cause*

We can’t judge a pass rate until we know what sits behind it, so we’ll build the evaluation first and question it afterwards. First, we’ll define eval, test set and trace. Next, we’ll write success criteria that take minutes to check, and build twenty test cases before the first feature. Then we’ll look at what the pass rate leaves out, including sample size and live traffic. And finally, we’ll match the fix to the failure mode, the specific way the agent went wrong, because a mismatched fix adds cost and leaves the root cause in place.

### Scene 3: Eval, test set and trace

*Three terms that make an evaluation repeatable*

An evaluation only counts as evidence if we can repeat it, and three terms make that possible. The first is the eval, a repeatable test that scores an agent against success criteria. We run it on every change to the model, the prompt or the tools, and compare the score with a baseline, the result from the version before. The second is the test set, a fixed collection of test cases, each pairing an input with its expected output. Why fixed? Because if the cases change between versions, a higher score could mean a better agent or an easier test. The third is the trace, the saved log of one run: the request, every tool call, every result and the final decision. The score tells us that a case failed, and the trace gives us observability, a view of each step. Picture a finance team whose agent decides expense claims. Its test set is a batch of claims with known outcomes, and every run saves a trace. So there are three things to ask any agent vendor for: its test set, its baseline and the trace of a failed run.

### Scene 4: Success criteria a script can grade

*Binary, independent of the reviewer, checked in seconds*

Every score depends on the success criterion behind it, the testable statement that decides a pass. A good criterion is binary, so the answer is yes or no, and two reviewers grading independently would reach the same verdict. If they’d disagree, the pass rate partly measures the reviewer, and we can’t compare it across releases. Each check should also take seconds, so the full set takes a few minutes, because teams skip a slow eval when a release is late. And we grade the outcome, never the agent’s own claim of success. An agent can state with confidence that it’s finished when the work is wrong. For our expense claims, “handles claims well” is open to interpretation. “The decision matches the expected output” is testable, because the finance team labels each test claim in advance. Claim two oh four is a hotel, two nights for three hundred and eighty dollars, with a receipt. Policy allows two hundred a night, so the expected output is approve. Can a script act as the grader here? Yes, because it only compares two values. That keeps the eval cheap enough to run on every change.

### Scene 5: Twenty test cases before features

*A baseline first, then failures extend the coverage*

With criteria a script can grade, we build about twenty test cases, and we do it before the first feature. Why so early? Because any change to a prompt, a tool or a model can cause a regression, where something that worked stops working. Without a baseline, users may find it first. Anthropic recommends starting with twenty to fifty cases, since early changes tend to have large effects that a small set can detect. Then we run the agent, read the failures and add what we missed. Composition matters as much as size. Routine cases alone inflate the pass rate, so we add edge cases, which sit at the limits of the policy, and adversarial inputs, which try to argue the agent out of its rules. For the expense claims, that’s eight routine approvals, five outside policy, three with missing data, two above the five hundred dollar limit that sends a claim to a person, and two adversarial. We run each case three times, because the model is non-deterministic, and it passes only when all three runs are correct. That triples the inference cost of the eval, and it tests for consistency.

### Scene 6: Root cause in the trace

*Read the run in order, to the first step that failed*

When a case fails, the trace leads us to the root cause, the first step that went wrong. We read it in execution order, because an early error propagates through every step after it. We check three things: what the agent retrieved, which step it skipped, and what it decided on that evidence. Take claim two thirty-one, a taxi for sixty dollars with no receipt. Policy requires a receipt above twenty-five dollars, so the expected output is refuse, and the agent approved it. In the trace, the look-up succeeded, and its result showed the missing receipt. The policy check never ran. So the data was there, and the failure mode is a skipped verification step. That diagnosis protects the budget, because nobody spends a sprint improving data retrieval that already worked. Traces also create a liability. They can store full inputs and outputs, which here means employees’ names and what they spent. So we settle access control and data retention, meaning who can read a trace and how long we keep it, before the first run. Both are fair questions for any vendor that logs your runs.

### Scene 7: What 18 out of 20 shows

*One pass rate and its confidence interval*

Once we’ve diagnosed the failures, the pass rate needs the same scrutiny. Say the agent passed eighteen of the twenty cases. That’s ninety percent, and it’s the figure most of us would take to the release review. But twenty is a small sample size, so the estimate is wide. Its ninety-five percent confidence interval, the range of true pass rates that fits the result, runs from about seventy percent to about ninety-seven. And that assumes live claims resemble the test set. What does the interval mean at two thousand claims a month? Somewhere between about sixty wrong decisions and about six hundred, and those are two very different operating costs. Rare faults are harder still. A fault in one claim out of a hundred has less than a one in five chance of appearing in twenty random cases. So a small set earns its place by catching large regressions early, and it can’t support a precise reliability claim. When a product quotes a pass rate, ask how many cases sit behind it, and who chose them.

### Scene 8: An eval and a guardrail

*One measures before release, one enforces in production*

Since the pass rate leaves that much uncertainty, the agent needs a control in production too. That control is a guardrail, a check that runs on live work and can block an action before it executes. The eval runs before release, and measures quality on the cases we selected. The guardrail runs on every live case, including those outside our coverage, and enforces one specific rule. It says nothing about overall quality, and it has a price. It can add latency, and it’ll produce some false positives, legitimate actions that it stops and a person has to review. So do we need both? Yes, because the eval estimates the failure rate, and the guardrail limits the damage from failures the eval missed. Say a live claim arrives in a foreign currency, an edge case outside our twenty. The guardrail has to compare every amount with the five hundred dollar limit. It can’t do that here, so the claim goes to a person. An agent with a high score and no guardrails carries all of its untested risk into production, which is why we also keep monitoring live runs for new failures.

### Scene 9: Match the fix to the failure mode

*Five failure modes, each with its own remediation*

Whether the eval or production monitoring finds a failure, the root cause decides the remediation, and we’ll take five failure modes in turn. The first is missing information. If the agent never received the hotel limit, add context, because extra reasoning can’t recover a fact it doesn’t have. The second is a skipped detail, like the policy check on the taxi claim. Raise the reasoning effort, and budget for more tokens and latency. The third is an ambiguous instruction. If “approve reasonable claims” supports two readings, update the prompt. The fourth is a violated rule that must always hold. Say the agent approved claim two nineteen, a conference fee of six hundred and forty dollars that policy sends to a person. Update the harness, the code around the model, because a prompt guides behaviour and code enforces it. The fifth is an error that survives two corrections. Start a new conversation, because the failed attempts are still in the context window. Then rerun the full test set, since any fix can cause a regression. A mismatched fix costs twice: we pay for the change, and the failure stays in production.

### Scene 10: What we can do now

*A first eval, and a clear view of its limits*

So we have a first eval, and we know its limits. It rests on binary success criteria, so two reviewers reach the same verdict. Twenty test cases, with edge cases and adversarial inputs among them, give us a baseline before the first feature. When a case fails, the trace takes us to the root cause. The pass rate comes with a confidence interval, and a guardrail covers the live work that the test set never sampled. Then the failure mode decides the remediation. One practice keeps the eval honest. The next time the agent fails in production, write down that input with its expected output, and add it to the test set. That’s case twenty-one, and production has already shown that it matters.

### Scene 11: What each of us takes away

*One idea, and one use of it for each reader*

An eval turns the central idea of this module into something we can measure. An agent is a model we give a goal, tools and limits, and our job is to say what done looks like and check that it got there. If you own a business workflow, you can classify a piece of work as a task or a goal. You can also write the prompt that fits it, with the stopping condition and the hand-back trigger specified. If you’re a developer, an analyst or a data scientist, you can trace an agent loop in code, define a tool, and validate its output before the next step uses it. And if you lead the technical work, you can make three decisions: which model tier to pay for, whether the work justifies a harness, and which risks the first twenty test cases should cover.

### Scene 12: One thing to keep

*Try it on one small workflow*

Pick one small workflow this week, and write the success criteria that would tell you it was done. If that takes longer than running the workflow, you have found the part worth specifying.

### Outro: Key principles

- Binary success criteria: Two independent reviewers should reach the same verdict.
- Baseline before features: A fixed test set exposes regressions after every change.
- Root cause in the trace: The trace shows the first step that failed.
- Guardrails in production: A live check can stop failures that the eval missed.

Known: Expense-claim agent. Unknown: Any production agent.

A useful eval starts with binary success criteria, so independent reviewers reach the same verdict. A fixed test set gives us a baseline before the first feature, and exposes regressions after every change. When a case fails, the trace leads us to the root cause, and guardrails can stop what the eval missed. We applied this to an expense-claim agent, and the same method holds for any agent in production. When someone asks about reliability, we can give a pass rate, and say how far to trust it.

---
