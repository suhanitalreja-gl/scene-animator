# Video script: Segment 6

How to write a GCS prompt for an agent block by block, set its stopping condition and hand-back trigger, and manage it under version control with a reason for every change.

Voice notes for TTS:
- Measured pace, a practitioner briefing peers. Direct and formal.
- "GCS" is said as three letters, G C S. "Claude Opus 4.6" is read "Claude Opus four point six", and "4.7" is read "four point seven". "Opus" is a plain word, OH-pus.
- Application numbers are read as plain numbers, "forty-two", "fifty-seven", "sixty-three". Dollar amounts, percentages and years are in words, "April twenty twenty-six".

Pronunciation map (applied to the spoken text only):
- GCS -> G C S
- Claude Opus 4.6 -> Claude Opus four point six

---

## Segment 6: Prompts for Agents
*Source: `Segment6_video.html`*

### Intro (the speaker, on camera)

Hi everyone. An agent can perform well in a pilot, then fail in production on a case its prompt never covered. Someone patches the wording, nobody records why, and a month later a different case breaks. The remedy is a precise specification under version control. We set a goal, ground it in named sources, and write success criteria that pass or fail. We do that for an agent that reviews supplier applications, so we can test, explain and roll back every change.

### Scene 1: Prompts for Agents

*A production prompt is a specification with a history*

An agent passes its pilot, then mishandles a case in production, and the team finds that no rule in the prompt covers it. The wording has also changed since the pilot, and nobody can say who changed it or why. Both are failures of prompt engineering, the work of specifying what a model should do, what it may rely on, and when it should stop. In a chat, an underspecified prompt costs one poor reply, because a person reads that reply and corrects it. An agent applies the same prompt on every run, with nobody reviewing each step, so one gap becomes a repeated error. How do we specify a prompt well enough for production, and keep control of it as it changes?

### Scene 2: What this video covers

*Specify the prompt, then manage it like code*

We answer that by building one production prompt, in the order an engineer would specify it. First, we define what the model reads: the system prompt, the instruction and the example. Then we build the goal and context blocks, which set the outcome and the sources behind it. Next, we write success criteria that pass or fail, the acceptance criteria for the output. After that, we set the stopping condition and the hand-back, which is the escalation path to a person. Finally, we keep the prompt as a versioned file, so we can test, explain and roll back every change.

### Scene 3: What the model reads

*Standing policy, one request and a worked sample*

A model reads its prompt in layers, and those layers carry different authority. The system prompt is the standing text that applies to every run. The API takes it separately from the user message, which carries the current request. Vendors set an instruction hierarchy, a ranking for when the two conflict, and the system prompt outranks the user message. An instruction is a single directive, such as a rule to apply, and both layers contain them. A few-shot example is a sample input paired with the output we want. The model picks up the pattern at inference time, with no retraining, which is in-context learning. The layering matters commercially, because we specify and test the stable layer once, every run reuses it, and prompt caching bills the repeated text at a lower rate. Take a procurement team with three hundred supplier applications a month and an agent reviewing them. Its system prompt carries the supplier policy, which requires a valid insurance certificate. The user message says: check application forty-two. An example shows one completed application, with its decision and the policy rule behind it. Most of the specification work therefore goes into the system prompt.

### Scene 4: Goal first, then context

*Each line removes an assumption the model would make*

For delegated goals, we give that specification a fixed structure called GCS, which stands for goal, context and success. The goal states the outcome that should be true at the end of the run. On its own it is underspecified, so the model assumes the rest, and the context block replaces those assumptions. First, it names the audience, which sets the tone and the level of detail. Then it explains the situation, because a model that has the reason can generalize to an edge case no rule covers. Next, it lists the sources of truth. That is grounding: tying the output to named data and documents, and nothing else. Last, it sets the constraints, phrased as what to do, since naming a forbidden item draws the model’s attention to it. For the supplier review agent, the goal is a decision on every application in the file. The audience is the procurement team, and a wrong approval puts an uninsured supplier under contract. The sources of truth are the applications file and the supplier policy. The constraint is to recommend a decision and leave the contract to the team. The business gains an auditable output, because a reviewer can trace each decision to its source.

### Scene 5: Success criteria that pass or fail

*Two reviewers should reach the same verdict*

An agent with a goal and context can act, but it still has no definition of an acceptable result. Success criteria supply one: they are statements that the output either meets or fails. We use the list twice. The agent checks its output before finishing, and a reviewer uses it to accept or reject the work. That holds only if two domain experts, working independently, would reach the same verdict. Three properties make a criterion that precise. It carries a single requirement, because a compound line can half pass. It describes the result and leaves the method to the agent. A reviewer can check it in under a minute, since review time is part of what each output costs. Suppose the supplier review prompt asks for a review that is accurate and clear. One reviewer passes the output, another rejects it, and both have a case. We rewrite the line: every decision cites the policy rule behind it. Both reviewers now reach the same verdict, and a script can confirm that the rule is there. Five to seven criteria are enough, most important first. When a vendor calls an agent accurate, ask for the criteria behind the word.

