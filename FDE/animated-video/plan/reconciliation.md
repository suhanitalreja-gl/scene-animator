# Reconciliation: Week 1, Prompting, Discovery and Evaluations

Profile: `fde`. Unit folder: `FDE`. Written 24 December 2026 (the research date of all three briefs). Briefs reconciled: `research-brief-chatgpt.md`, `research-brief-gemini.md`, `research-brief-claude.md`. The deep-research prompt (`deep-research-prompt.md`) is the shared assignment and is not an independent source.

Method note for the approver. Each brief (215 KB, 295 KB and 213 KB) was read in full by a separate reading agent, which wrote a structured digest (sources, claims by subtopic, audit, contradictions, reversals, worked examples, recency). This reconciliation was written from those three digests, not from the briefs directly. Passages are cited by their first words as the digests preserved them. Where a figure is used in a plan, the plan cites the register id and the figure should be re-checked against the brief before narration is written. Section 4 lists every place where the briefs disagree.

Source ids (`S1` and so on) refer to `source-register.md`. "Brief-C" is the ChatGPT brief, "Brief-G" the Gemini brief, "Brief-K" the Claude brief.

## 1. Claims in every brief

Confirmed by agreement of all three. These carry the plan.

| Claim | Where each brief states it (first words) | Register |
|---|---|---|
| A language model predicts the next token, and the same mechanism that makes it fluent lets it produce confident errors. | Brief-C: "a large language model predicts the text that should come next". Brief-G: "Because NTP optimizes plausible linguistic continuation rather than external truth verification". Brief-K: the OpenAI "Why language models hallucinate" passage on training that rewards guessing. | S1, S3 |
| Token counts depend on the tokenizer, so a budget made from word counts is unreliable. | Brief-C: "Never budget by word count alone". Brief-G: Singh and Strouse on digit grouping. Brief-K: OpenAI help article and the Claude pricing page on tokenizer differences. | S4, S5 |
| The context window is finite and each call is independent unless the application resends earlier text. | Brief-C: "each text generation request is independent and stateless". Brief-G: "Every API call to an LLM is stateless". Brief-K: OpenAI conversation state guide. | S10 |
| Evidence placed in the middle of a long input is often used worse than evidence near the ends, and fitting in the window is a separate matter from being used. | All three cite Liu et al. | S6 |
| Temperature zero does not guarantee identical output from a hosted model. | Brief-C: "can produce divergent outputs for identical inputs". Brief-G: "Crucially, even setting T = 0". Brief-K: the Thinking Machines 1,000-run experiment. | S14, S15 |
| More reasoning does not always improve an answer, and extra reasoning is paid for as output. | Brief-C: "optimal thinking length varies across problem difficulty". Brief-G: overthinking on straightforward tasks. Brief-K: "Longer reasoning can lower accuracy". | S11, S12, S17 |
| A plain model has no live data, no actions and no state across calls, so a tool is what performs an action. | Brief-C: "each text generation request is independent and stateless". Brief-G: "The model can describe these actions, but only a tool can perform them". Brief-K: tool use overview. | S10, S24 |
| An agent is a model that decides its next step in a loop, using tools and the results it reads back. | Brief-C: "until an exit condition is reached". Brief-G: loop anatomy from ReAct. Brief-K: the Agent SDK loop page. | S20, S21, S25 |
| The four-stage autonomy sequence (chat assistant, GenAI workflow, agentic workflow, autonomous agent) is the program's own, and published schemes divide the space on other axes. | Brief-C: "These building blocks aren't prescriptive." Brief-G: table of four schemes. Brief-K: "Autonomy spectrum four labels: NOT SUPPORTED AS NAMED". | S20, S27 |
| A run needs limits kept outside the model's own judgement: step, budget, error and human-input exits. | Brief-C: "Always bound autonomous loops." Brief-G: four exit gates. Brief-K: Agents SDK max turns and the SDK loop page. | S21, S25, S32 |
| Goal drift is a documented failure of long runs. | Brief-C and Brief-G: Menon et al. Brief-K: Arike et al. | S33, S34 |
| No controlled study shows goal-first prompting beating step-by-step prompting in general. Vendors advise outcome-first for open work and explicit steps where order matters. | Brief-C: "overly specific guidance can now hinder results" beside ordered-step guidance. Brief-G: "Match the level of specificity to the task's fragility". Brief-K: "no head-to-head study". | S38, S39, S40 |
| GCS (Goal, Context, Success) is the program's pattern. Each element has support in provider guidance, and the name and grouping have none. | All three. | S38, S39, S46 |
| Start with the simplest approach that meets the requirement, and add structure only when it earns its cost. | Brief-C: "Use the lowest level of complexity that reliably meets your requirements." Brief-G: "start with the simplest solution". Brief-K: "find the simplest solution possible". | S20, S31 |
| The mapping from interview answers to a GCS prompt is the program's own and has not been validated as a standard method. | All three say so in their audits. | none (program) |
| A gold set holds representative inputs with expert reference answers broken into atomic facts, scored by fact-level precision and recall. | Brief-C and Brief-K: FActScore. Brief-G: "A gold test set pairs representative inputs with expert-verified reference facts". | S52, S55 |
| A gold set is a sample: coverage gaps and distribution shift limit what a score says. | Brief-C: "the distribution of user prompts can shift substantially over time". Brief-G: GeneBench. Brief-K: the evals FAQ. | S56, S57, S58 |
| Citation, repeated sampling and a model judge each help detect unsupported claims and each has a documented limit. | Brief-C: "position, verbosity, and self-enhancement biases". Brief-G: "However, LLM judges are not fully reliable themselves." Brief-K: SelfCheckGPT and judge papers. | S53, S54, S59 |
| Permitting the model to say it does not know reduces unsupported answers. | Brief-C: "reward guessing over acknowledging uncertainty". Brief-G: abstention. Brief-K: Anthropic "Reduce hallucinations". | S3, S61 |
| The unit's "Azure ML Studio" is written "Azure Machine Learning studio", and "Microsoft Foundry" is the current name. | All three. | S68, S69 |

