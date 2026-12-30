# Video script: Segment 7

How to recognise a process that suits a Skill, and how to work out whether it pays.

Voice notes for TTS:
- Measured pace, a practitioner briefing peers. Direct and formal.
- "Skill" is plain English. "Claude Sonnet 5.6" is read "Claude Sonnet five point six"; Sonnet is the ordinary word.
- Amounts of money and numbers are written in words. The date is "December twenty twenty-six".

Pronunciation map (applied to the spoken text only):
- Sonnet 5.6 -> Sonnet five point six

---

## Segment 7: Work That Fits Skills
*Source: `Segment7_video.html`*

### Intro (the built-in voice)

Hello again, everyone. Clients often arrive with a list of processes to automate, and a language model will attempt every one of them. Pick the wrong process and its errors go out with nobody checking. Pick a suitable one and the review can still cost more than the work it replaced. This video covers how to recognise a process that suits a Skill. We then work out the cost per task for an example of a legal team that reviews supplier contracts.

### Scene 1: Work That Fits Skills

*Some processes finish in a single run, and others cannot*

A client asks for AI across a long list of business processes, and treats all of them as equal candidates. Some of them suit an agent Skill, the folder of instructions an agent loads for one kind of task. Others need a workflow written in code. The property that separates them is one-shot execution, which asks whether a single run can carry the work to its end. A wrong choice is expensive in both directions. A Skill placed on the wrong process makes errors that nobody catches, and a workflow built for a simple drafting task takes engineering time the task may never repay. Even a process that suits a Skill can cost more to review than it saves. So which of them belong in a Skill, and how do we show the client that each one pays?

### Scene 2: What this video covers

*Fit first, then cost*

We settle fit before cost, because the price of a run means little if the process should never have been a Skill. First, we define one-shot execution and separate it from a prompting term with a similar name. Next, we check the four signs of a good fit. Then we compare three pieces of work, on claims, contracts and proposals, that all follow the same pattern. After that, we look at the three signs of a poor fit, and at what to use for that work when a Skill is unsuitable. Finally, we weigh building against buying, and work out the cost per task against doing the work by hand.

### Scene 3: One example or one run

*Two similar names for two different properties*

One-shot prompting describes what goes into a prompt, which is exactly one worked example for the model to imitate. One-shot execution describes how the work flows. A single run takes the input to a finished output, with no approval partway through and no waiting on another system. That run may still contain several model calls. The agent can load the Skill, read a reference file, run a script and draft the result, and all of it counts as one run, because nobody has to step in and nothing further has to arrive. One-shot execution matters because a run that stops partway, for an approval or a reply, needs other software to manage it. That software has to store the progress so far, resume the run later, and deal with a reply that never comes. A Skill is a folder of instructions, so it can do none of those things. So the first check on any process is whether everything the run needs is available when it starts.

### Scene 4: Four signs of a good fit

*Three make the draft useful, and one makes it safe*

A Skill can attempt any process that finishes in one run, and four signs tell us whether it should. The first is a clear input and a clear output, because the agent cannot supply information that is missing from the input, and a reviewer cannot judge an output if nobody agrees what it should contain. The second is known steps, so the instructions can state what to do and a reviewer can tell what the run missed. The third is expert judgment that the team can write down, because a rule that stays in an expert’s head never reaches the model. The fourth is a person who reviews the result, because a model will sometimes be wrong and someone has to own the decision. Consider an in-house legal team that checks supplier contracts against a standard of twenty-five clauses. A contract goes in and a list of deviations comes out. The lawyers follow known steps, and they can write down, as rules, which contract terms they will accept. A lawyer reads every draft before anyone acts on it, so all four signs hold. The first three signs make the draft useful, and the fourth makes it safe to use.

### Scene 5: One pattern, three kinds of work

*A document, a written standard and a named reviewer*

The same pattern appears in many industries, because much professional work starts with comparing one document with a known reference. The document and the reference are both available at the start, so a single run can finish the comparison and return a draft. What changes is the document, the reference and the person who decides. In insurance, the run reads a claim against a checklist and returns a summary showing which items are met and which are missing. An adjuster decides what happens to the claim. In our legal team, the run reads a contract against the clause standard and returns the deviations, each with its page. A lawyer decides what to negotiate. In sales, the run reads a buyer’s requirements against approved past proposals and returns a first draft. An account lead corrects it and decides what to promise. Every one of these runs ends at a draft. Paying the claim, signing the contract or submitting the proposal is a separate step, and it stays with a person.

### Scene 6: Three signs of a poor fit

*Work that needs a guarantee belongs in a fixed workflow*

