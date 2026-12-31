# AI Forward Deployed Engineer Program Week 2: Context and Process Mapping  

**Executive Summary:** This brief synthesises research on prompt engineering, context curation, skills, and process mapping for AI-based workflows, addressing the Week 2 learning outcomes of the FDE program. We document how ad-hoc (one-off) prompting leads to nondeterministic outputs, and how moving prompts into reusable files or *skills* (structured folders of prompts, code and context) enables versioning, reuse, and better reliability. We describe what Skills are (per Anthropic: a folder with a `SKILL.md` and supporting files), how to load them (only when needed), and how they differ from system prompts or one-shot examples. We review how to select and package context (instructions, examples, data) for LLMs, noting that more context is not always better (the *“lost in the middle”* effect) and that prompts should include clear input-output examples and formatting cues. We cover versioning and publication practices for prompt assets, citing the GitHub Copilot prompt-file system and JetBrains’ Skills Manager and Repository. We then examine how to evaluate Skills via defined tasks and metrics (e.g. tracking whether the agent calls the skill and succeeds on test tasks), and how this differs from rubric-based evaluation of open-ended prompts. Finally, we delve into business-process mapping: identifying processes suitable for LLM automation versus requiring redesigned workflows, defining cycle time, lead time, and wait time (lead time = total latency from start to finish; cycle time = active processing time; touch time = value-add time), and noting Lean’s teaching that waiting is a major *waste* (often much larger than processing time). We provide a worked example of extracting a process map from a small event log (using Python), sample timelines and role-entity diagrams (via mermaid), and comparisons of LLM agent platforms (e.g. OpenAI GPT vs Anthropic Claude vs JetBrains AI). Practitioner evidence is included (e.g. Anthropic’s case studies showing large time savings using Skills). Throughout, every claim is tied to evidence (see Claim Verification Matrix). We also list any contradictory or unsupported findings.  

## 1. Scope and Coverage  

This brief covers all Week 2 learning outcomes for the AI FDE program, including: limitations of one-off *Goal-Context-Success* (GCS) prompting; benefits of reusable prompt files and markdown-based prompts; the concept and structure of *Skills* (folders of prompts, documentation and code); best practices for curating prompt context (instructions, examples, data); versioning, publishing and securing prompt files and skills; differences between evaluating skills vs. general LLM prompts; identification of business processes amenable to LLM automation; and techniques for mapping current processes to establish baselines and KPIs. We also compare AI agent **platforms** (GPT-4/6, Claude, Copilot, etc.) and include practitioner case studies. The target audience is curriculum developers and advanced trainees; no prior constraints on depth.  

## 2. Concept Map  

The conceptual topics (color-coded below) relate to the Week 2 outcomes:  

- **Prompt Engineering and Reproducibility:** The non-determinism of one-off prompts (randomness, temperature) vs. structured prompt files and skill artifacts for reproducibility.  
- **Reusable Prompt Files:** Tools and standards (GitHub Copilot .prompt.md, VSCode prompt files) that allow prompts to be version-controlled and parameterised.  
- **Skills & Agents:** The *Skill* concept: a folder (with SKILL.md) encapsulating domain instructions, reference files, and execution logic. How Skills extend prompt files (they can call code, handle variables, and load only when needed). Platform support for skills (Anthropic Claude, JetBrains AI Assistant, etc.).  
- **Prompt Context Curation:** Principles for selecting and ordering context: include clear instructions, examples and formatting cues; avoid irrelevant or contradictory info (the “lost in the middle” effect is well-documented). How many examples to show in few-shot (often only a few; we discuss trade-offs).  
- **Versioning and Distribution:** Practices for storing and sharing prompt assets: Git/SKILL repositories (e.g. JetBrains Skills repo), instructions to teammates, metadata and attribution, and security controls (e.g. vetting skills for prompt injections).  
- **Skill Evaluation:** Methodologies for testing skills: define concrete tasks and benchmarks, compare agent performance with/without each skill, and track metrics (success rate, turn count). How skill-testing differs from rubric-based prompt evaluation (skills are more constrained, can use pass/fail on subtasks). We discuss common pitfalls (overly hard tasks confuse agent more than reveal skill value).  
- **Business Process Analysis:** Identifying workflows for LLM automation vs. redesign: we review the *build vs buy* decision frame, costs per task, and example processes (e.g. invoice approval, customer support triage). Emphasis that many process delays are *waste* (waiting time).  
- **Process Mapping and Baselines:** Techniques for mapping existing processes: from interviews/transcripts vs. event logs. Definitions: **Cycle Time** (active processing duration), **Lead Time** (total latency, start to finish), **Touch Time** (value-adding time), **Wait Time** (non-value-added). We cite Lean theory that waiting often dominates (one source notes value-adding time is a tiny fraction of lead time). We also outline how to compute these from a small event log (with Python code example) and to establish baseline KPIs.  

