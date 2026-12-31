# Video script: Segment 3

What a Skill contains, how an agent loads it in stages, and when a task justifies one.

Voice notes for TTS:
- Measured pace, a practitioner briefing peers. Direct and formal.
- "SKILL.md" is read "skill dot M D". "YAML" is read "yammel". "covenant-check" is read as two plain words.
- Dates in spoken form, "October twenty twenty-six". Numbers, percentages and ratios in words.

Pronunciation map (applied to the spoken text only):
- SKILL.md -> skill dot M D
- YAML -> yammel
- covenant-check -> covenant check

---

## Segment 3: Inside a Skill
*Source: `Segment3_video.html`*

### Intro (the built-in voice)

Welcome back everyone. An AI agent can read a loan agreement, but it does not know how a bank's credit team checks one. When two analysts each explain that method in their own prompt, they can get two different answers about the same borrower. A "Skill" is the construct given to us by AI providers that stores the method once, in a folder the agent opens only when a task calls for it. We look at what that folder contains, how it loads, and when to build one.

### Scene 1: Inside a Skill

*Rules, definitions and a calculation crowd one prompt file*

A reusable prompt file works well until the task it describes outgrows a single page. The rules multiply, someone adds a table of definitions, and then a calculation has to come out the same way every time. All three sit in one Markdown file, and the model reads the whole file on every run, so we pay for all of it in tokens. Models also follow instructions less reliably as the file that holds them grows longer. The format built for this situation is called the “Agent Skill”, which gives the rules, the definitions and the calculation separate places and lets the agent open each one when the work requires it. What goes inside a Skill, how does an agent decide to open it, and when does a task need one?

### Scene 2: What we will work through

*Contents first, then loading, then the choice*

Those three questions build on each other, because we cannot judge when a task needs a Skill before we know what exactly a Skill holds, and how it loads. Three terms carry the explanation, and we define each as it comes up: Skill, Description, and Progressive Disclosure. We read the parts of a SKILL.md file, then place references, examples and scripts around it. After that, we follow three stages of loading and count the tokens they save. Finally, we understand how to choose among a one-off prompt, a prompt file, a Skill and a GenAI workflow, because each has its place in your toolkit.

### Scene 3: A folder for one kind of task

*Stored know-how, built around a SKILL.md file*

A Skill is a folder of stored know-how for doing one kind of task, built around a file conventionally named SKILL.md. An agent, a system built around a large language model that plans and acts through tools across several steps, opens the Skill folder when a task calls for it. A folder keeps rules, reference material and code in separate files, so we can review and replace each one alone. Keeping each folder to one kind of task helps the agent choose the right one. It’s important to recognise that, like prompting, a Skill never trains the model. The agent reads the files as context and no model weights change, so the quality of the result still depends on which model we use. The format is an open standard, hosted since October twenty twenty-six by the Agentic AI Foundation, so one folder can serve agents from different vendors. As an example, consider a commercial bank with a Skill named covenant-check. It covers one task: checking whether a borrower has kept a covenant, a condition the borrower accepts for the life of the loan. Whatever else that folder holds, the agent starts from one file.

### Scene 4: Reading a SKILL.md

*A name, a description, then the instructions*

A SKILL.md file has two parts, and the agent reads them at different moments. The first is a short block of YAML with two required fields, the name and the description. YAML is a simple, structured key-value format that’s easy for people to write and lets the agent reliably pull out a Skill’s metadata without reading the rest of the file. The name in the YAML identifies the Skill and matches the name of its folder. The description in the YAML says what the Skill does and when to use it, and the agent decides from that text whether to open the folder. The second part of the SKILL.md file is the instructions, steps and rules in Markdown, which the agent reads only after it has chosen the Skill. In the covenant-check example, the description might say that it checks a borrower’s quarterly certificate, a statement of debt and earnings, against the debt limit in the loan agreement. It adds when to use the Skill: a certificate has arrived, or a covenant review is due. Six numbered instructions follow, from reading the figures to handing a memo to a credit analyst. Three of those six steps also point to another file.

### Scene 5: Files that support the steps

*Each step calls the file it needs*

Supporting files hold the detail that only one step needs, which keeps the instructions short, and these supporting files come in three kinds. The first is reference material, such as definitions, tables or policy, which the agent consults. The second is an example or a template, which shows the agent what the output should look like. The third is a script, for any step that must give the same answer every time. To run a script, the agent needs a tool. A tool lets the agent do something, such as run code, while a Skill explains how to use that tool for the task. The covenant check has one file of each kind. The bank’s loan agreements let a borrower add certain costs back to its earnings before the debt is compared with them. A definitions file lists those costs. A script divides debt by those adjusted earnings. Suppose the agreement allows debt of three and a half times earnings, and the script finds three point eight times. That is over the limit, so the borrower has breached the covenant, and the agent writes that finding into the memo template. The step that uses a file also names it, so the agent knows when to open it.

### Scene 6: Three stages of loading

*The agent opens more only when the task needs it*