A process is a poor fit when it needs a guarantee that a model run cannot give, and three signs show it. The first is an output nobody checks. A model can make an error even when it handles only a few tasks, and without a reviewer that error gets through. So a process with no reviewer should not become a Skill, and the more tasks it handles, the more damage the errors do. The second sign is steps that must run identically every time. A model interprets its instructions on each run, so a step that allows no variation belongs in code. The third is work that spans many systems, because any update can fail halfway and something has to retry it or undo it. Such work belongs in a deterministic workflow, where code fixes the order of the steps and enforces the checks. Suppose the legal team’s Skill also approved each contract and updated the payment system. No lawyer would see the draft before it became a commitment, and a failed update could leave a signed contract that finance has no trace of. The review still fits a Skill. The approval goes back to a lawyer, and the updates move to a workflow.

### Scene 7: Build or buy

*Buy the standard need, build around the client’s own rules*

Once a process fits a Skill, we still have to ask whether a product already does the job. That is the build versus buy decision, a choice between paying for a ready product and making something for this client. Buying suits a standard need, one that many organisations meet in much the same way, because the vendor spreads the engineering and the upkeep across everyone who uses it. Building suits work that depends on the client’s own rules, because a general product does not contain them. Both choices can sit in one solution. The legal team can buy a product to store its contracts and extract their text. Its clause standard and the terms it will accept are its own, and no general product contains them, so the team builds the review as a Skill. The client should own its rules and its test cases in either case, including when a vendor runs the software. With those in hand, the client can test what the vendor delivers, and can change vendors without writing its standard again.

### Scene 8: The cost of one task

*Everything spent to get one approved output*

Whatever we build has to pay for itself, and the measure is cost per task, which is everything spent to get one approved output. Four costs go into it. The model’s share covers every call in the run, retries included. Review is the time a person spends checking and correcting the draft. We divide the build cost across all the tasks the Skill will serve, and the upkeep across each month’s tasks. An estimate that counts only the model will always look cheap. Take illustrative figures for the legal team, at sixty dollars an hour. By hand, a contract takes forty minutes, so it costs forty dollars. With the Skill, review takes twelve minutes, or twelve dollars. The build costs nine thousand dollars. Spread over eighteen hundred contracts, that adds five dollars to each one. Upkeep costs three hundred dollars a month. Spread over a hundred and fifty contracts, that adds two dollars to each. The model adds about nine cents. That assumes five calls for each contract and ten percent retries, at the December twenty twenty-six list price of Claude Sonnet 5.6. The total is about nineteen dollars a contract, against forty dollars by hand, and the model is the smallest part of it.

### Scene 9: Where the saving disappears

*The longer the review takes, the less the Skill saves*

The reviewer makes the Skill safe to use, and the time they spend on each draft decides whether the Skill saves money. Every minute of review adds a dollar, while the model, the build and the upkeep stay at about seven dollars a contract. With twelve minutes of review, we save about twenty-one dollars. With twenty minutes, we save about thirteen. At about thirty-three minutes, the Skill costs as much as doing the work by hand, so the saving is gone. The lawyer is still faster than the forty minutes it took by hand, but the seven dollars of other costs use up the difference. Reviews grow that long when the lawyer cannot trust the draft and reads the whole contract again to check it. A cheaper model can save at most nine cents, and one minute less review saves a dollar.

### Scene 10: What decides the fit

*One run, a reviewer, and a saving we can show*

A process suits a Skill when one run can finish it without stopping for anyone. The four signs then show whether its draft will be useful and safe. Of those four, the reviewer is the one we never give up, because unchecked errors grow with every extra task. We buy where the need is standard, and build where the rules belong to the client. The saving then depends mostly on how long the review takes. So before you price anything else, give one draft to the person who will review it, and time them. That time decides most of what the Skill saves on each task. Whether the task was slowing the process down in the first place is a separate measurement, and the next video starts there.

### Outro: Key principles

- Finish in one run: A Skill suits work that one run can take from input to finished output.
- A person reviews: Someone checks every draft before anyone acts on it.
- Choose to buy or build: Buy for a common need, and build around the client’s own rules.
- Count the review time: The minutes spent checking a draft are most of its cost.

Known: Supplier contracts. Unknown: Any client process.

A process suits a Skill when a single run can finish it, and when a person reviews every draft it produces. We buy a product for the standard need, and build where the work depends on the client's own rules. In the cost per task, we count the review time first, because it is the largest part. Supplier contracts gave us the figures, and the same checks apply to any client process. We can now say which ones fit and what each would save.

---
