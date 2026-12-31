# Provenance: Segment 4, Tools and Checkable Output

Module: Foundations and Prompting for Agents. Documents cited: research-brief-claude, research-brief-gemini, research-brief-openai, segment-plan.
Scene numbers match the scenes in the video. Agreement counts how many documents carry the claim. Fill the last column during audit.

## Claims by scene

| Scene | Claim | Documents | Agreement | Source as cited | Contradiction | MONITOR | Human check |
|---|---|---|---|---|---|---|---|
| 1 | A script can check a form and cannot reliably check prose; a tool request and a final answer both follow a set of fields | research-brief-claude, research-brief-gemini, research-brief-openai | 3 | https://developers.openai.com/api/docs/guides/structured-outputs 2026-12-28 |  |  | |
| 3 | A tool definition has a name, a description and an input schema, a machine-readable list of the fields a call must contain | research-brief-claude, research-brief-gemini, research-brief-openai | 3 | https://platform.claude.com/docs/en/agents-and-tools/tool-use/define-tools 2026-12-28 |  |  | |
| 3 | The model returns a request; our code runs the function and returns the result; the model continues | research-brief-claude, research-brief-gemini, research-brief-openai | 3 | https://platform.claude.com/docs/en/agents-and-tools/tool-use/handle-tool-calls 2026-12-28 |  |  | |
| 4 | Field names in the excerpt: name, description, input_schema, properties, required (Anthropic's form; OpenAI calls the input schema field parameters) | research-brief-claude, research-brief-gemini, research-brief-openai | 3 | https://platform.claude.com/docs/en/agents-and-tools/tool-use/define-tools 2026-12-28 |  | yes | |
| 4 | Anthropic calls the description the biggest single influence on how well a tool is used and advises at least three or four sentences | research-brief-claude | 1 | https://platform.claude.com/docs/en/agents-and-tools/tool-use/define-tools 2026-12-28 |  |  | |
| 4 | More tools raise the chance of choosing the wrong one, and adding tools does not always help | research-brief-gemini, research-brief-claude, research-brief-openai | 3 | https://www.databricks.com/blog/ai-harness 2026-12-28 |  |  | |
| 4 | The logistics team, get_quote and quote_id are this video's illustrative case, introduced as a case to picture | segment-plan | 1 | not cited in the document |  |  | |
| 4 | Every tool definition is billed as input, and sending many tool schemas on each turn inflates input tokens | research-brief-claude, research-brief-gemini | 2 | https://developers.openai.com/api/docs/guides/function-calling 2026-12-28 |  |  | |
| 5 | A tool definition has no field for memory; the surrounding software stores the data and the model only requests reads and writes | research-brief-claude, research-brief-gemini | 2 | https://platform.claude.com/docs/en/agents-and-tools/tool-use/memory-tool 2026-12-28 | The learning outcome asks learners to specify a tool by what it can remember; research-brief-gemini describes it as "a runtime state property documented for engineers rather than a field in standard JSON tool schemas", such as a shell's working directory. |  | |
| 5 | No field of a definition separates reading from doing, so the description carries both | research-brief-claude | 1 | https://platform.claude.com/docs/en/agents-and-tools/tool-use/define-tools 2026-12-28 |  |  | |
| 5 | get_quote is read-only and the agent never books a shipment (illustrative case) | segment-plan | 1 | not cited in the document |  |  | |
| 5 | Nothing in prompt text is enforced, so a rule that must always hold belongs in the application as well | research-brief-claude, research-brief-gemini | 2 | https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/prompting-claude-opus-5-6 2026-12-28 |  |  | |
| 6 | Send a tool failure back as information, saying what went wrong and what to try next | research-brief-claude, research-brief-gemini, research-brief-openai | 3 | https://platform.claude.com/docs/en/agents-and-tools/tool-use/handle-tool-calls 2026-12-28 |  |  | |
| 6 | Mark the result clearly as an error (Anthropic has an is_error flag; at OpenAI the error text goes in the output itself) | research-brief-claude, research-brief-gemini | 2 | https://platform.claude.com/docs/en/agents-and-tools/tool-use/handle-tool-calls 2026-12-28 |  |  | |
| 6 | Quote 806 does not exist in the quotes file (illustrative case) | segment-plan | 1 | not cited in the document |  |  | |
| 6 | OpenAI's guide recommends a cap on calls for the whole task and a timeout for each call | research-brief-claude, research-brief-openai | 2 | https://developers.openai.com/api/docs/guides/function-calling 2026-12-28 |  |  | |
| 7 | Structured output is an answer in a fixed form described by a schema, and both Anthropic and OpenAI accept a schema and hold the reply to it | research-brief-claude, research-brief-gemini, research-brief-openai | 3 | https://platform.claude.com/docs/en/build-with-claude/structured-outputs 2026-12-28 | On whether a fixed format lowers accuracy, research-brief-claude reports "simply asking for a format lowered accuracy on reasoning tasks by 3.9 points on average" on open models; research-brief-gemini reports a study in which constrained decoding "consistently matches or outperforms unconstrained decoding by up to 17.4%". |  | |
| 7 | Field names in the excerpt: quote_id, amount, decision, policy_rule, with decision limited to approve, refuse or hand_back | segment-plan, research-brief-claude, research-brief-gemini | 3 | not cited in the document |  | yes | |
| 7 | Quote 512 is for four pallets, $720 or $180 a pallet, within the policy of $200 a pallet, so approve (illustrative case) | segment-plan | 1 | not cited in the document |  |  | |
| 8 | Discard the reply, retry, check that the prompt and schema agree, then log it or pass it to a person | research-brief-claude | 1 | https://platform.claude.com/docs/en/build-with-claude/structured-outputs/troubleshooting 2026-12-28 |  |  | |
| 8 | Schema failures are rare but do happen, and a refusal or a cut-off reply may not fit the schema | research-brief-claude, research-brief-gemini | 2 | https://platform.claude.com/docs/en/build-with-claude/structured-outputs/troubleshooting 2026-12-28 | Anthropic's main page describes strict tool use as a guarantee; its troubleshooting page documents rare failures. |  | |
| 8 | If a value may be missing, allow an empty value, because the model may otherwise invent one | research-brief-claude, research-brief-gemini | 2 | https://platform.claude.com/docs/en/build-with-claude/structured-outputs/troubleshooting 2026-12-28 |  |  | |
| 8 | Stopping after the second failure is the module's own convention; the sources give the order of steps and no count | segment-plan | 1 | not cited in the document |  |  | |
| 9 | OpenAI's documentation: "Structured Outputs can still contain mistakes." | research-brief-claude | 1 | https://developers.openai.com/api/docs/guides/structured-outputs 2026-12-28 |  |  | |
| 9 | A schema proves shape and leaves semantic errors in place, so values need their own check against a trusted record | research-brief-claude, research-brief-gemini | 2 | https://platform.claude.com/docs/en/build-with-claude/structured-outputs/troubleshooting 2026-12-28 |  |  | |
| 9 | The amounts $720 and $7,200 for quote 512 (illustrative case) | segment-plan | 1 | not cited in the document |  |  | |

## Single-source claims

- Scene 4: Anthropic calls the description the biggest single influence on how well a tool is used and advises at least three or four sentences (research-brief-claude)
- Scene 4: The logistics team, get_quote and quote_id are this video's illustrative case, introduced as a case to picture (segment-plan)
- Scene 5: No field of a definition separates reading from doing, so the description carries both (research-brief-claude)
- Scene 5: get_quote is read-only and the agent never books a shipment (illustrative case) (segment-plan)
- Scene 6: Quote 806 does not exist in the quotes file (illustrative case) (segment-plan)
- Scene 7: Quote 512 is for four pallets, $720 or $180 a pallet, within the policy of $200 a pallet, so approve (illustrative case) (segment-plan)
- Scene 8: Discard the reply, retry, check that the prompt and schema agree, then log it or pass it to a person (research-brief-claude)
- Scene 8: Stopping after the second failure is the module's own convention; the sources give the order of steps and no count (segment-plan)
- Scene 9: OpenAI's documentation: "Structured Outputs can still contain mistakes." (research-brief-claude)
- Scene 9: The amounts $720 and $7,200 for quote 512 (illustrative case) (segment-plan)

## Contradictions and the side taken

- Scene 5: A tool definition has no field for memory; the surrounding software stores the data and the model only requests reads and writes. Contradiction: The learning outcome asks learners to specify a tool by what it can remember; research-brief-gemini describes it as "a runtime state property documented for engineers rather than a field in standard JSON tool schemas", such as a shell's working directory.. Side taken: The surrounding software keeps a tool's memory, and the narration says so plainly, as the plan rules..
- Scene 7: Structured output is an answer in a fixed form described by a schema, and both Anthropic and OpenAI accept a schema and hold the reply to it. Contradiction: On whether a fixed format lowers accuracy, research-brief-claude reports "simply asking for a format lowered accuracy on reasoning tasks by 3.9 points on average" on open models; research-brief-gemini reports a study in which constrained decoding "consistently matches or outperforms unconstrained decoding by up to 17.4%".. Side taken: Neither. The segment says nothing about formats and accuracy, because the sources disagree and it is out of scope..
- Scene 8: Schema failures are rare but do happen, and a refusal or a cut-off reply may not fit the schema. Contradiction: Anthropic's main page describes strict tool use as a guarantee; its troubleshooting page documents rare failures.. Side taken: The troubleshooting page, as research-brief-claude advises, so the narration says a rare miss still happens..

## MONITOR flags

- Scene 4: Field names in the excerpt: name, description, input_schema, properties, required (Anthropic's form; OpenAI calls the input schema field parameters)
- Scene 7: Field names in the excerpt: quote_id, amount, decision, policy_rule, with decision limited to approve, refuse or hand_back

## Topic and learning outcomes

- Topic: Tools and structured outputs: tool definitions, input schemas and tool results; what happens when a tool fails; schemas the next step can check; handling malformed output
- Learning outcome: Understand how tools let an agent act, and specify a tool by what it can read, do and remember, its inputs and outputs, how it fails, and a structured output that a script can check (partly supported: remembering, outputs and failure are not fields of a tool definition; structured output is supported)
