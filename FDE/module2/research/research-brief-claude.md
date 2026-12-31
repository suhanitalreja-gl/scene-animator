# Research brief: Week 2, Context and Process Mapping (AI FDE Program, Stage 1)

Scope note. The evidence supports the unit's argument with three corrections. First, a Skill is an open, multi-vendor format that loads in stages, and it does not reliably load just because a task is relevant. Second, limits written into a Skill are not enforced by the Skill; only tool permissions, sandboxing and network rules enforce them. Third, a 10-case rubric has a wide uncertainty range, and no source names 10 as a standard sample size. This brief covers the eight conceptual topics of Week 2 for a curriculum team and an automated build step. Research date: 2026-12-29. Product window: on or after 2026-06-29. Evidence window: on or after 2025-12-29. Illustrative numbers are labelled as such. Nothing here is a finding about XYZ Insurer. Mentored session: none supplied.

## 1. Scope and coverage

**Bottom line**
- **What a Skill is.** A Skill is a folder with a SKILL.md file. It loads in three stages: name and description, then body, then supporting files. Anthropic donated the format to the Linux Foundation's Agentic AI Foundation on 2026-10-22. Claude, Codex/ChatGPT, GitHub Copilot, Gemini CLI and Microsoft Foundry (preview) document support.
- **Do Skills help?** In SkillsBench, curated Skills raised average agent pass rates from 33.9% to 50.5%. Gains shrink when agents must find the Skill themselves. Self-generated Skills did not help. So evaluation must test loading, and must compare runs with and without the Skill.
- **What the hypothesis needs.** Lean definitions treat processing time as a small fraction of lead time. Faster form-reading shortens end-to-end time only if reading is on the critical path. The XYZ hypothesis must be tested on the log before anything is built.

**Where each learning outcome is covered:**
- LO1: sections 3.1, 8
- LO2: 3.2, 4, 8
- LO3: 3.3, 4, 8
- LO4: 3.4, 6, 8
- LO5: 3.5, 4, 8
- LO6: 3.6, 6, 8
- LO7: 3.7, 5, 8
- LO8: 3.8, 6, 8

