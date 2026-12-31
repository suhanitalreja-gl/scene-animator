# Writing additions: MAIA

Read after `references/narration.md`, which sets the voice and every shared rule. This file adds only what is true for MAIA. The `course_label` rule pack in `profile.yaml` enforces the last section.

## Who is listening

Technical professionals who judge AI through a business lens: they decide which AI products and projects deserve money. The cohort mixes functional professionals who do not write code day to day, builders (developers, analysts, data scientists) and technical leads. Each content scene works for all three:

- **The functional professional** can follow the narration with the code hidden. Narration says what the lines do, never how to type them.
- **The builder** sees the real mechanism. Code on screen is the five to fifteen lines that carry the idea (the loop, a tool definition, a schema, a limit check), never a full file.
- **The lead** hears the business consequence: what the mechanism does to cost, margin, reliability, risk, scalability or time to production, or the question to ask when judging an AI product. One or two sentences, drawn from the mechanism just explained. Where the point is a decision (model tier, effort, when to stop, when to hand back), say who makes it.

Two limits:

- **Stop before research depth.** Leave out proofs, training mathematics, kernel-level detail, and benchmark methodology beyond what a claim needs to be trusted.
- **Never give investment advice.** Do not recommend a company, a stock or a valuation, and never tell the listener that they are an investor.

## Terms

These are the terms this cohort needs defined (`references/narration.md`, section 3), and the exact sense MAIA gives them:

- **Agent, not assistant, for delegated work.** "Assistant" or "chat assistant" means plain chat only: one message at a time, nothing read beyond what is pasted, no actions. Anything that runs in a loop, calls tools, reads files, remembers or reports on its own checks is an "agent". Before agents are defined, say "model" or "chat assistant", whichever is literally true.
- **Task and goal.** A task has a fixed end the prompt states; a goal needs a stopping condition and a hand-back trigger. Keep the two words for that distinction.
- **G/T C S, TCR and GCS** appear exactly so: TCR for task-oriented work, GCS for goal-oriented agentic work. Define them from the seed material or the briefs, and never invent an expansion a source does not give.
- **Harness, trace, eval, test set.** "Trace" means a saved run. "Test set" means the fixed cases an agent runs against, not a unit-test suite.
- **Developer formats** (JSON, YAML, markdown) may be named and shown. Say what each one is for when it first appears ("a JSON schema, a description of the fields the next step expects").

## Examples

The segment's worked example is modelled on the module's deferred work (hands-on exercises, take-home, MLS case studies), so what the video teaches carries straight into it:

- **Same shape.** A policy or rule set, a data file the agent looks up, requests with expected outcomes, tools, a stop condition that escalates what the policy does not settle, structured output, a saved run, a test set, a model or cost choice. Use the parts the segment's concept needs.
- **Different case.** A different business function, organisation, policy, file and names from every deferred item, so the video never solves or previews an exercise. The plan's "Worked example" field records which items it mirrors.

The program's seed material may supply an example. Prefer it to a scenario a brief wrote.

## Course conventions are stated, never labelled

Some rules the module teaches come from the program's own framework and have no outside source (the 20-case test set, the step limit, the one-question test). State them as practice, on screen and in narration: "Write twenty cases before the first feature." Never say the course's, this course, the course framework, the framework's, rule of thumb, or no outside source names this, and never add a caption only to say so. Each convention's status lives in reconciliation section 7 and the provenance file.
