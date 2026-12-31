# Video script: Segment 6

How to write a GCS prompt for an agent block by block, set its stopping condition and hand-back trigger, and manage it under version control with a reason for every change.

Voice notes for TTS:
- Conversational pace, an expert talking to working professionals. Direct sentences, no rush.
- "GCS" is said as three letters, G C S. "Claude Opus 4.6" is read "Claude Opus four point six", and "4.7" is read "four point seven". "Opus" is a plain word, OH-pus.
- Claim numbers are read the way people say them, "two oh four", "two nineteen", "two thirty-one". Dollar amounts, percentages and years are in words, "April twenty twenty-six".

Pronunciation map (applied to the spoken text only):
- GCS -> G C S
- Claude Opus 4.6 -> Claude Opus four point six

---

## Segment 6: Prompts for Agents
*Source: `Segment6_video.html`*

### Intro (the speaker, on camera)

Hi everyone. An agent can do well in a pilot, then fail in production on a case its prompt never covered. Someone patches the wording, nobody records why, and a month later a different case breaks. The fix is good specification. We set a goal, ground it in named sources, write success criteria that pass or fail, and put the prompt under version control. We'll do that for an agent that reviews expense claims, so we can test, explain and roll back every change.

### Scene 1: Prompts for Agents

*A production prompt is a specification with a history*

Picture an agent that passed its pilot and then mishandled a case in production. The team opens the prompt and finds that no rule covers the case. The wording has also changed since the pilot, and nobody can say who changed it or why. Both are failures of prompt engineering, the work of specifying what a model should do, what it may rely on, and when it should stop. In a chat, an underspecified prompt costs one poor reply, because a person reads that reply and corrects it. An agent applies the same prompt on every run, with nobody reviewing each step, so one gap becomes a repeated error. So how do we specify a prompt well enough for production, and keep control of it as it changes?

### Scene 2: What this video covers

*Specify the prompt, then manage it like code*

We’ll answer that by building one production prompt, in the order an engineer would specify it. First, we define what the model reads: the system prompt, the instruction and the example. Then we build the goal and context blocks, which set the outcome and the sources behind it. Next, we write success criteria that pass or fail, the acceptance criteria for the output. After that, we set the stopping condition and the hand-back, which is the escalation path to a person. And finally, we keep the prompt as a versioned file, so we can test, explain and roll back every change.

### Scene 3: What the model reads

*Standing policy, one request and a worked sample*

A model reads its prompt in layers, and those layers carry different authority. The system prompt is the standing text that applies to every run. The API takes it separately from the user message, which carries the current request. Vendors set an instruction hierarchy, a ranking for when the two conflict, and the system prompt outranks the user message. An instruction is a single directive, such as a rule to apply, and both layers contain them. A few-shot example is a sample input paired with the output we want. The model picks up the pattern at inference time, with no retraining, and that’s called in-context learning. Why does the layering matter commercially? Because we specify and test the stable layer once, every run reuses it, and prompt caching bills the repeated text at a lower rate. Take a finance team with two thousand expense claims a month and an agent reviewing them. Its system prompt carries the policy, including a hotel limit of two hundred dollars a night. The user message says: check claim two oh four. And an example shows one completed claim, with its decision and the policy rule behind it. So most of the specification work goes into the system prompt.

### Scene 4: Goal first, then context

*Each line removes an assumption the model would make*

For delegated goals, we give that specification a fixed structure called GCS, short for goal, context and success. The goal states the outcome that should be true at the end of the run. On its own it’s underspecified, so the model assumes the rest, and the context block replaces those assumptions. First, it names the audience, which sets the tone and the level of detail. Then it explains the situation, because a model that has the reason can generalise to an edge case no rule covers. Next, it lists the sources of truth. That’s grounding: tying the output to named data and documents, and nothing else. Last, it sets the constraints, phrased as what to do, since naming a forbidden item draws the model’s attention to it. For the expense agent, the goal is a decision on every claim in the file. The audience is the finance team, and a wrong approval costs them money. The sources of truth are the claims file and the expense policy. The constraint is to recommend a decision and leave payment to the team. What does the business get? An auditable output, because a reviewer can trace it to its source.

### Scene 5: Success criteria that pass or fail

*Two reviewers should reach the same verdict*

An agent with a goal and context can act, but it still has no definition of an acceptable result. Success criteria supply one. They’re acceptance criteria: statements that the output either meets or fails. We use the list twice. The agent checks its output before finishing, and a reviewer uses it to accept or reject the work. That holds only if two domain experts, working independently, would reach the same verdict. How do we write criteria that precise? Each one carries a single requirement, because a compound line can half pass. It describes the result and leaves the method to the agent. And a reviewer can check it in under a minute, since review time is part of what each output costs. Suppose the expense prompt asks for a review that is accurate and clear. One reviewer passes the output, another rejects it, and both have a case. Now we rewrite the line: every decision cites the policy rule behind it. Both reviewers reach the same verdict, and a script can confirm that the rule is there. Five to seven criteria are enough, most important first. When a vendor calls an agent accurate, ask for the criteria behind the word.

### Scene 6: Examples teach judgement

