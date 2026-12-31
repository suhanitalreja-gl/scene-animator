# Segment 4: Writing Down Know-How

Module: Context and Process Mapping. This file holds everything the segment's worker needs. The module-level plan is `../segment-plan.md`; do not read it for this segment.

Previous segment: Inside a Skill. It closes on: read your Skill's description alone and ask whether it says when to use it.
Next segment: Sharing Skills Safely. It opens on: a Skill sent as a zip file is edited by three colleagues, and one copy starts missing a check.
Refer to other segments by content or title, never by number. In narration, titles and taglines say "video", never "segment", and never mention weeks or stages.

## Learning outcome this segment serves

| LO | After this module, a learner can |
|---|---|
| 4 | Understand how to curate the context an agent needs (instructions, files, examples, and what to exclude), and package expert know-how into a reusable Skill |

## Topic and coverage

Topic 4, Curating Context and Packaging Expert Know-How. Subtopics in the inputs' wording (week and stage numbers are for the plan only):

- 4.1 The parts of good context: instructions, reference files and worked examples
- 4.2 What to exclude: outdated, duplicate, conflicting or sensitive material, and how context bloat and "lost in the middle" effects from Week 1 make answers worse
- 4.3 Making tacit knowledge explicit: experts work from experience they rarely write down, so packaging know-how means stating the steps, rules and judgment calls behind their decisions. For example:
  - Contract review: "this clause feels risky" → a list of clauses to accept, negotiate or reject, with the reason for each
  - Customer support: "I know when to escalate" → the conditions that send a case to a manager
  - Sales proposals: "a good proposal sounds like us" → a standard structure, tone rules and two strong past proposals
- 4.4 From GCS to Skill: Goal → description and purpose, Context → instructions and reference files, Success → checks the Skill runs before it finishes
- 4.5 When packaging creates value: the task repeats, the know-how sits with a few people, and mistakes are costly
- 4.6 Know-how, not a script: a Skill still gives the agent a goal and room to decide, and fixes only the steps the expert would never skip

| Subtopic | Scene |
|---|---|
| 4.1 | 3 |
| 4.2 | 4 |
| 4.3 | 5, 6 |
| 4.4 | 7 |
| 4.5 | 9 |
| 4.6 | 10 |

## Terms this segment defines

context curation, tacit knowledge, escalate (one clause).

## The experience it opens on

A shared drive is copied into a Skill and the answers get worse.

## The segment

- Job: choose what goes into a Skill and turn unwritten expert judgment into rules.
- Closes on: ask an expert about the last difficult case, and write down the cue that decided it, then the hand-off.
- Folded in: choosing a few varied worked examples (scene 3); who confirms conflicting expert rules (scene 5).
- Worked example (`example`): a software company's support desk. A senior agent's "I know when to escalate" becomes three written conditions and one exception. Illustrative.
- Examples other segments use, not to be reused: telecoms, network alarms, incident triage; retail, supplier product rows, catalogue clean-up; banking, loan certificates, covenant check; healthcare, discharge summaries, completeness audit; logistics, commercial invoices, customs codes; legal, supplier contracts, clause review; power and energy, connection requests, CRM log; claims intake at XYZ Insurer.
- Reason for reusing one (`example_reuse`): none.
- When the narration names a different example (a subtopic's own cases), the picture changes with it.

| Scene | Beat | Content signal | Kind | The one visual idea | Labels | Narration draws from | Provenance |
|---|---|---|---|---|---|---|---|
| 1 | experience | more files, worse answers | `cover` | A whole shared drive pours into a Skill folder and the reply card turns from clear to confused. | Whole shared drive; Worse answers | gemini, "not dumping every shared drive into" | one brief |
| 2 | agenda | agenda | `agenda` (5) | Numbered chips appear as each item is spoken; the definitions item shows its terms as pills. | Define context curation and tacit knowledge; Decide what to exclude; Turn expert judgment into rules; Map goal, context and success to a Skill; Decide how much freedom to leave | this plan | none |
| 3 | teaching | 4.1 | `definition` | Three parts slot into a small frame around the task, each with its own job. | Context curation; Instructions; Reference files; Worked examples | claude, "Good context is small, relevant and consistent"; gemini, "a small, diverse set of canonical examples" | two briefs |
| 4 | mechanism | 4.2 | `process` | Documents queue at the folder; outdated, duplicate, conflicting and sensitive ones are turned away and the context stays short. | Outdated; Duplicate; Conflicting; Sensitive | claude, "models do not use their context uniformly"; gemini, "Practitioners classify four failure modes" | three briefs |
| 5 | mechanism | 4.3, the method | `definition` | An interviewer asks about one past ticket, and hidden cues rise from the expert into a written rule with an exception. | Tacit knowledge; Last hard case; Cue; Written rule | gemini, "Critical Decision Method (CDM) (origin"; claude, "Escalate if a regulator is mentioned"; gemini, "Escalate immediately to Tier-2 Manager" | two briefs |
| 6 | mechanism | 4.3, three fields | `comparison` | Three vague statements each turn into the written form that replaces them. | Contract review; Customer support; Sales proposals; Said; Written | claude, "This clause feels risky"; gemini, "A good proposal sounds like us" | two briefs |
| 7 | mechanism | 4.4 | `comparison` | Goal, context and success each travel across to the place they occupy in a Skill. | Goal to description; Context to instructions, references; Success to final checks | claude, "GCS to Skill (Goal" | one brief, framework |
| 8 | click | self-checks | `number` | A model reviews its own work and the share of errors it flags swings from none to about three quarters; a script and a person take over the check. | None to three quarters; Script; Person | gemini, "prompting a model to audit its own prior"; claude, "No source shows they are dependable" | figure in one brief, MONITOR |
| 9 | mechanism | 4.5 | `process` | Three signals switch on one by one until packaging becomes worth the effort. | Task repeats; Few people know; Mistakes cost | gemini, "Packaging creates value when tasks repeat" | one brief; practice |
| 10 | mechanism | 4.6 | `process` | A ticket takes any of several routes to the goal, yet every route passes through two fixed gates. | Goal; Room to decide; Fixed steps | claude, "Match the level of specificity"; gemini, "grant high freedom (prose guidance)" | two briefs |
| 11 | summary, landing (beat) | recap | `summary` (5) | The points build one per line beside a small anchor from the running example, then all stay lit. | Small context, chosen; Conflicts stay out; Cases reveal judgment; Checks come from outside; Fix only essential steps | this plan | none |

MONITOR flags: self-correction figure (scene 8).
Pronunciations: GCS as letters.
Every made-up figure in the worked example is introduced as a case to consider, never as a reported result. Contradictions and the sides taken are in `../reconciliation.md`, section 4.

## Deferred: no scene, no narration

Hands-on exercises: "Claims Intake Process Mapping for XYZ Insurer", in full. Mentored Learning Session (MLS) Case Studies: none supplied. Also deferred: every brief passage about the exercise, such as "Hands-on lab context (Claims Intake Process Mapping" and "During the mentored session, students conducted", and every worked example set at XYZ Insurer.
