# Segment 2: Prompts as Files

Module: Context and Process Mapping. This file holds everything the segment's worker needs. The module-level plan is `../segment-plan.md`; do not read it for this segment.

Previous segment: Beyond the Single Prompt. It closes on: write down the prompt you retyped most often this month; a file is the first place to keep it.
Next segment: Inside a Skill. It opens on: a prompt file has outgrown itself: rules, reference tables and a calculation compete for one page.
Refer to other segments by content or title, never by number. In narration, titles and taglines say "video", never "segment", and never mention weeks or stages.

## Learning outcome this segment serves

| LO | After this module, a learner can |
|---|---|
| 2 | Understand how a reusable prompt file turns a good GCS prompt into a repeatable process, and why the Markdown (.md) file format matters: it is readable by both people and LLMs, and easy to version and share |

## Topic and coverage

Topic 2, Reusable Prompt Files and Markdown. Subtopics in the inputs' wording (week and stage numbers are for the plan only):

- 2.1 The reusable prompt file: saving a GCS prompt outside the chat, so it can be run, reviewed and improved
- 2.2 What stays fixed and what changes: standing instructions in the file, this case's inputs at run time
- 2.3 Why Markdown (.md): plain text that people can read, LLMs can follow and Git can compare line by line
- 2.4 Markdown basics for prompt files: headings, numbered steps, lists, tables and code blocks
- 2.5 Where a single prompt file falls short: it grows too long, has no place for reference files, and someone must remember to use it

| Subtopic | Scene |
|---|---|
| 2.1 | 3 |
| 2.2 | 4 |
| 2.3 | 5 |
| 2.4 | 6 |
| 2.5 | 8 |

## Terms this segment defines

prompt file, standing instructions, run-time input.

## The experience it opens on

A prompt that works lives in one person's chat history, and nobody can say which version is in use.

## The segment

- Job: turn a good prompt into a file that people can run, review and improve.
- Closes on: open your prompt file and mark every line that changes per case; what remains is the file, then the hand-off.
- Folded in: tags around untrusted input (scene 4); always-loaded files against files called on demand (scene 3).
- Worked example (`example`): a clothing retailer. `normalize-sku.md` turns supplier product rows into one catalogue format; each run gets a new supplier file. Illustrative.
- Examples other segments use, not to be reused: telecoms, network alarms, incident triage; banking, loan certificates, covenant check; software support, tickets, escalation rules; healthcare, discharge summaries, completeness audit; logistics, commercial invoices, customs codes; legal, supplier contracts, clause review; power and energy, connection requests, CRM log; claims intake at XYZ Insurer.
- Reason for reusing one (`example_reuse`): none.
- When the narration names a different example (a subtopic's own cases), the picture changes with it.

| Scene | Beat | Content signal | Kind | The one visual idea | Labels | Narration draws from | Provenance |
|---|---|---|---|---|---|---|---|
| 1 | experience | the working prompt nobody can find | `cover` | A chat window scrolls away with a good prompt inside while four near-copies appear in different places. | Chat history; Four copies; Which one runs? | gemini, "most descriptions of "prompt sprawl"" | one brief |
| 2 | agenda | agenda | `agenda` (4) | Numbered chips appear as each item is spoken; the definitions item shows its terms as pills. | Define prompt file, standing instructions, run-time input; Separate what stays from what changes; Compare Markdown for people, models and Git; Find where one file falls short | this plan | none |
| 3 | teaching | 2.1 | `definition` | A prompt lifts out of a chat window and settles as a document in a repository, where it is run, reviewed and improved. | Prompt file; Run; Review; Improve | chatgpt, "prompt file* is a standalone Markdown"; gemini, "A reusable prompt file moves a tested" | three briefs |
| 4 | mechanism | 2.2 | `comparison` | The file stays still on one side while supplier files arrive and leave on the other. | Standing instructions; Run-time input; Size rules; Supplier rows | claude, "A file fixes the standing instructions"; gemini, "Standing instructions, domain rules, and output" | two briefs |
| 5 | mechanism | 2.3 | `process` | One Markdown file is opened by a person, a model and Git; Git lights the single changed line. | People read it; Models follow it; Git compares lines | gemini, "Markdown makes the file legible"; claude, "Plain text can be reviewed and diffed" | three briefs |
| 6 | mechanism | 2.4 | `excerpt` | Twelve lines of `normalize-sku.md` with a callout per group: heading, numbered steps, list, small table, code block. | Heading; Numbered steps; List; Small table; Code block | gemini, "advises organizing instructions under Markdown"; claude, "a wide table is mis-parsed (untested" | one brief; elements unsupported in Claude |
| 7 | click | Markdown and accuracy | `comparison` | The same content in two formats swaps places as the model changes, so neither format stays ahead. | Same content; Different format; Test your model | gemini, "Notably, there is no universally optimal format"; claude, "Markdown is not proven best" | two briefs |
| 8 | mechanism | 2.5 | `process` | The file grows with rules and tables until it overflows, a reference document finds no slot, and an uncalled file sits idle. | Too long; No reference files; Must be remembered | gemini, "it exceeds 600 lines"; claude, "an inline 30-point checklist bloats" | two briefs |
| 9 | summary, landing (beat) | recap | `summary` (4) | The points build one per line beside a small anchor from the running example, then all stay lit. | A file outlives the chat; Rules stay, inputs change; Markdown serves people and Git; One file has limits | this plan | none |

MONITOR flags: none.
Pronunciations: SKU as letters; .md as "dot M D".
Every made-up figure in the worked example is introduced as a case to consider, never as a reported result. Contradictions and the sides taken are in `../reconciliation.md`, section 4.

## Deferred: no scene, no narration

Hands-on exercises: "Claims Intake Process Mapping for XYZ Insurer", in full. Mentored Learning Session (MLS) Case Studies: none supplied. Also deferred: every brief passage about the exercise, such as "Hands-on lab context (Claims Intake Process Mapping" and "During the mentored session, students conducted", and every worked example set at XYZ Insurer.