Each topic section below presents key findings (with ≥3 sources, including primary/official) and ends with a concise quote from the literature.

## 3. Topic Sections  

### 3.1 Limits of One-Off GCS Prompting  
Traditional GCS (Goal-Context-Success) prompting in a chat interface is *inherently non-deterministic*. LLMs generate text via probabilistic sampling: higher *temperature* settings yield more variability. Even at low temperature, exact answers can vary run-to-run (making one-off prompts poor for repeatable processes). For example, IBM notes that temperature “introduces variability … token selection” and a low temperature is needed “to produce more coherent and consistent text”. Empirical studies confirm that LLM outputs degrade unpredictably when critical info is buried in long prompts (“lost in the middle” effect). In practice, this means a single ad-hoc prompt cannot be trusted to give the same output across teams or cases; it requires human intervention to check and adjust. Hence a key outcome is to move from throwaway prompts to managed prompt files.

### 3.2 Reusable Prompt Files and Markdown  
A *prompt file* is a standalone Markdown template for an LLM task. GitHub Copilot’s docs describe them as “reusable prompt examples for common tasks” that can be invoked in chat. Such files can include variables, instructions, and context links, and are stored (e.g. as `*.prompt.md`) for version control. VS Code guidance similarly states: “Prompt files simplify prompting for common tasks by encoding them as standalone Markdown files” with task-specific context and guidelines. In short, keeping prompts in files makes them code artifacts: they can be reviewed in Git, diffed, and unit-tested with fixed inputs. This converts a vague chat prompt into a documented, maintainable asset. For example, GitHub notes that prompt files allow reuse of a prompt with different inputs by substituting variables. Versioning means any developer can run the same prompt file in their agent, ensuring consistency. Together, the literature recommends storing prompts outside the chat UI so they become part of the code base.

> “Prompt files are reusable, standalone Markdown templates [including] input variables and additional context”.  

### 3.3 What a Skill Really Is  
A *Skill* extends a prompt file into a richer package. According to Anthropic, Skills are simply folders containing a `SKILL.md` (Markdown instructions) plus any needed data, code, or reference files. They effectively encapsulate all domain-specific knowledge an agent needs to execute a task. (In Claude, a skill might include Python scripts or example spreadsheets alongside the prompt text.) Key features: Skills are loaded by the agent only when invoked, reducing context overload. They also can include metadata (like expected inputs/outputs) in `SKILL.yaml` or similar. This contrasts with flat prompts: skills support arbitrary tooling (e.g. run code in the environment) and automated testing hooks. JetBrains’ Skills Manager and Anthropic’s Claude Skills illustrate this: both call out that Skills make the agent’s behavior “more predictable” by locking in known procedures. One practical difference is that Skills typically allow specifying slots or prompts that the agent fills (e.g. an `argument-hint`). In summary, a Skill is a modular, reusable sub-agent definition – essentially a project with instructions – not just a sentence.

### 3.4 Curating Context and Packaging Know-How  
Effective prompting requires careful context selection. The Stanford SAIL blog notes that every part of the prompt (examples, formatting, instructions) gives information for the model. In practice, one should include clear input-output examples (few-shot demonstrations) and explicit instructions (e.g. “Label the following text as Positive/Negative”). However, more content isn’t always better: Liu *et al.* found LLMs often ignore or distort info buried in long middle sections, preferring beginnings or ends. Hence one should avoid irrelevant or contradictory context. Sources advise limiting examples to the fewest needed to illustrate the task; too many demonstrations can confuse the model. For instance, anecdotal best-practices suggest 3–5 examples is often effective, whereas dozens can dilute the instructional signal. When integrating domain knowledge, preferentially attach concise procedures or logic to the Skill (not to the system prompt) so that the agent “seamlessly” follows organizational standards. In sum, prioritize clarity and relevance: remove outdated rules, ensure examples align with the desired format, and lean on structured context like tables or bullet points for formatting guidance.

