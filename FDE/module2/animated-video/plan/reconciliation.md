# Reconciliation: Week 2, Context and Process Mapping

Briefs: `research-brief-chatgpt` (ChatGPT), `research-brief-claude` (Claude), `research-brief-gemini` (Gemini). Passages are cited by their first words.

Reliability. The Claude and Gemini briefs cite a dated source for almost every claim and lead wherever they disagree with ChatGPT. The ChatGPT brief gives no URLs, uses Wikipedia for definitions, and reports events that never took place ("During the mentored session, students conducted", "In our surveys of AI teams"). Nothing rests on it alone.

## 1. Claims in every brief

- Model output varies between runs of the same request, so one good answer is one sample.
- A prompt stored as a Markdown file can be reviewed, compared in Git and reused with new inputs.
- A Skill is a folder built around a SKILL.md file, with optional supporting files, loaded when a task needs it.
- More context does not guarantee a better answer; long, irrelevant or conflicting material degrades results.
- Skills belong in version control, and third-party Skills need review because they can carry malicious content.
- A Skill is evaluated by running the same tasks with it and without it, and by checking whether it loaded.
- Elapsed time in a process is largely waiting, so processing time and waiting time are measured separately.

## 2. Claims in two briefs

All are in Claude and Gemini and missing from ChatGPT, unless marked.

- Loading has three stages: name and description (about 100 tokens a Skill), the body (under 5,000 tokens advised), then supporting files.
- `name` and `description` are the required fields; the name matches the folder; the description runs to 1,024 characters.
- Skills launched in October 2025, became an open standard in December 2025, and moved to the Agentic AI Foundation on 22 October 2026.
- SkillsBench (2026): curated Skills raised the mean pass rate from 33.9% to 50.5% across 18 configurations.
- Prompt format changes accuracy, and no format is best everywhere (He et al., 2024).
- 26.1% of scanned skills contained at least one vulnerability (January 2026).
- Text in a Skill does not enforce a limit. Permissions, sandboxing and network rules do.
- `allowed-tools` pre-approves tools; it does not block the others.
- 8 of 10 has an exact 95% interval of about 44% to 97%; 10 of 10 has a lower bound of about 69%. No source endorses 10 as a sample size.
- A 5 typical, 3 edge, 2 should-not-load mix is each brief's own illustration.
- "One-shot execution" in this sense is the program's own term.
- Human review time, far more than token price, decides whether a Skill saves money.
- Claude Sonnet 5.6 list price: 2 dollars per million input tokens, 10 per million output, 0.10 cached.
- Experts leave out a large part of their decisions when they describe their work.
- Self-checks by the same model are not dependable; use a script or a person.

## 3. Claims in one brief

| Claim | Brief | Use |
|---|---|---|
| Five models at temperature 0 varied by up to 15% in accuracy across runs (Atil et al., 2024) | Claude | Kept, with owner and date |
| Batching on shared servers breaks repeatability at temperature 0 (Thinking Machines Lab, September 2025) | Gemini | Kept as the mechanism |
| Rewriting whole Skills for each task raised one agent's loading rate from 44% to 72% (April 2026 preprint; the brief credits descriptions, corrected from the paper, section 4.2) | Claude | Kept, MONITOR |
| Models flagged 0% to 76.7% of the wrong claims planted in their own reasoning (2026 preprint, nine models; the brief says 0% to 23.3%, corrected from the paper, Table 2) | Gemini | Kept, MONITOR |
| Four failure modes of context: poisoning, distraction, confusion, clash | Gemini | Kept as plain description, labels dropped |
| Critical decision method: interview an expert on a real, difficult past case | Gemini (Claude lists it unread) | Kept as a technique |
| Service work spends over 90% of elapsed time waiting (George, 2003) | Gemini | Figure left out: a 2003 source cannot describe current processes |
| Buy standard functions, build where rules are proprietary (Rasa) | Gemini | Kept as reasoning, no figures |
| 47% of AI-using proposal teams respond faster (Loopio, vendor survey, 2026) | Gemini | Left out: teaches nothing about fit |
| "What once took a day, we can now accomplish in an hour" | ChatGPT | Left out: vendor testimonial |

## 4. Contradictions