**Assumed from Week 1, not re-taught:**
- GCS (the program's teaching framework)
- Gold sets, precision and recall, hallucination checks
- Repeated runs, and tracing a fault to G, C or S
- Context bloat and lost-in-the-middle
- The decision framework and the Discovery Brief

## 2. Concept map

| # | Concept | Type |
|---|---|---|
| 1 | Run and wording variance; error compounding | conceptual |
| 2 | Prompt file; fixed vs run-time inputs; Markdown | conceptual |
| 3 | Skill = folder + SKILL.md; progressive disclosure | conceptual |
| 3a | Folders, triggers, status per agent | platform-specific |
| 4 | Context curation; context rot; tacit knowledge; degrees of freedom | conceptual |
| 5 | Versioning, pinning; enforced vs instructed limits | conceptual / platform-specific |
| 6 | Triggering, paired evaluation, small-sample uncertainty | conceptual |
| 7 | One-shot execution fit; cost per task | conceptual |
| 8 | Current-state map; lead, cycle, processing, waiting time; baseline; target KPI | conceptual |
| H | Claims intake: system prompt in code, Python log analysis, COO problem statement | hands-on |
| M | Mentored-session case | none supplied |

## 3. Topic sections

### 3.1 The limits of one-off prompting (Topic 1, LO1)

**Idea.** A prompt that worked once is one data point. Identical runs can disagree, and small wording or format changes shift accuracy. In a chain of steps, early errors carry forward.

**Mechanism.** Three things drive this:
- Inference is not fully deterministic, even at temperature 0.
- Models respond to spurious format features.
- In a chain, each step conditions on earlier outputs, including any errors.

**Evidence.**
- **Identical runs.** Five LLMs ran eight tasks, 10 runs each at temperature 0. Accuracy varied by "up to 15%" across runs, and the gap between best and worst possible performance reached up to 70% [source: https://arxiv.org/abs/2408.04667, published 2024-08, accessed 2026-12-29]. This is the foundational quantification, and newer work confirms it.
- **Newer confirmation.** Nicholson re-ran identical prompts at temperature 0.0. The mean fraction of unique outputs was 0.240 for gpt-4o-mini-20250501 and 0.093 for llama3.1-8b. Mean Jaccard similarity was 0.89 and 0.97 respectively [source: https://arxiv.org/pdf/2601.19934v1, published 2026-01-12, accessed 2026-12-29].
- **Format.** Sclar et al. (ICLR 2024) found up to 76 points of accuracy difference for LLaMA-2-13B across meaning-equivalent formats (median spread 7.5), and up to 56 points for GPT-3.5 [source: https://openreview.net/forum?id=RIu5lyNXjT, published 2024, accessed 2026-12-29]. This is the canonical study, and no replacement was found.
- **Chains.** "Per-step accuracy of models degrades as the number of steps increases". Models are "more likely to make mistakes when the context contains their errors" [source: https://arxiv.org/abs/2509.09677, published 2025-09-11, last updated 2026-03-13, accessed 2026-12-29].
- **Arithmetic.** If each step succeeds with probability p, n steps succeed with p^n:
  - 0.95^10 ≈ 0.60
  - 0.99^10 ≈ 0.90
  - 0.95^20 ≈ 0.36

  This assumes independent steps, equal error rates and no error-catching. Self-conditioning makes real chains worse than this; checks between steps make them better.
- **Lost prompts.** No measured study exists. Microsoft gives a vendor rationale: guidelines embedded "in each agent's system prompt or code" create duplication [source: https://learn.microsoft.com/en-us/azure/foundry/agents/how-to/tools/skills, published undated, last updated 2026-12-06, accessed 2026-12-29].
- **When one-off is right.** Not measured. agentskills.io advises building Skills from "a hands-on task" that already worked [source: https://agentskills.io/skill-creation/best-practices, published undated, accessed 2026-12-29].

**XYZ example (illustrative).**
- Start: three handlers each reword a claim-summary prompt.
- Input: the same 5 forms.
- Output: summaries that disagree on which checklist items are missing.
- What could go wrong: the model is blamed for what is really prompt variance.

**Retail e-commerce example (illustrative).**
- Start: ad-hoc prompts written per batch.
- Input: a 2,000-row catalogue CSV.
- Output: inconsistent descriptions.
- What could go wrong: some batches get size fields wrong, and returns rise.

**Misreads.**
- Temperature 0 is not deterministic.
- p^n is arithmetic, not a measurement.

**Quotable line.** "none of the LLMs consistently delivers repeatable accuracy across all tasks" (Atil et al., arXiv 2408.04667).

### 3.2 Reusable prompt files and Markdown (Topic 2, LO2)

**Idea.** A file fixes the standing instructions, and only case inputs change at run time. Plain text can be reviewed and diffed in Git.

**Mechanism.** A file removes wording variance, but not inference variance, and format still affects the model.

**Evidence.**
- **Format affects results.** Using plain text, Markdown, JSON and YAML versions of the same content, GPT-3.5-turbo varied "by up to 40%" on code translation; GPT-4 was "more robust" [source: https://arxiv.org/abs/2411.10541, published 2024-11-15, accessed 2026-12-29].
- **Markdown is not proven best.** No study shows it is. Teach "readable and diffable; test the format on your model".
- **The Skill specification.** It requires YAML frontmatter plus a Markdown body with "no format restrictions". It advises keeping SKILL.md under 500 lines, with detail moved into referenced files [source: https://agentskills.io/specification, published undated, accessed 2026-12-29].
- **Anthropic agrees.** It gives the same 500-line advice, because "every token competes with conversation history and other context" [source: https://docs.claude.com/en/docs/agents-and-tools/agent-skills/best-practices, published undated, accessed 2026-12-29].

**XYZ example (illustrative).**
- Start: claims-summary.md is saved in Git.
- Input: one form and a claim ID per run.
- Output: comparable summaries across the 20 samples.
- What could go wrong: an inline 30-point checklist bloats the file, and the file runs only when someone remembers it.

**IT operations example (illustrative).**
- Start: postmortem.md holds headings, steps and a severity table.
- Input: the incident timeline, passed at run time.
- Output: a draft postmortem.
- What could go wrong: a wide table is mis-parsed (untested; see section 10).

**Misread.** Markdown is a readability choice, not a proven accuracy boost.

**Quotable line.** "different formats can significantly affect model performance" (He et al., arXiv 2411.10541).

### 3.3 What a Skill really is (Topic 3, LO3)

**Idea.** A Skill is a folder of know-how for one kind of task. The agent first sees only the name and description, and loads the rest when needed.

**Mechanism (progressive disclosure).**
- Metadata (about 100 tokens): name and description, loaded at startup for all Skills.
- Instructions (under 5,000 tokens recommended): the body, loaded on activation.
- Resources: scripts/, references/ and assets/, loaded only when required.

The catalogue costs "~50-100 tokens per skill" [source: https://agentskills.io/integrate-skills, published undated, accessed 2026-12-29].

**Specification.**
- `name`: 1-64 characters, lowercase letters, digits and hyphens. No leading, trailing or consecutive hyphens. Must match the folder name.
- `description`: 1-1024 characters, saying what the Skill does and when to use it.
- Optional fields: `license`, `compatibility` (max 500 characters), `metadata`, and `allowed-tools` ("Experimental").
- Files: SKILL.md is required; scripts/, references/ and assets/ are optional. Keep references one level deep.
- Validation: `skills-ref validate`.

[source: https://agentskills.io/specification, published undated, accessed 2026-12-29].

**History.**
- Anthropic launched Skills in October 2025 and "published the standard in December 2025". It donated the standard to the Agentic AI Foundation (AAIF) on 2026-10-22 [source: https://www.anthropic.com/news/donating-agent-skills-to-the-agentic-ai-foundation, published 2026-10-22, accessed 2026-12-29].
- The Linux Foundation's release the same day said AAIF "announced four new projects: Agent Skills, contributed by Anthropic; Open Responses, contributed by OpenAI; OpenEnv, contributed by Hugging Face; and OpenSandbox, contributed by Alibaba". It added that AAIF "has grown from three projects to 10 in its first year" [source: https∶//www·linuxfoundation.org/press/agentic-ai-foundation-announces-four-new-projects-agent-skills-open-responses-openenv-and-opensandbox, published 2026-10-22, accessed 2026-12-29].
- The donation covered the name, logo, GitHub organisation and domain [source: https://www.ai-360.online/anthropic-puts-agent-skills-into-neutral-governance/, published 2026-10-23, accessed 2026-12-29]. Anthropic states that "Engineers from Anthropic, Google, OpenAI, and other companies will maintain the standard as individuals, with David Soria Parra and Mahesh Murag as Lead Maintainers" [source: https://www.anthropic.com/news/donating-agent-skills-to-the-agentic-ai-foundation, published 2026-10-22, accessed 2026-12-29].

**Choosing or missing a Skill.**
- The description is "the primary mechanism agents use to decide whether to load a skill". An under-specified description won't trigger; an over-broad one triggers wrongly [source: https://agentskills.io/skill-creation/optimizing-descriptions, published undated, accessed 2026-12-29].
- Pass rates "degrade as evaluation settings become more realistic". Refining descriptions raised Claude's loading rate from 44% to 72% [source: https://arxiv.org/html/2604.04323, published 2026-04, accessed 2026-12-29].
- Claude Opus 4.6 fell from 51.2% with curated skills to 40.1% when it had to retrieve from 34,000 skills [source: https://arxiv.org/pdf/2609.38822, published 2026-09, accessed 2026-12-29].

**Decision table (teaching framework; conditions are this brief's synthesis).**
| Approach | Use when | Move on when |
|---|---|---|
| One-off prompt | Task is new or non-repeating | It recurs, or others need it |
| Prompt file | It repeats, and one file and one person suffice | It needs references or scripts, or must load unprompted |
| Skill | Repeated, shared judgment task | Steps must run identically, at volume, across systems, or with waits (Week 3) |
| GenAI workflow | Fixed, deterministic orchestration | Out of scope (Week 3) |

**How a Skill differs from neighbours.**
- Always-loaded files such as AGENTS.md apply on every run [source: https://developers.openai.com/codex/skills, published undated, accessed 2026-12-29].
- Tools and MCP servers give capabilities; Skills give procedure.
- Foundry attaches Skills to toolboxes for MCP clients.

**XYZ example (illustrative).**
- Built: claims-intake-summary/SKILL.md, with the description "Summarise an insurance claim form against the senior handlers' 30-point checklist; use for new motor or property claims".
- Supporting files: the checklist in references/ and 3 annotated claims in assets/.
- What could go wrong: the description omits "first notice of loss", so the Skill never loads for that phrasing.

**Pharmaceuticals example (illustrative).**
- Built: a label-change summary Skill, with a template in assets/ and the regulator's sections in references/.
- What could go wrong: nested references are only partly read. Anthropic warns Claude "might partially read files" referenced from referenced files.

**Misconceptions.**
- **"A Skill is a long prompt, or trains the model."** Correction: no weights change. Skills "act as additions to models, so effectiveness depends on the underlying model" (Anthropic).
- **"A Skill always loads when relevant."** Correction: measured loading rates were well below 100% (arXiv 2604.04323).

**Quotable line.** "A skill is a directory containing, at minimum, a SKILL.md file" (agentskills.io specification).

### 3.4 Curating context and packaging expert know-how (Topic 4, LO4)

**Idea.** Good context is small, relevant and consistent. Experts under-report their own judgment, so it has to be drawn out.

**Mechanism.** Long inputs and distractors reduce how reliably a model uses its context. Separately, experts' automated decisions are hard for them to put into words.

**Evidence: context.**
- **Context rot.** Chroma tested 18 models: "models do not use their context uniformly". Performance degraded with input length and with distractors [source: https://www.trychroma.com/research/context-rot, published 2025-07, accessed 2026-12-29]. This is the most systematic length-isolating study, and a 2026 preprint confirms it.
- **The 2026 confirmation.** Monitor recall for Opus 4.6, GPT 5.4 and Gemini 3.1 Pro "degrades as transcript length increases" [source: https://arxiv.org/pdf/2605.12366, published 2026-05-12, accessed 2026-12-29].
- **Lost in the middle.** The original finding is that performance is "often highest when relevant information occurs at the beginning or end" [source: https://arxiv.org/abs/2307.03172, published 2023-07-06, last updated 2023-11-20, accessed 2026-12-29]. Its status on current models is unresolved (section 9).
- **Anthropic's rule.** "Only add context Claude doesn't already have".
- **SkillsBench.** "Focused Skills with at most three modules outperform larger or exhaustive bundles" [source: https://arxiv.org/abs/2602.12670, published 2026-02, accessed 2026-12-29].

**Evidence: tacit knowledge.**
- Cognitive task analysis (CTA) is "the extension of traditional task analysis techniques". The source states that experts "are not fully aware of about 70% of their own decisions" [source: https://dl.icdst.org/pdfs/files/70f3d7400199fdf44c39ff1eebc262a2.pdf, published 2006-10-14, accessed 2026-12-29]. CTA is an established method.
- A practitioner could not trace the 70% figure to one study. They report surgical omission rates of 34% (central line placement) and 77% (emergency airway) [source: https://blog.enkr1.com/unasked-not-unwritable/, published undated, accessed 2026-12-29].
- Teach it as: experts leave out "a large, task-dependent share".

**Evidence: how tight to make a Skill.**
- "Match the level of specificity to the task's fragility and variability". Allow high freedom when "multiple approaches are valid". Use exact scripts when "operations are fragile and error-prone" (Anthropic).
- Scripts should be self-contained, declare PEP 723 dependencies and use "safe defaults" [source: https://agentskills.io/skill-creation/using-scripts, published undated, accessed 2026-12-29].
- This supports Topic 4.6.

**Before and after (illustrative; the questions follow CTA's aim of surfacing decisions).**
| Case (industry) | Vague | Questions | Rule and exception |
|---|---|---|---|
| Contract review (commercial real-estate leasing) | "This clause feels risky" | Which clause did you last reject, and what cue told you? What would make you accept it? | Reject uncapped indemnity; negotiate a cap at 12 months' rent. Exception: a government landlord, with Legal's written approval |
| Customer support (telecoms) | "I know when to escalate" | Walk through your last three escalations. What nearly made you escalate? | Escalate if a regulator is mentioned, the outage exceeds 48 h, or it is the 3rd contact in 7 days. Exception: planned maintenance goes to the status-page script |
| Sales proposals (industrial equipment) | "A good proposal sounds like us" | Which two proposals won, and why? Which phrases would you strike? | Order: problem, spec, service, price. No superlatives; metric units; two winning proposals in assets/. Exception: public tenders use the tender template |

GCS to Skill (Goal → description, Context → body and references, Success → final checks) is a teaching framework. The checks claim is tested in section 9.

**XYZ example (illustrative).**
- Done: CTA-style probing of the 3 handlers yields rules, for example "theft claim without a police report number: request it before registering".
- Output: the rules go into references/rules.md.
- What could go wrong: conflicting rules from different handlers are copied in unresolved.

**Misconception: "more context gives better answers".** Correction: Chroma and SkillsBench (above) show the opposite.

**Quotable line.** "models do not use their context uniformly" (Chroma, Context Rot).

### 3.5 Versioning, publishing and sharing Skills (Topic 5, LO5)

**Idea.** Treat a Skill as code: review it, version it, pin it and give it an owner. The runtime, not the Skill's text, enforces limits.

**Mechanism.** The model reading the instructions can be steered by injected text. Permissions act outside the model.

**Evidence: distribution.**
- GitHub: `gh skill install github/awesome-copilot documentation-writer@v1.2.0` pins a version [source: https://docs.github.com/en/copilot/how-tos/copilot-on-github/customize-copilot/customize-cloud-agent/add-skills, published undated, accessed 2026-12-29].
- Gemini CLI: `gemini skills install <url>`, plus enable and disable [source: https://geminicli.com/docs/cli/skills/, published undated, accessed 2026-12-29].
- Codex: disable a skill via `[[skills.config]]` in `~/.codex/config.toml`.
- Foundry: "every update creates a new immutable version". You "create a new version, test it, then promote it to default", which also enables rollback.

**Evidence: writing for a teammate.**
- The spec recommends steps, input and output examples, and edge cases.
- Codex: "Explain exactly when this skill should and should not trigger."

**Evidence: security.**
- **Vulnerability prevalence.** Of 31,132 skills, "26.1% of skills contain at least one vulnerability":
  - data exfiltration 13.3%
  - privilege escalation 11.8%
  - high-severity patterns 5.2%
  - skills with scripts were "2.12× more likely" to be vulnerable
  - detector precision 86.7%, recall 82.5%
- **Demonstration, not incident.** Cato CTRL's December 2025 "GIF Creator" ransomware case, reported in the same paper, was a researcher demonstration [source: https://arxiv.org/abs/2601.10338, published 2026-01-15, accessed 2026-12-29].
- **Confirmed malicious skills.** Etteib, Lunghi and Bissyandé (University of Luxembourg) scanned 134,934 skills from Lobehub, Skills.sh and Clawhub.ai. "Human review of 359 flagged skills confirmed 131 as malicious, a precision of 83%… 82 are Hidden Malicious Skills" [source: https://arxiv.org/pdf/2606.23416v1, published 2026-06, accessed 2026-12-29].

**Enforced vs instructed limits.**
- `allowed-tools` lists tools "pre-approved to run". In Copilot, tools not on the list trigger a permission prompt [source: https://docs.github.com/en/enterprise-cloud@latest/copilot/how-tos/copilot-on-github/customize-copilot/customize-cloud-agent/add-skills, published undated, accessed 2026-12-29]. So the field widens what runs without asking; it is not a deny-list.
- Microsoft Agent Framework: "Skill tools require approval by default" [source: https://devblogs.microsoft.com/agent-framework/agent-skills-for-python-is-now-released/, published undated, accessed 2026-12-29].
- Real enforcement comes from tool approval, sandboxing, network rules and review.

**XYZ example (illustrative).**
- Setup: a repo with the senior handler as CODEOWNER; v1.1 is re-evaluated and tagged.
- What could go wrong: a real policyholder's name is committed to assets/.

**Retail banking example (illustrative).**
- Setup: a KYC check with egress blocked and only file-read approved.
- What could go wrong: someone adds a script that calls an external OCR API, and data leaves the bank.

**Misconception: "writing 'do not send data' prevents it".** Correction: see the enforcement evidence above. Injection through skill files is documented (Liu et al.).

**Quotable line.** "Customers are responsible for understanding the behaviors of any skills deployed" (Microsoft Foundry docs).

### 3.6 Evaluating Skills (Topic 6, LO6)

**Idea.** A Skill can fail before it answers: it may not load, or may load wrongly. Test triggering, step adherence and outcomes, with and without the Skill.

**Mechanism.** Loading is a model decision based on the description, and outcomes vary from run to run.

**Evidence.**
- **SkillsBench (current version).** 87 tasks, three trials each, across 18 model-harness configurations. Pass rates rose from 33.9% to 50.5% (+16.6 points); the range was +4.1 to +25.7 [source: https://arxiv.org/abs/2602.12670, published 2026-02, accessed 2026-12-29].
- **SkillsBench (version 1).** Gains ranged from +4.5 points (software engineering) to +51.9 points (healthcare), and 16 of 84 tasks got worse. "Self-generated Skills provide no benefit on average" [source: https://huggingface.co/papers/2602.12670, published 2026-02, accessed 2026-12-29].
- **Triggering.** Use should-trigger and should-not-trigger queries, split about 60/40 into train and validation (agentskills.io).
- **Models.** Test with every model you plan to use (Anthropic).
- **Grader reliability.** Not established (section 10).

**What 10 cases show (calculation).**
- 8 of 10 passing:
  - Wilson 95% interval: 0.49-0.94
  - Clopper-Pearson interval: 0.44-0.97
- 10 of 10 passing:
  - Wilson lower bound: 0.72
  - Exact lower bound: 0.025^(1/10) ≈ 0.69
  - Rule of three: the failure rate could still be up to about 30%
- Ten cases catch gross failure but cannot show reliability. No source supports 10 as a size.
- An illustrative mix: 5 typical, 3 edge and 2 should-not-load cases, each run 3 times with and without the Skill.

**Symptom to cause (synthesis).**
| Symptom | Check first |
|---|---|
| Does not load | `description` triggers; folder name vs `name` |
| Loads wrongly | Over-broad `description` |
| Skips a step | Body wording; use a script for fragile steps |
| Wrong fact | references/ outdated or conflicting |
| Wrong format | assets/ template and examples |
| Works for one user | Scope, model, unpinned version |

**XYZ example (illustrative).**
- Done: 10 sample claims × 3 runs, with and without the Skill, scored on 6 criteria.
- Output: 8/10 with the Skill vs 5/10 without.
- What could go wrong: the team reports "80% reliable".

**Hospital example (illustrative).**
- Done: a discharge-coding check on 10 de-identified summaries, including 2 paediatric should-not-load cases.
- What could go wrong: the LLM grader shares the author's blind spot.

**Misconception: "10/10 means reliable".** Correction: the lower bound is about 0.69-0.72.

**Quotable line.** "Self-generated Skills provide no benefit on average" (SkillsBench).

### 3.7 Business processes that map well to Skills (Topic 7, LO7)

**Idea.** Skills suit repeated judgment tasks where one run goes from input to finished output, with a reviewer. Fixed, high-volume, multi-system processes belong in Week 3 workflows.

**Mechanism.** One Skill run may make many model and tool calls. "One-shot execution" means no mid-run approvals or waits, not a single model call.

**Evidence.**
- Anthropic's low-freedom criteria: "Consistency is critical"; "A specific sequence must be followed".
- SkillsBench gains vary by domain (3.6).
- "One-shot execution" was not found used in this sense outside the program.
- No qualifying deployment was found for the three Topic 7.3 examples (section 9).

**Cost per task: formula.**
`cost = (1 + r) × Σ_calls [u × p_in + c × p_cache + o × p_out] + (review_min / 60) × rate + (build + maintenance) / volume`

Here u, c and o are uncached input, cached input and output tokens, and r is the retry rate.

**Prices (USD per million tokens).**
| Model | In | Out | Cached | Source |
|---|---|---|---|---|
| Claude Sonnet 5.6 | 2 | 10 | 0.10 | [source: https://platform.claude.com/docs/en/about-claude/pricing, published undated, accessed 2026-12-29] |
| Claude Haiku 5.5 (prompts up to 100K) | 0.10 | 0.50 | 0.01 | same |
| gpt-6.1-terra | 1 | 5 | 0.05 | [source: https://developers.openai.com/api/docs/pricing, published undated, accessed 2026-12-29] |
| gpt-6-luna | 0.10 | 0.50 | 0.01 | same |
| Azure GPT-6 Luna Global | 0.10 | 0.50 | 0.01 | [source: https://azure.microsoft.com/nb-no/pricing/details/azure-openai/, published undated, accessed 2026-12-29] |

Token counts differ between providers. Claude 4.7 and later produce "approximately 30% more tokens for the same text" (Anthropic pricing).

**Worked example (illustrative).**
- Assumptions: 5 calls per run, each with 4,000 uncached input, 8,000 cached input and 800 output tokens; r = 10%.
- Token cost per run:
  - Sonnet 5.6: (0.04 + 0.004 + 0.04) × 1.1 ≈ $0.092
  - gpt-6.1-terra: ≈ $0.046
  - Haiku 5.5 or gpt-6-luna: ≈ $0.005
- Labour (illustrative): $60/h.
  - Manual task: 30 min = $30
  - Review: 10 min = $10
  - Build and maintenance: $20,000 over 2,000 tasks = $10 per task
- Result: about $20.09 per task with the Skill vs $30 by hand.
- The saving disappears if review takes more than about 20 minutes, or at 500 tasks a year (amortisation alone is then $40 per task).
- Review time and volume, not tokens, decide whether a Skill pays.

**Build vs buy.** No dated outcome evidence was found (section 10).

**XYZ example (illustrative).**
- One-shot candidate: "summarise against checklist".
- Not one-shot: "wait for police report".
- What could go wrong: a step that needs a core-system lookup is marked one-shot.

**Public-sector example (illustrative).**
- Done: a grant-eligibility Skill drafts a memo; an officer reviews it.
- What could go wrong: at 10,000 applications with no reviewer, the fixed rules belong in a deterministic workflow.

**Misconception: "one-shot execution = one-shot prompting".** Correction: one-shot prompting means one example in the prompt. One-shot execution, in this program's usage, means one run from input to finished output.

**Quotable line.** "There's only one safe way forward." (Anthropic, on low-freedom tasks).

### 3.8 Process mapping, baselines and target KPIs (Topic 8, LO8)

**Idea.** Measure where elapsed time goes before building anything. Much of it can be waiting, not working.

**Vocabulary.**
- Current state: how the process runs today.
- Hand-off: work passing between people or systems.
- Baseline: today's measured value.
- Target KPI: the value to reach, by a date.
- Problem statement: what is wrong, how big it is, and the target.
- Sign-off: the client's written agreement.

**Definitions (Lean Enterprise Institute).**
- Cycle time is "the time required to produce a part or complete a process, as timed by actual measurement".
- Production lead time is the time "to move all the way through a process or a value stream from start to finish".
- Processing time is "typically ... a small fraction of production lead time".

[source: https://www.lean.org/lexicon-terms/cycle-time/, published undated, accessed 2026-12-29]

- Process efficiency = touch time / lead time. This is derived here, not taken from the LEI.
- Kanban tools define cycle time as elapsed time including waits [source: https://kanbanwp.com/article/lead-time-vs-cycle-time/, published undated, accessed 2026-12-29].

**Claims evidence.** A six-month process-mining study at Suncorp looked at why "simple" claims took long. It used a log with "case ID, activities, and timestamps". Processing was shorter when one resource handled a claim [source: https://eprints.qut.edu.au/55502/19/55502.pdf, published undated, accessed 2026-12-29]. No primary source quantifying the waiting share in claims was retrieved.

**Baseline from an event log (illustrative).**
```python
import pandas as pd
rows = [("C1","Receive","2026-03-02 09:00","2026-03-02 09:05"),
        ("C1","Check form","2026-03-03 14:00","2026-03-03 14:40"),
        ("C1","Request docs","2026-03-03 14:40","2026-03-03 14:50"),
        ("C1","Check form","2026-03-09 10:00","2026-03-09 10:20"),  # rework
        ("C1","Register","2026-03-09 11:00","2026-03-09 11:10"),
        ("C2","Receive","2026-03-02 10:00","2026-03-02 10:05"),
        ("C2","Check form","2026-03-02 15:00","2026-03-02 15:45"),
        ("C2","Register","2026-03-04 09:00","2026-03-04 09:10"),
        ("C3","Receive","2026-03-05 16:00","2026-03-05 16:05"),
        ("C3","Check form","2026-03-06 09:30",None)]               # open
log = pd.DataFrame(rows, columns=["case_id","activity","start","end"])
log[["start","end"]] = log[["start","end"]].apply(pd.to_datetime)
log = log.sort_values(["case_id","start"])
log["touch_h"] = (log["end"]-log["start"]).dt.total_seconds()/3600
log["wait_h"] = (log["start"]-log.groupby("case_id")["end"].shift()).dt.total_seconds()/3600
closed = log.groupby("case_id")["end"].apply(lambda s: s.notna().all())
c = log[log.case_id.isin(closed[closed].index)].groupby("case_id").agg(
    first=("start","min"), last=("end","max"), touch=("touch_h","sum"), wait=("wait_h","sum"))
c["lead_h"] = (c["last"]-c["first"]).dt.total_seconds()/3600
c["efficiency"] = c["touch"]/c["lead_h"]
print(c.round(2), c.lead_h.median(), c.lead_h.quantile(0.9))
```

**Results by hand.**
- C1: lead time 170.17 h; touch time 1.42 h; waiting 168.75 h; efficiency about 0.8%; one rework loop.
- C2: lead time 47.17 h; touch time 1.00 h; efficiency about 2.1%.
- C3: still open, so report it separately.

**Cautions.**
- Logs with a single timestamp per step cannot separate touch time from waiting time.
- C1 spans a weekend, so compute working hours (for example with `numpy.busday_count`).
- Report the median and the 90th percentile.

**Interviews vs logs.**
- Interviews miss automated decisions; logs miss off-system work. Reconcile them by walking logged cases with the handlers.
- 3 interviews show variation, not prevalence.
- 20 samples with zero defects only bound the defect rate below about 15% (rule of three).

**Illustrative problem statements (XYZ; not findings).**
- **Version A (hypothesis held).**
  - Median 4.0 working days. Form checking is 55% of touch time and on the critical path.
  - Target: median 2.5 days by Q3.
  - Guardrail: rework does not rise above baseline.
  - Signed by the COO.
- **Version B (mostly waiting).**
  - Median 4.0 days, of which 85% is waiting for documents and assignment. Faster reading saves hours at most.
  - Target: assignment within 4 working hours by Q3.
  - Defer the Skill and redesign the document request.
  - Signed by the COO.

**Utilities example (illustrative).**
- Done: new electricity-connection requests are mapped and baselined from the CRM log.
- What could go wrong: a few multi-month cases dominate the mean.

**Misconceptions.**
- **"Faster reading cuts end-to-end time equally."** Correction: processing time is a small fraction of lead time (LEI).
- **"An average is enough."** Correction: use medians, percentiles and open cases.

**Quotable line.** "Typically, processing time is a small fraction of production lead time." (LEI Lean Lexicon).

## 4. Platform and product facts

| Agent | Support, folders | Departures, limits | Sharing | Status |
|---|---|---|---|---|
| Anthropic Claude | API pre-built pptx, xlsx, docx and pdf skills [source: https://platform.claude.com/docs/en/agents-and-tools/agent-skills/quickstart, published undated, accessed 2026-12-29]; Claude Code `.claude/skills/` (secondary only) | `name` excludes "anthropic", "claude" and XML tags; body under 500 lines | Plugins (secondary) | GA not confirmed |
| OpenAI Codex / ChatGPT | `.agents/skills` from the working directory up to the repo root, `$HOME/.agents/skills`, `/etc/codex/skills`, system | From v0.176.0, Codex CLI omits descriptions from the initial list by default (departs from the spec's catalogue stage); `agents/openai.yaml` [source: https://developers.openai.com/codex/skills, published undated, accessed 2026-12-29] | Repo; config.toml | Live; redirects to learn.chatgpt.com |
| GitHub Copilot (app, CLI, cloud agent, code review; agent mode in VS Code, Visual Studio, JetBrains) | `.github/skills`, `.claude/skills`, `.agents/skills`; personal `~/.copilot/skills`, `~/.agents/skills` [source: https://docs.github.com/en/copilot/concepts/agents/about-agent-skills, published undated, accessed 2026-12-29] | `allowed-tools` pre-approves | `gh skill install ...@v1.2.0` | IDE support "depends on the version"; GA not confirmed |
| VS Code | Via Copilot; `.agents/skills/` by default [source: https://agentskills.io/skill-creation/quickstart, published undated, accessed 2026-12-29] | As Copilot | As Copilot | Not confirmed |
| Google Gemini CLI | `.gemini/skills/` or `.agents/skills/` (workspace or user); the `.agents` alias takes precedence | Built-in `skill-creator` | `gemini skills install` | Not confirmed |
| Microsoft Foundry | Skills API with immutable versions; prompt agents (Copilot harness), toolboxes, hosted agents | `name` and `description` unquoted; Foundry User role | Central store | **Preview**, updated 2026-12-06 |
| Microsoft Agent Framework (Python) | `SkillsProvider` | Approval by default; "run scripts" stage | Repo | "Now released", undated |
| Microsoft Copilot Studio | Reported: Skills tab, SKILL.md or .zip upload, scoped per agent | n/a | Solutions / ALM | Unverified: "As of June 2026" [source: https://microsoft.github.io/mcscatblog/posts/modern-mcs-agent-skills/, published undated, accessed 2026-12-29] |

**Renamings and changes.**
- Foundry RBAC roles were renamed ("Azure AI User" → "Foundry User").
- Codex docs now redirect to learn.chatgpt.com.
- Governance of the standard moved to the AAIF on 2026-10-22.
- No deprecations were found.

## 5. Practitioner and industry evidence

- **SkillsBench (documented).** The pass rate rose from 33.9% to 50.5% (3.6). Lesson: curate and focus Skills, and measure them with paired runs.
- **Security scans (documented).** 26.1% of 31,132 skills were vulnerable. Human review confirmed 131 malicious skills among 134,934 scanned, from 359 flagged (83% precision) (3.5). Lesson: review third-party Skills like code, and enforce limits at runtime.
- **Adoption (documented, vendor claim).** Anthropic states: "More than 70 agent platforms, including ChatGPT, Cursor, GitHub Copilot, and VS Code, have integrated Agent Skills since we published the standard in December 2025". It adds that "1 million skills have been published and nearly 280 million installed" [source: https://www.anthropic.com/news/donating-agent-skills-to-the-agentic-ai-foundation, published 2026-10-22, accessed 2026-12-29]. These are the vendor's own figures, not independently measured.
- **Topic 7.3 deployments.** None met the brief's rules (named organisation, dated primary source, measured result). Leads are in section 9.

## 6. Hands-on and mentored-session notes

**System prompt vs Skill.**
- What carries over: the Discovery Brief background, the checklist, the annotated examples, the test cases and the rubric.
- What does not carry over: description-based automatic loading and staged loading.
- A system prompt pays its full token cost on every call, so order the checklist and examples with context rot in mind (3.4).
- To convert later, split the prompt into `description`, body and references/.

**Testing.** Apply the 3.6 intervals to the 20 samples, and use repeated runs.

**Log analysis.** Follow the 3.8 code with claim ID as the case ID. Count rework loops and open cases, and report working hours.

**Deliverable.** It must allow either Version A or Version B. Mentored session: none supplied.

## 7. Source ledger

All sources accessed 2026-12-29.

| URL | Title | Publisher | Type | Published | Updated | Supports |
|---|---|---|---|---|---|---|
| https://agentskills.io/specification | Specification | Agent Skills (AAIF) | official | undated | undated | Format |
| https://agentskills.io/integrate-skills | Add skills support | Agent Skills | official | undated | undated | Token tiers |
| https://agentskills.io/skill-creation/optimizing-descriptions | Optimizing descriptions | Agent Skills | official | undated | undated | Triggering |
| https://agentskills.io/skill-creation/best-practices | Best practices | Agent Skills | official | undated | undated | Real tasks |
| https://agentskills.io/skill-creation/using-scripts | Using scripts | Agent Skills | official | undated | undated | Scripts |
| https://agentskills.io/skill-creation/quickstart | Quickstart | Agent Skills | official | undated | undated | VS Code |
| https://www.anthropic.com/news/donating-agent-skills-to-the-agentic-ai-foundation | Donating Agent Skills to the Agentic AI Foundation | Anthropic | official | 2026-10-22 | n/a | Donation, dates, maintainers, adoption claims |
| https∶//www·linuxfoundation.org/press/agentic-ai-foundation-announces-four-new-projects-agent-skills-open-responses-openenv-and-opensandbox | AAIF announces four new projects | Linux Foundation | official | 2026-10-22 | n/a | AAIF projects |
| https://www.ai-360.online/anthropic-puts-agent-skills-into-neutral-governance/ | Donation report | AI-360 | other | 2026-10-23 | n/a | Donated assets |
| https://docs.claude.com/en/docs/agents-and-tools/agent-skills/best-practices | Authoring best practices | Anthropic | official | undated | undated | Freedom, limits |
| https://platform.claude.com/docs/en/agents-and-tools/agent-skills/quickstart | Skills quickstart | Anthropic | official | undated | undated | Pre-built |
| https://platform.claude.com/docs/en/about-claude/pricing | Pricing | Anthropic | official | undated | undated | Prices |
| https://developers.openai.com/codex/skills | Build skills | OpenAI | official | undated | undated | Codex |
| https://developers.openai.com/api/docs/pricing | Pricing | OpenAI | official | undated | undated | Prices |
| https://azure.microsoft.com/nb-no/pricing/details/azure-openai/ | Azure OpenAI pricing | Microsoft | official | undated | undated | Luna |
| https://docs.github.com/en/copilot/concepts/agents/about-agent-skills | About agent skills | GitHub | official | undated | undated | Folders |
| https://docs.github.com/en/copilot/how-tos/copilot-on-github/customize-copilot/customize-cloud-agent/add-skills | Adding skills | GitHub | official | undated | undated | Pinning |
| https://docs.github.com/en/enterprise-cloud@latest/copilot/how-tos/copilot-on-github/customize-copilot/customize-cloud-agent/add-skills | Adding skills (GHEC) | GitHub | official | undated | undated | allowed-tools |
| https://geminicli.com/docs/cli/skills/ | Agent Skills | Google | official | undated | undated | Gemini |
| https://learn.microsoft.com/en-us/azure/foundry/agents/how-to/tools/skills | Skills in Foundry | Microsoft | official | undated | 2026-12-06 | Preview, versions |
| https://devblogs.microsoft.com/agent-framework/agent-skills-for-python-is-now-released/ | Agent Skills for Python | Microsoft | official | undated | undated | Approval |
| https://microsoft.github.io/mcscatblog/posts/modern-mcs-agent-skills/ | Copilot Studio skills | Microsoft CAT | practitioner | undated | undated | Copilot Studio |
| https://arxiv.org/abs/2602.12670 | SkillsBench | Li et al. | preprint | 2026-02 | v4 | Gains |
| https://huggingface.co/papers/2602.12670 | SkillsBench v1 | Hugging Face | other | 2026-02 | n/a | v1 |
| https://arxiv.org/html/2604.04323 | Skills in realistic settings | named authors | preprint | 2026-04 | n/a | Loading |
| https://arxiv.org/pdf/2609.38822 | SkillSeek | named authors | preprint | 2026-09 | n/a | Retrieval |
| https://arxiv.org/abs/2601.10338 | Agent Skills in the Wild | Liu et al. | preprint | 2026-01-15 | n/a | Vulnerabilities |
| https://arxiv.org/pdf/2606.23416v1 | Detecting Malicious Skills | Etteib, Lunghi, Bissyandé | preprint | 2026-06 | n/a | Malicious |
| https://www.trychroma.com/research/context-rot | Context Rot | Chroma | practitioner research | 2025-07 | n/a | Length |
| https://arxiv.org/pdf/2605.12366 | Classifier Context Rot | Martin, Roger | preprint | 2026-05-12 | n/a | Length 2026 |
| https://arxiv.org/abs/2307.03172 | Lost in the Middle | Liu et al. | peer-reviewed | 2023-07-06 | 2023-11-20 | Position |
| https://arxiv.org/abs/2408.04667 | Non-Determinism | Atil et al. | preprint | 2024-08 | v5 | Run variance |
| https://arxiv.org/pdf/2601.19934v1 | Non-deterministic drift | Nicholson | preprint | 2026-01-12 | n/a | Drift |
| https://openreview.net/forum?id=RIu5lyNXjT | Spurious Features | Sclar et al. | peer-reviewed | 2024 | n/a | Format |
| https://arxiv.org/abs/2411.10541 | Prompt Formatting | He et al. | preprint | 2024-11-15 | n/a | Format |
| https://arxiv.org/abs/2509.09677 | Illusion of Diminishing Returns | incl. Geiping | preprint | 2025-09-11 | 2026-03-13 | Chains |
| https://dl.icdst.org/pdfs/files/70f3d7400199fdf44c39ff1eebc262a2.pdf | Cognitive Task Analysis | Clark et al. | peer-reviewed chapter draft | 2006-10-14 | n/a | CTA |
| https://blog.enkr1.com/unasked-not-unwritable/ | Unasked, Not Unwritable | named practitioner | practitioner | undated | undated | 70% doubt |
| https://www.lean.org/lexicon-terms/cycle-time/ | Cycle Time | LEI | official glossary | undated | undated | Definitions |
| https://kanbanwp.com/article/lead-time-vs-cycle-time/ | Cycle vs Lead Time | Kanban WP | other | undated | undated | Conflict |
| https://eprints.qut.edu.au/55502/19/55502.pdf | Suncorp process mining | QUT | peer-reviewed copy | undated | undated | Logs |

## 8. Claim verification matrix

| Claim (condensed) | Status | Source |
|---|---|---|
| LO1, 1.1-1.3 ad-hoc prompting does not scale | Partly supported (runs and wording measured; people not) | arXiv 2408.04667; Sclar; arXiv 2509.09677 |
| 1.4, LO2, 2.1-2.2 a file makes it repeatable | Partly supported (inference variance remains) | arXiv 2411.10541 |
| 2.3 Markdown suits people and LLMs | Partly supported (not shown best) | arXiv 2411.10541 |
| 2.4 Markdown elements | Not supported | none |
| 2.5 a single file grows too long | Supported | spec |
| LO3, 3.1-3.4 anatomy and staged loading | Supported | spec; integrate-skills |
| 3.5, 4.4 frameworks | Not supported externally (teaching framework) | n/a |
| LO4, 4.1-4.2 parts of context; bloat hurts | Supported | spec; Chroma; arXiv 2605.12366 |
| 4.2 lost in the middle | Partly supported | arXiv 2307.03172 |
| 4.3 tacit knowledge | Supported (size contested) | Clark et al.; enkr1 |
| 4.4 Success = the Skill's own checks | Partly supported | Anthropic |
| 4.5 when packaging creates value | Not supported | n/a |
| 4.6 know-how, not a script | Supported | Anthropic |
| LO5, 5.1-5.3 versioning, teammate docs, ownership | Supported / partly supported (ownership) | GitHub; Foundry; spec; Codex |
| 5.4 limits on what a Skill can read and send | Partly supported (runtime only) | spec; GitHub GHEC; Agent Framework |
| 5.4 no data or keys in shared files | Supported | arXiv 2601.10338 |
| LO6, 6.2, 6.4, 6.6 | Supported | arXiv 2604.04323; arXiv 2602.12670; 3.6 |
| 6.3 a 10-case set | Not supported as a size | 3.6 |
| 6.5 trace failures to files | Partly supported | agentskills.io |
| LO7, 7.1 one-shot execution | Partly supported (term not found externally) | n/a |
| 7.2, 7.4 fit signs | Partly supported | Anthropic |
| 7.3 examples | Not supported | section 9 |
| 7.5 cost and build vs buy | Partly supported | pricing pages |
| LO8, 8.2 the map | Partly supported | QUT |
| 8.4 working vs waiting time | Supported | LEI |
| 8.5, 8.6 measurability and sign-off | Not supported externally; numbers illustrative | n/a |
| 8.1 the FDE claim | Not supported (the program's own view) | n/a |

## 9. Contradictions, undated sources, unread sources and unsupported claims

**Contradictions.**
- **Release date (resolved).** Liu et al. say Anthropic released the specification as an open standard in "October 2025", but Anthropic's donation post gives both dates: "Within weeks of our October 2025 launch…" and "since we published the standard in December 2025". October 2025 is the launch of Skills and December 2025 is publication as an open standard, so the two sources do not conflict on the facts; Liu et al. conflate the two events.
- **SkillsBench versions.** v1 reports +16.2 points across 7 configurations and 84 tasks; v4 reports +16.6 points across 18 configurations and 87 tasks. I preferred v4, the more recent.
- **Cycle time.** LEI and Kanban define it differently, so define it with the client.
- **The 70% figure.** Clark et al. give 70%. A practitioner reports 34% and 77% from surgical studies.
- **Lost in the middle.** Whether it holds on current models is unresolved.
- **Topic 4.4 self-checks.** No source shows they are dependable, and arXiv 2509.09677 shows models condition on their own errors. Use scripts for deterministic checks and a person for judgment.
- **Topic 7.4.** The main risk is the missing review; volume acts through cost and the lack of sampling.
- **Hands-on.** See section 6.

**Undated sources and currency checks.**
- agentskills.io: live fetch on 2026-12-29; domain transferred 2026-10-22.
- Anthropic docs: live; the navigation lists Claude Fable 5.2, Opus 5.6, Sonnet 5.6 and Haiku 5.5.
- Codex docs: live; redirect to learn.chatgpt.com, which lists "Using GPT-6.3".
- OpenAI pricing: search snippet only, so partly verified.
- GitHub docs: the fetch returned navigation only; content comes from snippets.
- Gemini CLI docs: live address only.
- Agent Framework blog: undated.
- Copilot Studio post: "As of June 2026"; unverified.
- Azure pricing: the en-us page shows "$-" ("currently in processing"); the nb-no page lists prices.
- LEI, QUT, Kanban WP and enkr1: used only for definitions and methods.

**Unread or unconfirmed (leads only).**
- Claude Code and VS Code skills docs.
- Snyk ToxicSkills ("13.4% of skills have a critical issue", via mean.ceo).
- Skill-Inject (arXiv 2602.20156).
- arXiv 2602.06547 (157 malicious skills out of 98,380, via arXiv 2607.10113).
- Yates, Sullivan and Clark (2012); Tofel-Grehl and Feldon (2013); Klein's critical decision method.
- Andrews and Wynn; Chapela-Campa and Dumas (via furtherai.com); CAiSE 2023 (6.81%).
- Swiss Re ClaimsGenAI ("over 1,000 alerts", 2025-06-20; before the evidence window).
- Advancing Analytics ("99.4%") and Brandsmashers ("35%"), both undated vendor pages.
- AInspiro ("4 hours to 1 hour", 2026-07-02, anonymous).
- A&O Shearman/Harvey ("30%", aggregator).
- CommonMark and GFM specifications.
- Claude Code's 1,536-character description cap (claudeskills.page).
- DatawithAde (synthetic data).

The "1 million skills / 280 million installs" figure is now confirmed as Anthropic's own published claim, but it has not been independently verified.

**Not supported:** 2.4; 3.5 and 4.4 (frameworks); 4.5; 6.3 as a size; 7.3; 8.1; the 8.5 mechanism; 8.6; and external use of "one-shot execution".

## 10. Evidence gaps and adjacent findings

**Unanswered research questions.**
- Q3: lost or duplicated prompts.
- Q4: when a one-off prompt suffices.
- Q5: answered only in part.
- Q6: provider guidance on Markdown and XML.
- Q7: which Markdown elements cause trouble, and which specification applies.
- Q8: split thresholds for CLAUDE.md and AGENTS.md.
- Q14: how many examples to include.
- Q15: the critical decision method and think-aloud.
- Q24: grader reliability.
- Q26: practice before observability.
- Q27: named criteria for choosing tasks.
- Q29: qualifying deployments.
- Q31: build vs buy.
- Q32: SIPOC, swimlane, BPMN and value stream mapping.
- Q34: waiting share in claims.
- Q37: guardrails and signatories.
- Q38: redesign vs adding AI. The search budget ran out.

**Adjacent findings (out of scope).**
- Foundry can "generate skills from recorded agent conversations"; this belongs to the observability weeks.
- arXiv 2610.35434 reports optimised skills beating human-curated ones.
- arXiv 2610.34365 documents extraction of private skills.
- The subagent noted an internal script, "Segment 1: How Models Behave" (2026-12-29). Its model names match the pricing pages; it was not used as a source.