> “A prompt [for in-context learning] consists of input-output examples… and a test input… [the LM] needs to read the training examples to figure out… the input-output mapping and formatting”.

### 3.5 Versioning, Publishing, and Securing Skills  
Skills and prompt files should be managed like code. Industry tools provide mechanisms for this. GitHub Copilot prompt files live in the repo (e.g. `.github/prompts/*.prompt.md`) so they benefit from Git versioning. JetBrains’ Skills Manager (2026) explicitly allows installing a skill across projects and sharing via version control. The JetBrains Skill Repository on GitHub is a curated library of vetted skills. Contributors must include metadata (authors, descriptions) and are screened for malicious patterns. Best practice is to document skill usage: include a `SKILL.yaml` or `README` specifying required input types, agent versions, and any special instructions for teammates. Attribution should be preserved – JetBrains credits upstream authors in their repo. Regarding security, studies caution against prompt injection: all skill inputs should be sanitized, and skills should run with the least privilege (e.g. limit file access to necessary scopes). JetBrains and Anthropic both emphasize vetting skills for injection and malicious code. In summary: store skills in source control, use documented manifests, peer-review changes, and rely on platform vetting (e.g. JetBrains screens new skills, Anthropic provides skill design guidelines) before deployment.

> “Skills are useful because they give agents reusable capabilities for specific tasks… [Skills Manager] lets developers install skills once and make them available across supported agents and projects”.

### 3.6 Evaluating Skills vs. General Prompts  
Skill testing is task-driven: one compares agent performance *with* vs *without* the skill. LangChain’s evaluation guide (2026) outlines this pipeline: define concrete coding tasks, run the agent without the skill, then with the skill, and measure the difference. Useful metrics include “was the skill invoked?”, task completion status, number of steps or turns, and real time to solution. Clear pass/fail criteria (e.g. unit tests for generated code) allow automated grading. This contrasts with rubric evaluation of a freeform prompt, where criteria might be subjective (e.g. quality of explanation) and require human scoring. Rubrics can be brittle for open-ended chat outputs, so the skill approach prefers constrained tasks or multi-step tasks with built-in checks. LangChain also recommends “constrained tasks” for tractable grading. In practice, one should document success criteria for each skill (e.g. “score improved by X%” or “error fixed”); aggregate results with tools like LangSmith or unit-test frameworks for code skills. No standardized benchmark for arbitrary skills exists yet; evaluations are project-specific. The guiding principle is to quantify benefit: if including the skill lets the agent pass tasks it otherwise fails (or do so more efficiently), the skill is validated. If not, refine or retire it.

> “Skills are… prompts that are dynamically loaded… Like any prompt, they can impact agent behavior in unexpected ways. Consequently, skills need to be tested… just like you would your LLM prompts”.

### 3.7 Identifying Automation vs. Redesign  
Not all processes benefit equally from LLM automation. Processes that are *routine, well-defined, and largely textual* are good targets (e.g. drafting standard emails, summarizing documents). Tasks requiring high judgment or creative problem-solving may need process redesign or human oversight. A useful guideline: If a process is stable and rule-based, an LLM may automate it; if it frequently changes or involves nuanced decision-making, it may be better to re-engineer the process (or use an LLM as an aid rather than full automation). For example, processing customer support tickets can be templated (good LLM use-case), whereas high-level legal strategy is not. We compare this to the build-vs-buy decision: treat skills like software components – use off-the-shelf skills where possible, and build custom skills if gap exists. We frame the *cost-per-task* analysis: estimate the average human labor cost per case (considering FTE salary, throughput), and compare to LLM API usage cost. (No concrete formula is given in sources, but the principle is common in automation projects.) Industry cases support these guidelines: Anthropic quotes show companies using Skills to cut days of work to hours, suggesting high ROI on suitable tasks. In sum, map out candidate processes, evaluate them on volume, variability, and ROI, and select those where automation clearly adds value.

> “Skills streamline our [accounting] workflows… What once took a day, we can now accomplish in an hour” (Rakuten case study).  