| Subject | Readings | Side taken |
|---|---|---|
| Cycle time | ChatGPT: "Cycle Time** (active processing duration)". Claude: "Kanban tools define cycle time as elapsed time including waits". Gemini: "Sources disagree on this definition" | The term is not taught. Lead time equals touch time plus waiting time, with start and end events stated |
| Skill metadata file | ChatGPT: "metadata (like expected inputs/outputs) in `SKILL.yaml`". Claude and Gemini: frontmatter inside SKILL.md | Frontmatter inside SKILL.md, per the specification |
| Gemini support | ChatGPT: "No official Skill system yet". Claude and Gemini document `gemini skills install` | Supported. Narration names no per-vendor support table |
| First loading stage | Specification: name and description. Both: Codex CLI from 0.176.0 lists names and locations by default | The specification's behaviour; the exception goes in provenance as MONITOR |
| 26.1% vulnerable | Claude: Liu et al., 31,132 skills. Gemini: attributed to SafeDep, no sample size | Liu et al., the primary study with a population |
| Experts omit 70% of decisions | Gemini: "experts omit roughly 70%". Claude: a practitioner "could not trace the 70% figure to one study" | "A large share", no figure |
| SkillsBench v1 | Claude: 16 of 84 tasks got worse. Gemini: 18 of 84 | Neither figure is used; v4 pass rates only |
| Lost in the middle | ChatGPT: well documented. Claude: status on current models unresolved | Length and distractors degrade results; position is described as a risk |
| OpenAI prices | Claude: gpt-6.1-terra at 1 and 5 dollars. Gemini: GPT-5.6 Terra at 2 and 12 dollars | Different models. Neither is used |

## 5. MONITOR flags

- Claude Sonnet 5.6 list price, December 2026, behind the nine-cent run cost.
- Skill specification: about 100 tokens a Skill at startup, body under 5,000 tokens, description up to 1,024 characters.
- Stewardship of the Skill format by the Agentic AI Foundation since 22 October 2026.
- SkillsBench 33.9% to 50.5%.
- Loading rate 44% to 72% (single preprint).
- Self-correction 0% to 76.7% (single preprint).
- 26.1% of 31,132 skills vulnerable.

## 6. Genuine reversals

1. Temperature 0 does not make output repeatable.
2. Markdown is the right file format for people and Git, and it is not proven to raise accuracy.
3. A relevant Skill can stay unloaded.
4. A model asked to check its own work misses most of its own errors.
5. "Do not send data" written in a Skill enforces nothing.
6. A perfect score on ten cases is compatible with a true pass rate near 69%.
7. The model is the cheapest part of the task; review time decides the saving.
8. Making a working step faster barely moves the end-to-end time when most of it is waiting.

## 7. Learning outcomes and topics

ChatGPT rates general claims High or Medium and never rates the outcomes, so its column gives the nearest claim.

| LO | ChatGPT | Claude | Gemini |
|---|---|---|---|
| 1 | Medium | Partly supported (runs and wording measured, people not) | Supported |
| 2 | High (reuse) | Partly supported (run variance remains) | Partly supported (Markdown accuracy) |
| 3 | High | Supported | Supported |
| 4 | High | Supported | Supported |
| 5 | High (vetting) | Supported, with limits partly supported | Supported, with limits partly supported |
| 6 | High (metrics) | Supported, 10 not supported as a size | Supported |
| 7 | Medium | Partly supported | Partly supported |
| 8 | High (definitions) | Partly supported | Supported |

Conventions and partly supported topic claims, stated in narration as practice:

- 3.5 the four-way choice, and 4.4 the mapping from GCS to a Skill, are teaching frameworks.
- 4.4 "checks the Skill runs before it finishes" holds for scripts and outside checks. The narration says so.
- 5.4 "limits on what a Skill can read and send" holds only where the runtime enforces them. The narration says so.
- 6.3 ten cases is a starting size for finding obvious failures.
- 7.1 one-shot execution is defined where it is used.
- 7.4 the missing review is the disqualifier; volume multiplies the damage.
- 8.1 "most FDE work" has no measurement behind it. The narration says an FDE is usually asked to improve a process that already exists, with no share or ranking.
