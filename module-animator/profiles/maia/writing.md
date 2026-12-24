# Writing additions: MAIA

Read after `references/narration.md`. These rules hold for MAIA only. The rule pack `course_label` in `profile.yaml` makes the checker enforce the last one.

## Three readers in every scene

The cohort mixes functional professionals, hands-on builders (developers, analysts, data scientists) and technical leads. Each scene must work for all three:

- Lead with the idea in plain language, then show the mechanism. A functional professional should be able to follow the narration with the code hidden.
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