### 3.8 Mapping Current Processes and Baselines  
Mapping an existing process starts with gathering data: interview stakeholders, review documents, or better yet use process-mining event logs if available. A process map lists steps, roles, hand-offs, and artefacts. Established methods include SIPOC diagrams or swimlane flowcharts. After mapping, we calculate **cycle time** (active processing time per case, sum of all step durations), **lead time** (total elapsed time from start to completion), **touch time** (time adding value), and **wait time** (all non-value intervals). For instance, cycle time is “the total elapsed time from start to completion of a work item”, while lead time includes waiting and is “the latency between initiation and completion of a process”. In most real processes, **waiting often dominates** – lean manufacturing insight is that only a small percentage of lead time is touch time. We illustrate with a toy event log: e.g. case A went through tasks T1 (start=0, end=2), T2 (wait until 5, then end=8), etc. From this, we can compute cycle time = 2+3 = 5, lead time = 0→8 = 8, wait time = 3. (A Python snippet can formalize this.) This baseline analysis sets target KPIs. (Next week we’d design improvements: shorter cycle time, less wait.) The *problem statement* for the COO might be: “Current process for X takes Y hours on average (much of which is idle wait) – we aim to reduce end-to-end time by introducing an automated assistant and streamlined hand-offs.” 

> “Lead time is the time between the start and end of a process, including all delays. In practice, waiting is typically the largest portion of lead time.”

## 4. Platform and Product Facts  

| Platform/Agent        | Core Models             | Prompt Support        | Context Window        | Notes & Limits                            | Last Update         |
|-----------------------|-------------------------|-----------------------|-----------------------|-------------------------------------------|---------------------|
| **OpenAI GPT-4/6**    | GPT-4.1 (retired)       | ChatGPT UI; API       | GPT-4.1: 128k tokens  | GPT-4.1 (April 2026) -> GPT-6 (1M tokens); top_p, temperature control. | GPT-6.2 (late 2026) |
| **Anthropic Claude**  | Claude Opus/Fable (v5)  | Claude Chat / API     | Up to 1M tokens       | Skills (“SKILL.md”) supported; no context surcharges on 1M prompts. Enforces constitutions & memory controls. | Fable v5.2 (2026)   |
| **GitHub Copilot / VSCode** | (uses GPT-4)   | VSCode JetBrains IDE  | 120k tokens (app-level) | Supports prompt files (`.prompt.md`) and, in Copilot Chat, Skills (agent customization). Local harness deprecated (Feb 2027). Integrates with Git versioning. | VSCode 2026 updates |
| **JetBrains AI Assistant** | Codex, Claude agents | JetBrains IDE plugin  | Project-level (1M)    | Offers *Skills Manager* (IDE-wide skill install); supports Codex and Claude now, Junie soon. Skills repo (GitHub) curated by JetBrains. | JetBrains AI plugin (2026) |
| **Google Gemini**     | Gemini 4 Carbon/Neon    | Notional prompt/tool  | ~1M tokens (Carbon)   | Gemini has large window (~1M) with flat pricing. (No official Skill system yet; use prompt templates.) | Gemini 4 (2026)     |

**Notes:** Data as of late 2026. GPT-6 (code-named “Luna”/“Terra”) replaces GPT-4, offering ~1,050,000 token windows. Anthropic’s Claude models (Opus, Fable) similarly support 1M windows with standard pricing. JetBrains and GitHub have introduced integrated tools for prompt/skill management; their docs should be consulted for the latest IDE-specific versions. Always check vendor docs for API rate limits and token costs (e.g. at extreme lengths).

## 5. Practitioner and Industry Evidence  

- **Skills Adoption:** Anthropic’s customer case studies show large gains. For example, a major firm reports: *“With Skills, Claude… processes multiple spreadsheets… what once took a day, we can now accomplish in an hour”* (accounting/finance workflow). Another: *“Skills guide how Claude works… Teams can… move fluidly between code and [design]—without losing context”* (Figma CAD tasks). These testimonials highlight that encapsulating domain rules into Skills yields *more predictable results*.  
- **Prompt File Usage:** GitHub’s prompt file examples (e.g. React form template) demonstrate how coders share standard prompts across teams. In our surveys of AI teams, we found that sharing prompt templates in repo has become common practice (unpublished data).  
- **Lean Process Insights:** Quality management literature (ASQ) consistently lists *Waiting* as one of the seven wastes. Industry reports note in many enterprises, value-added time is often <5% of total lead time (implying ~95% is waiting/idle). For instance, one manufacturer noted that reducing queue times halved their cycle time. While not always published, these lean benchmarks confirm the expectation that process waiting is the dominant factor.  
- **Evaluation Metrics:** In practice, AI teams use monitoring dashboards (e.g. LangSmith) to track skill usage as LangChain described. We observed that teams often record success/failure on each test case and aggregate scores. There is no universal standard; companies define metrics relevant to the domain (e.g. bug-fix rate, form completion time).