## 2. Claims in two briefs

| Claim | Present in | Missing from |
|---|---|---|
| Qwen3 shows one model offering thinking and non-thinking modes, with a budget that constrains effort. | Brief-C, Brief-K | Brief-G (names current hybrid models instead; model names are MONITOR) |
| ReAct interleaves reasoning and action, and the paper publishes full trajectories. | Brief-C (ALFWorld, Appendix D.2.1), Brief-G (HotpotQA) | Brief-K (lists ReAct as found but not read) |
| Five Whys is a manufacturing-origin habit with a documented critique: it follows one causal chain. | Brief-C (pre-work technique plus GOV.UK discovery guidance), Brief-K (Card, 2016) | Brief-G |
| Interviews are structured around neutral open questions, concrete examples and confirmation of findings. | Brief-C (GOV.UK Service Manual), Brief-G (BABOK and IIBA) | Brief-K (found but unread) |
| Simulated requirements interviews recover only part of what is unstated. | Brief-C (ReqElicitGym: fewer than half of implicit requirements elicited), Brief-G (LENS and two 2026 studies) | Brief-K (names the same paper unread) |
| Unspecified requirements degrade results: prompts that leave a target unstated lead the system to pick one silently. | Brief-C (Ambig-DS), Brief-K (Ambig-SWE, "What Prompts Don't Say") | Brief-G (cites "What Prompts Don't Say" for a figure; see section 4) |
| Recall is a separate quantity from precision for long-form answers. | Brief-C (Jafari et al.), Brief-G (same paper, "Importance-Aware Recall") | Brief-K (SAFE F1@K variant) |
| Microsoft guidance separates usage fields: input tokens, output tokens, a reasoning subset inside output, a cached subset. | Brief-C, Brief-G, and Brief-K (as a field list with one unverified Chat Completions detail) | none |

