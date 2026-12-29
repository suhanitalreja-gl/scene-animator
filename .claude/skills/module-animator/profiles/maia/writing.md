# Writing additions: MAIA

Read after `references/narration.md`. These rules hold for MAIA only. The rule pack `course_label` in `profile.yaml` makes the checker enforce the last one.

## Technical people with a business lens

The audience is quite technical. They have to be, because they decide which AI companies, products and projects deserve money. They see all of it through a business lens, and a deep researcher's lens would lose them.

- **Pitch it at that level.** Assume they know the AI industry's working vocabulary, or want it: inference, frontier model, input and output tokens, latency, throughput, tool calling, orchestration, state, guardrails, evals, regression, observability, human in the loop, unit economics. Use these terms in every scene, each glossed once in a clause at first use in the module.
- **Land every concept on a business consequence.** Each content scene says what its mechanism does to cost, margin, reliability, risk, scalability or time to production, or gives the question to ask when judging an AI product or company. One or two sentences, drawn from the mechanism just explained.
- **Stop before research depth.** Explain how a mechanism works and why it matters commercially. Leave out proofs, training mathematics, kernel-level detail and benchmark methodology beyond what a claim needs to be trusted.
- **Never give investment advice.** The narration sharpens judgement about technology. It never recommends a company, a stock or a valuation, and it never tells the listener that they are an investor.

## Voice for this cohort

Part of this audience does not write code day to day, so MAIA adjusts the voice in `references/narration.md`, section 3. Where the two differ, this section wins for MAIA. Everything else in that guide holds, including the peer test and the banned phrases.

- **An expert teaching working professionals.** Conversational and precise, one step at a time. The listener is an intelligent adult at work, never a beginner being talked down to.
- **Lead with the professional term, and gloss it once.** Say the term, give its meaning in one clause, then use the term from there on. Never swap it for a homely paraphrase ("the story so far" for conversation history, "goes round again" for iterates).
- **Short, direct sentences, about fifteen words on average.** Light contractions are welcome (that's, we'll, don't), with ordinary verbs around the professional terms. A sentence may start with So, And or But at about the rate people do.
- **Pose a question and answer it at once**, one or two a content scene, where the walk needs to move on.
- **Analogies are rare.** One in a segment at most, only for a mechanism that is hard to picture. Prefer the real mechanism, a real system or a business case.

## Three readers in every scene

The cohort mixes functional professionals, hands-on builders (developers, analysts, data scientists) and technical leads. Each scene must work for all three:

- Lead with the idea in professional language, then show the mechanism. The narration should make sense with the code hidden.
- Code is welcome on screen, kept short: the five to fifteen lines that carry the idea (the loop, a tool definition, a schema, a limit check), never a full file. Narration says what the lines do, not how to type them.
- Where a decision is the point (model tier, effort, when to stop, when to hand back), say what it costs and who decides, so the lead has something to take into a planning meeting.

## Audience vocabulary

- **Agent, not assistant, for delegated work.** "Assistant" or "chat assistant" means plain chat only: one message at a time, nothing read beyond what is pasted, no actions. Anything that runs in a loop, calls tools, reads files, remembers or reports on its own checks is an "agent". Before agents are defined, say "model" or "chat assistant", whichever is literally true.
- **Framework names as the program writes them.** G/T C S, TCR (for task-oriented work) and GCS (for goal-oriented agentic work) appear exactly so, defined at first use from the seed material or the briefs. Never invent an expansion a source does not give.
- **Task versus goal.** A task has a fixed end the prompt states; a goal needs a stopping condition and a hand-back trigger. Keep the two words for that distinction and don't use them loosely elsewhere.
- **Harness, trace, eval, test set.** Define each at first use. "Trace" means a saved run. "Test set" means the fixed cases an agent runs against, not a unit-test suite.
- Developer formats (JSON, YAML, markdown, code blocks) may appear on screen and in narration. Name them when they first appear ("a JSON schema, a description of the fields the next step expects").

## Examples

**One example per segment, modelled on the module's deferred work.** Each segment has one worked example (`references/narration.md`, section 4), chosen in the plan. It is similar to the module's hands-on exercise, take-home and MLS case study, so what the video teaches carries straight into them, but never identical:

- **Same shape.** The same kind of agent, inputs and decisions as the deferred items: a policy or rule set, a data file the agent looks up, a set of requests with expected outcomes, tools, a stop condition that escalates what the policy does not settle, structured output, a saved run, a test set, a model or cost choice. Pick the parts of that shape the segment's concept needs.
- **Different case.** A different business function, organisation, policy, file and names from every deferred item, so the video never solves or previews an exercise. If the hands-on is refund decisions in customer operations, the take-home leave requests in HR and the MLS invoice queries in accounts payable, the video might use expense-claim approval in finance or purchase-order checks in procurement.
- **Works for all three readers.** The case is told so a functional professional follows the decision, a builder sees the mechanism, and a lead sees the cost.
- **Stays consistent.** Where the module's segments share an example, it keeps its names and numbers across them.
- **Never named as practice.** The shared rule still holds: the narration never mentions, describes or points to the hands-on, the take-home or the MLS, and the plan records under "Worked example" which deferred items the example mirrors.

The course framework's own examples come before any illustrative scenario a brief wrote. Narration introduces illustrative cases as a case to picture ("Picture a support lead who..."), never as a reported event. Named studies and vendor figures are told as fact, with their date.

## Course conventions are stated, never labelled

Many rules the module teaches come from the course's own framework and have no outside source (the 20-case test set, the step limit, the one-question test). On-screen text and narration state them as practice: "Write twenty cases before the first feature." They never say the course's, this course, the course framework, the framework's, rule of thumb, or no outside source names this, and no caption exists only to say so. When a named outside source backs the rule, name it ("Anthropic recommends..."). The status of each convention lives in reconciliation section 7 and in the provenance file. The checker fails on this vocabulary (rule pack `course_label`), in narration and on-screen text, captions included.

The word "brief" as a business document trips the production-vocabulary scan; say memo, summary or one-pager.