### Scene 6: Examples teach judgment

*Varied samples, kept only when testing supports them*

Criteria define an acceptable output, and few-shot examples show the judgment that produces one. Because in-context learning copies the pattern in the samples, the set has to cover every type of decision. A set made only of approvals will bias the agent toward approving. Examples do not always help, and vendor guidance differs. Anthropic recommends three to five varied ones, while OpenAI suggests trying its reasoning models without any first. We therefore test both versions, and keep the examples if results improve. The tradeoff is token overhead: the runtime resends the prompt at every step, so extra length adds input cost to every run. In one twenty twenty-six study of coding agents, model-written instruction files raised cost by roughly twenty percent, with no significant gain in success. For the supplier review agent, three samples cover three decisions. Application forty-two, an office supplier with a valid certificate and a small contract, is an approval. Application fifty-seven, a cleaning company with no insurance certificate, is a refusal. Application sixty-three, a software supplier with an eighty-thousand-dollar contract, is a hand-back to a person. At production volume, prompt length is an operating cost, and each line has to justify it.

### Scene 7: When to stop, and when to hand back

*One line ends the run, the other escalates to a person*

Even an agent with sound judgment on each application needs a defined exit, and two lines in the goal block provide it. The stopping condition is the state in which the run is complete. Without it, an agent may stop early, or keep iterating and consuming tokens. The hand-back trigger is an escalation rule, and it names the cases that go to a person, the human in the loop. Those are usually actions that are hard to reverse, outputs other people will see, and decisions the policy does not settle. In the supplier review prompt, the stopping condition is a decision on every application in the file. The hand-back trigger is any contract above fifty thousand dollars. Application sixty-three, at eighty thousand, goes to the procurement team, and the run continues with the rest. Both lines return under success, so a reviewer confirms that the run ended and escalated as specified. A prompt steers a probabilistic model, however, so compliance is likely and never certain. When a product promises that its agent will never do something, ask what enforces that outside the prompt.

### Scene 8: A prompt under version control

*Each version records what changed, and why*

Once a prompt is live, every edit to it is a production change. Small untracked edits add up to prompt drift: behavior moves away from what the team tested, and nobody can say when. We therefore manage the prompt as code, in a text file under version control. The commit history keeps every version with its author and date, and a rollback restores any earlier one. The history leaves out the reason unless somebody writes it, so each change gets a version note, which states the change and why we made it. The next editor then knows which failure a rule prevents before deleting it. Each version makes one change, so when results shift, we can trace the cause. Before release we rerun the same test cases, as a regression test. The supplier review prompt went live as version one. Version two adds the fifty-thousand-dollar hand-back, because version one approved a contract of eighty thousand dollars. Version three refuses any application with no insurance certificate, because version two assumed that a missing one was valid. When an incident happens, that history makes the diagnosis faster.

### Scene 9: One added line, three percent lower

*Anthropic’s own figure, from April 2026*

Adding an instruction looks like the lowest-risk edit, since everything already in the prompt stays in place. It puts the whole prompt at risk, because the model interprets each instruction alongside all the others. In April twenty twenty-six, Anthropic added one line to Claude Code, its coding agent, to limit the length of replies. Several weeks of internal tests had shown no regression. Then a broader evaluation measured a three percent drop in quality on two models, Claude Opus four point six and four point seven. Four days after the release, the company rolled the line back. That is Anthropic’s own figure, and newer models have since replaced both of those. An added line is a new release of the agent, and it needs a regression test wider than the edge case that prompted it. Narrow tests can pass while quality falls elsewhere, and then the product ships with the regression in it. Fast rollback depends on knowing which line changed, and the commit history answers that.

### Scene 10: What we built

*A production prompt, specified and versioned*

The prompt is now specified, and it has a commit history. The standing policy sits in the system prompt, because it applies to every run. GCS gives it structure: a goal, the context that grounds it, and success criteria that pass or fail. A few varied examples carry the judgment, as long as testing justifies the token overhead. The stopping condition ends the run, and the hand-back escalates what a person should decide. Every edit ships as a version, with its reason and a regression test. The next time you change a production prompt, write the reason into the commit while you still remember it. A prompt can only ask, though. A rule that must always hold needs enforcement in the code around the model, and that code is the harness.

### Outro: Key principles

- Goal, then context: State the outcome, then ground the agent in named sources.
- Pass or fail criteria: Two reviewers reach the same verdict on every success criterion.
- A stop and a hand-back: The prompt says when a run ends and which cases escalate.
- Version every change: Each version has a reason and passes a regression test.

Known: Supplier review agent. Unknown: Any delegated workflow.

A production prompt starts with the goal and the context behind it, so the agent works from named sources of truth. Success criteria pass or fail, so two reviewers reach one verdict. The stopping condition ends the run, and the hand-back escalates. Every edit becomes a version, with a reason and a regression test. We built that for one supplier review agent, and the same structure holds for any delegated workflow. When behavior shifts, we can trace the change and roll it back.

---
