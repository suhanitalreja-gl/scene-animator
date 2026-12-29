# Provenance: Segment 5, Sharing Skills Safely

Module: Context and Process Mapping. Documents cited: research-brief-chatgpt, research-brief-claude, research-brief-gemini.
Scene numbers match the scenes in the video. Agreement counts how many documents carry the claim. Fill the last column during audit.

## Claims by scene

| Scene | Claim | Documents | Agreement | Source as cited | Contradiction | MONITOR | Human check |
|---|---|---|---|---|---|---|---|
| 1 | A Skill that a second person depends on becomes shared infrastructure that needs version control, documentation, an owner and enforced limits (the three copies are an illustrative case) | research-brief-gemini | 1 | not cited in the document |  |  | |
| 3 | Skills live in Git, versions pin to commits or tags, and a team can roll back to an earlier version | research-brief-gemini, research-brief-claude, research-brief-chatgpt | 3 | https://github.com/mjun0812/skills/blob/main/docs/skill-distribution-comparison.md 2026-12-07 |  |  | |
| 3 | The hospital discharge-audit Skill and its versions 1.1 and 1.2 (illustrative case; the version numbers and the fault are invented for teaching) | research-brief-gemini | 1 | not cited in the document |  |  | |
| 4 | Teammate instructions state when to use the Skill, its inputs, its expected output and what it does not do | research-brief-gemini, research-brief-claude | 2 | https://agentskills.io/specification 2026-08-04 |  |  | |
| 4 | The discharge-audit README, including no clinical orders and no diagnoses (illustrative case) | research-brief-gemini | 1 | not cited in the document |  |  | |
| 5 | Treat a Skill as code, with review and a named owner; CODEOWNERS requires the owner’s review | research-brief-claude, research-brief-gemini | 2 | not cited in the document |  |  | |
| 5 | Updates reach users by git pull, plugins or an organisation-managed platform | research-brief-gemini, research-brief-claude | 2 | https://www.aipm-registry.com/guides/share-claude-skills-with-team 2026-10-07 |  |  | |
| 5 | The pharmacist, the nurse and the allergy check (illustrative case) | research-brief-gemini | 1 | not cited in the document |  |  | |
| 6 | Instructions in a Skill are context and can be overridden by injected text; host permissions, sandboxing and network rules enforce limits | research-brief-gemini, research-brief-claude | 2 | https://code.claude.com/docs/en/permissions 2026-12-29 | The topic’s own wording says a Skill is shared with "limits on what a Skill can read and send", which can be read as limits written into the Skill. |  | |
| 6 | The hidden instruction in a draft summary (illustrative case) | research-brief-gemini | 1 | not cited in the document |  |  | |
| 7 | Read-only file access, tool approval and blocked network egress are enforced by the host runtime | research-brief-gemini, research-brief-claude | 2 | https://safedep.io/blog/agent-skills-threat-model 2026-01-23 |  |  | |
| 7 | The allowed-tools field pre-approves tools and is not a deny list; it is experimental and depends on the host | research-brief-claude, research-brief-gemini | 2 | https://docs.github.com/en/enterprise-cloud@latest/copilot/how-tos/copilot-on-github/customize-copilot/customize-cloud-agent/add-skills 2026-12-29 |  |  | |
| 7 | The sandbox settings for discharge-audit (illustrative case) | research-brief-gemini | 1 | not cited in the document |  |  | |
| 8 | 26.1% of 31,132 skills contained at least one vulnerability, as flagged by an automated detector (precision 86.7%, recall 82.5%) | research-brief-claude, research-brief-gemini | 2 | https://arxiv.org/abs/2601.10338 2026-01-15 | The Gemini brief credits the figure to SafeDep, with no sample size: "SafeDep (January 23, 2026) reported 26.1% of analyzed skills contained at least one vulnerability". | yes | |
| 8 | No client data or keys in shared files; scan before commit, since a leak persists in Git history | research-brief-gemini, research-brief-claude | 2 | not cited in the document |  |  | |
| 8 | Pin script dependencies to exact versions, because an unpinned one can change after approval | research-brief-gemini | 1 | https://safedep.io/blog/agent-skills-threat-model 2026-01-23 |  |  | |

## Single-source claims

- Scene 1: A Skill that a second person depends on becomes shared infrastructure that needs version control, documentation, an owner and enforced limits (the three copies are an illustrative case) (research-brief-gemini)
- Scene 3: The hospital discharge-audit Skill and its versions 1.1 and 1.2 (illustrative case; the version numbers and the fault are invented for teaching) (research-brief-gemini)
- Scene 4: The discharge-audit README, including no clinical orders and no diagnoses (illustrative case) (research-brief-gemini)
- Scene 5: The pharmacist, the nurse and the allergy check (illustrative case) (research-brief-gemini)
- Scene 6: The hidden instruction in a draft summary (illustrative case) (research-brief-gemini)
- Scene 7: The sandbox settings for discharge-audit (illustrative case) (research-brief-gemini)
- Scene 8: Pin script dependencies to exact versions, because an unpinned one can change after approval (research-brief-gemini)

## Contradictions and the side taken

- Scene 6: Instructions in a Skill are context and can be overridden by injected text; host permissions, sandboxing and network rules enforce limits. Contradiction: The topic’s own wording says a Skill is shared with "limits on what a Skill can read and send", which can be read as limits written into the Skill.. Side taken: Text in a Skill enforces nothing; the runtime does (program owner decision).
- Scene 8: 26.1% of 31,132 skills contained at least one vulnerability, as flagged by an automated detector (precision 86.7%, recall 82.5%). Contradiction: The Gemini brief credits the figure to SafeDep, with no sample size: "SafeDep (January 23, 2026) reported 26.1% of analyzed skills contained at least one vulnerability".. Side taken: Liu et al., the primary study with a stated population, named by its title.

## MONITOR flags

- Scene 8: 26.1% of 31,132 skills contained at least one vulnerability, as flagged by an automated detector (precision 86.7%, recall 82.5%)

## Topic and learning outcomes

- Topic: Versioning, Publishing and Sharing Skills: versioning a Skill in Git; writing for a teammate; ownership; sharing safely
- Learning outcome: LO5. Understand how to version and publish a Skill in Git, with instructions clear enough for a teammate to use it without your help, and with limits on what it can read and send (ChatGPT brief High for vetting; Claude and Gemini briefs Supported, with limits partly supported)
