# Reconciliation: Foundations and Prompting for Agents

Unit: Week 1, folder `MAIA/module2`. Sources read in full: `research-brief-claude`, `research-brief-gemini`, `research-brief-openai`, and the seed `prompt-template-seed`. Passages are cited by their first words.

How far to trust each source:

- `research-brief-claude` cites a URL and an access date for almost every claim, tests each claim in the week's wording, and marks its own examples "constructed" and its own arithmetic "calculated". It covers Anthropic and OpenAI and leaves Google out.
- `research-brief-gemini` cites URLs throughout and covers Google too, but leans on secondary blogs for several figures (OpenAI small-tier price, prompt versioning, context rot, limits). The end of its Appendix A holds stray text in which the tool argues with itself about its source count. That text carries no evidence and is ignored; the count it argues over (61 against 60) does not affect any claim used here.
- `research-brief-openai` cites no URLs, uses placeholder references such as "[83]", and builds its model examples on GPT-4.1. It counts as agreement on concepts and never as the only support for a figure.
- `prompt-template-seed` is the course's own material. The claude and gemini briefs both say they did not receive it. It decides the content of the prompt pattern. Its prices and model names are older than the briefs' and lose to them.

## 1. Claims in every brief

- The context window holds everything the model reads in one call and is measured in tokens. (claude "The context window holds the system prompt"; gemini "Mechanically, each stateless API request"; openai "When you send text to an LLM")
- Input and output tokens are both billed. (claude "This section supports LO1"; gemini "A large language model (LLM) does not retain"; openai "LLMs have a **context window**")
- Accuracy falls as the context grows. Each brief carries Anthropic's warning. (claude "On window size, the vendors' own pages"; gemini "This mental model breaks down when teams treat"; openai "Overloading the context window")
- Higher effort spends more tokens and time; a smaller model is enough for some narrow work. (claude "On variation, Horace He"; gemini "Empirical evidence overturns three"; openai "Practically, choose a model tier")
- An agent is a model that works in a loop with tools; a chat and a fixed workflow differ from it. (claude "This section supports LO2"; gemini "A bare chat model is like"; openai "An *agent* is an LLM plus a *harness*")
- The model asks for a tool; the surrounding code runs it and returns the result. (claude "A run starts with a request"; gemini "Mechanically, each iteration divides work"; openai "In code, you typically loop until")
- A tool definition has a name, a description and an input schema. (claude "Your code sends the model a list"; gemini "Mechanically, each client tool definition"; openai "In practice, we register tools")
- A tool failure goes back to the model as information. (claude "Your code sends the model a list"; gemini "Mechanically, each client tool definition"; openai "Common issues include *malformed tool outputs*")
- Loops need a hard limit on steps. (claude "Runs without good stopping rules"; gemini "Agent loops break down when developers"; openai "A lead must define limits")
- TCR and GCS have no published source outside this programme. (claude "A task says what to produce"; gemini "Independent evidence validates the conceptual split"; openai "While we did not find third-party sources")
- A prompt alone is enough for self-contained work that a person reads. (claude "This section supports LO7"; gemini "If the model is the brain"; openai "If the task is *one-shot*")
- A test set covers part of the problem; live failures become new cases. (claude "A test set covers what you thought of"; gemini "Strong empirical evidence supports both"; openai "Evaluating an agent means defining")

## 2. Claims in two briefs

