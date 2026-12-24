# Video script: Segment 5

What a request has to hold so a reviewer can check the result, built as Goal, Context and Success on a KYC review memo, then used to diagnose a weak result.

Voice notes for TTS:
- Measured pace, a practitioner briefing peers. Direct and formal; a small pause before each of the three parts is named.
- "KYC" is read as the letters "K Y C". "GCS" is read as the letters "G C S". "Goal", "Context" and "Success" are said with a slight stress when they name a part of a request.
- Numbers in words ("forty-one of fifty-seven"). The one date is said "November twenty twenty-six".

Pronunciation map (applied to the spoken text only):
- KYC -> K Y C
- GCS -> G C S
- We re-read -> We re-reed

---

## Segment 5: Goal, Context, Success
*Source: `Segment5_video.html`*

### Intro (the built-in voice)

Hi everyone. A bank's Know Your Customer review can turn on one gap between declared and recorded activity. An agent asked only to analyse the documents may return a fluent summary that supports no decision, leaving the reviewer with rework and compliance risk. A goal-style prompt addresses this with three parts: a Goal, a Context and a Success condition. We apply them to a KYC review memo and show how to diagnose a weak result.

### Scene 1: Goal, Context, Success

*What a request has to hold*

A delegated task often comes back fluent and well structured, and the person who asked for it still rejects it. We re-read the request and struggle to locate the gap, since it never stated its acceptance criteria. An agent fills each unstated decision with an assumption: the objective, the permitted sources, the required evidence and the point at which to stop. The output can satisfy the wording of the request and still fail its purpose, and the cost surfaces as rework or a poor decision. A goal-style prompt makes those decisions explicit, so a reviewer can verify the output like any other deliverable. That leaves one design question. What must a request hold so a reviewer can check the result against it?

### Scene 2: What this video covers

*Name the parts, rewrite a request, diagnose a result*

A request has to hold three parts, and each one answers a question a reviewer will ask. First, we define the Goal, the Context and the Success condition, since a gap is easier to diagnose once it has a name. Then we rewrite a weak request for a compliance review memo, so all three parts appear on one piece of work. Finally, we use the three parts to trace a weak result back to its likely cause.

### Scene 3: The Goal

*One outcome, and the decision it serves*

Every other choice in a request depends on what the work is for, so we fix that first. A Goal is a single outcome, stated together with the decision it serves. A single outcome matters because an agent given two objectives may trade one against the other without reporting which it favoured. The decision matters because it tells the agent what is relevant, how much depth is enough and what the reader will act on. Consider the periodic review that a bank runs under its Know Your Customer obligations, usually shortened to KYC. In an illustrative case, a business customer declared an expected monthly turnover of two hundred thousand dollars at onboarding. Over the last six months, the account has averaged about five hundred thousand a month. An analyst sends an agent one line: “review this customer and fix our onboarding checks”. That line holds two outcomes, a judgement about one customer and a change to a process, with different evidence and owners. We separate them and restate the first: prepare a one-page review memo so the compliance officer can decide whether to escalate the customer. That Goal still leaves open what the agent should read and whom it writes for.

### Scene 4: The Context

*What the agent should know, use and trust*

With the objective fixed, the agent needs the information and the limits that govern the work. Context is everything the agent should know, use and trust to reach the Goal. It covers the background, the reader, the scope, the format, the tone and the exclusions, and anything left unstated invites an assumption. Where a constraint matters, we state its reason, so the model can apply it to cases the wording never listed. Context also assigns each source a role, since a document can only establish the kind of fact it records. In the KYC review, the onboarding file records what the customer declared. The transaction export records what moved through the account. The bank’s policy sets the checks a review requires, and it is no evidence that anyone performed them for this customer. Order matters as well: long documents go above the instruction, so the request follows the material it governs. Context settles what to read and how far to trust it, while completion remains undefined.

### Scene 5: The Success condition

*Something a reviewer can inspect*

