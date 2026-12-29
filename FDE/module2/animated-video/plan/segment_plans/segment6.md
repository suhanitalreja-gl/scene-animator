# Segment 6: Ten Cases, One Skill

Module: Context and Process Mapping. This file holds everything the segment's worker needs. The module-level plan is `../segment-plan.md`; do not read it for this segment.

Previous segment: Sharing Skills Safely. It closes on: hand your Skill to one colleague and stay silent; every question they ask is a missing line.
Next segment: Work That Fits Skills. It opens on: a client lists twelve processes to automate, and only some suit a single run.
Refer to other segments by content or title, never by number. In narration, titles and taglines say "video", never "segment", and never mention weeks or stages.

## Learning outcome this segment serves

| LO | After this module, a learner can |
|---|---|
| 6 | Understand how evaluating a Skill differs from evaluating a single prompt (does it load when it should, does it follow the required steps, does it hold up across different cases and users), using a 10-case rubric test set, but also recognize that you cannot yet see how others use a shared Skill, and so the rubric is only an indicator of how it performs in real use |

## Topic and coverage

Topic 6, Evaluating Skills. Subtopics in the inputs' wording (week and stage numbers are for the plan only):

- 6.1 What carries over from Week 1: gold test sets, fact-level precision and recall, and hallucination checks
- 6.2 What is different: a Skill is tested on whether it loads for the right tasks, follows the required steps and holds up across cases and users, not only on whether one answer is correct
- 6.3 The 10-case rubric test set: typical cases, edge cases, and cases where the Skill should not be used
- 6.4 Scoring with a rubric: what a good answer must contain, pass or fail per criterion, and comparing results with and without the Skill
- 6.5 Tracing a failure to its fix: in Week 1 you looked for a missing G, C or S; now you also check the description, the instructions, the reference files and the examples, then rerun all 10 cases
- 6.6 The limits of Stage 1: no observability yet, so teammate feedback and spot checks fill the gap

| Subtopic | Scene |
|---|---|
| 6.1 | 3 |
| 6.2 | 4 |
| 6.3 | 5 |
| 6.4 | 6 |
| 6.5 | 8 |
| 6.6 | 9 |

## Terms this segment defines

rubric, should-not-load case; gold test set, precision and recall used as standard terms.

## The experience it opens on

A Skill gives a perfect answer in the demo and never loads for a colleague.

## The segment

- Job: test whether a Skill loads, follows its steps and holds up, and read the score honestly.
- Closes on: write the two cases where your Skill should stay silent before the eight where it should work, then the hand-off.
- Folded in: three runs per case (scene 5); shared blind spots of a model grader (scene 6); the SkillsBench result (scene 6).
- Worked example (`example`): a freight broker. A Skill proposes six-digit customs codes for invoice items; a licensed broker reviews them. Ten cases: with the Skill 8 pass, without it 5. Illustrative.
- Examples other segments use, not to be reused: telecoms, network alarms, incident triage; retail, supplier product rows, catalogue clean-up; banking, loan certificates, covenant check; software support, tickets, escalation rules; healthcare, discharge summaries, completeness audit; legal, supplier contracts, clause review; power and energy, connection requests, CRM log; claims intake at XYZ Insurer.
- Reason for reusing one (`example_reuse`): none.
- When the narration names a different example (a subtopic's own cases), the picture changes with it.

| Scene | Beat | Content signal | Kind | The one visual idea | Labels | Narration draws from | Provenance |
|---|---|---|---|---|---|---|---|
| 1 | experience | the demo passes, the Skill stays idle | `cover` | A Skill answers well for its author, then sits unopened beside a colleague's similar request. | Works in the demo; Never loads | claude, "A Skill can fail before it answers" | one brief |
| 2 | agenda | agenda | `agenda` (5) | Numbered chips appear as each item is spoken; the definitions item shows its terms as pills. | Define rubric and should-not-load case; Test loading, steps and consistency; Build a ten-case test set; Read what ten cases prove; Trace a failure to its file | this plan | none |
| 3 | teaching | 6.1 | `definition` | A ring labelled answer checks holds three known tests around one customs code. | Gold test set; Precision and recall; Hallucination check | claude, "Gold sets, precision and recall"; gemini, "Evaluating a Skill requires testing more" | two briefs |
| 4 | mechanism | 6.2 | `process` | An invoice passes three gates before the answer is judged, and each gate can stop it. | Did it load?; Were steps followed?; Does it hold up? | claude, "Test triggering, step adherence and outcomes"; gemini, "Rigorous Skill evaluation checks four layers" | three briefs |
| 5 | mechanism | 6.3 | `definition` | Ten case cards sort into groups of five, three and two; the last two leave the Skill closed. | Five typical; Three edge; Two should-not-load | claude, "An illustrative mix: 5 typical"; gemini, "use a stratified mix of 5 typical" | two briefs |
| 6 | mechanism | 6.4 | `comparison` | The same ten cases run on two sides; each criterion shows pass or fail, and the totals settle at 5 and 8. | Without the Skill; With the Skill; 5 of 10; 8 of 10 | claude, "Pass rates rose from 33.9% to 50.5%"; gemini, "Write rubric criteria as observable binary" | three briefs, MONITOR |
| 7 | click | what ten cases prove | `number` | The score 8 of 10 widens into a band from 44% to 97%; 10 of 10 still leaves a band starting at 69%. | 8 of 10; 44% to 97%; 10 of 10; From 69% | claude, "Ten cases catch gross failure"; gemini, "Even 10/10 leaves true pass rate" | two briefs |
| 8 | mechanism | 6.5 | `process` | A failed case travels to the file that caused it, the file changes, and all ten cases run again. | Description; Instructions; Reference files; Examples; Rerun all ten | gemini, "Symptom-to-Fix Diagnosis Matrix"; claude, "Over-broad `description`" | two briefs |
| 9 | mechanism | 6.6 | `comparison` | The author sees the ten test cases clearly and colleagues' daily runs as closed boxes; feedback and spot checks open a few. | Visible: test cases; Hidden: daily use; Feedback; Spot checks | gemini, "an author cannot see how often teammates" | one brief |
| 10 | summary, landing (beat) | recap | `summary` (5) | The points build one per line beside a small anchor from the running example, then all stay lit. | Loading comes first; Ten cases, three kinds; Compare with and without; Ten cases only indicate; Fix, then rerun all | this plan | none |

MONITOR flags: SkillsBench (scene 6).
Pronunciations: SkillsBench as "skills bench"; HS as letters.
Every made-up figure in the worked example is introduced as a case to consider, never as a reported result. Contradictions and the sides taken are in `../reconciliation.md`, section 4.

## Deferred: no scene, no narration

Hands-on exercises: "Claims Intake Process Mapping for XYZ Insurer", in full. Mentored Learning Session (MLS) Case Studies: none supplied. Also deferred: every brief passage about the exercise, such as "Hands-on lab context (Claims Intake Process Mapping" and "During the mentored session, students conducted", and every worked example set at XYZ Insurer.