- Hosted models vary at temperature 0 because batch sizes vary. (claude "On variation, Horace He"; gemini "Empirical evidence overturns three". openai says the opposite, see section 4.)
- List prices per million tokens in and out: Claude Fable 5.2 $8 and $40; Claude Opus 5.6 $4 and $20; Claude Sonnet 5.6 $2 and $10; Claude Haiku 5.5 $0.10 and $0.50; GPT-6.3 Astra $8 and $40; GPT-6.2 Sol $2 and $10; GPT-6.1 Terra $1 and $5; GPT-6 Luna $0.10 and $0.50. (claude "| Claude Fable 5.2"; gemini "Mechanically, each stateless API request". openai has superseded models.)
- The line between a workflow and an agent is who picks the next step: code written in advance, or the model. (claude "This section supports LO2"; gemini "Mechanically, the architectural boundary")
- Start with the simplest thing that works. (claude "Both vendors advise starting"; gemini "Primary vendor engineering guides converge"; openai agrees in weaker words)
- Memory works within a run (the growing history) and across runs (notes kept outside the model). (claude "Memory needs care"; gemini "Mechanically, the architectural boundary")
- Real runs also end from outside: step caps, spend limits, cut-offs, refusals. (claude "The week names three ways"; gemini "This cycle originates in ReAct")
- "What a tool remembers" is no field in a tool definition; the application keeps the state. (claude "The week's phrase"; gemini "This layer breaks down when teams")
- Output that fits a schema can still hold a wrong value. (claude "**Finance (constructed).** An agent sorts supplier"; gemini "Research from 2024 to 2026 clarifies")
- Refusals and cut-off replies can miss the schema, so check why the reply stopped before parsing it. (claude "For the final answer, both vendors"; gemini "This layer breaks down when teams")
- Anthropic recommends three to five varied examples. (claude "Examples and stopping rules do much"; gemini "Mechanically, providers enforce an instruction hierarchy")
- One added line about reply length cost about 3% in quality in April 2026 and was removed four days later. (claude "One line can matter"; gemini "Production postmortems provide concrete evidence")
- "A prompt isn't a guarantee", from Anthropic's guide to Claude Opus 5.6. (claude "The main error is treating"; gemini "Agent prompting breaks down in two")
- Start with 20 to 50 simple cases drawn from real failures. (claude "The figure of 20 is a sensible start"; gemini "Strong empirical evidence supports both"; openai says the number has no source)
- Grade the end state, never the agent's claim. (claude "Anthropic's vocabulary is worth teaching"; gemini "Mechanically, effective agent evaluation")
- Match the fix to the failure: context, effort, prompt, harness, fresh conversation. (claude "After a run, read the failures"; gemini "Failure Observed in Traces")

## 3. Claims in one brief

Kept, with substance and a source:

- claude: 1,000 runs of one prompt at temperature 0 gave 80 different answers, the most common 78 times ("On variation, Horace He"). gemini cites the same study without this figure.
- claude: a small-first cascade scored 97.95% against 97.88% for the larger model at 2.19 times lower cost, on 1,319 school-maths questions ("On variation, Horace He"). One benchmark.
- claude: focused inputs of about 300 tokens beat full inputs of about 113,000 across 18 models ("On window size, the vendors' own pages").
- claude: agents used about four times the tokens of chats, June 2025 ("Agents also cost more"). Anthropic's own data.
- claude: APEX-Agents. Between 0.0% and 29.8% of runs hit the step cap, yet 40.3% to 62.2% scored zero ("The strongest evidence concerns how runs end"). Models now superseded.
- claude: the Claude Agent SDK's `success` result means only that the loop ended (same passage).
- claude: early versions of Anthropic's research agent searched endlessly for sources that did not exist and started 50 helpers for simple questions ("Runs without good stopping rules").
- claude: models met 41.1% of requirements nobody had stated ("Research does show the cost of leaving"). Older models, single prompts.
- claude: single agent 20 minutes and $9, full harness six hours and $200; the first game did not work, the second did ("A fuller harness can produce better work"). One run of each.
- claude: `allowed_tools` approves tools in advance and does not remove the others ("Support for each limit varies").
- claude: 18 of 20 fits a true pass rate from 70% to 97%; a fault in 1 input in 100 has an 18% chance of appearing in 20 random cases ("The figure of 20 is a sensible start"). Recalculated for this plan with the same method: 69.9% to 97.2%, and 18.2%.
- claude: a guardrail runs during live work and can stop an action; an eval runs afterwards or before release ("This section supports LO8").
- gemini: check the spend before each model call, because checking afterwards lets the last call pass the budget ("Mechanically, a simple harness enforces").
- gemini: the harness gate with 8 steps, 60 seconds and $0.50 ("Minimal Python code excerpt (pure-Python harness gate").
- gemini: "improve customer retention" is vague, with no sources, limits or definition of done ("This framework breaks down when teams confuse").
- seed: the one question that separates a task from a goal ("Ask one question: could I write the steps"); the hand-back rule for reversible and shared actions ("A goal prompt needs two additions"); criteria answerable yes or no in under a minute ("This is your checklist for judging", "Keep every check under a minute"); two failed corrections, then restart ("The diagnostic at the bottom saves").