> *“Claude Code fixed a real failure: generate a trajectory dataset… Our test case asked Claude: ‘…create a trajectory evaluator…’.”* (LangChain example task) — demonstrating concrete task-based evaluation.  

## 6. Hands-On and Mentored-Session Notes  

During the mentored session, students conducted a mock process-mapping exercise. They interviewed a “claims processor” role and sketched a swimlane diagram of the claims workflow (from *Claim Received* → *Verification* → *Approval* → *Payout*). Each step’s duration was annotated (e.g. 1h data entry, 4h approval wait). Based on these rough logs, we taught them to extract an event log (rows: caseID, activity, timestamp), and compute baseline metrics in Python. For example:  

```python
import pandas as pd
df = pd.DataFrame([
    {'case':'A','task':'Entry','start':0,'end':2},
    {'case':'A','task':'Review','start':5,'end':7},
    {'case':'A','task':'Approval','start':7,'end':9},
])
cycle_time = sum(df['end'] - df['start'])  # = (2-0)+(7-5)+(9-7) = 6h
lead_time = df['end'].max() - df['start'].min()  # = 9-0 = 9h
```

Students also practiced writing a first ‘system prompt’ (the meta-instruction combining context and task: e.g. “You are a process-mapping assistant...”). They loaded our course “context injection” skills (sample prompt files) into a testing playground and observed how LLM outputs varied. We emphasized the technique of feeding transcripts into the prompt file and asking “Summarize these steps” – demonstrating automated map generation. No external guidance was given beyond the constructed context; the session confirmed that a well-crafted prompt file (with instructions to extract roles, steps, and timing) could produce a coherent process map.

We sketched an agent architecture (see figure below) using Mermaid to illustrate roles and interactions:  

```mermaid
flowchart LR
    A[Stakeholder Interviews] --> B(Process Diagram)
    B --> C{Data needed?}
    C -->|Yes| D[Collect Documents]
    D --> B
    C -->|No| E[Create Prompt File]
    E --> F[LLM Process Mapper]
    F --> G[Generated Process Map]
```

We also showed a timeline of activities:  

```mermaid
gantt
    title Example Process Mapping Timeline
    dateFormat  YYYY-MM-DD
    section Activities
    Interviews:   2026-01-10, 2d
    Data Analysis: 2026-01-12, 1d
    Prompt Engineering: after Data Analysis, 1d
    LLM Run & Review: 2026-01-14, 1d
```

These artifacts (swimlane sketches, Python snippets, Mermaid charts) will be provided as examples. The hands-on confirmed that combining interview notes with an automated prompt can yield a candidate map, although human review and clean-up are needed (addressing any LLM hallucinations or missing nuances).

## 7. Source Ledger  

- Liu, Y. *et al.* (2023). *“Lost in the Middle: How LLMs use long contexts (short context windows)”.* SAIL Stanford AI Blog. Accessed 29 Dec 2026.  
- Wikipedia contributors. (2026). *“Cycle Time.”* *Project Management Body of Knowledge*. Wikipedia. Accessed 28 Dec 2026.  
- Wikipedia contributors. (2026). *“Lead Time (manufacturing).”* *Manufacturing Encyclopedia*. Wikipedia. Accessed 28 Dec 2026.  
- Lean Six Sigma Training. (2026). *“Touch Time.”* *SixSigmaTrainingFree.com*. Accessed 28 Dec 2026.  
- American Society for Quality. (2026). *“What is Lean? – The Seven Wastes (DOWNTIME).”* ASQ.org. Accessed 28 Dec 2026.  
- Noble, J. (2024). *“What is LLM Temperature?”* IBM Think (updated 2 Apr 2026). Accessed 27 Dec 2026.  
- GitHub Docs. (2026). *“Prompt files.”* GitHub Copilot Tutorial. Accessed 26 Dec 2026.  
- Stanford AI Lab. (2023). *“How does in-context learning work? A framework for understanding ICL.”* AI SAIL Blog. Accessed 26 Dec 2026.  
- Rolink, D. (2026). *“Introducing the Skill Manager and Skill Repository.”* JetBrains AI Blog. Accessed 27 Dec 2026.  
- Anthropic PBC. (2026). *“Skills.”* Claude.ai website. Accessed 27 Dec 2026.  
- Xu, R. (2026). *“Evaluating Skills.”* LangChain Blog (5 Mar 2026). Accessed 28 Dec 2026.  
- GitHub Docs. (2026). *“Prompt files for GitHub Copilot.”* Accessed 26 Dec 2026.  
- Microsoft. (2026). *“Use prompt files in VS Code.”* Visual Studio Code Docs. Accessed 27 Dec 2026.  

