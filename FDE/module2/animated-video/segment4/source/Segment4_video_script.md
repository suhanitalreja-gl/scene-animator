# Video script: Segment 4

How to choose what goes into a Skill, and how to turn unwritten expert judgment into rules, checks and room to decide.

Voice notes for TTS:
- Measured pace, a practitioner briefing peers. Direct and formal.
- "GCS" is read as letters, "G C S". "Skill" is the plain English word. "Chroma" is read "KROH-ma".
- Years in spoken form, "twenty twenty-six", "nineteen eighty-nine". Percentages and money in words.
- The quoted expert statements are read evenly, with no acting.

Pronunciation map (applied to the spoken text only):
- GCS -> G C S
- Chroma -> Kroma

---

## Segment 4: Writing Down Know-How
*Source: `Segment4_video.html`*

### Intro (the built-in voice)

Hello again. Here's an example to consider that highlights the importance of writing down know-how in a Skill. A support desk may depend on two people who know when a ticket needs to be routed to a manager. If you were to ask them how they know, they often cannot say. If you try to compensate by giving an agent the whole shared drive to make up for it, the answers may actually get worse, because old and conflicting files are present too. The best way out is to create a Skill and choose what goes into that Skill, and hence turn that unwritten judgment into rules of some kind. This example, a software company's support desk, is what we'll be referring to in this video.

### Scene 1: Writing Down Know-How

*More files, worse answers*

Copying an entire shared drive into a Skill often makes an AI agent’s answers worse. The agent now has every policy, every old draft and every meeting note, and its replies grow vague and begin to contradict each other. A Skill is the folder of instructions and files an agent loads for one kind of task, so every file the agent opens there competes for the model’s attention. We call the work of choosing those files “Context Curation”. Too many files are actually only half of the difficulty, however. The judgment that makes an expert good at the task is often missing from the drive altogether, because nobody has written it down. So what belongs in a Skill, and how do we capture know-how that exists only in someone’s head?

### Scene 2: What this video covers

*Choose the material first, then capture the judgment*

We choose the files before writing the expert’s rules, because a careful rule loses its effect when another file says the opposite. We define context curation and tacit knowledge, each at the point where the work depends on it. We decide what to exclude, and why each kind of material does harm. Then we turn expert judgment into rules that somebody else can apply. After that, we map goal, context and success to the parts of a Skill, and settle who performs the checks. Finally, we decide when the work is worth packaging, and how much freedom to leave the agent.

### Scene 3: Context curation

*The smallest set of material that does the job*

Context curation is the work of deciding what an agent reads for a task, and what it never sees. The aim is the smallest set that lets the agent do the task well, and it has three parts. Instructions state the steps, the rules and the limits. Reference files hold facts, such as a policy or a price list, so that the agent can look them up when it would otherwise guess. Worked examples pair an input with a good output, so the agent can see what good work looks like. A few varied examples are usually enough, because accuracy tends to level off after the first handful and can then fall. Consider a support desk at a software company that wants an agent to draft replies to tickets. The instructions say how to handle a ticket, and the reference file is the current refund policy. The examples are three past tickets with the customer details removed: a routine question, a billing dispute and a complaint that went to a manager. The set stays this small only if we keep other files out.

### Scene 4: What stays out of the folder

*Outdated, duplicate, conflicting and sensitive files*

What we leave out matters because a model does not pay equal attention to everything it reads. When Chroma tested eighteen models in July twenty twenty-five, they became less reliable as the input grew longer and as distracting passages appeared. A model can also overlook a fact in the middle of a long input, an effect known as “Lost in the Middle”. Four kinds of material therefore stay out. The first is any outdated file, because the text of an old policy rarely tells the model that the policy has expired. The second is duplicates, which add length and no information. The third is conflicting files, because a model with two instructions that disagree may pick either one arbitrarily. The fourth is sensitive material. People copy and share a Skill, and any customer data or password inside it travels with every copy. On the support desk’s drive, that removes last year’s refund policy, a second price list, another team’s reply rules and a spreadsheet of customer accounts. What remains is short, current and consistent. It is also incomplete, because the most useful knowledge was never on the drive.

### Scene 5: Drawing out tacit knowledge

*Ask about one hard case, and write down what the expert noticed*

Tacit knowledge is what experts use to make decisions and seldom put into words. With experience, they react to small signs, or cues, automatically. When asked to describe the job, they give the official steps and leave out many of the real decisions. The critical decision method, published in nineteen eighty-nine, takes an expert back through one difficult case and stops at each decision. We ask what they noticed, what they rejected and what would have changed their mind. Each answer reveals a cue, and we write that cue as a rule with its exception. Suppose the support desk’s senior specialist says, “I know when to escalate,” which means passing a ticket to a manager. We go through the last hard ticket, then two more, and three conditions emerge. The customer mentions a lawyer or a regulator, a billing dispute passes five hundred dollars, or a ticket comes back unresolved for the third time. There is one exception: a dispute over a duplicate invoice stays with the desk when its refund is already approved. If a second specialist gives a conflicting rule, the manager accountable for escalations decides, and only the confirmed version goes into the Skill.

### Scene 6: Putting judgment into writing