Left out:

- gemini: the December 2026 press report about rogue agents and hidden cheating. One newspaper account, no primary report retrieved, and the week does not need it.
- gemini: FrugalGPT and RouteLLM figures. Both compare against GPT-4 and add nothing to the 2026 cascade study.
- gemini: the "Format Tax" and constrained-decoding debate, also in claude. Too fine for a first week, and the sources disagree.
- openai: every price and model example, and the unnamed "one expert" quotations.

## 4. Contradictions

| # | Readings, verbatim | Side taken and why |
|---|---|---|
| 1 | openai: "A temperature of 0 forces the single most probable token each step (deterministic)." claude: "'Temperature 0 gives the same answer every time' failed in the Thinking Machines test". gemini: "non-determinism occurs even without random sampling" | Answers vary at temperature 0. Two briefs cite the experiment; the third cites nothing. |
| 2 | openai: "GPT-4.1 mini costs ~$0.40 per million input tokens". seed: "Sonnet 5 at \$2 in and \$10 out per million, Opus 5 at \$5 and \$25". claude and gemini: the December 2026 line-up in section 2 | claude and gemini, from vendor pages accessed 2026-12-28. Every price is MONITOR. |
| 3 | GPT-6 Luna at $0.10 and $0.50. claude cites OpenAI's pricing page; gemini says "listed at $0.10/$0.50 in December 2026 third-party pricing trackers" | Same figure. claude's vendor citation is used. |
| 4 | Tier names. claude calls GPT-6.2 Sol "Second"; gemini calls it "mid-tier" | The videos group models by price: small, middle, top. Sol sits beside Claude Sonnet 5.6 at the same list price. |
| 5 | Default effort. seed: "high is the default on current Claude models". claude: high on Fable 5.2, medium on Opus 5.6, Sonnet 5.6 and Haiku 5.5 | No scene states a default. The advice is to start at the default and change it on evidence. |
| 6 | Where to start. claude: Anthropic points to its second tier, OpenAI to its top tier. gemini: OpenAI's guide says "hit your accuracy target on the strongest model". seed: "Tasks start in the middle tier and goals start at the top" | Set the quality bar on a strong model, then step down while the test still passes. All of the readings allow this. |
| 7 | A full window. openai: "the oldest tokens are dropped (or the request is rejected)". claude: "Anthropic's API rejects the request" | Narration says the window has a fixed limit and accuracy falls before it. No scene describes overflow. |
| 8 | Why long runs fail. claude reports length (Chroma, Anthropic) and step count (Mittal), and says both may hold | Narration says focused input beats full input. It makes no claim about the cause in agents. |
| 9 | Memory in the definition of an agent. Week's wording and openai: "a model in a loop with tools and memory". claude: memory "does not tell the two apart" from workflows; OpenAI's three foundations leave it out | The week's definition is taught. The test that separates an agent from a workflow is who picks the next step. |
| 10 | How runs end. Week: three ways. claude: "A better teaching set is four". gemini: "a fourth category of hard infrastructure stops" | Three endings the agent chooses, and one imposed from outside by a limit or error. This keeps the week's three and adds what both briefs say is missing. |
| 11 | Tests before features. Anthropic and OpenAI for it; claude: Shankar and Husain answer "Generally no" | Write a small set first, run the agent, read the failures, add cases. claude's "A position that fits both". |
| 12 | How many traces to read. claude: "at least 100 traces". gemini: "at least 30 traces" from the same FAQ | Neither figure is used. |
| 13 | Examples for reasoning models. Anthropic: three to five. gemini: OpenAI advises trying "without few-shot examples" first | Narration recommends three to five varied examples, names Anthropic, and says to keep them only if the test improves. |
| 14 | What goes under GCS. claude puts sources and constraints under Context and stopping rules under Success, "because the seed template was not supplied". gemini lists five components. seed: the stop and hand-back sit in the Goal block and return as a check in Success Criteria | The seed. It is the course's own template. |
| 15 | The letters. Inputs: TCR is Task-Context-Result. seed: the third block is "SUCCESS CRITERIA" for both kinds of prompt | TCR as the inputs expand it. "Result" is taught as the exact output, with the checks that go with it. Raised at gate 1. |