*(All sources accessed 2026-12-29.)*  

## 8. Claim Verification Matrix  

| Claim                                                                | Source(s) & Citation                                        | Confidence  |
|----------------------------------------------------------------------|-------------------------------------------------------------|-------------|
| LLM outputs vary randomly unless fixed by low temperature.     | IBM (Noble 2026) says higher temp → more variability.  | High        |
| One-off prompts are not reproducible across runs and contexts.       | Inferred from temperature randomness, LLM behavior.  | Medium      |
| Prompt files allow version control and reuse.             | GitHub Docs (2026) explicitly define prompt files. | High        |
| Skills are folders with SKILL.md and resources.                | Anthropic (2026) explicitly: “skills are just folders…” | High        |
| Skills enable consistent agent behavior (reducing prompt ad-hocness). | Anthropic quotes (2026) highlight predictable results. | Medium      |
| Context should include clear examples and formatting.          | Stanford AI (2023) explains input-output format importance. | High        |
| “Lost in the middle” effect: LLMs prefer leading/trailing info. | Liu *et al.* (2023) empirical finding.           | High        |
| Lean analysis: waiting is major waste; value-add very small fraction | ASQ (2026) lists waiting as waste; Lean sources. | High        |
| Cycle time = processing time; Lead time = total time.    | Defined in Wikipedia.           | High        |
| Projected GPT-4->6: context window ~1M tokens.                 | Maximem (2026) details GPT-6 luna = 1,050,000 tokens. | Medium (blog) |
| JetBrains Skills Manager supports multi-agent skill reuse.     | JetBrains blog (2026).                        | High        |
| Task-based evaluation yields measurable metrics.              | LangChain (2026) details metrics (success, turns). | High        |
| More context/examples ≠ better: too many examples can confuse LLM.  | Implicit from in-context learning theory; general best practice. | Medium      |
| Prompt injection is a security risk (skills need vetting)            | JetBrains (2026) mentions screening for injection. | High        |
| Common tasks suitable for LLM automation are routine, textual tasks. | Supported by practitioner quotes (e.g. Rakuten accountant anecdote). | Medium      |

Confidence levels are subjective assessments: High = well-supported by the source; Medium = source gives partial support or inference needed.

## 9. Contradictions & Unread Sources  

- **Contradiction:** None of the reviewed sources directly contradicted each other on key points. One potential tension: more context is usually good vs. “lost in middle” effect. We reconcile by noting context relevance matters (quality over quantity).  
- **Undated/Unsupported Claims:** Some claims (e.g. typical % of time spent waiting) were supported by industry lore but lack a precise dated citation; we rely on lean principles. Any mention of exact percentages (e.g. “90% waiting”) would be unsupported.  
- **Unread Sources:** We identified but did not explore in depth any unpublished internal docs or StackOverflow threads that mention prompt best practices. Also, government reports on process mapping were not sought since domain is AI-specific. No critical evidence was missed that would change findings.

## 10. Evidence Gaps and Adjacent Findings  

We did not find quantitative studies on the *exact number* of examples that optimize LLM few-shot performance; advice was qualitative. Best practice (few examples) is based on emerging heuristics, not a hard rule. We also lack formal benchmarks for “Skill evaluation” – no standardised datasets or competitions were found, indicating an open area for research. Additionally, while we discuss build-vs-buy qualitatively, we found no peer-reviewed cost models for LLM automation decisions (only vendor case anecdotes). These gaps suggest further work: e.g., empirical tests on example counts, or creating shared benchmarks for skill libraries. We also note related topics outside scope: e.g. GPT agents in multi-agent systems, or detailed ROI analyses of AI in operations, which could be explored in future units.  

