# Module inputs: Week 2, Context and Process Mapping

Profile: FDE. The outcomes, topics and subtopics are copied word for word from `research/deep-research-prompt.md`. The plan follows this file.

## Week

2

## Week name

Context and Process Mapping

## Learning outcomes

After this week, a learner can:

1 - Understand the limitations of one-off GCS prompting: real client work needs an agent to execute a series of goals and tasks rather than just a few, and ad-hoc prompting does not scale across runs, people and cases
2 - Understand how a reusable prompt file turns a good GCS prompt into a repeatable process, and why the Markdown (.md) file format matters: it is readable by both people and LLMs, and easy to version and share
3 - Understand what a Skill really is - a folder with a SKILL.md file, plus optional reference files, examples and scripts, that an agent loads when the task calls for it - and how it extends a reusable prompt file
4 - Understand how to curate the context an agent needs (instructions, files, examples, and what to exclude), and package expert know-how into a reusable Skill
5 - Understand how to version and publish a Skill in Git, with instructions clear enough for a teammate to use it without your help, and with limits on what it can read and send
6 - Understand how evaluating a Skill differs from evaluating a single prompt (does it load when it should, does it follow the required steps, does it hold up across different cases and users), using a 10-case rubric test set, but also recognize that you cannot yet see how others use a shared Skill, and so the rubric is only an indicator of how it performs in real use
7 - Identify business processes that an LLM can execute one-shot (in a single run, from input to finished output) and understand why these map well to Skills, weighing build vs buy and the cost per task against doing the work by hand
8 - Understand how to map a business process as it runs today (steps, hand-offs, waiting time, manual checks, data sources), and how a baseline and target KPI turn a vague problem into a measurable one

## Conceptual topics

Each topic line names its subtopics in short; the lines under it give each subtopic in full.

1 - The Limits of One-Off GCS Prompting: Where Week 1 left off; From a few goals to a series; Why ad-hoc prompting doesn't scale; What a reusable process needs

- 1.1 Where Week 1 left off: you can now write a GCS prompt and test its output, but that proves one prompt on one problem, and repeated runs are the first signal that you've outgrown it
- 1.2 From a few goals to a series: why client work is a chain of goals and tasks, each depending on the one before
- 1.3 Why ad-hoc prompting doesn't scale: rewriting the prompt each time, different people getting different results, and know-how lost in chat histories
- 1.4 What a reusable process needs: the same instructions, the same context and the same definition of success on every run

2 - Reusable Prompt Files and Markdown: The reusable prompt file; What stays fixed and what changes; Why Markdown (.md); Markdown basics for prompt files; Where a single prompt file falls short

- 2.1 The reusable prompt file: saving a GCS prompt outside the chat, so it can be run, reviewed and improved
- 2.2 What stays fixed and what changes: standing instructions in the file, this case's inputs at run time
- 2.3 Why Markdown (.md): plain text that people can read, LLMs can follow and Git can compare line by line
- 2.4 Markdown basics for prompt files: headings, numbered steps, lists, tables and code blocks
- 2.5 Where a single prompt file falls short: it grows too long, has no place for reference files, and someone must remember to use it

3 - What a Skill Really Is: The definition; Anatomy of a SKILL.md; Supporting files; How a Skill loads; Extending the Week 1 decision framework

- 3.1 The definition: a folder of stored know-how for doing one kind of task, built around a SKILL.md file
- 3.2 Anatomy of a SKILL.md: the name, the description (what it does and when to use it) and the instructions
- 3.3 Supporting files: references, examples and templates, and scripts
- 3.4 How a Skill loads: the agent sees only the name and description first, then the full instructions, then supporting files as needed, and why this saves context and tokens
- 3.5 Extending the Week 1 decision framework: one-off prompt vs. prompt file vs. Skill vs. GenAI workflow, and when to use which

4 - Curating Context and Packaging Expert Know-How: The parts of good context; What to exclude; Making tacit knowledge explicit; From GCS to Skill; When packaging creates value; Know-how, not a script

- 4.1 The parts of good context: instructions, reference files and worked examples
- 4.2 What to exclude: outdated, duplicate, conflicting or sensitive material, and how context bloat and "lost in the middle" effects from Week 1 make answers worse
- 4.3 Making tacit knowledge explicit: experts work from experience they rarely write down, so packaging know-how means stating the steps, rules and judgment calls behind their decisions. For example:
  - Contract review: "this clause feels risky" → a list of clauses to accept, negotiate or reject, with the reason for each
  - Customer support: "I know when to escalate" → the conditions that send a case to a manager
  - Sales proposals: "a good proposal sounds like us" → a standard structure, tone rules and two strong past proposals