An agent may have dozens of Skills installed, and reading them all for every request would fill its context with unused material. Skills therefore load by progressive disclosure: the agent reads only enough to make its next decision, and opens more when the task requires it. In practice, this works through Staged Loading. The first stage happens when a session starts. The agent loads the name and description of every installed Skill, roughly a hundred tokens each, because that is enough to recognise a match. The second stage happens when a request matches a description. The agent loads that Skill’s full instructions, best kept under five thousand tokens, since they enter the context window all at once. The third stage happens during the work. A supporting file opens only when a step calls for it, and a script can return its output without its code entering the context. When an analyst asks whether a borrower met its debt limit, the agent matches the request to covenant-check, reads the six steps, and opens the definitions file at step two. The memo template stays closed until step five. We can count the tokens that this saves.

### Scene 7: What staged loading saves

*Twenty Skills, loaded in full or by description*

Staged Loading saves more context and becomes more useful as the number of Skills grows. The agent reads a short description of every Skill, and it reads the full instructions only for the one it chooses. Staged Loading lowers cost, and it also protects quality, because a model uses the important text less reliably when irrelevant text surrounds it. From our earlier example, let’s suppose the bank’s agent has twenty Skills, each with five thousand tokens of instructions. Loading every set would take a hundred thousand tokens before the first request arrives. Loading only the names and descriptions takes two thousand, or two percent of that. When the agent chooses covenant-check, it adds five thousand more, and the other nineteen Skills stay closed. This approach does have one weakness to keep in mind. The agent chooses from the names and descriptions alone, and if it misses the right Skill, it never sees the rest of that folder. That’s why it’s often important to only expose a smaller number of Skills to an agent, and ensure they’re as different from each other as possible, to make it easier for an agent to identify the right one.

### Scene 8: A relevant Skill can stay closed

*The agent recognises a Skill from very little text*

A match between a request and a description is a judgment the model makes, so a relevant Skill can stay closed. The model is predicting, from a few lines of text, whether a Skill will help, and some of its predictions can be wrong. In an April twenty twenty-six preprint, researchers at UC Santa Barbara and MIT measured how often Claude loaded Skills in realistic settings. In that study, Claude loaded them forty-four percent of the time. When the researchers rewrote the Skills for each task, that rose to seventy-two percent. They also report that agents can struggle to recognise a relevant Skill from its name and description alone. These figures come from one preprint, so the exact numbers may change, but the safer lesson is that agents often miss a relevant Skill. These misses can also be hard to detect. The agent raises no error and answers from general knowledge, without the team’s definitions, template or script. The description therefore decides whether the agent uses anything inside the folder, and it deserves the same testing as the instructions.

### Scene 9: When each approach fits

*Move to a more complex approach only when the task needs it*

Even a Skill that loads reliably takes effort to write, test and maintain, so we build one only when a simpler approach is no longer enough. The choice then, for tasks at this level of agentic complexity, is often among four approaches. They go from simplest to most complex, and a specific condition tells us when to move to the next one. A one-off goal-oriented prompt suits a task that is new or exploratory in nature, and unlikely to return. Once the task recurs, or colleagues need the same result, it belongs in a prompt file that someone runs by hand. Prompt files, however, are no longer enough when the task needs reference files or scripts, or when the instructions must load without anyone remembering them. That calls for a Skill, which suits repeated work that takes judgment and ends with a person’s review. But, when steps must run identically at volume, span several systems, or have stages such as waiting for approvals, we move to a GenAI workflow, where code fixes the sequence and only calls the model at set points. In our example so far, the covenant check began as one question about one borrower. It became a prompt file when it returned every quarter, and a Skill when it needed the definitions, the template and the script. It stays a Skill while an analyst reviews each memo.

### Scene 10: What a Skill gives the agent

*What a Skill holds, how it loads and when to build one*

An Agent Skill packages the method for one kind of task in a folder, with SKILL.md directing the work and supporting files behind it. If the description is vague, the agent may never open the folder, however good the instructions inside are. The agent loads the rest in stages, so we pay for the detail only when a task uses it. We start with a one-off prompt, and move to a prompt file, a Skill or a workflow only when the simpler approach is no longer enough. One check is worth making now. Read your Skill’s description alone, with the rest of the file closed, and ask whether it says when to use the Skill. If it does not, add the situations and the words your colleagues would use. Once the Skill opens reliably, its answers depend on what we put inside, which is where the next video starts.

### Outro: Key principles

- One folder, one task: A Skill is a folder of know-how for one kind of task.
- Say when to use it: The description says what the Skill does and when to use it.
- Load only what is needed: Instructions and supporting files load only when the task needs them.
- Start with something simpler: Build a Skill if the task needs files, scripts or automatic loading.

Known: Covenant check. Unknown: Any repeated task.

An Agent Skill is a folder of know-how for one kind of task. Its description says what it does and when to use it, so the agent knows which folder to open. Instructions and supporting files load only when needed, and a Skill replaces a prompt file only when the task needs reference files, scripts or automatic loading. We worked this out on a bank's covenant check, and a team can package other expert checks the same way. The method now sits in files that we can read, test and change.

---
