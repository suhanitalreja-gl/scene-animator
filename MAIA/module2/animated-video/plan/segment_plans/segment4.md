# Segment 4: Tools and Checkable Output

> Complete for this segment's worker. The module-level plan is `../segment-plan.md`; do not read it for this segment.

Module: Foundations and Prompting for Agents. Profile `maia`. Estimated length: 10 scenes, about 9.1 minutes (1540 words).

Previous segment: The Agent Loop. It closes on: a run is only as good as what its tools send back.
Next segment: Task or Goal. It opens on two notes left for a colleague.
Refer to other segments by content or title, never by number.

## Learning outcomes this segment serves

| LO | After this module, a learner can |
|---|---|
| 4 | Understand how tools let an agent act, and specify a tool by what it can read, do and remember, its inputs and outputs, how it fails, and a structured output that a script can check |

## Topic and coverage

| Topic (inputs' wording) | Subtopics | This segment's scenes |
|---|---|---|
| Tools and structured outputs | tool definitions, input schemas and tool results; what happens when a tool fails; schemas the next step can check; handling malformed output | tool definitions, input schemas and tool results: scenes 3, 4 and 5; what happens when a tool fails: 6; schemas the next step can check: 7; handling malformed output: 8, with the limit of a schema in 9 |

## Terms this segment defines

tool definition, input schema, tool result (scene 3); structured output (7); malformed output (8).

## The experience it opens on

A form comes back to you with a box left blank, or with the date written where the amount should be.

## The segment

LOs: 4. Topic 4, all subtopics. Job: specify a tool so the model can use it well, and shape the output so the next step can check it. Opens on: the badly filled form. Closes on: after the shape check, compare one value with a record you trust. Hand-off: the tools are ready, so what we ask for comes next. Folded in: fewer, clearer tools (scene 4); allow an empty value so the model has no reason to invent one (scene 8); the vendor-run tools exception (left out). Worked example: the claim look-up tool and the decision record for claim 204 (scenes 4 to 9).

| Scene | Beat | Content signal | Kind | The one visual idea: what moves, what the learner sees | Labels | Narration draws from (brief, first words of passage) | Provenance |
|---|---|---|---|---|---|---|---|
| 1 | experience | a badly filled form | `cover` | A form slides across a desk with one box empty and one box holding the wrong thing, and the reader stops. | Blank box; Wrong box | claude "This section supports LO4"; gemini "Tools are ordinary software functions" | all briefs |
| 2 | agenda | segment agenda | `agenda` (5) | numbered chips appear as each item is spoken; the definitions item lists its terms as pills | Define tool definition, input schema and tool result; Specify what a tool reads, does and remembers; Handle a tool that fails; Build an output a script can check; Handle output that breaks the form | this plan | none |
| 3 | teaching | terms: tool definition, input schema, tool result | `definition` | A job card names a tool, a slip with set boxes goes in, and a result slip comes out. | Tool definition; Input schema; Tool result | claude "Your code sends the model a list"; gemini "Mechanically, each client tool definition" | all briefs |
| 4 | mechanism | a definition, line by line | `excerpt` | A short tool definition for looking up a claim; callouts light the name, the description, the input field and the required line. | Name; Description; Input; Required | claude "Your code sends the model a list"; gemini "LOOKUP_TOOL = {" | all briefs; MONITOR on field names |
| 5 | mechanism | what a tool reads, does and remembers | `process` | The claim tool passes three gates: it reads one record, changes nothing, and leaves its notes in a cabinet the software owns. | Reads; Does; Remembers | claude "The week's phrase"; gemini "This layer breaks down when teams"; openai "Each tool must specify" | partly supported (reconciliation 7, LO 4) |
| 6 | mechanism | a tool fails | `comparison` | One card returns a blank error and the model stalls; the other returns a clear message and the model tries the right next step. | Blank error; Useful error | claude "Your code sends the model a list", "**Finance (constructed).** An agent sorts supplier"; gemini "Mechanically, each client tool definition" | all briefs |
| 7 | mechanism | term: structured output | `excerpt` | The decision for claim 204 as a four-field record; a script's tick lands on each field in turn. | Claim ID; Amount; Decision; Policy rule | claude "class Triage(BaseModel)", "For the final answer, both vendors"; gemini "class InvoiceCheck(BaseModel)" | all briefs |
| 8 | mechanism | handling malformed output | `process` | A broken record reaches a gate, is discarded and tried again, and on the second failure goes to a person. | Discard; Retry; Hand back | claude "For the final answer, both vendors", "\| T4d \|"; gemini "This layer breaks down when teams" | claude and gemini |
| 9 | click | valid is not true | `comparison` | Two records with the same perfect shape face each other: one says $380, the other $3,800, and only the claims file tells them apart. | Right shape; Wrong amount; Claims file | claude "**Finance (constructed).** An agent sorts supplier", "The week's phrase"; gemini "Research from 2024 to 2026 clarifies" | claude and gemini |
| 10 | summary, landing (beat) | recap | `summary` (5) | the points build one per line, then all stay lit | Describe the tool like a job card; Return errors the model can use; Fix the shape of the answer; Discard, retry, hand back; Check values against a record | scenes 3 to 9 | none |

MONITOR flags: field names in the excerpts (scenes 4 and 7).
Pronunciations: JSON is said jay-son; `get_claim`, get claim; `claim_id`, claim I D.

The picture follows the voice: when the narration moves to a new example or claim, the scene shows that one.

## The worked example, shared facts

The module shares one illustrative case, introduced as a case to picture and never as a reported event. Use only the facts this segment needs, exactly as written:

- A finance team handles 2,000 expense claims a month.
- The policy: hotels up to $200 a night; a receipt for anything above $25; any claim above $500 goes to a person.
- Claim 204: hotel, two nights, $380, receipt attached. Within policy ($190 a night), so approve.
- Claim 231: taxi, $60, no receipt. Outside policy, so refuse.
- Claim 219: conference fee, $640. Above $500, so hand back to a person.
- Claim 999: no such claim in the file.
- The agent has two tools, both read-only: `get_claim(claim_id)` and `check_policy(category, amount)`. It never pays anyone.
- Its output has four fields: `claim_id`, `amount`, `decision` (approve, refuse or hand_back) and `policy_rule`.

It mirrors the Refund Decision Agent (a policy, a look-up tool, three possible decisions), the Leave Request Agent (a limit that sends a case to a person) and the invoice case study (a cost and model choice). It differs from each in function, policy, file, names and amounts, and the narration never mentions them.

## Deferred: no scene, no narration

- Hands-on exercises: Refund Decision Agent; Harness Stress Test
- Mentored Learning Session (MLS) Case Studies: Choosing the Model for an Invoice Query Agent
- Take-home: Leave Request Agent