- 4.4 From GCS to Skill: Goal → description and purpose, Context → instructions and reference files, Success → checks the Skill runs before it finishes
- 4.5 When packaging creates value: the task repeats, the know-how sits with a few people, and mistakes are costly
- 4.6 Know-how, not a script: a Skill still gives the agent a goal and room to decide, and fixes only the steps the expert would never skip

5 - Versioning, Publishing and Sharing Skills: Versioning a Skill in Git; Writing for a teammate; Ownership; Sharing safely

- 5.1 Versioning a Skill in Git: what changed, why, and how to go back to a version that worked
- 5.2 Writing for a teammate: when to use the Skill, what inputs it needs, what output to expect and what it does not do
- 5.3 Ownership: who approves changes, and how users get the latest version
- 5.4 Sharing safely: limits on what a Skill can read and send, approved tools only, and no client data or keys in shared files

6 - Evaluating Skills: What carries over from Week 1; What is different; The 10-case rubric test set; Scoring with a rubric; Tracing a failure to its fix; The limits of Stage 1

- 6.1 What carries over from Week 1: gold test sets, fact-level precision and recall, and hallucination checks
- 6.2 What is different: a Skill is tested on whether it loads for the right tasks, follows the required steps and holds up across cases and users, not only on whether one answer is correct
- 6.3 The 10-case rubric test set: typical cases, edge cases, and cases where the Skill should not be used
- 6.4 Scoring with a rubric: what a good answer must contain, pass or fail per criterion, and comparing results with and without the Skill
- 6.5 Tracing a failure to its fix: in Week 1 you looked for a missing G, C or S; now you also check the description, the instructions, the reference files and the examples, then rerun all 10 cases
- 6.6 The limits of Stage 1: no observability yet, so teammate feedback and spot checks fill the gap

7 - Business Processes That Map Well to Skills: What one-shot execution means; Signs of a good fit; Examples; Signs of a poor fit; Build vs. buy, and cost per task

- 7.1 What one-shot execution means: one run takes the input to a finished output, with no mid-way approvals or waiting on other systems (not the same as one-shot prompting, which means giving one example)
- 7.2 Signs of a good fit: clear inputs and outputs, known steps, expert judgment that can be written down, and a person who reviews the result
- 7.3 Examples: summarizing a claim against a checklist, reviewing a contract against a standard, preparing a first-draft proposal
- 7.4 Signs of a poor fit: high volume with no one reviewing, fixed steps that must run the same way every time, or many systems involved, which is where Week 3's deterministic workflows begin
- 7.5 Build vs. buy, and cost per task: when an off-the-shelf product is enough, and what a Skill run costs compared with doing the task by hand

8 - Process Mapping, Baselines and Target KPIs: The process redesign lens; The current-state process map; Finding where a Skill fits; Baselines; From vague to measurable; The problem statement

- 8.1 The process redesign lens: most FDE work improves processes designed before LLMs, rather than building new products
- 8.2 The current-state process map: steps, hand-offs, waiting time, manual checks and the data source behind each step
- 8.3 Finding where a Skill fits: marking the steps on the map that can be executed one-shot
- 8.4 Baselines: measuring time, cost and errors today, and separating working time from waiting time
- 8.5 From vague to measurable: a problem becomes measurable once you name what to measure, where it stands today (the baseline) and where it needs to be by when (the target KPI). For example, with illustrative numbers:
  - Time: "expense approvals take forever" → 5 days on average today, 2 days by the end of the quarter
  - Quality: "our invoices are full of mistakes" → 8 in 100 need correcting today, 2 in 100 within six months
  - Cost: "onboarding a supplier is too expensive" → 6 staff hours each today, 3 hours by year end
- 8.6 The problem statement: what is wrong, how big it is, what the target is, and client sign-off before anything is built

## Tools

Markdown, Git, Python

## Hands-on exercises

1. Claims Intake Process Mapping for XYZ Insurer

Learners:
- turn each open question in the Week 1 Discovery Brief into a plan: which answer comes from handler interviews, sample claims or the claim logs
- package the know-how in a system prompt in code: the Discovery Brief as background, plus the handlers' checklist and a few annotated example claims
- test the packaged prompt on sample claims with known answers before relying on it
- use the model to pull out the steps, hand-offs and manual checks from the interviews and sample claims, check them against the notes, and draw the current process map
- calculate time per step, end-to-end time and waiting time from the claim log export in Python, and check whether the Week 1 hypothesis holds
- write a problem statement with a target KPI and agree it with the COO

Deliverable: a Problem Statement for the COO, with a current map of the claims intake process, baseline numbers (time per step and end to end), whether the Week 1 hypothesis was confirmed, and the agreed target KPI. It gives the go-ahead for building in Week 3.

## Mentored Learning Session (MLS) Case Studies

none supplied