An agent works in a loop, so it needs a testable condition for ending that loop, and so does the reviewer. A Success condition is a set of criteria that a reviewer can verify on the finished result. It specifies the required content, the evidence behind each claim, the treatment of unknowns and the stopping point. We write these criteria before testing the prompt, because criteria written after reading an output tend to accommodate it. Automated checks cover part of the set, and human judgement covers the rest. A format check can confirm that a citation exists, but it cannot establish that the cited passage supports the claim. An instruction such as “make the memo accurate” gives a reviewer nothing to test. We replace it with four checks. Each customer fact carries a document and a locator, such as a page or a row. The memo labels each explanation of the turnover gap as a hypothesis. It lists the evidence against each one separately. It marks as unknown anything the sources cannot resolve. The stop rule is to finish after the supplied documents. A reviewer can now answer yes or no on every line.

### Scene 6: One request, before and after

*The same request with all three parts written in*

The three definitions combine into a template that we can version and test like any other artefact. The Goal reads: prepare this deliverable so that this person can decide this question. The Context reads: for this reader, use these sources in these roles, within these limits. The Success condition reads: include these elements, check the locators, mark the unknowns and stop at this point. We call the pattern GCS, for Goal, Context and Success, and we can edit each part independently. A second weak version of the request reads, “Analyse these documents and tell me what’s wrong.” It states no decision and no standard of proof. In the rewrite, the three documents come first. The Goal asks for a one-page review memo, so the compliance officer can decide whether to escalate. The Context names the officer as reader, assigns the three roles and forbids inferring intent from missing data. The Success condition asks for a likely explanation and a credible alternative, each with what could disprove it, plus a locator for every fact. A tighter specification can still fail, so we run both versions on the same evidence and checks before claiming an improvement.

### Scene 7: Diagnose before editing

*Trace the failure, change one thing, rerun the same cases*

A complete request can still return a weak result, and the tempting response is to rewrite the whole prompt. We diagnose before editing, starting from the check that failed. A wrong decision target points to the Goal. An unapproved source, or the wrong audience, points to the Context. An ending that nobody can test points to the Success condition. The mapping is a heuristic for where to look first, and a single failure can have several causes. Suppose the draft memo proposes new onboarding controls and never addresses escalation. We restore the Goal, rerun the same cases and inspect any new failures. We make one change at a time, because nobody can attribute a gain from several changes to any one of them. In a November twenty twenty-six Anthropic simulation of agent memory, the first version captured forty-one of fifty-seven graded facts, and the revised version captured all fifty-seven. The storage design and the instructions had changed together, so neither change can claim the gain. Inputs need checking too: if the relevant passage was absent, truncated or overlooked, rewriting the Goal is likely to achieve little.

### Scene 8: What a request has to hold

*Three parts, and a way to find the one that failed*

A request that a reviewer can verify holds three parts, and each prevents a different failure. The Goal ties one outcome to the decision it serves. The Context names the reader and limits each source to what it can establish. The Success condition converts “done” into criteria, including the handling of unknowns and the stopping point. When a result is weak, we trace the failed check to one part and change one thing at a time. After any rewrite, rerun the same cases before you credit the change. That discipline takes a single prompt a long way, which raises the question of when a problem needs anything more.

### Outro: Key principles

- Goal names the decision: A Goal states one outcome and the decision it serves.
- Context gives roles: Context names the reader and gives each document the role it can play.
- Success can be inspected: A Success condition says how unknowns are marked and when to stop.
- Change one thing: We diagnose a weak result first and rerun the same cases after one edit.

Known: A KYC review memo. Unknown: Any request we write.

A request that a reviewer can verify starts with its Goal, one outcome tied to the decision it serves. Context names the reader and assigns each source a role, and Success specifies unknowns and the stopping point. When a result is weak, we trace the failed check to one part and change one thing at a time. We built this on a KYC review memo, and it applies to any request we write. Each output can then be checked, and each failure traced to a cause.

---
