# Segment 3: Inside a Skill

Module: Context and Process Mapping. This file holds everything the segment's worker needs. The module-level plan is `../segment-plan.md`; do not read it for this segment.

Previous segment: Prompts as Files. It closes on: open your prompt file and mark every line that changes per case; what remains is the file.
Next segment: Writing Down Know-How. It opens on: a shared drive is copied into a Skill and the answers get worse.
Refer to other segments by content or title, never by number. In narration, titles and taglines say "video", never "segment", and never mention weeks or stages.

## Learning outcome this segment serves

| LO | After this module, a learner can |
|---|---|
| 3 | Understand what a Skill really is - a folder with a SKILL.md file, plus optional reference files, examples and scripts, that an agent loads when the task calls for it - and how it extends a reusable prompt file |

## Topic and coverage

Topic 3, What a Skill Really Is. Subtopics in the inputs' wording (week and stage numbers are for the plan only):

- 3.1 The definition: a folder of stored know-how for doing one kind of task, built around a SKILL.md file
- 3.2 Anatomy of a SKILL.md: the name, the description (what it does and when to use it) and the instructions
- 3.3 Supporting files: references, examples and templates, and scripts
- 3.4 How a Skill loads: the agent sees only the name and description first, then the full instructions, then supporting files as needed, and why this saves context and tokens
- 3.5 Extending the Week 1 decision framework: one-off prompt vs. prompt file vs. Skill vs. GenAI workflow, and when to use which

| Subtopic | Scene |
|---|---|
| 3.1 | 3 |
| 3.2 | 4 |
| 3.3 | 5 |
| 3.4 | 6, 7 |
| 3.5 | 9 |

## Terms this segment defines

Skill, description, progressive disclosure; covenant in one clause.

## The experience it opens on

A prompt file has outgrown itself: rules, reference tables and a calculation compete for one page.

## The segment

- Job: explain what a Skill contains, how it loads, and when to choose one.
- Closes on: read your Skill's description alone and ask whether it says when to use it, then the hand-off.
- Folded in: a Skill never trains the model (scene 3); stewardship of the open format (scene 3); Skill against tool (scene 5).
- Worked example (`example`): a commercial bank. The `covenant-check` Skill compares a borrower's quarterly certificate with the loan agreement's 3.5 times debt limit, using a definitions file, a memo template and a ratio script. Illustrative.
- Examples other segments use, not to be reused: telecoms, network alarms, incident triage; retail, supplier product rows, catalogue clean-up; software support, tickets, escalation rules; healthcare, discharge summaries, completeness audit; logistics, commercial invoices, customs codes; legal, supplier contracts, clause review; power and energy, connection requests, CRM log; claims intake at XYZ Insurer.
- Reason for reusing one (`example_reuse`): none.
- When the narration names a different example (a subtopic's own cases), the picture changes with it.

| Scene | Beat | Content signal | Kind | The one visual idea | Labels | Narration draws from | Provenance |
|---|---|---|---|---|---|---|---|
| 1 | experience | the overloaded file | `cover` | An analyst's single prompt file tries to hold rules, a definitions table and a calculation, and splits. | Rules; Definitions; Calculation | gemini, "Instructions exceed ~200 lines" | one brief |
| 2 | agenda | agenda | `agenda` (5) | Numbered chips appear as each item is spoken; the definitions item shows its terms as pills. | Define Skill, description and progressive disclosure; Read the parts of a SKILL.md; Place references, examples and scripts; Follow three stages of loading; Choose between prompt, file, Skill and workflow | this plan | none |
| 3 | teaching | 3.1 | `definition` | A folder opens around one SKILL.md file and takes on one kind of task. | Skill; Folder; SKILL.md; One kind of task | claude, "A Skill is a folder of know-how"; gemini, "A Skill is a portable folder of stored"; chatgpt, "Skills are simply folders" | three briefs, MONITOR |
| 4 | mechanism | 3.2 | `excerpt` | Twelve lines of the covenant-check SKILL.md with callouts for name, description and instructions. | Name; Description; Instructions | claude, "1-1024 characters, saying what the Skill does"; gemini, "describes both what the skill does" | two briefs |
| 5 | mechanism | 3.3 | `process` | Three supporting files take their places around SKILL.md, and each is called by the step that needs it. | Definitions file; Memo template; Ratio script | gemini, "Credit analysts at a regional commercial bank"; claude, "Resources: scripts/, references/ and assets/" | two briefs |
| 6 | mechanism | 3.4, the stages | `process` | A request passes three gates: the label is read, the instructions open, then one supporting file slides out. | Name and description; Full instructions; Supporting files | claude, "Metadata (about 100 tokens)"; gemini, "Agent Skills load in three ordered stages" | two briefs, MONITOR |
| 7 | mechanism | 3.4, the saving | `number` | Two bars on one scale for twenty Skills: 100,000 tokens with every body loaded, 2,000 with descriptions only. | 100,000 tokens; 2,000 tokens; Twenty Skills | gemini, "costing roughly 100 tokens per Skill"; claude, "Instructions (under 5,000 tokens recommended)" | two briefs, arithmetic ours, MONITOR |
| 8 | click | a relevant Skill may not load | `number` | A loading ring fills to 44%, the whole Skill is rewritten for the task, and it fills to 72%. | 44% loaded; Skill rewritten; 72% loaded | claude, "Refining descriptions raised Claude's loading rate"; gemini, "Automatic selection is probabilistic matching" | figure in one brief, MONITOR |
| 9 | mechanism | 3.5 | `process` | One task climbs four steps, and each step up opens only when its condition is met. | One-off prompt; Prompt file; Skill; GenAI workflow | claude, "Task is new or non-repeating"; gemini, "Condition Moving You to the Next Tier" | two briefs |
| 10 | summary, landing (beat) | recap | `summary` (4) | The points build one per line beside a small anchor from the running example, then all stay lit. | A Skill is a folder; The description decides loading; Detail loads when needed; Conditions choose the approach | this plan | none |

MONITOR flags: format stewardship (scene 3); token guidance (scenes 6, 7); loading rate (scene 8).
Pronunciations: SKILL.md as "skill dot M D"; YAML as "yammel".
Every made-up figure in the worked example is introduced as a case to consider, never as a reported result. Contradictions and the sides taken are in `../reconciliation.md`, section 4.

## Deferred: no scene, no narration

Hands-on exercises: "Claims Intake Process Mapping for XYZ Insurer", in full. Mentored Learning Session (MLS) Case Studies: none supplied. Also deferred: every brief passage about the exercise, such as "Hands-on lab context (Claims Intake Process Mapping" and "During the mentored session, students conducted", and every worked example set at XYZ Insurer.