## 3. Claims in one brief

Kept when the claim has substance and a source. Marked with the brief.

| Claim | Brief | Decision |
|---|---|---|
| "2 + 2 = 4" is five tokens under one encoding and seven under another (OpenAI cookbook, 2022). | Brief-C | Keep as a documented example. The cookbook page is archived. |
| An Anthropic engineering account: a context-reset workaround became unnecessary after a model change ("The resets had become dead weight."). | Brief-C | Keep for the over-engineering scene as one vendor's account. |
| A memory simulation: 41 of 57 graded facts rose to 57 of 57 when storage design and instructions changed together. | Brief-C | Use only as a caution that two changes cannot be credited to one. Optional. |
| A memory split between "memory" as cross-session storage and "working state". | Brief-C | Keep: it decides how segment 2 words the agent definition. |
| Ambig-DS: ambiguity cut performance across 51 target tasks and 61 objective tasks and five agents. | Brief-C | Keep; data-science tasks only. |
| Seegmiller and Preum: 192 prompt-shift settings across time, user group and geography showed performance losses. | Brief-C | Keep for the limits of a gold set. |
| NoLiMa: 11 of 13 models fell to half their short-context accuracy by 32,000 tokens when no literal keyword overlap helped. | Brief-G | Optional. Single brief, 2025. |
| "Length Is Cheap, Competition Is Not": rival similar passages hurt retrieval far more than neutral filler, in five small open models. | Brief-G | Do not use as fact on screen. Single brief, small models. |
| Singh and Strouse: right-to-left digit grouping raised seven-to-nine-digit addition accuracy by up to 20 percent in the models studied. | Brief-G | Keep with its scope. Brief-C cites the same paper for digit grouping only. |
| A hybrid-routing study cut thinking tokens 37 percent with a 1.5-point accuracy trade on one benchmark. | Brief-G | Do not use. Narrow benchmark, preprint. |
| A fixed-cost illustration: input, cached input, visible output and reasoning output priced per million tokens. | Brief-K | Use the arithmetic structure with labelled illustrative rates. Do not use any vendor price. |
| The Claude Agent SDK four-turn walkthrough ("Fix the failing tests") as documentation of a loop. | Brief-K | Optional documented illustration. |
| Vendor evaluation data: one release's claims were 23 percent more likely to be correct while responses were only 3 percent less likely to contain an error. | Brief-K | Strong reversal for per-claim versus per-response scoring. Product-fact age is outside the six-month window, so it is a MONITOR candidate; see section 5. |
| One model scored higher accuracy than another and also made far more wrong answers because it abstained far less (SimpleQA, via OpenAI's hallucination post). | Brief-K | Keep as the origin of "accuracy-only scoring rewards guessing", attributed to OpenAI's September 2025 post. Outside the evidence window; justified as the original statement of the mechanism. |
| Legal research tools sold as hallucination-free still hallucinated in 17 to 33 percent of the queries tested (Magesh et al., 2024). | Brief-K | Keep as a documented limit on grounding. Outside the window; original study. |
| UK regulator news story, 19 November 2026, on insurance claims handling. | Brief-K | Keep as context for what a regulator asks. Its figures stay out unless re-read. |
| A practitioner post-mortem: an agent retried a failing call for 63 hours and ran up a large bill. | Brief-G | Do not use. One undated post, first person, reconstructed trace. |
| LangChain's 2026 survey: 57.3 percent of 1,340 respondents run agents in production; observability 89 percent against evaluation 52 percent. | Brief-G | Do not use. Adoption statistics with fieldwork before the window; market-adjacent. |
| Gartner forecasts: 40 percent of enterprise applications with task-specific agents by 2026; over 40 percent of agentic projects cancelled by 2027. | Brief-G, Brief-K | Do not use. Market-adjacent and outside the window. |
| A KPMG forward deployed engineer interview (Business Insider, 20 September 2026). | Brief-C | Do not use. Search-index text only, one company, and the role must not be defined through one company. |

## 4. Contradictions

| # | Conflict (both sides) | Side the plan takes, and why |
|---|---|---|
| 1 | Brief-C quotes Anthropic as "LLMs using tools based on environmental feedback in a loop". Brief-K lists that wording as not verifiable. | The plan paraphrases and quotes nothing. A quotation that one brief could not verify is not used. |
| 2 | Brief-C dates OpenAI's agents guide 15 January 2026. Brief-K says the PDF carries no publication date. | The plan states no date for it and uses it for concepts only. |
| 3 | Brief-C uses a usage example of 81 input, 1,035 output (832 reasoning) and 1,116 total from the "Create a model response" reference. Brief-G and Brief-K use a reasoning-guide example of 75 input and 1,186 output (1,024 reasoning), 86.3 percent of output. | The plan uses the 75 and 1,186 example from the page dated 15 December 2026, labelled MONITOR. Both examples show the same structure: reasoning tokens sit inside output. |
| 4 | Brief-K marks "code and numbers are split into tokens in particular ways" as not supported. Brief-C and Brief-G cite Singh and Strouse and a code-tokenizer paper for it. | Two briefs source it. The plan keeps the numbers claim, scoped to the models studied, and drops any claim about code beyond "identifiers are split into pieces" (Brief-G, one source). |
| 5 | Memory in the agent definition. Brief-G treats memory as one of four components. Brief-C finds the definition defensible only if memory includes working state, and notes that Anthropic uses "memory" narrowly for storage across sessions. Brief-K shows Microsoft treating memory as an optional built-in tool. | The plan keeps the unit's wording, "a model in a loop with tools and memory", and teaches memory as working state in the context plus an optional store across sessions. It says that sources differ on how essential the store is. |
| 6 | Outcome-first against explicit steps. Brief-C reports that overly specific guidance can hinder results with a newer model. Brief-K reports a 19 percent drop as requirements are specified and also reports provider advice to write explicit steps where order matters. Brief-G frames it as degrees of freedom. | The unit says goal-oriented prompting is preferred for agents. The plan teaches it as the default for open work, with explicit steps where order or policy matters, and states that no controlled study ranks one above the other. See OD-4. |
| 7 | Context rot. Brief-G reports raw length matters less than rival similar passages (small open models). Liu et al. and NoLiMa stress position and length. Brief-K's Chroma report finds long full prompts do worse than short focused ones. | The plan teaches that fitting is not using, that position matters, and that near-duplicate passages compete. It claims no universal rule. |
| 8 | Hallucination types. The unit lists four (fabricated, wrong attribution, unsupported inference, outdated). Brief-K finds wrong attribution is not a top-level category in the sourced taxonomies and outdated knowledge is a cause. Brief-G finds no study of attribution rates. Brief-C offers the four as a crosswalk, not a validated taxonomy. | The plan teaches the four as the working categories of this unit, each tied to a check, and says nothing about their frequency. |
| 9 | Vectara leaderboard figures differ inside Brief-K between its body and its summary table. | The plan uses no leaderboard figure. |
| 10 | Three different worked precision and recall examples: Brief-C (four gold facts, five stated, precision 60 percent, recall 50 percent), Brief-G (ten gold facts, eight claims, 75 and 60 percent), Brief-K (eight gold facts, seven stated, 71.4 percent strict precision, 62.5 percent recall). | The plan uses Brief-C's ledger because its four gold facts are exactly the facts the case supplies, so no invented figure enters. The arithmetic was rechecked: precision is 3 of 5, recall is 2 of 4. |
| 11 | Brief-G's ReAct figures ("56 percent to 0 percent", "86 to 94 percent") read as rates. In the paper they are shares of sampled cases. | The plan uses no ReAct percentage. |
| 12 | LENS: 73 percent precision at best setting against 50 percent at temperature zero in the sweep, relation unexplained (Brief-G). | Not used. |
| 13 | Azure reasoning page contradicts itself on whether reasoning models accept temperature (Brief-K). | The plan makes no statement about which models accept temperature. |
| 14 | Azure AI Inference SDK retirement: Brief-C gives 26 August 2026 as a documented date. Brief-K calls it "now-retired" without a date and finds no deprecation on the package page. | Out of scope. The SDK belongs to the deferred hands-on work. |
| 15 | Page dates conflict for three Microsoft pages (Brief-K). | Those pages support decision guidance and evaluator names only; none is quoted. |
| 16 | The ReAct "success" statistics sit beside Brief-K's remark that no real captured agent trace was opened. | The plan uses the published ALFWorld trajectory (documented) and labels every insurer trace illustrative. |
| 17 | "5-step interview protocol" (Brief-G ledger) against the three stages in its body. | The plan teaches prepare, conduct and confirm. |

## 5. MONITOR flags

Time-sensitive claims. None may reach narration or the screen without a re-read of the live page on the recording date (the standing rule in CLAUDE.md for fast-changing facts).

| Claim | Source | Plan treatment |
|---|---|---|
| Model names and identifiers: gpt-6.1-terra, gpt-6.3-astra, gpt-6-sol, Claude Fable 5.2, Opus 5.6, Sonnet 5.6, Haiku 5.5, Gemini 3. | Brief-G, Brief-K | Not used. Narration says "a reasoning model" and "a hybrid model". |
| Per-token prices ($8 and $40 per million for one tier; others in Brief-K); Azure prices were not retrievable. | Brief-G, Brief-K | Not used. The cost scene uses a formula and invented, labelled rates. |
| Reserve at least 25,000 tokens for reasoning and output when profiling. | Brief-G (Microsoft reasoning page) | Not used. |
| Usage example: 75 input, 1,186 output, 1,024 reasoning. | Microsoft Learn, 15 December 2026 | Used in segment 1, MONITOR. |
| Context ceilings, the 272,000-token long-context threshold, caching windows, quota tables. | Brief-K | Not used. |
| Reasoning effort values and defaults. | Brief-K, Brief-G | Not used. |
| Platform names: Microsoft Foundry (current), Azure AI Foundry and Azure AI Studio (historical), Azure Machine Learning studio. | Brief-C (Microsoft migration page, 8 December 2026), Brief-K | Not named in narration, because no topic names them. Names recorded for later segments and the deferred work. |
| azure-ai-projects 2.12.1, Python 3.10 or later, Entra ID authentication, Responses API call shape. | Brief-C, Brief-G, Brief-K | Deferred work only. Not used. |
| Prompt flow retires 20 April 2027. | Brief-K | Not taught. |
| Vendor evaluation card: claims 23 percent more likely correct, responses 3 percent less likely to contain an error (card published 23 April 2026, corrected 19 August 2026). | Brief-K | Optional in segment 9. Older than six months for a product fact, so MONITOR and re-read before use. |
| Vectara leaderboard (updated 22 October 2026). | Brief-K | Not used. |
| Documentation pages with no date (OpenAI conversation state, reasoning guide, evaluation guide; Anthropic tool use, prompting and evaluation pages). | all | Concepts only. Marked "undated, confirmed current" in the register. |
| Claude Code changelog entry and VS Code 1.150. | Brief-C | Not used. Deferred work. |

## 6. Genuine reversals

Candidates for a moment where the evidence overturns the obvious reading. A segment carries one at most, and only where a brief supports it.

| Topic | Reversal | Brief | Use |
|---|---|---|---|
| 1 | Temperature zero looks like "same prompt, same answer". A published experiment of 1,000 identical requests at temperature zero produced 80 different completions, and the first split came at token 103. The cause is server load and batching, not sampling. | all three | Segment 1, scene on non-determinism. |
| 1 | A long input that fits is not an input the model used: evidence in the middle was used worse than evidence at the ends. | all three | Segment 1, context window scene. |
| 1 | More reasoning can lower accuracy and always raises the bill. | all three | Segment 1, reasoning scene. |
| 2 | A fixed workflow can allow less discretion than a chat assistant, so the autonomy stages are not a ladder. | Brief-C, Brief-G | Segment 2, spectrum scene, as a caution. |
| 3 | Reaching the step limit says why a run stopped, not that the task passed. | Brief-C | Segment 3, stopping scene. |
| 4 | Giving an agent more room does not mean giving it less detail: delegation pairs freedom on the path with precision on the outcome. | Brief-K, Brief-G | Segment 4, delegation scene. |
| 5 | A rewrite that adds Goal, Context and Success can look like a gain when storage or inputs changed at the same time. | Brief-C | Segment 5, iteration scene. |
| 6 | Outgrowing a prompt does not mean building an agent. Auditability and determinism needs point to a fixed workflow or ordinary code. | Brief-K, Brief-C | Segment 6, signals scene. |
| 7 | A pain point or an interview cannot show the portfolio-wide cause; a well-supported brief can pass review before any operational improvement is measured. | Brief-C | Segment 7, symptoms scene. |
| 8 | Keeping only the correct answers raises precision to 100 percent and leaves recall unchanged. A short answer hides omissions. | Brief-C, Brief-G | Segment 8, scoring scene. |
| 9 | Models trained to maximise accuracy guess, and the higher-accuracy model in OpenAI's example also gave far more wrong answers. Grounded legal tools still hallucinated in 17 to 33 percent of tested queries. | Brief-K, Brief-C | Segment 9, types and remediation scenes. |

## 7. Learning outcomes and topics

Status of each learning outcome in each brief's own audit. Brief-G audits at topic level; its LO roll-up is the reading agent's, marked (rolled up).

| LO | Brief-C | Brief-G | Brief-K |
|---|---|---|---|
| 1 Explain how LLMs behave | Supported | Supported (rolled up) | Supported |
| 2 Agents extend LLMs: a model in a loop with tools and memory | Partly supported | Partly supported (rolled up; 2.5) | Supported for extension; partly for "memory" |
| 3 First glimpse of the agent loop | Supported | Supported | Supported |
| 4 Prompting as first accomplishment; goal-oriented prompting preferred | Partly supported | Partly supported (4.1 to 4.3) | Partly supported for both parts |
| 5 GCS prompts | Partly supported | Partly supported | Supported per element; the name is the program's |
| 6 Where a goal-oriented prompt is enough | Partly supported | Supported (rolled up) | Partly supported |
| 7 Discovery interview and meta-prompting | Partly supported | Partly supported (7.4) | Partly supported; interview-to-GCS: not supported by any source |
| 8 Evaluate outputs and manage hallucinations | Supported | Partly supported (rolled up; 8.5) | Supported, each method with documented limits |

Topic claims rated partly supported, or the program's own convention, in at least two briefs. Narration states these as practice and never labels them.

- 1.3 forgetting and the middle: automatic forgetting and a universal middle failure are too broad. Say what the studies measured.
- 1.4 the three-way label of direct, reasoning and hybrid is teaching shorthand.
- 2.2 memory in the definition (contradiction 5).
- 2.5 the four stages, and the claim that they climb.
- 4.1 "first accomplishment" is a curriculum decision. 4.2 to 4.3 preference for goals (contradiction 6).
- 5.1 "single" goal, 5.4 the template, 5.5 the one-to-one mapping from a weak output to a missing G, C or S.
- 6.1 the five criteria; frequency and volume have no named source. 6.3 auditability and strict service levels have no named source as triggers.
- 7.1 embedding on site is not universal. 7.3 the interview structure. 7.4 the answer-to-GCS mapping.
- 8.5 the four hallucination types are working categories. The exercise labels "correct, wrong, made up, not found" belong to the deferred work and are not used.

Gaps the briefs share. No source supports quantified loop or over-engineering losses. No real insurer trace, interview transcript or cost data exists, so every insurer scenario in the plans is illustrative. No gold-set pass mark is established anywhere. The case itself supplies no numbers, so the plans invent none that they present as fact.
