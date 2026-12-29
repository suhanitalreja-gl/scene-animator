# Segment 5: Sharing Skills Safely

Module: Context and Process Mapping. This file holds everything the segment's worker needs. The module-level plan is `../segment-plan.md`; do not read it for this segment.

Previous segment: Writing Down Know-How. It closes on: ask an expert about the last difficult case, and write down the cue that decided it.
Next segment: Ten Cases, One Skill. It opens on: a Skill gives a perfect answer in the demo and never loads for a colleague.
Refer to other segments by content or title, never by number. In narration, titles and taglines say "video", never "segment", and never mention weeks or stages.

## Learning outcome this segment serves

| LO | After this module, a learner can |
|---|---|
| 5 | Understand how to version and publish a Skill in Git, with instructions clear enough for a teammate to use it without your help, and with limits on what it can read and send |

## Topic and coverage

Topic 5, Versioning, Publishing and Sharing Skills. Subtopics in the inputs' wording (week and stage numbers are for the plan only):

- 5.1 Versioning a Skill in Git: what changed, why, and how to go back to a version that worked
- 5.2 Writing for a teammate: when to use the Skill, what inputs it needs, what output to expect and what it does not do
- 5.3 Ownership: who approves changes, and how users get the latest version
- 5.4 Sharing safely: limits on what a Skill can read and send, approved tools only, and no client data or keys in shared files

| Subtopic | Scene |
|---|---|
| 5.1 | 3 |
| 5.2 | 4 |
| 5.3 | 5 |
| 5.4 | 7, 8 |

## Terms this segment defines

release tag, Skill owner, enforced limit, sandbox (one clause).

## The experience it opens on

A Skill sent as a zip file is edited by three colleagues, and one copy starts missing a check.

## The segment

- Job: version, document, own and limit a Skill that other people depend on.
- Closes on: hand your Skill to one colleague and stay silent; every question they ask is a missing line, then the hand-off.
- Folded in: pinned dependencies (scene 8); platform-level distribution (scene 6).
- Worked example (`example`): a hospital. The `discharge-audit` Skill checks draft discharge summaries for missing medication details before a doctor signs. Test files are synthetic. Illustrative.
- Examples other segments use, not to be reused: telecoms, network alarms, incident triage; retail, supplier product rows, catalogue clean-up; banking, loan certificates, covenant check; software support, tickets, escalation rules; logistics, commercial invoices, customs codes; legal, supplier contracts, clause review; power and energy, connection requests, CRM log; claims intake at XYZ Insurer.
- Reason for reusing one (`example_reuse`): none.
- When the narration names a different example (a subtopic's own cases), the picture changes with it.

| Scene | Beat | Content signal | Kind | The one visual idea | Labels | Narration draws from | Provenance |
|---|---|---|---|---|---|---|---|
| 1 | experience | copies drift apart | `cover` | One zipped Skill goes to three colleagues; the copies change separately and one loses a check. | Three copies; One missing check | gemini, "Once a second teammate depends on a Skill" | one brief |
| 2 | agenda | agenda | `agenda` (4) | Numbered chips appear as each item is spoken; the definitions item shows its terms as pills. | Define release tag, owner and enforced limit; Write instructions a teammate can follow; Trace a change from request to update; Separate written rules from enforced limits | this plan | none |
| 3 | teaching | 5.1 | `process` | Commits line up with what changed and why; a bad release appears and the marker returns to the last good tag. | Release tag; What changed; Why; Roll back | gemini, "Updates reach teammates via git pull"; claude, "Treat a Skill as code" | three briefs |
| 4 | mechanism | 5.2 | `excerpt` | A ten-line README for discharge-audit with four callouts. | When to use; Inputs needed; Output to expect; Not covered | gemini, "To be usable without the author's help"; claude, "Explain exactly when this skill should" | two briefs |
| 5 | mechanism | 5.3 | `process` | A change request travels to the owner, is approved and tagged, and each user's copy updates. | Request; Owner approves; New tag; Users update | claude, "Treat a Skill as code: review it"; gemini, "CODEOWNERS requires review" | two briefs |
| 6 | click | written rules against enforced limits | `comparison` | A hidden instruction in a document walks past a written rule, then stops at a closed permission gate. | Written rule; Enforced limit | gemini, "Writing "do not exfiltrate data" inside"; claude, "The runtime, not the Skill's text" | two briefs |
| 7 | mechanism | 5.4, read and send | `process` | The Skill sits in a sandbox: one approved folder opens for reading, one approved tool runs, and the outbound path is closed. | Read one folder; Approved tools; No outbound traffic | gemini, "Sandboxing & Network Egress"; claude, "Real enforcement comes from tool approval" | two briefs |
| 8 | mechanism | 5.4, shared files | `number` | A counter reaches 26.1% of scanned skills; a patient record and a key are then stopped at the repository door. | 26.1% vulnerable; No client data; No keys | claude, "26.1% of skills contain at least one"; gemini, "leaking PII into Git history" | two briefs, MONITOR |
| 9 | summary, landing (beat) | recap | `summary` (4) | The points build one per line beside a small anchor from the running example, then all stay lit. | Tags make rollback possible; Instructions replace the author; One owner approves changes; The runtime enforces limits | this plan | none |

MONITOR flags: vulnerability scan (scene 9).
Pronunciations: SKILL.md as "skill dot M D"; README as "read me".
Every made-up figure in the worked example is introduced as a case to consider, never as a reported result. Contradictions and the sides taken are in `../reconciliation.md`, section 4.

## Deferred: no scene, no narration

Hands-on exercises: "Claims Intake Process Mapping for XYZ Insurer", in full. Mentored Learning Session (MLS) Case Studies: none supplied. Also deferred: every brief passage about the exercise, such as "Hands-on lab context (Claims Intake Process Mapping" and "During the mentored session, students conducted", and every worked example set at XYZ Insurer.