*Write judgment down as a list, a set of conditions or examples*

The form a rule takes depends on the kind of judgment behind it, and three kinds come up often. Some judgments sort things into categories, and those become a list. We put the reason beside each entry, because it helps the agent with a case the list does not mention. In contract review, “this clause feels risky” becomes a list of clauses to accept, negotiate or reject. We reject a clause that leaves the client’s liability uncapped, because a single claim could cost more than the contract is worth. Other judgments are about when to act, and those become conditions. In customer support, “I know when to escalate” becomes the conditions that send a ticket to a manager. The third kind is about style, which is hard to put into rules. We write the few rules we can, and use examples for the rest. In sales proposals, “a good proposal sounds like us” becomes a standard structure, a few tone rules and two strong past proposals. In all three, a colleague who has never met the expert should be able to read the written form and reach the same decision. Each piece then needs a place inside the Skill.

### Scene 7: From goal, context, success to a Skill

*Each part of a good prompt has a home in the Skill*

A well-made prompt already holds the raw material of a Skill, because it states a goal, the context and what counts as success. We call that pattern GCS, and each part has a home in the folder. The goal becomes the description, which states the purpose of the Skill. An agent reads the description to decide whether the Skill fits the task. If the goal is missing there, the agent may never use the Skill. The context becomes the instructions and the reference files. Success becomes the checks that every result must pass before anyone uses it. For the support desk, the description says that the Skill drafts ticket replies and decides when to escalate. The three conditions and their exception go into the instructions, and the refund policy becomes a reference file. The first check is that every reply carries its ticket number, and the second is that every ticket needing a manager reaches one. The checks are now written down, and we still have to decide who performs them.

### Scene 8: Who runs the final check

*A model often misses its own errors*

A check written into a Skill looks like a safeguard, but the model that did the work is an unreliable judge of it. The Self-Correction Illusion, a preprint from twenty twenty-six, planted a wrong claim in the earlier reasoning of nine models and asked each one to audit it. Depending on the model and the task, they caught the error anywhere from none to about three quarters of the time. When the same claim seemed to come from outside the model, they caught it far more often in most settings. A model tends to accept what it has already written. This is one preprint, so the exact figures may change, and our advice does not depend on them. Something outside the model should make the final check. A script checks whatever we can compute, such as whether the ticket number is present or the disputed amount passes the limit. A person checks whatever needs judgment, such as whether an angry message amounts to a legal threat.

### Scene 9: When packaging is worth it

*The task repeats, few people know it, and mistakes are costly*

Interviews, rules and outside checks all take effort, and three signals tell us when that effort will pay. The first is that the task repeats. Most of the work of writing a Skill happens once, so each use costs less the more often we use it. The second is that only a few people know how to do the task well. Packaging puts their judgment within everyone’s reach, and keeps it available after they move on. The third is that mistakes are costly. We look for all three together, because a frequent task that anyone can do gains little from an expert’s rules. The support desk shows all three. Tickets arrive every day, two specialists know when to escalate, and a missed legal complaint is expensive. A one-time summary of last month’s tickets shows none of them, so a single prompt is enough. Once the case for a Skill is clear, we decide how much freedom to give the agent.

### Scene 10: Know-how, with room to decide

*Require only the steps the expert would never skip*

Know-how loses its value when we write it as a complete procedure, with every step the expert happened to take. A Skill gives the agent a goal and room to decide, and it requires only the steps the expert would never skip. If the agent has only a full procedure to follow, nothing guides it when a case does not match. We set the amount of freedom by asking what a wrong step would cost. Where several approaches are valid, we state the goal and leave the method open. Where a step is fragile or expensive to miss, we specify it precisely, and often give it to a script. On the support desk, the agent chooses which question to ask first, when to open the refund policy and how to word the reply. Two steps stay fixed whatever route it takes. The agent compares the ticket with the three conditions before it drafts anything, and the outside check runs before the reply goes out.

### Scene 11: What belongs in a Skill

*Choose the files, write down the judgment, check from outside*

An agent does better with a little material that we have chosen than with everything a team has saved. Old, repeated, conflicting and sensitive files stay out. We find the judgment that nobody wrote down by asking about real cases, and turn each cue into a rule with its exception. The Skill also says what a good result is, and a script or a person confirms that we have one. The effort pays when the task repeats, few people know it and mistakes are costly. When we do write the Skill, we require only the essential steps. A good first move is to ask an expert about their last difficult case, and write down the cue that decided it. Once that cue is in a Skill, colleagues will want a copy, and sharing it safely is where the next video starts.

### Outro: Key principles

- Choose a small context: Keep only the files the task needs, and leave out old or conflicting ones.
- Ask about a hard case: The cue that decided it becomes a rule with its exception.
- Check from outside: A script or a person makes the final check on the work.
- Require the essential steps: The agent has room to decide everything else.

Known: Support tickets. Unknown: Any expert’s work.

A Skill holds a small set of files that we chose on purpose. When an expert says they just know, we ask about a hard case and write down the cue that decided it. A script or a person makes the final check, and we require only the steps an expert would never skip. The support desk needed three conditions and one exception, and we can write down other expert work in the same way. A colleague can then apply that judgment when the expert is away.

---