*Varied samples, kept only when testing supports them*

Criteria define an acceptable output, and few-shot examples show the judgement that produces one. Because in-context learning copies the pattern in the samples, the set has to cover every type of decision. A set made only of approvals will bias the agent towards approving. For the expense agent, three samples cover three decisions. Claim two oh four, a hotel at a hundred and ninety dollars a night with a receipt, is an approval. Claim two thirty-one, a sixty-dollar taxi with no receipt, is a refusal. Claim two nineteen, a conference fee of six hundred and forty dollars, is a hand-back to a person. Do examples always help? The vendors differ. Anthropic recommends three to five varied ones, while OpenAI suggests trying its reasoning models without any first. So we test both versions, and keep the examples if results improve. The trade-off is token overhead: the runtime resends the prompt at every step, so extra length adds input cost to every run. In one twenty twenty-six study of coding agents, model-written instruction files raised cost by roughly twenty percent, with no significant gain in success. At production volume, prompt length is an operating cost, and each line has to justify it.

### Scene 7: When to stop, and when to hand back

*One line ends the run, the other escalates to a person*

Even an agent with sound judgement on each claim needs a defined exit, and two lines in the goal block provide it. The stopping condition is the state in which the run is complete. Without it, an agent may stop early, or keep iterating and consuming tokens. The hand-back trigger is an escalation rule. It names the cases that go to a person, the human in the loop. Which cases qualify? Usually actions that are hard to reverse, outputs other people will see, and decisions the policy doesn’t settle. In the expense prompt, the stopping condition is a decision on every claim in the file. The hand-back trigger is any claim above five hundred dollars. So claim two nineteen, at six hundred and forty, goes to the finance team, and the run continues with the rest. Both lines return under success, so a reviewer confirms that the run ended and escalated as specified. But a prompt steers a probabilistic model, so compliance is likely and never certain. Anthropic’s own prompting guide says so plainly: “A prompt isn’t a guarantee.” So when a product promises that its agent will never do something, ask what enforces that outside the prompt.

### Scene 8: A prompt under version control

*Each version records what changed, and why*

Once a prompt is live, every edit to it is a production change. Small untracked edits add up to prompt drift: behaviour moves away from what the team tested, and nobody can say when. So we manage the prompt as code, in a text file under version control. The commit history keeps every version with its author and date, and a rollback restores any earlier one. Is that enough? Almost, because the history leaves out the reason unless somebody writes it. So each change gets a version note, a changelog entry that states the change and why we made it. The next editor then knows which failure a rule prevents before deleting it. The expense prompt went live as version one. Version two adds the five-hundred-dollar hand-back, because version one approved a fee of six hundred and forty dollars. Version three refuses any claim above twenty-five dollars with no receipt, because version two guessed at a missing one. Each version makes one change, so when results shift, we can trace the cause. And before release we rerun the same test cases. That’s a regression test, and it catches behaviour that used to work and no longer does. The payoff is faster diagnosis when an incident happens.

### Scene 9: One added line, three percent lower

*Anthropic’s own figure, from April 2026*

Adding an instruction looks like the lowest-risk edit, since everything already in the prompt stays in place. In April twenty twenty-six, Anthropic added one to Claude Code, its coding agent, to limit the length of replies. Several weeks of internal tests had shown no regression. Then a broader evaluation measured a three percent drop in quality on two models, Claude Opus four point six and four point seven. Four days after the release, the company rolled the line back. That’s Anthropic’s own figure, and newer models have since replaced both of those. So what does a single line put at risk? Potentially the whole prompt, because the model interprets each instruction alongside all the others. An added line is a new release of the agent, and it needs a regression test wider than the edge case that prompted it. Narrow tests can pass while quality falls elsewhere, and then the product ships with the regression in it. Fast rollback then depends on knowing which line changed, and the commit history answers that.

### Scene 10: What we built

*A production prompt, specified and versioned*

So the prompt is written, and it has a commit history. The standing policy sits in the system prompt, because it applies to every run. GCS gives it structure: a goal, the context that grounds it, and success criteria that pass or fail. A few varied examples carry the judgement, as long as testing justifies the token overhead. The stopping condition ends the run, and the hand-back escalates what a person should decide. And every edit ships as a version, with its reason and a regression test. The next time you change a production prompt, write the reason into the commit while you still remember it. A prompt can only ask, though. A rule that must always hold needs enforcement in the code around the model, and that code is the harness.

### Outro: Key principles

- Goal, then context: State the outcome, then ground the agent in named sources.
- Pass or fail criteria: Two reviewers reach the same verdict on every success criterion.
- A stop and a hand-back: The prompt says when a run ends and which cases escalate.
- Version every change: Each version has a reason and passes a regression test.

Known: Expense-claim agent. Unknown: Any delegated workflow.

A production prompt starts with the goal and the context behind it, so the agent works from named sources of truth. Success criteria pass or fail, so two reviewers reach one verdict. The stopping condition ends the run, and the hand-back escalates. Every edit becomes a version, with a reason and a regression test. We built that for one expense-claim agent, and the same structure holds for any delegated workflow. When behaviour shifts, we can trace the change and roll it back.

---