## 5. MONITOR flags

- Every model name, tier and list price, and any cost worked out from them. (claude "| Claude Fable 5.2"; gemini "Mechanically, each stateless API request")
- Window sizes of about one million tokens. (claude "| Claude Fable 5.2")
- Agents use about four times the tokens of chats: June 2025, one vendor. (claude "Agents also cost more")
- APEX-Agents shares: February 2026, superseded models, single brief. (claude "The strongest evidence concerns how runs end")
- 41.1% of unstated requirements: 2025, older models, single brief. (claude "Research does show the cost of leaving")
- The 3% drop: April 2026, superseded models. (claude "One line can matter")
- $9 against $200: March 2026, one run of each, superseded model. (claude "A fuller harness can produce better work")
- The cascade result: one maths benchmark, 2026. (claude "On variation, Horace He")
- SDK defaults, including no step limit in the Claude Agent SDK and 10 in OpenAI's. (claude "| Steps |")
- Field names in code excerpts: `stop_reason`, `input_schema`, `output_config`. (claude "| Point | Anthropic Messages API")

## 6. Genuine reversals

| Topic | What the learner expects | What the evidence shows | Used as a click |
|---|---|---|---|
| 1 | Setting the randomness to zero gives one answer | 80 different answers in 1,000 runs at temperature 0 (claude, gemini) | Yes, "How Models Behave" |
| 2 | None strong enough. The advice to start simple is a caution | | No |
| 3 | A run that finished is a run that worked | At most 29.8% of runs hit the cap, yet 40.3% to 62.2% scored zero (claude) | Yes, "The Agent Loop" |
| 4 | Output that passes the schema is correct | The form can be perfect and the amount wrong (claude, gemini) | Yes, "Tools and Checkable Output" |
| 5 | Giving a goal means saying less | Models met 41.1% of the requirements nobody stated (claude) | Yes, "Task or Goal" |
| 6 | A small wording change is safe | One line about reply length cost 3% and passed weeks of testing (claude, gemini) | Yes, "Prompts for Agents" |
| 7 | None. That limits contain damage without making answers right is a caution | | No |
| 8 | 18 out of 20 means ninety percent reliable | The true rate could be anywhere from 70% to 97% (claude, recalculated) | Yes, "Testing an Agent" |

## 7. Learning outcomes and topics

| LO | claude | gemini | openai |
|---|---|---|---|
| 1. How LLMs behave; choose tier and effort | Supported; "accuracy, cost and speed" Partly supported (adds cost per completed task and reliability) | Supported | Supported |
| 2. What an agent is | Partly supported (memory is not in every definition); the distinction from chat and workflow is Supported | Partly supported | Supported |
| 3. Trace one run of the loop | Supported | Supported | Partly supported (no source for the three endings) |
| 4. Specify a tool; structured output | Partly supported (remembering, outputs and failure are not definition fields); structured output is Supported | Partly supported | Supported |
| 5. Task against goal; TCR and GCS | Difference Partly supported; TCR and GCS Not supported by outside sources | Difference Supported; TCR and GCS Not supported as an outside standard | Partly supported |
| 6. Write and version a GCS prompt | Supported on goal, constraints, success, stops and versioning; Partly supported on naming sources and recording reasons | Supported | Not directly supported |
| 7. Prompt alone, or an agent in a harness | Supported; time and cost limits Partly supported (built into some SDKs only) | Supported | Supported by implication |
| 8. Evaluate, and fix what the test set misses | Criteria and coverage limits Supported; 20 cases and tests before features Partly supported | Partly supported | Supported; the number 20 has no source |

Course conventions and partly supported topic claims, for the auditor only. Scenes and narration state them as practice and never label them:

- TCR for tasks and GCS for goals; the GCS pattern (seed).
- The one question that separates a task from a goal (seed).
- The three ways a run ends (inputs), with the outside stop added.
- What a tool can read, do and remember, as a way to specify it (inputs). The scene says the surrounding software keeps the memory.
- Success criteria checked in a few minutes; each line in under a minute (inputs, seed).
- At least 20 cases, written before the first feature (inputs). Anthropic's 20 to 50 is the nearest outside support.
- A reason recorded for every prompt change (inputs). Both URL-citing briefs support versioning; gemini also supports the note of why.
